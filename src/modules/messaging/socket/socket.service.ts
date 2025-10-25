import { Server as SocketIOServer, Socket } from 'socket.io';
import { Server as HTTPServer } from 'http';
import jwt from 'jsonwebtoken';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export class SocketService {
  private io: SocketIOServer;
  private connectedUsers: Map<string, string> = new Map(); // userId -> socketId

  constructor(server: HTTPServer) {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: process.env.FRONTEND_URL || "*",
        methods: ["GET", "POST"]
      }
    });

    this.setupMiddleware();
    this.setupEventHandlers();
  }

  private setupMiddleware() {
    // Authentication middleware
    this.io.use((socket: AuthenticatedSocket, next) => {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return next(new Error('Authentication error'));
      }

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;
        socket.userId = decoded.id;
        socket.userRole = decoded.role;
        next();
      } catch (err) {
        next(new Error('Authentication error'));
      }
    });
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: AuthenticatedSocket) => {
      console.log(`User ${socket.userId} connected`);
      
      // Store user connection
      if (socket.userId) {
        this.connectedUsers.set(socket.userId, socket.id);
      }

      // Join conversation room
      socket.on('join_conversation', (data: { otherUserId: string; jobId?: string }) => {
        const roomName = this.getRoomName(socket.userId!, data.otherUserId, data.jobId);
        socket.join(roomName);
        console.log(`User ${socket.userId} joined room ${roomName}`);
      });

      // Leave conversation room
      socket.on('leave_conversation', (data: { otherUserId: string; jobId?: string }) => {
        const roomName = this.getRoomName(socket.userId!, data.otherUserId, data.jobId);
        socket.leave(roomName);
        console.log(`User ${socket.userId} left room ${roomName}`);
      });

      // Handle new message
      socket.on('send_message', async (data: { 
        recipientId: string; 
        content: string; 
        jobId?: string; 
        messageType?: string;
      }) => {
        try {
          // Emit to conversation room
          const roomName = this.getRoomName(socket.userId!, data.recipientId, data.jobId);
          this.io.to(roomName).emit('new_message', {
            senderId: socket.userId,
            recipientId: data.recipientId,
            content: data.content,
            jobId: data.jobId,
            messageType: data.messageType || 'text',
            timestamp: new Date()
          });

          // Send notification to recipient if not in room
          const recipientSocketId = this.connectedUsers.get(data.recipientId);
          if (recipientSocketId && !socket.rooms.has(roomName)) {
            this.io.to(recipientSocketId).emit('message_notification', {
              senderId: socket.userId,
              content: data.content,
              jobId: data.jobId
            });
          }
        } catch (error) {
          socket.emit('error', { message: 'Failed to send message' });
        }
      });

      // Handle typing indicators
      socket.on('typing_start', (data: { otherUserId: string; jobId?: string }) => {
        const roomName = this.getRoomName(socket.userId!, data.otherUserId, data.jobId);
        socket.to(roomName).emit('user_typing', {
          userId: socket.userId,
          isTyping: true
        });
      });

      socket.on('typing_stop', (data: { otherUserId: string; jobId?: string }) => {
        const roomName = this.getRoomName(socket.userId!, data.otherUserId, data.jobId);
        socket.to(roomName).emit('user_typing', {
          userId: socket.userId,
          isTyping: false
        });
      });

      // Handle interview notifications
      socket.on('interview_scheduled', (data: { 
        applicantId: string; 
        jobId: string; 
        scheduledAt: string;
        type: string;
      }) => {
        const recipientSocketId = this.connectedUsers.get(data.applicantId);
        if (recipientSocketId) {
          this.io.to(recipientSocketId).emit('interview_notification', {
            jobId: data.jobId,
            scheduledAt: data.scheduledAt,
            type: data.type,
            message: 'You have a new interview scheduled!'
          });
        }
      });

      // Handle application status updates
      socket.on('application_status_update', (data: {
        applicantId: string;
        jobId: string;
        status: string;
      }) => {
        const recipientSocketId = this.connectedUsers.get(data.applicantId);
        if (recipientSocketId) {
          this.io.to(recipientSocketId).emit('status_notification', {
            jobId: data.jobId,
            status: data.status,
            message: `Your application status has been updated to ${data.status}`
          });
        }
      });

      // Handle disconnect
      socket.on('disconnect', () => {
        console.log(`User ${socket.userId} disconnected`);
        if (socket.userId) {
          this.connectedUsers.delete(socket.userId);
        }
      });
    });
  }

  private getRoomName(userId1: string, userId2: string, jobId?: string): string {
    const sortedUsers = [userId1, userId2].sort();
    return jobId ? `conversation_${sortedUsers[0]}_${sortedUsers[1]}_${jobId}` : `conversation_${sortedUsers[0]}_${sortedUsers[1]}`;
  }

  // Public methods for server-side notifications
  public notifyUser(userId: string, event: string, data: any) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.io.to(socketId).emit(event, data);
    }
  }

  public notifyRoom(roomName: string, event: string, data: any) {
    this.io.to(roomName).emit(event, data);
  }

  public getConnectedUsers(): string[] {
    return Array.from(this.connectedUsers.keys());
  }
}

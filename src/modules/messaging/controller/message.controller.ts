import { Request, Response } from 'express';
import { MessageService } from '../service/message.service';
import { SocketService } from '../socket/socket.service';

const service = new MessageService();
let socketService: SocketService | null = null;

export const setSocketService = (socket: SocketService) => {
  socketService = socket;
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const senderId = (req as any).user.id;
    const { recipientId, content, jobId, messageType } = req.body;
    
    const message = await service.sendMessage({
      senderId,
      recipientId,
      content,
      jobId: jobId || null,
      messageType: messageType || 'text'
    });
    
    // Emit real-time message via Socket.io
    if (socketService) {
      const roomName = getRoomName(senderId, recipientId, jobId);
      socketService.notifyRoom(roomName, 'new_message', {
        senderId,
        recipientId,
        content,
        jobId: jobId || null,
        messageType: messageType || 'text',
        timestamp: new Date()
      });
    }
    
    return res.status(201).json(message);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

const getRoomName = (userId1: string, userId2: string, jobId?: string): string => {
  const sortedUsers = [userId1, userId2].sort();
  return jobId ? `conversation_${sortedUsers[0]}_${sortedUsers[1]}_${jobId}` : `conversation_${sortedUsers[0]}_${sortedUsers[1]}`;
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const messages = await service.getMessagesByUser(userId);
    return res.json(messages);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getConversation = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const { otherUserId } = req.params;
    const { jobId } = req.query;
    
    const messages = await service.getConversation(userId, otherUserId, jobId as string);
    return res.json(messages);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { messageId } = req.params;
    const message = await service.markAsRead(messageId);
    if (!message) return res.status(404).json({ error: 'Message not found' });
    return res.json(message);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getUnreadCount = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const count = await service.getUnreadCount(userId);
    return res.json({ unreadCount: count });
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

import { Router } from 'express';
import { authJWT } from '../../../middleware/auth';

const router = Router();

// Get Socket.io connection info
router.get('/info', authJWT, (req, res) => {
  res.json({
    socketUrl: process.env.SOCKET_URL || `http://localhost:${process.env.PORT || 3001}`,
    events: {
      // Client to Server events
      join_conversation: 'Join a conversation room',
      leave_conversation: 'Leave a conversation room',
      send_message: 'Send a message',
      typing_start: 'Start typing indicator',
      typing_stop: 'Stop typing indicator',
      interview_scheduled: 'Schedule interview notification',
      application_status_update: 'Update application status notification',
      
      // Server to Client events
      new_message: 'Receive new message',
      message_notification: 'Receive message notification',
      user_typing: 'User typing indicator',
      interview_notification: 'Interview scheduled notification',
      status_notification: 'Application status update notification',
      error: 'Error message'
    },
    authentication: {
      method: 'Bearer token in auth header or socket auth',
      description: 'Include JWT token in Authorization header or socket auth token'
    }
  });
});

export default router;

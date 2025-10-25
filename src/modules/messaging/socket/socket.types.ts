export interface SocketEvents {
  // Client to Server
  join_conversation: (data: { otherUserId: string; jobId?: string }) => void;
  leave_conversation: (data: { otherUserId: string; jobId?: string }) => void;
  send_message: (data: { 
    recipientId: string; 
    content: string; 
    jobId?: string; 
    messageType?: string;
  }) => void;
  typing_start: (data: { otherUserId: string; jobId?: string }) => void;
  typing_stop: (data: { otherUserId: string; jobId?: string }) => void;
  interview_scheduled: (data: { 
    applicantId: string; 
    jobId: string; 
    scheduledAt: string;
    type: string;
  }) => void;
  application_status_update: (data: {
    applicantId: string;
    jobId: string;
    status: string;
  }) => void;

  // Server to Client
  new_message: (data: {
    senderId: string;
    recipientId: string;
    content: string;
    jobId?: string;
    messageType: string;
    timestamp: Date;
  }) => void;
  message_notification: (data: {
    senderId: string;
    content: string;
    jobId?: string;
  }) => void;
  user_typing: (data: {
    userId: string;
    isTyping: boolean;
  }) => void;
  interview_notification: (data: {
    jobId: string;
    scheduledAt: string;
    type: string;
    message: string;
  }) => void;
  status_notification: (data: {
    jobId: string;
    status: string;
    message: string;
  }) => void;
  error: (data: { message: string }) => void;
}

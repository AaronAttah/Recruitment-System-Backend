import { z } from 'zod';

export const sendMessageSchema = z.object({
  recipientId: z.string().uuid(),
  content: z.string().min(1),
  jobId: z.string().uuid().optional(),
  messageType: z.enum(['text', 'interview_invite', 'status_update']).optional(),
});

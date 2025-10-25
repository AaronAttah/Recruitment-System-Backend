import { z } from 'zod';

export const scheduleInterviewSchema = z.object({
  jobId: z.string().uuid(),
  applicantId: z.string().uuid(),
  scheduledAt: z.string().datetime(),
  duration: z.number().min(15).max(480).optional(), // 15 min to 8 hours
  type: z.enum(['phone', 'video', 'in_person']).optional(),
  meetingLink: z.string().url().optional(),
  notes: z.string().optional(),
});

export const updateInterviewStatusSchema = z.object({
  status: z.enum(['scheduled', 'completed', 'cancelled', 'rescheduled']),
});

export const rescheduleInterviewSchema = z.object({
  scheduledAt: z.string().datetime(),
});

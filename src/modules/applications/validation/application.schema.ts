import { z } from 'zod';

export const applicationSubmitSchema = z.object({
  jobId: z.string().uuid(),
  applicantId: z.string().uuid().optional(),
  answers: z.string().optional(),
});

export const applicationStatusSchema = z.object({
  status: z.enum(['applied', 'shortlisted', 'interview', 'rejected', 'hired']),
});

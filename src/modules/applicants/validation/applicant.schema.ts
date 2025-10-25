import { z } from 'zod';

export const applicantRegisterSchema = z.object({
  userId: z.string().uuid().optional(),
  resumeUrl: z.string().url().optional(),
  skills: z.string().optional(),
  matchScore: z.number().optional(),
  profile: z.string().optional(),
});

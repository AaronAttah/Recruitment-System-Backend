import { z } from 'zod';

export const jobCreateSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  location: z.string().min(2),
  employmentType: z.string().min(2),
  company: z.string().min(2),
  requirements: z.string().optional(),
});

export const jobUpdateSchema = z.object({
  title: z.string().min(2).optional(),
  description: z.string().min(10).optional(),
  location: z.string().min(2).optional(),
  employmentType: z.string().min(2).optional(),
  company: z.string().min(2).optional(),
  requirements: z.string().optional(),
  status: z.enum(["open","closed"]).optional(),
});

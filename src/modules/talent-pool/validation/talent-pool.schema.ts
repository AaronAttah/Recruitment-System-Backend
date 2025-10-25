import { z } from 'zod';

export const addToPoolSchema = z.object({
  applicantId: z.string().uuid(),
  jobId: z.string().uuid().optional(),
  poolName: z.string().min(1).optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
});

export const updateCandidateSchema = z.object({
  poolName: z.string().min(1).optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  status: z.enum(['active', 'archived', 'hired']).optional(),
});

export const bulkAddToPoolSchema = z.object({
  candidates: z.array(z.object({
    applicantId: z.string().uuid(),
    jobId: z.string().uuid().optional(),
    poolName: z.string().min(1).optional(),
    tags: z.array(z.string()).optional(),
  })).min(1),
});

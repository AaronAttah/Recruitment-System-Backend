import { Request, Response } from 'express';
import { JobService } from '../service/job.service';

const jobService = new JobService();

export const createJob = async (req: Request, res: Response) => {
  try {
    const job = await jobService.createJob(req.body);
    return res.status(201).json(job);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const listJobs = async (_req: Request, res: Response) => {
  try {
    const jobs = await jobService.listJobs();
    return res.json(jobs);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const updateJob = async (req: Request, res: Response) => {
  try {
    const job = await jobService.updateJob(req.params.id, req.body);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    return res.json(job);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const result = await jobService.deleteJob(req.params.id);
    if (!result) return res.status(404).json({ error: 'Job not found' });
    return res.json({ message: 'Job deleted' });
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

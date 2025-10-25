import { Request, Response } from 'express';
import { ApplicationService } from '../service/application.service';

const service = new ApplicationService();

export const submitApplication = async (req: Request, res: Response) => {
  try {
    const { jobId, applicantId, answers } = req.body;
    // auth: applicantId from JWT if not supplied, e.g., (req as any).user.id or so
    const application = await service.submitApplication({ jobId, applicantId, answers });
    return res.status(201).json(application);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getApplicationsByJob = async (req: Request, res: Response) => {
  try {
    const applications = await service.getApplicationsByJob(req.params.jobId);
    return res.json(applications);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getApplicationsByApplicant = async (req: Request, res: Response) => {
  try {
    const applications = await service.getApplicationsByApplicant(req.params.applicantId);
    return res.json(applications);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const application = await service.updateStatus(req.params.id, status);
    if (!application) return res.status(404).json({ error: 'Application not found' });
    return res.json(application);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

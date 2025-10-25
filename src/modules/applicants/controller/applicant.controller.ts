import { Request, Response } from 'express';
import { ApplicantService } from '../service/applicant.service';

const service = new ApplicantService();

export const registerApplicant = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const input = { ...req.body, userId };
    const applicant = await service.registerApplicant(input);
    return res.status(201).json(applicant);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getApplicantByUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    const applicant = await service.getApplicantByUserId(userId);
    if (!applicant) return res.status(404).json({ error: 'Applicant not found' });
    return res.json(applicant);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const uploadResume = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const file = (req as any).file as Express.Multer.File;
    if (!file) return res.status(400).json({ error: 'No file uploaded' });
    const applicant = await service.uploadResumeCloudinary(userId, file);
    if (!applicant) return res.status(400).json({ error: 'Error updating applicant with resume' });
    res.json({ message: 'Resume uploaded', applicant, resumeUrl: applicant.resumeUrl });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

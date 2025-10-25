import { Request, Response } from 'express';
import { AnalyticsService } from '../service/analytics.service';

const service = new AnalyticsService();

export const getRecruiterDashboard = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const dashboard = await service.getRecruiterDashboard(recruiterId);
    return res.json(dashboard);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getJobAnalytics = async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;
    const analytics = await service.getJobAnalytics(jobId);
    return res.json(analytics);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getApplicantDashboard = async (req: Request, res: Response) => {
  try {
    const applicantId = (req as any).user.id;
    const dashboard = await service.getApplicantDashboard(applicantId);
    return res.json(dashboard);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getApplicationStatus = async (req: Request, res: Response) => {
  try {
    const applicantId = (req as any).user.id;
    const { applicationId } = req.params;
    
    const application = await service.getApplicationStatus(applicantId, applicationId);
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    return res.json(application);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

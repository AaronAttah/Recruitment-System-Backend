import { Request, Response } from 'express';
import { InterviewService } from './interview.service';
import { SocketService } from '../socket/socket.service';

const service = new InterviewService();
let socketService: SocketService | null = null;

export const setSocketService = (socket: SocketService) => {
  socketService = socket;
};

export const scheduleInterview = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { jobId, applicantId, scheduledAt, duration, type, meetingLink, notes } = req.body;
    
    const interview = await service.scheduleInterview({
      jobId,
      applicantId,
      recruiterId,
      scheduledAt: new Date(scheduledAt),
      duration: duration || 60,
      type: type || 'video',
      meetingLink,
      notes
    });
    
    // Emit real-time interview notification
    if (socketService) {
      socketService.notifyUser(applicantId, 'interview_notification', {
        jobId,
        scheduledAt,
        type: type || 'video',
        message: 'You have a new interview scheduled!'
      });
    }
    
    return res.status(201).json(interview);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getInterviews = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const interviews = await service.getInterviewsByUser(userId);
    return res.json(interviews);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getInterviewsByJob = async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;
    const interviews = await service.getInterviewsByJob(jobId);
    return res.json(interviews);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const updateInterviewStatus = async (req: Request, res: Response) => {
  try {
    const { interviewId } = req.params;
    const { status } = req.body;
    
    const interview = await service.updateInterviewStatus(interviewId, status);
    if (!interview) return res.status(404).json({ error: 'Interview not found' });
    return res.json(interview);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const rescheduleInterview = async (req: Request, res: Response) => {
  try {
    const { interviewId } = req.params;
    const { scheduledAt } = req.body;
    
    const interview = await service.rescheduleInterview(interviewId, new Date(scheduledAt));
    if (!interview) return res.status(404).json({ error: 'Interview not found' });
    return res.json(interview);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

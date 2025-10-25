import { Interview } from '../model/interview.model';

export class InterviewService {
  async scheduleInterview(data: Partial<Interview>) {
    return Interview.create(data);
  }

  async getInterviewsByUser(userId: string) {
    return Interview.findAll({
      where: {
        $or: [
          { applicantId: userId },
          { recruiterId: userId }
        ]
      },
      order: [['scheduledAt', 'ASC']]
    });
  }

  async getInterviewsByJob(jobId: string) {
    return Interview.findAll({
      where: { jobId },
      order: [['scheduledAt', 'ASC']]
    });
  }

  async updateInterviewStatus(interviewId: string, status: string) {
    const interview = await Interview.findByPk(interviewId);
    if (!interview) return null;
    return interview.update({ status });
  }

  async rescheduleInterview(interviewId: string, newDateTime: Date) {
    const interview = await Interview.findByPk(interviewId);
    if (!interview) return null;
    return interview.update({ 
      scheduledAt: newDateTime,
      status: 'rescheduled'
    });
  }
}

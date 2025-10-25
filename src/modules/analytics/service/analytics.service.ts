import { Job } from '../../jobs/model/job.model';
import { Application } from '../../applications/model/application.model';
import { Applicant } from '../../applicants/model/applicant.model';
import { Interview } from '../../messaging/model/interview.model';
import { Message } from '../../messaging/model/message.model';
import { User } from '../../user/model/user.model';
import { Op } from 'sequelize';
import { setupAssociations } from '../model/associations';

// Setup associations
setupAssociations();

export class AnalyticsService {
  
  // Recruiter Analytics
  async getRecruiterDashboard(recruiterId: string) {
    const [
      totalJobs,
      activeJobs,
      totalApplications,
      totalInterviews,
      recentMessages,
      applicationFunnel,
      topSkills
    ] = await Promise.all([
      this.getTotalJobs(recruiterId),
      this.getActiveJobs(recruiterId),
      this.getTotalApplications(recruiterId),
      this.getTotalInterviews(recruiterId),
      this.getRecentMessages(recruiterId),
      this.getApplicationFunnel(recruiterId),
      this.getTopSkills(recruiterId)
    ]);

    return {
      overview: {
        totalJobs,
        activeJobs,
        totalApplications,
        totalInterviews,
        recentMessages
      },
      applicationFunnel,
      topSkills,
      trends: await this.getTrends(recruiterId)
    };
  }

  async getJobAnalytics(jobId: string) {
    const [
      job,
      applications,
      interviews,
      skillsBreakdown
    ] = await Promise.all([
      Job.findByPk(jobId),
      this.getJobApplications(jobId),
      this.getJobInterviews(jobId),
      this.getJobSkillsBreakdown(jobId)
    ]);

    return {
      job,
      applications,
      interviews,
      skillsBreakdown,
      metrics: {
        totalApplications: applications.length,
        interviewRate: applications.length > 0 ? (interviews.length / applications.length) * 100 : 0,
        averageResponseTime: await this.getAverageResponseTime(jobId)
      }
    };
  }

  // Applicant Analytics
  async getApplicantDashboard(applicantId: string) {
    const [
      totalApplications,
      applicationStatuses,
      interviews,
      skillsProfile
    ] = await Promise.all([
      this.getApplicantApplications(applicantId),
      this.getApplicationStatusBreakdown(applicantId),
      this.getApplicantInterviews(applicantId),
      this.getApplicantSkillsProfile(applicantId)
    ]);

    return {
      overview: {
        totalApplications: totalApplications.length,
        activeApplications: totalApplications.filter(app => ['applied', 'shortlisted', 'interview'].includes(app.status)).length,
        completedInterviews: interviews.filter(int => int.status === 'completed').length
      },
      applicationStatuses,
      interviews,
      skillsProfile,
      recentActivity: await this.getApplicantRecentActivity(applicantId)
    };
  }

  // Helper methods
  private async getTotalJobs(recruiterId: string) {
    return Job.count({ where: { recruiterId } });
  }

  private async getActiveJobs(recruiterId: string) {
    return Job.count({ where: { recruiterId, status: 'open' } });
  }

  private async getTotalApplications(recruiterId: string) {
    const jobs = await Job.findAll({ where: { recruiterId }, attributes: ['id'] });
    const jobIds = jobs.map(job => job.id);
    return Application.count({ where: { jobId: { [Op.in]: jobIds } } });
  }

  private async getTotalInterviews(recruiterId: string) {
    return Interview.count({ where: { recruiterId } });
  }

  private async getRecentMessages(recruiterId: string) {
    return Message.count({
      where: {
        [Op.or]: [
          { senderId: recruiterId },
          { recipientId: recruiterId }
        ],
        createdAt: {
          [Op.gte]: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
        }
      }
    });
  }

  private async getApplicationFunnel(recruiterId: string) {
    const jobs = await Job.findAll({ where: { recruiterId }, attributes: ['id'] });
    const jobIds = jobs.map(job => job.id);
    
    const statusCounts = await Application.findAll({
      where: { jobId: { [Op.in]: jobIds } },
      attributes: ['status', [Application.sequelize!.fn('COUNT', Application.sequelize!.col('id')), 'count']],
      group: ['status']
    });

    return statusCounts.reduce((acc: any, item: any) => {
      acc[item.status] = parseInt(item.dataValues.count);
      return acc;
    }, {});
  }

  private async getTopSkills(recruiterId: string) {
    const jobs = await Job.findAll({ where: { recruiterId }, attributes: ['id'] });
    const jobIds = jobs.map(job => job.id);
    
    const applications = await Application.findAll({
      where: { jobId: { [Op.in]: jobIds } },
      include: [{
        model: Applicant,
        as: 'applicant',
        attributes: ['skills']
      }]
    });

    const skillCounts: { [key: string]: number } = {};
    applications.forEach(app => {
      if (app.applicant?.skills) {
        try {
          const skills = JSON.parse(app.applicant.skills);
          skills.forEach((skill: string) => {
            skillCounts[skill] = (skillCounts[skill] || 0) + 1;
          });
        } catch (e) {
          // Ignore parsing errors
        }
      }
    });

    return Object.entries(skillCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([skill, count]) => ({ skill, count }));
  }

  private async getTrends(recruiterId: string) {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const [applicationsTrend, interviewsTrend] = await Promise.all([
      this.getApplicationsTrend(recruiterId, thirtyDaysAgo),
      this.getInterviewsTrend(recruiterId, thirtyDaysAgo)
    ]);

    return {
      applications: applicationsTrend,
      interviews: interviewsTrend
    };
  }

  private async getApplicationsTrend(recruiterId: string, since: Date) {
    const jobs = await Job.findAll({ where: { recruiterId }, attributes: ['id'] });
    const jobIds = jobs.map(job => job.id);
    
    return Application.findAll({
      where: {
        jobId: { [Op.in]: jobIds },
        createdAt: { [Op.gte]: since }
      },
      attributes: [
        [Application.sequelize!.fn('DATE', Application.sequelize!.col('createdAt')), 'date'],
        [Application.sequelize!.fn('COUNT', Application.sequelize!.col('id')), 'count']
      ],
      group: [Application.sequelize!.fn('DATE', Application.sequelize!.col('createdAt'))],
      order: [[Application.sequelize!.fn('DATE', Application.sequelize!.col('createdAt')), 'ASC']]
    });
  }

  private async getInterviewsTrend(recruiterId: string, since: Date) {
    return Interview.findAll({
      where: {
        recruiterId,
        createdAt: { [Op.gte]: since }
      },
      attributes: [
        [Interview.sequelize!.fn('DATE', Interview.sequelize!.col('createdAt')), 'date'],
        [Interview.sequelize!.fn('COUNT', Interview.sequelize!.col('id')), 'count']
      ],
      group: [Interview.sequelize!.fn('DATE', Interview.sequelize!.col('createdAt'))],
      order: [[Interview.sequelize!.fn('DATE', Interview.sequelize!.col('createdAt')), 'ASC']]
    });
  }

  private async getJobApplications(jobId: string) {
    return Application.findAll({
      where: { jobId },
      include: [{
        model: Applicant,
        as: 'applicant',
        include: [{
          model: User,
          as: 'user',
          attributes: ['firstName', 'lastName', 'email']
        }]
      }],
      order: [['createdAt', 'DESC']]
    });
  }

  private async getJobInterviews(jobId: string) {
    return Interview.findAll({
      where: { jobId },
      order: [['scheduledAt', 'ASC']]
    });
  }

  private async getJobSkillsBreakdown(jobId: string) {
    const applications = await Application.findAll({
      where: { jobId },
      include: [{
        model: Applicant,
        as: 'applicant',
        attributes: ['skills']
      }]
    });

    const skillCounts: { [key: string]: number } = {};
    applications.forEach(app => {
      if (app.applicant?.skills) {
        try {
          const skills = JSON.parse(app.applicant.skills);
          skills.forEach((skill: string) => {
            skillCounts[skill] = (skillCounts[skill] || 0) + 1;
          });
        } catch (e) {
          // Ignore parsing errors
        }
      }
    });

    return Object.entries(skillCounts)
      .sort(([,a], [,b]) => b - a)
      .map(([skill, count]) => ({ skill, count }));
  }

  private async getAverageResponseTime(jobId: string) {
    const applications = await Application.findAll({
      where: { jobId },
      attributes: ['createdAt', 'updatedAt']
    });

    if (applications.length === 0) return 0;

    const totalTime = applications.reduce((sum, app) => {
      const responseTime = new Date(app.updatedAt).getTime() - new Date(app.createdAt).getTime();
      return sum + responseTime;
    }, 0);

    return Math.round(totalTime / applications.length / (1000 * 60 * 60)); // Hours
  }

  private async getApplicantApplications(applicantId: string) {
    return Application.findAll({
      where: { applicantId },
      include: [{
        model: Job,
        as: 'job',
        attributes: ['title', 'company', 'location']
      }],
      order: [['createdAt', 'DESC']]
    });
  }

  private async getApplicationStatusBreakdown(applicantId: string) {
    const statusCounts = await Application.findAll({
      where: { applicantId },
      attributes: ['status', [Application.sequelize!.fn('COUNT', Application.sequelize!.col('id')), 'count']],
      group: ['status']
    });

    return statusCounts.reduce((acc: any, item: any) => {
      acc[item.status] = parseInt(item.dataValues.count);
      return acc;
    }, {});
  }

  private async getApplicantInterviews(applicantId: string) {
    return Interview.findAll({
      where: { applicantId },
      include: [{
        model: Job,
        as: 'job',
        attributes: ['title', 'company']
      }],
      order: [['scheduledAt', 'DESC']]
    });
  }

  private async getApplicantSkillsProfile(applicantId: string) {
    const applicant = await Applicant.findOne({
      where: { userId: applicantId },
      attributes: ['skills', 'matchScore']
    });

    if (!applicant?.skills) return null;

    try {
      const skills = JSON.parse(applicant.skills);
      return {
        skills,
        matchScore: applicant.matchScore
      };
    } catch (e) {
      return null;
    }
  }

  private async getApplicantRecentActivity(applicantId: string) {
    const [recentApplications, recentInterviews] = await Promise.all([
      Application.findAll({
        where: { applicantId },
        include: [{
          model: Job,
          as: 'job',
          attributes: ['title', 'company']
        }],
        order: [['updatedAt', 'DESC']],
        limit: 5
      }),
      Interview.findAll({
        where: { applicantId },
        include: [{
          model: Job,
          as: 'job',
          attributes: ['title', 'company']
        }],
        order: [['scheduledAt', 'DESC']],
        limit: 5
      })
    ]);

    return {
      applications: recentApplications,
      interviews: recentInterviews
    };
  }

  async getApplicationStatus(applicantId: string, applicationId: string) {
    return Application.findOne({
      where: { 
        id: applicationId,
        applicantId 
      },
      include: [{
        model: Job,
        as: 'job',
        attributes: ['title', 'company', 'location', 'status']
      }]
    });
  }
}

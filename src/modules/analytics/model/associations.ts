import { Job } from '../../jobs/model/job.model';
import { Application } from '../../applications/model/application.model';
import { Applicant } from '../../applicants/model/applicant.model';
import { Interview } from '../../messaging/model/interview.model';
import { Message } from '../../messaging/model/message.model';
import { User } from '../../user/model/user.model';

// Define associations
export const setupAssociations = () => {
  // Job associations
  Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
  Job.hasMany(Interview, { foreignKey: 'jobId', as: 'interviews' });

  // Application associations
  Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
  Application.belongsTo(Applicant, { foreignKey: 'applicantId', as: 'applicant' });

  // Applicant associations
  Applicant.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  Applicant.hasMany(Application, { foreignKey: 'applicantId', as: 'applications' });

  // Interview associations
  Interview.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
  Interview.belongsTo(Applicant, { foreignKey: 'applicantId', as: 'applicant' });

  // Message associations
  Message.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });
};

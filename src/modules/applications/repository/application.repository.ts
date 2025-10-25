import { Application } from '../model/application.model';

export class ApplicationRepository {
  async createApplication(data: Partial<Application>) {
    return Application.create(data);
  }

  async getByJob(jobId: string) {
    return Application.findAll({ where: { jobId } });
  }

  async getByApplicant(applicantId: string) {
    return Application.findAll({ where: { applicantId } });
  }

  async updateStatus(applicationId: string, status: string) {
    const application = await Application.findByPk(applicationId);
    if (!application) return null;
    return application.update({ status });
  }
}

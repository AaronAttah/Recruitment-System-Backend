import { ApplicationRepository } from '../repository/application.repository';

export class ApplicationService {
  private repo = new ApplicationRepository();

  async submitApplication(input: any) {
    // Add validation, maybe call resume-upload/parse here if needed
    return this.repo.createApplication(input);
  }

  async getApplicationsByJob(jobId: string) {
    return this.repo.getByJob(jobId);
  }

  async getApplicationsByApplicant(applicantId: string) {
    return this.repo.getByApplicant(applicantId);
  }

  async updateStatus(appId: string, status: string) {
    return this.repo.updateStatus(appId, status);
  }
}

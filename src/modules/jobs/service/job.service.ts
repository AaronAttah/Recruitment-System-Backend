import { JobRepository } from '../repository/job.repository';

export class JobService {
  private jobRepo: JobRepository;
  constructor() {
    this.jobRepo = new JobRepository();
  }

  async createJob(input: any) {
    // Add validation/logic here as needed
    return await this.jobRepo.createJob(input);
  }

  async listJobs() {
    return await this.jobRepo.listJobs();
  }

  async updateJob(jobId: string, data: any) {
    return await this.jobRepo.updateJob(jobId, data);
  }

  async deleteJob(jobId: string) {
    return await this.jobRepo.deleteJob(jobId);
  }
}

import { Job } from '../model/job.model';

export class JobRepository {
  async createJob(data: Job): Promise<Job | null> {
    return await Job.create(data);
  }

  async listJobs() {
    return await Job.findAll();
  }

  async findById(jobId: string) {
    return await Job.findByPk(jobId);
  }

  async updateJob(jobId: string, data: Partial<Job>) {
    const job = await Job.findByPk(jobId);
    if (!job) return null;
    return await job.update(data);
  }

  async deleteJob(jobId: string) {
    const job = await Job.findByPk(jobId);
    if (!job) return null;
    await job.destroy();
    return true;
  }
}

import { TalentPoolRepository } from '../repository/talent-pool.repository';
import { Applicant } from '../../applicants/model/applicant.model';
import { Job } from '../../jobs/model/job.model';

export class TalentPoolService {
  private repo = new TalentPoolRepository();

  async addToPool(recruiterId: string, data: {
    applicantId: string;
    jobId?: string;
    poolName?: string;
    tags?: string[];
    notes?: string;
    rating?: number;
  }) {
    // Check if candidate is already in the same pool for the same job
    const existing = await this.repo.getCandidateById(recruiterId, data.applicantId);
    if (existing && existing.jobId === data.jobId) {
      throw new Error('Candidate already exists in this pool for this job');
    }

    const poolData = {
      recruiterId,
      applicantId: data.applicantId,
      jobId: data.jobId || null,
      poolName: data.poolName || 'General',
      tags: data.tags ? JSON.stringify(data.tags) : null,
      notes: data.notes || null,
      rating: data.rating || null,
    };

    return this.repo.addToPool(poolData);
  }

  async getPool(recruiterId: string, poolName?: string) {
    return this.repo.getPoolByRecruiter(recruiterId, poolName);
  }

  async getCandidate(recruiterId: string, candidateId: string) {
    return this.repo.getCandidateById(recruiterId, candidateId);
  }

  async updateCandidate(recruiterId: string, candidateId: string, data: {
    poolName?: string;
    tags?: string[];
    notes?: string;
    rating?: number;
    status?: 'active' | 'archived' | 'hired';
  }) {
    const updateData: any = { ...data };
    if (data.tags) {
      updateData.tags = JSON.stringify(data.tags);
    }

    return this.repo.updateCandidate(candidateId, updateData);
  }

  async removeFromPool(recruiterId: string, candidateId: string) {
    const candidate = await this.repo.getCandidateById(recruiterId, candidateId);
    if (!candidate) {
      throw new Error('Candidate not found in your talent pool');
    }
    return this.repo.removeFromPool(candidateId);
  }

  async searchCandidates(recruiterId: string, searchParams: {
    poolName?: string;
    tags?: string[];
    status?: string;
    rating?: number;
    skills?: string[];
  }) {
    return this.repo.searchCandidates(recruiterId, searchParams);
  }

  async getPoolStats(recruiterId: string) {
    return this.repo.getPoolStats(recruiterId);
  }

  async getRecentActivity(recruiterId: string, limit?: number) {
    return this.repo.getRecentActivity(recruiterId, limit);
  }

  async getCandidateDetails(recruiterId: string, candidateId: string) {
    const candidate = await this.repo.getCandidateById(recruiterId, candidateId);
    if (!candidate) return null;

    // Get additional candidate information
    const [applicant, job] = await Promise.all([
      Applicant.findOne({ where: { userId: candidate.applicantId } }),
      candidate.jobId ? Job.findByPk(candidate.jobId) : null
    ]);

    return {
      ...candidate.toJSON(),
      applicant,
      job,
      tags: candidate.tags ? JSON.parse(candidate.tags) : []
    };
  }

  async bulkAddToPool(recruiterId: string, candidates: Array<{
    applicantId: string;
    jobId?: string;
    poolName?: string;
    tags?: string[];
  }>) {
    const results = [];
    for (const candidate of candidates) {
      try {
        const result = await this.addToPool(recruiterId, candidate);
        results.push({ success: true, data: result });
      } catch (error) {
        results.push({ 
          success: false, 
          error: error instanceof Error ? error.message : String(error),
          applicantId: candidate.applicantId
        });
      }
    }
    return results;
  }

  async getPoolsList(recruiterId: string) {
    const pools = await this.repo.getPoolByRecruiter(recruiterId);
    const uniquePools = [...new Set(pools.map(pool => pool.poolName))];
    
    return uniquePools.map(poolName => ({
      name: poolName,
      count: pools.filter(pool => pool.poolName === poolName).length
    }));
  }
}

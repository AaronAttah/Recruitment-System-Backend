import { TalentPool } from '../model/talent-pool.model';
import { Op } from 'sequelize';

export class TalentPoolRepository {
  async addToPool(data: Partial<TalentPool>) {
    return TalentPool.create(data);
  }

  async getPoolByRecruiter(recruiterId: string, poolName?: string) {
    const whereClause: any = { recruiterId };
    if (poolName) whereClause.poolName = poolName;

    return TalentPool.findAll({
      where: whereClause,
      order: [['addedAt', 'DESC']]
    });
  }

  async getCandidateById(recruiterId: string, candidateId: string) {
    return TalentPool.findOne({
      where: { recruiterId, id: candidateId }
    });
  }

  async updateCandidate(candidateId: string, data: Partial<TalentPool>) {
    const candidate = await TalentPool.findByPk(candidateId);
    if (!candidate) return null;
    return candidate.update(data);
  }

  async removeFromPool(candidateId: string) {
    const candidate = await TalentPool.findByPk(candidateId);
    if (!candidate) return null;
    return candidate.destroy();
  }

  async searchCandidates(recruiterId: string, searchParams: {
    poolName?: string;
    tags?: string[];
    status?: string;
    rating?: number;
    skills?: string[];
  }) {
    const whereClause: any = { recruiterId };
    
    if (searchParams.poolName) {
      whereClause.poolName = searchParams.poolName;
    }
    
    if (searchParams.status) {
      whereClause.status = searchParams.status;
    }
    
    if (searchParams.rating) {
      whereClause.rating = { [Op.gte]: searchParams.rating };
    }
    
    if (searchParams.tags && searchParams.tags.length > 0) {
      whereClause.tags = {
        [Op.or]: searchParams.tags.map(tag => ({
          [Op.like]: `%${tag}%`
        }))
      };
    }

    return TalentPool.findAll({
      where: whereClause,
      order: [['addedAt', 'DESC']]
    });
  }

  async getPoolStats(recruiterId: string) {
    const [totalCandidates, activeCandidates, poolBreakdown, ratingBreakdown] = await Promise.all([
      TalentPool.count({ where: { recruiterId } }),
      TalentPool.count({ where: { recruiterId, status: 'active' } }),
      this.getPoolBreakdown(recruiterId),
      this.getRatingBreakdown(recruiterId)
    ]);

    return {
      totalCandidates,
      activeCandidates,
      poolBreakdown,
      ratingBreakdown
    };
  }

  private async getPoolBreakdown(recruiterId: string) {
    const pools = await TalentPool.findAll({
      where: { recruiterId },
      attributes: [
        'poolName',
        [TalentPool.sequelize!.fn('COUNT', TalentPool.sequelize!.col('id')), 'count']
      ],
      group: ['poolName']
    });

    return pools.map(pool => ({
      poolName: pool.poolName,
      count: parseInt(pool.dataValues.count)
    }));
  }

  private async getRatingBreakdown(recruiterId: string) {
    const ratings = await TalentPool.findAll({
      where: { 
        recruiterId,
        rating: { [Op.not]: null }
      },
      attributes: [
        'rating',
        [TalentPool.sequelize!.fn('COUNT', TalentPool.sequelize!.col('id')), 'count']
      ],
      group: ['rating']
    });

    return ratings.map(rating => ({
      rating: rating.rating,
      count: parseInt(rating.dataValues.count)
    }));
  }

  async getRecentActivity(recruiterId: string, limit: number = 10) {
    return TalentPool.findAll({
      where: { recruiterId },
      order: [['updatedAt', 'DESC']],
      limit
    });
  }
}

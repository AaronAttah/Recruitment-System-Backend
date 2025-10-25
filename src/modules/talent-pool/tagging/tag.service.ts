import { TalentPool } from '../model/talent-pool.model';
import { Op } from 'sequelize';

export class TagService {
  async getPopularTags(recruiterId: string, limit: number = 20) {
    const candidates = await TalentPool.findAll({
      where: { 
        recruiterId,
        tags: { [Op.not]: null }
      },
      attributes: ['tags']
    });

    const tagCounts: { [key: string]: number } = {};
    
    candidates.forEach(candidate => {
      if (candidate.tags) {
        try {
          const tags = JSON.parse(candidate.tags);
          tags.forEach((tag: string) => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
          });
        } catch (e) {
          // Ignore parsing errors
        }
      }
    });

    return Object.entries(tagCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, limit)
      .map(([tag, count]) => ({ tag, count }));
  }

  async getTagsByPool(recruiterId: string, poolName: string) {
    const candidates = await TalentPool.findAll({
      where: { 
        recruiterId,
        poolName,
        tags: { [Op.not]: null }
      },
      attributes: ['tags']
    });

    const tagCounts: { [key: string]: number } = {};
    
    candidates.forEach(candidate => {
      if (candidate.tags) {
        try {
          const tags = JSON.parse(candidate.tags);
          tags.forEach((tag: string) => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
          });
        } catch (e) {
          // Ignore parsing errors
        }
      }
    });

    return Object.entries(tagCounts)
      .sort(([,a], [,b]) => b - a)
      .map(([tag, count]) => ({ tag, count }));
  }

  async searchByTags(recruiterId: string, tags: string[]) {
    const whereClause = {
      recruiterId,
      tags: {
        [Op.or]: tags.map(tag => ({
          [Op.like]: `%${tag}%`
        }))
      }
    };

    return TalentPool.findAll({
      where: whereClause,
      order: [['addedAt', 'DESC']]
    });
  }

  async getTagSuggestions(recruiterId: string, query: string) {
    const candidates = await TalentPool.findAll({
      where: { 
        recruiterId,
        tags: { [Op.like]: `%${query}%` }
      },
      attributes: ['tags']
    });

    const suggestions = new Set<string>();
    
    candidates.forEach(candidate => {
      if (candidate.tags) {
        try {
          const tags = JSON.parse(candidate.tags);
          tags.forEach((tag: string) => {
            if (tag.toLowerCase().includes(query.toLowerCase())) {
              suggestions.add(tag);
            }
          });
        } catch (e) {
          // Ignore parsing errors
        }
      }
    });

    return Array.from(suggestions).slice(0, 10);
  }

  async getTaggedCandidatesCount(recruiterId: string) {
    const [total, tagged] = await Promise.all([
      TalentPool.count({ where: { recruiterId } }),
      TalentPool.count({ 
        where: { 
          recruiterId,
          tags: { [Op.not]: null }
        }
      })
    ]);

    return {
      total,
      tagged,
      untagged: total - tagged
    };
  }
}

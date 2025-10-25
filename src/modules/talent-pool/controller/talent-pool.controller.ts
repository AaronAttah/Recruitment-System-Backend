import { Request, Response } from 'express';
import { TalentPoolService } from '../service/talent-pool.service';

const service = new TalentPoolService();

export const addToPool = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { applicantId, jobId, poolName, tags, notes, rating } = req.body;
    
    const candidate = await service.addToPool(recruiterId, {
      applicantId,
      jobId,
      poolName,
      tags,
      notes,
      rating
    });
    
    return res.status(201).json(candidate);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getPool = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { poolName } = req.query;
    
    const pool = await service.getPool(recruiterId, poolName as string);
    return res.json(pool);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getCandidate = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { candidateId } = req.params;
    
    const candidate = await service.getCandidateDetails(recruiterId, candidateId);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    
    return res.json(candidate);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const updateCandidate = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { candidateId } = req.params;
    const { poolName, tags, notes, rating, status } = req.body;
    
    const candidate = await service.updateCandidate(recruiterId, candidateId, {
      poolName,
      tags,
      notes,
      rating,
      status
    });
    
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    
    return res.json(candidate);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const removeFromPool = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { candidateId } = req.params;
    
    await service.removeFromPool(recruiterId, candidateId);
    return res.json({ message: 'Candidate removed from pool' });
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const searchCandidates = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { poolName, tags, status, rating, skills } = req.query;
    
    const candidates = await service.searchCandidates(recruiterId, {
      poolName: poolName as string,
      tags: tags ? (tags as string).split(',') : undefined,
      status: status as string,
      rating: rating ? parseInt(rating as string) : undefined,
      skills: skills ? (skills as string).split(',') : undefined
    });
    
    return res.json(candidates);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getPoolStats = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const stats = await service.getPoolStats(recruiterId);
    return res.json(stats);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getRecentActivity = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { limit } = req.query;
    
    const activity = await service.getRecentActivity(recruiterId, limit ? parseInt(limit as string) : 10);
    return res.json(activity);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const bulkAddToPool = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { candidates } = req.body;
    
    const results = await service.bulkAddToPool(recruiterId, candidates);
    return res.json({ results });
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getPoolsList = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const pools = await service.getPoolsList(recruiterId);
    return res.json(pools);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

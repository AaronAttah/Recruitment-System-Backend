import { Request, Response } from 'express';
import { TagService } from './tag.service';

const service = new TagService();

export const getPopularTags = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { limit } = req.query;
    
    const tags = await service.getPopularTags(recruiterId, limit ? parseInt(limit as string) : 20);
    return res.json(tags);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getTagsByPool = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { poolName } = req.params;
    
    const tags = await service.getTagsByPool(recruiterId, poolName);
    return res.json(tags);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const searchByTags = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { tags } = req.query;
    
    if (!tags) {
      return res.status(400).json({ error: 'Tags parameter is required' });
    }
    
    const tagArray = (tags as string).split(',');
    const candidates = await service.searchByTags(recruiterId, tagArray);
    return res.json(candidates);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getTagSuggestions = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }
    
    const suggestions = await service.getTagSuggestions(recruiterId, q as string);
    return res.json(suggestions);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

export const getTaggedCandidatesCount = async (req: Request, res: Response) => {
  try {
    const recruiterId = (req as any).user.id;
    const counts = await service.getTaggedCandidatesCount(recruiterId);
    return res.json(counts);
  } catch (error) {
    return res.status(400).json({ error: error instanceof Error ? error.message : String(error) });
  }
};

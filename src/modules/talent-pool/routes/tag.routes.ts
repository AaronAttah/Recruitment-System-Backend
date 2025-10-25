import { Router } from 'express';
import { 
  getPopularTags, 
  getTagsByPool, 
  searchByTags, 
  getTagSuggestions, 
  getTaggedCandidatesCount 
} from '../tagging/tag.controller';
import { authRecruiter } from '../../../middleware/auth';

const router = Router();

// All routes require recruiter authentication
router.use(authRecruiter);

router.get('/popular', getPopularTags);
router.get('/pool/:poolName', getTagsByPool);
router.get('/search', searchByTags);
router.get('/suggestions', getTagSuggestions);
router.get('/counts', getTaggedCandidatesCount);

export default router;

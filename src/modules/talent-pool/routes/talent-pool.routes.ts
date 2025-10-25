import { Router } from 'express';
import { 
  addToPool, 
  getPool, 
  getCandidate, 
  updateCandidate, 
  removeFromPool, 
  searchCandidates, 
  getPoolStats, 
  getRecentActivity, 
  bulkAddToPool, 
  getPoolsList 
} from '../controller/talent-pool.controller';
import { authRecruiter } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { addToPoolSchema, updateCandidateSchema, bulkAddToPoolSchema } from '../validation/talent-pool.schema';

const router = Router();

// All routes require recruiter authentication
router.use(authRecruiter);

// Pool management
router.post('/', validate(addToPoolSchema), addToPool);
router.get('/', getPool);
router.get('/pools', getPoolsList);
router.get('/stats', getPoolStats);
router.get('/activity', getRecentActivity);

// Candidate management
router.get('/candidate/:candidateId', getCandidate);
router.put('/candidate/:candidateId', validate(updateCandidateSchema), updateCandidate);
router.delete('/candidate/:candidateId', removeFromPool);

// Search and bulk operations
router.get('/search', searchCandidates);
router.post('/bulk-add', validate(bulkAddToPoolSchema), bulkAddToPool);

export default router;

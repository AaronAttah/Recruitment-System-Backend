import { Router } from 'express';
import { createJob, listJobs, updateJob, deleteJob } from '../controller/job.controller';
import { authRecruiter } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { jobCreateSchema, jobUpdateSchema } from '../validation/job.schema';

const router = Router();

router.post('/', authRecruiter, validate(jobCreateSchema), createJob);
router.get('/', listJobs);
router.put('/:id', authRecruiter, validate(jobUpdateSchema), updateJob);
router.delete('/:id', authRecruiter, deleteJob);

export default router;

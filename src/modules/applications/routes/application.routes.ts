import { Router } from 'express';
import { submitApplication, getApplicationsByJob, getApplicationsByApplicant, updateApplicationStatus } from '../controller/application.controller';
import { authJWT, authRecruiter } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { applicationSubmitSchema, applicationStatusSchema } from '../validation/application.schema';

const router = Router();

router.post('/', authJWT, validate(applicationSubmitSchema), submitApplication); // Apply (applicant)
router.get('/job/:jobId', authRecruiter, getApplicationsByJob); // View for recruiter
router.get('/applicant/:applicantId', authJWT, getApplicationsByApplicant); // For applicant
router.patch('/:id/status', authRecruiter, validate(applicationStatusSchema), updateApplicationStatus); // Recruiter updates status

export default router;

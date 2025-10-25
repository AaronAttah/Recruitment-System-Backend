import { Router } from 'express';
import { scheduleInterview, getInterviews, getInterviewsByJob, updateInterviewStatus, rescheduleInterview } from '../scheduler/interview.controller';
import { authJWT, authRecruiter } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { scheduleInterviewSchema, updateInterviewStatusSchema, rescheduleInterviewSchema } from '../validation/interview.schema';

const router = Router();

router.post('/', authRecruiter, validate(scheduleInterviewSchema), scheduleInterview);
router.get('/', authJWT, getInterviews);
router.get('/job/:jobId', authJWT, getInterviewsByJob);
router.patch('/:interviewId/status', authJWT, validate(updateInterviewStatusSchema), updateInterviewStatus);
router.patch('/:interviewId/reschedule', authJWT, validate(rescheduleInterviewSchema), rescheduleInterview);

export default router;

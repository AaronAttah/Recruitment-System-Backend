import { Router } from 'express';
import { getRecruiterDashboard, getJobAnalytics, getApplicantDashboard, getApplicationStatus } from '../controller/analytics.controller';
import { authJWT, authRecruiter } from '../../../middleware/auth';
import path from 'path';

const router = Router();

// Serve analytics dashboard
router.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, '../dashboard/analytics.html'));
});

// Recruiter analytics
router.get('/recruiter/dashboard', authRecruiter, getRecruiterDashboard);
router.get('/recruiter/job/:jobId', authRecruiter, getJobAnalytics);

// Applicant analytics
router.get('/applicant/dashboard', authJWT, getApplicantDashboard);
router.get('/applicant/application/:applicationId', authJWT, getApplicationStatus);

export default router;

import { Router, Request } from 'express';
import { registerApplicant, getApplicantByUser, uploadResume } from '../controller/applicant.controller';
import { authJWT } from '../../../middleware/auth';
import { validate } from '../../../middleware/validate';
import { applicantRegisterSchema } from '../validation/applicant.schema';
import multer, { FileFilterCallback } from 'multer';
import path from 'path';

const router = Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if ([".pdf", ".doc", ".docx"].includes(ext)) return cb(null, true);
    cb(new Error('Only PDF, DOC, and DOCX files allowed'));
  },
});

router.post('/resume', authJWT, upload.single('resume'), uploadResume);
router.post('/', authJWT, validate(applicantRegisterSchema), registerApplicant);
router.get('/user/:userId', authJWT, getApplicantByUser);

export default router;

import { Router } from 'express';
import { EnrollmentController } from '../controllers/enrollmentController.js';
import { authGuard } from '../middleware/auth.js';

const router = Router();

router.post('/', authGuard, EnrollmentController.enroll);
router.get('/my', authGuard, EnrollmentController.getMyEnrollments);
router.post('/progress', authGuard, EnrollmentController.toggleLessonCompletion);

export default router;

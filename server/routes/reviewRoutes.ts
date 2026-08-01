import { Router } from 'express';
import { ReviewController } from '../controllers/reviewController.js';
import { authGuard } from '../middleware/auth.js';

const router = Router();

router.get('/course/:courseId', ReviewController.getReviews);
router.post('/', authGuard, ReviewController.addReview);
router.delete('/:id', authGuard, ReviewController.deleteReview);

export default router;

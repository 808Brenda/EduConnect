import { Router } from 'express';
import { UserController } from '../controllers/userController.js';
import { authGuard } from '../middleware/auth.js';

const router = Router();

router.put('/profile', authGuard, UserController.updateProfile);

export default router;

import { Router } from 'express';
import { UserController } from '../controllers/userController.js';
import { authGuard } from '../middleware/auth.js';

const router = Router();

router.post('/register', UserController.register);
router.post('/login', UserController.login);
router.get('/me', authGuard, UserController.getMe);

export default router;

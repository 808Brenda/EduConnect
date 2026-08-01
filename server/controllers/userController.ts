import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { UserService } from '../services/userService.js';

export class UserController {
  static async register(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await UserService.register(req.body);
      res.status(201).json(result);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  }

  static async login(req: AuthRequest, res: Response): Promise<void> {
    try {
      const result = await UserService.login(req.body);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  }

  static getMe(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }
      const user = UserService.getUserById(req.user.id);
      res.status(200).json({ user });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  }

  static updateProfile(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }
      const updatedUser = UserService.updateUserProfile(req.user.id, req.body);
      res.status(200).json({ user: updatedUser });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
    }
  }
}

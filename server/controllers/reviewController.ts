import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { ReviewService } from '../services/reviewService.js';
import { UserService } from '../services/userService.js';

export class ReviewController {
  static getReviews(req: AuthRequest, res: Response): void {
    try {
      const { courseId } = req.params;
      const reviews = ReviewService.getReviewsByCourse(courseId);
      res.status(200).json(reviews);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to retrieve reviews.' });
    }
  }

  static addReview(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { courseId, rating, comment } = req.body;
      const userProfile = UserService.getUserById(req.user.id);

      const review = ReviewService.addReview(
        req.user.id,
        userProfile.name || req.user.username,
        userProfile.avatarUrl,
        courseId,
        rating,
        comment
      );

      res.status(201).json(review);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to submit review.' });
    }
  }

  static deleteReview(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { id } = req.params;
      ReviewService.deleteReview(id, req.user.id);
      res.status(200).json({ message: 'Review successfully removed.' });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to delete review.' });
    }
  }
}

import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { EnrollmentService } from '../services/enrollmentService.js';

export class EnrollmentController {
  static enroll(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { courseId } = req.body;
      if (!courseId) {
        res.status(400).json({ message: 'Course ID is required for enrollment.' });
        return;
      }

      const enrollment = EnrollmentService.enrollUserInCourse(req.user.id, courseId);
      res.status(201).json(enrollment);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Enrollment failed.' });
    }
  }

  static getMyEnrollments(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const enrollments = EnrollmentService.getUserEnrollments(req.user.id);
      res.status(200).json(enrollments);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to retrieve enrollments.' });
    }
  }

  static toggleLessonCompletion(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { courseId, lessonId } = req.body;
      if (!courseId || !lessonId) {
        res.status(400).json({ message: 'Course ID and Lesson ID are required.' });
        return;
      }

      const enrollment = EnrollmentService.toggleLessonCompletion(req.user.id, courseId, lessonId);
      res.status(200).json(enrollment);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to update progress.' });
    }
  }
}

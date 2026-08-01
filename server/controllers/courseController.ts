import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { CourseService } from '../services/courseService.js';
import { EnrollmentService } from '../services/enrollmentService.js';
import { UserService } from '../services/userService.js';

export class CourseController {
  static getCourses(req: AuthRequest, res: Response): void {
    try {
      const { category, search, level, sortBy } = req.query;
      const courses = CourseService.getAllCourses({
        category: category as string,
        search: search as string,
        level: level as string,
        sortBy: sortBy as any
      });

      res.status(200).json(courses);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to retrieve courses' });
    }
  }

  static getCourseById(req: AuthRequest, res: Response): void {
    try {
      const { id } = req.params;
      const course = CourseService.getCourseById(id);

      let isEnrolled = false;
      let isInstructor = false;

      if (req.user) {
        isEnrolled = EnrollmentService.isUserEnrolled(req.user.id, course.id);
        isInstructor = course.instructorId === req.user.id;
      }

      res.status(200).json({
        course,
        isEnrolled,
        isInstructor
      });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Course not found' });
    }
  }

  static createCourse(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const userProfile = UserService.getUserById(req.user.id);
      
      const course = CourseService.createCourse(
        req.user.id,
        userProfile.name || req.user.username,
        userProfile.avatarUrl,
        req.body
      );

      res.status(201).json(course);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to create course' });
    }
  }

  static updateCourse(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { id } = req.params;
      const updatedCourse = CourseService.updateCourse(id, req.user.id, req.body);
      res.status(200).json(updatedCourse);
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to update course' });
    }
  }

  static deleteCourse(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const { id } = req.params;
      CourseService.deleteCourse(id, req.user.id);
      res.status(200).json({ message: 'Course successfully deleted.' });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to delete course' });
    }
  }

  static getCategories(req: AuthRequest, res: Response): void {
    try {
      const categories = CourseService.getCategories();
      res.status(200).json(categories);
    } catch (err: any) {
      res.status(500).json({ message: 'Failed to retrieve categories' });
    }
  }

  static getInstructorCourses(req: AuthRequest, res: Response): void {
    try {
      if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
      }

      const courses = CourseService.getInstructorCourses(req.user.id);
      
      // Calculate total earnings & metrics for instructor
      const totalStudents = courses.reduce((acc, c) => acc + c.enrolledCount, 0);
      const totalRevenue = courses.reduce((acc, c) => acc + (c.enrolledCount * c.price), 0);
      const avgRating = courses.length > 0
        ? Number((courses.reduce((acc, c) => acc + c.averageRating, 0) / courses.length).toFixed(1))
        : 0;

      res.status(200).json({
        courses,
        stats: {
          totalCourses: courses.length,
          totalStudents,
          totalRevenue,
          averageRating: avgRating
        }
      });
    } catch (err: any) {
      res.status(err.status || 500).json({ message: err.message || 'Failed to retrieve instructor courses' });
    }
  }
}

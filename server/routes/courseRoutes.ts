import { Router } from 'express';
import { CourseController } from '../controllers/courseController.js';
import { authGuard, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', CourseController.getCourses);
router.get('/categories', CourseController.getCategories);
router.get('/instructor', authGuard, CourseController.getInstructorCourses);
router.get('/:id', optionalAuth, CourseController.getCourseById);

router.post('/', authGuard, CourseController.createCourse);
router.put('/:id', authGuard, CourseController.updateCourse);
router.delete('/:id', authGuard, CourseController.deleteCourse);

export default router;

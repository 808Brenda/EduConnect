import { db, EnrollmentDoc, CourseDoc } from '../db/database.js';

export interface EnrolledCourseResponse {
  enrollment: EnrollmentDoc;
  course: CourseDoc;
  progressPercentage: number;
}

export class EnrollmentService {
  static enrollUserInCourse(userId: string, courseId: string): EnrollmentDoc {
    const course = db.courses.find(c => c.id === courseId);
    if (!course) {
      throw { status: 404, message: 'Course not found.' };
    }

    const existing = db.enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (existing) {
      return existing; // Already enrolled
    }

    const newEnrollment: EnrollmentDoc = {
      id: `enr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      userId,
      courseId,
      enrolledAt: new Date().toISOString(),
      completedLessonIds: []
    };

    db.enrollments.push(newEnrollment);

    // Increment course enrolled count
    course.enrolledCount += 1;

    db.commit();

    return newEnrollment;
  }

  static getUserEnrollments(userId: string): EnrolledCourseResponse[] {
    const userEnrollments = db.enrollments.filter(e => e.userId === userId);

    return userEnrollments
      .map(enrollment => {
        const course = db.courses.find(c => c.id === enrollment.courseId);
        if (!course) return null;

        const totalLessons = course.lessons.length || 1;
        const completedCount = enrollment.completedLessonIds.length;
        const progressPercentage = Math.round((completedCount / totalLessons) * 100);

        return {
          enrollment,
          course,
          progressPercentage
        };
      })
      .filter((item): item is EnrolledCourseResponse => item !== null);
  }

  static isUserEnrolled(userId: string, courseId: string): boolean {
    return db.enrollments.some(e => e.userId === userId && e.courseId === courseId);
  }

  static toggleLessonCompletion(userId: string, courseId: string, lessonId: string): EnrollmentDoc {
    const enrollment = db.enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (!enrollment) {
      throw { status: 404, message: 'You are not enrolled in this course.' };
    }

    const index = enrollment.completedLessonIds.indexOf(lessonId);
    if (index === -1) {
      enrollment.completedLessonIds.push(lessonId);
    } else {
      enrollment.completedLessonIds.splice(index, 1);
    }

    db.commit();
    return enrollment;
  }
}

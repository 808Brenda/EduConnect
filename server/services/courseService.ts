import { db, CourseDoc, LessonDoc } from '../db/database.js';

export interface CourseFilterParams {
  category?: string;
  search?: string;
  level?: string;
  sortBy?: 'popular' | 'rating' | 'newest' | 'price-asc' | 'price-desc';
}

export class CourseService {
  static getAllCourses(filters: CourseFilterParams = {}): CourseDoc[] {
    let result = [...db.courses];

    // Filter by Category
    if (filters.category && filters.category !== 'All') {
      const catLower = filters.category.toLowerCase();
      result = result.filter(c => c.category.toLowerCase() === catLower);
    }

    // Filter by Search Keyword (Title, Description, Category, Instructor)
    if (filters.search && filters.search.trim() !== '') {
      const query = filters.search.toLowerCase().trim();
      result = result.filter(c =>
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.instructorName.toLowerCase().includes(query)
      );
    }

    // Filter by Skill Level
    if (filters.level && filters.level !== 'All') {
      result = result.filter(c => c.level.toLowerCase() === filters.level!.toLowerCase());
    }

    // Sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'popular':
          result.sort((a, b) => b.enrolledCount - a.enrolledCount);
          break;
        case 'rating':
          result.sort((a, b) => b.averageRating - a.averageRating);
          break;
        case 'newest':
          result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
      }
    } else {
      // Default: sort by newest
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }

  static getCourseById(courseId: string): CourseDoc {
    const course = db.courses.find(c => c.id === courseId);
    if (!course) {
      throw { status: 404, message: 'Course not found.' };
    }
    return course;
  }

  static createCourse(
    instructorId: string,
    instructorName: string,
    instructorAvatar: string | undefined,
    data: {
      title: string;
      description: string;
      category: string;
      price: number;
      thumbnailUrl?: string;
      level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
      duration?: string;
      lessons?: LessonDoc[];
    }
  ): CourseDoc {
    if (!data.title || !data.description || !data.category) {
      throw { status: 400, message: 'Title, description, and category are required.' };
    }

    if (typeof data.price !== 'number' || data.price < 0) {
      throw { status: 400, message: 'Price must be a non-negative number.' };
    }

    const newCourse: CourseDoc = {
      id: `crs_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title: data.title.trim(),
      description: data.description.trim(),
      category: data.category.trim(),
      price: Number(data.price),
      instructorId,
      instructorName,
      instructorAvatar,
      thumbnailUrl: data.thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      level: data.level || 'Beginner',
      duration: data.duration || '2h 30m',
      lessons: data.lessons && data.lessons.length > 0 ? data.lessons : [
        {
          id: `lsn_${Date.now()}_1`,
          title: 'Course Orientation & Principles',
          duration: '15m',
          content: 'Welcome to this comprehensive course! Here you will learn core principles and foundational modules.',
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
          isFreePreview: true
        }
      ],
      averageRating: 0,
      reviewCount: 0,
      enrolledCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.courses.push(newCourse);
    db.commit();

    return newCourse;
  }

  static updateCourse(
    courseId: string,
    userId: string,
    updates: Partial<CourseDoc>
  ): CourseDoc {
    const course = db.courses.find(c => c.id === courseId);
    if (!course) {
      throw { status: 404, message: 'Course not found.' };
    }

    // Authorization check: only owner instructor can modify
    if (course.instructorId !== userId) {
      throw { status: 403, message: 'Forbidden: You can only edit your own courses.' };
    }

    if (updates.title !== undefined) course.title = updates.title.trim();
    if (updates.description !== undefined) course.description = updates.description.trim();
    if (updates.category !== undefined) course.category = updates.category.trim();
    if (updates.price !== undefined) course.price = Number(updates.price);
    if (updates.thumbnailUrl !== undefined) course.thumbnailUrl = updates.thumbnailUrl.trim();
    if (updates.level !== undefined) course.level = updates.level;
    if (updates.duration !== undefined) course.duration = updates.duration.trim();
    if (updates.lessons !== undefined) course.lessons = updates.lessons;

    course.updatedAt = new Date().toISOString();

    db.commit();
    return course;
  }

  static deleteCourse(courseId: string, userId: string): void {
    const index = db.courses.findIndex(c => c.id === courseId);
    if (index === -1) {
      throw { status: 404, message: 'Course not found.' };
    }

    const course = db.courses[index];
    if (course.instructorId !== userId) {
      throw { status: 403, message: 'Forbidden: You can only remove your own courses.' };
    }

    // Remove course
    db.courses.splice(index, 1);

    // Clean up associated enrollments and reviews
    for (let i = db.enrollments.length - 1; i >= 0; i--) {
      if (db.enrollments[i].courseId === courseId) {
        db.enrollments.splice(i, 1);
      }
    }

    for (let i = db.reviews.length - 1; i >= 0; i--) {
      if (db.reviews[i].courseId === courseId) {
        db.reviews.splice(i, 1);
      }
    }

    db.commit();
  }

  static getCategories(): { name: string; count: number }[] {
    const categoryMap: Record<string, number> = {};
    db.courses.forEach(c => {
      categoryMap[c.category] = (categoryMap[c.category] || 0) + 1;
    });

    return Object.entries(categoryMap).map(([name, count]) => ({ name, count }));
  }

  static getInstructorCourses(instructorId: string): CourseDoc[] {
    return db.courses.filter(c => c.instructorId === instructorId);
  }
}

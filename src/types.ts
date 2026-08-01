export type UserRole = 'student' | 'instructor';

export interface User {
  id: string;
  email: string;
  username: string;
  name?: string;
  bio?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  videoUrl?: string;
  isFreePreview?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  instructorId: string;
  instructorName: string;
  instructorAvatar?: string;
  thumbnailUrl: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  lessons: Lesson[];
  averageRating: number;
  reviewCount: number;
  enrolledCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1 to 5
  comment: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface CourseFilter {
  category: string;
  search: string;
  level: string;
  sortBy: 'popular' | 'rating' | 'newest' | 'price-asc' | 'price-desc';
}

export interface CourseStats {
  totalCourses: number;
  totalStudents: number;
  totalRevenue: number;
  averageRating: number;
}

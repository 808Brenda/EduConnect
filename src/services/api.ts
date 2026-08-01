import { User, Course, Enrollment, Review, AuthResponse, CourseFilter, CourseStats } from '../types';

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('educonnect_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }

  return data as T;
}

export const api = {
  // Auth
  register: (payload: { email: string; username: string; password: string; role?: string; name?: string }) =>
    request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getMe: () => request<{ user: User }>('/auth/me'),

  updateProfile: (payload: { name?: string; bio?: string; avatarUrl?: string; role?: string }) =>
    request<{ user: User }>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  // Courses
  getCourses: (filters: Partial<CourseFilter> = {}) => {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.search) params.append('search', filters.search);
    if (filters.level && filters.level !== 'All') params.append('level', filters.level);
    if (filters.sortBy) params.append('sortBy', filters.sortBy);

    const query = params.toString();
    return request<Course[]>(`/courses${query ? `?${query}` : ''}`);
  },

  getCourseById: (id: string) =>
    request<{ course: Course; isEnrolled: boolean; isInstructor: boolean }>(`/courses/${id}`),

  getCategories: () => request<{ name: string; count: number }[]>('/courses/categories'),

  createCourse: (payload: Partial<Course>) =>
    request<Course>('/courses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateCourse: (id: string, payload: Partial<Course>) =>
    request<Course>(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteCourse: (id: string) =>
    request<{ message: string }>(`/courses/${id}`, {
      method: 'DELETE',
    }),

  getInstructorCourses: () =>
    request<{ courses: Course[]; stats: CourseStats }>('/courses/instructor'),

  // Enrollments
  enroll: (courseId: string) =>
    request<Enrollment>('/enrollments', {
      method: 'POST',
      body: JSON.stringify({ courseId }),
    }),

  getMyEnrollments: () =>
    request<{ enrollment: Enrollment; course: Course; progressPercentage: number }[]>('/enrollments/my'),

  toggleLessonCompletion: (courseId: string, lessonId: string) =>
    request<Enrollment>('/enrollments/progress', {
      method: 'POST',
      body: JSON.stringify({ courseId, lessonId }),
    }),

  // Reviews
  getReviewsByCourse: (courseId: string) =>
    request<Review[]>(`/reviews/course/${courseId}`),

  addReview: (payload: { courseId: string; rating: number; comment: string }) =>
    request<Review>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteReview: (reviewId: string) =>
    request<{ message: string }>(`/reviews/${reviewId}`, {
      method: 'DELETE',
    }),
};

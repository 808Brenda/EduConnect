import React, { useState, useEffect } from 'react';
import { PlusCircle, DollarSign, Users, BookOpen, Star, Trash2, Edit3, X, Sparkles, LayoutDashboard } from 'lucide-react';
import { Course, CourseStats } from '../types';
import { api } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';

interface Props {
  onOpenCreateCourseModal: () => void;
  onSelectCourse: (c: Course) => void;
}

// Helper to format currency in XAF
const formatXAF = (amount: number) => {
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(amount).replace('FCFA', 'XAF');
};

export const InstructorDashboard: React.FC<Props> = ({
  onOpenCreateCourseModal,
  onSelectCourse,
}) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [stats, setStats] = useState<CourseStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Edit Course Modal State
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const fetchInstructorData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.getInstructorCourses();
      setCourses(data.courses);
      setStats(data.stats);
    } catch (err: any) {
      setError(err.message || 'Failed to load instructor data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructorData();
  }, []);

  const handleDeleteCourse = async (courseId: string, title: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${title}" from EduConnect?`)) return;

    try {
      await api.deleteCourse(courseId);
      await fetchInstructorData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete course');
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;

    setIsUpdating(true);
    try {
      await api.updateCourse(editingCourse.id, {
        title: editingCourse.title,
        description: editingCourse.description,
        category: editingCourse.category,
        price: Number(editingCourse.price),
        level: editingCourse.level,
        duration: editingCourse.duration,
        thumbnailUrl: editingCourse.thumbnailUrl,
      });

      setEditingCourse(null);
      await fetchInstructorData();
    } catch (err: any) {
      alert(err.message || 'Failed to update course');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading your instructor analytics & course studio..." />;
  }

  if (error) {
    return <ErrorAlert message={error} onRetry={fetchInstructorData} />;
  }

  return (
    <div id="instructor-dashboard-wrapper" className="space-y-8">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-blue-600" />
            Instructor Studio & Management
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your courses, monitor student enrollment metrics, and update curriculum content.
          </p>
        </div>

        <button
          id="instructor-create-course-btn"
          onClick={onOpenCreateCourseModal}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-5 h-5" />
          Create New Course
        </button>
      </div>

      {/* Analytics Summary Metric Cards */}
      {stats && (
        <div id="instructor-stats-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Revenue */}
          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Est. Total Earnings (XAF)</span>
              <p className="text-xl font-black text-slate-900 mt-0.5">{formatXAF(stats.totalRevenue)}</p>
            </div>
          </div>

          {/* Enrolled Students */}
          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Enrolled</span>
              <p className="text-xl font-black text-slate-900 mt-0.5">{stats.totalStudents} Students</p>
            </div>
          </div>

          {/* Active Courses */}
          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Published Courses</span>
              <p className="text-xl font-black text-slate-900 mt-0.5">{stats.totalCourses} Active</p>
            </div>
          </div>

          {/* Average Rating */}
          <div className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Instructor Rating</span>
              <p className="text-xl font-black text-slate-900 mt-0.5">
                {stats.averageRating > 0 ? `${stats.averageRating} / 5.0` : 'No reviews'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Courses Table / Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Your Created Courses ({courses.length})</h2>

        {courses.length === 0 ? (
          <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl space-y-3">
            <Sparkles className="w-10 h-10 text-blue-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">You haven't published any courses yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Share your knowledge with global students by creating your first course on EduConnect.
            </p>
            <button
              onClick={onOpenCreateCourseModal}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Create First Course
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
                    <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 rounded-md">
                      {course.category}
                    </span>
                    <h3
                      onClick={() => onSelectCourse(course)}
                      className="text-base font-bold text-slate-900 hover:text-blue-600 transition cursor-pointer line-clamp-2 mt-1"
                    >
                      {course.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Enrolled: <strong className="text-slate-900">{course.enrolledCount}</strong></span>
                    <span>Fee: <strong className="text-slate-900">{formatXAF(course.price)}</strong></span>
                    <span>Rating: <strong className="text-amber-600">★ {course.averageRating}</strong></span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectCourse(course)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
                  >
                    View Detail
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingCourse(course)}
                      className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                      title="Edit Course"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(course.id, course.title)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                      title="Delete Course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Course Modal Overlay */}
      {editingCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg p-6 relative animate-in fade-in">
            <button
              onClick={() => setEditingCourse(null)}
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-4">Edit Course Info</h3>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Course Title *</label>
                <input
                  type="text"
                  required
                  value={editingCourse.title}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
                <input
                  type="text"
                  required
                  value={editingCourse.category}
                  onChange={(e) => setEditingCourse({ ...editingCourse, category: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={editingCourse.description}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={editingCourse.price}
                    onChange={(e) => setEditingCourse({ ...editingCourse, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Skill Level</label>
                  <select
                    value={editingCourse.level}
                    onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Thumbnail Cover URL</label>
                <input
                  type="url"
                  value={editingCourse.thumbnailUrl}
                  onChange={(e) => setEditingCourse({ ...editingCourse, thumbnailUrl: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCourse(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer disabled:opacity-60 shadow-xs"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

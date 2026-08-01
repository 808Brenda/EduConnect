import React, { useState, useEffect } from 'react';
import { Award, Play, CheckCircle, Clock, BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { Course } from '../types';
import { api } from '../services/api';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';

interface Props {
  onStartLesson: (course: Course, lessonIndex: number) => void;
  onBrowseCatalog: () => void;
}

interface EnrolledItem {
  enrollment: {
    id: string;
    courseId: string;
    enrolledAt: string;
    completedLessonIds: string[];
  };
  course: Course;
  progressPercentage: number;
}

export const StudentDashboard: React.FC<Props> = ({
  onStartLesson,
  onBrowseCatalog,
}) => {
  const [items, setItems] = useState<EnrolledItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMyCourses = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await api.getMyEnrollments();
      setItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load enrolled courses.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCourses();
  }, []);

  if (isLoading) {
    return <LoadingSpinner message="Loading your enrolled learning portal..." />;
  }

  if (error) {
    return <ErrorAlert message={error} onRetry={fetchMyCourses} />;
  }

  return (
    <div id="student-dashboard-wrapper" className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="px-3 py-1 text-xs font-extrabold bg-blue-500/30 text-blue-200 border border-blue-400/30 rounded-full inline-block">
            Student Learning Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            My Enrolled Courses & Progress
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Pick up right where you left off, review completed modules, and earn completion milestones.
          </p>
        </div>

        <button
          onClick={onBrowseCatalog}
          className="px-5 py-3 text-xs sm:text-sm font-bold bg-white text-slate-900 hover:bg-slate-100 rounded-2xl transition shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-blue-600" />
          Explore More Courses
        </button>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          Enrolled Courses ({items.length})
        </h2>

        {items.length === 0 ? (
          <div className="p-12 text-center bg-white border border-slate-200 rounded-2xl space-y-4 max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-blue-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No course enrollments found yet</h3>
            <p className="text-xs text-slate-500">
              Explore the course catalog, find topics that inspire you, and start learning today!
            </p>
            <button
              onClick={onBrowseCatalog}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition cursor-pointer shadow-xs"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(({ course, progressPercentage, enrollment }) => (
              <div
                key={enrollment.id}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100 relative">
                    <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" />
                    {progressPercentage === 100 && (
                      <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 rounded-md">
                      {course.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-2 mt-1">
                      {course.title}
                    </h3>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">Overall Progress</span>
                      <span className="text-blue-600">{progressPercentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full transition-all duration-300"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-slate-400 block">
                      {enrollment.completedLessonIds.length} of {course.lessons.length} lessons completed
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{course.duration}</span>
                  </div>

                  <button
                    onClick={() => onStartLesson(course, 0)}
                    className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    {progressPercentage > 0 ? 'Resume Course' : 'Start Course'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

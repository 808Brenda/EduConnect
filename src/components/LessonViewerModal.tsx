import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Circle, Play, ChevronRight, ChevronLeft, BookOpen, Award } from 'lucide-react';
import { Course, Lesson, Enrollment } from '../types';
import { api } from '../services/api';

interface Props {
  course: Course | null;
  initialLessonIndex?: number;
  onClose: () => void;
}

export const LessonViewerModal: React.FC<Props> = ({
  course,
  initialLessonIndex = 0,
  onClose,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(initialLessonIndex);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  useEffect(() => {
    if (!course) return;

    const fetchProgress = async () => {
      try {
        const enrollments = await api.getMyEnrollments();
        const found = enrollments.find(e => e.course.id === course.id);
        if (found) {
          setCompletedLessonIds(found.enrollment.completedLessonIds || []);
        }
      } catch (err) {
        console.warn('Could not load enrollment progress', err);
      }
    };

    fetchProgress();
  }, [course]);

  if (!course) return null;

  const currentLesson: Lesson = course.lessons[currentIdx] || course.lessons[0];
  const isCompleted = completedLessonIds.includes(currentLesson.id);

  const handleToggleComplete = async () => {
    setIsUpdating(true);
    try {
      const updatedEnrollment: Enrollment = await api.toggleLessonCompletion(course.id, currentLesson.id);
      setCompletedLessonIds(updatedEnrollment.completedLessonIds);
    } catch (err: any) {
      alert(err.message || 'Failed to update lesson progress');
    } finally {
      setIsUpdating(false);
    }
  };

  const totalLessons = course.lessons.length;
  const progressPercent = Math.round((completedLessonIds.length / totalLessons) * 100);

  return (
    <div id="lesson-viewer-backdrop" className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col">
      {/* Top Header */}
      <header id="lesson-viewer-header" className="h-16 border-b border-slate-800 bg-slate-900 px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <span className="text-xs uppercase font-bold text-blue-400 tracking-wider">{course.category}</span>
            <h2 className="text-sm font-bold text-white truncate max-w-xs sm:max-w-md">{course.title}</h2>
          </div>
        </div>

        {/* Course Progress Bar */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-semibold text-slate-300">Course Completion</span>
            <span className="text-xs font-bold text-blue-400">{progressPercent}% Completed</span>
          </div>
          <div className="w-28 bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Learning Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Video Player & Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-slate-950 p-4 sm:p-6 lg:p-8 space-y-6">
          
          {/* Video Player */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-800">
            {currentLesson.videoUrl ? (
              <video
                key={currentLesson.id}
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster={course.thumbnailUrl}
              >
                <source src={currentLesson.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-500">
                <Play className="w-12 h-12 text-slate-600 mb-2" />
                <p className="text-sm font-medium">Text Reading Module</p>
              </div>
            )}
          </div>

          {/* Lesson Metadata & Control Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-slate-400">Lesson {currentIdx + 1} of {totalLessons}</span>
              <h1 className="text-xl font-extrabold text-white mt-0.5">{currentLesson.title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleToggleComplete}
                disabled={isUpdating}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow-xs ${
                  isCompleted
                    ? 'bg-emerald-600/20 border border-emerald-500 text-emerald-400 hover:bg-emerald-600/30'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" />
                    Mark as Complete
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Lesson Text / Reading Material */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              Lesson Content & Reading Notes
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              {currentLesson.content}
            </p>
          </div>

          {/* Navigation Controls Row */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
              disabled={currentIdx === 0}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 transition flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Lesson
            </button>

            <button
              onClick={() => setCurrentIdx(Math.min(totalLessons - 1, currentIdx + 1))}
              disabled={currentIdx === totalLessons - 1}
              className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 disabled:opacity-40 transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              Next Lesson
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Drawer: Modules List Sidebar */}
        <div className="w-full lg:w-80 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-400" />
              Course Modules
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60 p-2">
            {course.lessons.map((lsn, idx) => {
              const done = completedLessonIds.includes(lsn.id);
              const isCurrent = idx === currentIdx;

              return (
                <button
                  key={lsn.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-full text-left p-3.5 rounded-xl transition flex items-start justify-between gap-3 cursor-pointer ${
                    isCurrent
                      ? 'bg-blue-600/20 border border-blue-500/50 text-white'
                      : 'hover:bg-slate-800/80 text-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {done ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="text-xs font-semibold block line-clamp-1">{idx + 1}. {lsn.title}</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">{lsn.duration}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

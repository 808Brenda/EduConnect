import React, { useState, useEffect } from 'react';
import { X, Star, Clock, BookOpen, CheckCircle, Lock, Play, Send, ShieldAlert, Award } from 'lucide-react';
import { Course, Review, Lesson } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ReviewList } from './ReviewList';
import { LoadingSpinner } from './LoadingSpinner';

interface Props {
  courseId: string | null;
  onClose: () => void;
  onStartLesson: (course: Course, lessonIndex: number) => void;
  onOpenAuthModal: () => void;
}

// Helper to format currency in XAF
const formatXAF = (amount: number) => {
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(amount).replace('FCFA', 'XAF');
};

const getInitials = (name: string) => {
  if (!name) return 'IN';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const CourseDetailModal: React.FC<Props> = ({
  courseId,
  onClose,
  onStartLesson,
  onOpenAuthModal,
}) => {
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
  const [isInstructor, setIsInstructor] = useState<boolean>(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEnrolling, setIsEnrolling] = useState<boolean>(false);

  // Review submission state
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    if (!courseId) return;

    const fetchDetail = async () => {
      setIsLoading(true);
      try {
        const data = await api.getCourseById(courseId);
        setCourse(data.course);
        setIsEnrolled(data.isEnrolled);
        setIsInstructor(data.isInstructor);

        const revs = await api.getReviewsByCourse(courseId);
        setReviews(revs);
      } catch (err) {
        console.error('Failed to load course details', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetail();
  }, [courseId]);

  if (!courseId) return null;

  const handleEnroll = async () => {
    if (!user) {
      onOpenAuthModal();
      return;
    }

    setIsEnrolling(true);
    try {
      await api.enroll(courseId);
      setIsEnrolled(true);
      if (course) {
        setCourse({ ...course, enrolledCount: course.enrolledCount + 1 });
      }
    } catch (err: any) {
      alert(err.message || 'Enrollment failed');
    } finally {
      setIsEnrolling(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuthModal();
      return;
    }

    if (!comment.trim()) {
      setReviewError('Please type a review comment.');
      return;
    }

    setIsSubmittingReview(true);
    setReviewError(null);

    try {
      await api.addReview({
        courseId,
        rating,
        comment: comment.trim(),
      });

      // Refresh reviews & course ratings
      const updatedRevs = await api.getReviewsByCourse(courseId);
      setReviews(updatedRevs);

      const refreshedCourse = await api.getCourseById(courseId);
      setCourse(refreshedCourse.course);

      setComment('');
      setRating(5);
    } catch (err: any) {
      setReviewError(err.message || 'Failed to submit review.');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await api.deleteReview(reviewId);
      const updatedRevs = await api.getReviewsByCourse(courseId);
      setReviews(updatedRevs);

      const refreshedCourse = await api.getCourseById(courseId);
      setCourse(refreshedCourse.course);
    } catch (err: any) {
      alert(err.message || 'Failed to delete review');
    }
  };

  return (
    <div id="course-detail-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div id="course-detail-modal-card" className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative animate-in fade-in duration-200 my-auto">
        
        {/* Modal Close Button */}
        <button
          id="detail-modal-close-btn"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 text-slate-500 hover:text-slate-800 bg-white/80 backdrop-blur-xs rounded-full shadow-xs hover:bg-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isLoading || !course ? (
          <div className="p-12">
            <LoadingSpinner message="Fetching course curriculum & reviews..." />
          </div>
        ) : (
          <div className="overflow-y-auto flex-1">
            {/* Header Hero Banner */}
            <div className="relative bg-slate-900 text-white p-6 sm:p-8">
              <div className="max-w-3xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 text-xs font-bold bg-blue-600 text-white rounded-lg">
                    {course.category}
                  </span>
                  <span className="px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-lg">
                    {course.level}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  {course.title}
                </h1>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {course.description}
                </p>

                {/* Metadata row */}
                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center border border-blue-400">
                      {getInitials(course.instructorName)}
                    </div>
                    <span>Created by <strong className="text-white">{course.instructorName}</strong> (Buea, CM)</span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{course.averageRating > 0 ? course.averageRating : 'New'}</span>
                    <span className="text-slate-400 font-normal">({course.reviewCount} reviews)</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{course.duration}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span>{course.enrolledCount} Students Enrolled</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Body Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Curriculum & Reviews */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Course Curriculum List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                      Course Curriculum ({course.lessons.length} Modules)
                    </h3>
                  </div>

                  <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100 bg-white">
                    {course.lessons.map((lesson: Lesson, idx: number) => {
                      const canAccess = isEnrolled || isInstructor || lesson.isFreePreview;

                      return (
                        <div
                          key={lesson.id}
                          className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                        >
                          <div className="flex items-start gap-3 flex-1">
                            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-semibold text-slate-800">{lesson.title}</h4>
                                {lesson.isFreePreview && (
                                  <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded-md">
                                    Free Preview
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{lesson.content}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs text-slate-400 font-medium">{lesson.duration}</span>
                            
                            {canAccess ? (
                              <button
                                onClick={() => onStartLesson(course, idx)}
                                className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition flex items-center gap-1 cursor-pointer"
                              >
                                <Play className="w-3.5 h-3.5 fill-blue-700" />
                                Watch
                              </button>
                            ) : (
                              <div className="p-1.5 text-slate-400 bg-slate-100 rounded-lg">
                                <Lock className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Course Reviews Section */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    Student Reviews ({course.reviewCount})
                  </h3>

                  {/* Add Review Form for Enrolled Students / Instructors */}
                  {user && (isEnrolled || isInstructor) && (
                    <form onSubmit={handleSubmitReview} className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-3">
                      <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">Leave a Course Review</h4>

                      {reviewError && (
                        <p className="text-xs text-rose-600">{reviewError}</p>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-700">Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              className="p-1 cursor-pointer focus:outline-none"
                            >
                              <Star
                                className={`w-5 h-5 ${
                                  star <= rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Write your constructive feedback or course thoughts..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
                      />

                      <button
                        type="submit"
                        disabled={isSubmittingReview}
                        className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                        {isSubmittingReview ? 'Submitting...' : 'Post Review'}
                      </button>
                    </form>
                  )}

                  {/* Reviews List */}
                  <ReviewList reviews={reviews} onDeleteReview={handleDeleteReview} />
                </div>
              </div>

              {/* Right Sidebar: Action Card & Instructor Info */}
              <div className="space-y-6">
                
                {/* Enrollment Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 sticky top-4">
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-200 relative">
                    <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                      <button
                        onClick={() => onStartLesson(course, 0)}
                        className="p-3 bg-white text-blue-600 rounded-full shadow-lg hover:scale-110 transition cursor-pointer"
                      >
                        <Play className="w-6 h-6 fill-blue-600 ml-0.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase font-bold text-slate-400">Course Fee (XAF)</span>
                    <span className="text-2xl font-black text-slate-900">
                      {course.price === 0 ? 'Free' : formatXAF(course.price)}
                    </span>
                  </div>

                  {isEnrolled ? (
                    <div className="space-y-2">
                      <div className="p-3 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-semibold flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        You are enrolled in this course!
                      </div>
                      <button
                        onClick={() => onStartLesson(course, 0)}
                        className="w-full py-3 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        Continue Learning
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleEnroll}
                      disabled={isEnrolling}
                      className="w-full py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition cursor-pointer shadow-md disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      <Award className="w-4 h-4" />
                      {isEnrolling ? 'Enrolling...' : 'Enroll in Course Now'}
                    </button>
                  )}

                  <div className="space-y-2 pt-2 border-t border-slate-200 text-xs text-slate-600">
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      Full lifetime access to video & text modules
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      Interactive lesson progress tracking
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      Verified certificate of completion
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

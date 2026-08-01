import React from 'react';
import { Star, Clock, BookOpen, User, CheckCircle, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface Props {
  course: Course;
  isEnrolled?: boolean;
  onSelect: (course: Course) => void;
  onEnroll?: (course: Course) => void;
  hidePriceForNonEnrolled?: boolean;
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

export const CourseCard: React.FC<Props> = ({
  course,
  isEnrolled = false,
  onSelect,
  onEnroll,
}) => {
  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'web development':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'ui/ux design':
      case 'design':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'cloud & security':
      case 'cloud':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'mobile development':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div
      id={`course-card-${course.id}`}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-blue-400/60 transition-all duration-300 flex flex-col overflow-hidden group"
    >
      {/* Thumbnail Banner */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-95 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
        
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border backdrop-blur-md shadow-xs ${getCategoryColor(course.category)}`}>
            {course.category}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold bg-slate-900/90 text-slate-200 rounded-lg border border-slate-700/80">
            {course.level}
          </span>
        </div>

        {isEnrolled && (
          <div className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md">
            <CheckCircle className="w-3.5 h-3.5" />
            Enrolled
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Title */}
          <h3
            onClick={() => onSelect(course)}
            className="text-base font-extrabold text-slate-900 line-clamp-2 hover:text-blue-600 transition cursor-pointer leading-snug tracking-tight"
          >
            {course.title}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-slate-500 line-clamp-2 mt-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Instructor & Rating */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white text-[11px] font-black flex items-center justify-center shrink-0 shadow-xs">
                {getInitials(course.instructorName)}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-800 truncate max-w-[130px] leading-tight">{course.instructorName}</span>
                <span className="text-[10px] text-slate-400 font-medium">Buea, CM</span>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded-lg font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{course.averageRating > 0 ? course.averageRating : 'New'}</span>
              <span className="text-slate-400 font-normal">({course.reviewCount})</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1 font-medium">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
              <span>{course.lessons?.length || 0} Modules</span>
            </div>
          </div>
        </div>

        {/* Card Footer Price & Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            {isEnrolled ? (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg inline-block">
                Active Student
              </span>
            ) : (
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-extrabold tracking-wider text-slate-400">Course Fee</span>
                <span className="text-base font-black text-slate-900 tracking-tight">
                  {course.price === 0 ? 'Free' : formatXAF(course.price)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelect(course)}
              className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              Details
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {!isEnrolled && onEnroll && (
              <button
                onClick={() => onEnroll(course)}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition cursor-pointer shadow-md hover:shadow-lg"
              >
                Enroll
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

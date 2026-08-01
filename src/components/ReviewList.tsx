import React from 'react';
import { Star, Trash2 } from 'lucide-react';
import { Review } from '../types';
import { useAuth } from '../context/AuthContext';

interface Props {
  reviews: Review[];
  onDeleteReview?: (reviewId: string) => void;
}

// Helper for user initials
const getInitials = (name: string) => {
  if (!name) return 'U';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const ReviewList: React.FC<Props> = ({ reviews, onDeleteReview }) => {
  const { user } = useAuth();

  if (reviews.length === 0) {
    return (
      <div id="no-reviews-box" className="p-6 text-center bg-slate-50 border border-slate-200/80 rounded-2xl">
        <p className="text-sm text-slate-500 font-medium">No student reviews yet. Be the first to share your experience!</p>
      </div>
    );
  }

  return (
    <div id="reviews-list-container" className="space-y-4">
      {reviews.map((rev) => {
        const isOwner = user && user.id === rev.userId;

        return (
          <div
            key={rev.id}
            id={`review-card-${rev.id}`}
            className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2.5 transition hover:bg-slate-50/80"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* No profile picture image - Initials Badge */}
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {getInitials(rev.userName)}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-800">{rev.userName}</h5>
                  <p className="text-[11px] text-slate-400">
                    {new Date(rev.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              {/* Star Rating Badge */}
              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2.5 py-1 rounded-lg font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{rev.rating}.0</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-normal pl-11">
              {rev.comment}
            </p>

            {isOwner && onDeleteReview && (
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => onDeleteReview(rev.id)}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove My Review
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

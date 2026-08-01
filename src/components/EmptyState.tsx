import React from 'react';
import { BookOpen, SearchX, PlusCircle } from 'lucide-react';

interface Props {
  icon?: 'search' | 'courses' | 'general';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<Props> = ({
  icon = 'general',
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div id="empty-state-card" className="flex flex-col items-center justify-center p-12 text-center bg-white border border-slate-200 rounded-2xl shadow-xs max-w-md mx-auto my-8">
      <div id="empty-state-icon-wrapper" className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 mb-4">
        {icon === 'search' && <SearchX id="empty-icon-search" className="w-8 h-8 text-slate-400" />}
        {icon === 'courses' && <BookOpen id="empty-icon-courses" className="w-8 h-8 text-blue-500" />}
        {icon === 'general' && <PlusCircle id="empty-icon-general" className="w-8 h-8 text-indigo-500" />}
      </div>
      <h3 id="empty-state-title" className="text-lg font-semibold text-slate-800">{title}</h3>
      <p id="empty-state-description" className="text-sm text-slate-500 mt-1 max-w-xs">{description}</p>

      {actionLabel && onAction && (
        <button
          id="empty-state-action-btn"
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition duration-150 cursor-pointer shadow-xs"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

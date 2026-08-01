import React from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingSpinner: React.FC<Props> = ({ message = 'Loading content...', size = 'md' }) => {
  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div id="loading-spinner-container" className="flex flex-col items-center justify-center p-8 space-y-3 min-h-[200px]">
      <Loader2 id="loading-spinner-icon" className={`${iconSizes[size]} animate-spin text-blue-600`} />
      <p id="loading-spinner-text" className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
};

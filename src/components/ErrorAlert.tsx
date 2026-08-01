import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  message: string;
  onRetry?: () => void;
}

export const ErrorAlert: React.FC<Props> = ({ message, onRetry }) => {
  return (
    <div id="error-alert-card" className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start justify-between gap-3 my-4">
      <div id="error-alert-left" className="flex items-start gap-3">
        <AlertTriangle id="error-alert-icon" className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div>
          <h4 id="error-alert-heading" className="text-sm font-semibold text-rose-900">An error occurred</h4>
          <p id="error-alert-message" className="text-sm text-rose-700 mt-0.5">{message}</p>
        </div>
      </div>
      {onRetry && (
        <button
          id="error-alert-retry-btn"
          onClick={onRetry}
          className="px-3 py-1.5 text-xs font-semibold text-rose-800 bg-rose-100 rounded-lg hover:bg-rose-200 transition flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry
        </button>
      )}
    </div>
  );
};

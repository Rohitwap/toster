"use client"

import { useEffect, useRef } from 'react';
import { ToastMessage } from './types';

interface ToastProps {
  toast: ToastMessage;
  onDismiss: (id: string) => void;
  autoDismissTimeout: number;
}

export const Toast = ({ toast, onDismiss, autoDismissTimeout }: ToastProps) => {
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (autoDismissTimeout > 0) {
      timerRef.current = setTimeout(() => {
        onDismiss(toast.id);
      }, autoDismissTimeout);

      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      };
    }
  }, [toast.id, onDismiss, autoDismissTimeout]);

  const getStyles = () => {
    const base = 'relative w-full max-w-sm p-4 text-white rounded-lg shadow-lg border-l-4';
    switch (toast.type) {
      case 'success': return `${base} bg-green-500 border-green-600`;
      case 'error': return `${base} bg-red-500 border-red-600`;
      case 'info': return `${base} bg-blue-500 border-blue-600`;
      default: return `${base} bg-gray-500 border-gray-600`;
    }
  };

  const getIcon = () => {
    const iconClass = 'h-6 w-6 text-white';
    switch (toast.type) {
      case 'success': return <CheckIcon className={iconClass} />;
      case 'error': return <XIcon className={iconClass} />;
      case 'info': return <InfoIcon className={iconClass} />;
      default: return <InfoIcon className={iconClass} />;
    }
  };

  return (
    <div className={getStyles()} role="alert">
      <div className="flex items-center">
        <div className="flex-shrink-0">{getIcon()}</div>
        <div className="ml-3 flex-1">
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
        <button
          onClick={() => {
            if (timerRef.current) {
              clearTimeout(timerRef.current);
            }
            onDismiss(toast.id);
          }}
          className="ml-auto p-1 rounded-full text-white hover:bg-white/20 focus:outline-none"
          aria-label="Dismiss"
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

// Icon components
const CheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const InfoIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
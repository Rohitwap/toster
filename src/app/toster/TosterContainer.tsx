"use client"
import { createPortal } from 'react-dom';
import { Toast } from './Toast';
import { ToastMessage } from './types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
  autoDismissTimeout: number;
}

export const ToastContainer = ({ 
  toasts, 
  removeToast,
  autoDismissTimeout
}: ToastContainerProps) => {
  if (typeof window === 'undefined') return null;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-[9999] space-y-3">
      {toasts.map(toast => (
        <Toast 
          key={toast.id} 
          toast={toast} 
          onDismiss={removeToast}
          autoDismissTimeout={autoDismissTimeout}
        />
      ))}
    </div>,
    document.body
  );
};
"use client"
import { useState, createContext, useContext, useCallback, ReactNode } from 'react';
import { ToastContainer } from './TosterContainer';
import { ToastMessage, ToastContextType } from './types';

const ToastContext = createContext<ToastContextType | undefined>(undefined);

interface ToastProviderProps {
  children: ReactNode;
  autoDismissTimeout?: number;
}

export const ToastProvider = ({ 
  children,
  autoDismissTimeout = 3000
}: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: ToastMessage['type']) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer 
        toasts={toasts} 
        removeToast={removeToast}
        autoDismissTimeout={autoDismissTimeout}
      />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
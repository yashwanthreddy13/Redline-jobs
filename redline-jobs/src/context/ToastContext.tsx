import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ToastMessage } from '../types';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

interface ToastContextType {
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = 'toast-' + Math.random().toString(36).substr(2, 9);
      const newToast: ToastMessage = { ...toast, id };
      setToasts((prev) => [...prev, newToast]);

      const duration = toast.duration || 3500;
      setTimeout(() => {
        removeToast(id);
      }, duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {/* Toast Alert Portal Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-md w-full pointer-events-none px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-[#121212] border border-[#292929] text-[#F5F5F5] p-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-start gap-3 relative overflow-hidden backdrop-blur-md"
            >
              {/* Subtle Redline indicator line */}
              <div
                className={`absolute top-0 left-0 bottom-0 w-1 ${
                  t.type === 'success'
                    ? 'bg-[#35C759]'
                    : t.type === 'error'
                    ? 'bg-[#B5121B]'
                    : t.type === 'warning'
                    ? 'bg-[#FFB020]'
                    : 'bg-[#B5121B]'
                }`}
              />

              <div className="mt-0.5 shrink-0 pl-1">
                {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#35C759]" />}
                {t.type === 'error' && <AlertCircle className="w-5 h-5 text-[#B5121B]" />}
                {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-[#FFB020]" />}
                {t.type === 'info' && <Info className="w-5 h-5 text-[#B5121B]" />}
              </div>

              <div className="flex-1 pr-2">
                <h4 className="text-sm font-semibold text-[#F5F5F5]">{t.title}</h4>
                {t.message && <p className="text-xs text-[#929292] mt-0.5 leading-relaxed">{t.message}</p>}
              </div>

              <button
                onClick={() => removeToast(t.id)}
                className="text-[#929292] hover:text-[#F5F5F5] p-1 rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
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

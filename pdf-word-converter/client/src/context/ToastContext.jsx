import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiCheckCircle, HiXCircle, HiInformationCircle, HiX } from 'react-icons/hi';

const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info', duration = 5000) => {
      const id = ++idCounter;
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration) {
        setTimeout(() => removeToast(id), duration);
      }
    },
    [removeToast]
  );

  const icons = {
    success: <HiCheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
    error: <HiXCircle className="w-5 h-5 text-red-500 flex-shrink-0" />,
    info: <HiInformationCircle className="w-5 h-5 text-brand-500 flex-shrink-0" />,
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 sm:w-96"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
              className="flex items-start gap-3 rounded-xl border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-soft dark:shadow-soft-dark px-4 py-3"
              role="alert"
            >
              {icons[t.type]}
              <p className="text-sm text-ink-800 dark:text-ink-100 flex-1">{t.message}</p>
              <button
                onClick={() => removeToast(t.id)}
                className="text-ink-400 hover:text-ink-600 dark:hover:text-ink-200"
                aria-label="Dismiss notification"
              >
                <HiX className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

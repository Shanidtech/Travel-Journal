import { useCallback, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { ToastContext } from './contexts';

const TOAST_STYLES = {
  success: {
    icon: CheckCircle2,
    border: 'border-emerald-500/40',
    accent: 'text-emerald-600 dark:text-emerald-400',
  },
  error: {
    icon: AlertCircle,
    border: 'border-red-500/40',
    accent: 'text-red-600 dark:text-red-400',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-amber-500/40',
    accent: 'text-amber-600 dark:text-amber-400',
  },
  info: {
    icon: Info,
    border: 'border-[var(--accent-gold)]/50',
    accent: 'text-[var(--accent-gold)]',
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, { type = 'info', duration = 4000 } = {}) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
      >
        {toasts.map((toast) => {
          const config = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
          const Icon = config.icon;
          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border ${config.border} bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] shadow-lg backdrop-blur-md`}
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.accent}`} />
              <p className="flex-1 leading-relaxed">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-0.5 text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

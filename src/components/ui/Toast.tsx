import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
  duration?: number;
}

export function Toast({
  message,
  visible,
  onClose,
  duration = 4000,
}: ToastProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [visible, duration, onClose]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-24 left-4 right-4 z-[100] flex justify-center pointer-events-none sm:left-auto sm:right-6 sm:justify-end"
    >
      <div className="pointer-events-auto flex items-start gap-3 max-w-sm w-full sm:w-auto rounded-xl border border-emerald-200/80 bg-white/95 backdrop-blur-md px-4 py-3.5 shadow-xl shadow-navy-900/10 animate-fade-in-up">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
        <p className="flex-1 text-sm font-medium text-navy-900 leading-snug">
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-lg p-1 text-gray-400 hover:text-navy-800 hover:bg-gray-100 transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

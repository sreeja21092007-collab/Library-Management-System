import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastBannerProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  if (!toast) return null;

  const styles = {
    success: {
      container: 'bg-[#263B55] text-white border-[#36A77A]/50',
      icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-[#5EE3AD]" />,
    },
    error: {
      container: 'bg-[#7F2421] text-white border-[#D9534F]/50',
      icon: <AlertCircle className="h-5 w-5 shrink-0 text-[#FFB4B2]" />,
    },
    warning: {
      container: 'bg-[#5A3F13] text-white border-[#E6A23C]/50',
      icon: <AlertCircle className="h-5 w-5 shrink-0 text-[#F7CA7D]" />,
    },
    info: {
      container: 'bg-[#263B55] text-white border-[#D4A373]/50',
      icon: <Info className="h-5 w-5 shrink-0 text-[#D4A373]" />,
    },
  }[toast.type];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-md lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0 animate-soft-enter"
    >
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg ${styles.container}`}
      >
        {styles.icon}
        <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

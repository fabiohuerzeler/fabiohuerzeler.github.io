import { Award, CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function ToastStack() {
  const { toasts, dismissToast } = usePlatform();
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed left-1/2 top-16 z-50 flex w-[calc(100vw-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-5 sm:translate-x-0"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'xp' ? (
            <Sparkles className="h-4 w-4 text-[#005A9C] shrink-0" />
          ) : toast.tone === 'badge' ? (
            <Award className="h-4 w-4 text-amber-600 shrink-0" />
          ) : toast.tone === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          ) : (
            <Info className="h-4 w-4 text-slate-500 shrink-0" />
          );

        return (
          <div
            key={toast.id}
            className="animate-psychdle-pop pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg"
          >
            <div className="mt-0.5">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
              {toast.detail ? (
                <p className="mt-0.5 text-xs text-slate-600">{toast.detail}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Meldung schliessen"
              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

import React from 'react';
import { Trophy, X } from 'lucide-react';
import { useDiscovery } from '../context/DiscoveryContext';

export const DiscoveryToastStack: React.FC = () => {
  const { toasts, dismissToast } = useDiscovery();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs sm:max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.uid}
          className="pointer-events-auto flex items-start gap-3 rounded-lg border border-[var(--gold)]/50 bg-[var(--surface)]/95 p-3.5 shadow-2xl backdrop-blur-md"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--gold)]/40 bg-[var(--gold)]/10 text-[var(--gold)]">
            <Trophy className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--gold)]">
                {toast.tier} Discovery // {toast.franchise}
              </span>
            </div>
            <p className="font-display text-sm font-semibold text-[var(--text)] truncate">
              {toast.title}
            </p>
            <p className="text-xs text-[var(--muted)] mt-0.5">{toast.reward}</p>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.uid)}
            className="text-[var(--muted)] hover:text-[var(--text)] p-0.5"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

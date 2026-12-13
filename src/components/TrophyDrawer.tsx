import React, { useEffect } from 'react';
import { Trophy, Lock, CheckCircle2, RotateCcw, X, DoorOpen } from 'lucide-react';
import { useDiscovery } from '../context/DiscoveryContext';
import { EASTER_EGGS } from '../data/easterEggs';

export const TrophyDrawer: React.FC = () => {
  const {
    activeOverlay,
    setActiveOverlay,
    discoveredIds,
    collectedOrbs,
    implementedCount,
    discoveredCount,
    devRoomUnlocked,
    resetDiscovery,
  } = useDiscovery();

  useEffect(() => {
    if (activeOverlay !== 'trophies') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveOverlay('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeOverlay, setActiveOverlay]);

  if (activeOverlay !== 'trophies') return null;

  const activeEggs = EASTER_EGGS.filter((e) => e.implemented);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Explorer Trophies & Secrets"
      onClick={() => setActiveOverlay('none')}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--gold)]/40 bg-[var(--surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--gold)]">
              Fictional Explorer Collection (Separate from Real Awards)
            </span>
            <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[var(--text)]">
              <Trophy className="h-5 w-5 text-[var(--gold)]" />
              Explorer Trophies ({discoveredCount}/{implementedCount})
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {EASTER_EGGS.length} total planned references in registry • Saved locally in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveOverlay('none')}
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--muted)] hover:text-[var(--text)]"
            aria-label="Close trophies"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Seven Orbs Tracker */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--void)]/60 p-3.5">
          <div>
            <p className="font-mono-tech text-xs text-[var(--sunset)]">
              Seven Numbered Orbs ({collectedOrbs.length}/7)
            </p>
            <p className="text-[11px] text-[var(--muted)]">Hidden across the portfolio sectors</p>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => {
              const has = collectedOrbs.includes(n);
              return (
                <span
                  key={n}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono-tech text-xs ${
                    has
                      ? 'border-[var(--sunset)] bg-[var(--sunset)]/20 text-[var(--sunset)] font-bold'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]/40'
                  }`}
                >
                  {n}
                </span>
              );
            })}
          </div>
        </div>

        {/* Developer Room Banner */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--grid)]/30 bg-[var(--void)]/60 p-3.5">
          <div>
            <p className="font-mono-tech text-xs text-[var(--grid)]">
              Secret Developer Room {devRoomUnlocked ? '(UNLOCKED)' : `(${discoveredCount}/7 discoveries)`}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              Early prototypes, DOOM Python raycaster notes & approved gaming memorabilia
            </p>
          </div>
          <button
            type="button"
            disabled={!devRoomUnlocked}
            onClick={() => setActiveOverlay('dev-room')}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 font-mono-tech text-xs font-semibold ${
              devRoomUnlocked
                ? 'bg-[var(--grid)] text-[#080A0F] hover:opacity-90'
                : 'border border-[var(--border)] text-[var(--muted)] opacity-50 cursor-not-allowed'
            }`}
          >
            <DoorOpen className="h-3.5 w-3.5" />
            {devRoomUnlocked ? 'Enter Room' : 'Locked'}
          </button>
        </div>

        {/* Trophy List (does not spoil exact secret commands!) */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {activeEggs.map((egg) => {
            const unlocked = discoveredIds.includes(egg.id);
            return (
              <div
                key={egg.id}
                className={`rounded-lg border p-3 transition-colors ${
                  unlocked
                    ? 'border-[var(--gold)]/40 bg-[var(--gold)]/5'
                    : 'border-[var(--border)] bg-[var(--void)]/40 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    {egg.id} // {egg.franchise}
                  </span>
                  {unlocked ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--gold)]" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-[var(--muted)]/50" />
                  )}
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--text)]">
                  {unlocked ? egg.title : 'Undiscovered Secret'}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">
                  {unlocked ? egg.reward : `Sector hint: ${egg.placement}`}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-xs text-[var(--muted)]">
            Tip: Press <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-tech text-[10px]">~</kbd> to open the Command Terminal
          </span>
          <button
            type="button"
            onClick={resetDiscovery}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] px-3 py-1.5 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--vice)] hover:border-[var(--vice)]/50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState, useRef } from 'react';
import { Trophy, Lock, CheckCircle2, RotateCcw, X, DoorOpen, Package, Sparkles } from 'lucide-react';
import { useDiscovery } from '../context/DiscoveryContext';
import { EASTER_EGGS } from '../data/easterEggs';

const ARTIFACT_ITEMS = [
  { id: 'EE-008', name: 'Chocolate Egg', franchise: 'GTA Vice City', icon: '/assets/icons/egg.svg' },
  { id: 'EE-078', name: 'Seven Orbs', franchise: 'Dragon Ball', icon: '/assets/icons/orb.svg' },
  { id: 'EE-035', name: 'Vintage Typewriter', franchise: 'Resident Evil', icon: '/assets/icons/typewriter.svg' },
  { id: 'EE-024', name: 'Three-Eyed Raven', franchise: 'Game of Thrones', icon: '/assets/icons/raven.svg' },
  { id: 'EE-031', name: 'Firefly Pendant', franchise: 'The Last of Us', icon: '/assets/icons/firefly.svg' },
  { id: 'EE-070', name: 'Jedi Holocron', franchise: 'Star Wars', icon: '/assets/icons/holocron.svg' },
  { id: 'EE-045', name: 'Bonfire Checkpoint', franchise: 'Dark Souls', icon: '/assets/icons/bonfire.svg' },
  { id: 'EE-050', name: 'Companion Cube', franchise: 'Portal', icon: '/assets/icons/cube.svg' },
  { id: 'EE-044', name: 'Outpost Flag', franchise: 'Far Cry', icon: '/assets/icons/flag.svg' },
  { id: 'EE-022', name: 'Vice FM Cassette', franchise: 'GTA Vice City', icon: '/assets/icons/cassette.svg' },
];

export const TrophyDrawer: React.FC = () => {
  const {
    activeOverlay,
    setActiveOverlay,
    discoveredIds,
    collectedOrbs,
    implementedCount,
    discoveredCount,
    devRoomUnlocked,
    platinumUnlocked,
    resetDiscovery,
  } = useDiscovery();
  const [tab, setTab] = useState<'trophies' | 'artifacts'>('trophies');
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeOverlay === 'trophies') {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setTimeout(() => closeBtnRef.current?.focus(), 20);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [activeOverlay]);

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
      aria-label="Explorer Trophies & Cultural Artifact Inventory"
      onClick={() => setActiveOverlay('none')}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--gold)]/40 bg-[#10141E] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--gold)]">
              Fictional Explorer Archive (Separate from Real Awards)
            </span>
            <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-[var(--text)]">
              <Trophy className="h-5 w-5 text-[var(--gold)]" />
              Explorer Trophies ({discoveredCount}/{implementedCount})
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {EASTER_EGGS.length} total planned references in registry • Saved locally
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setActiveOverlay('none')}
            className="rounded-lg border border-white/10 p-2 text-[var(--muted)] hover:text-[var(--text)]"
            aria-label="Close trophies"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Archive Tabs */}
        <div className="mt-4 flex items-center gap-2 border-b border-white/10 pb-3">
          <button
            type="button"
            onClick={() => setTab('trophies')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === 'trophies'
                ? 'bg-[var(--gold)] text-[#080A0F]'
                : 'bg-white/[0.04] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            Visitor Achievements
          </button>
          <button
            type="button"
            onClick={() => setTab('artifacts')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === 'artifacts'
                ? 'bg-[var(--vice)] text-[#080A0F]'
                : 'bg-white/[0.04] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            Cultural Artifacts
          </button>
        </div>

        {/* Seven Orbs Tracker */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-3.5">
          <div>
            <p className="text-xs font-semibold text-[var(--sunset)]">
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
                      : 'border-white/10 bg-[#080A0F] text-[var(--muted)]/40'
                  }`}
                >
                  {n}
                </span>
              );
            })}
          </div>
        </div>

        {/* Developer Room Banner */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--grid)]/25 bg-white/[0.03] p-3.5">
          <div>
            <p className="text-xs font-semibold text-[var(--grid)]">
              Secret Developer Room {devRoomUnlocked ? '(UNLOCKED)' : `(${discoveredCount}/7 discoveries)`}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              Historical portfolio snapshots, DOOM raycaster & gaming memorabilia
            </p>
          </div>
          <button
            type="button"
            disabled={!devRoomUnlocked}
            onClick={() => setActiveOverlay('dev-room')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              devRoomUnlocked
                ? 'bg-[var(--grid)] text-[#080A0F] hover:opacity-90'
                : 'border border-white/10 text-[var(--muted)] opacity-50 cursor-not-allowed'
            }`}
          >
            <DoorOpen className="h-3.5 w-3.5" />
            {devRoomUnlocked ? 'Enter Room' : 'Locked'}
          </button>
        </div>

        {/* The Platinum Protocol Banner (40/40 Grand Finale) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--gold)]/30 bg-[var(--gold)]/[0.04] p-3.5">
          <div>
            <p className="text-xs font-semibold text-[var(--gold)]">
              The Platinum Protocol{' '}
              {platinumUnlocked ? '(UNLOCKED)' : `(${discoveredCount}/${implementedCount} discoveries)`}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              40/40 mission completion sequence, end credits & Music Enthusiast finale
            </p>
          </div>
          <button
            type="button"
            disabled={!platinumUnlocked}
            onClick={() => setActiveOverlay('platinum')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              platinumUnlocked
                ? 'bg-[var(--gold)] text-[#080A0F] hover:opacity-90'
                : 'border border-white/10 text-[var(--muted)] opacity-50 cursor-not-allowed'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {platinumUnlocked ? 'Launch Finale' : 'Locked'}
          </button>
        </div>

        {tab === 'artifacts' ? (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ARTIFACT_ITEMS.map((item) => {
              const unlocked = discoveredIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`flex flex-col items-center text-center rounded-xl border p-4 transition-colors ${
                    unlocked
                      ? 'border-[var(--vice)]/40 bg-[var(--vice)]/5'
                      : 'border-white/[0.06] bg-white/[0.02] opacity-55'
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={unlocked ? item.name : 'Locked artifact'}
                    className={`h-8 w-8 mb-2 ${unlocked ? '' : 'grayscale opacity-40'}`}
                  />
                  <p className="font-display text-xs font-semibold text-[var(--text)]">
                    {unlocked ? item.name : 'Undiscovered'}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[var(--muted)]">{item.franchise}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {activeEggs.map((egg) => {
              const unlocked = discoveredIds.includes(egg.id);
              return (
                <div
                  key={egg.id}
                  className={`rounded-xl border p-3 transition-colors ${
                    unlocked
                      ? 'border-[var(--gold)]/40 bg-[var(--gold)]/5'
                      : 'border-white/[0.06] bg-white/[0.02] opacity-75'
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
        )}

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-[var(--muted)]">
            Tip: Press <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono-tech text-[10px]">~</kbd> to open the Command Terminal
          </span>
          <button
            type="button"
            onClick={resetDiscovery}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--vice)] hover:border-[var(--vice)]/50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  );
};

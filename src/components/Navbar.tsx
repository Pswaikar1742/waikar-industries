import React, { useState } from 'react';
import { Compass, Terminal, Trophy, Volume2, VolumeX, Menu, X, Eye, Sparkles } from 'lucide-react';
import { useDiscovery, type SectorId } from '../context/DiscoveryContext';

const SECTORS: { id: SectorId; label: string }[] = [
  { id: '00', label: 'Welcome' },
  { id: '01', label: 'Projects' },
  { id: '02', label: 'Operations' },
  { id: '03', label: 'Hall of Fame' },
  { id: '04', label: 'Codex' },
  { id: '05', label: 'Loadout' },
  { id: '06', label: 'Journey' },
  { id: '07', label: 'Nexus' },
  { id: '08', label: 'Contact' },
];

export const Navbar: React.FC<{ onNavigateSector: (id: SectorId) => void }> = ({
  onNavigateSector,
}) => {
  const {
    mode,
    setMode,
    activeSector,
    soundEnabled,
    toggleSound,
    reducedMotion,
    toggleReducedMotion,
    setActiveOverlay,
    discoveredCount,
    implementedCount,
    wantedStars,
    detectiveMode,
    setDetectiveMode,
  } = useDiscovery();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectorClick = (id: SectorId) => {
    setMobileOpen(false);
    onNavigateSector(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--void)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <a
            href="#sector-00"
            onClick={(e) => {
              e.preventDefault();
              handleSectorClick('00');
            }}
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--grid)] rounded"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded border border-[var(--grid)]/40 bg-[var(--surface)] font-mono-tech text-xs font-semibold text-[var(--grid)] transition-colors group-hover:border-[var(--vice)] group-hover:text-[var(--vice)]">
              WI
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-bold tracking-tight text-[var(--text)]">
                WAIKAR INDUSTRIES
              </span>
              <span className="block font-mono-tech text-[10px] uppercase tracking-widest text-[var(--muted)]">
                The Architect
              </span>
            </div>
          </a>

          {wantedStars > 0 && (
            <div
              className="hidden sm:flex items-center gap-0.5 rounded border border-[var(--sunset)]/40 bg-[var(--surface)] px-2 py-0.5 text-[var(--sunset)]"
              title={`Wanted Level: ${wantedStars}/6`}
              aria-label={`Wanted Level ${wantedStars} of 6`}
            >
              {Array.from({ length: wantedStars }).map((_, i) => (
                <span key={i} className="text-xs leading-none">
                  ★
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Sector Links */}
        <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1">
          {SECTORS.map((s) => {
            const active = activeSector === s.id;
            return (
              <a
                key={s.id}
                href={`#sector-${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectorClick(s.id);
                }}
                className={`rounded px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
                  active
                    ? 'bg-[var(--surface-elevated)] text-[var(--grid)] border border-[var(--grid)]/30'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                <span className="opacity-60 mr-1">{s.id}</span>
                {s.label}
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Mode Switcher */}
          <div
            role="group"
            aria-label="Experience mode"
            className="flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setMode('professional')}
              className={`rounded px-2.5 py-1 font-mono-tech text-xs transition-colors ${
                mode === 'professional'
                  ? 'bg-[var(--vice)] text-[#080A0F] font-semibold'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setMode('explore')}
              className={`flex items-center gap-1 rounded px-2.5 py-1 font-mono-tech text-xs transition-colors ${
                mode === 'explore'
                  ? 'bg-[var(--grid)] text-[#080A0F] font-semibold'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Explore</span>
            </button>
          </div>

          {/* Trophies */}
          <button
            type="button"
            onClick={() => setActiveOverlay('trophies')}
            className="flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-xs text-[var(--gold)] hover:border-[var(--gold)]/50 transition-colors"
            title="Explorer Trophies & Secrets"
            aria-label={`Explorer Trophies: ${discoveredCount} of ${implementedCount} discovered`}
          >
            <Trophy className="h-3.5 w-3.5" />
            <span>
              {discoveredCount}/{implementedCount}
            </span>
          </button>

          {/* Terminal */}
          <button
            type="button"
            onClick={() => setActiveOverlay('terminal')}
            className="hidden sm:flex items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted)] hover:text-[var(--grid)] hover:border-[var(--grid)]/50 transition-colors"
            title="Open Command Terminal (~)"
            aria-label="Open Command Terminal"
          >
            <Terminal className="h-4 w-4" />
          </button>

          {/* Detective Mode */}
          <button
            type="button"
            onClick={() => setDetectiveMode(!detectiveMode)}
            className={`hidden md:flex items-center justify-center rounded border p-1.5 transition-colors ${
              detectiveMode
                ? 'border-[var(--grid)] bg-[var(--grid)]/15 text-[var(--grid)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
            title="Toggle Detective / Architecture Telemetry"
            aria-label="Toggle Detective Mode"
            aria-pressed={detectiveMode}
          >
            <Eye className="h-4 w-4" />
          </button>

          {/* Sound Toggle (Opt-in, Muted by default) */}
          <button
            type="button"
            onClick={toggleSound}
            className="hidden sm:flex items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            title={soundEnabled ? 'Mute sound cues' : 'Enable subtle sound cues'}
            aria-label={soundEnabled ? 'Mute sound cues' : 'Enable sound cues'}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-[var(--grid)]" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden flex items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <div className="grid grid-cols-2 gap-1.5 mb-3">
            {SECTORS.map((s) => (
              <a
                key={s.id}
                href={`#sector-${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectorClick(s.id);
                }}
                className={`rounded px-3 py-2 font-mono-tech text-xs ${
                  activeSector === s.id
                    ? 'bg-[var(--surface-elevated)] text-[var(--grid)] border border-[var(--grid)]/30'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {s.id} // {s.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setActiveOverlay('terminal');
              }}
              className="flex items-center gap-1.5 rounded border border-[var(--border)] px-2.5 py-1.5 font-mono-tech text-xs text-[var(--text)]"
            >
              <Terminal className="h-3.5 w-3.5 text-[var(--grid)]" />
              Terminal
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className="flex items-center gap-1.5 rounded border border-[var(--border)] px-2.5 py-1.5 font-mono-tech text-xs text-[var(--text)]"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-[var(--grid)]" /> : <VolumeX className="h-3.5 w-3.5" />}
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="flex items-center gap-1.5 rounded border border-[var(--border)] px-2.5 py-1.5 font-mono-tech text-xs text-[var(--text)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--sunset)]" />
              {reducedMotion ? 'Motion: Reduced' : 'Motion: Standard'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

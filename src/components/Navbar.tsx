import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Terminal,
  Trophy,
  Volume2,
  VolumeX,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Radio,
  SkipForward,
} from 'lucide-react';
import { useDiscovery, type SectorId } from '../context/DiscoveryContext';

const ALL_SECTORS: { id: SectorId; label: string }[] = [
  { id: '00', label: 'Welcome' },
  { id: '01', label: 'Projects' },
  { id: '02', label: 'Operations' },
  { id: '03', label: 'Hall of Fame' },
  { id: '04', label: 'The Codex' },
  { id: '05', label: 'Technical Loadout' },
  { id: '06', label: 'The Journey' },
  { id: '07', label: 'The Nexus' },
  { id: '08', label: 'Contact' },
];

const PRIMARY_LINKS: { id: SectorId; label: string }[] = [
  { id: '01', label: 'Projects' },
  { id: '02', label: 'Experience' },
  { id: '04', label: 'Writing' },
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
    platinumUnlocked,
    radioPlaying,
    currentRadioTrack,
    toggleRadio,
    nextRadioTrack,
  } = useDiscovery();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSectorsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSectorClick = (id: SectorId) => {
    setMobileOpen(false);
    setSectorsOpen(false);
    onNavigateSector(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#080A0F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        {/* Compact Identity */}
        <div className="flex items-center gap-3">
          <a
            href="#sector-00"
            onClick={(e) => {
              e.preventDefault();
              handleSectorClick('00');
            }}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--grid)] rounded"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-[var(--vice)]/20 to-[var(--sunset)]/20 border border-white/10 font-display text-xs font-bold tracking-wider text-[var(--text)] group-hover:border-[var(--vice)]/60 transition-colors">
              WI
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-semibold tracking-tight text-[var(--text)] whitespace-nowrap">
                Prathmesh Waikar
              </span>
              <span className="block text-[11px] text-[var(--muted)] whitespace-nowrap">
                Waikar Industries
              </span>
            </div>
          </a>

          {wantedStars > 0 && (
            <div
              className="hidden sm:flex items-center gap-0.5 rounded-full bg-[var(--sunset)]/15 px-2.5 py-0.5 text-[var(--sunset)]"
              title={`Wanted Level: ${wantedStars}/6`}
              aria-label={`Wanted Level ${wantedStars} of 6`}
            >
              {Array.from({ length: wantedStars }).map((_, i) => (
                <span key={i} className="text-[11px] leading-none">
                  ★
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Clean Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {PRIMARY_LINKS.map((link) => {
            const active = activeSector === link.id;
            return (
              <a
                key={link.id}
                href={`#sector-${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectorClick(link.id);
                }}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-[var(--text)]' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Secondary 9-Sector Index Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSectorsOpen((o) => !o)}
              aria-expanded={sectorsOpen}
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] whitespace-nowrap transition-colors"
            >
              Index <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
            {sectorsOpen && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl border border-white/10 bg-[#11151F]/95 p-2 shadow-2xl backdrop-blur-xl">
                {ALL_SECTORS.map((s) => (
                  <a
                    key={s.id}
                    href={`#sector-${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSectorClick(s.id);
                    }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                      activeSector === s.id
                        ? 'bg-white/10 text-[var(--text)] font-medium'
                        : 'text-[var(--muted)] hover:bg-white/5 hover:text-[var(--text)]'
                    }`}
                  >
                    <span>{s.label}</span>
                    <span className="font-mono-tech text-[10px] opacity-50">{s.id}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mode Switcher + Discreet Utilities */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Experience mode"
            className="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5"
          >
            <button
              type="button"
              onClick={() => setMode('professional')}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                mode === 'professional'
                  ? 'bg-[var(--text)] text-[#080A0F]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setMode('explore')}
              aria-label="Explore"
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                mode === 'explore'
                  ? 'bg-gradient-to-r from-[var(--vice)] to-[var(--sunset)] text-[#080A0F]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Explore</span>
            </button>
          </div>

          {/* Discreet Utility Cluster */}
          <div className="hidden sm:flex items-center gap-1 border-l border-white/10 pl-2.5">
            <button
              type="button"
              onClick={() => setActiveOverlay('trophies')}
              className="flex items-center gap-1 rounded-full px-2 py-1.5 text-xs text-[var(--muted)] hover:bg-white/5 hover:text-[var(--gold)] transition-colors"
              title="Explorer Trophies & Secrets"
              aria-label={`Explorer Trophies: ${discoveredCount} of ${implementedCount} discovered`}
            >
              <Trophy className="h-3.5 w-3.5" />
              <span className="font-mono-tech text-[11px]">
                {discoveredCount}/{implementedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveOverlay('terminal')}
              className="rounded-full p-1.5 text-[var(--muted)] hover:bg-white/5 hover:text-[var(--grid)] transition-colors"
              title="Command Terminal (~)"
              aria-label="Open Command Terminal"
            >
              <Terminal className="h-3.5 w-3.5" />
            </button>

            {platinumUnlocked && (
              <div className="flex items-center gap-0.5 rounded-full border border-[var(--vice)]/40 bg-[var(--vice)]/10 px-1.5 py-0.5">
                <button
                  type="button"
                  onClick={toggleRadio}
                  className="flex items-center gap-1 rounded-full px-1.5 py-1 text-[11px] font-medium text-[var(--vice)] hover:bg-white/5 transition-colors"
                  title={`Vice FM Site Radio — ${currentRadioTrack.title} (${radioPlaying ? 'Playing' : 'Paused'})`}
                  aria-label="Site-wide Vice FM Radio"
                  aria-pressed={radioPlaying}
                >
                  <Radio className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline max-w-[110px] truncate">
                    {radioPlaying ? currentRadioTrack.title : 'Radio'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={nextRadioTrack}
                  className="rounded-full p-1 text-[var(--muted)] hover:text-[var(--text)]"
                  title="Next Radio Track"
                  aria-label="Next Radio Track"
                >
                  <SkipForward className="h-3 w-3" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={toggleSound}
              className="rounded-full p-1.5 text-[var(--muted)] hover:bg-white/5 hover:text-[var(--text)] transition-colors"
              title={soundEnabled ? 'Mute sound cues' : 'Enable subtle sound cues'}
              aria-label={soundEnabled ? 'Mute sound cues' : 'Enable sound cues'}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--grid)]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden rounded-lg border border-white/10 p-1.5 text-[var(--text)]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D111A] px-4 py-4">
          <div className="grid grid-cols-2 gap-1.5 mb-3">
            {ALL_SECTORS.map((s) => (
              <a
                key={s.id}
                href={`#sector-${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectorClick(s.id);
                }}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  activeSector === s.id
                    ? 'bg-white/10 text-[var(--text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setActiveOverlay('terminal');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-[var(--text)]"
            >
              <Terminal className="h-3.5 w-3.5 text-[var(--grid)]" />
              Terminal
            </button>
            {platinumUnlocked && (
              <div className="flex items-center gap-0.5 rounded-full border border-[var(--vice)]/40 bg-[var(--vice)]/10 px-1.5 py-0.5">
                <button
                  type="button"
                  onClick={toggleRadio}
                  className="flex items-center gap-1 rounded-full px-1.5 py-1 text-[11px] font-medium text-[var(--vice)] hover:bg-white/5 transition-colors"
                  title={`Vice FM Site Radio — ${currentRadioTrack.title} (${radioPlaying ? 'Playing' : 'Paused'})`}
                  aria-label="Site-wide Vice FM Radio"
                  aria-pressed={radioPlaying}
                >
                  <Radio className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline max-w-[110px] truncate">
                    {radioPlaying ? currentRadioTrack.title : 'Radio'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={nextRadioTrack}
                  className="rounded-full p-1 text-[var(--muted)] hover:text-[var(--text)]"
                  title="Next Radio Track"
                  aria-label="Next Radio Track"
                >
                  <SkipForward className="h-3 w-3" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-[var(--text)]"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--grid)]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </button>
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-[var(--text)]"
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

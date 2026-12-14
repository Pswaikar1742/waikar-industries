import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, ShieldAlert, Save, DoorOpen, Radio, Play, Pause, SkipBack, SkipForward, ExternalLink } from 'lucide-react';
import { useDiscovery, type SectorId } from '../context/DiscoveryContext';
import { RADIO_TRACKS } from '../data/radio';

const PIANO_NOTES = [
  { key: 'C', label: 'Projects', sector: '01' as SectorId, freq: 261.63 },
  { key: 'D', label: 'Operations', sector: '02' as SectorId, freq: 293.66 },
  { key: 'E', label: 'Hall of Fame', sector: '03' as SectorId, freq: 329.63 },
  { key: 'G', label: 'Codex', sector: '04' as SectorId, freq: 392.0 },
  { key: 'A', label: 'Contact', sector: '08' as SectorId, freq: 440.0 },
];

export const SecretOverlays: React.FC<{ onNavigateSector: (id: SectorId) => void }> = ({
  onNavigateSector,
}) => {
  const {
    activeOverlay,
    setActiveOverlay,
    soundEnabled,
    discoveredIds,
    setTheme,
    unlockEgg,
    winterMode,
    setWinterMode,
    radioPlaying,
    radioTrackIndex,
    radioError,
    currentRadioTrack,
    toggleRadio,
    selectRadioTrack,
    nextRadioTrack,
    prevRadioTrack,
  } = useDiscovery();
  const [savedStamp, setSavedStamp] = useState<string | null>(null);
  const [station, setStation] = useState<'Wave 103' | 'Fever 105' | 'Flash FM'>('Wave 103');

  useEffect(() => {
    if (activeOverlay === 'none' || activeOverlay === 'terminal' || activeOverlay === 'trophies') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveOverlay('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeOverlay, setActiveOverlay]);

  const playNote = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // ignore WebAudio errors
    }
  };

  if (activeOverlay === 'lux') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="LUX Lounge"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D4B477]/50 bg-[#0A0608] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Atmospheric Piano Background */}
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src="/assets/images/lux-piano.webp"
              alt="Grand piano in red and gold penthouse lighting"
              className="h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0608]/30 via-[#1F0810]/60 to-[#0A0608]" />
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 p-2 text-[#B8A3AA] hover:text-white"
              aria-label="Close LUX Lounge"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="absolute bottom-4 left-6">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#D4B477]">
                Penthouse Lounge // EE-019
              </span>
              <h2 className="mt-0.5 font-display text-3xl font-bold text-[#FAF5F7]">LUX</h2>
            </div>
          </div>

          <div className="p-6 pt-3">
            <p className="text-sm italic text-[#D4B477]/90">
              “Tell me… what is it you truly desire to inspect?”
            </p>
            <p className="mt-3 text-xs text-[#B8A3AA]">
              Strike a piano key to jump directly to a portfolio sector:
            </p>

            <div className="mt-3 grid grid-cols-5 gap-2">
              {PIANO_NOTES.map((note) => (
                <button
                  key={note.key}
                  type="button"
                  onClick={() => {
                    playNote(note.freq);
                    unlockEgg('EE-020');
                    unlockEgg('EE-022');
                    setActiveOverlay('none');
                    onNavigateSector(note.sector);
                  }}
                  className="flex flex-col items-center justify-between rounded-b-lg border border-[#D4B477]/35 bg-gradient-to-b from-[#1A0E13] to-[#0E070A] px-2 py-4 text-center hover:border-[#E11D48] hover:bg-[#25121B] transition-colors"
                >
                  <span className="font-display text-lg font-bold text-[#D4B477]">{note.key}</span>
                  <span className="mt-2 text-[11px] font-medium text-[#FAF5F7]">{note.label}</span>
                </button>
              ))}
            </div>

            {/* Vice FM Station Switcher */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-3.5 py-2.5">
              <span className="font-mono-tech text-[11px] text-[var(--vice)]">VICE FM // {station}</span>
              <div className="flex items-center gap-1.5">
                {(['Wave 103', 'Fever 105', 'Flash FM'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStation(st);
                      playNote(st === 'Wave 103' ? 220 : st === 'Fever 105' ? 277.18 : 329.63);
                      unlockEgg('EE-022');
                    }}
                    className={`rounded px-2 py-1 text-[10px] font-medium transition-colors ${
                      station === st
                        ? 'bg-[#E11D48] text-white'
                        : 'bg-white/5 text-[#B8A3AA] hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#3B2029] pt-4">
              <button
                type="button"
                onClick={() => setTheme('vice')}
                className="text-xs font-medium text-[#B8A3AA] hover:text-[#D4B477]"
              >
                Restore Vice City Palette
              </button>
              <button
                type="button"
                onClick={() => unlockEgg('EE-021')}
                aria-label="Inspect Devil Coin"
                title="Pentecostal Coin"
                className="inline-flex items-center gap-1.5 text-xs text-[#D4B477] hover:text-white"
              >
                <img src="/assets/icons/coin.svg" alt="" className="h-4 w-4" />
                <span>Coin</span>
              </button>
              <span className="font-mono-tech text-[11px] text-[#E11D48]">
                pswaikar1742@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'dossier') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Classified Tactical Dossier"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-lg rounded-2xl border border-[var(--grid)]/40 bg-[#0C1018] p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-[var(--grid)]">
              <ShieldAlert className="h-5 w-5" />
              <span className="font-mono-tech text-xs uppercase tracking-widest">
                CLASSIFIED // ARCHIVE BRIEF
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded p-1 text-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Close dossier"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 space-y-3 font-mono-tech text-xs leading-relaxed text-[var(--text)]/90">
            <p>SUBJECT: Prathmesh Suresh Waikar (“The Architect”)</p>
            <p>CLEARANCE: B.Tech CSE (Honours with Research), Semester 8 — May 2027</p>
            <p>
              VERIFIED SYSTEMS: Kubernetes scale-to-zero (GreenScale), Autonomous SRE (OpsMedic &
              AegisOps), Deterministic Document Forensics (Aegis-Verify TITAN), MCP Security
              (AuditForge).
            </p>
            <p className="text-[var(--sunset)]">
              CONTENT POLICY: Unverified or ongoing research remains excluded from public claims.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'typewriter') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Safe Room Typewriter"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--gold)]/40 bg-[#0D0F14] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src="/assets/images/vintage-typewriter.webp"
              alt="Vintage mechanical typewriter in dark safe room"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D0F14]" />
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="absolute right-4 top-4 rounded-full bg-black/60 p-1.5 text-[var(--muted)] hover:text-white"
              aria-label="Close typewriter"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="absolute bottom-3 left-6 font-mono-tech text-xs uppercase tracking-widest text-[var(--gold)]">
              Safe Room // Typewriter (EE-035)
            </span>
          </div>
          <div className="p-6 pt-3">
            <p className="text-sm text-[var(--text)]/90 leading-relaxed">
              Your explorer progress ({discoveredIds.length} discoveries unlocked) is persisted
              locally in your browser—no ink ribbon required.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  unlockEgg('EE-036');
                  setSavedStamp(new Date().toLocaleTimeString());
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--gold)] px-4 py-2 text-xs font-semibold text-[#080A0F]"
              >
                <Save className="h-3.5 w-3.5" />
                Save Checkpoint
              </button>
              {savedStamp && (
                <span className="font-mono-tech text-xs text-emerald-400">
                  Saved at {savedStamp}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'dev-room') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="Secret Developer Room"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--grid)]/40 bg-[#0D1119] p-6 sm:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div>
              <span className="flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-widest text-[var(--grid)]">
                <DoorOpen className="h-4 w-4" /> Secret Developer Room // EE-086
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                Behind the Scenes — Waikar Industries
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded-lg border border-white/10 p-1.5 text-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Close developer room"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm text-[var(--text)]/90">
            <div className="grid gap-4 sm:grid-cols-2 items-center rounded-xl bg-white/[0.03] p-4">
              <div>
                <h3 className="font-display text-sm font-semibold text-[var(--sunset)] mb-1">
                  Personal Gaming Archive (163H)
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  Personal memorabilia from Grand Theft Auto VI (163h logged, 1 Gold, 26 Bronze)
                  that inspired the Vice City After Dark visual direction.
                </p>
              </div>
              <img
                src="/assets/images/gta-vi-memorabilia.webp"
                alt="Personal GTA VI 163h playtime memorabilia"
                className="rounded-lg border border-white/10 w-full object-cover"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 items-center rounded-xl bg-white/[0.03] p-4">
              <div>
                <h3 className="font-display text-sm font-semibold text-[var(--vice)] mb-1">
                  Historical Portfolio Prototype (KameHouse)
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  Earlier interactive 3D/WebGL portfolio exploration that evolved into this
                  lightweight Vice City After Dark architecture.
                </p>
              </div>
              <img
                src="/assets/images/kamehouse-preview.webp"
                alt="Historical KameHouse portfolio prototype preview"
                className="rounded-lg border border-white/10 w-full object-cover"
              />
            </div>

            {/* Exclusive Dev Room Looping Radio Deck */}
            <div className="rounded-xl border border-[var(--vice)]/35 bg-[#090C14] overflow-hidden">
              <div className="relative h-28 w-full overflow-hidden">
                <img
                  src="/assets/images/vicefm-dashboard-night.webp"
                  alt="Vice FM car dashboard equalizer"
                  className="h-full w-full object-cover opacity-75"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090C14] via-[#090C14]/50 to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--vice)]">
                      <Radio className="h-3.5 w-3.5" /> Exclusive Dev Room Radio • Loop All
                    </span>
                    <p className="font-display text-sm font-semibold text-white truncate">
                      {currentRadioTrack.title}
                    </p>
                    <p className="text-[11px] text-white/75 truncate">
                      {currentRadioTrack.artist} • {currentRadioTrack.album}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={currentRadioTrack.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-white/15 bg-black/50 p-1.5 text-white hover:border-[var(--grid)]"
                      title="Open official recording on YouTube"
                      aria-label="Open official recording on YouTube"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={prevRadioTrack}
                      className="rounded-lg border border-white/15 bg-black/50 p-1.5 text-white hover:border-[var(--vice)]"
                      aria-label="Previous radio track"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={toggleRadio}
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--vice)] px-3 py-1.5 text-xs font-semibold text-[#080A0F] hover:opacity-90"
                      aria-label={radioPlaying ? 'Pause Dev Room Radio' : 'Play Dev Room Radio'}
                    >
                      {radioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {radioPlaying ? 'Pause' : 'Play'}
                    </button>
                    <button
                      type="button"
                      onClick={nextRadioTrack}
                      className="rounded-lg border border-white/15 bg-black/50 p-1.5 text-white hover:border-[var(--vice)]"
                      aria-label="Next radio track"
                    >
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              {radioError && (
                <div className="mx-3 mt-2 flex items-center justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[11px] text-amber-200">
                  <span>{radioError}</span>
                  <a
                    href={currentRadioTrack.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 underline hover:text-white"
                  >
                    Listen Officially
                  </a>
                </div>
              )}
              <div className="grid gap-1.5 p-3 sm:grid-cols-3">
                {RADIO_TRACKS.map((track, idx) => {
                  const active = idx === radioTrackIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => selectRadioTrack(idx)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] transition-colors ${
                        active
                          ? 'bg-[var(--vice)]/20 text-[var(--vice)] border border-[var(--vice)]/40 font-semibold'
                          : 'bg-white/[0.03] text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      <span className="truncate pr-2">
                        {idx + 1}. {track.title}
                      </span>
                      <span className="font-mono-tech text-[10px] opacity-70">{track.durationLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--gold)]/25 bg-[var(--gold)]/[0.04] p-4">
              <h3 className="font-display text-sm font-semibold text-[var(--gold)] mb-1">
                40/40 Grand Finale — The Platinum Protocol
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Discovering all 40 active Easter eggs unlocks The Platinum Protocol: a mission
                completion sequence, Vice City sunset credits, and a site-wide Radio button across
                the entire portfolio.
              </p>
            </div>

            <div className="rounded-xl bg-white/[0.03] p-4">
              <h3 className="font-display text-sm font-semibold text-[var(--gold)] mb-1">
                Terminal Command Reference
              </h3>
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                163H • 2002 • LUX • CLASSIFIED • GRID • UPSIDE DOWN • PANZER • ASPIRINE •
                LEAVEMEALONE • 115 • IDDQD • OVERCLOCK
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'raven') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Raven and Sealed Letter"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0D1017] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src="/assets/images/raven-perched.webp"
              alt="Common Raven perched"
              className="h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1017]" />
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="absolute right-4 top-4 rounded-full bg-black/60 p-1.5 text-[var(--muted)] hover:text-white"
              aria-label="Close raven letter"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="absolute bottom-3 left-6 font-mono-tech text-xs uppercase tracking-widest text-[var(--gold)]">
              Citadel Dispatch // EE-024
            </span>
          </div>
          <div className="p-6 pt-3 space-y-4">
            <p className="text-sm italic text-[var(--text)]/90 leading-relaxed">
              “A system’s architecture is judged not by its happiest path, but by how its
              guardrails hold when winter arrives.”
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  unlockEgg('EE-025');
                  setWinterMode(!winterMode);
                }}
                className="rounded-lg bg-sky-500/20 border border-sky-400/40 px-3.5 py-2 text-xs font-medium text-sky-200 hover:bg-sky-500/30"
              >
                {winterMode ? 'Disable Winter Frost' : 'Summon Winter Frost'}
              </button>
              <span className="font-mono-tech text-[11px] text-[var(--muted)]">Valar Morghulis</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'lost-memories') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Lost Memories Archive"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#0B100E] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src="/assets/images/lost-memories-forest.webp"
              alt="Sunlight filtering through forest mist"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B100E]" />
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="absolute right-4 top-4 rounded-full bg-black/60 p-1.5 text-[var(--muted)] hover:text-white"
              aria-label="Close lost memories"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="absolute bottom-3 left-6 font-mono-tech text-xs uppercase tracking-widest text-emerald-400">
              Firefly Archive // EE-031
            </span>
          </div>
          <div className="p-6 pt-3 space-y-3">
            <h3 className="font-display text-lg font-bold text-white">
              Early Experiments & Forgotten Builds
            </h3>
            <ul className="space-y-2 text-xs text-[var(--muted)] list-disc pl-4">
              <li>
                <strong className="text-[var(--text)]">DOOM (1993) Python Raycaster (Apr 2025):</strong>{' '}
                Pygame pseudo-3D renderer with enemy AI and controller input.
              </li>
              <li>
                <strong className="text-[var(--text)]">DAA Mind-Map Editor (Apr 2025):</strong>{' '}
                Built an interactive browser mind-map editor instead of studying Algorithms manually.
              </li>
              <li>
                <strong className="text-[var(--text)]">KubeGreen Evaluation (Jan 2026):</strong>{' '}
                First Kubernetes sleep/wake testbed that led directly to GreenScale.
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'briefing') {
    const lines = [
      'OPERATION: VICE CITY AFTER DARK',
      'OPERATOR: PRATHMESH SURESH WAIKAR // THE ARCHITECT',
      'OBJECTIVE: INSPECT COMPLETED SYSTEMS, OPERATIONS & ACCEPTED PAPERS',
      'SECONDARY: EXPLORE ATLAS & UNLOCK 40 CULTURAL REFERENCES',
    ];
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="Optional Mission Briefing"
      >
        <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--grid)]/40 bg-[#080A0F] p-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="flex items-center gap-2 font-mono-tech text-xs text-[var(--grid)]">
              <Sparkles className="h-4 w-4" /> TACTICAL BRIEFING // COD-013
            </span>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded-lg border border-white/10 px-3 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--vice)]"
            >
              Skip Briefing
            </button>
          </div>
          <div className="mt-4 space-y-2.5 font-mono-tech text-xs leading-relaxed">
            {lines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.14, duration: 0.25 }}
                className={i === 0 ? 'text-[var(--sunset)] font-semibold' : 'text-[var(--text)]/90'}
              >
                &gt; {line}
              </motion.p>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded-lg bg-[var(--vice)] px-4 py-2 text-xs font-semibold text-[#080A0F]"
            >
              Begin Inspection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

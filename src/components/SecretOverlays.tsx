import React, { useEffect, useState } from 'react';
import { X, Sparkles, ShieldAlert, Save, DoorOpen } from 'lucide-react';
import { useDiscovery, type SectorId } from '../context/DiscoveryContext';

const PIANO_NOTES = [
  { key: 'C', label: 'Backend', sector: '01' as SectorId, freq: 261.63 },
  { key: 'D', label: 'Operations', sector: '02' as SectorId, freq: 293.66 },
  { key: 'E', label: 'Hall of Fame', sector: '03' as SectorId, freq: 329.63 },
  { key: 'G', label: 'Codex', sector: '04' as SectorId, freq: 392.0 },
  { key: 'A', label: 'Contact', sector: '08' as SectorId, freq: 440.0 },
];

export const SecretOverlays: React.FC<{ onNavigateSector: (id: SectorId) => void }> = ({
  onNavigateSector,
}) => {
  const { activeOverlay, setActiveOverlay, soundEnabled, discoveredIds, setTheme } = useDiscovery();
  const [savedStamp, setSavedStamp] = useState<string | null>(null);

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
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="LUX Lounge"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-xl rounded-xl border border-[#D4B477]/60 bg-[#0A0608] p-6 sm:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-[#3B2029] pb-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[#D4B477]">
                Penthouse Lounge // EE-019
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#FAF5F7]">LUX</h2>
              <p className="mt-1 text-sm italic text-[#B8A3AA]">
                “Tell me… what is it you truly desire to inspect?”
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded border border-[#3B2029] p-1.5 text-[#B8A3AA] hover:text-white"
              aria-label="Close LUX Lounge"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-4 text-xs text-[#B8A3AA]">
            Strike a piano key to jump directly to a portfolio sector:
          </p>

          <div className="mt-3 grid grid-cols-5 gap-2">
            {PIANO_NOTES.map((note) => (
              <button
                key={note.key}
                type="button"
                onClick={() => {
                  playNote(note.freq);
                  setActiveOverlay('none');
                  onNavigateSector(note.sector);
                }}
                className="flex flex-col items-center justify-between rounded-b-lg border border-[#D4B477]/40 bg-gradient-to-b from-[#1A0E13] to-[#0E070A] px-2 py-4 text-center hover:border-[#E11D48] hover:bg-[#211218] transition-colors"
              >
                <span className="font-display text-lg font-bold text-[#D4B477]">{note.key}</span>
                <span className="mt-2 font-mono-tech text-[10px] text-[#FAF5F7]">{note.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#3B2029] pt-4">
            <button
              type="button"
              onClick={() => setTheme('vice')}
              className="font-mono-tech text-xs text-[#B8A3AA] hover:text-[#D4B477]"
            >
              Restore Vice City Palette
            </button>
            <span className="font-mono-tech text-[11px] text-[#E11D48]">pswaikar1742@gmail.com</span>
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
          className="w-full max-w-lg rounded-xl border border-[var(--grid)]/50 bg-[var(--surface)] p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-[var(--border)] pb-3">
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
            <p>CLEARANCE: B.Tech CSE (Minor in IoT), JNEC MGM University — May 2027</p>
            <p>
              ACTIVE FOCUS: Kubernetes autoscaling (GreenScale), Autonomous SRE (OpsMedic / AegisOps),
              Deterministic Document Forensics (Aegis-Verify TITAN), MCP Security (AuditForge).
            </p>
            <p className="text-[var(--sunset)]">
              POLICY NOTE: All unverified or ongoing projects are strictly redacted from public claims.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'typewriter') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Safe Room Typewriter"
        onClick={() => setActiveOverlay('none')}
      >
        <div
          className="w-full max-w-md rounded-xl border border-[var(--gold)]/50 bg-[#0D0F14] p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--gold)]">
              SAFE ROOM // TYPEWRITER (EE-035)
            </span>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="text-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Close typewriter"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-4 text-sm text-[var(--text)]">
            Your explorer discoveries ({discoveredIds.length} unlocked) are automatically persisted to
            local browser storage—no ink ribbon required.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSavedStamp(new Date().toLocaleTimeString())}
              className="inline-flex items-center gap-2 rounded bg-[var(--gold)] px-3.5 py-2 font-mono-tech text-xs font-semibold text-[#080A0F]"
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
          className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--grid)]/60 bg-[var(--surface)] p-6 sm:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-[var(--border)] pb-4">
            <div>
              <span className="flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-widest text-[var(--grid)]">
                <DoorOpen className="h-4 w-4" /> SECRET DEVELOPER ROOM // EE-086
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text)]">
                Behind the Scenes — Waikar Industries
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded border border-[var(--border)] p-1.5 text-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Close developer room"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm text-[var(--text)]/90">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/70 p-4">
              <h3 className="font-mono-tech text-xs uppercase text-[var(--vice)] mb-1">
                1. Why This Portfolio Was Rebuilt
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                The previous prototype (`waikarportfolio`) bundled four heavy `.glb` 3D scenes and a
                first-person camera controller. Rebuilding around a fast editorial core with an
                optional 2D/SVG Atlas keeps LCP fast while preserving the cinematic spirit.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/70 p-4">
              <h3 className="font-mono-tech text-xs uppercase text-[var(--sunset)] mb-1">
                2. Early Experiments & Memorabilia
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Includes the 2025 Python Pygame DOOM (1993) raycaster, a DAA mind-map editor built
                instead of studying, and personal GTA VI memorabilia (163h logged).
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/70 p-4">
              <h3 className="font-mono-tech text-xs uppercase text-[var(--gold)] mb-1">
                3. Secret Terminal Codes
              </h3>
              <p className="font-mono-tech text-xs text-[var(--muted)]">
                Try: 163H • 2002 • LUX • CLASSIFIED • GRID • UPSIDE DOWN • PANZER • ASPIRINE • LEAVEMEALONE • 115 • IDDQD • OVERCLOCK
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeOverlay === 'briefing') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-label="Optional Mission Briefing"
      >
        <div className="w-full max-w-lg rounded-xl border border-[var(--grid)]/50 bg-[#080A0F] p-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <span className="flex items-center gap-2 font-mono-tech text-xs text-[var(--grid)]">
              <Sparkles className="h-4 w-4" /> OPTIONAL BRIEFING // COD-013
            </span>
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--vice)]"
            >
              Skip Briefing
            </button>
          </div>
          <div className="mt-4 space-y-2 font-mono-tech text-xs text-[var(--text)]/90 leading-relaxed">
            <p className="text-[var(--sunset)]">OPERATION: VICE CITY AFTER DARK</p>
            <p>OBJECTIVE: Inspect verified engineering builds, operations, and national podiums.</p>
            <p>SECONDARY: Switch to Explore Mode or open the Terminal (~) to uncover 32 active secrets.</p>
          </div>
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setActiveOverlay('none')}
              className="rounded bg-[var(--vice)] px-4 py-2 font-mono-tech text-xs font-semibold text-[#080A0F]"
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

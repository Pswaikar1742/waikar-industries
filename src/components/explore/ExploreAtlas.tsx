import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Wind, Sparkles, ArrowLeft, Terminal, ExternalLink, Github, ChevronRight } from 'lucide-react';
import { useDiscovery, type SectorId } from '../../context/DiscoveryContext';
import { PROFILE } from '../../data/profile';
import { PROJECTS, type ProjectCaseStudy } from '../../data/projects';
import { OPERATIONS } from '../../data/operations';
import { REAL_ACHIEVEMENTS } from '../../data/achievements';
import { CODEX_ENTRIES } from '../../data/codex';
import { LOADOUT } from '../../data/loadout';
import { JOURNEY } from '../../data/journey';
import { NEXUS_INITIATIVES } from '../../data/nexus';

interface AtlasNode {
  id: SectorId;
  label: string;
  district: string;
  x: number;
  y: number;
  accent: string;
}

const ATLAS_NODES: AtlasNode[] = [
  { id: '00', label: 'Welcome', district: 'Ocean Beach', x: 18, y: 26, accent: 'var(--vice)' },
  { id: '01', label: 'Projects', district: 'Downtown Grid', x: 48, y: 22, accent: 'var(--grid)' },
  { id: '02', label: 'Operations', district: 'Port Ops', x: 78, y: 28, accent: 'var(--sunset)' },
  { id: '03', label: 'Hall of Fame', district: 'Star Island', x: 24, y: 54, accent: 'var(--gold)' },
  { id: '04', label: 'Codex', district: 'Observatory', x: 52, y: 50, accent: 'var(--grid)' },
  { id: '05', label: 'Loadout', district: 'Armory Bay', x: 82, y: 56, accent: 'var(--vice)' },
  { id: '06', label: 'Journey', district: 'Causeway', x: 20, y: 80, accent: 'var(--sunset)' },
  { id: '07', label: 'Nexus', district: 'Maverick Plaza', x: 52, y: 78, accent: 'var(--vice)' },
  { id: '08', label: 'Contact', district: 'LUX Penthouse', x: 80, y: 82, accent: 'var(--gold)' },
];

interface ExploreAtlasProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ExploreAtlas: React.FC<ExploreAtlasProps> = ({ onSelectProject }) => {
  const {
    activeSector,
    markSectorVisited,
    visitedSectors,
    reducedMotion,
    unlockEgg,
    guidingWind,
    setGuidingWind,
    setMode,
    setActiveOverlay,
    markProjectRead,
  } = useDiscovery();

  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'zoom-out' | 'dive-in'>('idle');

  const handleSectorSwitch = (targetId: SectorId) => {
    unlockEgg('EE-006');
    if (reducedMotion || targetId === activeSector) {
      markSectorVisited(targetId);
      return;
    }
    setTransitionPhase('zoom-out');
    setTimeout(() => {
      markSectorVisited(targetId);
      setTransitionPhase('dive-in');
      setTimeout(() => setTransitionPhase('idle'), 280);
    }, 220);
  };

  const currentNode = ATLAS_NODES.find((n) => n.id === activeSector) ?? ATLAS_NODES[0];
  const syncPct = Math.round((visitedSectors.length / ATLAS_NODES.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      {/* Atlas Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--grid)]/40 bg-[var(--void)] text-[var(--grid)]">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-[var(--text)]">
              Vice City Atlas — Explore Mode
            </h1>
            <p className="font-mono-tech text-xs text-[var(--muted)]">
              Synchronization: {syncPct}% ({visitedSectors.length}/9 sectors) • Active: {currentNode.id}{' '}
              {currentNode.district}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setGuidingWind(!guidingWind);
              unlockEgg('EE-047');
            }}
            className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
              guidingWind
                ? 'border-[var(--grid)] bg-[var(--grid)]/15 text-[var(--grid)]'
                : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            Guiding Wind
          </button>
          <button
            type="button"
            onClick={() => setActiveOverlay('terminal')}
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)]"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--grid)]" />
            Terminal
          </button>
          <button
            type="button"
            onClick={() => setMode('professional')}
            className="inline-flex items-center gap-1.5 rounded bg-[var(--vice)] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#080A0F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Professional View
          </button>
        </div>
      </div>

      {/* Interactive Atlas Map */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--grid)]/30 bg-[#080A0F] p-4 sm:p-6">
        {/* Tron / Vice City SVG Grid */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <defs>
            <pattern id="atlasGrid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="var(--grid)"
                strokeWidth="0.15"
                strokeOpacity="0.45"
              />
            </pattern>
            <linearGradient id="viceGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--vice)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--sunset)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#viceGlow)" />
          <rect width="100" height="100" fill="url(#atlasGrid)" />
          {/* Transit lines between nodes */}
          <polyline
            points="18,26 48,22 78,28 82,56 52,50 24,54 20,80 52,78 80,82"
            fill="none"
            stroke="var(--grid)"
            strokeWidth="0.35"
            strokeDasharray="1.5 1.5"
            strokeOpacity="0.55"
          />
        </svg>

        {/* Guiding Wind subtle drifting particles */}
        {guidingWind && !reducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.span
                key={i}
                initial={{ x: '-10%', y: `${i * 18}%`, opacity: 0 }}
                animate={{ x: '110%', y: `${i * 18 - 6}%`, opacity: [0, 0.7, 0] }}
                transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'linear' }}
                className="absolute h-1 w-8 rounded-full bg-gradient-to-r from-transparent via-[var(--grid)] to-transparent"
              />
            ))}
          </div>
        )}

        {/* Inconspicuous Vice City Building Window (EE-008 Chocolate Egg) */}
        <button
          type="button"
          onClick={() => unlockEgg('EE-008')}
          title="Inconspicuous Ocean Drive Window"
          aria-label="Inspect inconspicuous Ocean Drive window"
          className="absolute right-3 top-3 z-20 flex h-6 w-5 items-center justify-center rounded-t-sm border border-[var(--sunset)]/30 bg-[var(--surface)]/80 text-[10px] text-[var(--sunset)]/60 hover:border-[var(--sunset)] hover:text-[var(--sunset)] transition-colors"
        >
          ▪
        </button>

        <div className="relative z-10 h-64 sm:h-80 w-full">
          {ATLAS_NODES.map((node) => {
            const isActive = node.id === activeSector;
            const visited = visitedSectors.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSectorSwitch(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none`}
              >
                <span
                  className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 font-mono-tech text-xs font-bold transition-transform ${
                    isActive
                      ? 'scale-110 border-[var(--vice)] bg-[var(--vice)] text-[#080A0F] shadow-[0_0_20px_rgba(255,79,163,0.45)]'
                      : visited
                      ? 'border-[var(--grid)] bg-[var(--surface)] text-[var(--grid)] group-hover:scale-105'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] group-hover:border-[var(--text)]'
                  }`}
                >
                  {node.id}
                </span>
                <span className="mt-1 rounded bg-[#080A0F]/90 px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--text)] whitespace-nowrap border border-[var(--border)]/60">
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* GTA V/VI Spatial Camera Transition Sector Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSector}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
          animate={{
            opacity: transitionPhase === 'zoom-out' ? 0.2 : 1,
            scale: transitionPhase === 'zoom-out' ? 0.92 : 1,
            y: 0,
          }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
          transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--grid)]">
                SECTOR {currentNode.id} // {currentNode.district}
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
                {currentNode.label}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--sunset)]">
              <Sparkles className="h-3.5 w-3.5" />
              Shared Verified Content
            </span>
          </div>

          {activeSector === '00' && (
            <div className="space-y-4">
              <p className="text-lg font-display font-semibold text-[var(--text)]">{PROFILE.name}</p>
              <p className="text-sm text-[var(--muted)] max-w-2xl">{PROFILE.summary}</p>
              <p className="font-mono-tech text-xs text-[var(--vice)]">
                {PROFILE.education.degree} • {PROFILE.education.institution} ({PROFILE.education.expectedGraduation})
              </p>
            </div>
          )}

          {activeSector === '01' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tech mb-1">
                      <span className="text-[var(--grid)]">{p.code}</span>
                      <span className="text-[var(--muted)]">{p.timeframe}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)]">{p.name}</h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">{p.tagline}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        markProjectRead(p.id);
                        onSelectProject(p);
                      }}
                      className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--grid)] hover:underline"
                    >
                      Case Study <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--text)]"
                    >
                      <Github className="h-3.5 w-3.5" /> Repo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSector === '02' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {OPERATIONS.map((op) => (
                <div key={op.id} className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4">
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">{op.role}</h3>
                  <p className="font-mono-tech text-xs text-[var(--grid)]">
                    {op.organization} • {op.period}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{op.summary}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '03' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {REAL_ACHIEVEMENTS.map((a) => (
                <div key={a.id} className="rounded-xl border border-[var(--gold)]/30 bg-[var(--void)]/60 p-4">
                  <p className="font-mono-tech text-xs text-[var(--gold)]">{a.rank} • {a.year}</p>
                  <h3 className="font-display text-base font-bold text-[var(--text)] mt-1">{a.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{a.detail}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '04' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {CODEX_ENTRIES.map((c) => (
                <div key={c.id} className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4">
                  <p className="font-mono-tech text-xs text-[var(--grid)]">{c.kind} • {c.year}</p>
                  <h3 className="font-display text-base font-bold text-[var(--text)] mt-1">{c.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{c.summary}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '05' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LOADOUT.map((cat) => (
                <div key={cat.id} className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4">
                  <h3 className="font-mono-tech text-xs uppercase text-[var(--vice)] mb-2">{cat.label}</h3>
                  <ul className="space-y-1 text-xs text-[var(--text)]">
                    {cat.items.map((item) => (
                      <li key={item.name}>• {item.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeSector === '06' && (
            <div className="space-y-3">
              {JOURNEY.map((j) => (
                <div key={j.id} className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4">
                  <span className="font-mono-tech text-xs text-[var(--sunset)]">{j.date}</span>
                  <h3 className="font-display text-base font-bold text-[var(--text)]">{j.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{j.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '07' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {NEXUS_INITIATIVES.map((n) => (
                <div key={n.id} className="rounded-xl border border-[var(--border)] bg-[var(--void)]/60 p-4">
                  <span className="font-mono-tech text-xs text-[var(--vice)]">{n.role}</span>
                  <h3 className="font-display text-lg font-bold text-[var(--text)] mt-1">{n.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{n.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '08' && (
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="rounded-lg border border-[var(--border)] bg-[var(--void)] px-4 py-3 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--vice)]"
              >
                {PROFILE.links.email}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--void)] px-4 py-3 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)]"
              >
                GitHub <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--void)] px-4 py-3 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)]"
              >
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

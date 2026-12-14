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
import { ArchitectureVisual } from '../diagrams/ArchitectureVisual';

interface AtlasNode {
  id: SectorId;
  label: string;
  district: string;
  x: number;
  y: number;
}

const ATLAS_NODES: AtlasNode[] = [
  { id: '00', label: 'Welcome', district: 'Ocean Beach', x: 18, y: 26 },
  { id: '01', label: 'Projects', district: 'Downtown Grid', x: 48, y: 22 },
  { id: '02', label: 'Operations', district: 'Port Ops', x: 78, y: 28 },
  { id: '03', label: 'Hall of Fame', district: 'Star Island', x: 24, y: 54 },
  { id: '04', label: 'Codex', district: 'Observatory', x: 52, y: 50 },
  { id: '05', label: 'Loadout', district: 'Armory Bay', x: 82, y: 56 },
  { id: '06', label: 'Journey', district: 'Causeway', x: 20, y: 80 },
  { id: '07', label: 'Nexus', district: 'Maverick Plaza', x: 52, y: 78 },
  { id: '08', label: 'Contact', district: 'LUX Penthouse', x: 80, y: 82 },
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
    discoveredIds,
    theme,
  } = useDiscovery();

  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'zoom-out' | 'dive-in'>('idle');
  const [chocolateFound, setChocolateFound] = useState(() => discoveredIds.includes('EE-008'));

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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 space-y-8">
      {/* Atlas Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#10141E] p-5 border border-white/[0.06]">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--vice)]/20 to-[var(--grid)]/20 text-[var(--grid)]">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold text-[var(--text)]">
              Vice City Atlas — Explore Mode
            </h1>
            <p className="text-xs text-[var(--muted)]">
              Synchronization: <span className="text-[var(--grid)] font-medium">{syncPct}%</span> ({visitedSectors.length}/9 districts) • Active: {currentNode.district}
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
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              guidingWind
                ? 'bg-[var(--grid)]/15 text-[var(--grid)]'
                : 'bg-white/[0.04] text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            Guiding Wind
          </button>
          <button
            type="button"
            onClick={() => setActiveOverlay('terminal')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:bg-white/[0.08]"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--grid)]" />
            Terminal
          </button>
          <button
            type="button"
            onClick={() => setMode('professional')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 py-1.5 text-xs font-semibold text-[#080A0F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Professional View
          </button>
        </div>
      </div>

      {/* Cinematic Coastal Night Atlas Map */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080A0F] p-5 sm:p-8 shadow-2xl">
        {/* Aerial Coastal Night Map Photo (Mobile Optimized) */}
        <picture>
          <source media="(max-width: 640px)" srcSet="/assets/images/miami-aerial-night-mobile.webp" />
          <img
            src={
              theme === 'grid'
                ? '/assets/images/tron-grid-horizon.webp'
                : '/assets/images/leonida-vice-atlas-map.webp'
            }
            alt="Stylized Vice City coastal district map"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080A0F]/65 via-[#080A0F]/45 to-[#080A0F]/90"
        />

        {/* Tron District Grid Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        >
          <defs>
            <pattern id="atlasGrid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
              <path
                d="M 12.5 0 L 0 0 0 12.5"
                fill="none"
                stroke="var(--grid)"
                strokeWidth="0.14"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#atlasGrid)" />
          <polyline
            points="18,26 48,22 78,28 82,56 52,50 24,54 20,80 52,78 80,82"
            fill="none"
            stroke="var(--grid)"
            strokeWidth="0.35"
            strokeDasharray="1.5 1.5"
            strokeOpacity="0.65"
          />
        </svg>

        {/* Guiding Wind drifting particles */}
        {guidingWind && !reducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.span
                key={i}
                initial={{ x: '-10%', y: `${i * 18}%`, opacity: 0 }}
                animate={{ x: '110%', y: `${i * 18 - 6}%`, opacity: [0, 0.75, 0] }}
                transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'linear' }}
                className="absolute h-1 w-10 rounded-full bg-gradient-to-r from-transparent via-[var(--grid)] to-transparent"
              />
            ))}
          </div>
        )}

        {/* Illustrated Art-Deco Building Facade & Concealed Window (EE-008 Chocolate Egg) */}
        <button
          type="button"
          onClick={() => {
            setChocolateFound(true);
            unlockEgg('EE-008');
          }}
          title="Inconspicuous Ocean Drive Window"
          aria-label="Inspect inconspicuous Ocean Drive window"
          className="group absolute right-4 top-4 z-20 flex flex-col items-center rounded-t-xl border border-[var(--vice)]/40 bg-[#120D1A]/85 px-3 py-2 backdrop-blur-md hover:border-[var(--sunset)] transition-colors"
        >
          <svg viewBox="0 0 48 24" className="h-5 w-10 mb-1" aria-hidden="true">
            <rect x="2" y="4" width="44" height="18" rx="2" fill="#1C1429" stroke="#FF4FA3" strokeWidth="1.2" />
            <rect x="8" y="8" width="10" height="10" fill={chocolateFound ? '#FF9955' : '#00E5FF'} fillOpacity={chocolateFound ? 0.9 : 0.35} />
            <rect x="30" y="8" width="10" height="10" fill="#00E5FF" fillOpacity="0.3" />
          </svg>
          {chocolateFound ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--sunset)]">
              <img src="/assets/icons/egg.svg" alt="Chocolate Egg" className="h-3.5 w-3.5" />
              Chocolate Egg
            </span>
          ) : (
            <span className="text-[10px] text-[var(--muted)] group-hover:text-white">
              Ocean View
            </span>
          )}
        </button>

        <div className="relative z-10 h-72 sm:h-96 w-full">
          {ATLAS_NODES.map((node) => {
            const isActive = node.id === activeSector;
            const visited = visitedSectors.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSectorSwitch(node.id)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none"
              >
                <span
                  className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 font-display text-xs font-bold transition-all ${
                    isActive
                      ? 'scale-110 border-[var(--vice)] bg-[var(--vice)] text-[#080A0F] shadow-[0_0_24px_rgba(255,79,163,0.6)]'
                      : visited
                      ? 'border-[var(--grid)] bg-[#0B101B]/90 text-[var(--grid)] group-hover:scale-105'
                      : 'border-white/25 bg-[#0B101B]/80 text-[var(--muted)] group-hover:border-white/60'
                  }`}
                >
                  {node.id}
                </span>
                <span className="mt-1.5 rounded-md bg-[#080A0F]/90 px-2 py-0.5 text-[11px] font-medium text-[var(--text)] whitespace-nowrap backdrop-blur-sm">
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* GTA V/VI Spatial Camera Transition Destination Panel */}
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
          className="rounded-2xl bg-[#10141E] p-6 sm:p-8 border border-white/[0.06]"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--sunset)]">
                SECTOR {currentNode.id} // {currentNode.district}
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
                {currentNode.label}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--grid)]">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Content
            </span>
          </div>

          {activeSector === '00' && (
            <div className="space-y-4">
              <p className="text-xl font-display font-bold text-[var(--text)]">{PROFILE.name}</p>
              <p className="text-sm text-[var(--muted)] max-w-2xl leading-relaxed">
                {PROFILE.summary}
              </p>
              <p className="text-xs font-medium text-[var(--sunset)]">
                {PROFILE.education.degree} • {PROFILE.education.institution} (
                {PROFILE.education.expectedGraduation})
              </p>
            </div>
          )}

          {activeSector === '01' && (
            <div className="grid gap-6 sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl bg-[#0A0D14] p-4 flex flex-col justify-between space-y-4"
                >
                  <ArchitectureVisual projectId={p.id} projectName={p.name} />
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono-tech text-[var(--grid)]">{p.code}</span>
                      <span className="text-[var(--muted)]">{p.timeframe}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)]">{p.name}</h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">{p.tagline}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => {
                        markProjectRead(p.id);
                        onSelectProject(p);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text)] hover:text-[var(--vice)]"
                    >
                      Case Study <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--text)]"
                    >
                      <Github className="h-3.5 w-3.5" /> Repo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSector === '02' && (
            <div className="grid gap-6 sm:grid-cols-2">
              {OPERATIONS.map((op) => (
                <div key={op.id} className="border-l-2 border-[var(--sunset)]/50 pl-4 space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">{op.role}</h3>
                  <p className="text-xs font-medium text-[var(--grid)]">
                    {op.organization} • {op.period}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{op.summary}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '03' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {REAL_ACHIEVEMENTS.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl bg-[#0A0D14] p-4 border-t-2 border-[var(--gold)]/60"
                >
                  <p className="text-xs font-semibold text-[var(--gold)]">
                    {a.rank} • {a.year}
                  </p>
                  <h3 className="font-display text-base font-bold text-[var(--text)] mt-1">
                    {a.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{a.detail}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '04' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {CODEX_ENTRIES.map((c) => (
                <div key={c.id} className="rounded-xl bg-[#0A0D14] p-4">
                  <p className="text-xs font-medium text-[var(--grid)]">
                    {c.kind} • {c.year}
                  </p>
                  <h3 className="font-display text-base font-bold text-[var(--text)] mt-1">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{c.summary}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '05' && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {LOADOUT.map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--vice)]">
                    {cat.label}
                  </h3>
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
            <div className="space-y-4">
              {JOURNEY.map((j) => (
                <div key={j.id} className="border-l border-white/15 pl-4">
                  <span className="font-mono-tech text-xs text-[var(--sunset)]">{j.date}</span>
                  <h3 className="font-display text-base font-bold text-[var(--text)]">{j.title}</h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">{j.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '07' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {NEXUS_INITIATIVES.map((n) => (
                <div key={n.id} className="rounded-xl bg-[#0A0D14] p-4">
                  <span className="text-xs font-medium text-[var(--vice)]">{n.role}</span>
                  <h3 className="font-display text-lg font-bold text-[var(--text)] mt-1">
                    {n.title}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">{n.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeSector === '08' && (
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="rounded-xl bg-[#0A0D14] px-4 py-3 text-xs font-medium text-[var(--text)] hover:text-[var(--vice)]"
              >
                {PROFILE.links.email}
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0D14] px-4 py-3 text-xs font-medium text-[var(--text)] hover:text-[var(--grid)]"
              >
                GitHub <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0D14] px-4 py-3 text-xs font-medium text-[var(--text)] hover:text-[var(--grid)]"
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

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FileText,
  Award,
  BookOpen,
  Users,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS, type ProjectCaseStudy } from '../../data/projects';
import { OPERATIONS } from '../../data/operations';
import { REAL_ACHIEVEMENTS } from '../../data/achievements';
import { CODEX_ENTRIES } from '../../data/codex';
import { LOADOUT } from '../../data/loadout';
import { JOURNEY } from '../../data/journey';
import { NEXUS_INITIATIVES } from '../../data/nexus';
import { useDiscovery, type SectorId } from '../../context/DiscoveryContext';
import { OrbHotspot } from '../OrbHotspot';
import { ArchitectureVisual } from '../diagrams/ArchitectureVisual';
import { SectorAtmosphere } from './SectorAtmosphere';

interface ProfessionalSectionsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onNavigateSector: (id: SectorId) => void;
}

const LOADOUT_ICONS: Record<string, string> = {
  languages: '/assets/icons/chip.svg',
  backend: '/assets/icons/terminal.svg',
  infrastructure: '/assets/icons/grid.svg',
  'applied-ai': '/assets/icons/flask.svg',
  data: '/assets/icons/case.svg',
  tooling: '/assets/icons/compass.svg',
};

const SectionHeading: React.FC<{
  index: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}> = ({ index, title, subtitle, rightSlot }) => (
  <div className="mb-12 flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--sunset)]">
        {index}
      </span>
      <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--muted)] leading-relaxed">
        {subtitle}
      </p>
    </div>
    {rightSlot && <div className="shrink-0">{rightSlot}</div>}
  </div>
);

export const ProfessionalSections: React.FC<ProfessionalSectionsProps> = ({
  onSelectProject,
  onNavigateSector,
}) => {
  const { unlockEgg, setActiveOverlay, detectiveMode, setDetectiveMode, markProjectRead, theme } =
    useDiscovery();
  const [showAllProjects, setShowAllProjects] = useState(false);

  const displayedProjects = showAllProjects ? PROJECTS : PROJECTS.filter((p) => p.featured);

  const handleOpenProject = (p: ProjectCaseStudy) => {
    markProjectRead(p.id);
    onSelectProject(p);
  };

  const heroImage =
    theme === '2002'
      ? '/assets/images/vicecity-convertible.webp'
      : theme === 'lux'
      ? '/assets/images/lux-piano.webp'
      : theme === 'grid'
      ? '/assets/images/tron-grid-horizon.webp'
      : theme === 'upside-down'
      ? '/assets/images/lost-memories-forest.webp'
      : '/assets/images/miami-sunset-hero.webp';

  const contactBg =
    theme === '2002'
      ? '/assets/images/oceanview-hotel-night.webp'
      : theme === 'lux'
      ? '/assets/images/lux-piano.webp'
      : theme === 'grid'
      ? '/assets/images/tron-grid-horizon.webp'
      : theme === 'upside-down'
      ? '/assets/images/lost-memories-forest.webp'
      : '/assets/images/colony-hotel-neon.webp';

  return (
    <div>
      {/* 00 — CINEMATIC HERO */}
      <section
        id="sector-00"
        className="relative flex min-h-[84vh] items-end overflow-hidden border-b border-white/[0.08]"
      >
        {/* Full-Bleed Coastal Sunset Backdrop with Responsive Mobile WebP & Directional Gradient */}
        <picture>
          {theme === 'vice' && (
            <source media="(max-width: 640px)" srcSet="/assets/images/miami-sunset-hero-mobile.webp" />
          )}
          <img
            src={heroImage}
            alt="Miami coastal skyline at sunset"
            width={1440}
            height={810}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
        {/* Vibrant Vice City Pink/Orange/Cyan Atmosphere + Directional Readability Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--void)]/90 via-[var(--void)]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--void)] via-transparent to-[var(--vice)]/15"
        />

        {/* Subtle Sunset Clickable Collectible */}
        <button
          type="button"
          onClick={() => unlockEgg('EE-003')}
          title="Vice City Sunset"
          aria-label="Inspect Vice City sunset motif"
          className="absolute right-6 top-6 z-20 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-md text-xs text-[var(--sunset)]/90 hover:bg-black/70 transition-colors"
        >
          <img src="/assets/icons/sunset.svg" alt="" className="h-4 w-4" />
          <span className="hidden sm:inline">After Dark</span>
        </button>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-8 sm:pb-20">
          <div className="max-w-3xl border-l-2 border-[var(--gold)]/60 pl-6 sm:pl-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--sunset)]">
                Waikar Industries • {PROFILE.alias}
              </span>
              <OrbHotspot orbNumber={1} />
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.03]">
              {PROFILE.name}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[var(--text)]/90">
              {PROFILE.tagline}
            </p>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--muted)]">
              {PROFILE.summary}
            </p>

            {/* Primary & Secondary CTAs (non-monospace) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#sector-01"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSector('01');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[#080A0F] hover:bg-white transition-colors"
              >
                Explore Projects <ChevronRight className="h-4 w-4" />
              </a>

              {PROFILE.links.resumeUrl ? (
                <>
                  <a
                    href={PROFILE.links.resumeUrl}
                    download="Prathmesh_Waikar_Public_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:border-[var(--gold)]/60 transition-colors"
                    title={PROFILE.links.resumeNote}
                  >
                    <FileText className="h-4 w-4 text-[var(--gold)]" />
                    Résumé — 1 page
                  </a>
                  {PROFILE.links.technicalResumeUrl && (
                    <a
                      href={PROFILE.links.technicalResumeUrl}
                      download="Prathmesh_Waikar_Technical_Resume.pdf"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--grid)]/60 transition-colors"
                    >
                      Technical Résumé — 2 pages
                    </a>
                  )}
                </>
              ) : (
                <a
                  href={`mailto:${PROFILE.links.email}?subject=Resume%20Request%20%E2%80%94%20Prathmesh%20Waikar`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:border-[var(--gold)]/60 transition-colors"
                  title={PROFILE.links.resumeNote}
                >
                  <FileText className="h-4 w-4 text-[var(--gold)]" />
                  Request Résumé
                </a>
              )}

              <a
                href="#sector-08"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSector('08');
                }}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--muted)] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </div>

            {/* Secondary Credibility Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs text-[var(--muted)]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5" /> github.com/Pswaikar1742
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <button
                type="button"
                onClick={() => {
                  unlockEgg('EE-013');
                  setActiveOverlay('briefing');
                }}
                className="inline-flex items-center gap-1 hover:text-[var(--sunset)] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" /> Optional Briefing
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* 01 — ENGINEERING PROJECTS (Alternating Editorial Spreads) */}
        <section id="sector-01" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="01" />
          <div className="relative z-10">
          <SectionHeading
            index="01 // SELECTED ENGINEERING"
            title="Engineering Projects"
            subtitle="Completed builds and national hackathon prototypes. Each entry documents real architecture, actual results, and known engineering limitations."
            rightSlot={
              <div className="flex items-center gap-2.5">
                <OrbHotspot orbNumber={2} />
                <button
                  type="button"
                  onClick={() => {
                    const next = !detectiveMode;
                    setDetectiveMode(next);
                    if (next) unlockEgg('EE-065');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    detectiveMode
                      ? 'bg-[var(--grid)]/15 text-[var(--grid)]'
                      : 'bg-white/[0.04] text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {detectiveMode ? 'Telemetry: Active' : 'Inspect Telemetry'}
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-042')}
                  className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--vice)] transition-colors"
                  title="Viewpoint Sync"
                >
                  Viewpoint
                </button>
              </div>
            }
          />

          <div className="space-y-16 sm:space-y-20">
            {displayedProjects.map((project, index) => {
              const visualFirst = index % 2 === 0;
              return (
                <article
                  key={project.id}
                  className="grid gap-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className={`lg:col-span-6 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ArchitectureVisual projectId={project.id} projectName={project.name} />
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      visualFirst ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-tech text-xs text-[var(--grid)]">
                        {project.code}
                      </span>
                      <span className="text-xs font-medium text-[var(--vice)]">
                        {project.classification}
                      </span>
                      <span className="text-xs text-[var(--muted)]">{project.timeframe}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
                      {project.name}
                    </h3>
                    <p className="text-base font-medium text-[var(--text)]/85">
                      {project.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">{project.problem}</p>

                    {detectiveMode && (
                      <div className="rounded-lg bg-[var(--grid)]/10 px-3.5 py-2.5 font-mono-tech text-xs text-[var(--grid)]">
                        ARCH // {project.architecture[0]}
                      </div>
                    )}

                    <p className="font-mono-tech text-xs text-[var(--muted)]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] hover:text-[var(--vice)] transition-colors"
                      >
                        Read Case Study <ChevronRight className="h-4 w-4" />
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                      >
                        <Github className="h-4 w-4" /> Repository
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-[var(--gold)] hover:underline"
                        >
                          Live Demo <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((s) => !s)}
              className="rounded-lg border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-[var(--text)] hover:bg-white/[0.08] transition-colors"
            >
              {showAllProjects
                ? 'Show Flagship Spreads Only (6)'
                : `View All Verified Projects (${PROJECTS.length})`}
            </button>
          </div>
          </div>
        </section>

        {/* 02 — OPERATIONS */}
        <section id="sector-02" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="02" />
          <div className="relative z-10">
          <SectionHeading
            index="02 // OPERATIONS & LEADERSHIP"
            title="Operations"
            subtitle="Completed engineering internship, community leadership, and competitive sprint delivery."
            rightSlot={
              <div className="flex items-center gap-2.5">
                <OrbHotspot orbNumber={3} />
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-044')}
                  title="Outpost Liberated"
                  aria-label="Inspect Outpost Flag"
                  className="rounded-lg bg-white/[0.04] p-2 text-[var(--muted)] hover:text-[var(--sunset)] transition-colors"
                >
                  <img src="/assets/icons/flag.svg" alt="" className="h-4 w-4" />
                </button>
              </div>
            }
          />

          <div className="relative mb-10 h-44 sm:h-56 overflow-hidden rounded-2xl">
            <img
              src="/assets/images/miami-aerial-night.webp"
              alt="Aerial night skyline representing distributed operations"
              loading="lazy"
              className="h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/90 via-[#080A0F]/45 to-transparent" />
            <div className="absolute bottom-5 left-6 max-w-md">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--sunset)]">
                Field Execution
              </span>
              <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                Community building at JNEC and 24–48 hour national hackathon engineering sprints.
              </p>
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {OPERATIONS.map((op) => (
              <div key={op.id} className="border-l-2 border-[var(--sunset)]/50 pl-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--sunset)]">
                    {op.type}
                  </span>
                  <span className="text-xs text-[var(--muted)]">{op.period}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text)]">{op.role}</h3>
                <p className="text-sm font-medium text-[var(--grid)]">{op.organization}</p>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{op.summary}</p>
                <ul className="space-y-1.5 text-sm text-[var(--text)]/90 list-disc pl-4 pt-1">
                  {op.deliverables.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* 03 — HALL OF FAME (Real Professional Achievements ONLY) */}
        <section id="sector-03" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="03" />
          <div className="relative z-10">
          <SectionHeading
            index="03 // VERIFIED PODIUMS"
            title="Hall of Fame"
            subtitle="National hackathon podiums, finalist selections, and community leadership milestones."
            rightSlot={
              <span className="font-mono-tech text-xs text-[var(--gold)]">
                Real-World Record
              </span>
            }
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-[#151A25] to-[#0E1118] border-t-2 border-[var(--gold)]/60"
              >
                {ach.imageUrl && (
                  <div className="h-36 w-full overflow-hidden bg-[#0A0D14]">
                    <img
                      src={ach.imageUrl}
                      alt={ach.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top opacity-85 hover:opacity-100 transition-opacity"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
                        <Award className="h-4 w-4" />
                        {ach.rank}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--muted)]">{ach.year}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[var(--text)]">{ach.title}</h3>
                    <p className="mt-1 text-xs font-medium text-[var(--vice)]">{ach.event}</p>
                    <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">{ach.detail}</p>
                  </div>
                  {ach.repoUrl && (
                    <div className="mt-5 pt-3 border-t border-white/[0.06]">
                      <a
                        href={ach.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)] hover:text-[var(--gold)] transition-colors"
                      >
                        Inspect Submission <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* 04 — THE CODEX */}
        <section id="sector-04" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="04" />
          <div className="relative z-10">
          <SectionHeading
            index="04 // TECHNICAL WRITING & STUDIES"
            title="The Codex"
            subtitle="Completed technical studies, interactive presentations, and quantum computing experiments."
            rightSlot={
              <div className="flex items-center gap-3">
                <OrbHotspot orbNumber={4} />
                <button
                  type="button"
                  onClick={() => {
                    unlockEgg('EE-035');
                    setActiveOverlay('typewriter');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--gold)] transition-colors"
                  title="Safe Room Typewriter"
                >
                  <img src="/assets/icons/typewriter.svg" alt="" className="h-4 w-4" />
                  Typewriter
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-070')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--grid)] transition-colors"
                  title="Archive Holocron"
                >
                  <img src="/assets/icons/holocron.svg" alt="" className="h-4 w-4" />
                  Holocron
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-050')}
                  aria-label="Inspect Companion Cube"
                  className="rounded-lg bg-white/[0.04] p-2 text-[var(--muted)] hover:text-[var(--vice)] transition-colors"
                  title="Companion Cube"
                >
                  <img src="/assets/icons/cube.svg" alt="" className="h-4 w-4" />
                </button>
              </div>
            }
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => {
                unlockEgg('EE-035');
                setActiveOverlay('typewriter');
              }}
              className="group relative overflow-hidden rounded-2xl lg:col-span-4 min-h-[240px] text-left"
              aria-label="Inspect Safe Room Typewriter archive"
            >
              <img
                src="/assets/images/vintage-typewriter.webp"
                alt="Vintage mechanical typewriter in the Codex archive"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/45 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--gold)]">
                  Safe Room // Archive
                </span>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Field Notes & Studies
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Click to open checkpoint log
                </p>
              </div>
            </button>

            <div className="grid gap-6 md:grid-cols-2 lg:col-span-8">
            {CODEX_ENTRIES.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col justify-between rounded-2xl bg-[#10141E] p-6 hover:bg-[#141926] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--grid)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {entry.kind}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--muted)]">{entry.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text)]">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
                    {entry.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/[0.06]">
                  <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                    {entry.topics.join(' · ')}
                  </span>
                  <a
                    href={entry.downloadUrl ?? entry.repoUrl}
                    target={entry.downloadUrl ? undefined : '_blank'}
                    rel={entry.downloadUrl ? undefined : 'noreferrer'}
                    download={entry.downloadUrl ? 'DACCS_Codex_Book.pdf' : undefined}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)] hover:text-[var(--grid)] shrink-0 ml-3"
                  >
                    {entry.downloadUrl ? 'Download PDF' : 'Read'} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          </div>
          </div>
        </section>

        {/* 05 — TECHNICAL LOADOUT */}
        <section id="sector-05" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="05" />
          <div className="relative z-10">
          <SectionHeading
            index="05 // DEMONSTRATED CAPABILITIES"
            title="Technical Loadout"
            subtitle="Engineering capabilities mapped directly to shipped repositories and hackathon builds."
            rightSlot={<OrbHotspot orbNumber={5} />}
          />

          <div className="relative mb-10 h-36 sm:h-44 overflow-hidden rounded-2xl">
            <img
              src="/assets/images/datacenter-racks.webp"
              alt="Server infrastructure racks"
              loading="lazy"
              className="h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/90 via-[#080A0F]/45 to-transparent" />
            <div className="absolute bottom-4 left-6">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--grid)]">
                Infrastructure & Applied AI
              </span>
              <p className="mt-0.5 font-display text-lg font-semibold text-white">
                Kubernetes, OpenTelemetry, FastAPI, Go Fiber, LangGraph & Deterministic Pipelines.
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {LOADOUT.map((cat) => (
              <div key={cat.id} className="space-y-4">
                <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-2.5">
                  <img
                    src={LOADOUT_ICONS[cat.id] ?? '/assets/icons/chip.svg'}
                    alt=""
                    className="h-4 w-4 opacity-85"
                  />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[var(--text)]">
                    {cat.label}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item) => (
                    <li key={item.name}>
                      <p className="text-sm font-medium text-[var(--text)]">{item.name}</p>
                      <p className="text-xs text-[var(--muted)]">
                        {item.demonstratedIn.join(', ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* 06 — THE JOURNEY (Includes Academic Context & Timeline) */}
        <section id="sector-06" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="06" />
          <div className="relative z-10">
          <SectionHeading
            index="06 // PROGRESSION & ACADEMICS"
            title="The Journey"
            subtitle={`${PROFILE.education.degree} (${PROFILE.education.minor}) at ${PROFILE.education.institution}, ${PROFILE.education.university} — Expected ${PROFILE.education.expectedGraduation} (CGPA: 8.80/10).`}
            rightSlot={
              <div className="flex items-center gap-2.5">
                <OrbHotspot orbNumber={6} />
                <button
                  type="button"
                  onClick={() => {
                    unlockEgg('EE-024');
                    setActiveOverlay('raven');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)]"
                  title="Three-Eyed Raven"
                >
                  <img src="/assets/icons/raven.svg" alt="" className="h-4 w-4" />
                  Raven
                </button>
                <button
                  type="button"
                  onClick={() => {
                    unlockEgg('EE-031');
                    setActiveOverlay('lost-memories');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--muted)] hover:text-[var(--sunset)]"
                  title="Firefly Light"
                >
                  <img src="/assets/icons/firefly.svg" alt="" className="h-4 w-4" />
                  Firefly
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-045')}
                  aria-label="Light Bonfire Checkpoint"
                  className="rounded-lg bg-white/[0.04] p-2 text-[var(--muted)] hover:text-[var(--sunset)]"
                  title="Bonfire Checkpoint"
                >
                  <img src="/assets/icons/bonfire.svg" alt="" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-063')}
                  aria-label="Inspect Vintage Journal"
                  className="rounded-lg bg-white/[0.04] p-2 text-[var(--muted)] hover:text-[var(--gold)]"
                  title="Vintage Journal"
                >
                  <img src="/assets/icons/journal.svg" alt="" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-015')}
                  aria-label="Inspect Field Intel"
                  className="rounded-lg bg-white/[0.04] p-2 text-[var(--muted)] hover:text-[var(--grid)]"
                  title="Field Intel"
                >
                  <img src="/assets/icons/dossier.svg" alt="" className="h-4 w-4" />
                </button>
              </div>
            }
          />

          <div className="relative mb-10 h-40 sm:h-48 overflow-hidden rounded-2xl">
            <img
              src="/assets/images/vice-2002-palms.webp"
              alt="Coastal sunset palms along the causeway"
              loading="lazy"
              className="h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/90 via-[#080A0F]/40 to-transparent" />
            <div className="absolute bottom-5 left-6">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--sunset)]">
                2024 – 2026 // Verified Timeline
              </span>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                From early graphics & C++ studies to national hackathon podiums.
              </p>
            </div>
          </div>

          <div className="relative space-y-8 border-l border-white/15 pl-7 ml-2">
            {JOURNEY.map((m) => (
              <div key={m.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--sunset)] ring-4 ring-[#080A0F]"
                />
                <div className="flex flex-wrap items-center gap-3 text-xs mb-1">
                  <span className="font-mono-tech text-[var(--sunset)]">{m.date}</span>
                  <span className="text-[var(--muted)]">• {m.category}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">{m.title}</h3>
                <p className="mt-1 max-w-3xl text-sm text-[var(--muted)] leading-relaxed">
                  {m.description}
                </p>
                {m.lesson && (
                  <p className="mt-1.5 text-xs italic text-[var(--gold)]">Lesson: {m.lesson}</p>
                )}
                {m.repoUrl && (
                  <a
                    href={m.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--grid)] hover:underline"
                  >
                    Source Repository <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* 07 — THE NEXUS */}
        <section id="sector-07" className="relative overflow-hidden py-20 sm:py-24 border-b border-white/[0.08]">
          <SectorAtmosphere sectorId="07" />
          <div className="relative z-10">
          <SectionHeading
            index="07 // COMMUNITY & SQUADS"
            title="The Nexus"
            subtitle="Student technical community leadership, workshops, and collaborative hackathon squads."
            rightSlot={<OrbHotspot orbNumber={7} />}
          />

          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            <div className="relative h-56 overflow-hidden rounded-2xl bg-[#0B0E15]">
              <img
                src="/assets/images/bamc-seminar-1.webp"
                alt="Prathmesh Waikar teaching Quantum gates at Blackbox AI Mavericks Club"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--vice)]">
                BAMC Session // Quantum Computing
              </span>
            </div>
            <div className="relative h-56 overflow-hidden rounded-2xl bg-[#0B0E15]">
              <img
                src="/assets/images/bamc-seminar-2.webp"
                alt="Prathmesh Waikar presenting at JNEC auditorium workshop"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--grid)]">
                Hands-On Workshop // JNEC
              </span>
            </div>
            <div className="relative h-56 overflow-hidden rounded-2xl bg-[#0B0E15]">
              <img
                src="/assets/images/bamc-seminar-3.webp"
                alt="Full student audience during BAMC technical seminar"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--sunset)]">
                32+ Builders • 50+ Students Trained
              </span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {NEXUS_INITIATIVES.map((init) => (
              <div key={init.id} className="rounded-2xl bg-[#10141E] p-7 space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--vice)]">
                    <Users className="h-4 w-4" />
                    {init.role}
                  </span>
                  <span className="font-mono-tech text-[var(--muted)]">{init.timeframe}</span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                    {init.title}
                  </h3>
                  <p className="text-xs text-[var(--grid)] mt-1">{init.organization}</p>
                </div>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{init.description}</p>
                <ul className="space-y-1.5 text-sm text-[var(--text)]/90 list-disc pl-4">
                  {init.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {init.repoUrl && (
                    <a
                      href={init.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--grid)] hover:underline"
                    >
                      Paradox Event Repo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {init.links?.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text)] hover:text-[var(--vice)] transition-colors"
                    >
                      {lk.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>
      </div>

      {/* 08 — CONTACT (Atmospheric Closing Chapter) */}
      <section id="sector-08" className="relative overflow-hidden py-24 sm:py-28">
        <img
          src={contactBg}
          alt="Atmospheric Vice City closing backdrop"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-opacity duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--void)] via-[var(--void)]/85 to-[var(--void)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeading
            index="08 // DIRECT CHANNELS"
            title="Contact"
            subtitle="Open to backend, platform engineering, SRE, and applied AI roles."
            rightSlot={
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => unlockEgg('EE-022')}
                  aria-label="Tune Vice FM"
                  className="rounded-full border border-white/15 bg-black/50 p-2 text-[var(--vice)] backdrop-blur-md hover:border-[var(--vice)] transition-colors"
                  title="Vice FM Radio"
                >
                  <img src="/assets/icons/cassette.svg" alt="" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    unlockEgg('EE-019');
                    setActiveOverlay('lux');
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 bg-black/50 px-4 py-1.5 text-xs font-medium tracking-widest text-[var(--gold)] backdrop-blur-md hover:border-[var(--vice)] hover:text-[var(--vice)] transition-colors"
                  title="LUX Penthouse Lounge"
                >
                  <img src="/assets/icons/lux.svg" alt="" className="h-3.5 w-3.5" />
                  LUX
                </button>
              </div>
            }
          />

          <div className="grid gap-6 md:grid-cols-3">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="rounded-2xl bg-[#10141E]/90 p-6 backdrop-blur-md hover:bg-[#171D2B] transition-colors"
            >
              <Mail className="h-5 w-5 text-[var(--vice)] mb-3" />
              <p className="text-xs uppercase tracking-wider text-[var(--muted)]">Direct Email</p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--text)] break-all">
                {PROFILE.links.email}
              </p>
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#10141E]/90 p-6 backdrop-blur-md hover:bg-[#171D2B] transition-colors"
            >
              <Github className="h-5 w-5 text-[var(--grid)] mb-3" />
              <p className="text-xs uppercase tracking-wider text-[var(--muted)]">GitHub</p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--text)]">
                github.com/Pswaikar1742
              </p>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#10141E]/90 p-6 backdrop-blur-md hover:bg-[#171D2B] transition-colors"
            >
              <Linkedin className="h-5 w-5 text-[var(--grid)] mb-3" />
              <p className="text-xs uppercase tracking-wider text-[var(--muted)]">LinkedIn</p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--text)]">
                in/prathmesh-waikar
              </p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

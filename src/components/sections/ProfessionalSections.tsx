import React, { useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FileText,
  Award,
  Code2,
  Terminal,
  BookOpen,
  Users,
  Cpu,
  Clock,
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

interface ProfessionalSectionsProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onNavigateSector: (id: SectorId) => void;
}

const SectionHeader: React.FC<{
  code: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
}> = ({ code, title, subtitle, rightSlot }) => (
  <div className="mb-10 flex flex-col gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--grid)]">
        {code} // SECTOR
      </span>
      <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
        {title}
      </h2>
      <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted)]">{subtitle}</p>
    </div>
    {rightSlot && <div className="shrink-0">{rightSlot}</div>}
  </div>
);

export const ProfessionalSections: React.FC<ProfessionalSectionsProps> = ({
  onSelectProject,
  onNavigateSector,
}) => {
  const { unlockEgg, setActiveOverlay, detectiveMode, setDetectiveMode, markProjectRead } =
    useDiscovery();
  const [showAllProjects, setShowAllProjects] = useState(false);

  const displayedProjects = showAllProjects ? PROJECTS : PROJECTS.filter((p) => p.featured);

  const handleOpenProject = (p: ProjectCaseStudy) => {
    markProjectRead(p.id);
    onSelectProject(p);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* 00 — WELCOME */}
      <section
        id="sector-00"
        className="relative py-16 sm:py-24 border-b border-[var(--border)] overflow-hidden"
      >
        {/* Subtle Vice City Sunset Accent Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,79,163,0.14),rgba(255,153,85,0.06)_50%,transparent_70%)] blur-2xl"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--grid)]/30 bg-[var(--surface)] px-3 py-1 font-mono-tech text-xs text-[var(--grid)]">
                00 // WELCOME • {PROFILE.brand.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => unlockEgg('EE-003')}
                title="Vice City Sunset"
                aria-label="Inspect Vice City sunset motif"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--sunset)]/30 bg-[var(--sunset)]/10 px-2.5 py-1 font-mono-tech text-[11px] text-[var(--sunset)] hover:border-[var(--sunset)] transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--sunset)]" />
                After Dark
              </button>
              <OrbHotspot orbNumber={1} />
            </div>

            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)] leading-[1.08]">
                {PROFILE.name}
              </h1>
              <p className="mt-2 font-mono-tech text-sm sm:text-base text-[var(--vice)]">
                Alias: {PROFILE.alias} • {PROFILE.tagline}
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--muted)]">
              {PROFILE.summary}
            </p>

            {/* Primary Recruiter Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#sector-01"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSector('01');
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--vice)] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#080A0F] hover:opacity-90 transition-opacity"
              >
                Projects <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#sector-02"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSector('02');
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)] transition-colors"
              >
                Experience
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)] transition-colors"
              >
                <Github className="h-4 w-4 text-[var(--grid)]" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)] transition-colors"
              >
                <Linkedin className="h-4 w-4 text-[var(--grid)]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.links.email}?subject=Resume%20Request%20%E2%80%94%20Prathmesh%20Waikar`}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--gold)]/40 bg-[var(--surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--gold)] hover:border-[var(--gold)] transition-colors"
                title={PROFILE.links.resumeNote}
              >
                <FileText className="h-4 w-4" />
                Request Résumé
              </a>
              <a
                href="#sector-08"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSector('08');
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--vice)] transition-colors"
              >
                <Mail className="h-4 w-4 text-[var(--vice)]" />
                Contact
              </a>
            </div>
          </div>

          {/* Right Identity Card */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--grid)]">
                  Architect Dossier
                </span>
                <button
                  type="button"
                  onClick={() => setActiveOverlay('briefing')}
                  className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--muted)] hover:text-[var(--sunset)]"
                  title="Optional tactical briefing"
                >
                  <Sparkles className="h-3 w-3" /> Briefing
                </button>
              </div>
              <dl className="space-y-3 text-xs">
                <div>
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                    Education
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--text)]">
                    {PROFILE.education.degree} ({PROFILE.education.minor})
                  </dd>
                  <dd className="text-[var(--muted)]">
                    {PROFILE.education.institution}, {PROFILE.education.university}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[var(--border)]/60 pt-2.5">
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                    Graduation
                  </dt>
                  <dd className="font-mono-tech text-[var(--text)]">
                    {PROFILE.education.expectedGraduation}
                  </dd>
                </div>
                <div className="border-t border-[var(--border)]/60 pt-2.5">
                  <dt className="font-mono-tech text-[10px] uppercase text-[var(--muted)] mb-1.5">
                    Target Roles
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {PROFILE.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded border border-[var(--border)] bg-[var(--void)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text)]/90"
                      >
                        {interest}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 01 — ENGINEERING PROJECTS */}
      <section id="sector-01" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="01"
          title="Engineering Projects"
          subtitle="Verified completed builds and hackathon prototypes. Click any case study for architecture, limitations, and lessons learned."
          rightSlot={
            <div className="flex items-center gap-2">
              <OrbHotspot orbNumber={2} />
              <button
                type="button"
                onClick={() => {
                  const next = !detectiveMode;
                  setDetectiveMode(next);
                  if (next) unlockEgg('EE-065');
                }}
                className={`rounded border px-2.5 py-1 font-mono-tech text-xs transition-colors ${
                  detectiveMode
                    ? 'border-[var(--grid)] bg-[var(--grid)]/15 text-[var(--grid)]'
                    : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {detectiveMode ? 'Telemetry: ON' : 'Inspect Telemetry'}
              </button>
              <button
                type="button"
                onClick={() => unlockEgg('EE-042')}
                className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--vice)]"
                title="Viewpoint Sync"
              >
                Viewpoint
              </button>
            </div>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-xl border bg-[var(--surface)] p-6 transition-colors ${
                detectiveMode
                  ? 'border-[var(--grid)]/60 shadow-[0_0_20px_rgba(0,229,255,0.08)]'
                  : 'border-[var(--border)] hover:border-[var(--grid)]/50'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-xs text-[var(--grid)]">{project.code}</span>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-[var(--vice)]/40 bg-[var(--vice)]/10 px-2 py-0.5 font-mono-tech text-[10px] text-[var(--vice)]">
                      {project.classification}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                      {project.timeframe}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text)] group-hover:text-[var(--grid)] transition-colors">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{project.tagline}</p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text)]/90">
                  {project.problem}
                </p>

                {detectiveMode && (
                  <div className="mt-3 rounded border border-[var(--grid)]/30 bg-[var(--void)]/70 p-2.5 font-mono-tech text-[11px] text-[var(--grid)]">
                    ARCH: {project.architecture[0]}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border)] bg-[var(--void)] px-2 py-0.5 font-mono-tech text-[11px] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]/70 pt-4">
                <button
                  type="button"
                  onClick={() => handleOpenProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--grid)] hover:underline"
                >
                  Read Case Study <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--text)]"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--text)]"
                  >
                    <Github className="h-3.5 w-3.5" /> Repo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllProjects((s) => !s)}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--grid)] transition-colors"
          >
            {showAllProjects
              ? 'Show Flagship Builds Only (6)'
              : `Show All Verified Projects (${PROJECTS.length})`}
          </button>
        </div>
      </section>

      {/* 02 — OPERATIONS */}
      <section id="sector-02" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="02"
          title="Operations"
          subtitle="Completed internship engagements and technical leadership roles."
          rightSlot={<OrbHotspot orbNumber={3} />}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {OPERATIONS.map((op) => (
            <div
              key={op.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs uppercase text-[var(--sunset)]">
                  {op.type}
                </span>
                <span
                  className={`rounded px-2 py-0.5 font-mono-tech text-[10px] ${
                    op.verificationStatus === 'verified'
                      ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                      : 'border border-amber-500/40 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  {op.verificationStatus === 'verified' ? 'Verified' : 'Record Pending'}
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text)]">{op.role}</h3>
                <p className="font-mono-tech text-xs text-[var(--grid)] mt-0.5">
                  {op.organization} • {op.period}
                </p>
              </div>
              <p className="text-sm text-[var(--text)]/90 leading-relaxed">{op.summary}</p>
              <ul className="space-y-1.5 text-sm text-[var(--muted)] list-disc pl-4">
                {op.deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
              {op.note && (
                <p className="border-t border-[var(--border)] pt-3 font-mono-tech text-[11px] text-[var(--muted)]">
                  {op.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 03 — HALL OF FAME (Real Professional Achievements ONLY) */}
      <section id="sector-03" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="03"
          title="Hall of Fame"
          subtitle="Verified national hackathon podiums, finalist selections, and community leadership milestones."
          rightSlot={
            <span className="font-mono-tech text-xs text-[var(--gold)]">
              Verified Real-World Record
            </span>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REAL_ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--gold)]/30 bg-[var(--surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--gold)]">
                    <Award className="h-4 w-4" />
                    {ach.rank}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--muted)]">{ach.year}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">{ach.title}</h3>
                <p className="mt-0.5 font-mono-tech text-xs text-[var(--vice)]">{ach.event}</p>
                <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">{ach.detail}</p>
              </div>
              {ach.repoUrl && (
                <div className="mt-4 pt-3 border-t border-[var(--border)]/60">
                  <a
                    href={ach.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--grid)] hover:underline"
                  >
                    Inspect Submission <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 04 — THE CODEX */}
      <section id="sector-04" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="04"
          title="The Codex"
          subtitle="Completed technical studies, interactive presentations, and quantum computing experiments."
          rightSlot={
            <div className="flex items-center gap-2">
              <OrbHotspot orbNumber={4} />
              <button
                type="button"
                onClick={() => {
                  unlockEgg('EE-035');
                  setActiveOverlay('typewriter');
                }}
                className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--gold)]"
                title="Safe Room Typewriter"
              >
                Typewriter
              </button>
              <button
                type="button"
                onClick={() => unlockEgg('EE-070')}
                className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--grid)]"
                title="Archive Holocron"
              >
                Holocron
              </button>
            </div>
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {CODEX_ENTRIES.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--grid)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {entry.kind}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--muted)]">{entry.year}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">{entry.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">{entry.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {entry.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[var(--border)] bg-[var(--void)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border)]/60">
                <a
                  href={entry.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--grid)] hover:underline"
                >
                  View Repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — TECHNICAL LOADOUT */}
      <section id="sector-05" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="05"
          title="Technical Loadout"
          subtitle="Capabilities organized strictly by demonstrated project usage—no arbitrary proficiency percentages."
          rightSlot={<OrbHotspot orbNumber={5} />}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LOADOUT.map((cat) => (
            <div
              key={cat.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--vice)] mb-4">
                <Cpu className="h-3.5 w-3.5" />
                {cat.label}
              </h3>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li key={item.name} className="border-b border-[var(--border)]/50 pb-2.5 last:border-none last:pb-0">
                    <p className="font-medium text-sm text-[var(--text)]">{item.name}</p>
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--muted)]">
                      Used in: {item.demonstratedIn.join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 06 — THE JOURNEY */}
      <section id="sector-06" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="06"
          title="The Journey"
          subtitle="Evidence-backed engineering and academic progression from early experiments to national hackathon builds."
          rightSlot={
            <div className="flex items-center gap-2">
              <OrbHotspot orbNumber={6} />
              <button
                type="button"
                onClick={() => unlockEgg('EE-024')}
                className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--text)]"
                title="Three-Eyed Raven"
              >
                Raven
              </button>
              <button
                type="button"
                onClick={() => unlockEgg('EE-031')}
                className="rounded border border-[var(--border)] px-2.5 py-1 font-mono-tech text-xs text-[var(--muted)] hover:text-[var(--sunset)]"
                title="Firefly Light"
              >
                Firefly
              </button>
            </div>
          }
        />

        <div className="relative space-y-6 border-l border-[var(--border)] pl-6 ml-2">
          {JOURNEY.map((m) => (
            <div key={m.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--grid)] bg-[var(--void)]"
              />
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--sunset)]">
                    <Clock className="h-3.5 w-3.5" />
                    {m.date}
                  </span>
                  <span className="rounded border border-[var(--border)] bg-[var(--void)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--muted)]">
                    {m.category}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">{m.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                  {m.description}
                </p>
                {m.lesson && (
                  <p className="mt-2 font-mono-tech text-xs text-[var(--gold)]">
                    Lesson: {m.lesson}
                  </p>
                )}
                {m.repoUrl && (
                  <a
                    href={m.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--grid)] hover:underline"
                  >
                    <Code2 className="h-3.5 w-3.5" /> Source Repository
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 — THE NEXUS */}
      <section id="sector-07" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <SectionHeader
          code="07"
          title="The Nexus"
          subtitle="Community leadership, workshops, campus events, and collaborative engineering squads."
          rightSlot={<OrbHotspot orbNumber={7} />}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {NEXUS_INITIATIVES.map((init) => (
            <div
              key={init.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--vice)]">
                  <Users className="h-3.5 w-3.5" />
                  {init.role}
                </span>
                <span className="font-mono-tech text-xs text-[var(--muted)]">{init.timeframe}</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text)]">{init.title}</h3>
                <p className="font-mono-tech text-xs text-[var(--grid)] mt-0.5">
                  {init.organization}
                </p>
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{init.description}</p>
              <ul className="space-y-1.5 text-sm text-[var(--text)]/90 list-disc pl-4">
                {init.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
              {init.repoUrl && (
                <a
                  href={init.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--grid)] hover:underline"
                >
                  Paradox Event Repo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 08 — CONTACT */}
      <section id="sector-08" className="py-16 sm:py-24">
        <SectionHeader
          code="08"
          title="Contact"
          subtitle="Direct channels for backend, platform engineering, SRE, and applied AI opportunities."
          rightSlot={
            <button
              type="button"
              onClick={() => {
                unlockEgg('EE-019');
                setActiveOverlay('lux');
              }}
              className="rounded border border-[var(--gold)]/40 bg-[var(--surface)] px-3 py-1 font-mono-tech text-xs tracking-widest text-[var(--gold)] hover:border-[var(--vice)] hover:text-[var(--vice)] transition-colors"
              title="LUX Penthouse Lounge"
            >
              LUX
            </button>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--vice)] transition-colors"
          >
            <Mail className="h-5 w-5 text-[var(--vice)] mb-3" />
            <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">Direct Email</p>
            <p className="mt-1 font-display text-base font-semibold text-[var(--text)] break-all">
              {PROFILE.links.email}
            </p>
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--grid)] transition-colors"
          >
            <Github className="h-5 w-5 text-[var(--grid)] mb-3" />
            <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">GitHub</p>
            <p className="mt-1 font-display text-base font-semibold text-[var(--text)]">
              github.com/Pswaikar1742
            </p>
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--grid)] transition-colors"
          >
            <Linkedin className="h-5 w-5 text-[var(--grid)] mb-3" />
            <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">LinkedIn</p>
            <p className="mt-1 font-display text-base font-semibold text-[var(--text)]">
              in/prathmesh-waikar
            </p>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-5">
          <p className="text-xs text-[var(--muted)]">
            Want to explore the Vice City Atlas or test secret commands (`163H`, `2002`, `LUX`, `GRID`)?
          </p>
          <button
            type="button"
            onClick={() => setActiveOverlay('terminal')}
            className="inline-flex items-center gap-2 rounded border border-[var(--grid)]/40 bg-[var(--void)] px-3.5 py-2 font-mono-tech text-xs text-[var(--grid)] hover:border-[var(--grid)]"
          >
            <Terminal className="h-3.5 w-3.5" />
            Open Terminal (~)
          </button>
        </div>
      </section>
    </div>
  );
};

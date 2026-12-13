import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Layers, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono-tech text-xs text-[var(--grid)]">{project.code}</span>
              <span className="rounded border border-[var(--vice)]/40 bg-[var(--vice)]/10 px-2 py-0.5 font-mono-tech text-[11px] text-[var(--vice)]">
                {project.classification}
              </span>
              <span className="font-mono-tech text-xs text-[var(--muted)]">{project.timeframe}</span>
            </div>
            <h2 id="project-drawer-title" className="font-display text-2xl sm:text-3xl font-bold text-[var(--text)]">
              {project.name}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-2 text-[var(--muted)] hover:text-[var(--text)]"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/60 p-4">
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--sunset)] mb-2">
                Problem
              </h3>
              <p className="text-[var(--text)]/90">{project.problem}</p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/60 p-4">
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--grid)] mb-2">
                Context & My Contribution
              </h3>
              <p className="text-[var(--text)]/90 mb-2">{project.context}</p>
              <p className="text-[var(--muted)]">{project.contribution}</p>
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--grid)] mb-3">
              <Layers className="h-3.5 w-3.5" /> Implemented Architecture
            </h3>
            <ul className="space-y-2">
              {project.architecture.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-md border border-[var(--border)]/60 bg-[var(--void)]/40 px-3.5 py-2.5 text-[var(--text)]/90"
                >
                  <span className="font-mono-tech text-xs text-[var(--grid)] mt-0.5">0{idx + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--muted)] mb-2.5">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border)] bg-[var(--void)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/50 p-4">
              <h3 className="flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-emerald-400 mb-2">
                <CheckCircle2 className="h-3.5 w-3.5" /> Actual Results
              </h3>
              <ul className="space-y-1.5 text-[var(--text)]/90 list-disc pl-4">
                {project.results.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/50 p-4">
              <h3 className="flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-amber-400 mb-2">
                <AlertTriangle className="h-3.5 w-3.5" /> Known Limitations
              </h3>
              <ul className="space-y-1.5 text-[var(--muted)] list-disc pl-4">
                {project.limitations.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--void)]/50 p-4">
            <h3 className="flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--gold)] mb-2">
              <Lightbulb className="h-3.5 w-3.5" /> Lessons Learned
            </h3>
            <ul className="space-y-1 text-[var(--text)]/90 list-disc pl-4">
              {project.lessons.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </div>

          {project.culturalSignal && (
            <div className="rounded-lg border border-[var(--vice)]/30 bg-[var(--vice)]/5 p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--vice)]">
                Cultural Signal // {project.culturalSignal.title}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">{project.culturalSignal.note}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border)]">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--grid)] px-4 py-2 font-mono-tech text-xs font-semibold text-[#080A0F] hover:opacity-90 transition-opacity"
            >
              <Github className="h-4 w-4" />
              View GitHub Repository
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 font-mono-tech text-xs text-[var(--text)] hover:border-[var(--vice)] transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                Live Deployment
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

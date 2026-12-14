import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { DiscoveryProvider, useDiscovery, type SectorId } from './context/DiscoveryContext';
import { Navbar } from './components/Navbar';
import { ProfessionalSections } from './components/sections/ProfessionalSections';
import { DiscoveryToastStack } from './components/DiscoveryToast';
import { PROJECTS, type ProjectCaseStudy } from './data/projects';

const ExploreAtlas = lazy(() =>
  import('./components/explore/ExploreAtlas').then((m) => ({ default: m.ExploreAtlas }))
);
const ProjectDrawer = lazy(() =>
  import('./components/ProjectDrawer').then((m) => ({ default: m.ProjectDrawer }))
);
const CommandTerminal = lazy(() =>
  import('./components/CommandTerminal').then((m) => ({ default: m.CommandTerminal }))
);
const TrophyDrawer = lazy(() =>
  import('./components/TrophyDrawer').then((m) => ({ default: m.TrophyDrawer }))
);
const SecretOverlays = lazy(() =>
  import('./components/SecretOverlays').then((m) => ({ default: m.SecretOverlays }))
);
const CreditsModal = lazy(() =>
  import('./components/CreditsModal').then((m) => ({ default: m.CreditsModal }))
);
const PlatinumProtocolModal = lazy(() =>
  import('./components/PlatinumProtocolModal').then((m) => ({ default: m.PlatinumProtocolModal }))
);

const VALID_SECTORS: SectorId[] = ['00', '01', '02', '03', '04', '05', '06', '07', '08'];

const PortfolioShell: React.FC = () => {
  const { mode, markSectorVisited, reducedMotion, toggleReducedMotion, soundEnabled, toggleSound, winterMode, theme } =
    useDiscovery();
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(() => {
    if (typeof window === 'undefined') return null;
    const slug = new URLSearchParams(window.location.search).get('project');
    return slug ? (PROJECTS.find((p) => p.id === slug) ?? null) : null;
  });
  const [creditsOpen, setCreditsOpen] = useState(false);

  const handleSelectProject = useCallback((project: ProjectCaseStudy | null) => {
    setSelectedProject(project);
    const url = new URL(window.location.href);
    if (project) {
      url.searchParams.set('project', project.id);
      document.title = `${project.name} — Prathmesh Suresh Waikar | Waikar Industries`;
    } else {
      url.searchParams.delete('project');
      document.title = 'Prathmesh Suresh Waikar — The Architect | Waikar Industries';
    }
    window.history.pushState(null, '', url.toString());
  }, []);

  // Idle-prefetch ExploreAtlas chunk after initial paint so mode switching is instant
  useEffect(() => {
    const t = setTimeout(() => {
      void import('./components/explore/ExploreAtlas');
    }, 2000);
    return () => clearTimeout(t);
  }, []);

  const navigateSector = useCallback(
    (id: SectorId) => {
      markSectorVisited(id);
      const nextHash = `#sector-${id}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      if (mode === 'professional') {
        const el = document.getElementById(`sector-${id}`);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }
    },
    [markSectorVisited, mode, reducedMotion]
  );

  useEffect(() => {
    const syncFromHash = () => {
      const m = window.location.hash.match(/^#sector-(\d{2})$/);
      if (m && VALID_SECTORS.includes(m[1] as SectorId)) {
        const id = m[1] as SectorId;
        markSectorVisited(id);
        if (mode === 'professional') {
          document.getElementById(`sector-${id}`)?.scrollIntoView({ behavior: 'auto' });
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [markSectorVisited, mode]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--void)] text-[var(--text)] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[var(--grid)] focus:px-3 focus:py-2 focus:font-mono-tech focus:text-xs focus:text-[#080A0F]"
      >
        Skip to content
      </a>

      <Navbar onNavigateSector={navigateSector} />

      <main id="main-content" className="flex-1 min-h-[84vh]">
        {mode === 'professional' ? (
          <ProfessionalSections
            onSelectProject={handleSelectProject}
            onNavigateSector={navigateSector}
          />
        ) : (
          <Suspense
            fallback={
              <div className="flex min-h-[70vh] items-center justify-center text-sm text-[var(--muted)]">
                Loading Vice City Atlas…
              </div>
            }
          >
            <ExploreAtlas onSelectProject={handleSelectProject} />
          </Suspense>
        )}
      </main>

      <footer className="border-t border-white/[0.08] bg-[var(--surface)]/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-xs text-[var(--muted)]">
            Waikar Industries • Prathmesh Suresh Waikar (The Architect) • Vice City After Dark
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
            <button
              type="button"
              onClick={() => setCreditsOpen(true)}
              className="hover:text-[var(--text)]"
            >
              Credits & Licenses
            </button>
            <button type="button" onClick={toggleReducedMotion} className="hover:text-[var(--text)]">
              Motion: {reducedMotion ? 'Reduced' : 'Standard'}
            </button>
            <button type="button" onClick={toggleSound} className="hover:text-[var(--text)]">
              Sound: {soundEnabled ? 'On' : 'Muted'}
            </button>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <ProjectDrawer project={selectedProject} onClose={() => handleSelectProject(null)} />
        <CommandTerminal />
        <TrophyDrawer />
        <SecretOverlays onNavigateSector={navigateSector} />
        <PlatinumProtocolModal />
        <CreditsModal open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      </Suspense>
      <DiscoveryToastStack />
      {theme === 'grid' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,229,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.18) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      )}
      {winterMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 border-4 border-sky-200/20 shadow-[inset_0_0_80px_rgba(186,230,253,0.16)]"
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <DiscoveryProvider>
      <PortfolioShell />
    </DiscoveryProvider>
  );
}

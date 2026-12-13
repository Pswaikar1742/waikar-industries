import React, { useState, useEffect, useCallback } from 'react';
import { DiscoveryProvider, useDiscovery, type SectorId } from './context/DiscoveryContext';
import { Navbar } from './components/Navbar';
import { ProfessionalSections } from './components/sections/ProfessionalSections';
import { ExploreAtlas } from './components/explore/ExploreAtlas';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandTerminal } from './components/CommandTerminal';
import { TrophyDrawer } from './components/TrophyDrawer';
import { SecretOverlays } from './components/SecretOverlays';
import { DiscoveryToastStack } from './components/DiscoveryToast';
import type { ProjectCaseStudy } from './data/projects';

const VALID_SECTORS: SectorId[] = ['00', '01', '02', '03', '04', '05', '06', '07', '08'];

const PortfolioShell: React.FC = () => {
  const { mode, markSectorVisited, reducedMotion, toggleReducedMotion, soundEnabled, toggleSound } =
    useDiscovery();
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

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

  // Sync browser back/forward navigation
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

      <main id="main-content" className="flex-1">
        {mode === 'professional' ? (
          <ProfessionalSections
            onSelectProject={setSelectedProject}
            onNavigateSector={navigateSector}
          />
        ) : (
          <ExploreAtlas onSelectProject={setSelectedProject} />
        )}
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]/50 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono-tech text-xs text-[var(--muted)]">
            Waikar Industries • Prathmesh Suresh Waikar (The Architect) • Vice City After Dark
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-xs text-[var(--muted)]">
            <button type="button" onClick={toggleReducedMotion} className="hover:text-[var(--text)]">
              Motion: {reducedMotion ? 'Reduced' : 'Standard'}
            </button>
            <button type="button" onClick={toggleSound} className="hover:text-[var(--text)]">
              Sound: {soundEnabled ? 'On' : 'Muted'}
            </button>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandTerminal />
      <TrophyDrawer />
      <SecretOverlays onNavigateSector={navigateSector} />
      <DiscoveryToastStack />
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

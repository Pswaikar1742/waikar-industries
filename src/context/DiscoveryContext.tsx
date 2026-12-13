import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { EASTER_EGGS, type EasterEggEntry } from '../data/easterEggs';

export type ExperienceMode = 'professional' | 'explore';
export type SectorId = '00' | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08';
export type ThemeId = 'vice' | '2002' | 'lux' | 'grid' | 'upside-down';
export type OverlayId =
  | 'none'
  | 'terminal'
  | 'trophies'
  | 'lux'
  | 'dev-room'
  | 'briefing'
  | 'dossier'
  | 'typewriter';

export interface DiscoveryToast {
  uid: string;
  eggId: string;
  title: string;
  franchise: string;
  reward: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

interface PersistedState {
  discoveredIds: string[];
  collectedOrbs: number[];
  visitedSectors: string[];
  readProjects: string[];
  theme: ThemeId;
}

const STORAGE_KEY = 'waikar_discovery_v1';

const DEFAULT_PERSISTED: PersistedState = {
  discoveredIds: [],
  collectedOrbs: [],
  visitedSectors: ['00'],
  readProjects: [],
  theme: 'vice',
};

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw);
    return {
      discoveredIds: Array.isArray(parsed.discoveredIds) ? parsed.discoveredIds : [],
      collectedOrbs: Array.isArray(parsed.collectedOrbs) ? parsed.collectedOrbs : [],
      visitedSectors: Array.isArray(parsed.visitedSectors) ? parsed.visitedSectors : ['00'],
      readProjects: Array.isArray(parsed.readProjects) ? parsed.readProjects : [],
      theme: ['vice', '2002', 'lux', 'grid', 'upside-down'].includes(parsed.theme)
        ? parsed.theme
        : 'vice',
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function getTierForEgg(egg: EasterEggEntry): 'Bronze' | 'Silver' | 'Gold' | 'Platinum' {
  if (egg.id === 'EE-086') return 'Platinum';
  if (egg.priority === 'P0') return 'Gold';
  if (egg.priority === 'P1') return 'Silver';
  return 'Bronze';
}

interface DiscoveryContextValue {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  activeSector: SectorId;
  setActiveSector: (sector: SectorId) => void;
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  discoveredIds: string[];
  collectedOrbs: number[];
  visitedSectors: string[];
  readProjects: string[];
  activeOverlay: OverlayId;
  setActiveOverlay: (overlay: OverlayId) => void;
  detectiveMode: boolean;
  setDetectiveMode: (val: boolean) => void;
  guidingWind: boolean;
  setGuidingWind: (val: boolean) => void;
  wantedStars: number;
  setWantedStars: (stars: number) => void;
  toasts: DiscoveryToast[];
  dismissToast: (uid: string) => void;
  unlockEgg: (eggId: string) => boolean;
  collectOrb: (orbNumber: number) => void;
  markSectorVisited: (sector: SectorId) => void;
  markProjectRead: (projectId: string) => void;
  runTerminalCommand: (rawCmd: string) => { ok: boolean; output: string[] };
  resetDiscovery: () => void;
  implementedCount: number;
  discoveredCount: number;
  devRoomUnlocked: boolean;
}

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null);

export const DiscoveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(loadPersisted);
  const [mode, setMode] = useState<ExperienceMode>('professional');
  const [activeSector, setActiveSector] = useState<SectorId>('00');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [activeOverlay, setActiveOverlay] = useState<OverlayId>('none');
  const [detectiveMode, setDetectiveMode] = useState(false);
  const [guidingWind, setGuidingWind] = useState(false);
  const [wantedStars, setWantedStars] = useState(0);
  const [toasts, setToasts] = useState<DiscoveryToast[]>([]);

  // Persist discovery state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage quota errors
    }
  }, [persisted]);

  // Apply theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', persisted.theme);
  }, [persisted.theme]);

  // Apply reduced motion class
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const playCue = useCallback(
    (type: 'discover' | 'checkpoint' | 'terminal') => {
      if (!soundEnabled) return;
      try {
        const audio = new Audio(`/assets/audio/${type}.wav`);
        audio.volume = 0.25;
        void audio.play();
      } catch {
        // ignore audio errors
      }
    },
    [soundEnabled]
  );

  const dismissToast = useCallback((uid: string) => {
    setToasts((prev) => prev.filter((t) => t.uid !== uid));
  }, []);

  const pushToast = useCallback(
    (egg: EasterEggEntry) => {
      const uid = `${egg.id}-${Date.now()}`;
      setToasts((prev) => [
        ...prev.slice(-3),
        {
          uid,
          eggId: egg.id,
          title: egg.title,
          franchise: egg.franchise,
          reward: egg.reward,
          tier: getTierForEgg(egg),
        },
      ]);
      playCue(egg.id === 'EE-035' ? 'checkpoint' : 'discover');
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.uid !== uid));
      }, 5000);
    },
    [playCue]
  );

  const unlockEgg = useCallback(
    (eggId: string): boolean => {
      const egg = EASTER_EGGS.find((e) => e.id === eggId);
      if (!egg) return false;
      let newlyUnlocked = false;
      setPersisted((prev) => {
        if (prev.discoveredIds.includes(eggId)) return prev;
        newlyUnlocked = true;
        return { ...prev, discoveredIds: [...prev.discoveredIds, eggId] };
      });
      if (newlyUnlocked) {
        pushToast(egg);
      }
      return newlyUnlocked;
    },
    [pushToast]
  );

  // Check Developer Room unlock (EE-086) whenever discoveredIds >= 7
  const devRoomUnlocked =
    persisted.discoveredIds.includes('EE-086') || persisted.discoveredIds.length >= 7;

  useEffect(() => {
    if (persisted.discoveredIds.length >= 7 && !persisted.discoveredIds.includes('EE-086')) {
      unlockEgg('EE-086');
    }
  }, [persisted.discoveredIds, unlockEgg]);

  const setTheme = useCallback((theme: ThemeId) => {
    setPersisted((prev) => ({ ...prev, theme }));
  }, []);

  const collectOrb = useCallback(
    (orbNumber: number) => {
      setPersisted((prev) => {
        if (prev.collectedOrbs.includes(orbNumber)) return prev;
        const nextOrbs = [...prev.collectedOrbs, orbNumber].sort((a, b) => a - b);
        return { ...prev, collectedOrbs: nextOrbs };
      });
      playCue('discover');
    },
    [playCue]
  );

  useEffect(() => {
    if (persisted.collectedOrbs.length === 7 && !persisted.discoveredIds.includes('EE-078')) {
      unlockEgg('EE-078');
    }
  }, [persisted.collectedOrbs, persisted.discoveredIds, unlockEgg]);

  const markSectorVisited = useCallback((sector: SectorId) => {
    setActiveSector(sector);
    setPersisted((prev) => {
      if (prev.visitedSectors.includes(sector)) return prev;
      return { ...prev, visitedSectors: [...prev.visitedSectors, sector] };
    });
  }, []);

  useEffect(() => {
    if (persisted.visitedSectors.length >= 9 && !persisted.discoveredIds.includes('EE-041')) {
      unlockEgg('EE-041');
    }
  }, [persisted.visitedSectors, persisted.discoveredIds, unlockEgg]);

  const markProjectRead = useCallback((projectId: string) => {
    setPersisted((prev) => {
      if (prev.readProjects.includes(projectId)) return prev;
      return { ...prev, readProjects: [...prev.readProjects, projectId] };
    });
  }, []);

  useEffect(() => {
    if (persisted.readProjects.length >= 6 && !persisted.discoveredIds.includes('EE-016')) {
      unlockEgg('EE-016');
    }
  }, [persisted.readProjects, persisted.discoveredIds, unlockEgg]);

  const runTerminalCommand = useCallback(
    (rawCmd: string): { ok: boolean; output: string[] } => {
      const cmd = rawCmd.trim().toUpperCase();
      playCue('terminal');

      if (!cmd) return { ok: false, output: ['Type HELP to list public terminal utilities.'] };

      if (cmd === 'HELP') {
        return {
          ok: true,
          output: [
            'WAIKAR INDUSTRIES // ARCHITECT SHELL v2.0',
            'Public commands: HELP, STATUS, SECTORS, THEME VICE, CLEAR',
            'Secret commands exist. Curiosity is rewarded.',
          ],
        };
      }

      if (cmd === 'STATUS') {
        return {
          ok: true,
          output: [
            `MODE: ${mode.toUpperCase()} | THEME: ${persisted.theme.toUpperCase()}`,
            `DISCOVERIES: ${persisted.discoveredIds.length} / ${EASTER_EGGS.filter((e) => e.implemented).length} active (${EASTER_EGGS.length} planned)`,
            `ORBS: ${persisted.collectedOrbs.length}/7 | SECTORS SYNCED: ${persisted.visitedSectors.length}/9`,
          ],
        };
      }

      if (cmd === 'THEME VICE' || cmd === 'VICE') {
        setTheme('vice');
        return { ok: true, output: ['Theme restored: VICE CITY AFTER DARK.'] };
      }

      if (cmd === '163H') {
        unlockEgg('EE-001');
        setWantedStars(6);
        return {
          ok: true,
          output: [
            '[GTA VI // LEONIDA VETERAN] Personal memorabilia unlocked.',
            '163h logged. 1 Gold, 26 Bronze. Six-star status active.',
          ],
        };
      }

      if (cmd === '2002') {
        unlockEgg('EE-009');
        setTheme('2002');
        return {
          ok: true,
          output: ['[GTA VICE CITY // BACK TO 2002] Ocean Drive nostalgia palette activated.'],
        };
      }

      if (cmd === 'LUX') {
        unlockEgg('EE-019');
        setTheme('lux');
        setActiveOverlay('lux');
        return {
          ok: true,
          output: ['[LUCIFER // LUX] Welcome to the penthouse lounge. "Tell me, what do you truly desire?"'],
        };
      }

      if (cmd === 'CLASSIFIED') {
        unlockEgg('EE-014');
        setActiveOverlay('dossier');
        return {
          ok: true,
          output: ['[CALL OF DUTY // CLASSIFIED] Opening tactical mission dossier.'],
        };
      }

      if (cmd === 'GRID') {
        unlockEgg('EE-074');
        setTheme('grid');
        return {
          ok: true,
          output: ['[TRON: LEGACY // THE GRID] Flynn’s digital frontier palette engaged.'],
        };
      }

      if (cmd === 'UPSIDE DOWN') {
        unlockEgg('EE-067');
        setTheme('upside-down');
        return {
          ok: true,
          output: ['[STRANGER THINGS // UPSIDE DOWN] Atmospheric inversion active.'],
        };
      }

      if (cmd === 'PANZER') {
        unlockEgg('EE-010');
        setWantedStars((s) => Math.min(6, s + 2));
        return {
          ok: true,
          output: ['[VICE CITY // PANZER] Heavy armor schematic acknowledged. Wanted level increased.'],
        };
      }

      if (cmd === 'ASPIRINE') {
        unlockEgg('EE-011');
        return {
          ok: true,
          output: ['[VICE CITY // ASPIRINE] System integrity restored to 100%.'],
        };
      }

      if (cmd === 'LEAVEMEALONE') {
        unlockEgg('EE-012');
        setWantedStars(0);
        return {
          ok: true,
          output: ['[VICE CITY // LEAVEMEALONE] Wanted stars cleared (0/6).'],
        };
      }

      if (cmd === '115') {
        unlockEgg('EE-017');
        return {
          ok: true,
          output: ['[CALL OF DUTY // ELEMENT 115] Signal frequency 115Hz logged.'],
        };
      }

      if (cmd === 'IDDQD') {
        unlockEgg('EE-054');
        return {
          ok: true,
          output: ['[DOOM 1993 // IDDQD] Degreelessness mode acknowledged. Check Journey for the Python raycaster.'],
        };
      }

      if (cmd === 'OVERCLOCK') {
        unlockEgg('EE-059');
        setDetectiveMode(true);
        return {
          ok: true,
          output: ['[CYBERPUNK 2077 // OVERCLOCK] Architectural telemetry & Detective Mode enabled.'],
        };
      }

      if (cmd === 'DEVROOM' || cmd === 'ARCHITECT') {
        if (devRoomUnlocked) {
          setActiveOverlay('dev-room');
          return { ok: true, output: ['Opening Secret Developer Room...'] };
        }
        return {
          ok: false,
          output: [
            `Developer Room locked (${persisted.discoveredIds.length}/7 discoveries required).`,
          ],
        };
      }

      return { ok: false, output: [`Unknown command: "${cmd}". Type HELP for public commands.`] };
    },
    [
      devRoomUnlocked,
      mode,
      persisted.collectedOrbs.length,
      persisted.discoveredIds.length,
      persisted.theme,
      persisted.visitedSectors.length,
      playCue,
      setTheme,
      unlockEgg,
    ]
  );

  const resetDiscovery = useCallback(() => {
    setPersisted(DEFAULT_PERSISTED);
    setWantedStars(0);
    setDetectiveMode(false);
    setGuidingWind(false);
  }, []);

  const implementedCount = EASTER_EGGS.filter((e) => e.implemented).length;
  const discoveredCount = persisted.discoveredIds.length;

  return (
    <DiscoveryContext.Provider
      value={{
        mode,
        setMode,
        activeSector,
        setActiveSector,
        theme: persisted.theme,
        setTheme,
        soundEnabled,
        toggleSound: () => setSoundEnabled((s) => !s),
        reducedMotion,
        toggleReducedMotion: () => setReducedMotion((r) => !r),
        discoveredIds: persisted.discoveredIds,
        collectedOrbs: persisted.collectedOrbs,
        visitedSectors: persisted.visitedSectors,
        readProjects: persisted.readProjects,
        activeOverlay,
        setActiveOverlay,
        detectiveMode,
        setDetectiveMode,
        guidingWind,
        setGuidingWind,
        wantedStars,
        setWantedStars,
        toasts,
        dismissToast,
        unlockEgg,
        collectOrb,
        markSectorVisited,
        markProjectRead,
        runTerminalCommand,
        resetDiscovery,
        implementedCount,
        discoveredCount,
        devRoomUnlocked,
      }}
    >
      {children}
    </DiscoveryContext.Provider>
  );
};

export function useDiscovery() {
  const ctx = useContext(DiscoveryContext);
  if (!ctx) throw new Error('useDiscovery must be used inside DiscoveryProvider');
  return ctx;
}

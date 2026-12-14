import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { EASTER_EGGS, type EasterEggEntry } from '../data/easterEggs';
import { RADIO_TRACKS, type RadioTrack } from '../data/radio';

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
  | 'typewriter'
  | 'raven'
  | 'lost-memories'
  | 'platinum';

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
  platinumSeen: boolean;
}

const STORAGE_KEY = 'waikar_discovery_v1';

const DEFAULT_PERSISTED: PersistedState = {
  discoveredIds: [],
  collectedOrbs: [],
  visitedSectors: ['00'],
  readProjects: [],
  theme: 'vice',
  platinumSeen: false,
};

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PERSISTED;
    const validEggIds = new Set(EASTER_EGGS.map((e) => e.id));
    return {
      discoveredIds: Array.isArray(parsed.discoveredIds)
        ? parsed.discoveredIds.filter((id: unknown): id is string => typeof id === 'string' && validEggIds.has(id))
        : [],
      collectedOrbs: Array.isArray(parsed.collectedOrbs)
        ? parsed.collectedOrbs.filter((n: unknown): n is number => typeof n === 'number' && n >= 1 && n <= 7)
        : [],
      visitedSectors: Array.isArray(parsed.visitedSectors)
        ? parsed.visitedSectors.filter((s: unknown): s is string => typeof s === 'string')
        : ['00'],
      readProjects: Array.isArray(parsed.readProjects)
        ? parsed.readProjects.filter((p: unknown): p is string => typeof p === 'string')
        : [],
      theme: ['vice', '2002', 'lux', 'grid', 'upside-down'].includes(parsed.theme)
        ? parsed.theme
        : 'vice',
      platinumSeen: Boolean(parsed.platinumSeen),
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
  winterMode: boolean;
  setWinterMode: (val: boolean) => void;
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
  platinumUnlocked: boolean;
  radioPlaying: boolean;
  radioTrackIndex: number;
  radioError: string | null;
  currentRadioTrack: RadioTrack;
  toggleRadio: () => void;
  pauseRadio: () => void;
  selectRadioTrack: (index: number) => void;
  nextRadioTrack: () => void;
  prevRadioTrack: () => void;
  finaleEmbedOpen: boolean;
  setFinaleEmbedOpen: (open: boolean) => void;
}

interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement,
        opts: {
          height?: string | number;
          width?: string | number;
          host?: string;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number; target: YTPlayerInstance }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

const DiscoveryContext = createContext<DiscoveryContextValue | null>(null);

export const DiscoveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(loadPersisted);
  const discoveredRef = useRef<Set<string>>(new Set(persisted.discoveredIds));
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
  const [winterMode, setWinterMode] = useState(false);
  const [wantedStars, setWantedStars] = useState(0);
  const [toasts, setToasts] = useState<DiscoveryToast[]>([]);
  const [radioPlaying, setRadioPlaying] = useState(false);
  const [radioTrackIndex, setRadioTrackIndex] = useState(0);
  const [radioActivated, setRadioActivated] = useState(false);
  const [radioError, setRadioError] = useState<string | null>(null);
  const [finaleEmbedOpen, setFinaleEmbedOpenState] = useState(false);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const desiredPlayRef = useRef(false);
  const loadedTrackIdRef = useRef<string | null>(null);

  // Keep synchronous ref aligned with persisted state
  useEffect(() => {
    discoveredRef.current = new Set(persisted.discoveredIds);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', persisted.theme);
  }, [persisted.theme]);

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
      const uid = `${egg.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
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
      playCue(egg.id === 'EE-035' || egg.id === 'EE-045' ? 'checkpoint' : 'discover');
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.uid !== uid));
      }, 5000);
    },
    [playCue]
  );

  // Pure, StrictMode-safe unlockEgg using synchronous ref guard
  const unlockEgg = useCallback(
    (eggId: string): boolean => {
      const egg = EASTER_EGGS.find((e) => e.id === eggId);
      if (!egg || discoveredRef.current.has(eggId)) return false;
      discoveredRef.current.add(eggId);
      setPersisted((prev) =>
        prev.discoveredIds.includes(eggId)
          ? prev
          : { ...prev, discoveredIds: [...prev.discoveredIds, eggId] }
      );
      pushToast(egg);
      return true;
    },
    [pushToast]
  );

  const implementedCount = EASTER_EGGS.filter((e) => e.implemented).length;
  const discoveredCount = persisted.discoveredIds.length;
  const devRoomUnlocked =
    persisted.discoveredIds.includes('EE-086') || persisted.discoveredIds.length >= 7;
  const platinumUnlocked = persisted.discoveredIds.length >= implementedCount;

  useEffect(() => {
    if (persisted.discoveredIds.length >= 7 && !discoveredRef.current.has('EE-086')) {
      unlockEgg('EE-086');
    }
  }, [persisted.discoveredIds.length, unlockEgg]);

  useEffect(() => {
    if (persisted.discoveredIds.length >= implementedCount && !persisted.platinumSeen) {
      setPersisted((prev) => (prev.platinumSeen ? prev : { ...prev, platinumSeen: true }));
      setActiveOverlay('platinum');
    }
  }, [persisted.discoveredIds.length, persisted.platinumSeen, implementedCount]);

  const setTheme = useCallback((theme: ThemeId) => {
    setPersisted((prev) => ({ ...prev, theme }));
  }, []);

  const collectOrb = useCallback(
    (orbNumber: number) => {
      setPersisted((prev) => {
        if (prev.collectedOrbs.includes(orbNumber)) return prev;
        return { ...prev, collectedOrbs: [...prev.collectedOrbs, orbNumber].sort((a, b) => a - b) };
      });
      playCue('discover');
    },
    [playCue]
  );

  useEffect(() => {
    if (persisted.collectedOrbs.length === 7 && !discoveredRef.current.has('EE-078')) {
      unlockEgg('EE-078');
    }
  }, [persisted.collectedOrbs.length, unlockEgg]);

  const markSectorVisited = useCallback((sector: SectorId) => {
    setActiveSector(sector);
    setPersisted((prev) => {
      if (prev.visitedSectors.includes(sector)) return prev;
      return { ...prev, visitedSectors: [...prev.visitedSectors, sector] };
    });
  }, []);

  useEffect(() => {
    if (persisted.visitedSectors.length >= 9 && !discoveredRef.current.has('EE-041')) {
      unlockEgg('EE-041');
    }
  }, [persisted.visitedSectors.length, unlockEgg]);

  const markProjectRead = useCallback((projectId: string) => {
    setPersisted((prev) => {
      if (prev.readProjects.includes(projectId)) return prev;
      return { ...prev, readProjects: [...prev.readProjects, projectId] };
    });
  }, []);

  useEffect(() => {
    if (persisted.readProjects.length >= 6 && !discoveredRef.current.has('EE-016')) {
      unlockEgg('EE-016');
    }
  }, [persisted.readProjects.length, unlockEgg]);

  const runTerminalCommand = useCallback(
    (rawCmd: string): { ok: boolean; output: string[] } => {
      const cmd = rawCmd.trim().toUpperCase();
      playCue('terminal');

      if (!cmd) return { ok: false, output: ['Type HELP to list public terminal utilities.'] };

      if (cmd === 'HELP') {
        return {
          ok: true,
          output: [
            'WAIKAR INDUSTRIES // ARCHITECT SHELL v2.1',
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
        setWinterMode(false);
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

      if (cmd === 'LEONIDA') {
        unlockEgg('EE-002');
        return { ok: true, output: ['[GTA VI // CITY SIGN] Vice / Leonida sign logged.'] };
      }

      if (cmd === 'STARS') {
        unlockEgg('EE-004');
        setWantedStars(6);
        return { ok: true, output: ['[GTA VI // SIX STARS] Maximum wanted level active.'] };
      }

      if (cmd === 'ENDURE') {
        unlockEgg('EE-032');
        return { ok: true, output: ['[THE LAST OF US // ENDURE] Endure and survive.'] };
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
          output: ['[LUCIFER // LUX] Welcome to the penthouse lounge.'],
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
          output: ['[DOOM 1993 // IDDQD] Degreelessness mode acknowledged.'],
        };
      }

      if (cmd === 'OVERCLOCK') {
        unlockEgg('EE-059');
        setDetectiveMode(true);
        return {
          ok: true,
          output: ['[CYBERPUNK 2077 // OVERCLOCK] Architectural telemetry enabled.'],
        };
      }

      if (cmd === 'WINTER' || cmd === 'VALAR MORGHULIS') {
        unlockEgg('EE-025');
        setWinterMode((w) => !w);
        return {
          ok: true,
          output: ['[GAME OF THRONES // WINTER] Atmospheric frost state toggled.'],
        };
      }

      if (cmd === 'BONFIRE') {
        unlockEgg('EE-045');
        return {
          ok: true,
          output: ['[DARK SOULS // BONFIRE] Engineering retrospective checkpoint lit.'],
        };
      }

      if (cmd === 'VICEFM') {
        unlockEgg('EE-022');
        return {
          ok: true,
          output: ['[GTA VICE CITY // VICE FM] Synthwave signal tuned.'],
        };
      }

      if (cmd === 'PORTAL') {
        unlockEgg('EE-050');
        return {
          ok: true,
          output: ['[PORTAL // COMPANION CUBE] Artifact logged in Explorer Inventory.'],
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

      if (cmd === 'PLATINUM') {
        if (platinumUnlocked) {
          setActiveOverlay('platinum');
          return {
            ok: true,
            output: ['[THE PLATINUM PROTOCOL] Launching 40/40 Mission Completion Finale...'],
          };
        }
        return {
          ok: false,
          output: [
            `The Platinum Protocol locked (${persisted.discoveredIds.length}/${implementedCount} discoveries required).`,
          ],
        };
      }

      return { ok: false, output: [`Unknown command: "${cmd}". Type HELP for public commands.`] };
    },
    [
      devRoomUnlocked,
      implementedCount,
      mode,
      persisted.collectedOrbs.length,
      persisted.discoveredIds.length,
      persisted.theme,
      persisted.visitedSectors.length,
      platinumUnlocked,
      playCue,
      setTheme,
      unlockEgg,
    ]
  );

  const pauseRadio = useCallback(() => {
    desiredPlayRef.current = false;
    setRadioPlaying(false);
    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore player errors
      }
    }
  }, []);

  const setFinaleEmbedOpen = useCallback(
    (open: boolean) => {
      if (open) {
        pauseRadio();
      }
      setFinaleEmbedOpenState(open);
    },
    [pauseRadio]
  );

  const resetDiscovery = useCallback(() => {
    discoveredRef.current = new Set();
    setPersisted(DEFAULT_PERSISTED);
    setWantedStars(0);
    setDetectiveMode(false);
    setGuidingWind(false);
    setWinterMode(false);
    setRadioError(null);
    setFinaleEmbedOpenState(false);
    pauseRadio();
    setRadioTrackIndex(0);
    loadedTrackIdRef.current = null;
  }, [pauseRadio]);

  // Mount persistent authorized YouTube IFrame Player API only after first user radio interaction
  useEffect(() => {
    if (!radioActivated || typeof window === 'undefined') return;

    const initPlayer = () => {
      if (!ytHostRef.current || ytPlayerRef.current || !window.YT?.Player) return;
      const initialTrack = RADIO_TRACKS[radioTrackIndex] ?? RADIO_TRACKS[0];
      loadedTrackIdRef.current = initialTrack.youtubeId;
      ytPlayerRef.current = new window.YT.Player(ytHostRef.current, {
        height: 1,
        width: 1,
        host: 'https://www.youtube-nocookie.com',
        videoId: initialTrack.youtubeId,
        playerVars: {
          autoplay: desiredPlayRef.current ? 1 : 0,
          controls: 0,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            ytReadyRef.current = true;
            if (!soundEnabled) {
              e.target.mute();
            } else {
              e.target.unMute();
            }
            if (desiredPlayRef.current) {
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            // 0 = ENDED, 1 = PLAYING, 2 = PAUSED
            if (e.data === 1) {
              setRadioPlaying(true);
              setRadioError(null);
            } else if (e.data === 2) {
              setRadioPlaying(false);
            } else if (e.data === 0) {
              desiredPlayRef.current = true;
              setRadioTrackIndex((idx) => (idx + 1) % RADIO_TRACKS.length);
            }
          },
          onError: () => {
            setRadioPlaying(false);
            desiredPlayRef.current = false;
            setRadioError('Embedded playback unavailable for this track — open official link.');
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
      return;
    }

    const prevCb = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCb?.();
      initPlayer();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        setRadioPlaying(false);
        desiredPlayRef.current = false;
        setRadioError('YouTube player script blocked or offline — use official track link.');
      };
      document.head.appendChild(script);
    }
  }, [radioActivated]);

  // Sync track changes & play/pause/mute with YouTube IFrame Player
  useEffect(() => {
    if (!ytReadyRef.current || !ytPlayerRef.current) return;
    const player = ytPlayerRef.current;
    const track = RADIO_TRACKS[radioTrackIndex] ?? RADIO_TRACKS[0];
    try {
      if (!soundEnabled) {
        player.mute();
        player.pauseVideo();
        return;
      }
      player.unMute();
      if (loadedTrackIdRef.current !== track.youtubeId) {
        loadedTrackIdRef.current = track.youtubeId;
        setRadioError(null);
        if (desiredPlayRef.current) {
          player.loadVideoById(track.youtubeId);
        }
      } else if (desiredPlayRef.current) {
        player.playVideo();
      } else {
        player.pauseVideo();
      }
    } catch {
      // ignore player sync errors
    }
  }, [radioTrackIndex, radioPlaying, soundEnabled]);

  useEffect(() => {
    if (!soundEnabled && radioPlaying) {
      desiredPlayRef.current = false;
      setRadioPlaying(false);
    }
  }, [soundEnabled, radioPlaying]);

  const toggleRadio = useCallback(() => {
    setFinaleEmbedOpenState(false);
    setRadioActivated(true);
    setRadioError(null);
    setRadioPlaying((prev) => {
      const next = !prev;
      desiredPlayRef.current = next;
      if (next && !soundEnabled) {
        setSoundEnabled(true);
      }
      if (ytReadyRef.current && ytPlayerRef.current) {
        try {
          if (next) {
            ytPlayerRef.current.unMute();
            ytPlayerRef.current.playVideo();
          } else {
            ytPlayerRef.current.pauseVideo();
          }
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, [soundEnabled]);

  const selectRadioTrack = useCallback(
    (index: number) => {
      const safe = ((index % RADIO_TRACKS.length) + RADIO_TRACKS.length) % RADIO_TRACKS.length;
      setFinaleEmbedOpenState(false);
      setRadioActivated(true);
      setRadioError(null);
      desiredPlayRef.current = true;
      setRadioTrackIndex(safe);
      setRadioPlaying(true);
      if (!soundEnabled) setSoundEnabled(true);
      const track = RADIO_TRACKS[safe];
      if (ytReadyRef.current && ytPlayerRef.current && track) {
        try {
          loadedTrackIdRef.current = track.youtubeId;
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.loadVideoById(track.youtubeId);
        } catch {
          // ignore
        }
      }
    },
    [soundEnabled]
  );

  const nextRadioTrack = useCallback(() => {
    selectRadioTrack(radioTrackIndex + 1);
  }, [radioTrackIndex, selectRadioTrack]);

  const prevRadioTrack = useCallback(() => {
    selectRadioTrack(radioTrackIndex - 1);
  }, [radioTrackIndex, selectRadioTrack]);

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
        toggleSound: () => {
          if (soundEnabled) {
            setSoundEnabled(false);
            pauseRadio();
          } else {
            setSoundEnabled(true);
          }
        },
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
        winterMode,
        setWinterMode,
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
        platinumUnlocked,
        radioPlaying,
        radioTrackIndex,
        radioError,
        currentRadioTrack: RADIO_TRACKS[radioTrackIndex] ?? RADIO_TRACKS[0],
        toggleRadio,
        pauseRadio,
        selectRadioTrack,
        nextRadioTrack,
        prevRadioTrack,
        finaleEmbedOpen,
        setFinaleEmbedOpen,
      }}
    >
      {children}
      {radioActivated && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        >
          <div ref={ytHostRef} id="vice-fm-yt-host" />
        </div>
      )}
    </DiscoveryContext.Provider>
  );
};

export function useDiscovery() {
  const ctx = useContext(DiscoveryContext);
  if (!ctx) throw new Error('useDiscovery must be used inside DiscoveryProvider');
  return ctx;
}

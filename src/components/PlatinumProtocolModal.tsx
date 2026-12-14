import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  X,
  Trophy,
  RotateCcw,
  SkipForward,
  Music,
  Play,
  Square,
  VolumeX,
  Volume2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Radio,
  Pause,
} from 'lucide-react';
import { useDiscovery } from '../context/DiscoveryContext';

type FinaleStage = 'mission' | 'finale';

export const PlatinumProtocolModal: React.FC = () => {
  const {
    activeOverlay,
    setActiveOverlay,
    discoveredCount,
    implementedCount,
    soundEnabled,
    toggleSound,
    reducedMotion,
    radioPlaying,
    currentRadioTrack,
    toggleRadio,
    nextRadioTrack,
  } = useDiscovery();

  const [stage, setStage] = useState<FinaleStage>('mission');
  const [synthPlaying, setSynthPlaying] = useState(false);
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const stopSynth = useCallback(() => {
    if (audioCtxRef.current) {
      try {
        void audioCtxRef.current.close();
      } catch {
        // ignore close errors
      }
      audioCtxRef.current = null;
    }
    setSynthPlaying(false);
  }, []);

  const playFinaleSynth = useCallback(() => {
    if (!soundEnabled) return;
    stopSynth();
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      setSynthPlaying(true);

      // Original Vice City-inspired minor-9th synthwave arpeggio (A3 - C4 - E4 - G4 - B4 - E5 - B4 - G4)
      const freqs = [220, 261.63, 329.63, 392.0, 493.88, 659.25, 493.88, 392.0];
      const now = ctx.currentTime;
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.22);
        gain.gain.setValueAtTime(0.001, now + idx * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.22 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.22 + 0.48);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.22);
        osc.stop(now + idx * 0.22 + 0.52);
      });

      const totalMs = freqs.length * 220 + 550;
      setTimeout(() => {
        if (audioCtxRef.current === ctx) {
          stopSynth();
        }
      }, totalMs);
    } catch {
      setSynthPlaying(false);
    }
  }, [soundEnabled, stopSynth]);

  // Stop synth immediately if sound is muted or modal closes
  useEffect(() => {
    if (!soundEnabled || activeOverlay !== 'platinum') {
      stopSynth();
    }
  }, [soundEnabled, activeOverlay, stopSynth]);

  // Focus management & stage reset when opening
  useEffect(() => {
    if (activeOverlay === 'platinum') {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setStage(reducedMotion ? 'finale' : 'mission');
      setEmbedLoaded(false);
      setTimeout(() => closeBtnRef.current?.focus(), 20);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [activeOverlay, reducedMotion]);

  // Auto-advance COD mission sequence when not reduced-motion
  useEffect(() => {
    if (activeOverlay !== 'platinum' || stage !== 'mission' || reducedMotion) return;
    const t = setTimeout(() => setStage('finale'), 3000);
    return () => clearTimeout(t);
  }, [activeOverlay, stage, reducedMotion]);

  // Escape key handler
  useEffect(() => {
    if (activeOverlay !== 'platinum') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveOverlay('none');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeOverlay, setActiveOverlay]);

  if (activeOverlay !== 'platinum') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="The Platinum Protocol — 40/40 Grand Finale"
      onClick={() => setActiveOverlay('none')}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--gold)]/45 bg-[#0B0E16] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {stage === 'mission' ? (
          /* STAGE 1: Original COD-Inspired Mission Completion Sequence */
          <div className="relative overflow-hidden p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--grid)]/10 via-transparent to-[var(--vice)]/10"
            />
            <div className="relative z-10 flex items-center justify-between border-b border-[var(--grid)]/25 pb-4">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--grid)]">
                <ShieldCheck className="h-4 w-4" />
                Operation: Vice City After Dark // Mission Complete
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveOverlay('none')}
                className="rounded-lg border border-white/15 p-1.5 text-[var(--muted)] hover:text-[var(--text)]"
                aria-label="Close Platinum Protocol"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-8 space-y-6">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--gold)]">
                  The Platinum Protocol
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[var(--text)]">
                  All {implementedCount} Signals Recovered
                </h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Every sector synchronized. All active secrets unlocked across Vice City After Dark.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-[var(--gold)]/30 bg-[#080A0F]">
                <img
                  src="/assets/images/platinum-protocol-complete.webp"
                  alt="Mission Complete — The Architect — 40/40 Discovered"
                  className="mx-auto max-h-64 w-full object-contain"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3 font-mono-tech text-xs">
                <div className="rounded-xl border border-[var(--grid)]/30 bg-white/[0.03] p-4">
                  <span className="text-[var(--muted)]">DISCOVERIES</span>
                  <p className="mt-1 text-lg font-bold text-[var(--grid)]">
                    {discoveredCount} / {implementedCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--vice)]/30 bg-white/[0.03] p-4">
                  <span className="text-[var(--muted)]">SECTORS</span>
                  <p className="mt-1 text-lg font-bold text-[var(--vice)]">00 — 08 SYNCED</p>
                </div>
                <div className="rounded-xl border border-[var(--gold)]/30 bg-white/[0.03] p-4">
                  <span className="text-[var(--muted)]">CLEARANCE</span>
                  <p className="mt-1 text-lg font-bold text-[var(--gold)]">PLATINUM</p>
                </div>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full bg-gradient-to-r from-[var(--grid)] via-[var(--vice)] to-[var(--gold)] ${
                    reducedMotion ? 'w-full' : 'w-full animate-pulse'
                  }`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStage('finale')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[#080A0F] hover:opacity-90 transition-opacity"
                >
                  <SkipForward className="h-4 w-4" />
                  Skip Sequence
                </button>
                <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                  Advancing to Platinum Showcase...
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* STAGE 2: Cinematic Vice City Sunset, Platinum Trophy, Thank-You, Music Finale & Credits */
          <div>
            {/* Cinematic Vice City Sunset Banner */}
            <div className="relative overflow-hidden border-b border-white/10">
              <img
                src="/assets/images/vicecity-convertible.webp"
                alt="Vice City coastal sunset"
                className="h-52 sm:h-60 w-full object-cover object-center opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0E16] via-[#0B0E16]/55 to-[#FF4FA3]/25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0B0E16]/80 via-transparent to-[#FF9955]/25"
              />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveOverlay('none')}
                className="absolute right-4 top-4 z-20 rounded-lg border border-white/20 bg-black/50 p-2 text-white backdrop-blur-md hover:bg-black/75"
                aria-label="Close Platinum Protocol"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10 -mt-28 px-6 pb-6 sm:px-8 flex flex-col sm:flex-row sm:items-end gap-5">
                {/* Platinum Trophy Emblem */}
                <div
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[var(--gold)]/60 bg-gradient-to-br from-[#1C2233] via-[#10141F] to-[#0B0E16] shadow-xl ${
                    reducedMotion ? '' : 'ring-2 ring-[var(--gold)]/35'
                  }`}
                >
                  <Trophy
                    className={`h-10 w-10 text-[var(--gold)] ${
                      reducedMotion ? '' : 'drop-shadow-[0_0_12px_rgba(212,180,119,0.55)]'
                    }`}
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--gold)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    The Platinum Protocol // {discoveredCount}/{implementedCount} Unlocked
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                    Vice City After Dark — Complete
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8 text-sm text-[var(--text)]/90">
              {/* Personal Thank-You Message */}
              <div className="rounded-xl border border-[var(--gold)]/25 bg-white/[0.03] p-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--sunset)]">
                  Personal Note from Prathmesh Suresh Waikar (The Architect)
                </p>
                <p className="mt-2.5 leading-relaxed text-[var(--text)]/90">
                  Thank you for exploring every corner of Waikar Industries. Most visitors only
                  skim a résumé — you inspected the architecture, hunted down all{' '}
                  {implementedCount} cultural signals, and experienced the story behind how I build
                  systems. Whether you are a recruiter, a fellow engineer, or a gamer who spotted
                  the references, I genuinely appreciate your curiosity.
                </p>
              </div>

              {/* Music Enthusiast Finale Reward */}
              <div className="rounded-xl border border-[var(--vice)]/30 bg-gradient-to-br from-[var(--vice)]/[0.06] to-white/[0.02] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-base font-semibold text-[var(--vice)]">
                      <Music className="h-4 w-4" />
                      Finale Reward — Music Enthusiast Archive
                    </h3>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      5,116 songs, 67,037 minutes & site-wide Vice FM Radio unlocked in the navbar.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleSound}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--grid)]"
                    aria-label={soundEnabled ? 'Mute audio cues' : 'Unmute audio cues'}
                  >
                    {soundEnabled ? (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-[var(--grid)]" /> Sound On
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-3.5 w-3.5 text-[var(--muted)]" /> Sound Muted
                      </>
                    )}
                  </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080A0F]">
                  <img
                    src="/assets/images/platinum-music-card.webp"
                    alt="Beyond the Code — The Music Enthusiast Wrapped 2025"
                    loading="lazy"
                    className="w-full object-cover"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={toggleRadio}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--grid)] px-3.5 py-2 text-xs font-semibold text-[#080A0F] hover:opacity-90"
                  >
                    {radioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Radio className="h-3.5 w-3.5" />}
                    {radioPlaying ? `Pause Radio: ${currentRadioTrack.title}` : 'Play Site Radio (9 Tracks)'}
                  </button>
                  <button
                    type="button"
                    onClick={nextRadioTrack}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-[var(--text)] hover:border-[var(--vice)]"
                  >
                    Next Track
                  </button>
                  {soundEnabled ? (
                    <button
                      type="button"
                      onClick={synthPlaying ? stopSynth : playFinaleSynth}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--vice)] px-3.5 py-2 text-xs font-semibold text-[#080A0F] hover:opacity-90"
                    >
                      {synthPlaying ? (
                        <>
                          <Square className="h-3.5 w-3.5" /> Stop Finale Synth
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" /> Play Finale Synth
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-[var(--muted)] cursor-not-allowed"
                      title="Unmute sound above to play synth cue"
                    >
                      <VolumeX className="h-3.5 w-3.5" /> Synth Muted
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setEmbedLoaded((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--grid)]/40 bg-[var(--grid)]/10 px-3.5 py-2 text-xs font-medium text-[var(--grid)] hover:bg-[var(--grid)]/20"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {embedLoaded ? 'Hide YouTube Player' : 'Load YouTube Player'}
                  </button>

                  <a
                    href="https://youtu.be/7rfORHOYT28?si=VjDbYZTaef4j5-PT"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-2 text-xs text-[var(--text)] hover:border-[var(--grid)]"
                  >
                    YouTube Track <ExternalLink className="h-3 w-3" />
                  </a>

                  <a
                    href="https://www.spotify.com/wrapped-share/d0fe6b2c341d4977ba084e984092d0f7"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 px-3 py-2 text-xs text-emerald-300 hover:bg-emerald-500/10"
                  >
                    Spotify Wrapped <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {embedLoaded && (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                    <iframe
                      title="Music Enthusiast Finale Track (YouTube)"
                      src="https://www.youtube-nocookie.com/embed/7rfORHOYT28?rel=0"
                      className="aspect-video w-full"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2.5">
                  <img
                    src="/assets/images/spotify-wrapped-1.webp"
                    alt="Spotify Wrapped — Top Artists & 67,037 Minutes Listened"
                    loading="lazy"
                    className="rounded-lg border border-white/10 w-full object-cover"
                  />
                  <img
                    src="/assets/images/spotify-wrapped-2.webp"
                    alt="Spotify Wrapped — Top Artist & Top Album"
                    loading="lazy"
                    className="rounded-lg border border-white/10 w-full object-cover"
                  />
                  <img
                    src="/assets/images/spotify-wrapped-3.webp"
                    alt="Spotify Wrapped — Listening Age & Aux Duty"
                    loading="lazy"
                    className="rounded-lg border border-white/10 w-full object-cover"
                  />
                </div>
              </div>

              {/* End Credits */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--grid)] mb-3">
                  End Credits // Waikar Industries
                </p>
                <div className="grid gap-3 sm:grid-cols-2 text-xs text-[var(--muted)]">
                  <div>
                    <span className="text-[var(--text)] font-medium">Architect & Engineering:</span>{' '}
                    Prathmesh Suresh Waikar
                  </div>
                  <div>
                    <span className="text-[var(--text)] font-medium">Visual Identity:</span> Vice
                    City After Dark
                  </div>
                  <div>
                    <span className="text-[var(--text)] font-medium">Discovery Engine:</span>{' '}
                    {implementedCount} Active Secrets / 86 Registry Entries
                  </div>
                  <div>
                    <span className="text-[var(--text)] font-medium">Sectors Synchronized:</span>{' '}
                    00 Welcome — 08 Contact
                  </div>
                </div>
              </div>

              {/* Finale Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setStage('mission')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--gold)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Sequence
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOverlay('none')}
                  className="rounded-lg bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[#080A0F] hover:bg-white"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

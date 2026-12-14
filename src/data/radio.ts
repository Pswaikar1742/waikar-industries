export interface RadioTrack {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  wave: OscillatorType;
  notes: number[];
  durationLabel: string;
}

/**
 * 9 original Web Audio API synthwave & orchestral motifs for Vice FM.
 * Authored in-repo with zero third-party copyrighted audio recordings.
 */
export const RADIO_TRACKS: RadioTrack[] = [
  {
    id: 'my-only-vice',
    title: 'My Only Vice',
    subtitle: 'Original Synthwave Motif',
    bpm: 112,
    wave: 'triangle',
    notes: [220, 261.63, 329.63, 392.0, 440, 392.0, 329.63, 293.66],
    durationLabel: '0:16',
  },
  {
    id: 'run-away-with-me',
    title: 'Run Away With Me',
    subtitle: 'Original Neon Sax-Synth',
    bpm: 120,
    wave: 'sawtooth',
    notes: [246.94, 293.66, 369.99, 440, 493.88, 440, 369.99, 293.66],
    durationLabel: '0:16',
  },
  {
    id: 'cry-for-me',
    title: 'Cry For Me',
    subtitle: 'Original Midnight Arp',
    bpm: 108,
    wave: 'triangle',
    notes: [196.0, 233.08, 293.66, 349.23, 392.0, 349.23, 293.66, 233.08],
    durationLabel: '0:16',
  },
  {
    id: 'flower-in-a-hurricane',
    title: 'Flower in a Hurricane',
    subtitle: 'Original Ambient Pulse',
    bpm: 102,
    wave: 'sine',
    notes: [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63],
    durationLabel: '0:16',
  },
  {
    id: 'odenango',
    title: 'Odenango',
    subtitle: 'Original Coastal Groove',
    bpm: 118,
    wave: 'triangle',
    notes: [220, 277.18, 329.63, 440, 329.63, 277.18, 246.94, 220],
    durationLabel: '0:16',
  },
  {
    id: 'pepas',
    title: 'Pepas',
    subtitle: 'Original High-Tempo Brass Synth',
    bpm: 128,
    wave: 'sawtooth',
    notes: [293.66, 349.23, 440, 523.25, 587.33, 523.25, 440, 349.23],
    durationLabel: '0:16',
  },
  {
    id: 'major-iqbal-entry',
    title: 'Major Iqbal Entry',
    subtitle: 'Original Tactical Theme',
    bpm: 110,
    wave: 'square',
    notes: [164.81, 196.0, 246.94, 293.66, 329.63, 293.66, 246.94, 196.0],
    durationLabel: '0:16',
  },
  {
    id: 'goty-orchestra-2026',
    title: 'Game of the Year Orchestra 2026',
    subtitle: 'Original Overture Pad',
    bpm: 96,
    wave: 'triangle',
    notes: [196.0, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66, 246.94],
    durationLabel: '0:16',
  },
  {
    id: 'orchestra-goty',
    title: 'Orchestra Game of the Year',
    subtitle: 'Original Finale Fanfare',
    bpm: 100,
    wave: 'triangle',
    notes: [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63],
    durationLabel: '0:16',
  },
];

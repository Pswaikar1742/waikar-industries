export interface RadioTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationLabel: string;
  youtubeId: string;
  officialUrl: string;
}

/**
 * Curated 9-track Vice FM playlist using authorized YouTube embeds and official listening links.
 */
export const RADIO_TRACKS: RadioTrack[] = [
  {
    id: 'my-only-vice',
    title: 'My Only Vice',
    artist: 'Justice & The Weeknd',
    album: 'Grand Theft Auto VI: Original Score',
    durationLabel: '5:00',
    youtubeId: '8HbTVEnDTAU',
    officialUrl: 'https://www.youtube.com/watch?v=8HbTVEnDTAU',
  },
  {
    id: 'run-away-with-me',
    title: 'Run Away With Me',
    artist: 'Carly Rae Jepsen',
    album: 'Emotion (Deluxe Expanded Edition)',
    durationLabel: '4:12',
    youtubeId: 'TeccAtqd5K8',
    officialUrl: 'https://www.youtube.com/watch?v=TeccAtqd5K8',
  },
  {
    id: 'cry-for-me',
    title: 'Cry For Me',
    artist: 'The Weeknd',
    album: 'Hurry Up Tomorrow',
    durationLabel: '3:44',
    youtubeId: 'wnTz65qqxI0',
    officialUrl: 'https://www.youtube.com/watch?v=wnTz65qqxI0',
  },
  {
    id: 'flower-in-a-hurricane',
    title: 'Flower In A Hurricane',
    artist: 'Justice, Tame Impala, SZA & King Gizzard',
    album: 'From GTAVI',
    durationLabel: '3:41',
    youtubeId: 'vUw0fWWWP1Y',
    officialUrl: 'https://www.youtube.com/watch?v=vUw0fWWWP1Y',
  },
  {
    id: 'odenango',
    title: 'Odnogo (Slowed)',
    artist: 'DJ BRATT',
    album: 'Odnogo (Slowed & Sped Up Edition)',
    durationLabel: '2:47',
    youtubeId: 'QCRQ-o-vWE0',
    officialUrl: 'https://www.youtube.com/watch?v=QCRQ-o-vWE0',
  },
  {
    id: 'pepas',
    title: 'Pepas',
    artist: 'Farruko',
    album: 'Pepas',
    durationLabel: '4:54',
    youtubeId: 'y8trd3gjJt0',
    officialUrl: 'https://www.youtube.com/watch?v=y8trd3gjJt0',
  },
  {
    id: 'major-iqbal-entry',
    title: 'Major Iqbal Entry',
    artist: 'RED',
    album: 'Dhurandhar (ISI Theme)',
    durationLabel: '0:23',
    youtubeId: '_DWBB9IdGK4',
    officialUrl: 'https://www.youtube.com/watch?v=_DWBB9IdGK4',
  },
  {
    id: 'goty-orchestra-2026',
    title: 'Game of the Year Orchestra 2026',
    artist: 'The Game Awards Orchestra',
    album: 'The Game Awards 2026',
    durationLabel: '3:53',
    youtubeId: '7rfORHOYT28',
    officialUrl: 'https://www.youtube.com/watch?v=7rfORHOYT28',
  },
  {
    id: 'orchestra-goty',
    title: 'Orchestra Game of the Year',
    artist: 'The Game Awards Orchestra',
    album: 'The Game Awards 2025',
    durationLabel: '3:52',
    youtubeId: 'VpMqNkRu1CA',
    officialUrl: 'https://www.youtube.com/watch?v=VpMqNkRu1CA',
  },
];

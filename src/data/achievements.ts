export interface RealAchievement {
  id: string;
  tier: 'Silver' | 'Bronze' | 'Finalist' | 'Founder';
  rank: string;
  title: string;
  event: string;
  year: string;
  detail: string;
  repoUrl?: string;
}

export const REAL_ACHIEVEMENTS: RealAchievement[] = [
  {
    id: 'supervity-2026',
    tier: 'Silver',
    rank: '2nd Place National',
    title: 'Sales Track Finale — Aegis-Verify TITAN',
    event: 'Supervity Autopilot Hackathon (Mumbai)',
    year: '2026',
    detail: '2nd Place National out of 23 finalist engineering teams in Mumbai with a 7-layer deterministic document forensic mesh.',
    repoUrl: 'https://github.com/Pswaikar1742/Aegis-Verify-Finale',
  },
  {
    id: 'codequest-2026',
    tier: 'Bronze',
    rank: '3rd Place National',
    title: 'National Engineering Podium',
    event: 'CodeQuest 2026',
    year: '2026',
    detail: 'Secured 3rd Place National in a field of 2,100+ competing applications.',
  },
  {
    id: 'codelite-2026',
    tier: 'Finalist',
    rank: 'Grand Finalist (Top 12)',
    title: 'Autonomous SRE Architecture — AegisOps',
    event: 'CodeLite 2.0 National Hackathon',
    year: '2026',
    detail: 'Selected Top 12 Grand Finalist from 400+ competing teams for real-time cloud incident detection and cockpit remediation.',
    repoUrl: 'https://github.com/Pswaikar1742/AegisOps',
  },
  {
    id: 'cdac-qml-2025',
    tier: 'Bronze',
    rank: '3rd Place National',
    title: 'Quantum Machine Learning Circuits',
    event: 'C-DAC Quantum Brain-a-thon',
    year: '2025',
    detail: 'Awarded 3rd Place National for implementing Quantum Machine Learning (QML) circuits.',
    repoUrl: 'https://github.com/Pswaikar1742/CDACsolutionPSW',
  },
  {
    id: 'bamc-founder',
    tier: 'Founder',
    rank: 'Founder & Head Maverick',
    title: 'Blackbox AI Mavericks Club',
    event: 'JNEC, MGM University',
    year: '2024',
    detail: 'Established student AI engineering community; organized Vortex, Paradox 1 & 2, and hands-on Agentic AI workshops.',
  },
];

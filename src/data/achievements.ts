export interface RealAchievement {
  id: string;
  tier: 'Silver' | 'Bronze' | 'Finalist' | 'Founder';
  rank: string;
  title: string;
  event: string;
  year: string;
  detail: string;
  repoUrl?: string;
  imageUrl?: string;
}

export const REAL_ACHIEVEMENTS: RealAchievement[] = [
  {
    id: 'supervity-2026',
    tier: 'Silver',
    rank: '2nd Place National',
    title: 'Sales Track Finale — Aegis-Nexus',
    event: 'Supervity Autopilot Hackathon (Mumbai)',
    year: '2026',
    detail:
      '2nd Place National out of 23 elite engineering teams in Mumbai for a 6-agent autonomous revenue governance command center.',
    repoUrl: 'https://github.com/Pswaikar1742',
  },
  {
    id: 'codequest-2026',
    tier: 'Bronze',
    rank: '3rd Place National',
    title: 'Aegis-Verify TITAN v3.0',
    event: 'CodeQuest 2026 (Supervity & CodeQuesters)',
    year: '2026',
    detail:
      'Secured 3rd Place National out of 2,100+ competing applications with a 7-layer neuro-symbolic document forensics mesh.',
    repoUrl: 'https://github.com/Pswaikar1742/Aegis-Verify-Finale',
    imageUrl: '/assets/images/aegis-verify-ui.webp',
  },
  {
    id: 'codelite-2026',
    tier: 'Finalist',
    rank: 'Grand Finalist (Top 12)',
    title: 'Autonomous SRE Architecture — AegisOps',
    event: 'CodeLite 2.0 National Hackathon',
    year: '2026',
    detail:
      'Selected Top 12 Grand Finalist from 400+ competing teams for real-time cloud incident detection and self-healing cockpit.',
    repoUrl: 'https://github.com/Pswaikar1742/AegisOps',
  },
  {
    id: 'cdac-qml-2025',
    tier: 'Bronze',
    rank: '3rd Place National',
    title: 'Quantum Machine Learning Circuits',
    event: 'C-DAC Quantum Brain-a-thon',
    year: '2025',
    detail:
      'Awarded 3rd Place National for implementing Quantum Machine Learning (QML) circuits and convergence simulations.',
    repoUrl: 'https://github.com/Pswaikar1742/CDACsolutionPSW',
    imageUrl: '/assets/images/qmarl-plot.webp',
  },
  {
    id: 'quantum-hacks-2026',
    tier: 'Finalist',
    rank: 'Round 1 Winner',
    title: 'AuraGate — Context-Aware Gate Security',
    event: 'Quantum Hacks 2026',
    year: '2026',
    detail:
      'Round 1 Winner for an edge-AI + omni-channel escalation platform eliminating guard typing and DND notification misses.',
    repoUrl: 'https://github.com/Pswaikar1742/auragate-core',
    imageUrl: '/assets/images/auragate-ui.webp',
  },
  {
    id: 'bamc-founder',
    tier: 'Founder',
    rank: 'Founder & Head Maverick',
    title: 'Blackbox AI Mavericks Club',
    event: 'JNEC, MGM University',
    year: '2024',
    detail:
      'Founded AI community of 32+ developers; organized Vortex, Paradox 1 & 2, and trained 50+ students in Agentic AI workshops.',
  },
];

export interface JourneyMilestone {
  id: string;
  date: string;
  title: string;
  category: 'Community' | 'Experiment' | 'Competition' | 'Engineering';
  description: string;
  lesson?: string;
  repoUrl?: string;
}

export const JOURNEY: JourneyMilestone[] = [
  {
    id: 'j-2026-11',
    date: 'Nov 2026',
    title: 'TeleDuct Capstone External Review & IEEE PuneCon Acceptances',
    category: 'Engineering',
    description:
      'Completed final-year team capstone external review (28 Nov 2026) for TeleDuct telemetry contracts, and received presentation acceptance for IEEE PuneCon 2026 Papers #30 and #32 (publication pending).',
    repoUrl: 'https://github.com/chavan-abhishek/TeleDuct-FYP-AO',
  },
  {
    id: 'j-2026-10',
    date: 'Oct 2026',
    title: 'AuditForge — OpenForge Hackathon 2026',
    category: 'Engineering',
    description:
      'Built an evidence-first MCP server security auditor with Team InnoVision, verifying runtime tool behavior against declared annotations.',
    repoUrl: 'https://github.com/Pswaikar1742/AuditForge',
  },
  {
    id: 'j-2026-04',
    date: 'Apr 2026',
    title: '2nd Place National — Supervity Autopilot Hackathon',
    category: 'Competition',
    description:
      'Built Aegis-Verify (TITAN Forensic Mesh) for the Sales Track Finale in Mumbai, placing 2nd out of 23 finalist teams.',
    repoUrl: 'https://github.com/Pswaikar1742/Aegis-Verify-Finale',
  },
  {
    id: 'j-2026-03',
    date: 'Mar 2026',
    title: 'Wings RAGBuster (V1)',
    category: 'Engineering',
    description:
      'Combined Go Fiber orchestration with Next.js + React Flow to map unfamiliar GitHub codebases into interactive dependency graphs.',
    repoUrl: 'https://github.com/Pswaikar1742/Wings_RAGBuster',
  },
  {
    id: 'j-2026-02',
    date: 'Feb 2026',
    title: 'AegisOps & OpsMedic — CodeLite 2.0 Top 12 Finalist',
    category: 'Competition',
    description:
      'Explored autonomous SRE diagnostics with OpenTelemetry (OpsMedic) and multi-agent incident remediation (AegisOps), reaching Top 12 out of 400+ teams.',
    repoUrl: 'https://github.com/Pswaikar1742/AegisOps',
  },
  {
    id: 'j-2026-01',
    date: 'Jan 2026',
    title: 'GreenScale & KubeGreen Studies',
    category: 'Engineering',
    description:
      'Evaluated KubeGreen and built GreenScale using Kubernetes + KEDA to eliminate idle GPU overhead via event-driven scale-to-zero.',
    repoUrl: 'https://github.com/Pswaikar1742/Greenscale',
  },
  {
    id: 'j-2025-10',
    date: 'Oct 2025',
    title: 'SeaQuel (SIH 2025) & StellarPledge',
    category: 'Engineering',
    description:
      'Built SeaQuel with Team SeaQuel—an offline-capable natural language interface for ARGO oceanographic NetCDF data—and a Soroban smart-contract crowdfunding prototype.',
    repoUrl: 'https://github.com/Pswaikar1742/StellarPledge',
  },
  {
    id: 'j-2025-04',
    date: 'Apr 2025',
    title: 'DOOM (1993) Python Raycaster & DAA Mind-Map Editor',
    category: 'Experiment',
    description:
      'Early systems and graphics experiments: built a Pygame raycasting engine with enemy AI and a browser mind-map editor while studying Algorithms.',
    lesson: 'Building low-level renderers and editors from scratch taught frame-budget discipline and clean state separation.',
    repoUrl: 'https://github.com/Pswaikar1742/DOOM-1993-recreation-using-Python',
  },
  {
    id: 'j-2025-03',
    date: 'Mar 2025',
    title: '3rd Place National — C-DAC Quantum Brain-a-thon',
    category: 'Competition',
    description:
      'Implemented Quantum Machine Learning circuits and secured 3rd Place National at C-DAC’s Quantum Brain-a-thon.',
    repoUrl: 'https://github.com/Pswaikar1742/CDACsolutionPSW',
  },
  {
    id: 'j-2024-02',
    date: 'Feb 2024',
    title: 'Founded Blackbox AI Mavericks Club (JNEC)',
    category: 'Community',
    description:
      'Established the student-led AI engineering community at JNEC, MGM University, launching Vortex, Paradox, and hands-on Agentic AI workshops.',
  },
];

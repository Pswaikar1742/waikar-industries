export interface NexusInitiative {
  id: string;
  title: string;
  role: string;
  organization: string;
  timeframe: string;
  description: string;
  highlights: string[];
  repoUrl?: string;
}

export const NEXUS_INITIATIVES: NexusInitiative[] = [
  {
    id: 'bamc',
    title: 'Blackbox AI Mavericks Club (JNEC)',
    role: 'Founder & Head Maverick',
    organization: 'Jawaharlal Nehru Engineering College, MGM University',
    timeframe: 'Feb 2024 – Present',
    description:
      'Student-driven AI and systems engineering community focused on practical building, peer mentorship, and technical events.',
    highlights: [
      'Organized flagship campus technical events including Vortex and Paradox (1 & 2).',
      'Delivered hands-on workshops introducing students to Agentic AI workflows and modern developer tooling.',
      'Built custom interactive web challenges (e.g., Paradox Act 2) for event participants.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/ACT2',
  },
  {
    id: 'hackathon-teams',
    title: 'Multi-Disciplinary Hackathon Engineering',
    role: 'Systems & Backend Architect',
    organization: 'Team InnoVision & National Competition Squads',
    timeframe: '2025 – 2026',
    description:
      'Collaborated across backend, frontend, and applied AI tracks under strict 24–48 hour hackathon delivery windows.',
    highlights: [
      'Supervity Autopilot Hackathon (2nd Place National, Sales Track Finale, Mumbai).',
      'CodeLite 2.0 National Hackathon (Grand Finalist Top 12 / 400+ teams).',
      'OpenForge Hackathon 2026 (Team InnoVision — AuditForge MCP Security Auditor).',
    ],
  },
];

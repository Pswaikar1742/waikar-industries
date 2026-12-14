export interface OperationRecord {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Leadership' | 'Competitive Engineering';
  summary: string;
  deliverables: string[];
}

export const OPERATIONS: OperationRecord[] = [
  {
    id: 'bamc-lead',
    role: 'Founder & Head Maverick',
    organization: 'Blackbox AI Mavericks Club — JNEC, MGM University',
    period: 'Feb 2024 – Present',
    type: 'Leadership',
    summary:
      'Founded and lead the student-driven AI and systems engineering community at Jawaharlal Nehru Engineering College.',
    deliverables: [
      'Organized flagship campus technical events including Vortex and Paradox (1 & 2).',
      'Delivered hands-on workshops on Agentic AI workflows and practical engineering tooling.',
    ],
  },
  {
    id: 'national-sprints',
    role: 'Systems & Backend Architect',
    organization: 'National Hackathon Engineering Squads (Team InnoVision & Finals)',
    period: '2025 – 2026',
    type: 'Competitive Engineering',
    summary:
      'Architected and shipped full-stack, SRE, and forensic AI prototypes under 24–48 hour national competition constraints.',
    deliverables: [
      '2nd Place National — Supervity Autopilot Hackathon (Sales Track Finale, Mumbai).',
      'Grand Finalist (Top 12 / 400+ teams) — CodeLite 2.0 National Hackathon.',
      '3rd Place National — C-DAC Quantum Brain-a-thon & CodeQuest 2026.',
    ],
  },
];

export interface OperationRecord {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Competitive Engineering';
  summary: string;
  deliverables: string[];
}

export const OPERATIONS: OperationRecord[] = [
  {
    id: 'reeba-internship',
    role: 'Founder’s Office Intern — Systems & Operations',
    organization: 'Reeba Life (RebaLife Sciences Private Limited)',
    period: 'Jul 2026 – Oct 2026',
    type: 'Internship',
    summary:
      'Built FastAPI, PostgreSQL, Redis, and Docker-backed operational workflows while coordinating directly with founders and cross-functional teams.',
    deliverables: [
      'Implemented backend workflows for lead intake, deduplication, approval-gated access, CRM integrations, and operational reporting.',
      'Delivered role-specific Control Tower workspaces and REEBA Connect B2B flows, including an outbound-dispatch pause mechanism during integration work.',
    ],
  },
  {
    id: 'bamc-lead',
    role: 'Founder & Head Maverick',
    organization: 'Blackbox AI Mavericks Club — JNEC, MGM University',
    period: 'Feb 2024 – Present',
    type: 'Leadership',
    summary:
      'Founded and lead the student-driven AI community of 32+ developers at Jawaharlal Nehru Engineering College.',
    deliverables: [
      'Organized flagship campus technical events including Vortex and Paradox (1 & 2).',
      'Conducted a full-day hands-on workshop on Agentic AI, training 50+ students in building autonomous workflows.',
    ],
  },
  {
    id: 'national-sprints',
    role: 'Lead Hackathon Architect',
    organization: 'National Hackathon Engineering Squads (Team InnoVision & Finals)',
    period: '2024 – Present',
    type: 'Competitive Engineering',
    summary:
      'Led cross-functional teams under 24–48 hour national competition constraints to architect and ship microservice and AI prototypes.',
    deliverables: [
      '2nd Place National — Supervity Autopilot Hackathon (Sales Track Finale, Mumbai).',
      '3rd Place National — CodeQuest 2026 & C-DAC Quantum Brain-a-thon 2025.',
      'Grand Finalist (Top 12 / 400+ teams) — CodeLite 2.0 National Hackathon.',
    ],
  },
];

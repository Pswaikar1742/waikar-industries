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
    role: 'Founder’s Office Intern',
    organization: 'RebaLife Sciences Private Limited (Reeba)',
    period: 'Jul 2026 – Oct 2026',
    type: 'Internship',
    summary:
      'Three-month internship working directly with founders and management across operations, technical execution, vendor coordination, and web platform delivery.',
    deliverables: [
      'Supported cross-functional execution, research, and operational workflows across active product initiatives.',
      'Delivered responsive web and operational tooling tasks while maintaining strict confidentiality over internal business data.',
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

export interface OperationRecord {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Competitive Engineering';
  verificationStatus: 'verified' | 'pending-record';
  summary: string;
  deliverables: string[];
  note?: string;
}

export const OPERATIONS: OperationRecord[] = [
  {
    id: 'reeba-life',
    role: 'Backend & Platform Engineering Intern',
    organization: 'Reeba Life',
    period: 'Verification Pending',
    type: 'Internship',
    verificationStatus: 'pending-record',
    summary:
      'Completed internship engagement covering backend systems, automation, operational tooling, and infrastructure support.',
    deliverables: [
      'Publicly shareable deliverables, exact dates, and metrics are withheld until official internship records / résumé verification are attached.',
    ],
    note: 'Per Waikar Industries Content Policy, no unverified metrics, dates, or confidential client details are published.',
  },
  {
    id: 'bamc-lead',
    role: 'Founder & Head Maverick',
    organization: 'Blackbox AI Mavericks Club (JNEC)',
    period: 'Feb 2024 – Present',
    type: 'Leadership',
    verificationStatus: 'verified',
    summary:
      'Founded and lead the student AI engineering community at Jawaharlal Nehru Engineering College, MGM University.',
    deliverables: [
      'Organized technical events including Vortex and Paradox (1 & 2).',
      'Conducted hands-on workshops on Agentic AI and practical engineering workflows for JNEC students.',
    ],
  },
];

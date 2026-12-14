export interface ProfileData {
  name: string;
  alias: string;
  brand: string;
  tagline: string;
  summary: string;
  education: {
    degree: string;
    minor: string;
    institution: string;
    university: string;
    expectedGraduation: string;
  };
  interests: string[];
  links: {
    github: string;
    linkedin: string;
    email: string;
    resumeUrl: string | null;
    technicalResumeUrl: string | null;
    resumeNote: string;
  };
  photoUrl: string | null;
}

export const PROFILE: ProfileData = {
  name: 'Prathmesh Suresh Waikar',
  alias: 'The Architect',
  brand: 'Waikar Industries',
  tagline: 'Cloud-Native Systems, Backend Engineering & Applied AI',
  summary:
    'Computer Science undergraduate at JNEC, MGM University building Kubernetes autoscalers, autonomous SRE tooling, multi-agent code intelligence, and deterministic forensic pipelines.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering (Honours with Research)',
    minor: 'Minor in IoT • Semester 8',
    institution: 'Jawaharlal Nehru Engineering College (JNEC)',
    university: 'MGM University, Chhatrapati Sambhajinagar',
    expectedGraduation: 'May 2027',
  },
  interests: [
    'Software Engineering',
    'Backend Engineering',
    'Platform Engineering',
    'SRE',
    'DevOps',
    'AI Infrastructure',
    'Applied AI',
  ],
  links: {
    github: 'https://github.com/Pswaikar1742',
    linkedin: 'https://linkedin.com/in/prathmesh-waikar',
    email: 'pswaikar1742@gmail.com',
    resumeUrl: '/Prathmesh_Waikar_Resume.pdf',
    technicalResumeUrl: '/Prathmesh_Waikar_Technical_Resume.pdf',
    resumeNote: 'December 2026 Public Résumé (1 page) & Public Technical Master Résumé (2 pages).',
  },
  photoUrl: null,
};

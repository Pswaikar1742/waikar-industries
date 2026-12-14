export interface CodexEntry {
  id: string;
  title: string;
  kind:
    | 'Published Book'
    | 'Technical Handbook'
    | 'Accepted Paper (Pending Publication)'
    | 'Technical Study'
    | 'Interactive Presentation'
    | 'Quantum Experiment';
  year: string;
  summary: string;
  topics: string[];
  repoUrl: string;
  downloadUrl?: string;
}

export const CODEX_ENTRIES: CodexEntry[] = [
  {
    id: 'daccs-codex-book',
    title: 'THE DAACCS CODEX — The Engineer’s Field Manual for the AI Era',
    kind: 'Published Book',
    year: '2026',
    summary:
      '27-page technical field manual authored by Prathmesh Suresh Waikar (First Edition, 2026) covering Agentic AI, RAG, Vector Databases, MCP, Function Calling, Agentic Security & Governance, and DevOps/Infrastructure.',
    topics: ['Agentic AI', 'MCP', 'RAG', 'DevOps & Infrastructure', '27 Pages'],
    repoUrl: 'https://github.com/Pswaikar1742',
    downloadUrl: '/DACCS_Codex_Book.pdf',
  },
  {
    id: 'systems-model-handbook',
    title: 'The Systems & Model Intelligence Handbook',
    kind: 'Technical Handbook',
    year: 'Nov 2026',
    summary:
      '18-module engineering reference spanning neural-network mathematics, Transformer Q/K/V mechanics, GPU serving physics, Linux/Kubernetes, eBPF/OpenTelemetry SRE, and AI infrastructure governance.',
    topics: ['Transformers', 'GPU Serving', 'Kubernetes', 'eBPF / OTel', '18 Modules'],
    repoUrl: 'https://github.com/Pswaikar1742',
  },
  {
    id: 'punecon-30',
    title: 'IEEE PuneCon 2026 Paper #30 — Enterprise Agentic AI Architectural Bottlenecks',
    kind: 'Accepted Paper (Pending Publication)',
    year: '2026',
    summary:
      'Accepted for presentation at IEEE PuneCon 2026. Analyzes architectural bottlenecks and governance patterns in enterprise multi-agent workflows. Presentation accepted; publication pending.',
    topics: ['Agentic AI', 'IEEE PuneCon 2026', 'Architecture', 'Accepted for Presentation'],
    repoUrl: 'https://github.com/Sytrax1742/Aegis-Nexus',
  },
  {
    id: 'punecon-32',
    title: 'IEEE PuneCon 2026 Paper #32 — Deterministic Oceanographic NetCDF Analysis (SeaQuel)',
    kind: 'Accepted Paper (Pending Publication)',
    year: '2026',
    summary:
      'Accepted for presentation at IEEE PuneCon 2026. Evaluates neuro-symbolic query planning and read-only SQLite execution for ARGO float datasets. Presentation accepted; publication pending.',
    topics: ['SeaQuel', 'IEEE PuneCon 2026', 'NetCDF', 'Accepted for Presentation'],
    repoUrl: 'https://github.com/Pswaikar1742/SeaQuel',
  },
  {
    id: 'kubegreen-study',
    title: 'KubeGreen Practical Evaluation',
    kind: 'Technical Study',
    year: 'Jan 2026',
    summary:
      'Hands-on exploration and implementation of KubeGreen to evaluate Kubernetes workload sleep/wake scheduling before building GreenScale.',
    topics: ['Kubernetes', 'KubeGreen', 'Energy Efficiency', 'Autoscaling'],
    repoUrl: 'https://github.com/Pswaikar1742/KubeGreen',
  },
  {
    id: 'cdac-qml-study',
    title: 'Quantum Machine Learning Circuit Study',
    kind: 'Quantum Experiment',
    year: 'Mar 2025',
    summary:
      'Completed QML circuit implementation submitted for C-DAC Quantum Brain-a-thon (3rd Place National).',
    topics: ['Python', 'Quantum Machine Learning', 'Variational Circuits'],
    repoUrl: 'https://github.com/Pswaikar1742/CDACsolutionPSW',
  },
  {
    id: 'cpp-float-literals',
    title: 'C++ Float Type Literals — Interactive Deck',
    kind: 'Interactive Presentation',
    year: 'Apr 2025',
    summary:
      'Reveal.js technical presentation breaking down IEEE-754 floating-point literal suffixes, precision traps, and implicit conversions in C++.',
    topics: ['C++', 'IEEE-754', 'Reveal.js', 'Systems Fundamentals'],
    repoUrl: 'https://github.com/Pswaikar1742/cpp-float-type-literals',
  },
  {
    id: 'map-in-cpp',
    title: 'Associative Containers (`std::map`) in C++',
    kind: 'Interactive Presentation',
    year: 'Apr 2025',
    summary:
      'Visual presentation explaining red-black tree ordering, lookup complexity, and practical usage of `std::map` in C++.',
    topics: ['C++', 'Data Structures', 'STL'],
    repoUrl: 'https://github.com/Pswaikar1742/map-in-cpp',
  },
];

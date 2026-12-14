export interface LoadoutCategory {
  id: string;
  label: string;
  items: {
    name: string;
    demonstratedIn: string[];
  }[];
}

export const LOADOUT: LoadoutCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    items: [
      { name: 'Python', demonstratedIn: ['GreenScale', 'OpsMedic', 'Aegis-Verify', 'AuditForge', 'SeaQuel'] },
      { name: 'TypeScript / JavaScript', demonstratedIn: ['Wings RAGBuster', 'AegisOps', 'StellarPledge', 'Portfolio'] },
      { name: 'Go', demonstratedIn: ['Wings RAGBuster (Fiber Gateway)'] },
      { name: 'C++ / Java', demonstratedIn: ['C++ Systems Studies', 'Academic Labs'] },
      { name: 'Rust (Soroban)', demonstratedIn: ['StellarPledge'] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Engineering',
    items: [
      { name: 'FastAPI & Python Services', demonstratedIn: ['Aegis-Verify', 'OpsMedic', 'AegiSpace'] },
      { name: 'Go Fiber & SSE Streaming', demonstratedIn: ['Wings RAGBuster'] },
      { name: 'REST & WebSocket Pipelines', demonstratedIn: ['AegisOps', 'Wings RAGBuster'] },
      { name: 'MCP SDK v2 Security Probing', demonstratedIn: ['AuditForge'] },
    ],
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & SRE',
    items: [
      { name: 'Kubernetes & KEDA', demonstratedIn: ['GreenScale', 'KubeGreen'] },
      { name: 'Docker & Docker Compose', demonstratedIn: ['Wings RAGBuster', 'GreenScale'] },
      { name: 'OpenTelemetry (Metrics/Traces/Logs)', demonstratedIn: ['OpsMedic', 'TeleDuct'] },
      { name: 'Vercel Edge / Static Deployments', demonstratedIn: ['AegisOps', 'Aegis-Verify', 'Portfolio'] },
    ],
  },
  {
    id: 'applied-ai',
    label: 'Applied AI',
    items: [
      { name: 'Multi-Agent Orchestration', demonstratedIn: ['AegisOps', 'OpsMedic'] },
      { name: 'Deterministic + LLM Hybrid Pipelines', demonstratedIn: ['Aegis-Verify TITAN', 'SeaQuel', 'Wings RAGBuster'] },
      { name: 'MCP Behavioral Auditing', demonstratedIn: ['AuditForge'] },
      { name: 'Quantum ML Circuits', demonstratedIn: ['C-DAC Quantum Brain-a-thon'] },
    ],
  },
  {
    id: 'data',
    label: 'Data Engineering',
    items: [
      { name: 'Dependency Graph Extraction', demonstratedIn: ['Wings RAGBuster'] },
      { name: 'Forensic Document & Pixel Sieves', demonstratedIn: ['Aegis-Verify', 'Aegis-Guard'] },
      { name: 'NetCDF / SQLite / ChromaDB Pipelines', demonstratedIn: ['SeaQuel'] },
      { name: 'Supabase / PostgreSQL', demonstratedIn: ['AegiSpace'] },
    ],
  },
  {
    id: 'tooling',
    label: 'Development Tooling',
    items: [
      { name: 'React, Next.js, Vite, Tailwind CSS', demonstratedIn: ['Wings RAGBuster', 'AegisOps', 'Portfolio'] },
      { name: 'Pytest & Automated Verification', demonstratedIn: ['AuditForge'] },
      { name: 'Git, GitHub Actions & Linux', demonstratedIn: ['All Repositories'] },
      { name: 'Playwright E2E Testing', demonstratedIn: ['Portfolio QA'] },
    ],
  },
];

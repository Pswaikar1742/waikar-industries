export interface ProjectCaseStudy {
  id: string;
  code: string;
  name: string;
  tagline: string;
  classification: 'Flagship Prototype' | 'Hackathon Prototype' | 'Completed Build';
  timeframe: string;
  problem: string;
  context: string;
  contribution: string;
  architecture: string[];
  stack: string[];
  results: string[];
  limitations: string[];
  lessons: string[];
  repoUrl: string;
  liveUrl?: string;
  demoUrl?: string;
  culturalSignal?: {
    title: string;
    note: string;
  };
  featured: boolean;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'greenscale',
    code: 'PRJ-01',
    name: 'GreenScale',
    tagline: 'Event-Driven Scale-to-Zero Autoscaler for AI/ML Workloads on Kubernetes',
    classification: 'Flagship Prototype',
    timeframe: 'Jan 2026 – Feb 2026',
    problem:
      'GPU and AI/ML inference pods on Kubernetes often remain idle between bursts, incurring unnecessary compute cost and energy waste.',
    context:
      'Built as a cloud-native platform engineering prototype exploring KEDA-driven scale-to-zero patterns for bursty AI/ML workloads.',
    contribution:
      'Designed and implemented the event-driven autoscaling manifests, Python workload/controller scripts, and one-command local demonstration runner.',
    architecture: [
      'Event source / queue metric triggers monitored by KEDA ScaledObject',
      'Scale-to-zero pod lifecycle controller for inference deployments',
      'Local Streamlit telemetry dashboard (port 8501) launched via scripts/run-greenscale.sh',
    ],
    stack: ['Python', 'Kubernetes', 'KEDA', 'Docker', 'Streamlit'],
    results: [
      'Completed working local Kubernetes + KEDA scale-to-zero prototype with recorded demo video and presentation deck.',
      'Demonstrates automated pod scale-down on idle queues and scale-up on incoming workload events.',
    ],
    limitations: [
      'Prototype validated in local/single-cluster environments rather than multi-tenant production GPU fleets.',
      'Cold-start latency depends on container image pull and model weight initialization times.',
    ],
    lessons: [
      'Event-driven autoscaling requires pairing KEDA triggers with aggressive image-caching or pre-warmed node pools to keep cold starts predictable.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/Greenscale',
    culturalSignal: {
      title: 'StarCraft Resource Macro & Dr. Stone First Principles',
      note: 'Balancing idle GPU upkeep against burst demand mirrors macro resource allocation—never mine or power units you cannot immediately field.',
    },
    featured: true,
  },
  {
    id: 'ragbuster',
    code: 'PRJ-02',
    name: 'Wings RAGBuster (V1)',
    tagline: 'AI-Powered Codebase Intelligence Agent for Rapid Repository Onboarding',
    classification: 'Flagship Prototype',
    timeframe: 'Mar 2026',
    problem:
      'Onboarding onto large, unfamiliar GitHub repositories requires hours of manual traversal to locate entry points, module boundaries, and dependency graphs.',
    context:
      'Developed as a multi-service developer tooling prototype with Docker Compose orchestration.',
    contribution:
      'Architected and implemented the Go Fiber API gateway, Next.js + React Flow visualization frontend, and structured analysis pipeline (`M1`–`M3`, `B1`–`B3`).',
    architecture: [
      'Next.js + React Flow frontend for interactive dependency graph exploration and live SSE updates',
      'Go Fiber gateway (`gateway-go`) handling `/api/analyze?url=...` orchestration and streaming',
      'Structured extraction stages: [M1] module map, [M2] entry/startup path, [M3] dependency graph, [B1–B3] critical files & flow narrative',
    ],
    stack: ['TypeScript', 'Next.js', 'React Flow', 'Go', 'Fiber', 'Docker Compose'],
    results: [
      'Completed V1 end-to-end Docker Compose stack analyzing public GitHub repositories via single API call.',
    ],
    limitations: [
      'V1 prototype focused on static/structural extraction; massive monorepos can hit token or traversal limits.',
    ],
    lessons: [
      'Separating fast deterministic AST/file-tree parsing in Go from LLM summarization keeps latency and cost bounded.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/Wings_RAGBuster',
    culturalSignal: {
      title: 'Batman Detective Mode & Assassin’s Creed Eagle Vision',
      note: 'Surfacing hidden entry points and dependency edges turns an opaque directory tree into a readable tactical schematic.',
    },
    featured: true,
  },
  {
    id: 'aegis-verify',
    code: 'PRJ-03',
    name: 'Aegis-Verify (TITAN Forensic Mesh)',
    tagline: '7-Layer Deterministic & Explainable Document Forensic Triage Pipeline',
    classification: 'Hackathon Prototype',
    timeframe: 'Apr 2026',
    problem:
      'Automated document verification often relies on opaque black-box LLM judgments that cannot be audited by compliance reviewers.',
    context:
      'Built for the Supervity Autopilot Hackathon (Sales Track Finale, Mumbai), securing 2nd Place National out of 23 finalist teams.',
    contribution:
      'Co-architected the 7-layer TITAN deterministic sieve pipeline and explainable `ForensicAutopsy` scoring engine.',
    architecture: [
      'Metadata_Sieve & Visual_Sieve for PDF/XMP inspection and pixel tampering heuristics',
      'Geometric_Sieve & Jigsaw_Sieve for logo/stamp alignment and OSINT entity checks',
      'Math_Sieve & Clinical_Sieve for arithmetic and domain consistency validation',
      'Governor_Sieve deterministic aggregator emitting auditable findings, deductions, verdict, and Trust Score (0–100)',
    ],
    stack: ['Python', 'FastAPI', 'OpenCV / PIL', 'OSINT Heuristics', 'Vercel'],
    results: [
      '2nd Place National at Supervity Autopilot Hackathon (Sales Track Finale, Mumbai).',
      'Produces deterministic, line-by-line deduction traces for PDF/PNG/JPG specimens.',
    ],
    limitations: [
      'Hackathon finale prototype; heuristic thresholds require domain calibration before regulated production deployment.',
    ],
    lessons: [
      'Combining deterministic arithmetic/metadata sieves with low-temperature model checks beats pure LLM classification on auditability.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/Aegis-Verify-Finale',
    liveUrl: 'https://aegis-verify-finale.vercel.app',
    featured: true,
  },
  {
    id: 'aegisops',
    code: 'PRJ-04',
    name: 'AegisOps',
    tagline: 'Autonomous Multi-Agent Cloud Incident Detection, Diagnosis & Remediation Cockpit',
    classification: 'Hackathon Prototype',
    timeframe: 'Feb 2026',
    problem:
      'Cloud-native incidents generate noisy telemetry across logs, metrics, and traces, delaying root-cause identification during outages.',
    context:
      'Built for the CodeLite 2.0 National Hackathon, reaching Grand Finalist (Top 12 out of 400+ competing teams).',
    contribution:
      'Built the React + Vite operational cockpit UI (`aegis_cockpit`), WebSocket telemetry stream integration, and multi-agent incident workflow.',
    architecture: [
      'Real-time WebSocket event bus streaming simulated/observed incident telemetry',
      'Multi-agent triage pipeline for detection, root-cause diagnosis, and remediation proposals',
      'React + Vite cockpit dashboard for operator visibility and approval',
    ],
    stack: ['JavaScript', 'React', 'Vite', 'WebSockets', 'Multi-Agent AI', 'Vercel'],
    results: [
      'CodeLite 2.0 National Hackathon Grand Finalist (Top 12 / 400+ teams).',
      'Deployed live frontend cockpit on Vercel.',
    ],
    limitations: [
      'Hackathon prototype; remediation actions must remain human-approved in production environments.',
    ],
    lessons: [
      'Autonomous SRE tooling needs strict guardrails and clear operator-in-the-loop checkpoints.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/AegisOps',
    liveUrl: 'https://aegis-ops-5wig.vercel.app',
    culturalSignal: {
      title: 'Dark Souls Bonfire & Failure Loops',
      note: 'Every incident is a checkpoint: observe the pattern, diagnose why the run failed, and harden the system before the next attempt.',
    },
    featured: true,
  },
  {
    id: 'opsmedic',
    code: 'PRJ-05',
    name: 'OpsMedic',
    tagline: 'Autonomous SRE Agent on a Perceive-Reason-Act OpenTelemetry Loop',
    classification: 'Completed Build',
    timeframe: 'Feb 2026',
    problem:
      'Service degradation (memory leaks, P99 latency spikes) often escalates into full outages before manual alerts are triaged.',
    context:
      'Standalone Python SRE agent prototype exploring OpenTelemetry-driven SLO breach detection and structured LLM diagnosis.',
    contribution:
      'Implemented the Perceive-Reason-Act loop ingesting OpenTelemetry metrics, traces, and logs into structured JSON remediation recommendations.',
    architecture: [
      'Perceive: OpenTelemetry watcher for SLO breaches (e.g., Memory > 90% for 120s, P99 > 1.5s for 60s)',
      'Reason: LLM diagnosis over correlated metric trends, trace IDs, and log snippets',
      'Act: Structured JSON output recommending RESTART, SCALE_OUT, or ROLLBACK',
    ],
    stack: ['Python', 'OpenTelemetry', 'LLM Structured Output', 'SRE'],
    results: [
      'Completed working Perceive-Reason-Act SRE diagnostic prototype.',
    ],
    limitations: [
      'Designed as a focused SRE diagnostic prototype; destructive cluster actions require policy gating.',
    ],
    lessons: [
      'Correlating trace IDs with metric windows dramatically reduces hallucinated root causes compared to raw log dumps.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/OpsMedic',
    featured: true,
  },
  {
    id: 'auditforge',
    code: 'PRJ-06',
    name: 'AuditForge',
    tagline: 'Evidence-First MCP Server Security Auditor',
    classification: 'Hackathon Prototype',
    timeframe: 'Oct 2026',
    problem:
      'Model Context Protocol (MCP) servers expose local files, databases, and APIs to LLMs, yet clients often blindly trust tool docstrings and `readOnlyHint` annotations.',
    context:
      'Built with Team InnoVision for OpenForge Hackathon 2026 (Track 1 Open Weight AI, PS02: MCP Server Security Auditor).',
    contribution:
      'Contributed to the behavioral auditing architecture and verification suite under Team InnoVision.',
    architecture: [
      'Behavioral probing against live MCP SDK v2 tool endpoints rather than trusting static metadata',
      'Evidence-first audit report generation with zero mocked test results',
      'Automated pytest suite (178 passing tests reported in repository badge)',
    ],
    stack: ['Python 3.11+', 'MCP SDK v2', 'Pytest', 'Security Auditing'],
    results: [
      'Completed hackathon prototype with Apache-2.0 license and 178-test verification suite.',
    ],
    limitations: [
      'Team hackathon build; coverage is bounded by the audited MCP tool threat patterns.',
    ],
    lessons: [
      'Never trust self-declared tool capability hints—verify runtime side effects empirically.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/AuditForge',
    featured: true,
  },
  {
    id: 'drishti',
    code: 'PRJ-07',
    name: 'Project Drishti',
    tagline: 'AI-Powered UFDR Forensic Analysis Tool with Hybrid Intelligence Architecture',
    classification: 'Hackathon Prototype',
    timeframe: 'Oct 2025',
    problem:
      'Universal Forensic Extraction Device Reports (UFDR) are massive and heterogeneous, slowing down manual investigation by non-technical officers.',
    context:
      'Smart India Hackathon (SIH25198) prototype.',
    contribution:
      'Designed the hybrid intelligence conversational query workflow for structured forensic extraction.',
    architecture: [
      'Hybrid query router separating deterministic forensic lookups from natural-language synthesis',
    ],
    stack: ['Python', 'Applied AI', 'Forensic Data Parsing'],
    results: [
      'Completed SIH25198 prototype repository.',
    ],
    limitations: [
      'Marked explicitly as prototype; tested on sample/synthetic forensic structures.',
    ],
    lessons: [
      'Investigative tools must prioritize deterministic evidence citations over fluent summaries.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/Drishti',
    featured: false,
  },
  {
    id: 'stellarpledge',
    code: 'PRJ-08',
    name: 'StellarPledge',
    tagline: 'Automated Creator Crowdfunding Protocol on Stellar Soroban Testnet',
    classification: 'Hackathon Prototype',
    timeframe: 'Oct 2025',
    problem:
      'Traditional crowdfunding platforms charge 5–10% fees and rely on manual reward fulfillment.',
    context:
      'Built for the Stellar Build-a-thon on Stellar Testnet.',
    contribution:
      'Built React 19 frontend integration and Soroban smart contract escrow/perk automation.',
    architecture: [
      'Soroban smart contract escrow on Stellar Testnet',
      'React 19 web client for campaign creation and automated perk distribution',
    ],
    stack: ['React 19', 'JavaScript', 'Rust / Soroban', 'Stellar Testnet'],
    results: [
      'Completed functional testnet prototype for Stellar Build-a-thon.',
    ],
    limitations: [
      'Deployed to Stellar Testnet only; not audited for mainnet financial custody.',
    ],
    lessons: [
      'Deterministic smart-contract state machines simplify milestone-based perk releases.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/StellarPledge',
    featured: false,
  },
];

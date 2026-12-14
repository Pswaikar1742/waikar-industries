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
    featured: false,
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
      'Built for CodeQuest 2026 by Supervity & CodeQuesters, securing 3rd Place National out of 2,100+ competing applications.',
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
      '3rd Place National at CodeQuest 2026 (2,100+ competing applications).',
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
      'Early standalone Python SRE prototype preceding the AegisOps multi-agent cockpit, exploring OpenTelemetry-driven SLO breach detection.',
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
    id: 'seaquel',
    code: 'PRJ-07',
    name: 'SeaQuel',
    tagline: 'Natural Language Interface for ARGO Oceanographic Float Data with Local AI',
    classification: 'Completed Build',
    timeframe: 'Oct 2025 – Dec 2026',
    problem:
      'Oceanographic ARGO float NetCDF datasets (thousands of profiles) require specialized scientific tooling and SQL expertise to query and visualize.',
    context:
      'Built for Smart India Hackathon 2025 by Team SeaQuel and hardened on branch `punecon2026-demo` with a deterministic `seaquel_core` pipeline.',
    contribution:
      'Engineered the deterministic `QueryPlan` compiler, read-only SQLite execution guardrails, NetCDF ingestion pipeline, and Streamlit + Plotly scientific interface.',
    architecture: [
      'Deterministic QueryPlan parser (with optional Qwen2.5-Coder 7B via Ollama) validated by `validate_query_plan()`',
      'Parameterized `compile_plan_to_sql()` executing against read-only SQLite (`PRAGMA query_only=ON`, 10s timeout) + query result cache',
      'ChromaDB `oceanography_knowledge` retrieval + Plotly T/S vs. reversed `dbar` pressure & `scatter_geo` float maps',
    ],
    stack: ['Python', 'Streamlit', 'SQLite', 'Ollama (Qwen2.5-Coder 7B)', 'ChromaDB', 'Plotly', 'xarray'],
    results: [
      '42/42 unit, integration, and Paper #32 benchmark tests passing (12/12 structured execution, 8/8 paraphrase probes, 5/5 retrieval, 4/4 hybrid evidence).',
      'Streamlit UI end-to-end smoke test passing (`HTTP 200`, deterministic `15.8430 °C` verification).',
    ],
    limitations: [
      'Local SQLite snapshot bounds queryable WMO floats and date ranges to ingested NetCDF datasets.',
    ],
    lessons: [
      'Constraining natural language into a frozen, schema-validated `QueryPlan` over read-only SQLite (`PRAGMA query_only=ON`, 10s timeout) significantly reduces arbitrary SQL risks across the 42-case test suite.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/SeaQuel',
    featured: true,
  },
  {
    id: 'auragate',
    code: 'PRJ-09',
    name: 'AuraGate',
    tagline: 'Context-Aware, Zero-Friction Visitor & Resident Gate Security Platform',
    classification: 'Hackathon Prototype',
    timeframe: 'Apr 2026',
    problem:
      'Traditional gated-community logbooks suffer from guard typing errors, delivery-gate bottlenecks, and missed notifications when residents have DND enabled.',
    context:
      'Round 1 Winner at Quantum Hacks 2026; full-stack prototype with Next.js analytics dashboard and FastAPI backend.',
    contribution:
      'Architected the 4-pillar escalation pipeline (Edge OCR, Voice-First Guard UI, Omni-Channel IVR escalation, and TOTP QR anti-spoofing).',
    architecture: [
      'MediaPipe & Tesseract.js edge recognition for delivery-agent vs. visitor friction tiers',
      'Go WebSockets + Redis timer + Twilio IVR escalation for DND bypass',
      'Next.js admin analytics & FastAPI backend with Neo4j anomaly detection',
    ],
    stack: ['TypeScript', 'Next.js', 'Python', 'FastAPI', 'Neo4j', 'Redis', 'Twilio'],
    results: [
      'Round 1 Winner at Quantum Hacks 2026.',
      'Completed multi-screen UI prototype and system architecture.',
    ],
    limitations: [
      'PoC prototype; camera verification simulated in local demo environment.',
    ],
    lessons: [
      'Designing tiered friction (OCR for frequent deliveries vs. liveness for unknown visitors) prevents gate bottlenecks.',
    ],
    repoUrl: 'https://github.com/Pswaikar1742/auragate-core',
    liveUrl: 'https://auragate-core.vercel.app',
    featured: false,
  },
  {
    id: 'aegis-nexus',
    code: 'PRJ-10',
    name: 'Aegis-Nexus',
    tagline: '6-Agent Autonomous Revenue Governance Command Center',
    classification: 'Hackathon Prototype',
    timeframe: 'May 2026',
    problem:
      'B2B sales pipelines suffer from fragmented CRM handoffs, unverified compliance clauses, and manual proposal bottlenecks.',
    context:
      'Built for the Supervity Autopilot Hackathon (Sales Track Finale, Mumbai), winning 2nd Place National out of 23 elite teams.',
    contribution:
      'Architected the client-side AgentMesh orchestrator coordinating 6 specialized workflows with human-in-the-loop VP margin override.',
    architecture: [
      'RAG Ingestion Ops -> LeadIntel Agent -> PolicyGuard Compliance Agent',
      'VP Override Console halting non-compliant deals for human approval',
      'Parallel execution layer for CRM Sync, OneDrive Doc Ops, and Slack Comms',
    ],
    stack: ['Python', 'FastAPI', 'Next.js 15', 'React 19', 'Supervity AI', 'Docker Compose'],
    results: [
      '2nd Place National at Supervity Autopilot Hackathon Finale in Mumbai (out of 23 teams).',
    ],
    limitations: [
      'Hackathon finale prototype; external CRM/OneDrive connectors require tenant OAuth credentials.',
    ],
    lessons: [
      'Explicit human-in-the-loop override gates make multi-agent revenue automation auditable for enterprise reviewers.',
    ],
    repoUrl: 'https://github.com/Sytrax1742/Aegis-Nexus',
    featured: true,
  },
  {
    id: 'teleduct',
    code: 'PRJ-11',
    name: 'TeleDuct',
    tagline: 'Cross-Layer Agent & Inference Telemetry Foundation (Completed Team Capstone)',
    classification: 'Completed Build',
    timeframe: 'Jun 2026 – Nov 2026',
    problem:
      'Conventional agent observability tools stop at the post-sampling API boundary, leaving inference-runtime and device-level bottlenecks invisible.',
    context:
      'Final-year B.Tech team capstone (`TeleDuct-FYP-AO`); completed external review on 28 Nov 2026.',
    contribution:
      'Co-authored foundational telemetry contracts, trace/span identifiers, and offline validation tests while documenting strict attribution boundaries.',
    architecture: [
      'Application/Agent trace & span identifier propagation contract',
      'Telemetry schema & OpenTelemetry-aligned collector contract for inference-runtime and device signals',
      'Offline Python `unittest` validation suite verifying contract invariants',
    ],
    stack: ['Python', 'OpenTelemetry Concepts', 'Telemetry Contracts', 'unittest'],
    results: [
      'Completed final-year capstone external review on 28 Nov 2026.',
      'Delivered verified telemetry contract foundation and offline test suite.',
    ],
    limitations: [
      'Foundation v0.1 validates telemetry contracts and offline tests; does not claim per-request CUDA causality or energy accounting.',
    ],
    lessons: [
      'Explicitly separating shared-device telemetry from per-request causal claims keeps system observability scientifically honest.',
    ],
    repoUrl: 'https://github.com/chavan-abhishek/TeleDuct-FYP-AO',
    featured: true,
  },
];

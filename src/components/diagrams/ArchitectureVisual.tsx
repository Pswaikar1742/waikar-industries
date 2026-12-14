import React from 'react';

interface ArchitectureVisualProps {
  projectId: string;
  projectName: string;
}

export const ArchitectureVisual: React.FC<ArchitectureVisualProps> = ({
  projectId,
  projectName,
}) => {
  if (projectId === 'seaquel') {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#0B0E15] aspect-[16/10] shadow-2xl">
        <img
          src="/assets/images/seaquel-ui.webp"
          alt="SeaQuel live Streamlit oceanographic analysis interface"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--grid)]">
          Live App Capture // 2,553 ARGO Profiles • 42/42 Tests
        </span>
      </div>
    );
  }

  if (projectId === 'auragate') {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#0B0E15] aspect-[16/10] shadow-2xl">
        <img
          src="/assets/images/auragate-ui.webp"
          alt="AuraGate guest verification interface"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--vice)]">
          UI Capture // Quantum Hacks 2026 Round 1 Winner
        </span>
      </div>
    );
  }

  if (projectId === 'aegis-verify') {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#0B0E15] aspect-[16/10] shadow-2xl">
        <img
          src="/assets/images/aegis-verify-ui.webp"
          alt="Aegis-Verify TITAN Forensic Console v3.0 live deployment interface"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--gold)]">
          Live Deployment Capture // aegis-verify-finale.vercel.app
        </span>
      </div>
    );
  }

  if (projectId === 'auditforge') {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#0B0E15] aspect-[16/10] shadow-2xl">
        <img
          src="/assets/images/auditforge-ui.webp"
          alt="AuditForge MCP Security Auditor dashboard"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--grid)]">
          Dashboard Capture // Pswaikar1742/AuditForge (178 Tests)
        </span>
      </div>
    );
  }

  if (projectId === 'ragbuster') {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#0B0E15] aspect-[16/10] shadow-2xl">
        <img
          src="/assets/images/ragbuster-arch.webp"
          alt="Wings RAGBuster V1 system architecture diagram"
          loading="lazy"
          className="h-full w-full object-contain bg-[#0D1117] p-3"
        />
        <span className="absolute bottom-3 left-4 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--grid)]">
          Repository Architecture // Pswaikar1742/Wings_RAGBuster
        </span>
      </div>
    );
  }

  // Bespoke technical architecture schematics for CLI / Backend / SRE prototypes
  const schematics: Record<
    string,
    { subtitle: string; nodes: { label: string; sub: string; accent: string }[] }
  > = {
    greenscale: {
      subtitle: 'KEDA Event-Driven Scale-to-Zero Pipeline',
      nodes: [
        { label: 'Queue / Event', sub: 'Burst Trigger', accent: '#FF9955' },
        { label: 'KEDA ScaledObject', sub: '0 ↔ N Replicas', accent: '#00E5FF' },
        { label: 'GPU Inference Pod', sub: 'Kubernetes', accent: '#FF4FA3' },
        { label: 'Streamlit UI', sub: 'Port 8501', accent: '#D4B477' },
      ],
    },
    aegisops: {
      subtitle: 'Autonomous Multi-Agent Incident Cockpit',
      nodes: [
        { label: 'Cloud Telemetry', sub: 'WebSocket Bus', accent: '#00E5FF' },
        { label: 'Triage Agents', sub: 'Detect & Diagnose', accent: '#FF4FA3' },
        { label: 'Remediation Plan', sub: 'Operator Gate', accent: '#FF9955' },
        { label: 'Aegis Cockpit', sub: 'React + Vite', accent: '#D4B477' },
      ],
    },
    opsmedic: {
      subtitle: 'OpenTelemetry Perceive-Reason-Act Loop',
      nodes: [
        { label: 'Perceive', sub: 'OTel Metrics & Traces', accent: '#00E5FF' },
        { label: 'SLO Watcher', sub: 'Mem >90% / P99 >1.5s', accent: '#FF9955' },
        { label: 'Reason', sub: 'LLM Senior SRE', accent: '#FF4FA3' },
        { label: 'Act (JSON)', sub: 'RESTART / SCALE_OUT', accent: '#D4B477' },
      ],
    },
    auditforge: {
      subtitle: 'Evidence-First MCP Security Auditor (178 Tests)',
      nodes: [
        { label: 'MCP Server', sub: 'Tool Surface', accent: '#FF9955' },
        { label: 'Behavioral Probe', sub: 'MCP SDK v2', accent: '#00E5FF' },
        { label: 'Policy Diff', sub: 'Hint vs Side-Effect', accent: '#FF4FA3' },
        { label: 'Audit Evidence', sub: 'Zero-Mock Report', accent: '#D4B477' },
      ],
    },
    seaquel: {
      subtitle: 'Deterministic NL-to-SQL & ARGO NetCDF Pipeline (42/42 Tests)',
      nodes: [
        { label: 'QueryPlan', sub: 'Qwen2.5 / Parser', accent: '#00E5FF' },
        { label: 'SQL Compiler', sub: 'SELECT-Only Guard', accent: '#FF9955' },
        { label: 'SQLite (ro)', sub: 'ARGO Profiles', accent: '#FF4FA3' },
        { label: 'Plotly + Chroma', sub: 'T/S & Evidence', accent: '#D4B477' },
      ],
    },
    teleduct: {
      subtitle: 'Cross-Layer Telemetry Contract Foundation (Capstone)',
      nodes: [
        { label: 'Agent Spans', sub: 'TraceId / SpanId', accent: '#00E5FF' },
        { label: 'OTel Contract', sub: 'Cross-Layer Schema', accent: '#FF9955' },
        { label: 'Runtime Signals', sub: 'Bounded Attribution', accent: '#FF4FA3' },
        { label: 'Offline Suite', sub: 'unittest Verified', accent: '#D4B477' },
      ],
    },
  };

  const spec = schematics[projectId] ?? {
    subtitle: `${projectName} System Schematic`,
    nodes: [
      { label: 'Input Layer', sub: 'Ingestion', accent: '#00E5FF' },
      { label: 'Core Engine', sub: 'Processing', accent: '#FF4FA3' },
      { label: 'Verification', sub: 'Deterministic', accent: '#D4B477' },
    ],
  };

  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#0E131D] to-[#080A0F] p-6 aspect-[16/10] shadow-2xl">
      <img
        src="/assets/images/miami-aerial-night.webp"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,229,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--grid)]">
          Architecture Schematic
        </span>
        <span className="font-mono-tech text-[11px] text-[var(--muted)]">{spec.subtitle}</span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
        {spec.nodes.map((node, idx) => (
          <div
            key={node.label}
            className="rounded-lg bg-[#131721]/90 p-3 backdrop-blur-sm"
            style={{ borderTop: `2px solid ${node.accent}` }}
          >
            <span className="font-mono-tech text-[10px] text-[var(--muted)]">0{idx + 1}</span>
            <p className="mt-1 font-display text-sm font-semibold text-[var(--text)] leading-tight">
              {node.label}
            </p>
            <p className="mt-0.5 font-mono-tech text-[10px] text-[var(--muted)]">{node.sub}</p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[var(--muted)]">
        <span>{projectName}</span>
        <span>Verified Implementation</span>
      </div>
    </div>
  );
};

export interface Span {
  id: string;
  type: "llm" | "tool" | "retrieval" | "policy" | "error";
  name: string;
  durationMs: number;
  status: "ok" | "warning" | "error";
  input?: string;
  output?: string;
  model?: string;
  inputTokens?: number;
  outputTokens?: number;
}

export interface TraceData {
  id: string;
  orgId: string;
  agentName: string;
  status: "OK" | "INCIDENT" | "WARNING";
  durationMs: number;
  costUsd: number;
  inputTokens: number;
  outputTokens: number;
  spans: Span[];
  createdAt: string;
}

export interface IncidentData {
  id: string;
  orgId: string;
  traceId: string;
  title: string;
  severity: "SEV1" | "SEV2" | "SEV3";
  status: "OPEN" | "INVESTIGATING" | "RESOLVED";
  rootCause: string;
  createdAt: string;
}

export interface ReplayData {
  id: string;
  orgId: string;
  sourceTraceId: string;
  incidentId?: string;
  status: "PENDING" | "RUNNING" | "SUCCESS" | "FAILED";
  diffSummary: string;
  durationMs: number;
  createdAt: string;
}

export interface RegressionTestItem {
  id: string;
  orgId: string;
  incidentId: string;
  title: string;
  status: "PASSING" | "FAILING" | "RUNNING";
  lastRunAt: string;
}

export interface ReleaseData {
  id: string;
  orgId: string;
  title: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  qualityScore: number;
  safetyScore: number;
  latencyMs: number;
  createdAt: string;
}

export interface AuditLogData {
  id: string;
  timestamp: string;
  userEmail: string;
  action: string;
  resourceId: string;
}

export const initialTraces: TraceData[] = [];

export const initialIncidents: IncidentData[] = [];

export const initialReplays: ReplayData[] = [];

export const initialRegressionTests: RegressionTestItem[] = [];

export const initialReleases: ReleaseData[] = [];

export const initialAuditLogs: AuditLogData[] = [];

// Helper in-memory singleton
class MemoryStore {
  traces: TraceData[] = [...initialTraces];
  incidents: IncidentData[] = [...initialIncidents];
  replays: ReplayData[] = [...initialReplays];
  regressionTests: RegressionTestItem[] = [...initialRegressionTests];
  releases: ReleaseData[] = [...initialReleases];
  auditLogs: AuditLogData[] = [...initialAuditLogs];

  reset() {
    this.traces = [...initialTraces];
    this.incidents = [...initialIncidents];
    this.replays = [...initialReplays];
    this.regressionTests = [...initialRegressionTests];
    this.releases = [...initialReleases];
    this.auditLogs = [...initialAuditLogs];
  }
}

export const memoryStore = new MemoryStore();




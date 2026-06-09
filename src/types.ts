export type ConnectorCategory = "ide" | "mobile" | "repository" | "build" | "device" | "agent";

export type ConnectorState = "ready" | "limited" | "approval-required" | "offline";

export type ApprovalStatus = "pending" | "approved" | "rejected";

export type RiskLevel = "low" | "medium" | "high";

export type TaskStatus = "ready" | "blocked" | "running" | "complete";

export type BuildStatus = "queued" | "running" | "passed" | "failed" | "blocked";

export type DeviceState = "idle" | "busy" | "reserved" | "quarantined";

export interface WorkspaceProfile {
  name: string;
  owner: string;
  cloudAgent: string;
  policy: string;
  generatedAt: string;
  disclaimer: string;
}

export interface Connector {
  id: string;
  name: string;
  category: ConnectorCategory;
  description: string;
  mode: "mock";
  state: ConnectorState;
  permissions: string[];
  gates: string[];
  lastCheck: string;
}

export interface ApprovalGate {
  id: string;
  title: string;
  status: ApprovalStatus;
  risk: RiskLevel;
  requestedBy: string;
  reason: string;
  expiresAt: string;
}

export interface AgentTask {
  id: string;
  title: string;
  kind: string;
  status: TaskStatus;
  connectorIds: string[];
  approvalId?: string;
  objective: string;
  output: string;
}

export interface BuildRun {
  id: string;
  taskId: string;
  platform: "ios" | "android" | "shared";
  target: string;
  status: BuildStatus;
  durationMinutes: number;
  artifact: string;
}

export interface DeviceSlot {
  id: string;
  platform: string;
  state: DeviceState;
  health: string;
  assignedTaskId?: string;
}

export interface AuditEvent {
  at: string;
  actor: string;
  action: string;
  detail: string;
}

export interface WorkspaceData {
  workspace: WorkspaceProfile;
  connectors: Connector[];
  approvals: ApprovalGate[];
  tasks: AgentTask[];
  builds: BuildRun[];
  devices: DeviceSlot[];
  audit: AuditEvent[];
}

export interface ChecklistItem {
  label: string;
  complete: boolean;
  detail: string;
}

export interface GateDecision {
  runnable: boolean;
  reason: string;
}

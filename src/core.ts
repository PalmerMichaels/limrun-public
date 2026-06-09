import { seedWorkspace } from "./seed.js";
import type { AgentTask, ChecklistItem, Connector, GateDecision, WorkspaceData } from "./types.js";

export { seedWorkspace } from "./seed.js";
export type { AgentTask, ChecklistItem, Connector, GateDecision, WorkspaceData } from "./types.js";

export const commands = ["demo", "onboard", "registry", "tasks", "builds", "devices", "approvals", "audit", "help"] as const;

type Command = (typeof commands)[number];

function normalizeStatus(value: string): string {
  return value.replace(/-/g, " ").toUpperCase();
}

function formatRows(headers: string[], rows: string[][]): string {
  const widths = headers.map((header, index) => {
    const rowWidths = rows.map((row) => (row[index] ?? "").length);
    return Math.max(header.length, ...rowWidths);
  });

  const renderRow = (row: string[]) =>
    row.map((cell, index) => cell.padEnd(widths[index] ?? cell.length)).join(" | ");

  const divider = widths.map((width) => "-".repeat(width)).join("-|-");
  return [renderRow(headers), divider, ...rows.map(renderRow)].join("\n");
}

function connectorById(data: WorkspaceData, id: string): Connector | undefined {
  return data.connectors.find((connector) => connector.id === id);
}

function approvalById(data: WorkspaceData, id: string) {
  return data.approvals.find((approval) => approval.id === id);
}

export function getTaskGateStatus(task: AgentTask, data: WorkspaceData = seedWorkspace): GateDecision {
  const missingOrOffline = task.connectorIds.filter((connectorId) => {
    const connector = connectorById(data, connectorId);
    return !connector || connector.state === "offline";
  });

  if (missingOrOffline.length > 0) {
    return {
      runnable: false,
      reason: `missing or offline connector: ${missingOrOffline.join(", ")}`
    };
  }

  if (task.approvalId) {
    const approval = approvalById(data, task.approvalId);
    if (!approval) {
      return {
        runnable: false,
        reason: `missing approval gate: ${task.approvalId}`
      };
    }

    if (approval.status !== "approved") {
      return {
        runnable: false,
        reason: `${approval.status} approval: ${approval.title}`
      };
    }
  }

  if (task.status === "complete") {
    return {
      runnable: false,
      reason: "already complete"
    };
  }

  return {
    runnable: true,
    reason: task.status === "running" ? "already running with approved mock gates" : "all mocked gates satisfied"
  };
}

export function getReadinessChecklist(data: WorkspaceData = seedWorkspace): ChecklistItem[] {
  const categories = new Set(data.connectors.map((connector) => connector.category));
  const expectedCategories = ["ide", "mobile", "repository", "build", "device", "agent"] as const;
  const runnableTasks = data.tasks.filter((task) => getTaskGateStatus(task, data).runnable);

  return [
    {
      label: "Workspace profile",
      complete: Boolean(data.workspace.name && data.workspace.cloudAgent),
      detail: `${data.workspace.cloudAgent} under ${data.workspace.policy}`
    },
    {
      label: "Required connector categories",
      complete: expectedCategories.every((category) => categories.has(category)),
      detail: `${data.connectors.length} mocked connectors registered`
    },
    {
      label: "Mock-only integration mode",
      complete: data.connectors.every((connector) => connector.mode === "mock"),
      detail: "no live endpoints, credentials, or external service calls"
    },
    {
      label: "Approval policy",
      complete: data.approvals.some((approval) => approval.status === "pending") && data.approvals.some((approval) => approval.status === "approved"),
      detail: `${data.approvals.length} gates model human review outcomes`
    },
    {
      label: "Runnable mock work",
      complete: runnableTasks.length > 0,
      detail: `${runnableTasks.length} task(s) can proceed without bypassing approvals`
    }
  ];
}

export function renderOnboarding(data: WorkspaceData = seedWorkspace): string {
  const checklist = getReadinessChecklist(data).map((item) => {
    const mark = item.complete ? "[x]" : "[ ]";
    return `${mark} ${item.label}: ${item.detail}`;
  });

  return [
    "Onboarding Readiness",
    "Mode: offline mocked integrations only",
    "Safety: no credentials, no devices, no live repos, no production builds",
    "",
    ...checklist
  ].join("\n");
}

export function renderWorkspaceSummary(data: WorkspaceData = seedWorkspace): string {
  const blocked = data.tasks.filter((task) => !getTaskGateStatus(task, data).runnable && task.status === "blocked").length;
  const runnable = data.tasks.filter((task) => getTaskGateStatus(task, data).runnable).length;
  const pendingApprovals = data.approvals.filter((approval) => approval.status === "pending").length;

  return [
    data.workspace.name,
    `Agent: ${data.workspace.cloudAgent}`,
    `Policy: ${data.workspace.policy}`,
    `Generated: ${data.workspace.generatedAt}`,
    `Disclaimer: ${data.workspace.disclaimer}`,
    "",
    formatRows(
      ["Metric", "Count"],
      [
        ["Mock connectors", String(data.connectors.length)],
        ["Runnable tasks", String(runnable)],
        ["Blocked tasks", String(blocked)],
        ["Pending approvals", String(pendingApprovals)],
        ["Synthetic devices", String(data.devices.length)]
      ]
    )
  ].join("\n");
}

export function renderConnectorRegistry(data: WorkspaceData = seedWorkspace): string {
  const rows = data.connectors.map((connector) => [
    connector.id,
    connector.category,
    normalizeStatus(connector.state),
    connector.gates.length > 0 ? connector.gates.join(", ") : "none",
    connector.description
  ]);

  return ["Connector Registry", formatRows(["ID", "Category", "State", "Gates", "Description"], rows)].join("\n");
}

export function renderTaskQueue(data: WorkspaceData = seedWorkspace): string {
  const rows = data.tasks.map((task) => {
    const decision = getTaskGateStatus(task, data);
    return [
      task.id,
      task.kind,
      normalizeStatus(task.status),
      decision.runnable ? "RUNNABLE" : "HELD",
      decision.reason,
      task.objective
    ];
  });

  return ["Synthetic Agent Task Queue", formatRows(["ID", "Kind", "Status", "Gate", "Reason", "Objective"], rows)].join("\n");
}

export function renderBuildDashboard(data: WorkspaceData = seedWorkspace): string {
  const rows = data.builds.map((build) => [
    build.id,
    build.platform,
    normalizeStatus(build.status),
    build.taskId,
    `${build.durationMinutes}m`,
    build.artifact
  ]);

  return ["Build Dashboard", formatRows(["ID", "Platform", "Status", "Task", "Duration", "Artifact"], rows)].join("\n");
}

export function renderDeviceDashboard(data: WorkspaceData = seedWorkspace): string {
  const rows = data.devices.map((device) => [
    device.id,
    device.platform,
    normalizeStatus(device.state),
    device.health,
    device.assignedTaskId ?? "unassigned"
  ]);

  return ["Device Dashboard", formatRows(["ID", "Platform", "State", "Health", "Assigned Task"], rows)].join("\n");
}

export function renderApprovalGates(data: WorkspaceData = seedWorkspace): string {
  const rows = data.approvals.map((approval) => [
    approval.id,
    normalizeStatus(approval.status),
    normalizeStatus(approval.risk),
    approval.title,
    approval.reason
  ]);

  return ["Approval Gates", formatRows(["ID", "Status", "Risk", "Title", "Reason"], rows)].join("\n");
}

export function renderAuditTrail(data: WorkspaceData = seedWorkspace): string {
  const rows = data.audit.map((event) => [event.at, event.actor, event.action, event.detail]);
  return ["Audit Trail", formatRows(["At", "Actor", "Action", "Detail"], rows)].join("\n");
}

export function renderHelp(): string {
  return [
    "Cloud-Agent Extension Workspace CLI",
    "Usage: node dist/index.js <command>",
    "",
    "Commands:",
    ...commands.map((command) => `  ${command}`),
    "",
    "All commands are deterministic and use synthetic seed data only."
  ].join("\n");
}

export function renderDemo(data: WorkspaceData = seedWorkspace): string {
  return [
    renderWorkspaceSummary(data),
    "",
    renderOnboarding(data),
    "",
    renderConnectorRegistry(data),
    "",
    renderTaskQueue(data),
    "",
    renderBuildDashboard(data),
    "",
    renderDeviceDashboard(data),
    "",
    renderApprovalGates(data),
    "",
    renderAuditTrail(data)
  ].join("\n");
}

export function renderCommand(command: string | undefined, data: WorkspaceData = seedWorkspace): string {
  const selected = (command ?? "demo") as Command;

  switch (selected) {
    case "demo":
      return renderDemo(data);
    case "onboard":
      return renderOnboarding(data);
    case "registry":
      return renderConnectorRegistry(data);
    case "tasks":
      return renderTaskQueue(data);
    case "builds":
      return renderBuildDashboard(data);
    case "devices":
      return renderDeviceDashboard(data);
    case "approvals":
      return renderApprovalGates(data);
    case "audit":
      return renderAuditTrail(data);
    case "help":
      return renderHelp();
    default:
      return [`Unknown command: ${String(command)}`, "", renderHelp()].join("\n");
  }
}

export function isKnownCommand(command: string | undefined): boolean {
  return command === undefined || commands.includes(command as Command);
}

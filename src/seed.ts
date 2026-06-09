import type { WorkspaceData } from "./types.js";

export const seedWorkspace = {
  workspace: {
    name: "Synthetic Cloud-Agent Extension Workspace",
    owner: "Clean Room Demo Team",
    cloudAgent: "mock-agent-alpha",
    policy: "offline-mocked-integrations-only",
    generatedAt: "2026-06-09T12:00:00.000Z",
    disclaimer: "Synthetic data only; no live integrations, credentials, production builds, or regulated workflows."
  },
  connectors: [
    {
      id: "connector-xcode-workspace",
      name: "Mock Xcode Workspace Connector",
      category: "ide",
      description: "Represents a local Apple-platform project context without invoking Xcode or devices.",
      mode: "mock",
      state: "ready",
      permissions: ["read synthetic workspace metadata", "emit mock build plan"],
      gates: ["approval-ios-signing", "approval-source-export"],
      lastCheck: "2026-06-09T12:00:00.000Z"
    },
    {
      id: "connector-android-build",
      name: "Mock Android Build Connector",
      category: "mobile",
      description: "Represents Gradle-style task orchestration without Android SDK, emulator, or device access.",
      mode: "mock",
      state: "ready",
      permissions: ["read synthetic module graph", "emit mock APK status"],
      gates: ["approval-device-reset"],
      lastCheck: "2026-06-09T12:00:00.000Z"
    },
    {
      id: "connector-repo-snapshot",
      name: "Mock Repository Snapshot Connector",
      category: "repository",
      description: "Uses a fixed synthetic branch and commit label; it never calls hosted source control.",
      mode: "mock",
      state: "ready",
      permissions: ["read synthetic branch label", "read synthetic diff stats"],
      gates: [],
      lastCheck: "2026-06-09T12:00:00.000Z"
    },
    {
      id: "connector-build-ledger",
      name: "Mock Build Ledger Connector",
      category: "build",
      description: "Stores fake build outcomes and artifact references under mock URLs only.",
      mode: "mock",
      state: "ready",
      permissions: ["write mock build row", "read mock artifact pointer"],
      gates: ["approval-release-upload"],
      lastCheck: "2026-06-09T12:00:00.000Z"
    },
    {
      id: "connector-device-grid",
      name: "Mock Device Grid Connector",
      category: "device",
      description: "Displays synthetic simulator and emulator slots without controlling real hardware.",
      mode: "mock",
      state: "limited",
      permissions: ["read synthetic device state", "reserve mock slot"],
      gates: ["approval-device-reset"],
      lastCheck: "2026-06-09T12:00:00.000Z"
    },
    {
      id: "connector-cloud-agent",
      name: "Mock Cloud Agent Runtime Connector",
      category: "agent",
      description: "Coordinates task state for a fake cloud agent without reaching a live agent service.",
      mode: "mock",
      state: "ready",
      permissions: ["read synthetic task queue", "write synthetic audit event"],
      gates: [],
      lastCheck: "2026-06-09T12:00:00.000Z"
    }
  ],
  approvals: [
    {
      id: "approval-ios-signing",
      title: "Allow mock iOS signing profile lookup",
      status: "pending",
      risk: "high",
      requestedBy: "mock-agent-alpha",
      reason: "The synthetic iOS build cannot proceed until a human approves the fake signing lookup step.",
      expiresAt: "2026-06-10T12:00:00.000Z"
    },
    {
      id: "approval-device-reset",
      title: "Allow mock device slot reset",
      status: "approved",
      risk: "medium",
      requestedBy: "mock-agent-alpha",
      reason: "Permits the demo to mark a synthetic emulator slot as reset without touching real hardware.",
      expiresAt: "2026-06-10T12:00:00.000Z"
    },
    {
      id: "approval-release-upload",
      title: "Allow mock release artifact upload",
      status: "rejected",
      risk: "high",
      requestedBy: "mock-agent-alpha",
      reason: "Rejected to demonstrate that production-style deployment actions remain blocked.",
      expiresAt: "2026-06-09T18:00:00.000Z"
    },
    {
      id: "approval-source-export",
      title: "Allow mock source export bundle",
      status: "pending",
      risk: "high",
      requestedBy: "mock-agent-alpha",
      reason: "Pending to show code-exfiltration-sensitive operations require explicit review.",
      expiresAt: "2026-06-10T12:00:00.000Z"
    }
  ],
  tasks: [
    {
      id: "task-100",
      title: "Onboard clean-room cloud agent profile",
      kind: "onboarding",
      status: "complete",
      connectorIds: ["connector-cloud-agent"],
      objective: "Create a synthetic workspace profile and attach mocked connectors.",
      output: "Workspace profile exists; no external calls were made."
    },
    {
      id: "task-200",
      title: "Plan synthetic iOS workspace build",
      kind: "xcode-build-plan",
      status: "blocked",
      connectorIds: ["connector-xcode-workspace", "connector-repo-snapshot", "connector-build-ledger"],
      approvalId: "approval-ios-signing",
      objective: "Produce a fake Apple-platform build plan for dashboard review.",
      output: "Blocked until mock signing approval is granted."
    },
    {
      id: "task-300",
      title: "Run synthetic Android smoke workflow",
      kind: "android-smoke",
      status: "running",
      connectorIds: ["connector-android-build", "connector-device-grid", "connector-build-ledger"],
      approvalId: "approval-device-reset",
      objective: "Demonstrate emulator-slot orchestration using only seed data.",
      output: "Mock emulator reset approved; fake smoke workflow is in progress."
    },
    {
      id: "task-400",
      title: "Refresh mock build cache index",
      kind: "build-cache",
      status: "ready",
      connectorIds: ["connector-build-ledger", "connector-cloud-agent"],
      objective: "Rebuild the synthetic cache index used by workspace summaries.",
      output: "Ready to run with mocked build ledger only."
    },
    {
      id: "task-500",
      title: "Prepare mock release candidate upload",
      kind: "release-readiness",
      status: "blocked",
      connectorIds: ["connector-build-ledger", "connector-cloud-agent"],
      approvalId: "approval-release-upload",
      objective: "Show that release-like actions stay blocked when an approval is rejected.",
      output: "Rejected approval prevents upload simulation."
    }
  ],
  builds: [
    {
      id: "build-ios-204",
      taskId: "task-200",
      platform: "ios",
      target: "Synthetic iOS QA target",
      status: "blocked",
      durationMinutes: 0,
      artifact: "mock://artifacts/ios/blocked-until-approval"
    },
    {
      id: "build-android-118",
      taskId: "task-300",
      platform: "android",
      target: "Synthetic Android smoke target",
      status: "running",
      durationMinutes: 7,
      artifact: "mock://artifacts/android/smoke-run"
    },
    {
      id: "build-cache-042",
      taskId: "task-400",
      platform: "shared",
      target: "Synthetic build cache index",
      status: "queued",
      durationMinutes: 0,
      artifact: "mock://artifacts/cache/index"
    }
  ],
  devices: [
    {
      id: "device-ios-sim-01",
      platform: "ios-simulator",
      state: "reserved",
      health: "waiting-for-approval",
      assignedTaskId: "task-200"
    },
    {
      id: "device-android-emulator-02",
      platform: "android-emulator",
      state: "busy",
      health: "mock-smoke-running",
      assignedTaskId: "task-300"
    },
    {
      id: "device-shared-runner-03",
      platform: "shared-runner",
      state: "idle",
      health: "ready-for-synthetic-task"
    }
  ],
  audit: [
    {
      at: "2026-06-09T12:00:00.000Z",
      actor: "system",
      action: "seed-loaded",
      detail: "Loaded deterministic synthetic workspace data."
    },
    {
      at: "2026-06-09T12:01:00.000Z",
      actor: "mock-agent-alpha",
      action: "connector-check",
      detail: "Verified all connector modes are mock and offline."
    },
    {
      at: "2026-06-09T12:02:00.000Z",
      actor: "reviewer",
      action: "approval-updated",
      detail: "Approved device reset and rejected release upload simulation."
    },
    {
      at: "2026-06-09T12:03:00.000Z",
      actor: "mock-agent-alpha",
      action: "task-evaluated",
      detail: "Marked iOS signing and source export work as pending human review."
    }
  ]
} satisfies WorkspaceData;

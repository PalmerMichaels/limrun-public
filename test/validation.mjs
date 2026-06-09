import assert from "node:assert/strict";
import {
  getReadinessChecklist,
  getTaskGateStatus,
  renderApprovalGates,
  renderCommand,
  renderDemo,
  seedWorkspace
} from "../dist/core.js";

function collectStrings(value, result = []) {
  if (typeof value === "string") {
    result.push(value);
    return result;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectStrings(item, result);
    }
    return result;
  }

  if (value && typeof value === "object") {
    for (const item of Object.values(value)) {
      collectStrings(item, result);
    }
  }

  return result;
}

const strings = collectStrings(seedWorkspace);
assert.equal(seedWorkspace.connectors.every((connector) => connector.mode === "mock"), true, "all connectors must be mocked");
assert.equal(strings.some((value) => value.startsWith("https://") || value.startsWith("http://")), false, "seed data must not include live URLs");
assert.equal(strings.some((value) => value.includes("mock://")), true, "seed data should use mock references");

const connectorIds = new Set(seedWorkspace.connectors.map((connector) => connector.id));
assert.equal(connectorIds.has("connector-xcode-workspace"), true, "expected Xcode connector coverage");
assert.equal(connectorIds.has("connector-android-build"), true, "expected Android connector coverage");

const checklist = getReadinessChecklist(seedWorkspace);
assert.equal(checklist.every((item) => item.complete), true, "readiness checklist should pass for the offline demo");

const iosTask = seedWorkspace.tasks.find((task) => task.id === "task-200");
assert.ok(iosTask, "missing iOS task");
assert.match(getTaskGateStatus(iosTask, seedWorkspace).reason, /pending approval/i, "pending approval should block iOS task");

const androidTask = seedWorkspace.tasks.find((task) => task.id === "task-300");
assert.ok(androidTask, "missing Android task");
assert.equal(getTaskGateStatus(androidTask, seedWorkspace).runnable, true, "approved Android task should be runnable");

const releaseTask = seedWorkspace.tasks.find((task) => task.id === "task-500");
assert.ok(releaseTask, "missing release task");
assert.match(getTaskGateStatus(releaseTask, seedWorkspace).reason, /rejected approval/i, "rejected approval should block release-like action");

const demo = renderDemo(seedWorkspace);
assert.equal(demo, renderDemo(seedWorkspace), "demo output must be deterministic");
assert.match(demo, /Connector Registry/);
assert.match(demo, /Build Dashboard/);
assert.match(demo, /Device Dashboard/);
assert.match(demo, /Approval Gates/);
assert.match(renderApprovalGates(seedWorkspace), /Allow mock release artifact upload/);
assert.match(renderCommand("help", seedWorkspace), /Usage:/);

console.log("validation passed: synthetic offline workspace, gates, dashboards, and deterministic output verified");

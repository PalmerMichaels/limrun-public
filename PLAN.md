# Clean-Room Implementation Plan

## Scope

Build an original TypeScript command-line demo for a cloud-agent extension workspace inspired only by public descriptions of Limrun. The tool will simulate onboarding a cloud agent with connector setup, mocked Xcode/Android/build workflows, device and build dashboards, approval gates, and synthetic integration status.

## Clean-Room Boundaries

- Use only public product-level descriptions and observable behavior from public pages.
- Do not copy proprietary source, private data, product assets, logos, trademarks, branding, marketing copy, visual design, or implementation details.
- Use synthetic seed data for repositories, devices, builds, approvals, and cloud-agent activity.
- Use mocked integrations only; no calls to GitHub, Apple, Google, mobile devices, cloud agents, or other third-party services.
- Do not bypass access controls, read private repositories, exfiltrate code, or automate real Xcode/Android/device flows.
- Do not create production builds, deployments, credentials, or live cloud resources.

## Deliverables

- A runnable TypeScript CLI app that renders the mock extension workspace and supports deterministic workflow commands.
- Synthetic seed data covering connectors, tasks, builds, devices, approval gates, and audit events.
- Validation/tests that verify onboarding readiness, connector gating, approval behavior, and deterministic summary output.
- README with setup, run, validation instructions, and clean-room/non-regulated disclaimers.

## Implementation Steps

1. Create a minimal Node/TypeScript project with scripts for build, demo, and validation.
2. Model synthetic connectors for Xcode, Android, repo, build, device, and cloud workspace integrations.
3. Implement CLI views for onboarding, workspace summary, connector registry, task queue, dashboards, approvals, and audit trail.
4. Add validation tests that run locally without credentials or network access.
5. Document usage, limitations, and the synthetic-only nature of the demo.

## Acceptance Criteria

- `npm install`, `npm run build`, `npm run demo`, and `npm test` work locally.
- The app remains deterministic and offline.
- All sample data is synthetic and clearly labeled.
- The worktree is clean after committing and pushing to `origin/main`.

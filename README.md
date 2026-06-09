# Cloud-Agent Extension Workspace Demo

This repository contains an original clean-room TypeScript CLI that demonstrates a public product concept: a cloud-agent workspace that can be extended with mocked Xcode, Android, repository, build, device, and cloud-agent connectors.

The implementation is synthetic and offline. It does not use proprietary source code, private data, logos, visual design, marketing copy, credentials, live APIs, or production automation.

## What It Shows

- Onboarding readiness for a synthetic cloud-agent workspace.
- Connector registry for mocked Xcode, Android, repo, build, device, and cloud workspace integrations.
- Synthetic task queue for iOS, Android, build-cache, and release-readiness work.
- Device and build dashboards backed only by seed data.
- Approval gates that block high-risk mocked actions until approved.
- Audit trail proving the demo stays offline and deterministic.

## Clean-Room And Safety Limits

- This is not affiliated with, endorsed by, or copied from any company or product.
- All data is synthetic and stored in `src/seed.ts` and `data/seed.json`.
- Integrations are mocked with `mock://` references only.
- No real Xcode, Android, mobile device, repository, build, cloud-agent, or third-party service calls are made.
- The tool does not bypass access controls, read private repositories, exfiltrate code, create credentials, deploy builds, or perform regulated workflows.
- The output is for non-regulated product demonstration and local validation only.

## Setup

```bash
npm install
```

## Run

```bash
npm run demo
```

You can also run specific views after building:

```bash
npm run build
node dist/index.js onboard
node dist/index.js registry
node dist/index.js tasks
node dist/index.js builds
node dist/index.js devices
node dist/index.js approvals
node dist/index.js audit
```

## Validate

```bash
npm test
```

The validation script checks that the demo is deterministic, offline-only, uses mocked connectors, has Xcode and Android connector coverage, blocks pending or rejected approval gates, and renders expected dashboard sections.

## Project Layout

- `PLAN.md`: clean-room plan and acceptance criteria.
- `src/types.ts`: TypeScript data model for the synthetic workspace.
- `src/seed.ts`: typed seed data used by the CLI.
- `src/core.ts`: deterministic renderers and approval-gate logic.
- `src/index.ts`: command-line entry point.
- `data/seed.json`: human-readable seed data mirror.
- `test/validation.mjs`: local validation script.

## Example Commands

```bash
node dist/index.js demo
node dist/index.js approvals
node dist/index.js help
```

---
name: project-vue-frontend
description: Project-specific guide for the Vue 3, Vite, PrimeVue/Sakai SPA frontend in this repository. Load when implementing or reviewing frontend code under assets/ or templates/.
---

# Project Vue Frontend Guide

Keep this skill short and anchored to the repository's live configuration.
Read [`assets/AGENTS.md`](../../../assets/AGENTS.md) for commands and the
frontend coupling table.

## Stack baseline

- Vue 3 + Vite (`vite.config.js`)
- PrimeVue + Sakai theme/layout
- ESLint (`eslint.config.mjs`) + Prettier (`.prettierrc`)
- Unit tests via `node:test` (`npm run test:js`)

## Implementation rules

1. **Reuse PrimeVue & Sakai primitives.** Use existing Sakai layout patterns,
   PrimeVue components, and theme tokens before writing custom CSS.
2. **Isolate API communication.** Keep HTTP calls and response mapping in
   dedicated API/service modules rather than inside Vue SFC components.
3. **Sync with backend contracts.** When consuming a new or modified API
   Platform resource, verify the exact JSON-LD / JSON payload against backend
   tests (`tests/php/`) or OpenAPI output.
4. **Verification gates.**
   - Run `make npm-lint` and `make npm-test` for every frontend change.
   - Run `make npm-build` whenever assets, Vite config, or `templates/` change
     so the Twig shell and PHP tests exercise up-to-date built assets.
   - Never add `eslint-disable` comments to bypass lint errors.

## Maintenance reminder

Update this skill whenever upgrading Vue, PrimeVue, Vite, or changing frontend
directory conventions (see
[`docs/stack/agent-tooling.md`](../../../docs/stack/agent-tooling.md)).

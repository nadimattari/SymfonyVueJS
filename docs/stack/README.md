# Stack documentation

This directory documents the SymfonyVueJS starter itself. Applications built from the starter should use [`docs/app/`](../app/README.md) instead.

## Planning

- [V1 specification](plan/SPEC-v1.md)
- [Capability map](plan/capability-map.md)
- [Implementation plan](tasks/plan.md)
- [Authoritative task tracker](tasks/todo.md)
- [V1.1 capability map](plan/capability-map-v1.1.md)
- [Static asset cache delta spec](plan/SPEC-static-asset-cache.md)
- [V1.1 implementation plan](tasks/plan-v1.1.md)

## Engineering guides

- [API and client contracts](contracts.md)
- [Sakai route inventory](sakai-inventory.md)
- [Continuous integration](ci.md)
- [Maintaining coding agent skills, subagents, and commands](agent-tooling.md)

## Runtime behavior

Hashed Vite files under `/build/*` are served with `Cache-Control: public,
max-age=31536000, immutable` in dev, UAT, and prod. `/build/entrypoints.json` uses
`Cache-Control: no-cache` so the Twig shell can discover a new build immediately.
API, Mercure, `/assets/*`, and the PHP fallback keep their V1 response behavior.

The shared Caddyfile guard lives in
[`tests/frontend/static-asset-cache.test.js`](../../tests/frontend/static-asset-cache.test.js)
and runs through `make npm-test`.

## Decision records

- [ADR-0001: Symfony Reprise with Vite](adr/0001-reprise-now.md)
- [ADR-0002: PostgreSQL 19.0](adr/0002-postgres-19.md)
- [ADR-0003: JavaScript now, strict TypeScript later](adr/0003-js-to-ts.md)
- [ADR-0004: Production public/private network split](adr/0004-prod-network-split.md)
- [ADR-0005: PrimeVue 5 Community license](adr/0005-primevue-community-license.md)
- [ADR-0006: Three-environment matrix](adr/0006-three-environment-matrix.md)

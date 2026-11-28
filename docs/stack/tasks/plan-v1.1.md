# Implementation Plan: V1.1 — Static Asset Cache Headers

Source spec: [`../plan/SPEC-static-asset-cache.md`](../plan/SPEC-static-asset-cache.md)
Capability map: [`../plan/capability-map-v1.1.md`](../plan/capability-map-v1.1.md)
Task list: [`todo.md`](todo.md)

## Overview

Land static asset cache headers as a RED → GREEN slice: first prove the Caddyfiles lack the
required policy, then add the minimal headers in dev/UAT/prod, then verify runtime behavior
and align docs. This is the first V1.1 module; the Sakai route parity module is planned
separately after this checkpoint.

## Architecture decisions

- Match only hashed build files by filename shape and extension; do not apply `immutable` to
  a whole directory.
- Keep `entrypoints.json` revalidated so the Twig shell always points to the current build.
- Keep `/api/*`, Mercure, `/assets/*`, and the PHP fallback untouched.
- Put the regression guard in the existing `node:test` suite so CI covers it without a
  workflow change.
- Preserve the shipped V1 plan and task history; add V1.1 tasks to the authoritative
  `todo.md` instead of rewriting completed work.

## Dependency graph

```mermaid
flowchart LR
    A1["V1.1-A1 RED static guard"] --> A2["V1.1-A2 Caddyfile GREEN"]
    A2 --> A3["V1.1-A3 Runtime and full gates"]
    A3 --> A4["V1.1-A4 Docs and tracker closure"]
```

No parallel work inside this module: each slice depends on the previous verification result.

## Task list

Detailed acceptance criteria and verification steps are in [`todo.md`](todo.md), the
authoritative tracker.

### Phase 1 — Regression guard

- V1.1-A1: Add the failing static Caddyfile guard.

**Checkpoint:** focused test fails for the expected missing headers; ESLint passes.

### Phase 2 — Caddy configuration

- V1.1-A2: Add hashed-asset and entrypoints headers to all three Caddyfiles.

**Checkpoint:** focused test passes; all three compose configs validate.

### Phase 3 — Runtime verification

- V1.1-A3: Verify headers, full gates, and browser console cleanliness.

**Checkpoint:** runtime headers correct; PHP/JS gates green; browser sweep has zero errors.

### Phase 4 — Closure

- V1.1-A4: Align docs and close the deferred finding in the tracker.

**Checkpoint V1.1-A:** docs/tracker match implementation; module ready for review.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Caddy matcher or directive order is wrong | High | Validate all three Caddyfiles and inspect real response headers with `curl -I` |
| Hash regex misses or over-matches build files | Medium | Derive the test filename from `entrypoints.json`; assert `.json` does not get `immutable` |
| Stale shell references after rebuild | Medium | Keep `entrypoints.json` on `no-cache` and rebuild before runtime checks |
| `make npm-build` runs before `sf-node` is up | Medium | Run `make dev-up` first, as documented for CI |
| Cache policy accidentally applies to API/Mercure | High | Static guard asserts handlers unchanged; runtime checks cover health, API, shell, and Mercure paths |

## Parallelization

None. This delta is a small sequential RED → GREEN → verify → document path.

## Open questions

None.

# Implementation Plan: SymfonyVueJS Starter V1

Source spec: [`../plan/SPEC-v1.md`](../plan/SPEC-v1.md)
Capability map: [`../plan/capability-map.md`](../plan/capability-map.md)
Task list: [`todo.md`](todo.md)

## Overview

Build the starter in dependency order: runtime foundation, API/contract slice, Twig-shelled Reprise/Vite web slice with the full Sakai demo, then quality gates and docs.

```mermaid
flowchart LR
    P1["Phase 1 — Foundation"] --> A["Checkpoint A"]
    A --> P2["Phase 2 — API and contracts"]
    P2 --> B["Checkpoint B"]
    B --> P3["Phase 3 — Web"]
    P3 --> C["Checkpoint C"]
    C --> P4["Phase 4 — Quality and docs"]
    P4 --> D["Checkpoint D"]
```

Each checkpoint leaves the repository in a working, verifiable state.

## Architecture decisions

- One base `compose.yaml` plus thin `compose.dev.yaml`, `compose.uat.yaml`, `compose.prod.yaml` overlays. No duplicated full stacks.
- FrankenPHP/Caddy serves the Twig shell and hosts Mercure; the Node container only builds assets.
- Symfony Reprise fully replaces Webpack Encore. Twig uses `reprise_entry_link_tags('app')` and `reprise_entry_script_tags('app')`.
- `dev` is local Docker; `test/uat` is plain HTTP on an ARM64 Raspberry Pi; `prod` is HTTPS on a VPS with FrankenPHP worker mode.
- JavaScript V1; strict TypeScript is a later delta spec.
- No auth, mail, or observability in V1.

PrimeUI license key flow:

```mermaid
flowchart LR
    Env["PRIMEUI_LICENSE_KEY env"] --> Parameter["Symfony parameter"]
    Parameter --> Twig["Twig global"]
    Twig --> Window["window.PRIMEUI_LICENSE_KEY"]
```

The key is never committed.

## Task index

Detailed tasks and acceptance criteria are in [`todo.md`](todo.md), the authoritative task tracker.

### Phase 1 — Foundation

- T1a Base compose + env templates
- T1b Repo config (`.editorconfig`, `.gitignore`, `humans.txt`)
- T2 Three-env overlays + Makefile
- T3 PHP/Node images, Caddy/Mercure, PostgreSQL init

**Checkpoint A:** dev stack boots, DB healthy, Mercure reachable.

### Phase 2 — API and contracts

- T4 Symfony/API Platform skeleton + health endpoint
- T5 Demo entity, migration, fixtures, API resource
- T6 JS API client + contract docs + `node:test`

**Checkpoint B:** `/api/demos` works through the JS client.

### Phase 3 — Web

- T7 Reprise + Vite + Twig shell + license key
- T8 Sakai app shell, routing, PrimeVue theme
- T9 Sakai layout chrome
- T10 Sakai demo pages A
- T11 Sakai demo pages B (repeatable batches, ≤5 files each until the full upstream demo is covered)

**Checkpoint C:** full Sakai demo navigable with JavaScript only.

### Phase 4 — Quality and docs

- T12 PHP quality gates
- T13 JS quality gates
- T14 GitHub Actions CI
- T15 README, ADRs, docs layout
- T16 Spec, capability map, plan, and task files

**Checkpoint D:** all gates green, prod image builds, docs current.

## Parallelization

```mermaid
flowchart LR
    T4["T4"] --> T5["T5"] --> T6["T6"]
    T7["T7"] --> T8["T8"] --> T9["T9"] --> T10["T10"] --> T11["T11"]
    T12["T12 PHP gates"] --> T14["T14 CI"]
    T13["T13 JS gates"] --> T14
```

T15 documentation can be drafted alongside T12–T14. Never parallelize migrations or changes to shared compose/env files.

## Risks and mitigations

| Risk                                                            | Impact | Mitigation                                                                                                |
|-----------------------------------------------------------------|--------|-----------------------------------------------------------------------------------------------------------|
| PostgreSQL 19.0 released 2026-11-19, only 8 days old            | High   | Pin 19.0 as approved; early driver/migration gate at Checkpoint A/B; ask before falling back to 18.7      |
| Reprise requires PHP 8.4/Node 22 but reference repo uses 8.2/20 | High   | Verify `php -v` and `node -v` in Checkpoint A                                                             |
| RPi ARM64 builds slow or images unavailable                     | Medium | Prefer multi-arch official images, pre-pull, document slow builds                                         |
| Sakai upstream targets PrimeVue 4.x                             | Medium | Reuse the already-ported PrimeVue 5 code from `nadimattari/symfony-frankenphp`; browser-check every route |
| PrimeUI key appears in built JS                                 | Low    | Expected by license; document it; never commit the key                                                    |
| Compose overlay drift                                           | Medium | Thin overlays only; `make <env>-config` gate                                                              |

## Open questions

None blocking. Accepted risk: PostgreSQL 19.0 is a brand-new major and is pinned per explicit user instruction.

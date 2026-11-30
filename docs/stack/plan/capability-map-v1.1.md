# Capability Map: SymfonyVueJS Starter V1.1

Status: approved
Date: 2026-11-28

This map covers the follow-up work after the shipped V1 spec. It is additive:
[`SPEC-v1.md`](SPEC-v1.md) and [`capability-map.md`](capability-map.md) still describe the
shipped system. Each module below gets its own small delta spec before planning.

| Module id | Responsibility | Depends on |
|---|---|---|
| `static-asset-cache` | Add content-hash-safe `Cache-Control` headers for `/build/*` in dev, UAT, and prod Caddyfiles; add a static config guard and a runtime header check | — |
| `sakai-route-parity` | Add local Vue views, lazy route records, menu links, and inventory updates for the pending Sakai routes | — |
| `theme-configurator` | Add a local topbar configurator for Primary, Surface, and Presets with a persisted state adapter and accessible panel | — |

Build order: `static-asset-cache` → `sakai-route-parity` → `theme-configurator` → combined
docs/gates/browser checkpoint. The three modules have no dependency on each other and no
dependency cycle. The combined checkpoint is a verification gate, not a fourth module. All three
modules are implemented and verified; their deltas are recorded in
[`SPEC-static-asset-cache.md`](SPEC-static-asset-cache.md),
[`SPEC-sakai-route-parity.md`](SPEC-sakai-route-parity.md), and
[`SPEC-theme-configurator.md`](SPEC-theme-configurator.md).

Deliberately outside this map: strict TypeScript conversion, auth/JWT, mail, observability,
multi-tenancy, E2E runners, bundler changes, and `/pages/notfound` or `/pages/source` changes.
The later user-approved V1.1-J amendment adds a local-only `/pages/source` page; all other
out-of-scope items remain unchanged.

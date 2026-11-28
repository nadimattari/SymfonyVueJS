# Implementation Plan: T11 batch 7 — Table and List demos

Source spec: `docs/stack/sakai-inventory.md`, rows 7–8. Upstream reference:
`assets/views/uikit/Table.vue` and `assets/views/uikit/List.vue` at pinned commit
`c4896b8`.

## Overview

Port the upstream Table and List demo routes as JavaScript-only pages backed by
inline fixtures. V1 has no product/customer API or local demo images, so tables
and cards keep the upstream interaction purpose (filtering, sorting, selection,
expansion, layout switching, pagination) with self-contained data and icons.

## Architecture Decisions

- File cap: 5 implementation files (`Table.vue`, `List.vue`, `routes-demo-h.js`,
  `routes.js`, `app.css`), plus test and documentation files. The global CSS is
  required because PrimeVue portals DataTable filter dialogs to `body`, outside
  the `#main-content` focus-ring rule.
- Register lazy records under `AppLayout` before the catch-all, following the
  existing `routes-demo-*.js` batch pattern.
- Import `FilterMatchMode` and `FilterOperator` from `@primevue/core/api`:
  official DataTable docs show `primevue/api`
  (<https://primevue.dev/llms/components/datatable.md>), but the installed
  PrimeVue 5.0.5 only ships `@primevue/core/api` (verified in `node_modules`).
- Use inline customer/product fixtures and PrimeIcon badges instead of
  `/demo/images/**` assets; no network calls in either view.
- DataTable keeps global and per-column filtering, sorting, selection,
  pagination, and row expansion; DataView keeps list/grid layouts, sorting, and
  pagination. Buttons report local outcomes through a visible `role="status"`
  region.
- Follow PrimeVue 5 per-SFC imports, Tailwind 4 utilities, `h1 tabindex="-1"`
  for route focus, visible labels, id-linked errors/messages, and AA-safe
  severity colors.

## Task List

### Phase 1: Route contract
- [x] Task 1: Add RED router tests for `table` and `list`.
- [x] Task 2: Add lazy records in `routes-demo-h.js` and wire them in `routes.js`.

### Checkpoint: Route contract
- [x] Focused router tests RED before Task 2 and GREEN after.

### Phase 2: Views
- [x] Task 3: Port `Table.vue` with filters, sorting, selection, and expansion.
- [x] Task 4: Port `List.vue` with DataView layouts, sorting, and pagination.

### Checkpoint: Views
- [x] `make npm-lint npm-build npm-test` passes.
- [x] axe/pa11y, keyboard/focus, viewport, and console-error gates pass for both routes.

### Phase 3: Records and review
- [x] Task 5: Update `docs/stack/sakai-inventory.md` and the batch ledger.
- [x] Task 6: Code and accessibility reviews; Required findings fixed in this batch.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| DataTable filter menus introduce invalid ARIA or portalled dialogs outside `<main>` | Axe violations, lost focus ring, and stale overlay events | Inspect open filter menus with axe/pa11y; name each dialog/trigger, focus it on mount, keep visible focus rings with body-level CSS, and disable the overlay animation so PrimeVue's shared click bus cannot reach a dialog whose overlay reference has been cleared. |
| Aura severity tokens fail contrast | Contrast violation | Use AA-safe Tailwind overrides proven in earlier batches. |
| PrimeVue sortable headers and expanders are not keyboard reachable | Focus/keyboard failure | Runtime keyboard probes on headers, expanders, paginator, and layout/sort controls. |
| Large upstream templates cannot fit one batch | Scope creep | Simplify to one representative table and one DataView with local fixtures; record deviations. |

## Open Questions

- None. Simplification boundaries follow the route-inventory conventions used by batches 1–6.

# Implementation Plan: V1.1 — Follow-up Modules

Status: V1.1-A and V1.1-B complete.

Source specs:
[`../plan/SPEC-static-asset-cache.md`](../plan/SPEC-static-asset-cache.md) (V1.1-A, complete),
[`../plan/SPEC-sakai-route-parity.md`](../plan/SPEC-sakai-route-parity.md) (V1.1-B, complete), and
[`../plan/SPEC-theme-configurator.md`](../plan/SPEC-theme-configurator.md) (V1.1-C).
Capability map: [`../plan/capability-map-v1.1.md`](../plan/capability-map-v1.1.md).
Task list: [`todo.md`](todo.md).

## V1.1-A — Static Asset Cache Headers (complete)

### Overview

Landed static asset cache headers as a RED → GREEN slice: first proved the Caddyfiles lacked the
required policy, then added the minimal headers in dev/UAT/prod, then verified runtime behavior
and aligned docs.

### Architecture decisions

- Match only hashed build files by filename shape and extension; do not apply `immutable` to
  a whole directory.
- Keep `entrypoints.json` revalidated so the Twig shell always points to the current build.
- Keep `/api/*`, Mercure, `/assets/*`, and the PHP fallback untouched.
- Put the regression guard in the existing `node:test` suite so CI covers it without a
  workflow change.
- Preserve the shipped V1 plan and task history; add V1.1 tasks to the authoritative
  `todo.md` instead of rewriting completed work.

### Dependency graph

```mermaid
flowchart LR
    A1["V1.1-A1 RED static guard"] --> A2["V1.1-A2 Caddyfile GREEN"]
    A2 --> A3["V1.1-A3 Runtime and full gates"]
    A3 --> A4["V1.1-A4 Docs and tracker closure"]
```

No parallel work inside this module: each slice depended on the previous verification result.

### Task list

Detailed acceptance criteria and verification steps are in [`todo.md`](todo.md), the
authoritative tracker.

#### Phase 1 — Regression guard

- V1.1-A1: Add the failing static Caddyfile guard.

**Checkpoint:** focused test failed for the expected missing headers; ESLint passed.

#### Phase 2 — Caddy configuration

- V1.1-A2: Add hashed-asset and entrypoints headers to all three Caddyfiles.

**Checkpoint:** focused test passed; all three compose configs validated.

#### Phase 3 — Runtime verification

- V1.1-A3: Verify headers, full gates, and browser console cleanliness.

**Checkpoint:** runtime headers correct; PHP/JS gates green; browser sweep had zero errors.

#### Phase 4 — Closure

- V1.1-A4: Align docs and close the deferred finding in the tracker.

**Checkpoint V1.1-A:** docs/tracker match implementation; CI confirmed green.

### Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Caddy matcher or directive order is wrong | High | Validate all three Caddyfiles and inspect real response headers with `curl -I` |
| Hash regex misses or over-matches build files | Medium | Derive the test filename from `entrypoints.json`; assert `.json` does not get `immutable` |
| Stale shell references after rebuild | Medium | Keep `entrypoints.json` on `no-cache` and rebuild before runtime checks |
| `make npm-build` runs before `sf-node` is up | Medium | Run `make dev-up` first, as documented for CI |
| Cache policy accidentally applies to API/Mercure | High | Static guard asserts handlers unchanged; runtime checks cover health, API, shell, and Mercure paths |

### Parallelization

None. This delta was a small sequential RED → GREEN → verify → document path.

### Open questions

None.

---

## V1.1-B — Sakai Route Parity

### Overview

Add the ten pending primary Sakai routes and four nested `/uikit/menu/*` children as vertical
slices. Each slice writes a focused route guard first (RED), then adds the smallest working set
of route records, views, and menu links (GREEN). Services, routes, views, and docs stay inside
the existing V1 stack: no new dependencies, no auth/mail/observability, and no changes to the
catch-all targets `/pages/notfound` or `/pages/source`. The later user-approved V1.1-J
amendment adds a real local `/pages/source` page; `/pages/notfound` remains unchanged.

### Architecture decisions

- Extend the lazy `routes-demo-*.js` module pattern with batches I–L; spread them before the
  catch-all in `assets/router/routes.js`.
- Keep every new route under `AppLayout`, including `/landing`, as approved in the delta spec.
- Use PrimeVue's already-installed `ToastService` and `ConfirmationService` from
  `primevue/toastservice` and `primevue/confirmationservice`; no new packages.
- Use inline fixtures and decorative PrimeIcons rather than upstream images, demo endpoints, or
  a chart library. Charts get accessible text alternatives.
- Keep overlay-capable components on `append-to="#overlay-target"` or `append-to="self"`; the
  persistent target lives inside `<main>` and is covered by the existing static guard.
- Give every new record a stable name and `meta.title` for route announcements and tests, even
  where the upstream parent record is unnamed.
- Record new tasks in `todo.md` and update `sakai-inventory.md` after each batch; never rewrite
  completed V1 or V1.1-A tasks.

### Dependency graph

```mermaid
flowchart LR
    B1["B1 RED service guard"] --> B2["B2 Install bundled services"]
    B2 --> B3["B3 RED batch I guard"]
    B3 --> B4["B4 Overlay + Message"]
    B4 --> B5["B5 File"]
    B5 --> B6["B6 RED batch J guard"]
    B6 --> B7["B7 Media"]
    B7 --> B8["B8 Menu parent + first child"]
    B8 --> B9["B9 Remaining menu children"]
    B9 --> B10["B10 RED batch K guard"]
    B10 --> B11["B11 Charts + Misc"]
    B11 --> B12["B12 Blocks + Icons"]
    B12 --> B13["B13 RED batch L guard"]
    B13 --> B14["B14 Landing"]
    B14 --> B15["B15 Full gates + browser sweep"]
    B15 --> B16["B16 Docs and tracker closure"]
```

Services precede batches I and J because Overlay, Message, File, and Menu confirmation demos
need them. Each batch guard is RED before its records exist; each implementation task leaves a
buildable route table. Full browser verification runs once after all batches.

### Task list

Detailed acceptance criteria and verification steps are in [`todo.md`](todo.md), the
authoritative tracker.

#### Phase 5 — Service foundation

- V1.1-B1: Add the failing PrimeVue service guard.
- V1.1-B2: Install bundled Toast and Confirmation services.

**Checkpoint:** focused service test RED → GREEN; no dependency manifest changed.

#### Phase 6 — Batch I (Overlay, Message, File)

- V1.1-B3: Add the failing batch I route guard.
- V1.1-B4: Add Overlay and Message routes and views.
- V1.1-B5: Add the File route and view.

**Checkpoint:** batch I guard GREEN; overlay-target guard green; three routes render.

#### Phase 7 — Batch J (Media, Menu and nested children)

- V1.1-B6: Add the failing batch J route guard.
- V1.1-B7: Add the Media route and view.
- V1.1-B8: Add the Menu parent and first nested child.
- V1.1-B9: Add the remaining three Menu children.

**Checkpoints:** Media renders with its menu link; then all four nested paths resolve while the
parent view stays rendered.

#### Phase 8 — Batch K (Charts, Misc, Blocks, Icons)

- V1.1-B10: Add the failing batch K route guard.
- V1.1-B11: Add Charts and Misc routes and views.
- V1.1-B12: Add Blocks and Icons routes and views.

**Checkpoint:** batch K guard GREEN; no chart dependency added; all four routes reachable.

#### Phase 9 — Batch L (Landing)

- V1.1-B13: Add the failing batch L route guard.
- V1.1-B14: Add the Landing route and view inside `AppLayout`.

**Checkpoint:** batch L guard GREEN; `/landing` keeps the shell and focus management.

#### Phase 10 — Verification and closure

- V1.1-B15: Run full gates and the complete browser sweep.
- V1.1-B16: Align inventory, spec amendment, links, and tracker.

**Checkpoint V1.1-B — complete:** all 16 tasks landed as scoped commits; 72 JS tests, PHP gates,
74 dynamic axe checks, 34 pa11y checks, the full route sweep, keyboard/focus checks, viewport
checks, and documentation links all pass with zero console errors. Manual screen reader, 200%
zoom/reflow, forced-colors, and reduced-motion checks remain explicitly untested.

### Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Overlay portals land outside `<main>` and break landmarks/patch | High | Explicit stable `append-to`; keep `overlay-targets.test.js` green; check open overlays in browser |
| Toast/Confirmation service import path differs in installed PrimeVue 5 | Medium | Verify against installed `node_modules` and official docs before editing; RED guard asserts the chosen imports |
| Nested menu child records lose the parent view or focus | High | Guard `matched.length === 3` and parent component identity; browser check nested navigation and heading focus |
| New route is a dead menu link or resolves to catch-all | High | Guard exact names/titles before the catch-all; add menu link in the same task as the route |
| Chart parity tempts a new `chart.js` dependency | Medium | Use CSS/SVG with text alternatives; guard task explicitly forbids package changes |
| Landing top-level drift from upstream | Low | Approved deviation: keep it under `AppLayout`; guard asserts two matched records |
| Over-wide task breaks "one scoped commit" rule | Medium | Split each batch into ≤5-file tasks; no task mixes service, route, and docs work |
| Automated a11y passes but real WCAG gates remain manual | Medium | Record axe/pa11y results as partial evidence; keep manual screen reader/zoom/forced-colors checks explicitly untested |

### Parallelization

Safe in principle: independent view files across batches. Sequential in practice: all batches
share `routes.js`, `routes-demo-*.js`, and `AppMenu.vue`, and every batch depends on a RED guard
and the prior verification checkpoint. One agent, one task at a time.

### Open questions

None. `/landing` placement was approved by the user in the delta spec.

## V1.1-C — Topbar Theme Configurator

### Overview

Port the upstream Sakai theme controls into a local, accessible topbar panel with a persisted
state adapter. The work lands as RED guards first, then the pure adapter, then the component and
wiring, then a verification/docs checkpoint. No dependency, workflow, env-file, or catch-all
changes are permitted.

### Architecture decisions

- Keep theme state separate from menu state in `theme-state.js`; the existing `layout-state.js`
  remains untouched.
- Persist one normalized object under `symfonyvuejs:theme:v1`; malformed or blocked storage falls
  back to defaults without throwing.
- Keep `AppLayout.vue` as the only owner of `.p-dark`; `darkMode` becomes a computed view of the
  persisted state.
- Apply every change through the same `$t()` chain so primary, surface, and preset cannot drift
  apart.
- Use native toggle buttons in labelled fieldsets rather than `SelectButton`, documented as a
  local adaptation in the delta spec.
- Close the panel on trigger, Escape with focus return, outside pointer press, and route change.

### Tasks

- V1.1-C1: Record the delta spec, capability map entry, plan, and tracker tasks.
- V1.1-C2: Prove the state and markup guards RED.
- V1.1-C3: Add the persisted theme state adapter and PrimeVue apply bridge.
- V1.1-C4: Add the configurator panel and wire the topbar/layout.
- V1.1-C5: Run full gates, browser/a11y sweeps, and close the tracker.

**Checkpoint V1.1-C — complete:** both guards GREEN (16/16), theme choices change live and survive
reload, panel keyboard/outside-click behavior verified, 88 JS tests, 21 PHP tests / 106 assertions,
76 axe checks, 36 pa11y checks, 32 routes / 128 viewport checks, and zero console errors pass.
Surface changes light surfaces only; dark keeps the preset's zinc scale to preserve AA contrast.

### Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `$t()` chain resets the installed dark-mode selector | High | Use `use({ useDefaultOptions: true })`; verify `.p-dark` after every palette change in browser |
| Persisted state restores a low-contrast combination | Medium | Defaults reproduce the passed Aura baseline; rerun axe/pa11y after switching presets and palettes |
| Panel focus escapes or traps unexpectedly | Medium | Non-modal disclosure; Escape returns focus to trigger; keyboard/focus sweep includes the open panel |
| Storage access throws in a locked-down browser | Low | Safe storage getter plus `try/catch` in read/write helpers |
| Surface palette override drops Aura's dark tokens | High | Supply `colorScheme.dark.surface` explicitly; static guard plus axe/pa11y in dark mode |
| Panel extends offscreen on narrow viewports | Medium | Fixed viewport anchoring with a width cap; 320/768/1024/1440 sweeps with the panel open |

### Open questions

None. Theme-control scope and localStorage persistence were confirmed by the user on
2026-11-29.

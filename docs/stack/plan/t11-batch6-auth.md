# Implementation Plan: T11 batch 6 — static auth pages

Source spec: `docs/stack/sakai-inventory.md`, rows 26–28.

## Overview

Port the upstream Sakai `/auth/login`, `/auth/access`, and `/auth/error` demo
views as static JavaScript-only pages. V1 excludes authentication, query-string
redirects, role checks, and auth guards, so the pages keep the upstream visual
purpose and form/link semantics without a login flow.

## Architecture Decisions

- Nest the three routes under `AppLayout` rather than reproducing upstream's
  full-screen `AppConfig simple` shell. This preserves the skip link, labelled
  `<main>`, route focus management, and dark-mode toggle already verified for
  every other route.
- Use local form state only in `Login.vue`: visible labels, id-linked errors,
  `role="status"` feedback, and no submission to any backend.
- Replace upstream `/demo/images/**` SVGs with PrimeIcons inside the existing
  bordered badge, so the starter stays self-contained.
- Keep the PrimeVue 5 per-SFC import convention and Tailwind 4 utilities; use
  `Button asChild` with `RouterLink` for the dashboard links because PrimeVue
  documents that as the link-customization API.
- File cap: 5 implementation files (`Login.vue`, `Access.vue`, `Error.vue`,
  `routes-demo-g.js`, `routes.js`), plus test and documentation files.

## Task List

### Phase 1: Route contract
- [x] Task 1: Add RED router tests for `login`, `accessDenied`, and `error`.
- [x] Task 2: Add lazy route records and wire them before the catch-all.

### Checkpoint: Route contract
- [x] `node --test tests/frontend/router.test.js` is RED before Task 2 and GREEN after.

### Phase 2: Static views
- [x] Task 3: Port `Login.vue` with local validation and status feedback.
- [x] Task 4: Port `Access.vue` and `Error.vue` with labelled icon badges and dashboard links.

### Checkpoint: Static views
- [x] `make npm-lint npm-build npm-test` passes.
- [x] axe/pa11y, keyboard/focus, viewport, and console-error gates pass for the new routes.

### Phase 3: Records and review
- [x] Task 5: Update `docs/stack/sakai-inventory.md` and the batch ledger.
- [x] Task 6: Code and accessibility reviews; commit once all Required findings are closed.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Static sign-in looks functional but does nothing | Confusing UX | Submit sets a visible `role="status"` message saying no data is submitted. |
| Nested shell differs from upstream full-screen auth pages | Parity deviation | Record the deviation in the inventory; keep landmarks and skip link. |
| Aura warning/danger tokens fail AA contrast | Contrast violation | Use AA-safe Tailwind overrides already proven in Button/Panels. |
| Missing upstream SVG assets | Broken images | Use `aria-hidden` PrimeIcons; headings carry the accessible names. |

## Open Questions

- None. Batch boundary chosen to stay within the ≤5 implementation-file cap.

# Spec Delta: Sakai Route Parity

Status: implemented
Capability id: `sakai-route-parity`
Parent spec: [`SPEC-v1.md`](SPEC-v1.md)
Capability map: [`capability-map-v1.1.md`](capability-map-v1.1.md)

> Post-implementation amendment (V1.1-J): the user explicitly asked for `/pages/source` to
> become a real page with links to this repository, upstream Sakai Vue, and PrimeVue. The
> route is now a local-only addition and no longer resolves to the catch-all. The
> "Current Behavior" section below records the pre-amendment baseline.

## Objective

Replace the ten remaining Sakai catch-all routes with local Vue views and add the four nested
`/uikit/menu/*` children, so the starter's route table matches the pinned upstream reference
without adding runtime dependencies or expanding into product features.

The consumer is a developer starting a larger project from this boilerplate. Success means
every in-scope upstream path resolves to a named local record, renders inside the persistent
Sakai shell with a descriptive title, is reachable from the menu or its nested links, and
passes the same browser gates as the V1 demo routes.

## Current Behavior

- V1 covers 17 primary upstream routes plus one partial route; ten primary routes and four
  nested menu children still fall through to the catch-all. See
  [`sakai-inventory.md`](../sakai-inventory.md).
- `assets/router/routes.js` builds the route table from `routes-demo-a.js` through
  `routes-demo-h.js` and ends with `:pathMatch(.*)*` named `not-found`.
- `AppMenu.vue` already links `/uikit/overlay` and `/uikit/media`, but those paths have no
  local records. The inventory's menu deviation still says all pending routes are omitted.
- `assets/app.js` installs Vue Router and PrimeVue configuration only; it does not install
  `ToastService` or `ConfirmationService`.
- `/pages/notfound` deliberately resolves to the catch-all; `/pages/source` did as well before
  the approved V1.1-J amendment, which added a local-only source-links route outside this delta.
- No global component registry, demo-data controller, image tree, auth flow, or chart library
  exists in the starter.

## New Behavior

### Primary routes

| Upstream path | Upstream name | Local name | Local title | Batch |
|---|---|---|---|---|
| `/uikit/overlay` | `overlay` | `overlay` | Overlay | I |
| `/uikit/media` | `media` | `media` | Media | J |
| `/uikit/menu` | — | `menu` on the child at `/uikit/menu` | Menu — Personal | J |
| `/uikit/message` | `message` | `message` | Message | I |
| `/uikit/file` | `file` | `file` | File | I |
| `/uikit/charts` | `charts` | `charts` | Charts | K |
| `/uikit/misc` | `misc` | `misc` | Misc | K |
| `/blocks` | `blocks` | `blocks` | Blocks | K |
| `/utilities/icons` | `icons` | `icons` | Icons | K |
| `/landing` | `landing` | `landing` | Landing | L |

### Nested menu routes

| Path | Local name | Local title | Component |
|---|---|---|---|
| `/uikit/menu` | `menu-personal` | Menu — Personal | `views/uikit/menu/PersonalDemo.vue` |
| `/uikit/menu/seat` | `menu-seat` | Menu — Seat | `views/uikit/menu/SeatDemo.vue` |
| `/uikit/menu/payment` | `menu-payment` | Menu — Payment | `views/uikit/menu/PaymentDemo.vue` |
| `/uikit/menu/confirmation` | `menu-confirmation` | Menu — Confirmation | `views/uikit/menu/ConfirmationDemo.vue` |

The `/uikit/menu` parent record keeps the upstream nesting shape: a lazy `Menu.vue` parent with
a nested `<RouterView />`, and four lazy children. Unlike the unnamed upstream parent and
children, the local children get names and titles so route announcements and static tests have
stable targets. This matches the documented approach for nested named routes.

### Implementation rules

1. Add batches I–L as lazy route modules following the existing `routes-demo-*.js` pattern and
   spread them before the catch-all in `assets/router/routes.js`.
2. Keep every new route under `AppLayout`, including `/landing`. Upstream places `/landing` at
   the top level, but the local deviation preserves the skip link, `<main>`, dark-mode toggle,
   route focus management, and menu on every route, consistent with the V1 auth-page decision.
3. Add discoverable `AppMenu.vue` links for all new primary routes. Keep the existing Not Found
   link unchanged; View Source was later repointed to the local `/pages/source` page by V1.1-J.
   Nested children are linked from the Menu parent view.
4. Install PrimeVue's bundled `ToastService` and `ConfirmationService` in `assets/app.js`; use
   `<Toast />`, `<ConfirmDialog />`, and useToast/useConfirm for Overlay, Message, File, and
   Menu confirmation demos. These are existing PrimeVue Community modules, not new packages.
5. Use local, inline fixtures instead of upstream demo endpoints, images, or network calls.
   Charts use accessible CSS/SVG markup with text alternatives; media, blocks, icons, and
   landing use PrimeIcons, local fixture data, or simple generated visuals.
6. Preserve current V1 boundaries: no auth, mail, observability, new runtime dependencies,
   TypeScript conversion, or changes to `/pages/notfound`; `/pages/source` is changed only by
   the explicit V1.1-J amendment.
7. Keep every overlay-capable component on `append-to="#overlay-target"` or
   `append-to="self"`. The shared target remains inside `<main>`, and
   `tests/frontend/overlay-targets.test.js` must stay green.
8. Update [`sakai-inventory.md`](../sakai-inventory.md) statuses, the menu deviation, and the
   batch ledger. Add task records to [`todo.md`](../tasks/todo.md) but do not rewrite shipped
   V1 tasks.

## Commands

Frontend commands run inside `sf-node`; the host does not need Node or npm.

```bash
make dev-up
make npm-build
make npm-lint npm-test
make dev-test
```

Per batch, write the route guard first and prove it RED before adding route records/views:

```bash
docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node \
  node --test tests/frontend/routes-demo-i.test.js
```

## Project Structure

| Path | Change |
|---|---|
| `assets/router/routes-demo-i.js` | Overlay, Message, File routes and services wiring |
| `assets/router/routes-demo-j.js` | Media and nested Menu routes |
| `assets/router/routes-demo-k.js` | Charts, Misc, Blocks, Icons routes |
| `assets/router/routes-demo-l.js` | Landing route |
| `assets/router/routes.js` | Import and spread batches I–L before the catch-all |
| `assets/app.js` | Install bundled Toast and Confirmation services |
| `assets/layout/AppMenu.vue` | Add links for newly covered primary routes |
| `assets/views/uikit/Overlay.vue` | Toast and overlay demo |
| `assets/views/uikit/Media.vue` | Local media gallery demo |
| `assets/views/uikit/Menu.vue` | Menu parent with nested links and `<RouterView />` |
| `assets/views/uikit/menu/*.vue` | Four nested menu children |
| `assets/views/uikit/Messages.vue` | Message severities via Toast |
| `assets/views/uikit/File.vue` | File demo with local status feedback |
| `assets/views/uikit/Chart.vue` | No-dependency chart demo |
| `assets/views/uikit/Misc.vue` | Badge/avatar/tag-style misc demo |
| `assets/views/utilities/Blocks.vue` | Local BlockViewer-style demo |
| `assets/views/utilities/Icons.vue` | Local icon fixture and search demo |
| `assets/views/pages/Landing.vue` | Local landing widgets inside the Sakai shell |
| `tests/frontend/routes-demo-i.test.js` … `routes-demo-l.test.js` | RED → GREEN route guards |
| `docs/stack/sakai-inventory.md` | Status, menu, and batch-ledger updates |
| `docs/stack/tasks/todo.md` | V1.1-B tasks and checkpoint |
| `docs/stack/plan/SPEC-v1.md` | Amendment note after the delta ships |

No `package.json`, lockfile, CI workflow, or environment file changes. No image or fixture is
loaded from an upstream CDN.

## Code Style

- Keep JavaScript SFCs, four-space indentation, double quotes in JS, and explicit PrimeVue 5
  component imports.
- Route records use the existing `{ path, name, meta: { title }, component: () => import(...) }`
  shape; omit the leading slash for nested paths except where upstream records use root paths.
- Route guards use `node:test`, `node:assert/strict`, injected stub components, and
  `createMemoryHistory()` like the existing route tests.
- Visible headings use `tabindex="-1"` and stable ids so the router focus hook can land on them.

## Testing Strategy

- RED first for each batch: add a focused route test, run it, then add records and views.
- Run `make npm-lint npm-test npm-build` and `make dev-test` after every batch.
- Run a full route sweep in the browser after all batches: the 17 V1-covered primary routes,
  the 10 new primary routes, the four nested menu children, plus `/pages/notfound` and the
  V1.1-J source page.
- For new routes, check zero console errors, axe-core and pa11y in light/dark themes, keyboard
  and focus behavior (including open Toast/ConfirmDialog/Menu/overlay states), and 320/768/1024/1440
  viewports.
- Confirm every new menu link navigates to the expected named route and that nested menu links
  keep the parent view rendered.
- Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion checks remain manual
  and untested; automated axe/pa11y cleanliness is not WCAG 2.2 AA conformance.

## Boundaries

- **Always:** prove each batch RED → GREEN; keep overlays inside the shared landmark; cite
  official docs for framework/component decisions; update the inventory and tracker; rerun the
  full browser sweep.
- **Ask first:** adding a runtime dependency, changing CI, changing `/pages/notfound` or
  `/pages/source`, adding auth/mail/observability behavior, or making `/landing` top-level.
- **Never:** read, print, stage, or commit a real PrimeUI key; use body portals for visible demo
  overlays; copy upstream image/CDN assets; weaken an existing gate; or leave a menu link to a
  catch-all route among the newly covered entries.

## Success Criteria

- [x] All ten in-scope primary paths and four nested menu paths resolve to local records before
      the catch-all, with stable names and titles.
- [x] All new primary routes have menu links; nested children are reachable from the Menu parent.
- [x] `/pages/notfound` still resolves to the unchanged catch-all; `/pages/source` now resolves
      to the local-only Source page added by V1.1-J.
- [x] No new runtime dependencies, CI changes, env-file changes, or PrimeUI-key handling.
- [x] Overlay-capable components retain explicit stable `append-to` targets.
- [x] Full `make npm-lint npm-test npm-build` and `make dev-test` gates pass.
- [x] Full browser sweep, axe/pa11y, keyboard/focus, viewport, and zero-console-error gates pass.
- [x] Inventory, tracker, README links, and the V1 amendment match the shipped routes.

## Out of Scope (Deferred)

- Strict TypeScript conversion.
- Auth, JWT, role guards, mail, observability, and multi-tenancy.
- A committed browser/E2E runner; [`SPEC-v1.md`](SPEC-v1.md) defers browser/E2E testing.
- `/pages/notfound` as a top-level named route; `/pages/source` was later added as a local-only
  page by V1.1-J.
- Copying the upstream asset tree or chart.js/datalabels dependencies.

## Open Questions

1. Approved: keep `/landing` inside `AppLayout` rather than reproducing the upstream top-level
   record. The shipped route has exactly two matched records, preserves the skip link/`<main>`/
   dark-mode toggle/route focus/menu, and is recorded as a deviation in
   [`../sakai-inventory.md`](../sakai-inventory.md).

## Sources

- Pinned reference router:
  <https://github.com/nadimattari/symfony-frankenphp/blob/c4896b8/assets/router/index.ts>
- Vue Router nested routes and named children:
  <https://router.vuejs.org/guide/essentials/nested-routes.html>
- PrimeVue 5 Toast requires `ToastService` and `useToast`:
  <https://primevue.dev/llms/components/toast.md>
- PrimeVue 5 ConfirmDialog requires `ConfirmationService` and `useConfirm`:
  <https://primevue.dev/llms/components/confirmdialog.md>
- PrimeVue 5 Menu `appendTo` defaults to `body` and supports router links:
  <https://primevue.dev/llms/components/menu.md>
- Installed dependency versions and explicit-import verification:
  <https://primevue.org/vite/#verify>
- Existing parity and deviation record: [`../sakai-inventory.md`](../sakai-inventory.md)

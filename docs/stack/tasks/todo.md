# Task List: SymfonyVueJS Starter V1

Source spec: [`../plan/SPEC-v1.md`](../plan/SPEC-v1.md)
Implementation plan: [`plan.md`](plan.md)

## Phase 1 — Foundation

### T1a — Base compose and env templates

**Description:** Define the single base Compose file and env templates for dev/test/prod.

**Acceptance criteria:**
- `compose.yaml` defines `sf-php` (FrankenPHP 8.4), `sf-node` (Node 22), `sf-db` (PostgreSQL 19.0), and a shared network/volume.
- Mercure hub is configured in the Caddy config referenced by `sf-php`.
- `.env`, `.env.test`, `.env.uat`, `.env.prod` contain non-secret defaults only; `.env*.local` remain ignored.
- No Apache, Node, or npm installed in the PHP service definition.

**Verification:**
- `docker compose -f compose.yaml config --quiet`
- `git check-ignore .env.local .env.uat.local .env.prod.local`

**Dependencies:** None

**Files:** `compose.yaml`, `.env`, `.env.test`, `.env.uat`, `.env.prod`

**Scope:** S

---

### T1b — Repo config baseline

**Description:** Align editor, ignore, and humans metadata with the approved decisions.

**Acceptance criteria:**
- `.editorconfig` uses 4 spaces for JS/Vue/TS/JSON/CSS/MD and 4 spaces elsewhere except Makefile tabs.
- `.gitignore` ignores `.idea/`, `.env*.local`, `vendor/`, `node_modules/`, `var/`, `public/build/`, OS files.
- `humans.txt` lists the planned stack and the humanstxt.org spec link.

**Verification:**
- `grep -A4 '*.{js' .editorconfig` shows `indent_size = 4`
- `git check-ignore -v .idea/ .env.local node_modules/`

**Dependencies:** None

**Files:** `.editorconfig`, `.gitignore`, `humans.txt`

**Scope:** S

---

### T2 — Environment overlays and Makefile

**Description:** Add thin dev/uat/prod overlays and Makefile entry points for all three environments.

**Acceptance criteria:**
- `compose.dev.yaml` mounts source, exposes local ports, uses dev Caddy config.
- `compose.uat.yaml` targets ARM64 RPi, plain HTTP on LAN port 9180, uses UAT Caddy config.
- `compose.prod.yaml` uses the shared external `internal-public-net` for `sf-php`, a private `symfonyvuejs-internal` network for `sf-db`/`sf-node`, worker mode, restart policy, and prod Caddy config; TLS is terminated by the external Caddy proxy.
- `Makefile` provides `dev-*`, `uat-*`, `prod-*` targets for `config`, `build`, `up`, `down`, `test`, and npm operations where relevant, plus an idempotent `prod-network` target.
- `make help` documents all targets.

**Verification:**
- `make dev-config && make uat-config && make prod-config`
- `make help | grep -E 'dev-|uat-|prod-'`
- `docker compose -f compose.yaml -f compose.prod.yaml config` shows `sf-php` on both networks and `sf-db`/`sf-node` only on `symfonyvuejs-internal`

**Dependencies:** T1a, T1b

**Files:** `compose.dev.yaml`, `compose.uat.yaml`, `compose.prod.yaml`, `Makefile`

**Scope:** M

---

### T3 — Images, Caddy/Mercure, PostgreSQL init

**Description:** Implement the container images and Caddy configurations referenced by Compose.

**Acceptance criteria:**
- `docker/php/Dockerfile` uses `dunglas/frankenphp` with PHP 8.4 extensions; no Apache, Node, or npm.
- `docker/node/Dockerfile` uses Node 22.
- `docker/caddy/Caddyfile` and `Caddyfile.uat` enable Mercure and rewrite extensionless client routes to the Twig shell while excluding `/api/*`, `/build/*`, and `/.well-known/mercure*`.
- `Caddyfile.prod` adds FrankenPHP worker mode behind the external TLS proxy; TLS is terminated outside the container.

**Verification:**
- `make dev-build`
- `docker compose ... run --rm sf-php php -v` reports PHP 8.4
- `docker compose ... run --rm sf-node node -v` reports Node 22
- `curl -I 'http://localhost:9180/.well-known/mercure?match=test'` returns 200 from the hub (Mercure 1.0 uses `match`, not `topic`)

**Dependencies:** T1a

**Files:** `docker/php/Dockerfile`, `docker/node/Dockerfile`, `docker/caddy/Caddyfile`, `docker/caddy/Caddyfile.uat`, `docker/caddy/Caddyfile.prod`

**Scope:** M

---

**Checkpoint A — Foundation**
- [x] `make dev-up` starts all services; DB healthy; Mercure reachable.
- [x] PHP 8.4 and Node 22 verified from inside their containers.
- [x] All three `make <env>-config` commands validate.
- [x] Human review before API work begins.

## Phase 2 — API and contracts

### T4 — Symfony/API Platform skeleton and health endpoint

**Description:** Establish the Symfony 7.4 backend with API Platform, Doctrine, OpenAPI, and a health endpoint.

**Acceptance criteria:**
- `composer.json` pins PHP 8.4, Symfony `7.4.*`, API Platform `^5.0`, Doctrine ORM `^3.2`; no Encore bundle.
- `extra.symfony.require` is `7.4.*` so Symfony components stay on the LTS line even though API Platform 5 also allows Symfony 8.
- API Platform test utilities come from `api-platform/test:^5.0@beta` using `ApiPlatform\Test\ApiTestCase`; the deprecated `ApiPlatform\Symfony\Bundle\Test\ApiTestCase` shim is not used.
- `/api` exposes OpenAPI in dev.
- `/health` returns 200 JSON.
- Functional test covers both endpoints.

**Verification:**
- `make dev-test`
- `curl -fsS http://localhost:9180/health`
- `curl -fsS http://localhost:9180/api/docs.json`

**Dependencies:** T3

**Files:** `.env`, `.env.test`, `.gitignore`, `Makefile`, `composer.json`, `composer.lock`, `docker/php/Dockerfile`, `bin/*`, `config/**`, `phpunit.dist.xml`, `public/index.php`, `src/**`, `symfony.lock`, `tests/**`

**Scope:** M

---

### T5 — Demo entity, migration, fixtures, API resource

**Description:** Add the minimal demo slice that exercises Doctrine and API Platform.

**Acceptance criteria:**
- `Demo` entity with a few scalar fields is exposed as a read-only API Platform resource.
- One initial Doctrine migration and one fixture set exist.
- Fixtures load cleanly and `/api/demos` returns the seeded records.
- Functional test asserts collection and item endpoints.

**Verification:**
- `make dev-test`
- `docker compose ... exec sf-php php bin/console doctrine:migrations:migrate --no-interaction`
- `docker compose ... exec sf-php php bin/console doctrine:fixtures:load --no-interaction`
- `curl -fsS http://localhost:9180/api/demos`

**Dependencies:** T4

**Files:** `README.md`, `composer.json`, `composer.lock`, `symfony.lock`, `Makefile`, `config/bundles.php`, `config/packages/doctrine.yaml`, `config/packages/doctrine_migrations.yaml`, `config/reference.php`, `config/services.yaml`, `src/Entity/Demo.php`, `src/Repository/DemoRepository.php`, `fixtures/DemoFixtures.php`, `migrations/Version20261127210348.php`, `tests/php/Api/DemoApiTest.php`

**Scope:** M

---

### T6 — JS API client and contract docs

**Description:** Define the frontend contract against OpenAPI without introducing TypeScript in V1.

**Acceptance criteria:**
- `assets/service/api.js` provides typed-by-JSDoc fetch methods for the demo endpoints.
- Shared error envelope documented in `docs/stack/contracts.md`.
- `node:test` covers success and failure paths.

**Verification:**
- `make npm-test`
- `make npm-lint`

**Dependencies:** T5

**Files:** `assets/service/api.js`, `assets/types/contracts.js`, `tests/frontend/api.test.js`, `docs/stack/contracts.md`, `package.json`, `package-lock.json`, `eslint.config.mjs`

**Scope:** S

---

**Checkpoint B — API slice**
- [x] `/api/demos` works through the JS client.
- [x] PHPUnit and `node:test` pass.
- [x] OpenAPI is available and no hand-written schema duplicates it.

## Phase 3 — Web

### T7 — Reprise, Vite, Twig shell, license key

**Description:** Replace Encore with Reprise/Vite and render the SPA shell from Symfony.

**Acceptance criteria:**
- Composer and npm manifests include Reprise; Encore is absent.
- `vite.config.js` defines the `app` entry using the Reprise plugin.
- `templates/base.html.twig` uses `reprise_entry_link_tags('app')` and `reprise_entry_script_tags('app')`.
- `PRIMEUI_LICENSE_KEY` flows env → Symfony parameter → Twig global → `window.PRIMEUI_LICENSE_KEY` with a CSP nonce.
- Vite build emits `entrypoints.json`.

**Verification:**
- `make npm-build`
- `make dev-test`
- `make npm-lint`
- Rendered shell contains Reprise tags; no key value committed.
- Empty key reaches `window.PRIMEUI_LICENSE_KEY`; PrimeUI's banner is checked when PrimeVue is registered in T8.

**Dependencies:** T3, T6

**Files:** `composer.json`, `composer.lock`, `symfony.lock`, `config/bundles.php`, `config/reference.php`, `config/services.yaml`, `config/packages/reprise.yaml`, `config/packages/twig.yaml`, `package.json`, `package-lock.json`, `vite.config.js`, `templates/base.html.twig`, `assets/app.js`, `src/Controller/SpaController.php`, `tests/php/Web/SpaShellTest.php`

**Scope:** M

---

### T8 — Sakai app shell and PrimeVue theme

**Description:** Bootstrap Vue, router, PrimeVue 5, Tailwind 4, and the Sakai shell entry.

**Acceptance criteria:**
- `App.vue` mounts the Sakai shell.
- Router handles history-mode routes covered by the Caddy fallback.
- PrimeVue 5 with `@primeuix/themes` and PrimeIcons is registered.
- Tailwind 4 + `tailwindcss-primeui` generate utilities; no PrimeFlex.
- All files use JavaScript only.

**Verification:**
- `make npm-build`
- `make npm-lint`
- `make npm-test`
- `make dev-test`
- Open `/` and a client-side route in the browser; no console errors.
- Empty key shows PrimeUI's license banner; no key value is committed.
- Link text meets WCAG AA contrast; route changes update the document title, announce through a polite live region, and move focus into the new view.

**CSP note:** PrimeVue's license banner and overlays set inline `style` attributes. The SPA response adds `style-src-attr 'unsafe-inline'` while `style-src` still requires the per-request nonce for style elements. Revisit this relaxation before adding origins or user-controlled styles in later tasks.

**Dependencies:** T7

**Files:** `package.json`, `package-lock.json`, `eslint.config.mjs`, `vite.config.js`, `postcss.config.cjs`, `assets/app.js`, `assets/App.vue`, `assets/layout/AppLayout.vue`, `assets/views/HomeView.vue`, `assets/views/NotFoundView.vue`, `assets/router/index.js`, `assets/router/routes.js`, `assets/router/accessibility.js`, `assets/styles/app.css`, `assets/styles/tailwind.css`, `src/Controller/SpaController.php`, `templates/base.html.twig`, `tests/frontend/router.test.js`, `tests/frontend/router-accessibility.test.js`, `tests/php/Web/SpaShellTest.php`

**Scope:** M

---

### T9 — Sakai layout chrome

**Description:** Port the Sakai topbar, menu, sidebar, footer, and layout wrapper.

**Acceptance criteria:**
- Layout renders consistently across routes.
- Navigation uses Vue Router with no full-page reloads.
- Dark mode and responsive behavior follow the reference port.

**Verification:**
- Browser check of three routes with menu/sidebar/footer visible.
- `npm run lint`

**Dependencies:** T8

**Files:** `assets/layout/AppLayout.vue`, `AppTopbar.vue`, `AppMenu.vue`, `AppSidebar.vue`, `AppFooter.vue`

**Scope:** M

---

### T10 — Sakai demo pages A

**Description:** Port the first batch of upstream Sakai demo views and supporting components.

**Acceptance criteria:**
- Dashboard and CRUD-style demo pages render with the layout chrome.
- Demo data comes from the JS API client where applicable.
- Route guards from `assets/router` work.

**Verification:**
- `npm run test:js`
- Browser check each covered route.

**Dependencies:** T9

**Files:** `assets/views/Dashboard.vue`, `assets/views/CrudDemo.vue`, `assets/components/DemoTable.vue`, `assets/router/routes-demo-a.js`, `tests/frontend/routes-a.test.js`

**Scope:** M

---

### T11 — Sakai demo pages B (repeatable batches)

**Description:** Port all remaining upstream Sakai demo views/components. Repeat this task pattern until the upstream inventory is exhausted; each batch stays at ≤5 files.

**Acceptance criteria:**
- Every upstream Sakai demo route is reachable.
- No missing imports, removed PrimeVue 3 APIs, or PrimeFlex dependencies.
- A route inventory doc lists covered routes and any deliberate deviations.

**Verification:**
- Browser check every route with zero console errors.
- `npm run build && npm run lint`

**Dependencies:** T9

**Files:** Up to 5 files per batch, plus `docs/stack/sakai-inventory.md`

**Scope:** M per batch

#### T11 batch 6 — static auth pages

Plan: `docs/stack/plan/t11-batch6-auth.md`

- [x] RED route tests for `/auth/login`, `/auth/access`, `/auth/error`.
- [x] Lazy records in `routes-demo-g.js`, wired before the catch-all.
- [x] Static `Login.vue` with local validation and `role="status"` feedback.
- [x] Static `Access.vue` and `Error.vue` with named icon badges and dashboard links.
- [x] Inventory/ledger updated; gates, reviews, and one batch commit complete.

**Checkpoint:** `make npm-lint npm-build npm-test`, axe/pa11y, keyboard/focus, 320/768/1024/1440 viewports, zero console errors.

#### T11 batch 7 — Table and List demos

Plan: `docs/stack/plan/t11-batch7-table-list.md`

- [x] RED route tests for `/uikit/table` and `/uikit/list`.
- [x] Lazy records in `routes-demo-h.js`, wired before the catch-all.
- [x] `Table.vue` with global/column filters, sorting, selection, and expansion backed by inline fixtures.
- [x] `List.vue` with DataView list/grid layouts, sorting, pagination, and local cart feedback.
- [x] Inventory/ledger updated; gates, reviews, and one batch commit complete.

**Checkpoint:** `make npm-lint npm-build npm-test`, axe/pa11y (including open filter menus), keyboard/focus, 320/768/1024/1440 viewports, zero console errors.

---

**Checkpoint C — Web**
- [x] Full Sakai demo navigable with JavaScript only.
- [x] Reprise build and Twig shell verified.
- [x] PrimeUI key handling verified with empty and non-empty sentinel values; the real key was not read or printed.

## Phase 4 — Quality and docs

### T12 — PHP quality gates

**Description:** Add PHPStan level 6, PHP-CS-Fixer/ECS, and composer validation.

**Acceptance criteria:**
- [x] `phpstan.neon` configured at level 6.
- [x] Formatter config committed.
- [x] `make dev-test` runs PHPUnit, PHPStan, formatter check, and `composer validate`.

**Verification:**
- [x] `make dev-test` passes with no suppressed errors.

**Dependencies:** T4

**Files:** `phpstan.neon`, `.php-cs-fixer.dist.php` (or `ecs.php`), `composer.json`, `Makefile`

**Scope:** S

---

### T13 — JS quality gates

**Description:** Finalize ESLint flat config and Prettier with 4-space JS/Vue indentation.

**Acceptance criteria:**
- [x] `.prettierrc` sets `tabWidth: 4`.
- [x] `eslint.config.mjs` covers `assets/**/*.js`, `*.vue`, and `vite.config.js`.
- [x] `npm run lint` and `npm run test:js` are green.

**Verification:**
- [x] `npm run lint && npm run test:js` in `sf-node`
- [x] `grep tabWidth .prettierrc`

**Dependencies:** T6

**Files:** `eslint.config.mjs`, `.prettierrc`, `package.json`

**Scope:** S

---

### T14 — GitHub Actions CI

**Description:** Run all gates on pull requests to `main`.

**Acceptance criteria:**
- [x] Workflow triggers on PR/push to `main`.
- [x] Uses Compose services for PHP tests with PostgreSQL 19.0.
- [x] Runs `composer validate`, PHPStan, PHPUnit, formatter check, ESLint, `node:test`, and Vite build.
- [x] No secrets required for CI to pass.

**Verification:**
- [x] Workflow parsed locally and every gate command reproduced locally; GitHub Actions run `46150742558` at commit `6f98648` passed on a fresh checkout with no secrets.

**Dependencies:** T12, T13

**Files:** `.github/workflows/ci.yml`, `docs/stack/ci.md`

**Scope:** S

---

### T15 — README, ADRs, docs layout

**Description:** Document the starter and record the non-obvious decisions.

**Acceptance criteria:**
- [x] `README.md` describes the stack, three environments, commands, and PrimeUI license handling.
- [x] ADRs cover: Reprise now vs deferral, PostgreSQL 19.0, JS→TS plan, PrimeVue 5 Community license, three-env matrix, and the prod public/private network split.
- [x] `docs/stack/`, `docs/stack/plan/`, `docs/stack/tasks/`, `docs/app/`, `docs/app/plan/`, `docs/app/tasks/` exist with placeholders.
- [x] All internal links resolve.

**Verification:**
- [x] Link check over `README.md` and `docs/**`
- [x] `make help` output matches README command table

**Dependencies:** T1b, T14

**Files:** `README.md`, `docs/stack/README.md`, `docs/app/README.md`, `docs/stack/adr/0001-reprise-now.md`, `docs/stack/adr/0002-postgres-19.md`, `docs/stack/adr/0003-js-to-ts.md`, `docs/stack/adr/0004-prod-network-split.md`, `docs/stack/adr/0005-primevue-community-license.md`, `docs/stack/adr/0006-three-environment-matrix.md`

**Scope:** M

---

### T16 — Spec, capability map, plan, task files

**Description:** Commit the approved planning artifacts under the project docs layout.

**Acceptance criteria:**
- [x] `SPEC-v1.md` and `capability-map.md` live in `docs/stack/plan/`.
- [x] The plan and authoritative task tracker live in `docs/stack/tasks/plan.md` and `docs/stack/tasks/todo.md`.
- [x] Task status checkboxes match actual progress; no stale unchecked items.

**Verification:**
- [x] All four files render on GitHub with no broken relative links.
- [x] Task checkboxes match the final verified state; all Checkpoint D gates are closed.

**Dependencies:** None (write during implementation; update status as work completes)

**Files:** `docs/stack/plan/SPEC-v1.md`, `docs/stack/plan/capability-map.md`, `docs/stack/tasks/plan.md`, `docs/stack/tasks/todo.md`

**Scope:** S

---

**Checkpoint D — Complete**
- [x] All gates green locally and in CI: PHPUnit 21 tests/106 assertions, PHPStan level 6, Composer validation, PHP-CS-Fixer dry run, ESLint, `node:test` 50 tests, Vite build, and GitHub Actions run `46150742558` on `6f98648`.
- [x] `make prod-config` validates and the prod image builds with worker mode; the image contains `public/index.php`, `public/build/entrypoints.json`, `vendor/autoload.php`, `vendor/autoload_runtime.php`, and `bin/console`.
- [x] Full Sakai demo renders without console errors: 20-route SPA/heading/target sweep, axe-core in light and dark themes, pa11y WCAG2AA, focus, keyboard, menu links, target sizes, and 320/768/1024/1440 viewport sweeps all clean. Popup-open → SPA-navigate reproduction passes on Input, Float Label, Invalid State, and Table with a stable `#overlay-target`, no stale popups, and focus on the new heading.
- [x] Docs, ADRs, spec, plan, and task files match the implementation: 54 internal links resolve and `make help` matches all 29 README command entries.
- [x] Required review personas completed; blockers and high findings resolved, deferred items recorded below. Ready for merge.

### Review dispositions

Resolved before sign-off:
- Fresh-checkout CI built assets before `sf-node` was running; the build now runs after `make dev-up` and before PHPUnit, confirmed by GitHub Actions run `46150742558`.
- The prod image started worker mode without source, vendor, or assets; it is now a self-contained multi-stage image with a runtime-only dev/UAT stage and `.dockerignore`.
- `SpaShellTest` depended on `DemoApiTest` to create the schema; it now creates and drops its own test schema.
- Overlay-capable PrimeVue components that defaulted to `body` now declare an explicit stable target, guarded by `tests/frontend/overlay-targets.test.js` (RED → GREEN).
- `actions/checkout` is pinned to the immutable `v6.1.0` commit SHA; Sakai inventory, README a11y scope, Prettier spec wording, and prod TLS wording match the implementation.

Deferred, with reasons:
- A committed browser/E2E runtime regression suite (Playwright/Vitest) is not added: `SPEC-v1.md` explicitly defers browser/E2E testing and adding a runner would change V1 dependencies. The popup-open → navigation reproduction was run locally and is recorded above; the committed guard is static.
- Static asset `Cache-Control` headers were deferred in V1 because the finding was pre-existing and not a release blocker; V1.1-A now adds them.
- Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion checks remain manual and untested. Automated axe/pa11y cleanliness is not WCAG 2.2 AA conformance.

---

# V1.1 — Follow-up work

Source specs: [`../plan/SPEC-static-asset-cache.md`](../plan/SPEC-static-asset-cache.md)
(V1.1-A, complete) and [`../plan/SPEC-sakai-route-parity.md`](../plan/SPEC-sakai-route-parity.md)
(V1.1-B).
Capability map: [`../plan/capability-map-v1.1.md`](../plan/capability-map-v1.1.md).
Implementation plan: [`plan-v1.1.md`](plan-v1.1.md).

## V1.1-A — Static asset cache headers

### V1.1-A1 — Add the failing static Caddyfile guard

**Description:** Add a `node:test` guard that reads the dev, UAT, and prod Caddyfiles and
asserts the required hashed-asset policy before any Caddyfile is edited.

**Acceptance criteria:**
- [x] `tests/frontend/static-asset-cache.test.js` asserts an immutable header for hashed
      `/build/*` files, `no-cache` for `/build/entrypoints.json`, and unchanged API/Mercure/PHP
      handlers in all three Caddyfiles.
- [x] The focused test is RED against the current Caddyfiles for the expected missing-header
      reason.
- [x] The test uses 4 spaces, double quotes, `node:test`, and `node:assert/strict`.

**Verification:**
- [x] Focused test fails: `make dev-up` then
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/static-asset-cache.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** None

**Files likely touched:**
- `tests/frontend/static-asset-cache.test.js`

**Scope:** S

---

### V1.1-A2 — Add cache headers to all three Caddyfiles

**Description:** Implement the minimal Caddyfile changes that satisfy the new guard.

**Acceptance criteria:**
- [x] A named matcher selects only hashed `/build/*` files with the approved extensions.
- [x] Hashed files get `Cache-Control: public, max-age=31536000, immutable`.
- [x] `/build/entrypoints.json` gets `Cache-Control: no-cache`; all other handlers remain as
      shipped in V1.

**Verification:**
- [x] Focused static test transitions RED → GREEN.
- [x] `make dev-config uat-config prod-config` all pass.
- [x] All three Caddyfiles adapt cleanly through `frankenphp adapt --config - --adapter caddyfile`.

**Dependencies:** V1.1-A1

**Files likely touched:**
- `docker/caddy/Caddyfile`
- `docker/caddy/Caddyfile.uat`
- `docker/caddy/Caddyfile.prod`

**Scope:** S

---

### V1.1-A3 — Verify runtime headers and full gates

**Description:** Confirm the policy against a running dev stack and rerun the project's full
quality gates.

**Acceptance criteria:**
- [x] A hashed asset from `entrypoints.json` returns `public, max-age=31536000, immutable`.
- [x] `entrypoints.json` returns `no-cache` and no `immutable`; shell, health, API, and Mercure
      paths do not gain `immutable`.
- [x] `/`, `/uikit/formlayout`, and `/uikit/table` render with zero console errors.

**Verification:**
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass: 53 JS tests, 21 PHPUnit
      tests/106 assertions, PHPStan clean, Composer valid, formatter clean.
- [x] `curl -sSI` checks listed in `SPEC-static-asset-cache.md` pass against a rebuilt dev stack;
      the hashed filename came from `entryPoints.app` in `public/build/entrypoints.json`.
- [x] Browser sweep records zero console errors on all three routes.

**Dependencies:** V1.1-A2

**Files likely touched:** None (verification only)

**Scope:** S

---

### V1.1-A4 — Align docs and close the deferred finding

**Description:** Record the shipped cache policy and close the deferred static-asset finding
without rewriting the V1 spec.

**Acceptance criteria:**
- [x] Runtime docs describe the hashed-asset policy and the `entrypoints.json` exception.
- [x] CI docs state that the static guard runs through `make npm-test`, with no workflow
      change.
- [x] The V1.1-A tasks and checkpoint are closed in this tracker.

**Verification:**
- [x] Internal links in changed docs resolve.
- [x] `make help` still matches the README command table.
- [x] `git status` is clean after the scoped commit.

**Dependencies:** V1.1-A3

**Files likely touched:**
- `docs/stack/README.md`
- `docs/stack/ci.md`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

## Checkpoint V1.1-A — Static asset cache headers complete

- [x] Focused static test proven RED → GREEN.
- [x] Dev/UAT/prod compose configs validate.
- [x] Runtime headers, full gates, and zero-console-error sweep pass.
- [x] Docs and tracker match implementation.

---

# V1.1-B — Sakai route parity

Source spec: [`../plan/SPEC-sakai-route-parity.md`](../plan/SPEC-sakai-route-parity.md).

## V1.1-B1 — Add the failing PrimeVue service guard

**Description:** Add a `node:test` guard that requires `app.js` to install PrimeVue's bundled
Toast and Confirmation services before the source is edited.

**Acceptance criteria:**
- [x] `tests/frontend/primevue-services.test.js` asserts that `assets/app.js` imports
      `ToastService` from `primevue/toastservice` and `ConfirmationService` from
      `primevue/confirmationservice` and calls `app.use(...)` for both.
- [x] The focused test is RED against the current `app.js` for the expected missing service
      wiring.
- [x] The guard uses 4 spaces, double quotes, `node:test`, and `node:assert/strict`.

**Verification:**
- [x] Focused test fails: `make dev-up` then
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/primevue-services.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Source check:** installed `primevue@5.0.5` ships both `primevue/toastservice` and
`primevue/confirmationservice`; official PrimeVue docs require each service as an app plugin.

**Dependencies:** V1.1-A4 (module order; no code dependency)

**Files likely touched:**
- `tests/frontend/primevue-services.test.js`

**Scope:** S

---

### V1.1-B2 — Install bundled Toast and Confirmation services

**Description:** Make the service guard GREEN by installing the two services already shipped in
the installed PrimeVue 5 package.

**Acceptance criteria:**
- [x] `assets/app.js` imports and installs `ToastService` and `ConfirmationService`.
- [x] No package manifest, lockfile, CI workflow, or environment file changes.
- [x] No PrimeUI license key is read, printed, staged, or committed.

**Verification:**
- [x] Focused service test transitions RED → GREEN.
- [x] `make npm-lint npm-test npm-build` passes: 55 JS tests, ESLint clean, Vite build clean.

**Dependencies:** V1.1-B1

**Files likely touched:**
- `assets/app.js`

**Scope:** XS

---

**Checkpoint V1.1-B foundation:** service guard RED → GREEN; 55 JS tests green; no dependency
change.

---

### V1.1-B3 — Add the failing batch I route guard

**Description:** Add a focused route guard for Overlay, Message, and File before any batch I
route record exists.

**Acceptance criteria:**
- [x] `tests/frontend/routes-demo-i.test.js` asserts `/uikit/overlay`, `/uikit/message`, and
      `/uikit/file` resolve to names `overlay`, `message`, and `file` with titles Overlay,
      Message, and File.
- [x] Each route is nested under `AppLayout` with a lazy child component.
- [x] The guard is RED for all three paths; unknown paths still resolve to `not-found`.

**Verification:**
- [x] Focused test fails with all three paths resolving to `not-found`:
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/routes-demo-i.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** V1.1-B2

**Files likely touched:**
- `tests/frontend/routes-demo-i.test.js`

**Scope:** S

---

### V1.1-B4 — Add Overlay and Message routes and views

**Description:** Add the first two batch I routes, lazy views, and the Message menu link.

**Acceptance criteria:**
- [x] `routes-demo-i.js` defines lazy `overlay` and `message` records and is spread before the
      catch-all in `assets/router/routes.js`.
- [x] `Overlay.vue` uses `useConfirm` with `<ConfirmDialog />` and a Dialog appended to
      `#overlay-target`; `Messages.vue` uses `useToast` through the installed `ToastService`.
      PrimeVue 5's `<Toast />` has no `appendTo` prop, so it portals to its own container while
      a visible `role="status"` result remains in `<main>`; this is recorded for B16 docs.
- [x] `AppMenu.vue` links `/uikit/message` and keeps the existing `/uikit/overlay` link; no link
      to a catch-all route is added.

**Verification:**
- [x] The batch I guard is GREEN for Overlay and Message and RED only for File, so the full
      `make npm-test` suite is expected to fail on that one pending case until B5.
- [x] `make npm-lint npm-build` passes; `tests/frontend/overlay-targets.test.js` stays green.
- [x] Browser smoke of both routes, including dialog open/close, confirmation accept, and a
      toast, records zero console errors.

**Dependencies:** V1.1-B3

**Files likely touched:**
- `assets/router/routes-demo-i.js`
- `assets/router/routes.js`
- `assets/views/uikit/Overlay.vue`
- `assets/views/uikit/Messages.vue`
- `assets/layout/AppMenu.vue`

**Scope:** M

---

### V1.1-B5 — Add the File route and view

**Description:** Complete batch I with the File demo and its menu link.

**Acceptance criteria:**
- [x] `routes-demo-i.js` defines the lazy `file` record with title File.
- [x] `File.vue` uses a `customUpload` FileUpload with local file metadata and `useToast` for
      feedback; no request is made and no file is stored. No overlay-capable component is used,
      and the PrimeVue 5 `<Toast />` exception from B4 remains recorded for B16 docs.
- [x] `AppMenu.vue` links `/uikit/file`.

**Verification:**
- [x] Focused batch I test transitions fully GREEN: four cases pass including the unchanged
      catch-all check.
- [x] `make npm-lint npm-test npm-build` passes: 59 JS tests, ESLint clean, Vite build clean.
- [x] Browser smoke of `/uikit/overlay`, `/uikit/message`, and `/uikit/file` renders with the
      expected headings and zero console errors. On `/uikit/file`, selecting a local fixture
      updates the in-main status and a clear action resets it.

**Source check:** official PrimeVue FileUpload docs confirm `customUpload`, `auto`, and the
`uploader` event for a local-only demo; installed `primevue@5.0.5` exposes the same props.

**Dependencies:** V1.1-B4

**Files likely touched:**
- `assets/router/routes-demo-i.js`
- `assets/views/uikit/File.vue`
- `assets/layout/AppMenu.vue`

**Scope:** S

---

**Checkpoint V1.1-B batch I:** three routes render from menu links; batch guard GREEN (59 JS
tests); overlay guard green; browser sweep records zero console errors. The PrimeVue 5 Toast
portal exception is documented in B4 and carried into B16 closure.

---

### V1.1-B6 — Add the failing batch J route guard

**Description:** Add a focused guard for Media, Menu, and the four nested menu paths before
their records exist.

**Acceptance criteria:**
- [x] `tests/frontend/routes-demo-j.test.js` asserts `/uikit/media` resolves to `media` with two
      matched records under `AppLayout`.
- [x] It asserts `/uikit/menu`, `/uikit/menu/seat`, `/uikit/menu/payment`, and
      `/uikit/menu/confirmation` resolve to `menu-personal`, `menu-seat`, `menu-payment`, and
      `menu-confirmation` with the approved titles and three matched records. The named `menu`
      parent is checked at `matched[1]`; the exact `/uikit/menu` path resolves to its default
      child, matching the approved spec.
- [x] The guard is RED for the five in-scope paths; unknown paths still resolve to `not-found`.

**Verification:**
- [x] Focused test fails with all five in-scope paths resolving to `not-found` while the
      catch-all case passes:
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/routes-demo-j.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** V1.1-B5

**Files likely touched:**
- `tests/frontend/routes-demo-j.test.js`

**Scope:** S

---

### V1.1-B7 — Add the Media route and view

**Description:** Add Media as a self-contained gallery route with its existing menu link.

**Acceptance criteria:**
- [x] `routes-demo-j.js` defines the lazy `media` record and is spread before the catch-all in
      `assets/router/routes.js`.
- [x] `Media.vue` uses six local gradient visuals with descriptive `role="img"` labels and
      decorative PrimeIcons; there is no `<img>` element, upstream asset, or CDN request.
- [x] The existing `/uikit/media` menu link remains valid; the batch J guard is GREEN for Media
      and RED only for the four pending Menu cases.

**Verification:**
- [x] `make npm-lint npm-build` passes. The full `make npm-test` suite is expected to fail only
      on the four pending Menu cases until B9 (61 pass / 4 fail).
- [x] Browser smoke of `/uikit/media` renders with zero console errors, no `<img>` elements, a
      named selected visual, and a working local tile selection.

**Dependencies:** V1.1-B6

**Files likely touched:**
- `assets/router/routes-demo-j.js`
- `assets/router/routes.js`
- `assets/views/uikit/Media.vue`

**Scope:** S

---

### V1.1-B8 — Add the Menu parent and first nested child

**Description:** Add the nested Menu parent, its Personal child, and the Menu menu link while
keeping the route table buildable.

**Acceptance criteria:**
- [x] `routes-demo-j.js` defines a lazy `menu` parent with a nested `<RouterView />` parent view
      and a `menu-personal` child with title "Menu — Personal".
- [x] `Menu.vue` links the Personal child and leaves room for the other three children; links
      use `RouterLink` and have accessible names.
- [x] `AppMenu.vue` links `/uikit/menu`; the batch J guard is GREEN for Media and Personal and
      RED only for the three remaining children.

**Verification:**
- [x] `make npm-lint npm-build` passes. The full `make npm-test` suite is expected to fail only
      on the three pending Menu children until B9 (62 pass / 3 fail).
- [x] Browser smoke shows the parent view and Personal child together, with a working local
      action and zero console errors.

**Source check:** Vue Router's official nested-routes guide confirms a parent `<RouterView />` with
children; the installed `vue-router@5.5.3` resolves the empty child path at `/uikit/menu`.

**Dependencies:** V1.1-B7

**Files likely touched:**
- `assets/router/routes-demo-j.js`
- `assets/views/uikit/Menu.vue`
- `assets/views/uikit/menu/PersonalDemo.vue`
- `assets/layout/AppMenu.vue`

**Scope:** M

---

### V1.1-B9 — Add the remaining three Menu children

**Description:** Complete batch J with Seat, Payment, and Confirmation children.

**Acceptance criteria:**
- [x] `routes-demo-j.js` defines lazy `menu-seat`, `menu-payment`, and `menu-confirmation`
      children with titles "Menu — Seat", "Menu — Payment", and "Menu — Confirmation".
- [x] The child views use local fixtures; `ConfirmationDemo.vue` uses `useConfirm` with
      `<ConfirmDialog />` and `<Toast />`, and the confirm options set
      `appendTo: "#overlay-target"`. No other overlay-capable component is used. Toast keeps the
      same PrimeVue 5 portal exception recorded in B4.
- [x] `Menu.vue` links all four children; the focused batch J test is fully GREEN.

**Verification:**
- [x] Focused batch J test transitions GREEN: six cases pass including the catch-all check.
- [x] `make npm-lint npm-test npm-build` passes: 65 JS tests, ESLint clean, Vite build clean;
      `overlay-targets.test.js` stays green.
- [x] Browser smoke of all four nested paths keeps the parent view rendered, shows all four
      child links, opens the confirmation dialog inside `#overlay-target` and `<main>`, accepts
      it, and records zero console errors.

**Dependencies:** V1.1-B8

**Files likely touched:**
- `assets/router/routes-demo-j.js`
- `assets/views/uikit/menu/SeatDemo.vue`
- `assets/views/uikit/menu/PaymentDemo.vue`
- `assets/views/uikit/menu/ConfirmationDemo.vue`
- `assets/views/uikit/Menu.vue`

**Scope:** M

---

**Checkpoint V1.1-B batch J:** six paths resolve; nested navigation keeps the parent view;
confirmation dialog stays inside the main landmark; 65 JS tests green and browser sweep has zero
console errors.

---

### V1.1-B10 — Add the failing batch K route guard

**Description:** Add a focused guard for Charts, Misc, Blocks, and Icons before their records
exist.

**Acceptance criteria:**
- [x] `tests/frontend/routes-demo-k.test.js` asserts `/uikit/charts`, `/uikit/misc`, `/blocks`,
      and `/utilities/icons` resolve to `charts`, `misc`, `blocks`, and `icons` with titles
      Charts, Misc, Blocks, and Icons under `AppLayout`.
- [x] The guard asserts the catch-all still handles unknown paths and is RED for all four paths.

**Verification:**
- [x] Focused test fails with all four paths resolving to `not-found` while the catch-all case
      passes:
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/routes-demo-k.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** V1.1-B9

**Files likely touched:**
- `tests/frontend/routes-demo-k.test.js`

**Scope:** S

---

### V1.1-B11 — Add Charts and Misc routes and views

**Description:** Add the first two batch K routes with no new chart dependency.

**Acceptance criteria:**
- [x] `routes-demo-k.js` defines lazy `charts` and `misc` records and is spread before the
      catch-all in `assets/router/routes.js`.
- [x] `Chart.vue` uses a local SVG with `<title>`, `<desc>`, and a visible four-row data table;
      there is no `chart.js` import. `Misc.vue` uses initials avatars, local icon names, and plain
      tag buttons with no `badgeClass` or `p-button-warning`.
- [x] `AppMenu.vue` links Charts and Misc; the batch K guard is GREEN for both and RED only for
      Blocks and Icons.

**Verification:**
- [x] `make npm-lint npm-build` passes with no package manifest change. The full `make npm-test`
      suite is expected to fail only on the two pending batch K cases until B12 (68 pass / 2
      fail).
- [x] Browser smoke of `/uikit/charts` and `/uikit/misc` renders with zero console errors; the
      chart exposes its SVG title/description and four table rows, and the Misc tag selection
      updates the in-main status.

**Dependencies:** V1.1-B10

**Files likely touched:**
- `assets/router/routes-demo-k.js`
- `assets/router/routes.js`
- `assets/views/uikit/Chart.vue`
- `assets/views/uikit/Misc.vue`
- `assets/layout/AppMenu.vue`

**Scope:** M

---

### V1.1-B12 — Add Blocks and Icons routes and views

**Description:** Complete batch K with local Blocks and Icons demos.

**Acceptance criteria:**
- [x] `routes-demo-k.js` defines lazy `blocks` and `icons` records with titles Blocks and Icons.
- [x] `Blocks.vue` provides three local BlockViewer-style fixtures with starter snippets;
      `Icons.vue` uses 38 locally declared PrimeIcons classes with a search filter. No upstream
      snippets, images, or network data are used.
- [x] `AppMenu.vue` links `/blocks` and `/utilities/icons`; the focused batch K test is fully
      GREEN.

**Verification:**
- [x] Focused batch K test transitions GREEN: five cases pass including the catch-all check.
- [x] `make npm-lint npm-test npm-build` passes: 70 JS tests, ESLint clean, Vite build clean; no
      package manifest change.
- [x] Browser smoke of both routes renders with zero console errors. Block selection updates the
      in-main snippet status; icon search narrows 38 local fixtures to the two `pi-arrow-*`
      icons and selection updates `aria-pressed`.

**Source check:** every icon class in `Icons.vue` was checked against installed
`primeicons@8.0.2`; Blocks snippets are starter-authored rather than copied upstream.

**Dependencies:** V1.1-B11

**Files likely touched:**
- `assets/router/routes-demo-k.js`
- `assets/views/utilities/Blocks.vue`
- `assets/views/utilities/Icons.vue`
- `assets/layout/AppMenu.vue`

**Scope:** M

---

**Checkpoint V1.1-B batch K:** four routes reachable from the menu; focused guard and full suite
GREEN (70 JS tests); overlay guard green; browser sweep has zero console errors; no runtime
dependency added.

---

### V1.1-B13 — Add the failing batch L route guard

**Description:** Add a focused guard for `/landing` before its record exists.

**Acceptance criteria:**
- [x] `tests/frontend/routes-demo-l.test.js` asserts `/landing` resolves to name `landing`,
      title Landing, and exactly two matched records with `AppLayout` first.
- [x] The guard is RED for `/landing` and leaves the catch-all unchanged.

**Verification:**
- [x] Focused test fails with `/landing` resolving to `not-found` while the catch-all case passes:
      `docker compose -f compose.yaml -f compose.dev.yaml exec -T sf-node node --test tests/frontend/routes-demo-l.test.js`.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** V1.1-B12

**Files likely touched:**
- `tests/frontend/routes-demo-l.test.js`

**Scope:** S

---

### V1.1-B14 — Add the Landing route and view

**Description:** Complete batch L with a six-widget landing page inside the Sakai shell.

**Acceptance criteria:**
- [x] `routes-demo-l.js` defines the lazy `landing` record and is spread before the catch-all in
      `assets/router/routes.js`.
- [x] `Landing.vue` uses six local widget panels (welcome, stats, quick links, activity,
      reviewers, and focus controls), generated gradients and decorative PrimeIcons, and a
      `tabindex="-1"` heading for route focus. No network data or upstream image is used.
- [x] `AppMenu.vue` links `/landing` from the Home group; the focused batch L test is GREEN and
      the route is not top-level (exactly two matched records).

**Verification:**
- [x] Focused batch L test transitions GREEN: both cases pass including the catch-all check.
- [x] `make npm-lint npm-test npm-build` passes: 72 JS tests, ESLint clean, Vite build clean.
- [x] Browser smoke navigates through the `/landing` menu link, shows the shell, skip link,
      `#overlay-target` inside `<main>`, all six widget panels, and focus on
      `h1#landing-heading[tabindex="-1"]`; selecting a focus control updates `aria-pressed` and
      the in-main status, with zero console errors.

**Source check:** every PrimeIcon class used by the landing widgets was checked against installed
`primeicons@8.0.2`.

**Dependencies:** V1.1-B13

**Files likely touched:**
- `assets/router/routes-demo-l.js`
- `assets/router/routes.js`
- `assets/views/pages/Landing.vue`
- `assets/layout/AppMenu.vue`

**Scope:** M

---

**Checkpoint V1.1-B batch L:** `/landing` keeps `AppLayout`, the menu link works, heading focus
lands on `h1#landing-heading`, all six local widget panels render, guard is GREEN (72 JS tests),
and the browser sweep records zero console errors.

---

### V1.1-B15 — Run full gates and the complete browser sweep

**Description:** Verify every in-scope route, the unchanged catch-all targets, and all project
gates after the last batch.

**Acceptance criteria:**
- [x] All 17 V1-covered primary routes, 10 new primary routes, and four nested menu children
      render with zero console errors.
- [x] `/pages/notfound` and `/pages/source` still resolve to the unchanged catch-all.
- [x] axe-core and pa11y are clean in light/dark themes, including open Toast, ConfirmDialog,
      Menu, and other overlay states; keyboard/focus and 320/768/1024/1440 viewports pass.
- [x] Every new menu link navigates to its expected route; nested links keep the parent view;
      no overlay-capable component fails the static target guard.
- [x] Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion remain explicitly
      manual and untested.

**Verification:**
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass; all batch guards and
      `overlay-targets.test.js` stay green.
- [x] Browser sweep records zero console errors across the full route set.
- [x] Internal links in changed docs resolve and `make help` still matches the README command
      table.

**Dependencies:** V1.1-B14

**Files likely touched:** None (verification only)

**Scope:** S

---

**Checkpoint V1.1-B15:** 32-route shell sweep and 128 viewport checks clean; 74 dynamic axe checks
and 34 pa11y checks clean in both themes with open overlays; 13 focus sweeps, ten menu links,
four nested links, and five keyboard interactions pass with zero console errors. `make
npm-lint npm-test npm-build` passes 72 JS tests and `make dev-test` passes 21 tests/106 assertions.
Aura contrast findings were fixed with PrimeVue `contrast` severity and a fixed emerald toast
token. Manual screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion checks are
still untested.

---

### V1.1-B16 — Align inventory, spec amendment, and tracker

**Description:** Record the shipped route parity in the inventory, V1 amendment, plan, and
tracker without rewriting completed tasks.

**Acceptance criteria:**
- [x] `sakai-inventory.md` marks all ten primary and four nested routes Covered, updates the
      summary counts, the Menu/Components deviations, and the batch ledger for I–L.
- [x] `SPEC-v1.md` gains an amendment note pointing to the shipped route-parity delta; the
      delta's open question records the approved `/landing` deviation.
- [x] V1.1-B tasks and checkpoints are closed in this tracker.

**Verification:**
- [x] Internal links in changed docs resolve.
- [x] `make help` still matches the README command table.
- [x] `git status` is clean after the scoped commit.

**Dependencies:** V1.1-B15

**Files likely touched:**
- `docs/stack/sakai-inventory.md`
- `docs/stack/plan/SPEC-v1.md`
- `docs/stack/plan/SPEC-sakai-route-parity.md`
- `docs/stack/tasks/plan-v1.1.md`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

## Checkpoint V1.1-B — Sakai route parity complete

- [x] All focused batch guards proven RED → GREEN.
- [x] Full JS/PHP gates and overlay static guard green.
- [x] Complete browser sweep, axe/pa11y, keyboard/focus, viewport, and zero-console-error gates
      pass.
- [x] Inventory, plan, spec amendment, links, and tracker match the shipped routes.

---

### V1.1-C1 — Record the theme configurator delta spec and tasks

**Description:** Define the local topbar configurator before writing implementation code.

**Acceptance criteria:**
- [x] `SPEC-theme-configurator.md` records the objective, current behavior, decisions, scope,
      success criteria, and sources.
- [x] The user-confirmed decisions are recorded: Primary/Surface/Presets only, no Menu Mode,
      localStorage persistence, dark toggle retained, native toggle buttons.
- [x] The capability map and V1.1 plan include the new module and its build order.

**Verification:**
- [x] Internal links in changed docs resolve.
- [x] `git status` is clean after the scoped commit.

**Dependencies:** V1.1-B16

**Files likely touched:**
- `docs/stack/plan/SPEC-theme-configurator.md`
- `docs/stack/plan/capability-map-v1.1.md`
- `docs/stack/tasks/plan-v1.1.md`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-C2 — Prove the configurator guards RED

**Description:** Write focused frontend guards for the persisted state adapter and the topbar
panel wiring, then prove they fail against the current tree.

**Acceptance criteria:**
- [x] `tests/frontend/theme-state.test.js` covers defaults, normalization, safe read/write,
      palette lookup, and the primary preset extension.
- [x] `tests/frontend/theme-configurator.test.js` covers the topbar trigger, panel markup,
      labelled groups, layout wiring, and absence of Menu Mode.
- [x] Both focused tests fail before implementation with module-not-found or missing-markup
      errors.

**Verification:**
- [x] Focused `node --test` run records the RED result (5 tests, 0 pass) before any implementation
      file exists.

**Dependencies:** V1.1-C1

**Files likely touched:**
- `tests/frontend/theme-state.test.js`
- `tests/frontend/theme-configurator.test.js`

**Scope:** S

---

### V1.1-C3 — Add the persisted theme state adapter

**Description:** Implement the pure state module and the PrimeVue apply bridge.

**Acceptance criteria:**
- [x] `theme-state.js` exports the storage key, defaults, palette data, normalization, safe
      read/write, next-state helper, and primary preset extension.
- [x] `theme-apply.js` applies preset and primary extension through `$t()` with
      `useDefaultOptions: true`, writes the chosen palette to `colorScheme.light.surface` and Aura's
      zinc palette to `colorScheme.dark.surface`, and does not touch `.p-dark`.
- [x] The focused state guard turns GREEN without any UI change (11/11).

**Verification:**
- [x] Focused state test passes; `make npm-lint npm-test` stays green.

**Dependencies:** V1.1-C2

**Files likely touched:**
- `assets/layout/theme-state.js`
- `assets/layout/theme-apply.js`

**Scope:** M

---

### V1.1-C4 — Add the topbar configurator and wire layout state

**Description:** Add the accessible panel, topbar trigger, and layout state wiring.

**Acceptance criteria:**
- [x] `AppConfigurator.vue` renders labelled Primary, Surface, and Presets groups with
      `aria-pressed` toggle buttons and visible focus rings; no Menu Mode control exists. The panel
      is viewport-anchored so it stays on screen at 320px.
- [x] `AppTopbar.vue` exposes a `Theme configurator` trigger with `aria-controls` and
      `aria-expanded`, and closes the panel on Escape with focus return and on outside pointer
      press.
- [x] `AppLayout.vue` reads and applies stored state, persists every change through one
      `updateTheme` path, keeps `darkMode` computed from that state, and closes the panel on route
      change.
- [x] The focused markup guard turns GREEN (16/16 with the dark-surface regression guard).

**Verification:**
- [x] `make npm-lint npm-test npm-build` passes; browser smoke confirms live changes, reload
      persistence, Escape, outside click, route close, and four viewports with zero console errors.

**Dependencies:** V1.1-C3

**Files likely touched:**
- `assets/layout/AppConfigurator.vue`
- `assets/layout/AppTopbar.vue`
- `assets/layout/AppLayout.vue`

**Scope:** M

---

### V1.1-C5 — Run full gates and close the tracker

**Description:** Verify the configurator against the same gates used for V1.1-B and record the
result.

**Acceptance criteria:**
- [x] Full JS/PHP gates, overlay static guard, and internal doc links pass.
- [x] axe and pa11y are clean in light/dark with the configurator panel open; keyboard/focus and
      320/768/1024/1440 viewport sweeps pass; route sweep has zero console errors.
- [x] Spec status, capability map, plan, and tracker match the shipped behavior.
- [x] Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion remain explicitly
      manual and untested.

**Verification:**
- [x] `make npm-lint npm-test npm-build` (88/88) and `make dev-test` (21 tests / 106 assertions)
      pass; all 76 dynamic axe checks and 36 pa11y checks pass; `make help` matches the README
      command table.
- [x] `git status` is clean after the scoped commit.

**Dependencies:** V1.1-C4

**Files likely touched:** None (verification and docs only)

**Scope:** S

---

## Checkpoint V1.1-C — Theme configurator complete

- [x] Both focused guards proven RED → GREEN.
- [x] Primary, Surface, Preset, and dark choices persist and restore together.
- [x] Full JS/PHP gates and browser/a11y/viewport/keyboard sweeps pass with zero console errors.
- [x] Spec, capability map, plan, links, and tracker match the shipped UI.

---

# V1.1-D — Batch 7 accessibility follow-up

Source: manual accessibility audit of `/uikit/list` and `/uikit/table`. The cart names,
sort name, empty-result status, and filter focus ring were already corrected in the
shipped batch-7 code; these tasks add guards so they stay fixed, and close the one
remaining gap: PrimeVue 5 portals the filter dialog to `BODY`, so the app background
needs an explicit inert guard while the dialog is open.

### V1.1-D1 — Add the failing batch-7 accessibility guard

**Description:** Add a focused `node:test` guard for the five audited behaviors before
editing the components.

**Acceptance criteria:**
- [x] The guard checks that every List cart `aria-label` starts with its visible label and
      appends the product name.
- [x] The guard checks that the List sort combobox is labelled by its visible
      "Sort products" label.
- [x] The guard checks that the Table filter watcher announces a zero-result count in
      the existing status region.
- [x] The guard checks that the scoped observer makes the app background inert when the
      filter dialog renders and releases it when the dialog closes.
- [x] The guard checks that the shared CSS gives portalled filter inputs and buttons a
      2px emerald focus ring in light and dark themes.

**Verification:**
- [x] Focused test is RED only on the missing inert guard; the four already-fixed
      behaviors pass.
- [x] `make npm-lint` passes with the new test file.

**Dependencies:** V1.1-C5 (module order; no code dependency)

**Files likely touched:**
- `tests/frontend/table-filter-a11y.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-D2 — Make the filter dialog background inert

**Description:** Close the remaining dialog semantics gap without changing PrimeVue or
adding a dependency.

**Acceptance criteria:**
- [x] A scoped `MutationObserver` captures the trigger and marks the background islands
      inert after a column filter dialog renders, leaving `#overlay-target` and its
      ancestors live so Select dropdowns opened from the dialog still work; inert is
      removed when the dialog closes and the observer is disconnected on unmount.
- [x] Concurrent or overlapping dialog mounts are counted so one close cannot release
      inert while another dialog is still open.
- [x] Focus returns to the captured trigger after the dialog closes, including Escape.
- [x] No package, lockfile, workflow, or environment file changes; no PrimeUI key is
      read, printed, staged, or committed.

**Verification:**
- [x] Focused test transitions GREEN.
- [x] Browser check confirms: trigger → dialog input focused, Tab stays inside, background
      inert while open, Escape closes and returns focus, zero console errors.
- [x] Light and dark computed focus outlines remain 2px and ≥3:1 against adjacent colors.

**Source check:** PrimeVue 5.0.5 `DataTable` renders the filter overlay through a bare
`Portal`, so it is always parented to `BODY`; there is no `appendTo` prop for this menu.
Official DataTable docs state the popup has `role="dialog"`, `aria-modal`, and trapped
focus, with Tab inside and Escape to hide. Official Pass Through docs expose component
lifecycle hooks via `pt.hooks`, but PrimeVue 5.0.5 `DataTable` overrides `BaseComponent`'s
`mounted`, `updated`, and `beforeUnmount` without calling `_hook`, and section-level
`onVnodeMounted` attributes are not invoked. A native `MutationObserver` on the BODY
portal is the verified local adaptation.

**Dependencies:** V1.1-D1

**Files likely touched:**
- `assets/views/uikit/Table.vue`

**Scope:** S

---

### V1.1-D3 — Correct the stale filter-overlay documentation

**Description:** Align the route inventory and tracker with the verified runtime.

**Acceptance criteria:**
- [x] The Table row no longer claims column filter popovers stay inside `<main>`.
- [x] The inventory records the `BODY` portal, the local inert guard, the AA focus ring,
      the live filter result, and the accessible cart/sort names.
- [x] The batch-7 deviation row reflects the same behavior.

**Verification:**
- [x] Internal links in changed docs resolve.
- [x] `make help` still matches the README command table.

**Dependencies:** V1.1-D2

**Files likely touched:**
- `docs/stack/sakai-inventory.md`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-D4 — Run full gates and close the follow-up

**Description:** Verify the complete follow-up against the project's standing gates and
record the result.

**Acceptance criteria:**
- [x] Full JS/PHP gates, overlay static guard, and internal doc links pass.
- [x] axe and pa11y are clean on `/uikit/table` and `/uikit/list` in light and dark;
      keyboard, focus, viewport, and route sweeps pass with zero console errors.
- [x] Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion remain
      explicitly manual and untested.
- [x] Tracker checkboxes and checkpoint match the shipped behavior.

**Verification:**
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] `git status` is clean after the scoped commit.

**Dependencies:** V1.1-D3

**Files likely touched:**
- `docs/stack/tasks/todo.md`

**Scope:** S

---

## Checkpoint V1.1-D — Batch 7 accessibility follow-up complete

- [x] Focused guard proven RED → GREEN.
- [x] Filter dialog background is inert while open; focus starts inside and returns to
      the trigger on close.
- [x] All five audited findings are guarded and documented.
- [x] Full gates and browser/a11y sweeps pass with zero console errors.

---

### V1.1-E — Make the Sakai sidebar viewport-scrollable

**Description:** Fix the reported layout bug where the desktop sidebar grows to its
content height and its lower menu links are outside the viewport.

**Acceptance criteria:**
- [x] A focused guard proves the fixed sidebar is missing its bottom viewport constraint.
- [x] The desktop sidebar is bounded by `top-14` and `bottom-0` and keeps
      `overflow-y-auto`, so the full 26-link menu is reachable by internal scrolling.
- [x] The final "View Source" link is reachable by scrolling at 900px, 768px, and
      720px viewport heights, with zero console errors.
- [x] No runtime dependency, workflow, package, lockfile, or environment file changes.

**Verification:**
- [x] Focused guard transitions GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check confirms the sidebar's `scrollHeight` exceeds `clientHeight` and its
      bottom edge equals the viewport bottom.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

**Dependencies:** V1.1-D4 (follow-up bug report)

**Files likely touched:**
- `assets/layout/AppSidebar.vue`
- `tests/frontend/sidebar-scroll.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

## Checkpoint V1.1-E — Sidebar scrolling complete

- [x] Fixed sidebar is constrained by `top-14` and `bottom-0`.
- [x] All 26 menu links are reachable by internal scrolling at desktop and mobile widths.
- [x] Focused guard, full gates, and browser/a11y sweeps pass with zero console errors.

---

### V1.1-F — Ring the selected configurator swatch

**Description:** Give the selected Primary and Surface color buttons a visible ring so
the choice is perceivable without relying on `aria-pressed` alone.

**Acceptance criteria:**
- [x] A focused guard proves the selected swatches currently have no visible ring state.
- [x] Selected Primary and Surface swatches use a high-contrast ring with a matching
      offset in both light and dark themes.
- [x] The emerald keyboard focus indicator remains visible and does not overlap the
      selected ring.
- [x] Preset buttons and other configurator behavior are unchanged.
- [x] No runtime dependency, workflow, package, lockfile, or environment file changes.

**Verification:**
- [x] Focused guard transitions GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check confirms the ring moves with the selection, focus stays distinct,
      and there are zero console errors.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

**Dependencies:** V1.1-E (follow-up UI request)

**Files likely touched:**
- `assets/layout/AppConfigurator.vue`
- `tests/frontend/theme-configurator.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

## Checkpoint V1.1-F — Selected configurator swatch ring complete

- [x] Selected Primary and Surface swatches show a neutral offset ring in both themes.
- [x] Keyboard focus keeps its emerald outline at a separate offset.
- [x] Focused guard, full gates, and browser/a11y sweeps pass with zero console errors.

---

### V1.1-G — Fix Sakai dashboard widget rendering

**Description:** Repair the two dashboard widgets copied from upstream Sakai: broken
Recent Sales images and the Revenue Stream widget that is rendered but not wired in.

**Acceptance criteria:**
- [x] Focused guards prove both rendering faults before the fix.
- [x] Recent Sales thumbnails use CSP-safe inline SVG data URIs instead of a blocked
      external image host, with meaningful alternative text.
- [x] Revenue Stream uses the dependency-free SVG plus data-table pattern already used
      by the starter, preserving the upstream quarterly values and theme tokens.
- [x] `Dashboard.vue` imports the Revenue Stream widget it renders.
- [x] New overlay-capable widgets declare the stable overlay target and the full lint
      gate is green.
- [x] Icon-only buttons have discernible names and accent text/chart labels meet
      WCAG 2.2 AA contrast in light and dark themes.

**Verification:**
- [x] Focused guards transition GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check confirms five visible product thumbnails and the Revenue Stream
      chart render with zero console errors.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

---

## Checkpoint V1.1-G — Sakai dashboard widgets render complete

- [x] Recent Sales thumbnails render from CSP-safe inline SVG data URIs.
- [x] Revenue Stream renders without a chart.js dependency and has a text alternative.
- [x] Dashboard imports every widget it renders.
- [x] Focused guards, full gates, and browser/a11y sweeps pass with zero console errors.

**Dependencies:** V1.1-F (follow-up UI request)

**Files likely touched:**
- `assets/components/dashboard/RecentSalesWidget.vue`
- `assets/components/dashboard/RevenueStreamWidget.vue`
- `assets/views/Dashboard.vue`
- `tests/frontend/recent-sales-images.test.js`
- `tests/frontend/revenue-stream-widget.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-H — Restore Sakai Input two-column layout

**Description:** Upstream
[`InputDoc.vue`](https://github.com/primefaces/sakai-vue/blob/master/src/views/uikit/InputDoc.vue)
uses a `flex flex-col gap-8 md:flex-row` wrapper with two `md:w-1/2` columns. The local
`Input.vue` stacked all four cards vertically. Group the text/value cards in the first
column and the selection/input-group cards in the second while keeping the local
accessibility labels and fixtures.

**Acceptance criteria:**
- [x] A focused guard proves the missing two-column wrapper before the fix.
- [x] The page uses the upstream responsive wrapper and two equal-width columns.
- [x] Narrow selection controls stay full width until `xl` so 1024px and 768px viewports
      do not overflow.

**Verification:**
- [x] Focused guards transition GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check confirms two side-by-side columns at 1440/1024/768px and a stacked
      layout at 375px, with zero console errors and no horizontal overflow.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

---

## Checkpoint V1.1-H — Sakai Input two-column layout complete

- [x] Input cards are grouped into the upstream two-column layout from `md` upward.
- [x] Selection controls do not force horizontal overflow at intermediate widths.
- [x] Focused guards, full gates, and browser/a11y sweeps pass with zero console errors.

**Dependencies:** V1.1-G (follow-up UI request)

**Files likely touched:**
- `assets/views/uikit/Input.vue`
- `tests/frontend/input-two-column-layout.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-I — Fix overlapping Float Label placeholders

**Description:** The historical Sakai Float Label demo wraps each control with only a
`<label>`; the local page also added `placeholder` text to five controls. PrimeVue's
default `over` variant draws the label inside the field until focus/value, so those
placeholders compete with the label (most visibly on Select and MultiSelect). Remove
the placeholders so the floating label is the only prompt, as in upstream.

**Acceptance criteria:**
- [x] A focused guard proves the placeholder/label combination before the fix.
- [x] All ten `FloatLabel` examples keep their `<label>` and no longer declare a
      `placeholder`.
- [x] Focusing a field moves its label clear of the input text area.

**Verification:**
- [x] Focused guards transition GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check finds no placeholder text or label collisions at 1440/1024/768/375px,
      with zero console errors and no horizontal overflow.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

---

## Checkpoint V1.1-I — Float Label placeholders removed

- [x] Float Label prompts are provided by labels alone, matching upstream Sakai.
- [x] Labels move clear of their inputs on focus.
- [x] Focused guards, full gates, and browser/a11y sweeps pass with zero console errors.

**Dependencies:** V1.1-H (follow-up UI request)

**Files likely touched:**
- `assets/views/uikit/FloatLabel.vue`
- `tests/frontend/float-label-placeholders.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-J — Add source links page

**Description:** The requested `/pages/source` route currently falls through to the SPA
not-found view. Add a focused Source page with links to this repository, the upstream
Sakai Vue project, and PrimeVue. Keep the links clearly named, safe in a new tab, and
large enough for pointer and touch input.

**Acceptance criteria:**
- [x] A focused guard proves the missing route and links before the implementation.
- [x] `/pages/source` renders inside the Sakai layout with the document title `Source`.
- [x] The page links to `https://github.com/nadimattari/SymfonyVueJS`,
      `https://github.com/primefaces/sakai-vue`, and `https://primevue.dev/`.
- [x] External links use `target="_blank"`, `rel="noopener noreferrer"`, a screen-reader
      new-tab notice, and visible labels.
- [x] Link targets are at least 24 CSS px tall.

**Verification:**
- [x] Focused guards transition GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser check confirms all three links, no horizontal overflow, keyboard order,
      and zero console errors at 1440/1024/768/375px.
- [x] Axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.

---

## Checkpoint V1.1-J — Source links page added

- [x] `/pages/source` is a real route with a labelled heading and three external links.
- [x] External links follow the project's safe-link and contrast conventions.
- [x] Focused guards, full gates, and browser/a11y sweeps pass with zero console errors.

**Dependencies:** V1.1-I (follow-up UI request)

**Files likely touched:**
- `assets/views/pages/Source.vue`
- `assets/router/routes-demo-c.js`
- `tests/frontend/source-page.test.js`
- `docs/stack/sakai-inventory.md`
- `docs/stack/plan/SPEC-sakai-route-parity.md`
- `docs/stack/tasks/plan-v1.1.md`
- `docs/stack/plan/capability-map-v1.1.md`
- `docs/stack/tasks/todo.md`

**Scope:** S

---

### V1.1-K — Document starter status and finalize menu grouping

**Description:** The starter intentionally stops short of a one-for-one upstream Sakai port;
several demos are simplified or omitted. Document that this is a stable, reviewable baseline
while inviting future pull requests. Keep the side menu grouping consistent with the current
PrimeFaces Sakai source by placing Timeline with the UI component demos and listing Icons
before Blocks.

**Acceptance criteria:**
- [x] README states that the starter is not a complete upstream port, names representative
      simplified or omitted demos, and invites focused pull requests.
- [x] `AppMenu.vue` places Timeline in the UI Components group after Charts and before Misc.
- [x] `AppMenu.vue` lists Icons before Blocks in the UI Components group.
- [x] A focused guard proves the menu grouping before the change.

**Verification:**
- [x] Focused guard transitions RED → GREEN.
- [x] `make npm-lint npm-test npm-build` and `make dev-test` pass.
- [x] Browser, axe/pa11y, keyboard/focus, viewport, and route sweeps pass with zero console errors.
- [x] Internal Markdown links resolve and `make help` matches the README command table.

---

## Checkpoint V1.1-K — Starter closeout documented

- [x] The README sets accurate expectations about upstream demo parity and contributions.
- [x] The Sakai menu grouping reflects the final local layout.
- [x] Focused guards, full gates, and browser/a11y sweeps pass with zero console errors.

**Dependencies:** V1.1-J (follow-up UI request)

**Files likely touched:**
- `README.md`
- `assets/layout/AppMenu.vue`
- `tests/frontend/app-menu-groups.test.js`
- `docs/stack/tasks/todo.md`

**Scope:** S

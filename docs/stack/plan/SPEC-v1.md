# Spec: SymfonyVueJS Starter — V1

Status: approved
Date: 2026-11-27
Amended: 2026-11-28 — API Platform changed from `^4.2` to `^5.0`.
Amended: 2026-11-28 — V1.1 added immutable caching for hashed `/build/*` assets and
`no-cache` for `entrypoints.json`; see [`SPEC-static-asset-cache.md`](SPEC-static-asset-cache.md).
Amended: 2026-11-28 — V1.1-B completed route parity for the ten remaining primary Sakai paths
and four nested menu children; see [`SPEC-sakai-route-parity.md`](SPEC-sakai-route-parity.md).
`/landing` remains inside `AppLayout` as an approved deviation.
Target repository: `nadimattari/SymfonyVueJS`

## Objective

Create a greenfield starter for larger Symfony projects:

- Symfony 7.4 LTS backend with API Platform and PostgreSQL
- FrankenPHP/Caddy runtime with an embedded Mercure hub
- Vue 3.5 + PrimeVue 5 Community + full upstream Sakai demo
- A Twig-rendered SPA shell whose assets are built by Symfony Reprise + Vite
- Three explicit environments: `dev` (local), `test/uat` (Raspberry Pi), `prod` (VPS)
- CI/quality gates on every pull request

Success: `docker compose up` works in all three environments, all gates pass, OpenAPI and a health endpoint respond, the full Sakai demo renders without console errors, and docs/ADRs match the implementation.

## Approved decisions

1. **Frontend mode:** framework-integrated SPA shell. Symfony renders a minimal Twig shell; Vue mounts into it; Caddy rewrites extensionless client routes back to the shell.
2. **Asset pipeline:** adopt Symfony Reprise now (not Encore, not standalone Vite). Requires PHP 8.4+, Vite 7/8, Node 22.18+/24.11+/26+, Symfony 7.4/8.
3. **Runtime:** FrankenPHP with Caddy; Mercure hub in Caddy; separate Node 22 container for frontend tooling; no Apache or Node in the PHP image.
4. **Database:** PostgreSQL 19.0, the current stable major as of 2026-11-19. Accepted risk: it is 8 days old; fall back to 18.7 only with explicit approval.
5. **PrimeVue:** 5.0.5 Community. License key read only from env, passed through Twig to `window.PRIMEUI_LICENSE_KEY`; never committed; annual renewal documented.
6. **Web language:** JavaScript in V1. Strict TypeScript conversion is a follow-up delta spec / main-repo release, using `nadimattari/symfony-frankenphp` as the migration blueprint.
7. **Scope:** core stack + CI/quality gates only. No auth/JWT, mail/Mailpit, observability stack, multi-tenancy, or domain features.
8. **Sakai scope:** keep the full upstream demo. Cleanup/trimming is the responsibility of the app developer building from the starter.
9. **Code style:** JS/Vue use **4 spaces**; PHP uses 4 spaces; `.editorconfig` must be updated from the currently committed 2-space JS/Vue rule.
10. **Environments:** `dev` local, `test/uat` on an ARM64 Raspberry Pi over plain HTTP on LAN port 9180, `prod` on a VPS over HTTPS with FrankenPHP worker mode. Makefile provides targets for all three.
11. **Prod networking:** apps built from this starter share the external `internal-public-net` with the VPS Caddy proxy. Only `sf-php` joins it; `sf-db` and `sf-node` stay on a private Compose network. Dev and UAT keep all containers on one network.
12. **API Platform:** use the current stable 5.x line, `^5.0`. Version 5 requires Symfony 7.4+ and PHP 8.2+, so it fits the pinned Symfony `7.4.*` and PHP 8.4 stack.

## Capability map

See `capability-map.md`. Module ids: `runtime`, `api`, `contracts`, `web`, `quality`, `docs`.
Build order:

```mermaid
flowchart LR
    runtime --> api --> contracts --> web --> quality --> docs
```

## Tech stack

| Layer              | Choice                                                                               |
|--------------------|--------------------------------------------------------------------------------------|
| PHP                | 8.4                                                                                  |
| Symfony            | `7.4.*` LTS                                                                          |
| API                | API Platform `^5.0`, Doctrine ORM `^3.2`, Doctrine migrations                        |
| Database           | PostgreSQL 19.0                                                                      |
| Runtime            | `dunglas/frankenphp` with Caddy, Mercure hub in Caddy, worker mode in prod           |
| Frontend toolchain | Node 22, Vite 8, `symfony/reprise`, `@symfony/reprise`                               |
| UI                 | Vue 3.5, PrimeVue 5.0.5, `@primeuix/themes`, PrimeIcons, full Sakai demo, Tailwind 4 |
| Tests              | PHPUnit (`simple-phpunit`), `node:test`                                              |
| Static analysis    | PHPStan level 6                                                                      |
| Formatting         | PHP-CS-Fixer or ECS, ESLint flat config, Prettier (`tabWidth: 4`)                    |
| CI                 | GitHub Actions                                                                       |

## Commands

Frontend commands run inside `sf-node`; the host does not need Node/npm.

| Task                 | Command                                                                    |
|----------------------|----------------------------------------------------------------------------|
| Start dev stack      | `make dev-up`                                                              |
| Validate dev compose | `make dev-config`                                                          |
| Build dev images     | `make dev-build`                                                           |
| PHP tests            | `make dev-test`                                                            |
| JS tests             | `make dev-npm-test`                                                        |
| Lint JS              | `make dev-npm-lint`                                                        |
| Build assets         | `make dev-npm-build`                                                       |
| Watch assets         | `make dev-npm-watch`                                                       |
| UAT stack (RPi)      | `make uat-up`, `make uat-config`, `make uat-test`                          |
| Prod stack (VPS)     | `make prod-config`, `make prod-build`, `make prod-network`, `make prod-up` |

Underlying compose pattern:

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d
docker compose -f compose.yaml -f compose.uat.yaml up -d
docker compose -f compose.yaml -f compose.prod.yaml up -d --build
```

Reprise Twig tags:

```twig
{{ reprise_entry_link_tags('app') }}
{{ reprise_entry_script_tags('app') }}
```

## Project structure

```text
compose.yaml
compose.dev.yaml
compose.uat.yaml
compose.prod.yaml
Makefile
.env
.env.test
.env.uat
.env.prod
docker/php/Dockerfile
docker/node/Dockerfile
docker/caddy/Caddyfile
docker/caddy/Caddyfile.uat
docker/caddy/Caddyfile.prod
docker/db/postgres/
assets/app.js
assets/App.vue
assets/components/
assets/layout/
assets/router/
assets/service/
assets/types/
assets/store/
assets/styles/
vite.config.js
config/packages/api_platform.yaml
config/packages/doctrine.yaml
config/packages/mercure.yaml
config/packages/twig.yaml
migrations/
fixtures/
src/Controller/
src/Entity/
src/Repository/
templates/base.html.twig
templates/app.html.twig
tests/php/
tests/frontend/
docs/stack/
docs/stack/plan/
docs/stack/tasks/
docs/app/
docs/app/plan/
docs/app/tasks/
```

Local-only files remain gitignored: `.env.local`, `.env.dev.local`, `.env.uat.local`, `.env.prod.local`, `config/jwt/` if ever added, `node_modules/`, `vendor/`, `public/build/`, `var/`.

## Code style

- PHP: PSR-12/Symfony conventions, attributes for routing and ORM, 4 spaces.
- JS/Vue: 4 spaces, Prettier defaults with `tabWidth: 4`, ESLint flat config, SFCs use `lang="js"`.
- JSDoc for service/contract shapes so the later TypeScript conversion is mechanical.
- No TypeScript syntax in V1 assets.
- YAML/Twig: 4 spaces.
- Keep LF line endings via `.editorconfig` and `.gitattributes`.

Example JS style:

```js
export function apiUrl(path) {
    return `/api${path}`;
}
```

## Testing strategy

- PHPUnit functional tests: health endpoint, OpenAPI availability, demo API resource.
- `node:test` tests: API client, route guards, service modules.
- Static/dynamic gates: `composer validate`, PHPStan level 6, PHP-CS-Fixer/ECS, ESLint, Prettier config, `npm run test:js`, Vite production build. Prettier is configured but not enforced as a check in V1.
- CI runs all gates on pull requests to `main`.
- Coverage may be reported but is not gated in V1.
- Browser/E2E testing is deferred.

## Boundaries

- **Always:** run gates before commit; keep secrets in env only; use Doctrine migrations; keep OpenAPI as the contract source; update docs with behavior changes.
- **Ask first:** dependency major upgrades, changing bundler, changing DB engine, adding auth/mail/observability, modifying CI gates.
- **Never:** commit PrimeUI license keys or JWT keys; edit vendored `.opencode/` without updating `THIRD_PARTY_NOTICES.md`; hand-edit generated OpenAPI artifacts; weaken gates to get green.

## Success criteria

- [ ] `make dev-up` starts `sf-php`, `sf-node`, `sf-db`, and the Mercure hub; no Apache or Node in the PHP image.
- [ ] `php bin/console about` reports Symfony 7.4 on PHP 8.4.
- [ ] `/health` returns 200 and `/api` exposes OpenAPI.
- [ ] Vite/Reprise build generates `entrypoints.json`; Twig shell renders Reprise script/link tags.
- [ ] Caddy serves the Twig shell for extensionless client routes but leaves `/api/*`, `/build/*`, and Mercure untouched.
- [ ] PrimeUI key comes only from env; no key in git; empty key shows the expected license banner.
- [ ] PHPUnit, `node:test`, PHPStan level 6, lint, and build pass locally and in CI.
- [ ] `make prod-config` validates and the prod image builds with worker mode enabled.
- [ ] Full Sakai demo is navigable with no console errors.
- [ ] README, `docs/stack/**`, ADRs, and plan/task files match the implementation.

## Out of scope (deferred)

- Strict TypeScript main-repo conversion (V2).
- Auth/JWT, mail/Mailpit, observability stack, multi-tenancy, domain features.
- Playwright/E2E, Rsbuild, Encore compatibility shims, admin tooling.

## Sources

- API Platform 5 Symfony getting started (current version, Doctrine ORM bridge): https://api-platform.com/docs/symfony/
- API Platform 4.4 → 5.0 upgrade guide (breaking changes, `api-platform/test` move): https://api-platform.com/docs/core/upgrade-guide/#api-platform-44-to-50
- `api-platform/core` v5.0.9 manifest (PHP `>=8.2`, Symfony `^7.4 || ^8.0`, serializer `^7.4.9`): https://github.com/api-platform/core/blob/v5.0.9/composer.json
- Symfony 7.4 skeleton manifest (`extra.symfony.require: 7.4.*`): https://github.com/symfony/skeleton/blob/7.4/composer.json
- Symfony Reprise docs (requirements, Twig tags): https://symfony.com/bundles/reprise/current/index.html
- PostgreSQL versioning policy and current stable release: https://www.postgresql.org/support/versioning/
- PrimeVue 5 license terms: https://unpkg.com/primevue@5.0.5/LICENSE.md
- Reference repo README: https://github.com/nadimattari/symfony-frankenphp/blob/main/README.md
- Reference repo spec: https://github.com/nadimattari/symfony-frankenphp/blob/main/SPEC.md
- Reference repo Twig shell: https://github.com/nadimattari/symfony-frankenphp/blob/main/templates/base.html.twig
- Reference repo Caddy config: https://github.com/nadimattari/symfony-frankenphp/blob/main/docker/caddy/Caddyfile
- Reference repo package manifest: https://github.com/nadimattari/symfony-frankenphp/blob/main/package.json
- Upstream Sakai: https://github.com/primefaces/sakai-vue
- FrankenPHP Symfony docs: https://frankenphp.dev/docs/symfony/
- Mercure docs: https://mercure.rocks/docs/

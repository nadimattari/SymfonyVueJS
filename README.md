# SymfonyVueJS Starter

A greenfield starter for larger Symfony projects.

The target stack combines a Symfony 7.4 LTS API, PostgreSQL, FrankenPHP/Caddy with an embedded Mercure hub, and a Vue 3 SPA built with PrimeVue 5 and the full Sakai demo. The SPA shell is rendered by Twig and its assets are built by Symfony Reprise with Vite.

## Current state

The V1 specification and implementation plan are approved, but the stack itself is not implemented yet. Use this repository as the blueprint for the starter, not as a runnable application until the foundation, API, web, quality, and documentation tasks are completed.

## Goals

- Provide a stable base for larger Symfony applications.
- Keep the full Sakai demo as a working example; the application developer is responsible for trimming it for a real app.
- Keep the frontend in JavaScript for the initial release, leaving a clean path to the later strict-TypeScript main-repo release.
- Keep environment-specific behavior explicit for local development, Raspberry Pi test/UAT, and VPS production.

## Planned stack

| Layer           | Choice                                                                                         |
|-----------------|------------------------------------------------------------------------------------------------|
| PHP / framework | PHP 8.4, Symfony `7.4.*` LTS                                                                   |
| API             | API Platform `^5.0`, Doctrine ORM `^3.2`, Doctrine migrations                                  |
| Database        | PostgreSQL 19.0                                                                                |
| Runtime         | FrankenPHP with Caddy, embedded Mercure hub, worker mode in production                         |
| Frontend assets | Node 22, Vite 8, Symfony Reprise, no Webpack Encore                                            |
| UI              | Vue 3.5, PrimeVue 5.0.5 Community, `@primeuix/themes`, PrimeIcons, Tailwind 4, full Sakai demo |
| Language style  | JavaScript for V1; PHP and JS/Vue use 4-space indentation                                      |
| Quality gates   | PHPUnit, PHPStan level 6, ESLint, Prettier, `node:test`, GitHub Actions                        |

## Architecture

```mermaid
flowchart TD
    Browser["Browser"] --> Caddy["Caddy / FrankenPHP"]
    Caddy --> Shell["Twig SPA shell"]
    Shell --> Assets["Reprise/Vite assets"]
    Assets --> Vue["Vue + PrimeVue/Sakai"]
    Caddy --> API["/api/* and /health"]
    API --> Symfony["Symfony 7.4 + API Platform"]
    Caddy --> MercurePath["/.well-known/mercure"]
    MercurePath --> Mercure["Embedded Mercure hub"]
    Caddy --> Static["/build/*, /assets/*"]
    Static --> Files["Built frontend files"]
```

Symfony renders the SPA shell. Caddy serves extensionless client routes through that shell while leaving API, asset, and Mercure paths untouched. The PrimeVue license key is read only from the environment and injected through Twig into `window.PRIMEUI_LICENSE_KEY`; it is never committed.

### PrimeUI license key

Set `PRIMEUI_LICENSE_KEY` in git-ignored `.env.local` where the source tree is mounted (`dev`/`uat`), or inject it into the container environment from your secret store in `prod`. Leave it unset in committed `.env*` files: Docker Compose passes those files into containers as real environment variables, which would otherwise override `.env.local` and mask the key. Symfony falls back to an empty string when the variable is absent, so an unconfigured app still boots and shows the expected license notice.

PrimeUI licenses are per developer, not per project: one licensed developer may build unlimited applications with the same key. Community keys renew annually; never publish or distribute the key for others to use. Sources: [Community License](https://primeui.dev/licenses/community), [Commercial License](https://primeui.dev/licenses/commercial), [PrimeVue configuration](https://primevue.org/configuration/#license).

## Environments

| Environment | Target             | Transport / port                                                                |
|-------------|--------------------|---------------------------------------------------------------------------------|
| `dev`       | Local Docker       | Plain HTTP on port 9180                                                         |
| `test/uat`  | ARM64 Raspberry Pi | Plain HTTP on LAN port 9180                                                     |
| `prod`      | VPS                | HTTPS terminated by the shared Caddy proxy; FrankenPHP worker mode on port 9180 |

Prod traffic flows through the VPS's shared Caddy proxy:

```mermaid
flowchart LR
    Client["Public client"] -->|HTTPS| Proxy["Shared Caddy proxy<br/>TLS termination"]
    Proxy -->|internal-public-net| PHP["sf-php:9180<br/>FrankenPHP worker"]
    PHP -->|symfonyvuejs-internal| DB["sf-db<br/>PostgreSQL"]
    PHP -->|symfonyvuejs-internal| Node["sf-node<br/>Node 22 tooling"]
```

Only `sf-php` joins `internal-public-net`; PostgreSQL and Node stay on the private `symfonyvuejs-internal` network. Dev and UAT keep all containers on one Docker network so every service is reachable locally. `compose.dev.yaml` additionally publishes PostgreSQL on `127.0.0.1:5432` for local database tooling; UAT and prod never publish the database port. See [ADR-0004](docs/stack/adr/0004-prod-network-split.md).

The Makefile provides `dev-*`, `uat-*`, and `prod-*` targets for config validation, image builds, stack lifecycle, tests, linting, and frontend builds. `make prod-up` creates `internal-public-net` if it does not already exist.

## V1 scope

Included:

- Runtime foundation with Compose overlays and Makefile targets.
- Symfony, API Platform, Doctrine, health endpoint, minimal demo entity, and fixtures.
- OpenAPI-driven contracts and a JavaScript API client.
- Twig shell with Reprise/Vite and the full Sakai demo.
- CI and quality gates.

Deferred:

- Strict TypeScript conversion.
- Authentication, mail, observability, multi-tenancy, and domain features.
- End-to-end browser tests and alternative bundlers.

## Repository layout

```text
README.md                 Project overview
AGENTS.md                 Agent workflow instructions
THIRD_PARTY_NOTICES.md    Vendored agent-skills provenance
docs/stack/               Starter/stack documentation
docs/stack/plan/          Approved V1 spec and capability map
docs/stack/tasks/         Implementation plan and task list
docs/app/                 Placeholders for applications built from the starter
.opencode/                Vendored Addy Osmani agents/skills only
```

The `.opencode/` directory is reserved for the vendored upstream pack. Project documentation belongs at the repository root or under the root-level `docs/` tree.

## Sources

- Symfony Reprise: https://symfony.com/bundles/reprise/current/index.html
- FrankenPHP and Symfony: https://frankenphp.dev/docs/symfony/
- Mercure: https://mercure.rocks/docs/
- PostgreSQL versioning: https://www.postgresql.org/support/versioning/
- PrimeVue 5 license: https://unpkg.com/primevue@5.0.5/LICENSE.md
- Doctrine migrations: https://symfony.com/bundles/DoctrineMigrationsBundle
- Doctrine fixtures: https://symfony.com/bundles/DoctrineFixturesBundle
- API Platform operations: https://api-platform.com/docs/core/operations/
- Upstream Sakai: https://github.com/primefaces/sakai-vue
- Vendored agent skills: https://github.com/addyosmani/agent-skills

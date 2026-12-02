# SymfonyVueJS Starter

> Historical snapshot of the starter README. SolvEd removed the demo views and the detailed starter specs/ADRs; those documents remain in the [upstream repository](https://github.com/nadimattari/SymfonyVueJS).

A greenfield starter for larger Symfony projects.

The stack combines a Symfony 7.4 LTS API, PostgreSQL 19.0, FrankenPHP/Caddy with an embedded Mercure hub, and a Vue 3 SPA built with PrimeVue 5 and a working subset of the Sakai demo. The SPA shell is rendered by Twig and its assets are built by Symfony Reprise with Vite.

## Current state

The V1 starter is implemented: foundation, API, Twig shell, Sakai demo subset, quality gates, CI, and documentation are in place. The original task tracker remains in the upstream repository.

## Quick start

```bash
make dev-config
make dev-build
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps solved-php composer install --no-interaction --prefer-dist --no-progress
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps solved-node npm ci
make dev-up
make npm-build
```

Open `http://localhost:9180`. Add your own PrimeUI key to git-ignored `.env.local` if you need the licensed demo components; the app boots without it.

Run all local gates with:

```bash
make dev-test
make npm-lint npm-test npm-build
```

## Stack

| Layer            | Choice                                                                                           |
|------------------|--------------------------------------------------------------------------------------------------|
| PHP / framework  | PHP 8.4, Symfony `7.4.*` LTS                                                                     |
| API              | API Platform `^5.0`, Doctrine ORM `^3.2`, Doctrine migrations                                    |
| Database         | PostgreSQL 19.0                                                                                  |
| Runtime          | FrankenPHP with Caddy, embedded Mercure hub, worker mode in production                           |
| Frontend assets  | Node 22, Vite 8, Symfony Reprise, no Webpack Encore                                              |
| UI               | Vue 3.5, PrimeVue 5.0.5 Community, `@primeuix/themes`, PrimeIcons, Tailwind 4, Sakai demo subset |
| Language style   | JavaScript for V1; PHP and JS/Vue use 4-space indentation                                        |
| Quality gates    | PHPUnit, PHPStan level 6, PHP-CS-Fixer, ESLint, Prettier config, `node:test`, GitHub Actions     |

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

Symfony renders the SPA shell. Caddy serves extensionless client routes through that shell while leaving API, asset, and Mercure paths untouched. State changes that alter the shell were documented in the starter's ADRs in the upstream repository.

### PrimeUI license key

Set `PRIMEUI_LICENSE_KEY` in git-ignored `.env.local` where the source tree is mounted (`dev`/`uat`), or inject it into the container environment from your secret store in `prod`. Leave it unset in committed `.env*` files: Docker Compose passes those files into containers as real environment variables, which would otherwise override `.env.local` and mask the key. Symfony falls back to an empty string when the variable is absent, so an unconfigured app still boots and shows the expected license notice.

PrimeUI licenses are per developer, not per project: one licensed developer may build unlimited applications with the same key. Community keys renew annually; never publish or distribute the key for others to use. Sources: [Community License](https://primeui.dev/licenses/community), [Commercial License](https://primeui.dev/licenses/commercial), [PrimeVue configuration](https://primevue.org/configuration/#license), and ADR-0005 in the upstream repository.

## Environments

| Environment | Target             | Transport / port                                                                |
|-------------|--------------------|---------------------------------------------------------------------------------|
| `dev`       | Local Docker       | Plain HTTP on port 9180                                                         |
| `uat`       | ARM64 Raspberry Pi | Plain HTTP on LAN port 9180                                                     |
| `prod`      | VPS                | HTTPS terminated by the shared Caddy proxy; FrankenPHP worker mode on port 9180 |

Prod traffic flows through the VPS's shared Caddy proxy:

```mermaid
flowchart LR
    Client["Public client"] -->|HTTPS| Proxy["Shared Caddy proxy<br/>TLS termination"]
    Proxy -->|internal-public-net| PHP["solved-php:9180<br/>FrankenPHP worker"]
    PHP -->|solved-internal| DB["solved-db<br/>PostgreSQL"]
    PHP -->|solved-internal| Node["solved-node<br/>Node 22 tooling"]
```

Only `solved-php` joins `internal-public-net`; PostgreSQL and Node stay on the private `solved-internal` network. Dev and UAT keep all containers on one Docker network so every service is reachable locally. `compose.dev.yaml` additionally publishes PostgreSQL on `127.0.0.1:5432` for local database tooling; UAT and prod never publish the database port. See ADR-0004 and ADR-0006 in the upstream repository.

## Commands

`make help` prints the same targets and descriptions as the tables below.

### Dev

| Command             | Description                                                                   |
|---------------------|-------------------------------------------------------------------------------|
| `make help`         | Outputs this help screen                                                      |
| `make dev-config`   | Validates the development compose stack                                       |
| `make dev-build`    | Builds the development images                                                 |
| `make dev-up`       | Starts the development stack in detached mode                                 |
| `make dev-down`     | Stops the development stack                                                   |
| `make dev-test`     | Runs PHPUnit, PHPStan, formatter check, and Composer validation in solved-php |
| `make dev-sh`       | Connects to the development FrankenPHP container                              |
| `make dev-composer` | Runs composer, example: make dev-composer c='req symfony/orm-pack'            |
| `make dev-sf`       | Runs a Symfony command, example: make dev-sf c=about                          |
| `make dev-cc`       | Clears the Symfony cache                                                      |

### UAT

| Command           | Description                              |
|-------------------|------------------------------------------|
| `make uat-config` | Validates the UAT compose stack          |
| `make uat-build`  | Builds the UAT images                    |
| `make uat-up`     | Starts the UAT stack on port 9180        |
| `make uat-down`   | Stops the UAT stack                      |
| `make uat-test`   | Runs PHPUnit in the UAT stack            |
| `make uat-sh`     | Connects to the UAT FrankenPHP container |

### Prod

| Command             | Description                                     |
|---------------------|-------------------------------------------------|
| `make prod-config`  | Validates the production compose stack          |
| `make prod-build`   | Builds the production images                    |
| `make prod-network` | Creates the shared public network if missing    |
| `make prod-up`      | Starts the production stack                     |
| `make prod-down`    | Stops the production stack                      |
| `make prod-test`    | Runs PHPUnit in the production stack            |
| `make prod-sh`      | Connects to the production FrankenPHP container |

### Frontend

| Command            | Description                                                      |
|--------------------|------------------------------------------------------------------|
| `make npm-install` | Installs frontend dependencies in solved-node                    |
| `make npm-ci`      | Installs frontend dependencies from the lock file in solved-node |
| `make npm-lint`    | Runs ESLint in solved-node                                       |
| `make npm-test`    | Runs frontend tests in solved-node                               |
| `make npm-build`   | Builds production assets in solved-node                          |
| `make npm-watch`   | Rebuilds assets on change in solved-node                         |

CI uses the same targets; the starter's CI guide remains in the upstream repository.

## V1 scope

Included:

- Runtime foundation with Compose overlays and Makefile targets.
- Symfony, API Platform, Doctrine, health endpoint, minimal demo entity, and fixtures.
- OpenAPI-driven contracts and a JavaScript API client.
- Twig shell with Reprise/Vite and a working subset of the Sakai demo.
- CI and quality gates.

Deferred:

- Strict TypeScript conversion.
- Authentication behavior, mail, observability, multi-tenancy, and domain features. Static auth routes are demo UI only.
- End-to-end browser tests and alternative bundlers.

## Starter status and contributions

This repository is a stable starter, not a complete one-for-one port of the upstream Sakai
source. Several demos are simplified with local fixtures, static data, or accessible
substitutes; examples include Overlay, Message, Media, Menu, Charts, Misc, and the Landing
page, while some upstream variants are omitted. Where older scope notes say "full," they mean
full local route coverage rather than upstream visual or behavioral parity.

Work on this starter stops here so the baseline stays green and reviewable. The repository stays
open to future improvements, additions, and contributions. If you want to restore or expand a
demo, open a pull request with a focused change, a failing guard first for behavior changes, and
the full gate suite passing.

## Decision records

The starter's ADRs remain in the [upstream repository](https://github.com/nadimattari/SymfonyVueJS); SolvEd does not carry them locally.

## Documentation

- [Starter provenance](docs/stack/README.md)
- [SolvEd application documentation](docs/app/README.md)

The original starter documentation is available in the upstream repository.

## Repository layout

```text
README.md                 SolvEd overview
README.starter.md         Historical starter overview
LICENSE                   SolvEd proprietary license
THIRD_PARTY_NOTICES.md    Vendored agent-skills provenance
docs/stack/               Starter provenance note
docs/app/                 SolvEd documentation
.opencode/                Vendored Addy Osmani agents/skills only
```

The `.opencode/` directory is reserved for the vendored upstream pack.

## Contributing

Follow [`AGENTS.md`](AGENTS.md). Changes should pass the local gates plus the relevant browser/accessibility checks before merge. CI runs ESLint, `node:test`, the Vite build, and the PHP gates; axe/pa11y, keyboard, focus, and viewport sweeps are local release gates. Screen reader, true 200% zoom/reflow, forced-colors, and reduced-motion checks remain manual and are not yet verified, so a green CI badge is not WCAG conformance. Review personas and skills under `.opencode/` are vendored upstream tooling.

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

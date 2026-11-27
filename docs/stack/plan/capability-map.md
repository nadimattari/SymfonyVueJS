# Capability Map: SymfonyVueJS Starter V1

Stable module ids are chosen once and used by specs, plans, and tasks.

| Module id   | Responsibility                                                                                                                               | Depends on             |
|-------------|----------------------------------------------------------------------------------------------------------------------------------------------|------------------------|
| `runtime`   | Docker Compose base plus dev/uat/prod overlays, FrankenPHP 8.4, Caddy + Mercure, PostgreSQL 19.0, Node 22 container, env templates, Makefile | —                      |
| `api`       | Symfony 7.4 skeleton, API Platform 5.x, Doctrine 3, minimal demo entity, migration, fixtures, health endpoint                                | `runtime`              |
| `contracts` | OpenAPI as source of truth, JS API client, shared error envelope, JSDoc contract types                                                       | `api`                  |
| `web`       | Vue 3.5, Vite 8 + Reprise, PrimeVue 5.0.5, full Sakai demo, Twig SPA shell, license-key injection, Caddy fallback                            | `contracts`, `runtime` |
| `quality`   | PHPUnit, `node:test`, PHPStan level 6, PHP-CS-Fixer/ECS, ESLint, Prettier, Vite build gate, GitHub Actions                                   | `api`, `web`           |
| `docs`      | `README`, `docs/stack/**`, ADRs, plan/task files, `docs/app/**` placeholders, vendored-skill notices                                         | all                    |

Build order:

```mermaid
flowchart LR
    runtime --> api --> contracts --> web --> quality --> docs
```

Interfaces live at the boundary: `contracts` is owned by `api` and consumed by `web`. `web` does not redefine API response shapes.

Deferred capabilities (not V1 modules): identity/auth, mail, observability, multi-tenancy, admin tooling, TypeScript conversion.

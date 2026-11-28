# Continuous integration

The V1 workflow lives in [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml). It runs on every pull request targeting `main` and every push to `main`.

## Design

CI uses the same Compose overlays as local development:

- [`compose.yaml`](../../compose.yaml) builds the FrankenPHP and Node services and starts PostgreSQL `19.0-trixie`.
- [`compose.dev.yaml`](../../compose.dev.yaml) mounts the checkout into both application services.
- Committed development defaults in [`.env`](../../.env) are sufficient. No GitHub secrets are required, and the real PrimeUI key is never provided to CI.

The job installs dependencies with `composer install` and `npm ci` before starting the stack. This avoids booting FrankenPHP before `vendor/autoload.php` exists. After the stack starts, it builds the Vite assets before PHPUnit because the Twig shell reads `public/build/entrypoints.json` during functional tests; `make npm-build` uses `docker compose exec`, so `sf-node` must be running first.

## Gates

| Step | Command | Checks |
| --- | --- | --- |
| Compose validation | `make dev-config` | Compose overlays and environment file references |
| Frontend build | `make npm-build` | Vite production build and Reprise `entrypoints.json` |
| PHP gates | `make dev-test` | PHPUnit, strict Composer validation, PHPStan level 6, PHP-CS-Fixer dry run |
| Frontend gates | `make npm-lint npm-test` | ESLint and `node:test`, including the static Caddyfile cache guard |

The static cache guard reads the dev, UAT, and prod Caddyfiles from
[`tests/frontend/static-asset-cache.test.js`](../../tests/frontend/static-asset-cache.test.js).
It runs through `make npm-test`, so the V1.1 cache policy is covered without changing
`.github/workflows/ci.yml` or adding dependencies.

The workflow requests only `contents: read` permission and always stops the stack with `make dev-down`, including after a failed gate.

## Reproducing CI locally

```bash
make dev-config
make dev-build
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps sf-php composer install --no-interaction --prefer-dist --no-progress
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps sf-node npm ci
make dev-up
make npm-build
make dev-test
make npm-lint npm-test
make dev-down
```

Browser, screen-reader, zoom/reflow, forced-colors, and reduced-motion checks are local release gates rather than CI gates; see [`todo.md`](tasks/todo.md).

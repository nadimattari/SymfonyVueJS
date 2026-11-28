# Continuous integration

The V1 workflow lives in [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml). It runs on every pull request targeting `main` and every push to `main`.

## Design

CI uses the same Compose overlays as local development:

- [`compose.yaml`](../../compose.yaml) builds the FrankenPHP and Node services and starts PostgreSQL `19.0-trixie`.
- [`compose.dev.yaml`](../../compose.dev.yaml) mounts the checkout into both application services.
- Committed development defaults in [`.env`](../../.env) are sufficient. No GitHub secrets are required, and the real PrimeUI key is never provided to CI.

The job installs dependencies with `composer install` and `npm ci` before starting the stack. This avoids booting FrankenPHP before `vendor/autoload.php` exists.

## Gates

| Step | Command | Checks |
| --- | --- | --- |
| Compose validation | `make dev-config` | Compose overlays and environment file references |
| PHP gates | `make dev-test` | PHPUnit, strict Composer validation, PHPStan level 6, PHP-CS-Fixer dry run |
| Frontend gates | `make npm-lint npm-test npm-build` | ESLint, `node:test`, Vite production build |

The workflow requests only `contents: read` permission and always stops the stack with `make dev-down`, including after a failed gate.

## Reproducing CI locally

```bash
make dev-config
make dev-build
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps sf-php composer install --no-interaction --prefer-dist --no-progress
docker compose -f compose.yaml -f compose.dev.yaml run --rm --no-deps sf-node npm ci
make dev-up
make dev-test
make npm-lint npm-test npm-build
make dev-down
```

Browser, screen-reader, zoom/reflow, forced-colors, and reduced-motion checks are local release gates rather than CI gates; see [`todo.md`](tasks/todo.md).

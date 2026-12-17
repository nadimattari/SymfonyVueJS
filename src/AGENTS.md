# Backend instructions (`src/`)

Applies to Symfony 7.4 LTS, API Platform 5, Doctrine ORM, PHPUnit, PHPStan,
and PHP-CS-Fixer work under `src/`, `config/`, `migrations/`, `fixtures/`, and
`tests/php/`.

For detailed stack patterns, load the `project-symfony-backend` skill
(`.opencode/skills/project-symfony-backend/SKILL.md`).

## Commands

- Run all backend gates: `make dev-test`
- Run targeted PHPUnit tests: `docker compose -f compose.yaml -f compose.dev.yaml exec -e APP_ENV=test -T solved-php vendor/bin/phpunit <path>`
- Static analysis: `docker compose -f compose.yaml -f compose.dev.yaml exec -T solved-php vendor/bin/phpstan analyse --no-progress`
- Style check: `docker compose -f compose.yaml -f compose.dev.yaml exec -T solved-php vendor/bin/php-cs-fixer fix --dry-run --diff`
- Symfony console inspection: `make dev-sf c='debug:router'`, `make dev-sf c='debug:container'`, `make dev-sf c='debug:autowiring'`
- Package management: `make dev-pico c='...'` (edits `pico.yaml` and syncs `composer.json` / `pico.lock` / `composer.lock`)

## Architecture & dependency rules

- Keep controllers thin; prefer API Platform State Providers/Processors and
  dedicated application services over fat controllers or entities.
- Entities (`src/Entity/`) should not depend on HTTP request/response objects
  or container services.
- Keep `config/services.yaml` and PHP attributes aligned; verify service wiring
  with `debug:container` / `debug:autowiring` (or Symfony AI Mate /
  `symfony-lsp` when installed) rather than guessing.
- All new PHP files use `declare(strict_types=1);` and full parameter/return
  types so PHPStan passes without new baseline/ignore suppressions.

## Backend coupling table

| If you edit... | Also review / update... |
|----------------|-------------------------|
| `src/Entity/*` | Doctrine migration (`migrations/`), `fixtures/`, `tests/php/` |
| API Platform resources / DTOs / serialization groups | Functional API tests in `tests/php/`, frontend API contract in `assets/` |
| `config/packages/*` or `config/routes*` | `bin/console debug:router` / `debug:container`, `tests/php/` |
| `phpstan.neon` or `.php-cs-fixer.dist.php` | Run `make dev-test` and verify CI in `.github/workflows/ci.yml` |

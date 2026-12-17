---
name: project-symfony-backend
description: Project-specific guide for Symfony 7.4 LTS, API Platform 5, Doctrine ORM, and PHP quality gates in this repository. Load when implementing or reviewing PHP backend code under src/, config/, migrations/, fixtures/, or tests/php/.
---

# Project Symfony Backend Guide

Keep this skill short and anchored to the repository's live configuration.
Read [`src/AGENTS.md`](../../../src/AGENTS.md) for commands and the backend
coupling table.

## Stack baseline

- PHP 8.4 (`declare(strict_types=1);` in every new PHP file)
- Symfony 7.4 LTS (`composer.json` / `pico.yaml`)
- API Platform 5 (`api-platform/core: ^5.0`)
- Doctrine ORM 3 + Doctrine Migrations 4 + PostgreSQL 19
- Package manager: PicoPHP (`pico.yaml` + `pico.lock`, auto-syncing `composer.json` + `composer.lock`)

## Implementation rules

1. **API Platform first.** Expose HTTP resources through API Platform
   attributes, DTOs, and State Providers/Processors rather than ad-hoc
   controllers unless the endpoint is non-API (e.g. Twig SPA shell).
2. **Keep entities decoupled.** Entities in `src/Entity/` must not inject
   services or depend on Symfony `Request`/`Response` objects.
3. **Verify container & routing at runtime.** Before assuming a service tag,
   autowiring alias, or route exists, inspect it with:
   - `make dev-sf c='debug:router'`
   - `make dev-sf c='debug:container <service>'`
   - `make dev-sf c='debug:autowiring <type>'`
   - If Symfony AI Mate or `symfony-lsp` is installed in the environment, prefer
     it for runtime/container diagnostics over static guesswork.
4. **Tests & static analysis.**
   - Put PHP tests under `tests/php/` (`App\Tests\` PSR-4 namespace).
   - Run `make dev-test` (PHPUnit, `pico validate --strict`, PHPStan,
     PHP-CS-Fixer dry-run) before declaring backend work done.
   - Never add `@phpstan-ignore` or lower PHPStan level to pass a check.

## Maintenance reminder

Update this skill whenever upgrading Symfony, API Platform, Doctrine, PHP, or
changing backend directory conventions (see
[`docs/stack/agent-tooling.md`](../../../docs/stack/agent-tooling.md)).

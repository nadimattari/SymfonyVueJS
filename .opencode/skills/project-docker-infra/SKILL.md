---
name: project-docker-infra
description: Project-specific guide for Docker Compose (dev/uat/prod), FrankenPHP, Caddy, PostgreSQL, PicoPHP, and GitHub Actions CI in this repository. Load when editing docker/, compose*.yaml, Makefile, pico.yaml, or .github/workflows/ci.yml.
---

# Project Docker & Infrastructure Guide

Keep this skill short and anchored to the repository's live configuration.

## Topology

- `compose.yaml` — base services (`solved-php`, `solved-node`, `solved-db`)
- `compose.dev.yaml` — dev bind-mounts (`./:/app`), port `9180`, local Postgres port `127.0.0.1:5432`
- `compose.uat.yaml` / `compose.prod.yaml` — UAT (RPi) and production overlays
- `docker/php/Dockerfile` — multi-stage FrankenPHP (PHP 8.4) image with both
  **PicoPHP** (`/usr/local/bin/pico`) and **Composer** (`/usr/local/bin/composer`)
- `docker/caddy/Caddyfile*` — FrankenPHP/Caddy configs per environment

## Rules

1. **Always check the coupling table.** Editing `Caddyfile*`, `Dockerfile`,
   `compose*.yaml`, `pico.yaml`, `Makefile`, or `.github/workflows/ci.yml`
   requires reviewing all coupled files in [`AGENTS.md`](../../../AGENTS.md).
2. **PicoPHP is primary, Composer stays compatible.**
   - Edit `pico.yaml` (not `composer.json` directly) and run `make dev-pico`
     so `composer.json`, `pico.lock`, and `composer.lock` stay synchronized.
   - In CI and prod Docker builds, use `pico install --frozen` so lockfile
     drift fails fast.
   - Never commit `pico.auth.yaml` (gitignored).
3. **Validate Compose configs.** After any Compose or Dockerfile change, run:
   - `make dev-config`
   - `make uat-config`
   - `make prod-config`

## Maintenance reminder

Update this skill whenever changing PHP/Node/Postgres versions, Docker stages,
or CI workflows (see
[`docs/stack/agent-tooling.md`](../../../docs/stack/agent-tooling.md)).

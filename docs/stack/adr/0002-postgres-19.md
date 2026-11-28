# ADR-0002: Use PostgreSQL 19.0 in every environment

## Status

Accepted

## Date

2026-11-28

## Context

API Platform and Doctrine need a relational database for the demo entity and for applications built from this starter. The same engine should be usable in local Docker, on an ARM64 Raspberry Pi for UAT, and on a VPS in production so migrations and SQL behavior do not drift between stages.

## Decision

Use `postgres:19.0-trixie` for `sf-db` in the shared Compose file, set Doctrine's `serverVersion` to `19`, and keep the same engine in dev, UAT, and prod overlays. The data directory is `/var/lib/postgresql/19/docker`.

## Alternatives considered

### SQLite

Rejected: useful for a tiny demo, but it would hide production differences in locking, types, and migrations.

### MySQL or MariaDB

Rejected: PostgreSQL's type system and Doctrine support are a better fit for the intended application base, and the stack documentation already standardizes on PostgreSQL.

### PostgreSQL 16 or 17

Rejected: still supported, but choosing the current 19.0 line avoids starting a new starter on an older release.

## Consequences

- UAT hardware must support the ARM64 PostgreSQL 19.0 image.
- `DATABASE_URL` uses the Compose service name `sf-db`, not `localhost`.
- Upgrading the engine later requires a coordinated change in Compose, Doctrine configuration, and deployment notes.

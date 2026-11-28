# ADR-0006: Maintain a three-environment Compose and Makefile matrix

## Status

Accepted

## Date

2026-11-28

## Context

The starter targets three different deployments: local Docker development, a Raspberry Pi used for UAT, and a VPS running behind a shared reverse proxy. A single Compose file with conditional environment logic would be hard to read, and separate repositories would drift.

## Decision

Keep one base [`compose.yaml`](../../../compose.yaml) plus three overlays: `compose.dev.yaml`, `compose.uat.yaml`, and `compose.prod.yaml`. Expose matching `dev-*`, `uat-*`, and `prod-*` targets in the [`Makefile`](../../../Makefile), and use environment-specific `.env` files for non-secret defaults.

## Alternatives considered

### One Compose file driven by many variables

Rejected: the network, port publishing, and worker-mode differences are structural, not just value changes.

### Separate repository per environment

Rejected: it would duplicate application code and make parity impossible to verify.

### Container orchestration platform

Deferred: unnecessary for a starter whose UAT target is a single Raspberry Pi.

## Consequences

- Every infrastructure change must be reviewed against all three overlays.
- Dev publishes PostgreSQL locally; UAT uses LAN port 9180; prod exposes only FrankenPHP to the shared public network.
- `make <env>-config` validates each overlay before lifecycle commands.
- Applications built from the starter inherit the same matrix, with secrets supplied outside the repository.

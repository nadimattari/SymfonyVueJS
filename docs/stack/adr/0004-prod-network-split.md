# ADR-0004: Split production networking between the shared public network and a private app network

## Status

Accepted

## Date

2026-11-27

## Context

The VPS runs a shared Caddy reverse proxy for multiple applications. That proxy is attached to the external Docker network `internal-public-net` and routes public hostnames to application containers by service name. Applications built from this starter, including a possible eLearning Platform, need to be reachable by that proxy without exposing their database or frontend tooling containers.

Before this decision, the prod overlay used the default Compose network for all services and published ports 80/443 from `sf-php`. That conflicts with the shared proxy and puts `sf-db` and `sf-node` on the same network as the public entrypoint.

Dev and UAT have different needs: all containers must be mutually reachable on the local machine or Raspberry Pi, and no external shared network should be required.

## Decision

In prod:

- `sf-php` joins both the external `internal-public-net` network and a Compose-managed private network named `symfonyvuejs-internal`.
- `sf-db` and `sf-node` join only `symfonyvuejs-internal`.
- `sf-php` no longer publishes host ports. It exposes port `9180`, which the shared Caddy proxy reaches over `internal-public-net`.
- `.env.prod` sets `SERVER_NAME=:9180`; TLS is terminated by the shared proxy, while FrankenPHP keeps worker mode enabled.
- `make prod-up` creates `internal-public-net` idempotently before starting the stack.

```mermaid
flowchart LR
    Client["Public client"] -->|HTTPS| Proxy["Shared Caddy proxy<br/>TLS termination"]
    Proxy -->|internal-public-net, port 9180| PHP["sf-php:9180<br/>FrankenPHP worker"]
    PHP -->|symfonyvuejs-internal| DB["sf-db<br/>PostgreSQL 19.0"]
    PHP -->|symfonyvuejs-internal| Node["sf-node<br/>Node 22 tooling"]
```

Dev and UAT keep a single default network so every container remains available to local tooling.

## Alternatives considered

### Keep embedded TLS and publish 80/443 from `sf-php`

Rejected: it would compete with the shared proxy for host ports and bypass the central hostname routing used by other apps on the VPS.

### Attach every service to `internal-public-net`

Rejected: PostgreSQL and Node tooling would share a network with the public entrypoint, widening exposure without any benefit.

### Mark the private network with `internal: true`

Rejected for V1: it would block outbound traffic from database and tooling containers, which can be needed for maintenance tasks. Network isolation here means keeping those services off the public network, not removing all egress.

## Consequences

- The shared proxy must route the application hostname to `sf-php:9180` on `internal-public-net`.
- `make prod-network` must succeed before `docker compose up`; `make prod-up` handles this automatically.
- `make prod-down` does not remove the external network, so other apps keep using it.
- Dev and UAT require no external network setup.

# ADR-0001: Adopt Symfony Reprise with Vite for V1

## Status

Accepted

## Date

2026-11-28

## Context

The starter needs an asset pipeline for a Twig-rendered SPA shell that loads a Vue 3 application built by Vite. The application does not need server-side rendering of Vue components; Symfony only needs to render the shell and hand off to the client router.

Webpack Encore is a mature Symfony integration, but adding it would introduce a second asset mental model alongside Vite. Waiting to choose a pipeline would require hand-written manifest handling and would delay the full Sakai demo.

## Decision

Use Symfony Reprise with Vite for V1. Twig renders the shell and Reprise resolves the generated entrypoints; Webpack Encore is not part of the starter.

## Alternatives considered

### Webpack Encore

Rejected: reliable, but it would add configuration and documentation for a bundler the Vue demo does not use.

### Defer asset integration and read the Vite manifest manually

Rejected: custom manifest parsing would become starter code every application must maintain.

### Server-side render Vue with a Node runtime

Rejected: outside V1 scope. The Twig shell plus client-side router already satisfies the routing and accessibility requirements.

## Consequences

- Asset integration follows the current Reprise documentation and is pinned in `composer.json` and `package.json`.
- Developers run `make npm-build` before serving the shell outside the watch workflow.
- The starter has no Vue SSR path; applications that need SSR must make a separate architectural decision.

# ADR-0003: Keep V1 in JavaScript and plan a later strict-TypeScript release

## Status

Accepted

## Date

2026-11-28

## Context

The full Sakai demo is authored in JavaScript. Porting it to TypeScript at the same time as integrating it into the Symfony shell would combine two large changes and make upstream comparison harder. The starter still needs clear contracts so applications can adopt stronger typing later.

## Decision

Ship V1 in JavaScript. Document API shapes in [`assets/types/contracts.js`](../../../assets/types/contracts.js) with runtime checks, keep ESLint and Prettier configured, and defer a strict-TypeScript conversion to the later main-repository release.

## Alternatives considered

### Convert Sakai to strict TypeScript in V1

Rejected: it would slow the starter and obscure which differences came from the port versus the language migration.

### Leave contracts implicit

Rejected: the API client and demo routes need explicit shapes for reliable tests and a later migration.

### Adopt TypeScript only for new files

Rejected in V1: a mixed-language frontend needs extra tooling decisions before it provides much benefit.

## Consequences

- No `tsconfig.json` or TypeScript dependency exists in V1.
- Contract boundaries are enforceable through JSDoc plus runtime validation in JavaScript tests.
- The later migration should start from the documented contracts rather than rediscovering them from components.

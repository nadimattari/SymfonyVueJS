# ADR-0005: Use the PrimeVue 5 Community license with environment-only keys

## Status

Accepted

## Date

2026-11-28

## Context

PrimeVue 5 components can require a PrimeUI license key. The starter is public and must be usable by developers with their own licenses. A committed or CI-provided key would leak developer credentials and make the starter impossible to share safely. Tests also need to cover an unconfigured app.

## Decision

Use the PrimeVue 5 Community license for V1. Read `PRIMEUI_LICENSE_KEY` only from the environment, pass it through Symfony configuration into `window.PRIMEUI_LICENSE_KEY`, and default to an empty string when absent. Developers set their own key in git-ignored `.env.local` or inject it as a container environment variable; committed `.env*` files contain only a commented placeholder.

## Alternatives considered

### Commit the key so the demo works out of the box

Rejected: licenses are per developer, not per project, and publishing the key would violate the license terms.

### Require a GitHub secret in CI

Rejected for V1: gates must pass without credentials. CI verifies the empty-key path and uses a synthetic sentinel only in PHP tests.

### Move to a commercial license

Deferred: unnecessary for a starter and a decision each application should make for its own deployment.

## Consequences

- An unconfigured app boots and shows the expected license notice.
- PHP tests guard committed environment files against active or non-placeholder key values.
- The current Community key must be renewed before 2027-11-14; no renewal value belongs in this repository.
- License terms and renewal dates come from [PrimeUI Community](https://primeui.dev/licenses/community), [PrimeUI Commercial](https://primeui.dev/licenses/commercial), and [PrimeVue configuration](https://primevue.org/configuration/#license).

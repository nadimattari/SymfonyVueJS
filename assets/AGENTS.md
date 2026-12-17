# Frontend instructions (`assets/`)

Applies to Vue 3, Vite, PrimeVue/Sakai, ESLint, Prettier, and `node:test` work
under `assets/` and `templates/`.

For detailed frontend patterns, load the `project-vue-frontend` skill
(`.opencode/skills/project-vue-frontend/SKILL.md`).

## Commands

- Install dependencies: `make npm-ci` (or `make npm-install` when updating `package.json`)
- Lint: `make npm-lint`
- Unit tests: `make npm-test`
- Production build: `make npm-build`
- Watch mode: `make npm-watch`

## Conventions

- Prefer PrimeVue / Sakai components and existing theme tokens over custom
  one-off CSS.
- Keep API calls isolated in dedicated client/service modules rather than
  scattered across Vue SFC `<script setup>` blocks.
- Do not add `eslint-disable` comments to silence lint failures; fix the
  underlying issue.
- After modifying frontend code that affects the Twig shell or assets, run
  `make npm-build` before running PHP tests that assert rendered pages.

## Frontend coupling table

| If you edit... | Also review / update... |
|----------------|-------------------------|
| API request/response types or endpoints | Corresponding API Platform resource and tests in `src/` & `tests/php/` |
| `vite.config.js` or `templates/base.html.twig` | `make npm-build` and `docker/php/Dockerfile` (`frontend-assets` stage) |
| `package.json` / `package-lock.json` | `make npm-ci`, `make npm-build`, `.github/workflows/ci.yml` |
| `eslint.config.mjs` or `.prettierrc` | `make npm-lint` |

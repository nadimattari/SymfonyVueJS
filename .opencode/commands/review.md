---
description: Route changed backend files to backend-auditor and changed frontend files to frontend-auditor, then relay their reports verbatim.
---

# `/review`

Inspect the current git diff (`git diff --name-only` and `git status --short`)
and split changed files into:

- **Backend / infra:** `src/`, `config/`, `migrations/`, `fixtures/`, `tests/php/`, `docker/`, `compose*.yaml`, `Makefile`, `pico.yaml`, `composer.json`, `.github/`
- **Frontend:** `assets/`, `templates/`, `package.json`, `vite.config.js`, `eslint.config.mjs`

Then:

1. If backend/infra files changed, invoke the `backend-auditor` subagent with
   the backend diff.
2. If frontend files changed, invoke the `frontend-auditor` subagent with the
   frontend diff.
3. Run both in parallel when both areas changed.
4. Relay each auditor's report **verbatim** to the user — do not summarize,
   soften, or editorialize their findings.

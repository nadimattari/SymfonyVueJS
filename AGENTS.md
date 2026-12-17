# Project instructions

This repository is the SymfonyVueJS starter: Symfony 7.4 LTS + API Platform 5
+ Doctrine ORM + PostgreSQL 19, served by FrankenPHP/Mercure, with a Vue 3 +
Vite + PrimeVue/Sakai frontend and PicoPHP for PHP package management.

## Universal operating rules

1. **Verify technical claims before relying on them.** Any claim that guides a
   technical choice (framework behavior, bundle wiring, DB/SQL semantics, CLI
   flags) must be verified in installed source code (`vendor/` or
   `node_modules/`), by running a minimal experiment, or against official docs.
   If it was not verified, explicitly mark it as **UNVERIFIED**.
2. **Lead with gaps.** Whenever a task is only partially completed, start your
   final report with the list of what is missing before summarizing what was
   done.
3. **Measure runtime state rather than guessing.** For questions about live
   container wiring, routes, services, or config, run Symfony inspection
   commands (`make dev-sf c="debug:router"`, `debug:container`,
   `debug:autowiring`, or Symfony AI Mate / `symfony-lsp` when installed)
   instead of inferring behavior purely from static code.
4. **Never auto-commit or push.** Leave commits, pushes, and PR creation to a
   human after diff review.

## Scoped index files

Load the relevant scoped instructions when working in a subsystem:

- Backend (Symfony / API Platform / Doctrine): [`src/AGENTS.md`](src/AGENTS.md)
- Frontend (Vue 3 / Vite / PrimeVue Sakai): [`assets/AGENTS.md`](assets/AGENTS.md)
- Documentation & plans: [`docs/AGENTS.md`](docs/AGENTS.md)

## Common project commands

Run commands through the [`Makefile`](Makefile) so they execute inside the
project containers:

- Stack: `make dev-config`, `make dev-build`, `make dev-up`, `make dev-down`
- PHP packages (PicoPHP): `make dev-pico c='install'`, `make dev-pico c='require ...'` (Composer fallback: `make dev-composer c='...'`)
- Symfony console: `make dev-sf c='about'`, `make dev-cc`
- Backend quality gates: `make dev-test` (PHPUnit, `pico validate --strict`, PHPStan, PHP-CS-Fixer dry-run)
- Frontend quality gates: `make npm-lint`, `make npm-test`, `make npm-build`

## Coupling table

When you edit a file on the left, review and update the coupled files on the
right in the same diff:

| If you edit...                                             | Also review / update...                                                        |
|------------------------------------------------------------|--------------------------------------------------------------------------------|
| `docker/caddy/Caddyfile*`                                  | `docker/php/Dockerfile`, `compose*.yaml`, `.github/workflows/ci.yml`           |
| `pico.yaml`, `composer.json`, `pico.lock`, `composer.lock` | `docker/php/Dockerfile`, `Makefile`, `.github/workflows/ci.yml`                |
| `src/Entity/*` or API Platform resources                   | Doctrine migrations, `tests/php/*`, frontend API client/types in `assets/`     |
| `Makefile` targets or CI gates                             | `.github/workflows/ci.yml`, `.claude/settings.json`, `AGENTS.md`               |
| Stack versions, directories, or conventions                | `AGENTS.md`, `src/AGENTS.md`, `assets/AGENTS.md`, `.opencode/skills/project-*` |

## Git worktree hygiene

When running parallel sessions in separate Git worktrees, gitignored local
files (such as `.env.local`) are not copied automatically. Copy `.env.local`
from the primary checkout into the new worktree before running tests.

## Agent skills, personas, and commands

This repository combines two complementary layers (maintenance guide in
[`docs/stack/agent-tooling.md`](docs/stack/agent-tooling.md)):

1. **Vendored SDLC workflows** from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills):
   - Skills: `.opencode/skills/<id>/SKILL.md` (26 upstream SDLC skills)
   - Review personas: `.opencode/agents/{accessibility-auditor,code-reviewer,security-auditor,test-engineer,web-performance-auditor}.md`
   - Shared checklists: `.opencode/references/`
   - Orchestration reference: `.opencode/docs/agents.md`
2. **Project-owned Symfony/Vue layer** (adapted from Les-Tilleuls.coop):
   - Project skills: `.opencode/skills/project-*/SKILL.md` (`project-symfony-backend`, `project-vue-frontend`, `project-docker-infra`)
   - Narrow subagents: `.opencode/agents/{scout,fact-checker,backend-builder,frontend-builder,backend-auditor,frontend-auditor}.md`
   - Custom commands: `.opencode/commands/{review,create-plan,implement-plan}.md`
   - Shared Claude Code permissions: `.claude/settings.json`

Start each session by loading the `using-agent-skills` meta-skill. Follow the
matched skill's workflow completely, including its verification gates; do not
partially apply it.

Intent → skill / command:

- New feature, project, or significant change → `spec-driven-development`
- Break a spec into a human-approved wave plan → `/create-plan` or `planning-and-task-breakdown`
- Execute an approved multi-file plan in waves → `/implement-plan`
- Implement a small task directly → `incremental-implementation`
- Any logic, bug fix, or behavior change → `test-driven-development`
- Framework or library decisions → `source-driven-development` / `fact-checker`
- API or frontend boundaries → `api-and-interface-design` / `frontend-ui-engineering` + `project-symfony-backend` / `project-vue-frontend`
- Something broken → `debugging-and-error-recovery`
- Rule-based diff audit → `/review` (`backend-auditor` + `frontend-auditor`)
- Pre-merge multi-axis review → `code-review-and-quality` + Addy's review personas (`code-reviewer`, `security-auditor`, `test-engineer`, `web-performance-auditor`, `accessibility-engineering`)
- Committing or pushing → `git-workflow-and-versioning`

## Documentation layout

Keep starter provenance and agent maintenance docs in `docs/stack/` and the
historical starter overview in `README.starter.md`. Application documentation
belongs in `docs/app/`, `docs/app/plan/`, and `docs/app/tasks/`.

## Vendored files

Do not casually edit Addy Osmani's vendored files under `.opencode/`.
Provenance, pinned commit SHA, and local adaptations are recorded in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md), and the update workflow is
documented in [`docs/stack/agent-tooling.md`](docs/stack/agent-tooling.md).

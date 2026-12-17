# Maintaining Coding Agent Skills, Subagents, and Commands

This repository combines **two distinct layers** of coding-agent configuration
so that both OpenCode and Claude Code share one source of truth without
upstream updates clobbering project-specific conventions.

## 1. Ownership boundaries

| Layer | Source | Paths | Ownership |
|-------|--------|-------|-----------|
| **Generic SDLC pack** | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `.opencode/skills/<upstream-id>/` (26 skills)<br>`.opencode/agents/{accessibility-auditor,code-reviewer,security-auditor,test-engineer,web-performance-auditor}.md`<br>`.opencode/references/*`<br>`.opencode/docs/agents.md`<br>`.opencode/AGENT-SKILLS-LICENSE` | **Vendored upstream.** Never add project-specific Symfony/Vue rules here. |
| **Symfony/Vue project layer** | Adapted from [Les-Tilleuls.coop](https://les-tilleuls.coop/blog/claude-code-symfony-sous-agents-mcp-commandes) | `AGENTS.md`, `CLAUDE.md`, `src/AGENTS.md`, `assets/AGENTS.md`, `docs/AGENTS.md`<br>`.opencode/skills/project-*/`<br>`.opencode/agents/{scout,fact-checker,backend-builder,frontend-builder,backend-auditor,frontend-auditor}.md`<br>`.opencode/commands/{review,create-plan,implement-plan}.md`<br>`.claude/settings.json` (+ symlinks to `.opencode/`) | **Project-owned.** Edit freely as the stack evolves. |

### Naming convention that prevents collisions

- **Project skills** always start with `project-` (e.g. `project-symfony-backend`, `project-vue-frontend`, `project-docker-infra`). Upstream Addy skills never use this prefix.
- **Project subagents** use narrow role names (`scout`, `fact-checker`, `*-builder`, `*-auditor`) that do not collide with Addy's 5 specialist review personas.
- **Project commands** live in `.opencode/commands/` (not vendored from Addy).
- **Claude Code compatibility** is maintained via symlinks (`.claude/{agents,skills,commands}` → `../.opencode/*`) and `CLAUDE.md` importing `@AGENTS.md`, so edits happen in one place.

## 2. How both layers compose

| Need | Use this layer | Entry point |
|------|----------------|-------------|
| Engineering process (spec, TDD, debugging, security, a11y, perf, shipping) | Addy Osmani's vendored pack | `using-agent-skills` → matching SDLC skill or review persona |
| Repo conventions, commands, coupling checks | Les-Tilleuls project layer | `AGENTS.md` + scoped `src/AGENTS.md`, `assets/AGENTS.md`, `docs/AGENTS.md` |
| Stack-specific implementation guidance | Les-Tilleuls project layer | `project-symfony-backend`, `project-vue-frontend`, `project-docker-infra` |
| Fast read-only repo Q&A or framework fact-checking | Les-Tilleuls project layer | `scout`, `fact-checker` |
| Rule-compliance diff audit | Les-Tilleuls project layer | `/review` (`backend-auditor` + `frontend-auditor`) |
| Large multi-file feature with human approval gate | Les-Tilleuls project layer | `/create-plan` → human sets `Status: Approved` → `/implement-plan` |
| Deep pre-merge multi-axis audit | Addy Osmani's vendored pack | `code-reviewer`, `security-auditor`, `test-engineer`, `web-performance-auditor`, `accessibility-auditor` |

## 3. Updating Addy Osmani's vendored pack

Update Addy's pack intentionally (e.g. monthly or when a useful upstream skill
improvement lands):

1. **Check the pinned SHA** in [`THIRD_PARTY_NOTICES.md`](../../THIRD_PARTY_NOTICES.md)
   against `git ls-remote https://github.com/addyosmani/agent-skills.git HEAD`.
2. **Clone upstream into a temporary directory** (`git clone --depth 1 https://github.com/addyosmani/agent-skills.git /tmp/agent-skills`).
3. **Sync only upstream paths** — never wipe `.opencode/skills/project-*`,
   `.opencode/commands/`, or the 6 project-owned subagents:
   - Replace each upstream skill directory in `.opencode/skills/<upstream-id>/`.
   - Sync `.opencode/references/` and `.opencode/AGENT-SKILLS-LICENSE`.
   - Sync the 5 upstream persona files in `.opencode/agents/`.
4. **Re-apply the 3 documented local adaptations** (listed in `THIRD_PARTY_NOTICES.md`):
   - **OpenCode V2 frontmatter** on the 5 upstream personas: remove `name:` and add `mode: subagent`.
   - **Local links** in the 5 upstream personas and `.opencode/docs/agents.md`: rewrite `[docs/agents.md](../docs/agents.md)` → `[.opencode/docs/agents.md](../docs/agents.md)` and rewrite backticked `references/...` / `skills/...` to relative markdown links (`../references/...`, `../skills/...`).
   - **Orchestration path note** in `.opencode/references/orchestration-patterns.md` and `.opencode/skills/doubt-driven-development/references/shared/orchestration-patterns.md`: reference `.opencode/agents/` instead of the upstream Claude Code plugin root.
5. **Update `THIRD_PARTY_NOTICES.md`** with the new commit SHA and any newly added upstream skills or references.
6. **Verify before committing:**
   - Run `git diff --stat .opencode/` and confirm no `project-*` skill or project subagent was touched.
   - Verify all relative markdown links inside `.opencode/` resolve to existing files.

## 4. Maintaining the Les-Tilleuls project layer

The main failure mode of project-specific agent instructions is **drift**:
versions change, directories move, or rules contradict each other while still
consuming context tokens on every session.

### Event-driven updates (same PR)

Whenever you change any of the following, update the project layer in the same
diff (enforced by the coupling table in `AGENTS.md`):

- **Framework / runtime upgrades** (Symfony, API Platform, Doctrine, PHP, Vue, PrimeVue, PicoPHP) → update `src/AGENTS.md`, `assets/AGENTS.md`, and the matching `project-*` skill.
- **New `Makefile` targets or CI gates** → update `AGENTS.md`, `.claude/settings.json` (`permissions.allow`), and `project-docker-infra`.
- **New recurring review findings** → add the rule to `src/AGENTS.md`, `assets/AGENTS.md`, or a `project-*` skill (never hardcode rules inside `backend-auditor.md` or `frontend-auditor.md`; keep auditors pointed at the docs via their lookup table).
- **New directory or module boundary** → add or update the coupling table entry so agents know which companion files to inspect.

### Periodic prompt audit

Every few sprints (or after major refactors), treat the agent config like code:

- In Claude Code, run `/doctor prompt-audit` to flag stale, redundant, or
  contradictory instructions across `CLAUDE.md`, `AGENTS.md`, skills, and
  subagents.
- In any harness, check:
  1. Are all commands in `AGENTS.md` and `.claude/settings.json` still valid in `Makefile`?
  2. Are all paths in the coupling tables and auditor lookup tables still accurate?
  3. Can any verbose paragraph in `AGENTS.md` be shortened or moved into an on-demand `project-*` skill to save baseline context tokens?
- Remember that adding a new subagent requires restarting an active agent
  session before it becomes discoverable, whereas edited commands and
  `AGENTS.md` files take effect immediately.

# Third-party notices

## Addy Osmani's Agent Skills

This project vendors the skills and agent personas from
[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)
at commit `57d90c8b288b6d87787e6451f24af6e095ef4488`.

Vendored paths:

- `.opencode/skills/` — all 26 upstream SDLC skills, including their local scripts and references (project-owned skills use the `project-*` prefix so upstream syncs never overwrite them)
- `.opencode/agents/` — all 5 upstream review personas (`accessibility-auditor`, `code-reviewer`, `security-auditor`, `test-engineer`, `web-performance-auditor`)
- `.opencode/docs/agents.md` — upstream persona orchestration reference
- `.opencode/references/` — shared checklists and orchestration reference (including `agent-first-clis.md`)

Local modifications:

- Persona frontmatter uses native OpenCode V2 fields (`description`, `mode: subagent`);
  the upstream `name` field was removed.
- Internal links and path references were rewritten to resolve inside this repository
  (for example `.opencode/references/`, `.opencode/agents/`, and `.opencode/skills/`).
- The orchestration reference now names this repository's OpenCode agent paths instead
  of the upstream Claude Code plugin paths.

License: MIT, Copyright (c) 2025 Addy Osmani. The full license text is in
[`.opencode/AGENT-SKILLS-LICENSE`](.opencode/AGENT-SKILLS-LICENSE).

## Les-Tilleuls.coop Symfony Agent Patterns

Project-owned agent conventions, narrow subagents (`scout`, `fact-checker`, `backend-builder`, `frontend-builder`, `backend-auditor`, `frontend-auditor`), scoped `AGENTS.md` index files, coupling tables, custom commands (`/review`, `/create-plan`, `/implement-plan`), and `.claude/settings.json` permission defaults are adapted from the workflow described in
[Sous-agents, MCP, commandes : organiser Claude Code sur un vrai projet Symfony](https://les-tilleuls.coop/blog/claude-code-symfony-sous-agents-mcp-commandes)
(Les-Tilleuls.coop, December 2026). All files in this layer are project-owned and maintained in-repo; see [`docs/stack/agent-tooling.md`](docs/stack/agent-tooling.md) for the maintenance guide.

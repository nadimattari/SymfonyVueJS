# Claude Code instructions

Read and follow [`AGENTS.md`](AGENTS.md) as the canonical root index for this
repository, together with the scoped index files in `src/AGENTS.md`,
`assets/AGENTS.md`, and `docs/AGENTS.md`.

@AGENTS.md

## Claude Code specifics

- Shared team permissions live in [`.claude/settings.json`](.claude/settings.json).
  Put personal overrides in `.claude/settings.local.json` (gitignored).
- `.claude/skills`, `.claude/agents`, and `.claude/commands` symlink directly
  to `.opencode/` so OpenCode and Claude Code share one source of truth.
- External MCP connectors (e.g. Google Drive, Jira, Figma) are configured per
  user outside Git. When importing external specs into work, save the validated
  version under `docs/app/` so teammates without the connector can read it.
- Periodically run `/doctor prompt-audit` (or review against
  [`docs/stack/agent-tooling.md`](docs/stack/agent-tooling.md)) to remove stale
  or contradictory instructions.

# Third-party notices

## Addy Osmani's Agent Skills

This project vendors the skills and agent personas from
[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)
at commit `e997ac5b9a74eab332d5e9793bb38a38c8cfdd74`.

Vendored paths:

- `.opencode/skills/` — all 26 skills, including their local scripts and references
- `.opencode/agents/` — all 5 review personas
- `.opencode/docs/agents.md` — upstream persona orchestration reference
- `.opencode/references/` — shared checklists and orchestration reference

Local modifications:

- Persona frontmatter uses native OpenCode V2 fields (`description`, `mode: subagent`);
  the upstream `name` field was removed.
- Internal links and path references were rewritten to resolve inside this repository
  (for example `.opencode/references/`, `.opencode/agents/`, and `.opencode/skills/`).
- The orchestration reference now names this repository's OpenCode agent paths instead
  of the upstream Claude Code plugin paths.

License: MIT, Copyright (c) 2025 Addy Osmani. The full license text is in
[`.opencode/AGENT-SKILLS-LICENSE`](.opencode/AGENT-SKILLS-LICENSE).

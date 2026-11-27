# Project instructions

This repository is a boilerplate/starter for larger projects. The target stack is
Symfony 7.4 LTS + API Platform + PostgreSQL, FrankenPHP, Mercure, and a
PrimeVue/Sakai Vue frontend. The stack itself is not implemented yet.

## Agent skills

The workflows from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)
are vendored here:

- Skills: `.opencode/skills/<id>/SKILL.md`
- Review personas: `.opencode/agents/<name>.md`
- Shared checklists: `.opencode/references/`
- Persona orchestration reference: `.opencode/docs/agents.md`

Start each session by loading the `using-agent-skills` meta-skill. Follow the
matched skill's workflow completely, including its verification gates; do not
partially apply it. Use the personas as subagents for domain-specific review.

Intent → skill:

- New feature, project, or significant change → `spec-driven-development`
- Break a spec into tasks → `planning-and-task-breakdown`
- Implement a task → `incremental-implementation`
- Any logic, bug fix, or behavior change → `test-driven-development`
- Framework or library decisions → `source-driven-development` (verify against official docs)
- API or frontend boundaries → `api-and-interface-design` / `frontend-ui-engineering`
- Something broken → `debugging-and-error-recovery`
- Before merge → `code-review-and-quality`, plus `security-auditor`,
  `test-engineer`, `web-performance-auditor`, or `accessibility-auditor` when relevant
- Committing or pushing → `git-workflow-and-versioning`

## Documentation layout

Keep starter/stack documentation in `README`, `docs/stack/`, `docs/stack/plan/`,
and `docs/stack/tasks/`. Applications built from this starter use `docs/app/`,
`docs/app/plan/`, and `docs/app/tasks/`.

## Vendored files

Do not casually edit files under `.opencode/`; they are a vendored upstream pack.
Provenance, commit SHA, and local adaptations are recorded in
`THIRD_PARTY_NOTICES.md`.

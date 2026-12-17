# Documentation instructions (`docs/`)

## Directory boundaries

- `docs/stack/` — Starter provenance, infrastructure notes, and agent tooling
  maintenance ([`docs/stack/agent-tooling.md`](stack/agent-tooling.md)).
- `docs/app/plan/` — Application specifications, capability maps, and draft /
  approved feature plans.
- `docs/app/tasks/` — Implementation task trackers and wave execution logs.
- `README.starter.md` — Historical starter overview (kept for reference).

## Plan approval gate

Plans created by `/create-plan` are saved with `Status: Draft`. A human must
review and change the status to `Status: Approved` before `/implement-plan` is
allowed to execute them.

## External documents (Drive, Jira, Figma)

Links to external tools are only readable by teammates with the matching MCP
connector, and external content can drift. Whenever an external spec, ticket,
or design decision is used to plan work, save the validated snapshot in
`docs/app/` and reference the in-repo file.

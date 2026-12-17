---
description: Explore the codebase in parallel and write a draft implementation plan under docs/app/plan/ for human approval before coding.
disable-model-invocation: true
---

# `/create-plan`

Human-invoked only. Never run this protocol autonomously.

## Inputs

Require a concrete specification, task description, or in-repo doc path. If the
user only provides an external ticket ID (e.g. Jira) and no MCP connector is
available to read it, **stop and ask for the full text** — never plan from a
bare ticket ID.

## Protocol

1. **Parallel discovery.** Launch read-only subagents in parallel as needed:
   - `scout` — map existing files, routes, entities, components, and coupling
     points (`file:line` evidence).
   - `fact-checker` — verify non-trivial Symfony, API Platform, Doctrine,
     PostgreSQL, PrimeVue, or PicoPHP assumptions.
2. **Draft a concise plan.** Write a Markdown file under `docs/app/plan/` (or
   `docs/app/tasks/` if updating an existing feature) with:
   - `Status: Draft` (top of file)
   - **Scope & non-goals**
   - **Costly-to-reverse decisions** (schema, public API contracts, auth, infra)
   - **Assumptions** — each explicitly tagged `VERIFIED` or `UNVERIFIED`
   - **Dependency-ordered waves** — for each wave, list disjoint file ownership
     per builder (`backend-builder` / `frontend-builder`), plus the shared files
     reserved for the orchestrator (migrations, `config/`, lockfiles)
   - **Verification gates** per wave
   - **Open questions** for the human
3. **Stop for human approval.** Present the draft file path and open questions,
   then stop. Do not start editing implementation files until a human reviews
   the plan and marks it `Status: Approved`.

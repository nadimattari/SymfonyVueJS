---
description: Execute an explicitly approved plan in dependency-ordered parallel waves with end-of-wave verification and auditor gates.
disable-model-invocation: true
---

# `/implement-plan`

Human-invoked only. Never run this protocol autonomously.

## Preconditions

1. Locate the target plan file under `docs/app/plan/` or `docs/app/tasks/`.
2. **Require explicit approval.** Confirm the plan header reads
   `Status: Approved`. If it is `Draft` or missing, **stop immediately** and
   ask the user to review and approve it first.
3. If working in a fresh Git worktree, verify that required local secrets
   (e.g. `.env.local`) are present before running tests.

## Wave execution loop

For each wave in dependency order:

1. **Fan out builders (max 4 in parallel).**
   - Assign each `backend-builder` or `frontend-builder` a strictly disjoint
     set of owned files.
   - Keep shared files (Doctrine migrations, `config/services.yaml`,
     `pico.yaml`, `composer.json`, lockfiles, `package.json`) with the
     orchestrator.
   - Builders do not run full test suites while siblings are editing.
2. **Apply orchestrator-owned changes.** Once all builders in the wave finish,
   apply any shared-file updates and handle `Requests for Orchestrator`.
3. **End-of-wave verification (quiet working tree).**
   - Run the relevant quality gates (`make dev-test`, `make npm-lint`,
     `make npm-test`, `make npm-build`).
   - Run `backend-auditor` and/or `frontend-auditor` on the wave's diff.
4. **Bounded fix loop (max 2 iterations).**
   - Route each failure back to the builder that owns the failing file.
   - Re-run verification.
   - If failures remain after **2 fix loops**, stop and escalate to the human
     with the exact remaining errors.

## Completion

- Never run `git commit` or `git push`.
- Lead your final report with any remaining gaps or unverified items, followed
  by a summary of waves completed, gates passed, and files changed so a human
  can review the diff.

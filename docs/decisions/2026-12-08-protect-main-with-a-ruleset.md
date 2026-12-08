# Protect `main` with a ruleset that requires CI

| Field | Value |
| --- | --- |
| Date | 2026-12-08 |
| Status | Accepted |
| Decided by | @tripl3tr3s |
| Related | #4 (Q1, [answer](https://github.com/tripl3tr3s/tripl3.dev/pull/4#pullrequestreview-6236444247)), [postmortem 2026-12-07](../postmortems/2026-12-07-e2e-pinned-old-tool-count.md) |

## Context

Merging to `main` deploys tripl3.dev. Until #4 the only checks ran in the deploy workflow, after the merge. On 2026-12-07 that let #2 merge with an E2E test still expecting "43 tools", and the deploy failed on `main` (see the postmortem). #4 added `.github/workflows/ci.yml`, which runs lint, typecheck, unit tests with coverage, the build and Playwright E2E on every pull request as the check `Lint, test, build, E2E`. A check that is not required can still be merged past, and nothing stopped a direct or force push to `main`.

## Options considered

### Option 1: No protection

The CI check reports on each PR and the maintainer reads it before merging. It costs nothing, but it relies on someone remembering, and it was a missed step that caused the 2026-12-07 failure.

### Option 2: Classic branch protection

It does the same job, but it is the older mechanism: settings are harder to read and export through the API, and GitHub now adds new rule types only to rulesets.

### Option 3: A repository ruleset on the default branch

Rulesets are free on public repos and can be read and changed with `gh api`, which keeps the setup reproducible.

## Decision

Option 3, applied on 2026-12-08 as ruleset "Protect main" (id 29002060) after #4 merged and its deploy ran green on `main`. It targets the default branch and has four rules:

- `deletion`: `main` cannot be deleted.
- `non_fast_forward`: no force-push.
- `pull_request`: changes only through a PR. 0 required approvals, because GitHub does not let an author approve their own PR and this is a one-maintainer repo. All review conversations must be resolved.
- `required_status_checks`: `Lint, test, build, E2E` must pass, and it must come from GitHub Actions (integration id 15368), so no other app can report it. Branches are not required to be up to date with `main` before merging.

There are no bypass actors, so the maintainer goes through the same gate.

## Consequences

- A red check now blocks the merge, so a failure like 2026-12-07 stops at the PR instead of the deploy.
- Hotfixes also need a PR and a green check (about 1-2 minutes on CI).
- Renaming the CI job or its `name:` breaks every merge until the ruleset is updated: change both in one step (`gh api repos/tripl3tr3s/tripl3.dev/rulesets/29002060`).
- Because the branch does not have to be up to date, two PRs that each pass on their own could still fail together after merging; the deploy workflow's checks remain the backstop. Revisit (turn on `strict_required_status_checks_policy`) if that happens.
- If a second maintainer joins, raise the required approvals to 1.

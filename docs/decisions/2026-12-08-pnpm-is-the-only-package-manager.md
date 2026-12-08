# pnpm is the only package manager; remove the npm lockfile

| Field | Value |
| --- | --- |
| Date | 2026-12-08 |
| Status | Accepted |
| Decided by | @tripl3tr3s |
| Related | #4 (Q2, [answer](https://github.com/tripl3tr3s/tripl3.dev/pull/4#pullrequestreview-6236444247)), #5 |

## Context

The repo carried both `pnpm-lock.yaml` and `package-lock.json`. Both workflows install with `pnpm install --frozen-lockfile` and `package.json` pins `"packageManager": "pnpm@12.21.0"`, but the README still said to use npm. `package-lock.json` had not changed since the initial commit (`da401f9`), so it no longer matched the dependencies, and nothing reads it: there is no Dependabot or Renovate config and no `.npmrc`.

## Options considered

### Option 1: Keep both lockfiles

Nothing breaks, but anyone following the README or running `npm install` gets a different dependency tree from the one CI tests.

### Option 2: Keep only the pnpm lockfile

There is one source of truth, the same one CI and `packageManager` already use. A tool that only reads npm lockfiles would need setup first; none is in use.

## Decision

Option 2. The approval was conditional on confirming nothing else needs the file, which #5 checked. #5 removes the file and moves the README setup steps to pnpm.

## Consequences

- Install with pnpm only (`corepack enable` picks up the pinned version). An `npm install` would create a new, untracked `package-lock.json`: don't commit it.
- If Dependabot is added later, it reads `pnpm-lock.yaml` (configure it with `package-ecosystem: npm`, which covers pnpm).
- The "Two lockfiles" trade-off is removed from ENGINEERING.md in #5.

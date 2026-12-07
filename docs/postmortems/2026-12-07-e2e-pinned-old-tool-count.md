# Deploy blocked: an E2E test still expected the old tool count

| Field | Value |
| --- | --- |
| Date | 2026-12-07 |
| Severity | Low |
| Detected by | CI (deploy workflow, `pnpm test:e2e`) |
| Fixed in | #3 |

Blameless: this describes how the system and process allowed the problem, not who caused it.

## Impact

`main` failed its build for the merge of #2, so the deploy job was skipped. The live site kept serving the previous version (the #1 merge), so no visitor saw a broken page. The cost was delay: the CFDI eval and Tramaloom case studies and the corrected tool and test counts from #2 could not go live until the fix landed.

## Timeline

Times in UTC.

- 21:11:50 - #2 merged into `main`. Its last commit changed "43 tools" to "46 tools" across the site.
- 21:11:53 - Deploy workflow started on the merge commit.
- 21:14:02 - `build` failed: `e2e/portfolio.spec.ts` looked for the text "43 tools" on desktop and mobile; `deploy` skipped.
- 21:17 - Cause found; fix branch `fix/e2e-tool-count` opened (#3).

## Root cause

**Technical:** `e2e/portfolio.spec.ts` asserted the literal text "43 tools". #2 changed that number in the data, the hero, the unit tests and the copy, but not in the E2E spec.

**Process:** two gaps let it through.

1. The search for the old numbers covered `lib`, `components` and `app` but not `e2e/`, so the change looked complete.
2. Before handoff, only the unit tests, typecheck and lint ran. The E2E suite (`pnpm build && pnpm test:e2e`) is part of the deploy workflow but did not run locally. This repo has no CI on pull requests, so the first run of E2E against the change was the deploy on `main`.

## What went well / what did not

- Went well: the deploy workflow runs E2E before `deploy`, so the failure blocked a release instead of shipping. The live site was never affected.
- Went well: the failure message named the exact assertion and value, so diagnosis took minutes.
- Did not: the only gate that runs E2E is the one on `main`. A pull request cannot fail on it before merge.

## Follow-ups

- [x] Update the E2E assertion to "46 tools" and also assert the new CFDI eval case study (#3).
- [ ] Run the deploy workflow's checks (lint, typecheck, test:coverage, build, test:e2e) on pull requests, not only on `main`, so a red E2E blocks the merge instead of the deploy.
- [ ] Before handoff in this repo, run the full CI command list locally, including `pnpm build && pnpm test:e2e`, and search the whole repo (including `e2e/`) when changing a value shown on the site.

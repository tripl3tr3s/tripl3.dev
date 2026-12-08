# Keep the CV at /cv despite its static-export path clash

| Field | Value |
| --- | --- |
| Date | 2026-12-08 |
| Status | Accepted |
| Decided by | @tripl3tr3s |
| Related | #8 (Q3, [answer](https://github.com/tripl3tr3s/tripl3.dev/pull/8#pullrequestreview-6238463178)) |

## Context

The static export has both `out/cv.html` (the Next.js route `app/cv/page.tsx`, which frames the CV) and `out/cv/index.html` (the on-screen CV in `public/cv/`). #8 found that the same clash on `/entropy-collapse` made the local test server show the raw page while GitHub Pages showed the route, so E2E was not testing what visitors see. #8 fixed that one by moving the demo to `public/demos/`. `/cv` works on GitHub Pages today.

## Options considered

### Option 1: Move the CV files, as #8 did for the demo

It removes the clash and makes local and production behave the same, but the PDF moves away from `/cv/resume.pdf`. That URL is public and may be saved by recruiters or linked from applications.

### Option 2: Leave it

No public URL changes. The local server and GitHub Pages can still disagree on `/cv`.

## Decision

Option 2: leave it.

## Consequences

- `/cv/resume.pdf` keeps working.
- E2E checks of `/cv` may see the raw CV page locally, not the framed route. Keep that in mind when adding tests for `/cv`.
- New standalone pages go under `public/demos/` (CLAUDE.md, from #8), so the clash does not spread.
- If the CV ever moves, keep `/cv/resume.pdf` working (for example with a copy) and write a new record.

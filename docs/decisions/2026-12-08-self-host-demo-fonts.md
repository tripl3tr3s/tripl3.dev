# Self-host the entropy-collapse demo's fonts

| Field | Value |
| --- | --- |
| Date | 2026-12-08 |
| Status | Accepted |
| Decided by | @tripl3tr3s |
| Related | #8 (Q2, [answer](https://github.com/tripl3tr3s/tripl3.dev/pull/8#pullrequestreview-6238463178)) |

## Context

The entropy-collapse demo (`public/demos/entropy-collapse/index.html` after #8) is a standalone page. It loads Fraunces, IBM Plex Sans and IBM Plex Mono from Google Fonts (`fonts.googleapis.com` and `fonts.gstatic.com`). Each visit therefore sends the visitor's IP address and the page as referrer to Google. The rest of the site uses Umami because it is privacy-first, and #8 made the demo indexable, so it will get more visits than before.

## Options considered

### Option 1: Keep Google Fonts

Nothing to do and nothing to maintain, but every visit to the demo reaches a third party, which the rest of the site avoids.

### Option 2: Self-host the three families

The font files are served from tripl3.dev, so no third-party request is made. The repo gains a few WOFF2 files (only the weights the demo uses) and an `@font-face` block, which have to be updated by hand if the design changes.

### Option 3: Do it inside #8

It would ship together, but it adds binary files and a styling change to a PR that was already about the case study, the page and the post.

## Decision

Option 2, in its own follow-up PR after #8 merges, to keep #8 focused.

## Consequences

- The follow-up PR removes the `fonts.googleapis.com` and `fonts.gstatic.com` links from the demo and serves the files from `public/demos/entropy-collapse/` or a shared `public/fonts/`.
- An E2E check that the demo makes no request to Google Fonts would keep it from coming back.
- Not verified yet: the file size added and whether the rendering matches the current page.

# Engineering

How tripl3.dev is built and why it looks the way it does. For running it locally, see [CLAUDE.md](CLAUDE.md) (commands, architecture) and the [README](README.md).

## Principles

1. **Fully static.** `next.config.mjs` sets `output: 'export'` and the site is served from GitHub Pages: no API routes, server actions or middleware. Anything dynamic (contact, analytics) runs in the browser or a third-party service.
2. **Every claim shows its evidence.** Items in `lib/portfolio-data.ts` carry a status: `verified` (public proof), `private` (commercial system) or `pending` (not measured yet). A `verified` item must link a public `https://` URL, and `lib/portfolio-data.test.ts` enforces it. Numbers shown on the site match the CV.
3. **The CV exists twice, and both copies must agree.** `cv-src/resume.html` is the ATS-safe source of the downloadable `public/cv/resume.pdf` (`pnpm cv:pdf`, two Letter pages). `public/cv/index.html` is the on-screen version in the `/cv` iframe, whose three sheets must each fit one printed page. A change to one is a change to both.
4. **Analytics are privacy-first and named in Spanish.** Umami, recorded only on `tripl3.dev` (`data-domains`), so localhost and previews send nothing. Event names follow the dashboard's Spanish taxonomy. React components use `data-evento`, never `data-umami-event`, which is reserved for `public/cv/index.html` (see CLAUDE.md, Analytics).
5. **Nothing reaches `main` or the site without the full check.** Lint, typecheck, unit tests with an 80% coverage floor on the `lib/` data and policy modules, the static build, and Playwright E2E on desktop and mobile with an axe accessibility check. They run on every pull request (`.github/workflows/ci.yml`) and again before each deploy (`.github/workflows/nextjs.yml`).

## How changes ship

Every change, human or agent-built, goes through a pull request:

1. A branch per change, opened as a **draft** PR with the [template](.github/pull_request_template.md).
2. Self-review (automated review, the full check above, security review where relevant) before handoff; what it catches is listed in the PR.
3. Human review. The maintainer is the only one who merges (squash). Merging to `main` deploys the site.
4. Open questions are listed in the PR under "Decisions needed". Significant answers become a [decision record](docs/decisions/) in a separate small PR.

AI agents (Claude Code) write a share of the code here. Their commits carry a `Co-Authored-By: Claude` trailer; every merge was reviewed by a human.

## Decision log

| Date | Decision | Status |
| --- | --- | --- |
| 2026-12-08 | [Protect `main` with a ruleset that requires CI](docs/decisions/2026-12-08-protect-main-with-a-ruleset.md) | Accepted |
| 2026-12-08 | [pnpm is the only package manager; remove the npm lockfile](docs/decisions/2026-12-08-pnpm-is-the-only-package-manager.md) | Accepted |
| 2026-12-08 | [Self-host the entropy-collapse demo's fonts](docs/decisions/2026-12-08-self-host-demo-fonts.md) | Accepted |
| 2026-12-08 | [Keep the CV at /cv despite its static-export path clash](docs/decisions/2026-12-08-keep-the-cv-path.md) | Accepted |

Index and naming: [docs/decisions/](docs/decisions/README.md).

## Notable catches

Real defects caught before or after merge, and what caught them. Kept to learn which safety nets work.

| Date | PR | What was caught | Caught by | Lesson |
| --- | --- | --- | --- | --- |
| 2026-12-07 | #1 | New CV content pushed the ATS PDF to a third page | Self-review (page count after `pnpm cv:pdf`) | Check the page count after every CV change |
| 2026-12-07 | #1 | The on-screen CV's third sheet overflowed its printed page by 228px, which print would have clipped silently | Self-review (headless print measurement) | Fixed-height sheets hide overflow; measure in print media, not on screen |
| 2026-12-07 | #2 | The image-less case-study panel had text hard-coded for one project, so a new case would have shown "direct vs routed" | Self-review (component test) | Render visuals from data; a test asserts the old text is gone |
| 2026-12-07 | #2, fixed in #3 | An E2E assertion still expected "43 tools" after the count changed to 46; the deploy build failed on `main` | CI, after merge | Run E2E before merge; search `e2e/` when changing shown values. Led to the pull request workflow |

## Postmortems

| Date | Postmortem | Severity |
| --- | --- | --- |
| 2026-12-07 | [Deploy blocked: an E2E test still expected the old tool count](docs/postmortems/2026-12-07-e2e-pinned-old-tool-count.md) | Low |

## Trade-offs we carry

- **Coverage is measured on three modules only** (`lib/contact-schema.ts`, `lib/portfolio-data.ts`, `lib/topology-policy.ts`). Components are covered by unit and E2E tests but not by the threshold. Widen it if a component bug gets past both.

# tripl3.dev

Source of [tripl3.dev](https://tripl3.dev), the portfolio of Triple Tres: an AI engineer who builds production agents, MCP servers and LLM evals.

The site presents the work as evidence rather than claims. Every case study in the Research section carries a status (`verified` with a public link, `private` for commercial systems, or `pending` when not yet measured), and its numbers match the CV.

## What is on the site

- **Research**: case studies of shipped systems (SAT-MCP, DISAI-Conta, the CFDI 4.0 rule-application eval, Tramaloom, the AI Reliability and Evaluation Lab) and open-source libraries, with an interactive agent-topology diagram.
- **Writing** (`/writing`): posts written in Markdown in `content/writing/` and rendered at build time.
- **CV** (`/cv`): an on-screen CV plus a downloadable ATS-safe PDF.
- **Entropy collapse, visualized** (`/entropy-collapse`): an interactive policy-gradient simulation of why penalizing a rare token sharpens a softmax distribution, and how top-p sampling prevents it. Written as an entry to the 3Blue1Brown Talent challenge.
- About, certifications and a contact form (sent through Web3Forms).
- English and Spanish copy, light and dark themes.

## Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (static export), React 19, TypeScript |
| Styling | Tailwind CSS 3.4, shadcn/ui components, `next-themes` |
| Content | Markdown with gray-matter and unified |
| Graphics | three.js, canvas |
| Testing | Vitest (80% coverage floor on the `lib/` data and policy modules), Playwright E2E on desktop and mobile with axe accessibility checks |
| Analytics | Umami, privacy-first, recorded only on `tripl3.dev` |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## Run it locally

Requires Node.js 22 or later and pnpm. The pnpm version is pinned in `package.json`; `corepack enable` picks it up.

```bash
git clone https://github.com/tripl3tr3s/tripl3.dev.git
cd tripl3.dev
pnpm install
pnpm dev            # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Static export to `out/` |
| `pnpm start` | Serve `out/` locally |
| `pnpm lint` / `pnpm typecheck` | ESLint / `tsc --noEmit` |
| `pnpm test` / `pnpm test:coverage` | Vitest unit tests |
| `pnpm test:e2e` | Playwright against the built site (run `pnpm build` first) |
| `pnpm cv:pdf` | Rebuild `public/cv/resume.pdf` from `cv-src/resume.html` (needs Chromium) |

## Project layout

```
app/            routes: / (single page), /writing, /cv, /entropy-collapse
components/     page sections and UI
lib/            portfolio data, translations, analytics, writing pipeline
content/        writing posts (Markdown)
cv-src/         ATS-safe CV source for the PDF
public/cv/      on-screen CV and the built PDF
public/demos/   standalone demo pages, framed by their routes
e2e/            Playwright specs
docs/           decision records and postmortems
```

## How changes ship

Every change goes through a pull request. CI runs lint, typecheck, unit tests with coverage, the build and E2E on each one, and `main` is protected by a ruleset that requires that check to pass. Merging to `main` deploys the site. Principles, decisions, notable catches and postmortems are in [ENGINEERING.md](ENGINEERING.md).

## License

[MIT](LICENCE.md)

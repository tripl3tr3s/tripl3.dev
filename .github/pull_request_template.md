## What and why

<!-- One or two sentences: the change and the reason. Link the issue if there is one. -->

## How it was tested

<!-- Exact commands and their result. Say what was NOT tested. -->

```
```

## Self-review catches

<!-- What /code-review, security review or the tests caught before handoff, and how it was fixed. "None" is a valid answer. -->

## Assumptions made

<!-- Calls the author made without asking, so the reviewer can check them. -->

## Decisions needed

<!--
Q1. <question>
    - Option A: ... (trade-off)
    - Option B: ... (trade-off)
    Recommendation: A, because ...
Delete this section if there are no open questions.
-->

## Risk and rollback

<!-- What could break, who it affects, how to undo it (revert is fine for most changes). -->

## Checklist

- [ ] Tests added or updated, and the full check passes locally: `pnpm lint && pnpm typecheck && pnpm test:coverage && pnpm build && pnpm test:e2e`
- [ ] Changed a number or label shown on the site? Searched the whole repo for the old value, `e2e/` included
- [ ] Changed the CV? `cv-src/resume.html` and `public/cv/index.html` say the same thing, `pnpm cv:pdf` was rerun and the PDF is still 2 pages, and each on-screen sheet still fits its printed page
- [ ] Copy in a component that uses `useTranslation()` goes in `lib/translations.ts` with both `en` and `es`; new click events follow the analytics conventions in `CLAUDE.md`
- [ ] Docs, README or CLAUDE.md updated where behavior changed
- [ ] No secrets, session links, emojis or em dashes in code, docs or this PR

## Review catches

<!-- Filled during review: real bugs found by the reviewer (what, where, why self-review missed it). -->

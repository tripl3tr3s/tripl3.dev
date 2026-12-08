# Decision records

Each file records one significant decision: the context that forced it, the options, what was chosen and what it costs us. Records are append-only. When a decision changes, a new record supersedes the old one, and the old one keeps its text with its status updated.

Files are named `YYYY-MM-DD-<slug>.md` (date of the decision), so records written on parallel branches never collide. Template: see any record below, or the ADLC skill template.

| Date | Decision | Status |
| --- | --- | --- |
| 2026-12-08 | [Protect `main` with a ruleset that requires CI](2026-12-08-protect-main-with-a-ruleset.md) | Accepted |
| 2026-12-08 | [pnpm is the only package manager; remove the npm lockfile](2026-12-08-pnpm-is-the-only-package-manager.md) | Accepted |
| 2026-12-08 | [Self-host the entropy-collapse demo's fonts](2026-12-08-self-host-demo-fonts.md) | Accepted |
| 2026-12-08 | [Keep the CV at /cv despite its static-export path clash](2026-12-08-keep-the-cv-path.md) | Accepted |

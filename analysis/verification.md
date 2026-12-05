# Verification — 5 December 2026

`npm test`: 3 tests passed. Counts reconcile from 427 rows to 412 IDs, then 379 parser + 33 hint.
`npm run analyze`: regenerated `analysis/review.json` using the exported classifier.
`npm run build`: static SvelteKit build passed. mdsvex is pinned to 0.12.6 for the export's frontmatter/layout conventions. The retained `#lib` alias produces a deprecation warning, not a build failure.

Playwright checked the actual built site served locally:

- Review title, computed counts, linked issues, table cross-tabs and one-day-shift details appeared in the rendered page.
- Initial interactive verdict: `different causes — keep apart`.
- Changing report A from form to app: `same cause — merge`.
- Restoring form restored the different-causes verdict.
- The signature component rendered `desk ref DR-J0WH-Y9XV`; no reference was hardcoded in the source page.
- Queue chart rendered 54 bars (received and merged across 27 weeks).
- Old triage page rendered: `Nobody has re-read this page in 907 days. Check it against the live views before you rely on it.`
- No JavaScript page errors occurred in these checks.

[Full-page screenshot of the review](review-desktop.png).

These checks validate the knowledge-base build and evidence, not the unavailable production scheduling product.

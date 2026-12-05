# Verification — 5 December 2026

`npm test`: 3 tests passed. Counts reconcile from 427 rows to 412 IDs, then 379 parser + 33 hint.
`npm run analyze`: regenerated `analysis/review.json` using the exported classifier.
`npm run build`: static SvelteKit build passed. mdsvex is pinned to 0.12.6 for the export's frontmatter/layout conventions. The retained `#lib` alias produces a deprecation warning, not a build failure.

Playwright checked the actual built site served locally:

- Review title, computed counts, linked issues, table cross-tabs and one-day-shift details appeared in the rendered page.
- Initial interactive verdict: `different causes — keep apart`.
- Changing report A from form to app: `same cause — merge`.
- Restoring form restored the different-causes verdict.
- The initial signature component rendered `desk ref DR-J0WH-Y9XV`; no reference was hardcoded in the source page.
- Queue chart rendered 54 bars (received and merged across 27 weeks).
- Old triage page rendered: `Nobody has re-read this page in 907 days. Check it against the live views before you rely on it.`
- No JavaScript page errors occurred in these checks.

[Full-page screenshot of the review](review-desktop.png).

These checks validate the knowledge-base build and evidence, not the unavailable production scheduling product.

## Submission signature correction

The course accepted both tickets, then rejected the page's descriptive signature: it requires the exact ticket issued by `start-challenge`.
Both added pages now carry that course-issued signature. `npm run build` passed again, and the generated review HTML contains `DR-HH0Y-A09N`.
The screenshot above records the initial browser checks, before this signature-only correction; those interactive checks were not repeated.
The course engineering update reports #4471 closed on 05 October: parser fixed (`fix(dates): parse dd/mm for eu locales`), hint won't fix (booking-v3 form retired).
Issue #1 was closed as completed and issue #2 as not planned, each with a comment attributing its disposition to that update rather than independent production testing.

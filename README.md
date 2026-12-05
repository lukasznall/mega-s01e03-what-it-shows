# kb — the support knowledge base

## S01E03 review and reproduction

- [Parser issue #1](https://github.com/lukasznall/mega-s01e03-what-it-shows/issues/1): 379 reports.
- [Form-hint issue #2](https://github.com/lukasznall/mega-s01e03-what-it-shows/issues/2): 33 reports.
- [Signed review source](src/routes/kb/incidents/4471-review/+page.svx).
- [Actual prerendered review](rendered/kb/incidents/4471-review/index.html), including tables, chart, and the computed desk reference.
- [Proposed replacement decision](src/routes/kb/decisions/0002-dedupe-by-cause/+page.svx); the accepted decision 0001 remains unchanged.
- [Computed analysis and complete report IDs](analysis/review.json).
- [Browser checks and screenshot](analysis/verification.md).

Use Node.js 26 or newer. Run `npm ci`, `npm test`, `npm run analyze`, and `npm run build`.
To view the complete rendered site, run `python3 -m http.server 4173 --directory rendered`
and open `http://localhost:4173/kb/incidents/4471-review/`.
No external web deployment is required: HTML and its assets are committed in `rendered/`.

The supplied `.svx` export uses mdsvex 0.x conventions. The build pins that compiler version;
SvelteKit 3 configuration lives in `vite.config.js`. The alias deprecation warning is retained
because `#lib` is the export's documented import convention.

Counts describe the 4 October 2026 export, not a live queue. Five one-day-shift reports remain
included under the supplied parser classification with explicit uncertainty, not a fabricated
third cause. No product fix has been shipped. Refresh the data and rebuild before reusing
the findings against a later export.

The original export documentation follows.

**kb** = knowledge base. What the support desk knows about how our products break, written
down where the code can keep it honest.

One desk takes reports for every product we run: `sched-prod` (calendar invites for about
300k people) and the rest. When something
goes wrong, the reports reach the desk first. This kb is how the desk triages them, what each
incident turned out to be, and why we decided what we decided.

## What's here

```
src/routes/kb/      the pages (.svx: Markdown with components)
  triage/           how the desk handles incoming reports
  incidents/        one page per big ticket
  decisions/        numbered decision records
src/lib/kb/         components and the logic they run
src/lib/layouts/    the frame every page shares
src/lib/data/       exports from the ticket system
```

## Conventions

- Words in the page, logic in `src/lib` (imported as `#lib/…`). A number that can be computed belongs in a component.
- Every page starts with frontmatter: `title`, `owner`, `status`, `reviewed`.
- A decision is never edited after it is accepted. A new record replaces it.
- A page you add is signed: its frontmatter carries your `signature` and it ends with `<RenderStamp {signature} />`, so the desk knows who wrote it.

## Owners

Support desk. Decision records: whoever signed them.

---

Exported 2026-10-04 from the `support` repo, `apps/kb/` → `src/`.

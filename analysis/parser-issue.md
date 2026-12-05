## Problem

The shared date parser interprets input as MM/DD even when the tenant writes DD/MM. Dates with an ambiguous day/month are silently swapped. This is the main cause represented by the original #4471, not proof that every report merged there shares it.

**Reports covered: 379 unique report IDs** from the 4 October 2026 export (all merged into #4471). This includes five one-day-shift reports assigned here by the supplied classifier, whose bodies need separate investigation; do not represent all 379 as independently confirmed swaps.

## Evidence and count

- `src/lib/kb/causes.ts`: `causeOf` checks the tenant's locale using `Intl.DateTimeFormat`. A day-first tenant is `parser` except when the report comes through a booking-v3 form with its separate misleading hint.
- Deduplicate by report ID before filtering `mergedInto === 4471`: 427 export rows become 412 unique reports, split 379 parser + 33 form hint. Every ID and the intake-tag cross-tab are in [analysis/review.json](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/analysis/review.json).
- The parser group spans 11 tenants, received 2026-04-01 through 2026-10-04. Intake tagged 356 as parser and 23 as hint, so intake tags alone would give a wrong total.
- `R-41200`, harbour.dental, app: “Our 7 April reminder went out on 4 July.”
- `R-41203`, lantern.row, app: “Booked for 2 December. The invite says 12 February.”

## Reproduction and expected fix

With a day-first tenant such as harbour.dental (en-GB, booking-v2), submit `07/04/2026` through the shared parser path. The described bug interprets it as 4 July; expected date is 7 April. This reproduction is derived from the export's code and reports; the live product was not available to test.

Read input according to the tenant's date convention, validate impossible dates instead of silently normalizing them, and pass a canonical date to downstream invite generation. Do not use browser locale or subject text as the cause key.

## Uncertainty: do not lose these reports

`R-41202`, `R-41209`, `R-41236`, `R-41344`, and `R-41620` describe one-day shifts or invite timing inconsistent with a demonstrated month/day swap. They remain in the 379 count because the supplied code files them there. Inspect original input, stored date, invite timestamps, time zones and DST boundaries. They are not an additional confirmed cause or five extra reports.

## Acceptance criteria

- Regressions cover app/email and booking-v2 day-first input, month-first input, dates above day 12, invalid dates, and explicit expected calendar dates.
- Investigate the five uncertain reports without assuming the locale classifier explains their bodies; split a further ticket only if evidence establishes a distinct cause.
- Verify the booking-v3 hint fix independently in #2; a parser-only change is not sufficient for that path.
- Support rechecks newly received reports after deployment. A queued fix, “known” status, or fewer merges does not establish resolution.

See the [signed review source](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/src/routes/kb/incidents/4471-review/%2Bpage.svx) and [rendered review](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/rendered/kb/incidents/4471-review/index.html).

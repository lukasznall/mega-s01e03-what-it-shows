## Problem

The booking-v3 form displays `MM/DD/YYYY` to day-first tenants, but the form reads input in the tenant's day-first convention. Following the displayed hint therefore swaps month and day. This is a different cause and needs a different fix from the shared month-first parser in #1.

**Reports covered: 33 unique report IDs** from the 4 October 2026 export, incorrectly merged into #4471.

## Evidence and count

- `src/lib/kb/causes.ts` defines booking-v3's hint as `MM/DD/YYYY` and assigns day-first tenant reports received through that form to `hint`.
- Resolve tenants through `src/lib/data/tenants/*.json`, not `meta.browserLocale` or `meta.intakeTag`.
- Deduplicate by ID first. The form-hint group comprises alder.physio (de-DE): 12 reports; copper.studio (es-ES): 11; pale.harbour (pt-PT): 10. Total 33 across 3 tenants, received 2026-04-17 through 2026-09-22.
- Intake tagged 18 as hint and 15 as parser. Full report ID membership and the cross-tab are in [analysis/review.json](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/analysis/review.json).
- `R-41230`, copper.studio, form: “My client came on 1 June instead of 6 January.”
- `R-41241`, alder.physio, form: “We had two people show up on 8 June. They were booked for 6 August.”
- `R-41251`, pale.harbour, form: “Wednesday 7 January showed as Wednesday 1 July.”

## Reproduction and expected fix

On a day-first booking-v3 tenant, enter `06/08/2026` following the MM/DD hint for June 8. The form's day-first interpretation reads August 6. Align the visible hint, validation, and actual parsing with the tenant's locale. This reproduction is derived from the export, not a live product test.

## Acceptance criteria

- Booking-v3 day-first tenants see a day-first hint and dates round-trip to the intended calendar date.
- Regression tests include alder.physio, copper.studio, pale.harbour, a month-first tenant and browser locales that disagree with tenant locale.
- App/email reports from those same tenants still route to the separate shared parser issue #1; matching tenant or subject alone is not enough to merge.
- Test the hint and parser fixes independently, and recheck newly received reports after deployment.

See the [signed review source](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/src/routes/kb/incidents/4471-review/%2Bpage.svx) and [rendered review](https://github.com/lukasznall/mega-s01e03-what-it-shows/blob/main/rendered/kb/incidents/4471-review/index.html).

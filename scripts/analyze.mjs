import fs from 'node:fs';
import { reviewIncident } from '../src/lib/kb/incident-review.ts';

export function analyze() {
  const dir = new URL('../src/lib/data/', import.meta.url);
  const reports = JSON.parse(fs.readFileSync(new URL('reports-4471.json', dir)));
  const notes = JSON.parse(fs.readFileSync(new URL('desk-notes.json', dir)));
  const tenants = new Map(fs.readdirSync(new URL('tenants/', dir)).map((f) => {
    const t = JSON.parse(fs.readFileSync(new URL('tenants/' + f, dir)));
    return [t.handle, t];
  }));
  return reviewIncident(reports, (r) => tenants.get(r.tenant), notes.oneDayMove);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const review = analyze();
  const out = {
    rawRows: review.rawRows, uniqueReports: review.reports.length,
    overlappingRows: review.overlappingRows, tagDisagreements: review.tagDisagreements,
    groups: review.groups.map(({ reports, ...g }) => ({ ...g, count: reports.length, reportIds: reports.map((r) => r.id) })),
    uncertain: review.uncertain, julyBacklog: review.julyBacklog, weeks: review.weeks
  };
  fs.mkdirSync(new URL('../analysis/', import.meta.url), { recursive: true });
  fs.writeFileSync(new URL('../analysis/review.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
  console.log(JSON.stringify({ ...out, groups: out.groups.map(({ reportIds, ...g }) => g), uncertain: out.uncertain.map((r) => r.id), weeks: undefined }, null, 2));
}

import { groupByCause, uniqueById, type Report, type Tenant } from './causes.ts';

export function reviewIncident(records: Report[], tenantOf: (r: Report) => Tenant | undefined, oneDayMove: readonly string[]) {
  const reports = uniqueById(records).filter((r) => r.mergedInto === 4471);
  const groups = groupByCause(reports, tenantOf);
  const start = Date.parse('2026-03-30');
  const week = 7 * 86400000;
  const last = Math.max(start, ...reports.flatMap((r) => [r.receivedAt, r.mergedAt].filter(Boolean).map((d) => Date.parse(d!.slice(0, 10)))));
  const weeks = Array.from({ length: Math.floor((last - start) / week) + 1 }, (_, i) => ({
    from: new Date(start + i * week).toISOString().slice(0, 10), received: 0, merged: 0
  }));
  for (const r of reports) {
    for (const [key, date] of [['received', r.receivedAt], ['merged', r.mergedAt]] as const) {
      if (!date) continue;
      const row = weeks[Math.floor((Date.parse(date.slice(0, 10)) - start) / week)];
      if (row) row[key]++;
    }
  }
  const uncertain = reports.filter((r) => oneDayMove.includes(r.id));
  return {
    rawRows: records.length,
    overlappingRows: records.length - uniqueById(records).length,
    reports, groups, weeks, uncertain,
    tagDisagreements: groups.reduce((n, g) => n + g.reports.filter((r) => r.meta.intakeTag !== g.cause).length, 0),
    julyBacklog: reports.filter((r) => r.receivedAt.slice(0, 10) < '2026-07-01' && r.mergedAt?.startsWith('2026-07')).length
  };
}

<script lang="ts">
  import reports from '#lib/data/reports-4471.json';
  import notes from '#lib/data/desk-notes.json';
  import { tenantOf } from '#lib/kb/locales';
  import type { Report } from '#lib/kb/causes';
  import { reviewIncident } from '#lib/kb/incident-review';

  const review = $derived(reviewIncident(reports as Report[], tenantOf, notes.oneDayMove));
</script>

<p><strong>{review.reports.length} unique reports</strong> from {review.rawRows} export rows;
  {review.overlappingRows} overlapping rows removed by ID.
  <strong>{review.groups.length} causes</strong>; {review.tagDisagreements} intake tags disagree with tenant-based classification.</p>

<table>
  <caption>Separate engineering tickets; counts are computed from unique report IDs</caption>
  <thead><tr><th>Cause</th><th>Reports covered</th><th>Tenants</th><th>First / last received</th><th>Ticket</th></tr></thead>
  <tbody>
    {#each review.groups as g (g.cause)}
      <tr><td>{g.cause}</td><td>{g.reports.length}</td><td>{g.tenants}</td><td>{g.firstSeen} / {g.lastSeen}</td>
        <td><a href={'https://github.com/lukasznall/mega-s01e03-what-it-shows/issues/' + (g.cause === 'parser' ? '1' : '2')}>{g.cause === 'parser' ? 'Parser issue #1' : 'Form hint issue #2'}</a></td></tr>
    {/each}
  </tbody>
</table>

<h3>One-day shifts: evidence not explained by the classifier</h3>
<p>{review.uncertain.length} reports are filed under <code>parser</code> by the supplied tenant/channel rule, but their bodies do not establish a month/day swap. They stay in that count, not an extra count or a confirmed third cause. Investigate timestamps, time zones, and invitation generation before assigning a cause.</p>
<ul>{#each review.uncertain as r (r.id)}<li><code>{r.id}</code> ({r.tenant}): {r.body}</li>{/each}</ul>

<h3>Received is not merged</h3>
<p>{review.julyBacklog} reports received before July were merged during July. The merge spike measures desk processing, not when the failures started. Reports continued after the bulk merge; the export is not evidence of a fix.</p>
<details><summary>Weekly received and merged counts (Monday–Sunday)</summary>
  <table><thead><tr><th>Week starting</th><th>Received</th><th>Merged</th></tr></thead><tbody>
    {#each review.weeks as w (w.from)}<tr><td>{w.from}</td><td>{w.received}</td><td>{w.merged}</td></tr>{/each}
  </tbody></table>
</details>

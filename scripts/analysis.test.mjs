import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze } from './analyze.mjs';
import { causeOf, dayFirst, sameCause, uniqueById } from '../src/lib/kb/causes.ts';
import { deskRef } from '../src/lib/kb/desk-ref.ts';

test('export reconciles exactly once by report ID', () => {
  const r = analyze();
  assert.equal(r.rawRows, 427);
  assert.equal(r.overlappingRows, 15);
  assert.equal(r.reports.length, 412);
  assert.deepEqual(r.groups.map((g) => [g.cause, g.reports.length]), [['parser', 379], ['hint', 33]]);
  assert.equal(r.groups.flatMap((g) => g.reports).length, r.reports.length);
  assert.equal(r.tagDisagreements, 38);
  assert.equal(r.uncertain.length, 5);
  assert(r.uncertain.every((u) => r.groups.find((g) => g.cause === 'parser').reports.includes(u)));
  assert.equal(r.weeks.reduce((n, w) => n + w.received, 0), 412);
  assert.equal(r.weeks.reduce((n, w) => n + w.merged, 0), 412);
});

test('tenant locale, form and channel decide, not browser or subject', () => {
  const t = { handle: 'example', name: 'Example', locale: 'de-DE', form: 'booking-v3' };
  assert(dayFirst('de-DE'));
  assert(!dayFirst('en-US'));
  assert.equal(causeOf({ channel: 'form' }, t), 'hint');
  assert.equal(causeOf({ channel: 'app' }, t), 'parser');
  assert.equal(causeOf({ channel: 'form' }, { ...t, form: 'booking-v2' }), 'parser');
  assert.equal(causeOf({ channel: 'form' }, undefined), null);
  assert(!sameCause({ channel: 'email' }, undefined, { channel: 'email' }, undefined));
  assert.equal(uniqueById([{ id: 'A' }, { id: 'A' }]).length, 1);
});

test('desk reference is derived from the actual page signature', () => {
  const signature = 'OpenCode harness / GPT-6.1 Sol / lukasznall / S01E03';
  assert.match(deskRef(signature), /^DR-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
  assert.equal(deskRef(signature), deskRef('  ' + signature + '  '));
  assert.notEqual(deskRef(signature), deskRef(signature + '!'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { selectRelease } from '../../src/lib/policy-versions.ts';
test('paired snapshots switch at UTC+7 and archived notices resolve to history', () => {
  const releases = [1, 2, 3].map((n) => ({
    id: String(n),
    effective: '2027-04-0' + n + 'T00:00:00+07:00',
    body: { vi: 'v' + n, en: 'e' + n },
  }));
  const t = Date.parse('2027-04-01T17:00:00Z');
  assert.equal(selectRelease(releases, null, t - 1).selected.id, '1');
  assert.equal(selectRelease(releases, '2', t - 1).selected.id, '2');
  assert.equal(selectRelease(releases, null, t).current.id, '2');
  assert.equal(selectRelease(releases, '1', t + 1).archived.id, '1');
  assert.equal(selectRelease(releases, null, t + 1).upcoming[0].id, '3');
  releases[1].body.en = '';
  assert.equal(selectRelease(releases, null, t).current.id, '1');
});

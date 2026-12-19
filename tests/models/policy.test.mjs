import test from 'node:test';
import assert from 'node:assert/strict';
import { selectRelease } from '../../src/lib/policy-versions.ts';
test('paired snapshots switch at UTC+7 and archived notices resolve to history', () => {
  const releases = [1, 2, 3].map((n) => ({
    id: String(n),
    summary: { vi: 'Bản thử', en: 'Preview' },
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

test('a security snapshot never publishes a later price change early', () => {
  const old = {
    id: 'old',
    summary: { vi: 'Cũ', en: 'Old' },
    body: { vi: 'cũ', en: 'old' },
    effective: '2027-02-01T00:00:00+07:00',
  };
  const security = {
    label: { vi: 'Bảo mật', en: 'Security' },
    effective: '2027-03-01T00:00:00+07:00',
  };
  const price = {
    label: { vi: 'Giá', en: 'Price' },
    effective: '2027-04-01T00:00:00+07:00',
  };
  const first = {
    ...old,
    id: 'urgent',
    body: { vi: 'bảo mật', en: 'security' },
    effective: security.effective,
    sections: [security],
  };
  const second = {
    ...first,
    id: 'scheduled',
    body: { vi: 'bảo mật, giá', en: 'security, price' },
    effective: price.effective,
    sections: [security, price],
  };
  const t = Date.parse('2027-03-20T00:00:00+07:00');
  const data = [old, first, second];
  assert.equal(selectRelease(data, null, t).selected, first);
  assert.equal(selectRelease(data, 'scheduled', t).selected, second);
  assert.equal(
    selectRelease(data, null, Date.parse(price.effective)).selected,
    second,
  );
  assert.equal(
    selectRelease([old, { ...first, sections: [security, price] }], null, t)
      .selected,
    old,
  );
  assert.equal(
    selectRelease([old, { ...first, summary: { vi: 'mới', en: '' } }], null, t)
      .selected,
    old,
  );
});

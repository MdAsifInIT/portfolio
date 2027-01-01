import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { certifications, projects, roles, talks, events, teamPhotos, hero } from '../content/site.js';
import { countMonths, formatPeriod, isValidOn, todayInIndia } from '../lib/dates.js';

const role = (title) => roles.find((r) => r.title === title);
const ai102 = certifications.find((c) => c.name.includes('AI-102'));

test('each past role has one flower per calendar month, first and last included', () => {
  const counts = ['Scholar', 'Intern', 'Analyst', 'AI Engineer'].map((t) => countMonths(role(t), '2027-01-01'));
  assert.deepEqual(counts, [6, 5, 17, 20]);
});

test('the current role is counted up to the build month', () => {
  assert.equal(countMonths(role('FDE and AI Developer'), '2027-01-01'), 3);
  assert.equal(countMonths(role('FDE and AI Developer'), '2027-02-01'), 4);
});

test('role dates read like the spec', () => {
  assert.deepEqual(roles.map(formatPeriod), [
    'Nov 2022 to Apr 2023',
    'Jul to Nov 2023',
    'Nov 2023 to Mar 2025',
    'Mar 2025 to Oct 2026',
    'Nov 2026 to now',
  ]);
});

test('a certification shows through its expiry date and is gone the next day', () => {
  assert.equal(isValidOn(ai102, '2027-03-24'), true);
  assert.equal(isValidOn(ai102, '2027-03-25'), false);
});

test('a certification without an expiry date always shows', () => {
  assert.equal(isValidOn({ name: 'x', issued: '2024-05' }, '2099-01-01'), true);
});

test('the build date is the date in India', () => {
  assert.equal(todayInIndia(new Date('2027-03-24T18:29:00Z')), '2027-03-24');
  assert.equal(todayInIndia(new Date('2027-03-24T18:31:00Z')), '2027-03-25');
});

test('private projects have no URL field, public ones link to GitHub', () => {
  for (const project of projects) {
    if (project.private) assert.equal('url' in project, false, project.name);
    else assert.match(project.url, /^https:\/\/github\.com\/MdAsifInIT\//, project.name);
  }
});

test('every photo has a file and alt text', () => {
  const files = readdirSync(new URL('../photos', import.meta.url));
  const used = [hero, ...roles, ...talks, ...events, ...projects, ...teamPhotos].flatMap((x) => x.photos ?? x.photo ?? []);
  assert.equal(used.length, 15);
  for (const photo of used) {
    assert.ok(files.includes(`${photo.file}.jpg`), photo.file);
    assert.ok(photo.alt.length > 10, photo.file);
  }
});

/**
 * THE FREE PLAN: one new lesson a day, and nothing ever locks for good.
 *
 * Owner, 2026-12-24: "remove the hard paywall one free lesson a day and adapt the entire app to
 * that". Part 1 runs the rule. Part 2 makes sure the old three day trial cannot come back into the
 * words a student reads, which is the half that breaks quietly: a leftover "your trial has ended" is
 * a false statement about money.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { freeLessonDayAfter, freeLessonUsed, lessonOpen } from '../src/lib/free-plan.ts';

const MON = '2026-12-28';
const TUE = '2026-12-29';
const base = { isPro: false, freeLessonDay: '', completedLessons: [], classworkLessons: [] };
const A = 'investing-fundamentals:1';
const B = 'investing-fundamentals:2';

/** Finish a lesson the way the store does: a repeat changes nothing. */
const finish = (s, lesson, today) => (s.completedLessons.includes(lesson) ? s : {
  ...s,
  completedLessons: [...s.completedLessons, lesson],
  classworkLessons: s.classworkLessons,
  freeLessonDay: freeLessonDayAfter(s, lesson, today),
});

const cases = [
  ['a new student can open their first lesson', lessonOpen(base, MON, A), true],
  ['a second new lesson the same day is closed', lessonOpen(finish(base, A, MON), MON, B), false],
  ['the lesson just finished stays open, so the finish screen cannot turn into a wall', lessonOpen(finish(base, A, MON), MON, A), true],
  ['the next day opens the next one', lessonOpen(finish(base, A, MON), TUE, B), true],
  ['day 40 is no different from day 1', lessonOpen({ ...base, freeLessonDay: '2026-11-01', completedLessons: Array.from({ length: 40 }, (_, i) => `x:${i}`) }, MON, B), true],
  ['replaying a finished lesson never uses up the day', freeLessonUsed(finish({ ...base, completedLessons: [A] }, A, MON), MON), false],
  ['classwork opens after the free lesson is used', lessonOpen({ ...finish(base, A, MON), classworkLessons: [B] }, MON, B), true],
  ['classwork does not use up the free lesson', freeLessonUsed(finish({ ...base, classworkLessons: [B] }, B, MON), MON), false],
  ['classwork finished after the free lesson does not give it back', freeLessonUsed(finish({ ...finish(base, A, MON), classworkLessons: [B] }, B, MON), MON), true],
  ['Pro is never closed', lessonOpen({ ...finish(base, A, MON), isPro: true }, MON, B), true],
  ['"some new lesson" is closed once the day is used', lessonOpen(finish(base, A, MON), MON), false],
];
for (const [name, got, want] of cases) assert.equal(got, want, name);

// ── 2. the trial is gone from the code that decides and from the words ─────────────────────────
const root = new URL('../src/', import.meta.url).pathname;
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = join(dir, e.name);
  if (e.isDirectory()) return /curriculum|pathway/.test(p) ? [] : files(p);
  return /\.tsx?$/.test(p) ? [p] : [];
});
const code = (p) => readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '');
const GONE = [
  [/\bTRIAL_DAYS\b/, 'the device-local trial length'],
  [/=== 'expired'|'trial-expired'/, 'an expired tier'],
  [/free (3|three) days|[Tt]rial (has )?ended|TRIAL ENDED|One free day left/, 'a trial that ran out'],
  [/part of Euphoria Pro\. Prices/, 'paper trading sold as Pro'],
];
const bad = [];
for (const p of files(root)) {
  const src = code(p);
  for (const [re, what] of GONE) if (re.test(src)) bad.push(`${p.slice(root.length)}: ${what}`);
}
assert.deepEqual(bad, [], `the old trial is back:\n  ${bad.join('\n  ')}`);

// Guides, trading and prices are open to everyone, so no screen may ask the gate about them.
const ent = readFileSync(join(root, 'lib/entitlement.ts'), 'utf8');
assert.match(ent, /export type Feature = 'lesson' \| 'atlas' \| 'options';/, 'the gated features changed: the free plan opens guides, trading and prices to everyone');
assert.match(readFileSync(join(root, 'lib/store.ts'), 'utf8'), /freeLessonDay: freeLessonDayAfter\(s, id, today\)/, 'finishing a lesson must go through the shared rule');

// The lesson screen decides with the same rule, and with THIS lesson's key.
const lesson = readFileSync(join(root, 'app/lesson.tsx'), 'utf8');
assert.match(lesson, /useEntitlement\('lesson', lessonKey\(courseId, lessonNum\)\)/, 'the lesson lock must ask about this lesson, or a finished one closes on its own finish screen');

console.log(`PASS - ${String(cases.length)} free plan cases hold, and no screen still talks about a trial that ends.`);

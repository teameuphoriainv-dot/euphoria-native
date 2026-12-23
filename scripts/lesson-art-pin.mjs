/**
 * Every lesson has its own picture, chosen by hand, and no two pictures are the same drawing.
 *
 * lesson-marks.ts names one mark a lesson and lesson-art.tsx draws them. A name that is missing, or a
 * course that grew a lesson, renders the fallback coin: a lesson silently wears the wrong mark and it
 * looks deliberate. Nothing throws and nothing logs.
 *
 * Marks were guessed from title words until 2026-12-23, when 300 new titles would have sent 280 lessons
 * to the wrong picture and this pin, which only checked the drawings, still said OK. So it now checks
 * the lessons, and that nothing goes back to reading titles.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/lesson-art-pin.mjs [--selftest]
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { COURSES } from '../src/lib/curriculum/courseIndex.ts';
import { COURSE_MARKS, LESSON_MARKS } from '../src/lib/lesson-marks.ts';

const source = readFileSync('src/components/lesson-art.tsx', 'utf8');

/** The drawings, as name and sprite. */
function drawings(src) {
  const block = /const ART = \{([\s\S]*?)\n\} satisfies/.exec(src);
  assert.ok(block, 'could not find the ART map: the pin cannot see what it guards');
  return [...block[1].matchAll(/^\s{2}(\w+)(?::\s*(\w+))?,/gm)].map((m) => ({ name: m[1], sprite: m[2] ?? m[1] }));
}

export function problems(src, lessons, courses, list) {
  const bad = [];
  const art = drawings(src);
  assert.ok(art.length >= 30, `read only ${String(art.length)} drawings: the pattern has drifted`);
  const names = new Set(art.map((a) => a.name));
  const twice = (all) => [...new Set(all.filter((v, i) => all.indexOf(v) !== i))];
  for (const s of twice(art.map((a) => a.sprite))) bad.push(`two marks share the ${s} drawing`);
  for (const { id, totalLessons } of list) {
    const marks = lessons[id] ?? [];
    if (marks.length !== totalLessons) bad.push(`${id}: ${String(marks.length)} marks for ${String(totalLessons)} lessons`);
    for (const m of marks) if (!names.has(m)) bad.push(`${id}: no drawing called "${m}"`);
    for (const m of twice([...marks])) bad.push(`${id}: "${m}" is on two lessons`);
    if (!names.has(courses[id])) bad.push(`${id}: the course has no mark of its own`);
  }
  if (/\btitle\b\s*[,:?}]/.test(src.slice(src.indexOf('export type MarkName')))) bad.push('LessonArt takes a title again: titles change, and the picture must not');
  return bad;
}

const real = [source, LESSON_MARKS, COURSE_MARKS, COURSES];
if (process.argv.includes('--selftest')) {
  const one = 'investing-fundamentals';
  const cases = [
    ['a course one mark short', [source, { ...LESSON_MARKS, [one]: LESSON_MARKS[one].slice(1) }, COURSE_MARKS, COURSES], /24 marks for 25/],
    ['a new course nobody drew', [source, LESSON_MARKS, COURSE_MARKS, [...COURSES, { id: 'new', totalLessons: 25 }]], /new: 0 marks/],
    ['a misspelled mark', [source, { ...LESSON_MARKS, [one]: ['baloon', ...LESSON_MARKS[one].slice(1)] }, COURSE_MARKS, COURSES], /no drawing called "baloon"/],
    ['a repeat inside a course', [source, { ...LESSON_MARKS, [one]: [LESSON_MARKS[one][1], ...LESSON_MARKS[one].slice(1)] }, COURSE_MARKS, COURSES], /is on two lessons/],
    ['a course with no mark', [source, LESSON_MARKS, {}, COURSES], /no mark of its own/],
    ['two marks with one drawing', [source.replace('snowball: chartUp', 'snowball: coin'), LESSON_MARKS, COURSE_MARKS, COURSES], /share the coin/],
    ['a component that reads titles', [source.replace('num?: number;', 'num?: number; title: string;'), LESSON_MARKS, COURSE_MARKS, COURSES], /takes a title again/],
  ];
  const quiet = cases.filter(([, input, want]) => !problems(...input).some((p) => want.test(p)));
  for (const [name] of quiet) console.error(`  QUIET on ${name}`);
  if (quiet.length) process.exit(1);
  console.log(`lesson-art-pin --selftest: OK, all ${String(cases.length)} detectors fire`);
} else {
  const bad = problems(...real);
  if (bad.length) { console.error(`lesson-art-pin: ${String(bad.length)} problem(s)\n  ${bad.join('\n  ')}`); process.exit(1); }
  console.log(`lesson-art-pin: OK, ${String(Object.values(LESSON_MARKS).flat().length)} lessons each with a mark, none repeated inside a course, ${String(drawings(source).length)} distinct drawings`);
}

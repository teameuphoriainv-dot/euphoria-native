#!/usr/bin/env node
/**
 * The "Why This Matters" screen is retired, picture and all.
 *
 * The owner, on 2026-09-30, about that screen in a first lesson: "so confusing for someone's first
 * lesson, this step doesn't even add any value, drop it", and "use the visuals for other stuff". So its
 * picture moved onto the next teaching slide. On 2026-12-23 the website rewrote every lesson and drew
 * each slide its own picture, which left the old one saying the hook's point twice, so it went too.
 *
 * The 300 cards still sit in the synced course files. This holds that none of them, and none of their
 * pictures, reaches a learner. The raw count comes from the course files themselves, not the loader, so
 * the pin can see what the loader removed.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/stakes-card-parity-regression.mjs [--selftest]
 */
import assert from 'node:assert/strict';

import { COURSES, loadCourseLessons } from '../src/lib/curriculum/courseIndex.ts';
import { loadCourseLessons as loadPhoneLessons } from '../src/lib/curriculum/index.ts';

const fileOf = (id) => id.replace(/-(\w)/g, (_, c) => c.toUpperCase());

/** Stakes cards, or their pictures, in the lessons of one course. */
function leaks(where, lessons, pictures) {
  const bad = [];
  for (const lesson of lessons) {
    for (const [i, step] of lesson.steps.entries()) {
      const at = `${where} lesson ${String(lesson.num)} screen ${String(i + 1)}`;
      if (step.type === 'stakesCard') bad.push(`${at}: a stakes card is back`);
      if ('stakesVisual' in step || 'stakesSvg' in step) bad.push(`${at}: a stakes picture is folded onto a slide again`);
      const shown = [step.visual, step.diagramVisual, ...(step.type === 'mobileDeck' ? step.cards : []).map((c) => c.visual)];
      if (shown.some((v) => v && pictures.has(v))) bad.push(`${at}: shows a stakes card's picture`);
    }
  }
  return bad;
}

let authored = 0;
const problems = [];
const kept = [];
for (const course of COURSES) {
  const raw = (await import(`../src/lib/curriculum/courses/${fileOf(course.id)}.ts`)).default;
  const cards = raw.flatMap((l) => l.steps.filter((s) => s.type === 'stakesCard'));
  authored += cards.length;
  const pictures = new Set(cards.flatMap((s) => [s.withVisual, s.withoutVisual]).filter(Boolean));
  const phone = await loadPhoneLessons(course.id);
  problems.push(...leaks(course.id, await loadCourseLessons(course.id), pictures), ...leaks(`${course.id} (phone)`, phone, pictures));
  kept.push({ card: cards.find((s) => s.withVisual), pictures, lesson: phone.find((l) => l.num === 25) });
}

if (process.argv.includes('--selftest')) {
  const { card, pictures, lesson } = kept[1];
  const withStep = (step) => leaks('test', [{ num: 1, steps: [...lesson.steps, step] }], pictures);
  const cases = [
    ['a stakes card', withStep(card), /is back/],
    ['a folded picture', withStep({ type: 'teachingSlide', stakesVisual: card.withVisual }), /folded onto a slide/],
    ['its picture on a phone card', withStep({ type: 'mobileDeck', cards: [{ kind: 'chart', visual: card.withVisual }] }), /shows a stakes/],
  ];
  assert.deepEqual(leaks('test', [lesson], pictures), []);
  for (const [name, found, want] of cases) assert.ok(found.some((p) => want.test(p)), `QUIET on ${name}`);
  console.log(`stakes-card-parity-regression --selftest: OK, all ${String(cases.length)} detectors fire`);
} else {
  assert.equal(authored, 300, `expected 300 authored stakes cards, found ${String(authored)}; the corpus changed`);
  assert.deepEqual(problems, [], `a retired screen reached a learner:\n  ${problems.join('\n  ')}`);
  console.log(`stakes-card-parity-regression: OK. ${String(authored)} authored stakes cards, none of them and none of their pictures in a lesson`);
}

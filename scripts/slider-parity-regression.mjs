#!/usr/bin/env node

import assert from 'node:assert/strict';

import { COURSES, loadCourseLessons } from '../src/lib/curriculum/courseIndex.ts';
import { normalizeStep } from '../src/lib/lesson-steps.ts';
import { initialNumberLineValue, numberLinePassed, numberLineValueAtX } from '../src/lib/number-line-model.ts';

let sliders = 0;
let explained = 0;

for (const course of COURSES) {
  for (const lesson of await loadCourseLessons(course.id)) {
    for (const [index, step] of lesson.steps.entries()) {
      if (step.type !== 'slider') continue;
      sliders += 1;
      if (step.explanation) explained += 1;

      const normalized = normalizeStep(step);
      assert.equal(normalized.kind, 'line', `${course.id} L${String(lesson.num)} S${String(index + 1)} did not normalize as a slider`);
      assert.equal(
        normalized.spec.tolerance,
        (step.max - step.min) * 0.15,
        `${course.id} L${String(lesson.num)} S${String(index + 1)} does not use the production 15% answer band`,
      );
      /*
       * Until 2026-12-23 every slider started in the middle and moved by one. The middle was already a
       * right answer on 81 of the 148 a learner meets, so Submit without a thought scored; and a 0-to-1
       * slider had two places to stand. Start and step now come from the website (pathway/sliderGuess.ts).
       */
      const at = `${course.id} L${String(lesson.num)} S${String(index + 1)}`;
      assert.equal(numberLinePassed(initialNumberLineValue(normalized.spec), normalized.spec), false, `${at} starts on an answer that already counts as right`);
      const places = new Set(Array.from({ length: 201 }, (_, i) => numberLineValueAtX(i, 200, normalized.spec)));
      assert.ok(places.size >= Math.min(8, step.max - step.min + 1), `${at} has only ${String(places.size)} places to stand`);
      assert.ok([...places].some((v) => Math.abs(v - step.correct) <= (step.max - step.min) / 200 + 1e-9), `${at} cannot reach its own answer`);
      assert.equal(normalized.spec.unit, step.unit, `${course.id} L${String(lesson.num)} S${String(index + 1)} lost its unit`);
      assert.equal(normalized.spec.explanation, step.explanation, `${course.id} L${String(lesson.num)} S${String(index + 1)} lost authored feedback`);
    }
  }
}

// 199 -> 183 on 2026-12-23, with the website's rewrite of all 300 lessons.
assert.equal(sliders, 183, 'slider corpus coverage changed');
// 2 -> 127 the same day: a slider now says why its answer is right, not only what it is.
assert.equal(explained, 127, 'authored slider explanation coverage changed');
// The first slider the app ever had (Investing Fundamentals 1), written out here since 2026-12-23: the
// website's rewrite took it out of the lesson, and the model below is still measured on it.
const investingLessonOneSlider = normalizeStep({
  type: 'slider', question: 'At 8% a year, about how many years until your money doubles?', min: 2, max: 20, correct: 9, unit: 'years',
}).spec;
assert.deepEqual(
  {
    min: investingLessonOneSlider.min,
    max: investingLessonOneSlider.max,
    target: investingLessonOneSlider.target,
    tolerance: investingLessonOneSlider.tolerance,
    step: investingLessonOneSlider.step,
    unit: investingLessonOneSlider.unit,
  },
  { min: 2, max: 20, target: 9, tolerance: 2.6999999999999997, step: 1, unit: 'years' },
  'the first slider no longer normalizes the way it always has',
);

let model;
try {
  model = await import('../src/lib/number-line-model.ts');
} catch {
  model = {};
}

assert.equal(typeof model.initialNumberLineValue, 'function', 'the shared slider model is missing its initial-value behavior');
assert.equal(model.initialNumberLineValue(investingLessonOneSlider), 2, 'a slider must wait at an end that is not already right');
assert.equal(model.initialNumberLineValue({ ...investingLessonOneSlider, target: 4, start: undefined }), 11, 'a slider with no start named waits in the middle');
assert.equal(model.numberLineValueAtX(70, 180, investingLessonOneSlider), 9, 'continuous drag does not map track position to a stepped value');
assert.equal(model.numberLineValueAtX(-20, 180, investingLessonOneSlider), 2, 'continuous drag does not clamp below the track');
assert.equal(model.numberLineValueAtX(220, 180, investingLessonOneSlider), 20, 'continuous drag does not clamp above the track');

const lockedValue = model.changeNumberLineValue(8, 15, true, investingLessonOneSlider);
assert.equal(lockedValue, 8, 'a submitted slider can still change');
assert.equal(model.changeNumberLineValue(8, 15, false, investingLessonOneSlider), 15, 'an unsubmitted slider cannot change continuously');
assert.equal(model.numberLinePassed(11, investingLessonOneSlider), true, 'the production 15% band rejected a close IF1 answer');
assert.equal(model.numberLinePassed(12, investingLessonOneSlider), false, 'the production 15% band accepted a distant IF1 answer');
// DIVERGES FROM WEB ON PURPOSE (owner, 2026-09-28): the reveal no longer snaps the thumb and the
// readout to the authored answer. Snapping erased the learner's guess and made a wrong $25 read as
// a right $37 marked wrong. The submission stays on screen; the answer gets its own marker.
assert.equal(model.numberLineDisplayValue, undefined, 'the reveal-snap helper came back');
{
  const { readFileSync } = await import('node:fs');
  const lineSource = readFileSync(new URL('../src/components/number-line.tsx', import.meta.url), 'utf8');
  assert.ok(/const percentStyle = toPercent\(value\)/.test(lineSource), 'the slider thumb no longer shows the submitted value after reveal');
  assert.ok(/\{fmt\(value\)\}/.test(lineSource), 'the slider readout no longer shows the submitted value');
  assert.ok(lineSource.includes('left: toPercent(spec.target)'), 'the revealed answer lost its own marker on the track');
}
assert.equal(model.NUMBER_LINE_REVEAL_MS, 300, 'the production reveal delay drifted');
assert.equal(typeof model.shouldNumberLineClaimGesture, 'function', 'the shared slider model is missing scroll-safe drag ownership');
assert.equal(typeof model.numberLinePhase, 'function', 'the shared slider model is missing its Submit/reveal/Continue phases');
assert.equal(model.shouldNumberLineClaimGesture(8, 1, false), true, 'a horizontal slider drag is not claimed');
assert.equal(model.shouldNumberLineClaimGesture(4, 1, false), false, 'minor finger movement incorrectly begins a slider drag');
assert.equal(model.shouldNumberLineClaimGesture(8, 12, false), false, 'the slider steals vertical lesson scrolling');
assert.equal(model.shouldNumberLineClaimGesture(8, 1, true), false, 'a submitted slider still claims drag gestures');
assert.equal(model.numberLinePhase(false, false), 'editing', 'Submit is not available during editing');
assert.equal(model.numberLinePhase(true, false), 'waiting', 'the 300ms locked reveal beat was skipped');
assert.equal(model.numberLinePhase(true, true), 'revealed', 'manual Continue is not available after reveal');

console.log(`slider parity regression: PASS — ${String(sliders)} sliders, ${String(explained)} authored explanations`);

#!/usr/bin/env node

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { COURSES, loadCourseLessons } from '../src/lib/curriculum/courseIndex.ts';
import { fillBlankFitsTwo, fillBlankSlot, HALF_MAX_WORD } from '../src/lib/answer-layout.ts';
import { normalizeStep } from '../src/lib/lesson-steps.ts';

let steps = 0;
let wide = 0;
for (const course of COURSES) {
  for (const lesson of await loadCourseLessons(course.id)) {
    for (const raw of lesson.steps ?? []) {
      if (raw.type !== 'fillBlank') continue;
      steps += 1;
      const normalized = normalizeStep(raw);
      assert.equal(normalized.kind, 'choice');
      assert.equal(normalized.sourceType, 'fillBlank');
      assert.equal(normalized.submitMode, 'confirm');
      assert.match(normalized.prompt, /___/, `${course.id} lesson ${String(lesson.num)} lost its inline blank`);
      // Two columns only when every word fits in half a phone: "overconfiden ce" (risk-management:22, 2026-12-24).
      const long = normalized.options.flatMap((o) => o.split(/[\s-]+/)).find((w) => w.length > HALF_MAX_WORD);
      if (long) wide += 1;
      assert.equal(fillBlankFitsTwo(normalized.options), !long, `${course.id} lesson ${String(lesson.num)}: "${String(long)}" would break in two`);
    }
  }
}

/*
 * 281 -> 63 on 2026-12-23: the website rewrote all 300 lessons (2,459 authored screens, from 3,750), and
 * the cut fell hardest on the sentence with a hole in it, which mostly asked for a word just taught.
 */
assert.equal(steps, 63, `expected 63 fill-blank steps, found ${String(steps)}`);

assert.ok(wide > 0, 'no fill-blank answer is long any more, so this rule is no longer tested by a real lesson');
assert.equal(fillBlankFitsTwo(['aid', 'advice'], 2), false, 'big text gets full-width answers');

assert.equal(fillBlankSlot('component VaR'), '\u00A0component\u00A0VaR\u00A0', 'the picked answer must stay in one piece in the sentence');
assert.equal(fillBlankSlot('debt-to-GDP').split('\u2060-\u2060').length, 3, 'nor may it break at a hyphen');
assert.ok(/^\u00A0{12,}$/.test(fillBlankSlot(null)), 'the hole must be wide enough to see');

const runner = readFileSync('src/app/lesson.tsx', 'utf8');
assert.match(runner, /const tiled = isFillBlank \? fillBlankFitsTwo\(norm\.options, fontScale\)/, 'the answer screen must ask whether the words fit');
assert.match(runner, /isFillBlank \? \(tiled \? styles\.fillBlankOptionWrap : styles\.fillBlankOptionWide\)/, 'a word too long for half a phone gets the full width');
assert.match(runner, /<View style=\{tiled \? styles\.tileMark : isFillBlank \? undefined : /, 'the mark sits in the corner of a tile: beside the text it broke "component VaR" in two');
assert.match(runner, /const isFillBlank = isChoice && norm\.sourceType === 'fillBlank'/);
assert.match(runner, /norm\.prompt\.split\('___'\)/, 'fill blank must render the sentence around an inline answer slot');
assert.match(runner, /styles\.fillBlankOptions/, 'fill blank must use the web two-column option grid');
assert.match(runner, /styles\.fillBlankOptionWrap/, 'each fill-blank option must occupy one grid column');
// Both 2x2 layouts, measured on the narrowest phone: a 375pt iPhone leaves the answers a 295pt row. A fixed
// 48% each plus the 12pt gap needed 300, so until 2026-12-23 they fell into one half-width column there.
const gap = Number(/\n  options: \{ gap: (\d+)/.exec(runner)?.[1]);
for (const name of ['fillBlankOptionWrap', 'gridOptionWrap']) {
  const [, basis, max] = new RegExp(`${name}: \\{ flexBasis: '(\\d+)%', flexGrow: 1, maxWidth: '(\\d+)%' \\}`).exec(runner) ?? [];
  assert.ok(basis && gap, `${name} no longer shares a row two by two`);
  assert.ok((2 * Number(basis) * 295) / 100 + gap <= 295, `${name}: two answers and the gap do not fit a 295pt row`);
  assert.ok((3 * Number(basis)) > 100 && Number(max) < 50, `${name}: a row must hold two answers, never three or one stretched across`);
}
assert.match(runner, /fillBlankSlot: \{[^}]*backgroundColor: 'rgba\(166,80,231,0\.08\)'/, 'an unanswered inline blank must remain visibly outlined and tinted');
/*
 * THE ASSERTION WAS INVERTED FROM ITS OWN MESSAGE.
 *
 * It read `assert.match(runner, /isFillBlank \? null : \(...Quick check/)`, which REQUIRES the
 * runner to contain a "Quick check" label, while the message beside it says the fill blank must
 * NOT gain one. It also directly contradicted
 * scripts/choice-experience-parity-regression.mjs:56, which asserts the runner contains no
 * "Quick check" anywhere. The two could never both pass, and this one had been red for so long
 * that nobody noticed, because neither script is in `npm run check`. Both are now.
 *
 * Fixed to say what the message always said.
 */
assert.doesNotMatch(runner, /Quick check/, 'fill blank must not gain the generic Quick check label');
assert.match(runner, /\{fillBlankSlot\(pick === null \? null : norm\.options\[pick\]\)\}/, 'the selected word must appear inside the sentence blank');
// "Check", not the web's "Submit": every choice step now commits with Check and grades on the
// slide-up check bar (owner decision 4, 2026-09-22). The inline placement and geometry still match.
assert.match(runner, /isFillBlank && pick !== null && !checked[\s\S]*?label="Check"/, 'selection must reveal the inline Check action');
assert.match(runner, /fillBlankSubmitButton: \{ width: 134, minHeight: 48 \}/, 'inline Submit must preserve the web large-button geometry');
assert.match(runner, /\|\| isFillBlank \|\| ownsItsCta/, 'fill blank must not gain the pinned generic lesson footer');

console.log(`fill blank parity: PASS — ${String(steps)} inline-blank screens`);

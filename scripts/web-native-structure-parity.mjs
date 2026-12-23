#!/usr/bin/env node
/**
 * Prove native's lesson structure is a DELIBERATE derivation of the web app's, not an accident.
 *
 * WHAT CHANGED AND WHY THIS SCRIPT DID. This used to assert that native renders the same screens in
 * the same order as web. That is no longer true and is no longer the goal: on iOS every
 * `teachingSlide` and every `interactiveGraph` is replaced by a `mobileDeck` of three or four cards,
 * because the median graph step runs 2,557 authored characters against a phone viewport that holds
 * about 1,000. Deleting this script would have removed the only guard on the thing that still must
 * hold, so it was rewritten to pin the SUBSTITUTION instead of pinning sameness.
 *
 * The invariant now is:
 *   1. same lesson count, same screen count, same order                  (saved progress depends on it)
 *   2. at a position web holds teachingSlide or interactiveGraph, native holds EXACTLY a mobileDeck
 *   3. at every OTHER position, native holds the identical authored step type
 *   4. the number of substitutions is the known corpus census
 * Rule 3 is what stops the mobile layer quietly spreading into step types nobody agreed to change.
 *
 * A BUG THIS REWRITE FIXES. The old version compared `web[i]?.kind` with `native[i]?.kind`. Lesson
 * steps carry `.type`; there is no `.kind` on them. Both sides read `undefined` for all 4,050
 * screens, so `kindMatches === screens` was true by construction and the headline assertion had
 * never tested anything. It is `.type` now, and the counts below prove it can see a difference.
 */
import assert from 'node:assert/strict';

/** The authored corpus, exactly as the web player receives it. */
import { COURSES, loadCourseLessons as loadWeb } from '../src/lib/curriculum/courseIndex.ts';
/** What the iOS app receives, decks and all. */
// The phone caps practice at five screens (curriculum/index.ts, withCappedPractice, 2026-10-01),
// so the web shape is compared WITH the same cap; everything else here is unchanged.
import { loadCourseLessons as loadNative, withCappedPractice, withMobileDecks } from '../src/lib/curriculum/index.ts';
import { expandSteps } from '../src/lib/lesson-steps.ts';
/*
 * NATIVE LESSONS (src/lib/native-lessons, owner 2026-10-12) replace a whole synced lesson in the app
 * with a hand-written one, so for those keys native deliberately does NOT follow web's structure.
 * They are compared here through the same derivation with no rewrite applied (withMobileDecks with an
 * empty native map), which keeps every census below meaning "all 300 synced lessons" and still checks
 * the derived fallback the app shows if a rewrite ever goes stale. The rewrite itself is pinned by
 * scripts/native-lesson-pin.mjs; this script only asserts it is active.
 *
 * The website's hands-on lab lessons (src/lib/lab-lessons, 2026-12-23) replace a whole course lesson the
 * same way, and are compared the same way; scripts/lab-lesson-pin.mjs holds what they show.
 */
import { nativeLessonKeys, nativeLessonStatus } from '../src/lib/native-lessons/index.ts';
import { LAB_LOADERS } from '../src/lib/lab-lessons/index.ts';

const NATIVE_KEYS = new Set(nativeLessonKeys());
const LAB_KEYS = new Set(Object.keys(LAB_LOADERS));

const EXPECTED_LESSONS = 300;
/** 4050 authored, less the 300 `stakesCard` steps retired at the loader on 2026-09-30 (one per lesson),
 *  less the 842 practice screens the phone's five-screen cap removed (withCappedPractice, 2026-10-01):
 *  2,908. Then 2,459 on 2026-12-23, when the website rewrote all 300 lessons. That is every authored
 *  screen, so the cap now has nothing left to remove. */
const EXPECTED_SCREENS = 2459;
/** teachingSlide 432 + interactiveGraph 295, measured over the 12 synced courses. 726 -> 727 on 2026-12-23:
 *  Corporate Finance 3's "$24 for 400 Years" went from an explorable to an interactiveGraph. */
const EXPECTED_SUBSTITUTIONS = 727;
const SUBSTITUTED = new Set(['teachingSlide', 'interactiveGraph']);

// A GREEN RUN MEANS NOTHING UNLESS THE LANE CAN GO RED.
if (process.argv.includes('--selftest')) {
  const ok = (c, m) => { if (!c) { console.error(`selftest FAILED: ${m}`); process.exit(1); } };
  ok(SUBSTITUTED.has('teachingSlide'), 'teachingSlide must be a substituted type');
  ok(!SUBSTITUTED.has('quiz'), 'quiz must NOT be substituted');
  // The exact shape the old bug hid: comparing a field the objects do not have.
  ok(({ type: 'quiz' }).kind === undefined, 'steps carry .type, not .kind');
  ok(({ type: 'quiz' }).type === 'quiz', 'reading .type must distinguish step types');
  console.log('selftest passed');
  process.exit(0);
}

let lessons = 0, screens = 0, substitutions = 0, identical = 0;
const countDiffs = [], wrongSubstitution = [], unexpectedChange = [], inactiveNative = [];
let nativeRewrites = 0;

for (const course of COURSES) {
  const webLessons = await loadWeb(course.id);
  const nativeLessons = await loadNative(course.id);
  assert.equal(webLessons.length, nativeLessons.length, `${course.id} lesson count drifted`);
  const derivedOnly = withMobileDecks(webLessons, course.id);

  for (let li = 0; li < webLessons.length; li += 1) {
    lessons += 1;
    const key = `${course.id}:${String(webLessons[li].num)}`;
    const rewritten = NATIVE_KEYS.has(key);
    if (rewritten) {
      nativeRewrites += 1;
      const status = await nativeLessonStatus(key, webLessons);
      if (status.state !== 'active') inactiveNative.push(`${key} is ${status.state} (${status.reason})`);
    }
    const web = expandSteps(withCappedPractice(webLessons[li].steps ?? []));
    const native = expandSteps((rewritten || LAB_KEYS.has(key) ? derivedOnly[li] : nativeLessons[li]).steps ?? []);
    const title = webLessons[li].title;

    if (web.length !== native.length) {
      countDiffs.push({ course: course.id, title, web: web.length, native: native.length });
    }

    for (let i = 0; i < Math.max(web.length, native.length); i += 1) {
      screens += 1;
      const w = web[i]?.type ?? '(none)';
      const n = native[i]?.type ?? '(none)';

      if (SUBSTITUTED.has(w)) {
        if (n === 'mobileDeck') substitutions += 1;
        else wrongSubstitution.push({ title, index: i, web: w, native: n });
      } else if (w === n) {
        identical += 1;
      } else {
        unexpectedChange.push({ title, index: i, web: w, native: n });
      }
    }
  }
}

console.log('\nWeb/native lesson structure parity');
console.log(`  lessons compared      ${lessons}`);
console.log(`  screens compared      ${screens}`);
console.log(`  substituted to deck   ${substitutions}`);
console.log(`  identical to web      ${identical}`);
console.log(`  native rewrites       ${nativeRewrites} (compared as their derived fallback)`);

const problems = [];
if (lessons !== EXPECTED_LESSONS) problems.push(`expected ${EXPECTED_LESSONS} lessons, walked ${lessons}`);
if (screens !== EXPECTED_SCREENS) problems.push(`expected ${EXPECTED_SCREENS} screens, walked ${screens}`);
if (countDiffs.length) problems.push(`${countDiffs.length} lesson(s) render a different number of screens than web`);
if (substitutions !== EXPECTED_SUBSTITUTIONS) {
  problems.push(`expected ${EXPECTED_SUBSTITUTIONS} deck substitutions, found ${substitutions}`);
}
if (wrongSubstitution.length) problems.push(`${wrongSubstitution.length} heavy step(s) did NOT become a deck`);
if (unexpectedChange.length) problems.push(`${unexpectedChange.length} screen(s) changed type without being a heavy step`);
if (substitutions + identical !== screens) problems.push('every screen must be either substituted or identical');
if (nativeRewrites !== NATIVE_KEYS.size) problems.push(`${NATIVE_KEYS.size} native lesson key(s), but ${nativeRewrites} matched a synced lesson`);
inactiveNative.forEach((m) => problems.push(`native rewrite not in use: ${m}; see scripts/native-lesson-pin.mjs`));

if (problems.length) {
  console.log('\nFAIL');
  problems.forEach((p) => console.log(`  - ${p}`));
  countDiffs.slice(0, 10).forEach((d) => console.log(`    ${d.course} · ${d.title}: web=${d.web} native=${d.native}`));
  wrongSubstitution.slice(0, 10).forEach((d) => console.log(`    ${d.title} idx ${d.index}: web=${d.web} native=${d.native}`));
  unexpectedChange.slice(0, 10).forEach((d) => console.log(`    ${d.title} idx ${d.index}: web=${d.web} native=${d.native}`));
  process.exit(1);
}
console.log('\nPASS — native substitutes exactly the heavy steps and leaves every other screen alone.\n');

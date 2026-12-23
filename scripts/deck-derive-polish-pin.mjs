#!/usr/bin/env node
// ============================================================================
// DECK DERIVE POLISH PIN: course colour, the placement hook, and glued brackets.
//
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/deck-derive-polish-pin.mjs
//
// Runs over the WRAPPED loader (src/lib/curriculum/index.ts), which is what the app renders. The
// raw courseIndex.ts hands back authored steps that are never shown on iOS, so a number measured
// there describes a screen nobody sees.
//
// WHAT IT ASSERTS:
//   1. Every scene on every deck carries its course's sprite ramp, every course in COURSES has an
//      entry, and the courses use at least 6 distinct ramps. Was 0 of 1,806 scenes on 2026-09-22:
//      every lesson in all 12 courses drew its art in the same default orchid.
//   2. applyPlacement with an empty table returns the SAME deck object, unmutated, for every derived
//      deck; so does a placement whose builder returns null (its figures gone after a re-sync).
//   3. The positive control, so 2 cannot pass because applyPlacement ignores the table: a builder that
//      DOES return a part takes the chart's place on a deck that has one, adds no card, keeps the
//      takeaway last, and leaves a deck without a chart alone.
//   4. No card shows a bare "401" where its source step wrote "401(k)". compress.ts once stripped any
//      bracket as an aside, including one glued to its word (investing-fundamentals:10:2 "A 401 is a
//      workplace retirement account.").
//
// Gone on 2026-12-23 with the cards they were about: the checks that a graph deck's idea card never
// opened on "Adjust the slider". A graph step is now the graph itself (mobile-deck-audit.mjs).
// ============================================================================
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const imported = (path) => import(pathToFileURL(join(ROOT, path)).href);

const { isReplacedLesson } = await import('./native-skip.mjs');
const wrapped = await imported('src/lib/curriculum/index.ts');
const raw = await imported('src/lib/curriculum/courseIndex.ts');
const { COURSE_SCENE_ACCENT } = await imported('src/lib/mobile-lesson/derive.ts');
const { applyPlacement, PLACEMENTS } = await imported('src/lib/mobile-lesson/parts/placements.ts');
const { stepIdPosition } = await imported('src/lib/mobile-lesson/stepId.ts');
const { MOBILE_KIT_ACCENTS } = await imported('src/lib/pixel/sprites-mobile-kit.ts');
/*
 * Lessons a native or lab lesson replaces (native-skip.mjs) are hand-written, never derived or placed:
 * their decks carry sourceType 'native', are skipped here, and are pinned by native-lesson-pin.mjs and
 * lab-lesson-pin.mjs. The number of derived decks expected is counted from the other lessons.
 */
let expected = 0;
let nativeDecks = 0;

const failures = [];
let failCount = 0;
const fail = (msg) => { failCount += 1; if (failures.length < 40) failures.push(msg); };
let decks = 0;
let scenes = 0;
let accented = 0;
let identity = 0;
let nullKept = 0;
let placedReplaced = 0;
let placedSkipped = 0;
const rampsUsed = new Set();

// 1a. The table itself: every course known, every name a real kit ramp, enough variety.
for (const course of wrapped.COURSES) {
  const accent = COURSE_SCENE_ACCENT[course.id];
  if (!accent) fail(`${course.id} has no entry in COURSE_SCENE_ACCENT`);
  else if (!MOBILE_KIT_ACCENTS.includes(accent)) fail(`${course.id} maps to "${accent}", not a kit ramp`);
}
const distinctRamps = new Set(Object.values(COURSE_SCENE_ACCENT)).size;
if (distinctRamps < 6) fail(`only ${distinctRamps} distinct ramps across the courses, need at least 6`);

/** Every string inside a card, however deep, so check 5 cannot miss a field it did not name. */
const textsOf = (o, out = []) => {
  if (typeof o === 'string') out.push(o);
  else if (o && typeof o === 'object') for (const v of Object.values(o)) textsOf(v, out);
  return out;
};
let bare401Decks = 0;

const NULL_BUILDER = { kind: 'build', build: () => null };
const PROBE = { kind: 'build', build: () => ({ spec: { kind: 'build', title: 'probe', mode: 'flow', pieces: [] }, text: ['probe'] }) };

for (const course of wrapped.COURSES) {
  const shown = await wrapped.loadCourseLessons(course.id);
  const authored = await raw.loadCourseLessons(course.id);
  const expectAccent = COURSE_SCENE_ACCENT[course.id];

  shown.forEach((lesson, li) => {
    const lessonSteps = authored[li]?.steps ?? [];
    if (!isReplacedLesson(course.id, lesson.num)) {
      expected += lessonSteps.filter((s) => s?.type === 'teachingSlide' || s?.type === 'interactiveGraph').length;
    }
    lesson.steps.forEach((deck) => {
      if (deck?.type !== 'mobileDeck') return;
      if (deck.sourceType === 'native') { nativeDecks += 1; return; }
      decks += 1;
      const id = deck.sourceId;

      // 4. a glued bracket is part of its word
      const authoredStep = lessonSteps[Number(stepIdPosition(id).split(':')[2])];
      if (textsOf(authoredStep).some((t) => t.includes('401(k)'))) {
        bare401Decks += 1;
        for (const t of textsOf(deck.cards)) {
          if (/\b401\b(?!\()/.test(t)) fail(`${id} shows a bare 401 for the authored 401(k): "${t.slice(0, 90)}"`);
        }
      }

      for (const card of deck.cards) {
        // 1b. every scene tinted with its course's ramp
        for (const scene of [card.scene]) {
          if (!scene) continue;
          scenes += 1;
          if (scene.accent) { accented += 1; rampsUsed.add(scene.accent); }
          if (scene.accent !== expectAccent) fail(`${id} ${card.kind} scene accent is ${scene.accent}, expected ${expectAccent}`);
        }
      }

      // 2. empty table: identity, no mutation. An explicit {}, not the shipped table.
      const before = structuredClone(deck);
      const out = applyPlacement(deck, id, lessonSteps, {});
      if (out !== deck) fail(`${id} applyPlacement with an empty table returned a different object`);
      else identity += 1;
      assert.deepStrictEqual(deck, before, `${id} applyPlacement mutated the deck`);

      // 2. a builder returning null keeps the derived deck
      const position = stepIdPosition(id);
      const kept = applyPlacement(deck, id, lessonSteps, { [position]: NULL_BUILDER });
      if (kept !== deck) fail(`${id} a null builder did not return the original deck`);
      else nullKept += 1;
      assert.deepStrictEqual(deck, before, `${id} a null builder mutated the deck`);

      // 3, positive control: a real part lands, and the deck's shape rules still hold.
      const placed = applyPlacement(deck, id, lessonSteps, { [position]: PROBE });
      assert.deepStrictEqual(deck, before, `${id} placing a part mutated the original deck`);
      if (deck.cards.some((c) => c.kind === 'chart')) {
        placedReplaced += 1;
        if (!placed.cards.some((c) => c.spec?.title === 'probe')) fail(`${id} a placement over its chart was ignored`);
        if (placed.cards.length !== deck.cards.length) fail(`${id} replacing the chart changed the card count`);
      } else {
        placedSkipped += 1;
        if (placed !== deck) fail(`${id} a deck without a chart was changed`);
      }
      const t = placed.cards.findIndex((c) => c.kind === 'takeaway');
      if (t >= 0 && t !== placed.cards.length - 1) fail(`${id} a placement put the takeaway before the evidence`);
    });
  });
}

// Every shipped placement must name a kind this hook supports.
for (const [key, p] of Object.entries(PLACEMENTS)) {
  if (p.kind !== 'build') fail(`placement ${key} has unsupported kind ${p.kind}`);
  if (!/^[a-z-]+:\d+:\d+$/.test(key)) fail(`placement key ${key} is not course:lesson:stepIndex`);
}
if (decks !== expected) fail(`expected ${expected} derived decks through the wrapped loader, saw ${decks}`);
if (nativeDecks === 0) fail('no hand-written deck reached the wrapped loader; see native-lesson-pin.mjs and lab-lesson-pin.mjs');
if (placedReplaced === 0) fail('no deck has a chart; the placement hook was never tried');
if (scenes === 0) fail('saw no scenes at all; the pin is not reading decks');
if (bare401Decks === 0) fail('saw no deck sourced from a 401(k) passage; check 5 is not reading anything');

const summary = `${decks} decks (${nativeDecks} hand-written skipped); `
  + `scenes accented ${accented}/${scenes} (${rampsUsed.size} ramps in use, ${distinctRamps} in the table); `
  + `empty-table identity ${identity}/${decks}; null-builder kept ${nullKept}/${decks}; `
  + `probe placed on ${placedReplaced}, left ${placedSkipped} without a chart alone; `
  + `401(k) decks checked ${bare401Decks}`;

if (failures.length) {
  console.error(`[deck-derive-polish-pin] FAIL: ${failCount} problem(s)${failCount > failures.length ? `, first ${failures.length} shown` : ''}`);
  for (const f of failures) console.error(`  - ${f}`);
  console.error(`  ${summary}`);
  process.exit(1);
}
console.log(`[deck-derive-polish-pin] ok: ${summary}`);

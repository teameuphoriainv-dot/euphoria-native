#!/usr/bin/env node
// ============================================================================
// MOBILE CARD BUDGET PIN — the word-count cut, asserted rather than claimed.
//
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/mobile-card-budget-pin.mjs
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/mobile-card-budget-pin.mjs --selftest
//
// WHY. The whole point of the mobile lesson layer is that a phone screen ends. That is easy to
// lose: one generous fallback added to compress.ts, or one authored paragraph that leads with a
// long sentence, and cards quietly become paragraphs again with nothing to notice.
//
// THE LIMITS WERE RESET ON 2026-12-23, almost all of them tighter. Until then the synced slides ran to
// a median of 1,636 characters, and this pin measured how much of each the app threw away: a 72% floor
// on the cut, up to 30% of cards allowed over budget, up to 68% of prompts. All 300 lessons have since
// been rewritten short at the source. Nothing is over budget any more, and the size of the cut says
// nothing (a well written slide should lose none of its words), so what is held now is the text a
// learner is actually given.
//
// Lessons a native or lab lesson replaces are skipped: their synced text never reaches the phone.
// ============================================================================
import { isReplacedLesson } from './native-skip.mjs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const imported = (path) => import(pathToFileURL(join(ROOT, path)).href);

const { COURSES, loadCourseLessons } = await imported('src/lib/curriculum/courseIndex.ts');
const { deriveDeck, isHeavyStep } = await imported('src/lib/mobile-lesson/derive.ts');
const { stepId } = await imported('src/lib/mobile-lesson/stepId.ts');
const { applyPlacement } = await imported('src/lib/mobile-lesson/parts/placements.ts');
const { loadGraphs } = await imported('src/lib/lesson-graphs.ts');
const { textOf: graphText } = await imported('src/lib/mobile-lesson/parts/graph.ts');
const { CARD_BUDGET } = await imported('src/lib/mobile-lesson/types.ts');
const { shortenOptions, shortenPrompt, QUESTION_BUDGET } = await imported('src/lib/mobile-lesson/question.ts');

/*
 * THE LIMITS. Each is set a little looser than the measured value so that ordinary authoring churn
 * in the web repo does not fail the build, and tight enough that a real regression does.
 * Measured 2026-12-23 over the 251 lessons that are derived.
 */
const LIMITS = {
  /** Measured 113 a card at one moment, title included. Above this cards are becoming paragraphs again. */
  medianCardChars: 115,
  /** Measured 0 of 1,264 (was 24%). One percent, so a single long sentence is a warning, not a wall. */
  maxOverBudgetRatio: 0.01,
  /** Measured 0 of 775 (was 66%): no question is longer than a phone can show above its answers. */
  maxPromptsOverBudgetRatio: 0.01,
  /** Measured 0. A learner who is not given the figures can only guess. */
  maxPromptsLosingNumbers: 0,
  /** Measured 3: say it, show it, sum it up. A graph step is one card, the graph. */
  maxCardsPerDeck: 3,
  minCardsPerDeck: 1,
  /** Measured 2. A teaching slide that is one card has lost its picture. */
  minCardsPerSlide: 2,
  /** Measured 0. A card with no text is a blank screen mid-lesson. */
  maxEmptyCards: 0,
  /** Every character of one teaching slide, over all its cards. Measured 372. */
  medianSlideChars: 420,
  /** Measured 22% (was 66%): how often the longest answer is the right one. Four answers, so 25% is chance. */
  maxLongestIsRight: 0.25,
};

function bodyOf(card) {
  if (card.kind === 'idea' || card.kind === 'takeaway') return card.body ?? '';
  if (card.kind === 'term') return card.plain ?? '';
  return '';
}
function budgetOf(card) {
  if (card.kind === 'idea') return CARD_BUDGET.body;
  if (card.kind === 'takeaway') return CARD_BUDGET.takeaway;
  if (card.kind === 'term') return CARD_BUDGET.plain;
  return 0;
}
function visibleChars(card) {
  if (card.kind === 'idea') return `${card.title}${card.body}`.length;
  if (card.kind === 'term') return `${card.term}${card.plain}`.length;
  if (card.kind === 'takeaway') return (card.body ?? '').length;
  if (card.kind === 'chart') return (card.title ?? '').length;
  if (card.kind === 'interactive') {
    const s = card.spec;
    /*
     * The LONGEST single moment, not the sum: a graph shows one of Atlas's lines at a time and a clip
     * one caption at a time, so the sum is a card no learner ever sees.
     */
    if (s.kind === 'graph') return s.title.length + Math.max(0, ...graphText(s).map((t) => t.length));
    if (s.kind === 'build') return s.title.length + Math.max(0, ...s.pieces.map((p) => p.label.length + (p.tag ?? '').length + p.caption.length));
  }
  return 0;
}

// A GREEN RUN MEANS NOTHING UNLESS THE LANE CAN GO RED. Each detector is seeded with the shape it
// must catch and a shape it must ignore.
if (process.argv.includes('--selftest')) {
  const ok = (c, m) => { if (!c) { console.error(`selftest FAILED: ${m}`); process.exit(1); } };
  ok(bodyOf({ kind: 'term', plain: 'x'.repeat(200) }).length === 200, 'a term body must be measured');
  ok(bodyOf({ kind: 'chart', title: 'x' }) === '', 'a chart card has no body to budget');
  ok(budgetOf({ kind: 'term' }) === CARD_BUDGET.plain, 'the term budget must be the vocabulary one');
  ok(budgetOf({ kind: 'interactive' }) === 0, 'an interactive is not held to a body budget');
  ok(visibleChars({ kind: 'idea', title: 'ab', body: 'cde' }) === 5, 'visible chars must include the title');
  ok(visibleChars({ kind: 'reveal' }) === 0, 'an unknown kind must measure zero, not throw');
  ok(visibleChars({ kind: 'interactive', spec: { kind: 'build', title: 'ab', pieces: [{ label: 'L', caption: 'abc' }, { label: 'L', tag: 'D', caption: 'abcdef' }] } }) === 10,
    'a clip must measure its title plus its LONGEST beat (label, tag, caption), not the sum');
  ok(visibleChars({ kind: 'interactive', spec: { kind: 'somethingNew', prompt: 'abc' } }) === 0,
    'an interactive kind this pin cannot read must measure zero, so it fails as an empty card');
  ok(median([1, 2, 3, 100]) === 3, 'median must not be an average');
  ok(median([]) === 0, 'median of nothing must be zero, not NaN');
  console.log('selftest passed');
  process.exit(0);
}

function median(xs) {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

const cardLengths = [];
const deckSizes = [];
const slideChars = [];
const slideSizes = [];
let cards = 0, overBudget = 0, empty = 0, decks = 0;

for (const course of COURSES) {
  const graphs = await loadGraphs(course.id);
  for (const lesson of await loadCourseLessons(course.id)) {
    if (isReplacedLesson(course.id, lesson.num)) continue;
    const graphAt = lesson.steps.findIndex((x) => x.type === 'interactiveGraph');
    lesson.steps.forEach((step, index) => {
      if (!isHeavyStep(step)) return;
      // Placed parts included, over the RAW steps, as curriculum/index.ts renders them.
      const id = stepId(course.id, lesson.num, index, step);
      const derived = deriveDeck(step, id, index === graphAt ? graphs[lesson.num] : undefined);
      const deck = derived ? applyPlacement(derived, id, lesson.steps) : null;
      if (!deck) return;
      decks += 1;
      deckSizes.push(deck.cards.length);

      let shown = 0;
      for (const card of deck.cards) {
        cards += 1;
        const v = visibleChars(card);
        shown += v;
        cardLengths.push(v);
        if (v === 0) empty += 1;
        const b = budgetOf(card);
        if (b > 0 && bodyOf(card).length > b) overBudget += 1;
      }
      if (step.type === 'teachingSlide') {
        slideChars.push(shown);
        slideSizes.push(deck.cards.length);
      }
    });
  }
}

const medianCard = median(cardLengths);
const overRatio = cards ? overBudget / cards : 0;
const medianSlide = median(slideChars);
const minSlide = Math.min(...slideSizes);
const maxDeck = Math.max(...deckSizes);
const minDeck = Math.min(...deckSizes);

/*
 * QUESTIONS AND OPTIONS, checked here rather than in their own script because they are the same
 * promise: a lesson screen ends.
 *
 * The answer-length tell is pinned twice: shortening never ADDS one, and, since the 2026-12 rewrite
 * brought it down from 66% of questions to 22%, the share as shown stays at or under chance.
 */
let qN = 0, qLong = 0, tellBefore = 0, tellAfter = 0, tellCreated = 0, dupSets = 0;
let qLostQuestion = 0, qLostEveryNumber = 0;
for (const course of COURSES) {
  for (const lesson of await loadCourseLessons(course.id)) {
    if (isReplacedLesson(course.id, lesson.num)) continue;
    for (const step of lesson.steps) {
      let opts = null, correct = 0, prompt = '';
      if (step.type === 'quiz' || step.type === 'microCheck' || step.type === 'fillBlank') {
        opts = step.options; correct = step.correct; prompt = step.question ?? step.sentence ?? '';
      } else if (step.type === 'scenario') {
        opts = (step.choices ?? []).map((c) => c.label);
        correct = Math.max(0, (step.choices ?? []).findIndex((c) => c.correct));
        prompt = step.situation ?? '';
      }
      if (!opts || opts.length < 2) continue;
      qN += 1;
      const shown = shortenPrompt(prompt);
      if (shown.length > QUESTION_BUDGET.prompt) qLong += 1;
      /*
       * THE TWO THINGS LENGTH WAS ONLY EVER A PROXY FOR.
       *
       * shortenPrompt used to return the final question sentence alone for any over-budget prompt
       * ending in '?', which is short and scores well here while being unanswerable. 766 of 1,026
       * prompts were cut that way, 653 lost every number they were given, and 7 lost the question
       * itself. A learner who cannot answer guesses and pays a heart for it.
       *
       * These assert the properties directly, so a future shortener cannot trade answerability for
       * a better length figure.
       */
      if (/\?/.test(prompt) && !/\?/.test(shown)) qLostQuestion += 1;
      if (/\d/.test(prompt) && !/\d/.test(shown)) qLostEveryNumber += 1;

      const out = shortenOptions(opts, correct);
      if (new Set(out.map((o) => o.trim().toLowerCase())).size !== out.length) dupSets += 1;
      const tells = (arr) => {
        const lens = arr.map((o) => o.length);
        const max = Math.max(...lens);
        return lens[correct] === max && lens.filter((x) => x === max).length === 1;
      };
      const b = tells(opts), a = tells(out);
      if (b) tellBefore += 1;
      if (a) tellAfter += 1;
      if (!b && a) tellCreated += 1;
    }
  }
}

console.log('MOBILE CARD BUDGET PIN');
console.log(`  decks                 ${decks}`);
console.log(`  cards                 ${cards}`);
console.log(`  median card chars     ${medianCard}   (limit ${LIMITS.medianCardChars})`);
console.log(`  cards per deck        ${minDeck}..${maxDeck}   (allowed ${LIMITS.minCardsPerDeck}..${LIMITS.maxCardsPerDeck})`);
console.log(`  over budget           ${overBudget} / ${cards} = ${(overRatio * 100).toFixed(1)}%   (limit ${(LIMITS.maxOverBudgetRatio * 100).toFixed(0)}%)`);
console.log(`  empty cards           ${empty}   (limit ${LIMITS.maxEmptyCards})`);
console.log(`  median teaching slide ${medianSlide} chars over all its cards   (limit ${LIMITS.medianSlideChars}), never under ${minSlide} cards`);
console.log(`  questions             ${qN}, ${qLong} still over ${QUESTION_BUDGET.prompt} chars`);
console.log(`  prompts losing the question  ${qLostQuestion}   (limit 0)`);
console.log(`  prompts losing every number  ${qLostEveryNumber}   (limit ${LIMITS.maxPromptsLosingNumbers})`);
console.log(`  option sets with a duplicate answer  ${dupSets}   (limit 0)`);
console.log(`  longest option is correct  ${tellBefore} authored -> ${tellAfter} shown, ${tellCreated} created by shortening   (limit 0)`);

const problems = [];
if (medianCard > LIMITS.medianCardChars) problems.push(`median card is ${medianCard} chars, over ${LIMITS.medianCardChars}`);
if (overRatio > LIMITS.maxOverBudgetRatio) problems.push(`${(overRatio * 100).toFixed(1)}% of cards are over budget, over the ${(LIMITS.maxOverBudgetRatio * 100).toFixed(0)}% allowance`);
if (maxDeck > LIMITS.maxCardsPerDeck) problems.push(`a deck has ${maxDeck} cards, over the cap of ${LIMITS.maxCardsPerDeck}`);
if (minDeck < LIMITS.minCardsPerDeck) problems.push(`a deck has only ${minDeck} card(s)`);
if (empty > LIMITS.maxEmptyCards) problems.push(`${empty} card(s) render no text`);
if (medianSlide > LIMITS.medianSlideChars) problems.push(`median teaching slide is ${medianSlide} chars, over ${LIMITS.medianSlideChars}`);
if (minSlide < LIMITS.minCardsPerSlide) problems.push(`a teaching slide has only ${minSlide} card(s)`);
if (dupSets > 0) problems.push(`${dupSets} question(s) would show two identical answers after shortening`);
if (tellCreated > 0) problems.push(`shortening CREATED the answer-length tell on ${tellCreated} question(s)`);
if (tellAfter > qN * LIMITS.maxLongestIsRight) problems.push(`the longest answer is the right one on ${tellAfter} of ${qN} questions, a tell`);
if (tellAfter > tellBefore) problems.push('shortening increased how often the correct answer is the longest');
if (qLong > qN * LIMITS.maxPromptsOverBudgetRatio) problems.push(`${qLong} of ${qN} prompts are still over budget`);
if (qLostQuestion > 0) problems.push(`${qLostQuestion} prompt(s) lose their question entirely and cannot be answered`);
if (qLostEveryNumber > LIMITS.maxPromptsLosingNumbers) problems.push(`${qLostEveryNumber} prompts lose every number they were given, over the allowance of ${LIMITS.maxPromptsLosingNumbers}`);

if (problems.length) {
  console.error('\nFAIL');
  problems.forEach((p) => console.error(`  - ${p}`));
  console.error('\nIf a limit is now wrong, change it deliberately and say why. Do not widen it to pass.');
  process.exit(1);
}
console.log('\nOK: the mobile cut holds across the corpus.');

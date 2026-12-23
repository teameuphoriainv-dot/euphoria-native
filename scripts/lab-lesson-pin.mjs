/**
 * The website's thirteen hands-on lessons, as the phone plays them.
 *
 * A lab lesson replaces its course lesson only if it loads (lab-lessons/index.ts), so a break is silent:
 * the old lesson plays and nobody is told. This is where it gets loud.
 *  - Every lesson loads, with every one of its screens.
 *  - Every rewritten ask (phone.ts) lands on a screen that shows it.
 *  - Every screen that asks something can be answered: one right choice, a goal that is reachable and
 *    not already met, a "Show me" that meets it, a hint, a typed answer the card takes as right.
 *  - The words fit a phone. No other pin measures these lessons: they are left out of the ones that
 *    read course lessons (native-skip.mjs).
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/lab-lesson-pin.mjs [--selftest]
 */
import assert from 'node:assert/strict';

import { loadCourseLessons } from '../src/lib/curriculum/index.ts';
import { LAB_LOADERS, resolveLabLessons } from '../src/lib/lab-lessons/index.ts';
import { PHONE_ASKS } from '../src/lib/lab-lessons/phone.ts';
import { stepOf } from '../src/lib/graph-kit.ts';
import { isRight, MAX_DIGITS } from '../src/lib/mobile-lesson/parts/answer.ts';
import { CAPTION_MAX_CHARS } from '../src/lib/mobile-lesson/parts/scene.ts';
import { QUESTION_BUDGET } from '../src/lib/mobile-lesson/question.ts';
import { CARD_BUDGET, DECK_MAX_CARDS } from '../src/lib/mobile-lesson/types.ts';
import { compute, varsFor } from '../src/lib/pathway/graph/compute.ts';
import { evaluate } from '../src/lib/pathway/graph/expr.ts';
import { sceneById } from '../src/lib/voxel/sceneById.ts';
import { checkVoxel } from '../src/lib/voxel-native/spec.ts';

/** Ceilings just above the longest written (23 Dec 2026), all seen on an iPhone SE. */
const MOST = { ask: 150, done: 160, hint: 100, sum: 110, note: 64, why: 135, label: 50 };

/** Everything wrong with one lesson as a learner gets it: `steps` from resolveLabLessons. */
export function labProblems(key, steps, screens) {
  const bad = [];
  if (steps.length !== screens) bad.push(`${key}: ${String(screens)} screens on the website, ${String(steps.length)} here`);
  steps.forEach((step, i) => {
    const where = `${key} screen ${String(i + 1)}`;
    const over = (what, text, most) => { if ((text ?? '').length > most) bad.push(`${where}: ${what} is ${String(text.length)} characters, over ${String(most)}`); };
    if (/[\u2013\u2014]/.test(JSON.stringify(step))) bad.push(`${where}: a dash in its words`);

    if (step.type === 'scenario') {
      over('the question', step.situation, QUESTION_BUDGET.prompt);
      if (step.choices.filter((c) => c.correct).length !== 1) bad.push(`${where}: needs exactly one right answer`);
      if (step.choices.length < 2 || step.choices.length > 4) bad.push(`${where}: ${String(step.choices.length)} choices`);
      for (const c of step.choices) {
        if (!c.label) bad.push(`${where}: a choice with nothing written on it`);
        over('a choice', c.label, MOST.label);
        over('a reason', c.outcome, MOST.why);
        if ((c.outcome ?? '').trim().length <= 20) bad.push(`${where}: "${c.label}" never says why`);
      }
      return;
    }
    if (step.type !== 'mobileDeck') { bad.push(`${where}: a ${step.type} step, which the phone has no lab card for`); return; }
    if (!step.title) bad.push(`${where}: no title`);
    over('the title', step.title, CARD_BUDGET.title);
    if (!step.cards.length || step.cards.length > DECK_MAX_CARDS) bad.push(`${where}: ${String(step.cards.length)} cards`);
    for (const card of step.cards) {
      if (card.kind === 'idea') { over('a card title', card.title, CARD_BUDGET.title); over('a card', card.body, CARD_BUDGET.body); }
      if (card.kind === 'picture') { over('a caption', card.caption, CAPTION_MAX_CHARS); if (!sceneById(card.demo)) bad.push(`${where}: no picture called "${card.demo}"`); }
      if (card.kind !== 'interactive') continue;
      const spec = card.spec;
      if (spec.kind === 'voxel') { bad.push(...checkVoxel(spec).map((p) => `${where}: ${p}`)); over('the ending', spec.find?.done, MOST.done); }
      if (spec.kind === 'answer') {
        over('the question', spec.prompt, MOST.ask);
        over('the note', spec.note, MOST.note);
        spec.hints.forEach((h) => over('a hint', h, MOST.hint));
        spec.solution.forEach((h) => over('a line of the sum', h, MOST.sum));
        if (!spec.hints.length || !spec.solution.length) bad.push(`${where}: no hint, or no worked answer`);
        const typed = String(spec.answer);
        if (!isRight(spec, typed) || typed.replace('.', '').length > MAX_DIGITS) bad.push(`${where}: its own answer cannot be typed in`);
        if (isRight(spec, '0') || isRight(spec, '')) bad.push(`${where}: takes an empty answer as right`);
      }
      if (spec.kind === 'graph' && spec.puzzle) {
        const { model, puzzle } = spec;
        const start = model.sliders.map((s) => s.default);
        const solved = model.sliders.map((s, j) => puzzle.solve[s.key] ?? start[j]);
        const met = (v) => !!evaluate(model.challenge.check, varsFor(model, v));
        if (met(start)) bad.push(`${where}: the goal is already met at the start`);
        if (!met(solved)) bad.push(`${where}: "Show me" does not meet the goal`);
        for (const k of Object.keys(puzzle.solve)) if (!model.sliders.some((s) => s.key === k)) bad.push(`${where}: "Show me" moves "${k}", which has no slider here`);
        model.sliders.forEach((s, j) => { for (const v of [start[j], solved[j]]) { const n = (v - s.min) / stepOf(s); if (v < s.min || v > s.max || Math.abs(n - Math.round(n)) > 1e-6) bad.push(`${where}: ${s.key} cannot stop at ${String(v)}`); } });
        for (const v of [start, solved]) if (!compute(model, v).readouts.every((r) => Number.isFinite(r.value))) bad.push(`${where}: a figure is not a number`);
        if (!puzzle.hints.length) bad.push(`${where}: no hint`);
        over('the ask', model.challenge.ask, MOST.ask);
        over('the ending', model.challenge.done, MOST.done);
        puzzle.hints.forEach((h) => over('a hint', h, MOST.hint));
      }
    }
  });
  return bad;
}

/** Rewritten asks that no screen shows: the website moved a screen, or a kind that ignores them. */
export function strayAsks(asks, sources) {
  return Object.keys(asks).filter((k) => {
    const [num, i] = k.split(':');
    const kind = sources[`personal-finance:${num}`]?.[Number(i)]?.kind;
    return kind !== 'scene' && !(kind === 'piece' && !asks[k].done);
  }).map((k) => `phone.ts "${k}" is not a screen that shows it`);
}

const sources = Object.fromEntries(await Promise.all(Object.keys(LAB_LOADERS).map(async (k) => [k, (await LAB_LOADERS[k]()).steps])));
const labs = await resolveLabLessons('personal-finance');
const stepsOf = (key) => labs.get(Number(key.split(':')[1]));

if (process.argv.includes('--selftest')) {
  const broken = (key, change) => { const s = structuredClone(stepsOf(key)); change(s); return labProblems(key, s, sources[key].length); };
  const specs = (steps, kind, ok = () => true) => steps.flatMap((s) => s.cards ?? []).map((c) => c.spec).filter((x) => x?.kind === kind && ok(x))[0];
  const puzzle = (steps) => specs(steps, 'graph', (x) => x.puzzle);
  const cases = [
    ['a screen that did not load', broken('personal-finance:4', (s) => { s.pop(); }), /screens on the website/],
    ['two right answers', broken('personal-finance:7', (s) => { s.find((x) => x.type === 'scenario').choices.forEach((c) => { c.correct = true; }); }), /exactly one right/],
    ['a choice with no reason', broken('personal-finance:7', (s) => { s.find((x) => x.type === 'scenario').choices[0].outcome = 'No.'; }), /never says why/],
    ['a blank choice', broken('personal-finance:7', (s) => { s.find((x) => x.type === 'scenario').choices[0].label = undefined; }), /nothing written/],
    ['a goal met at the start', broken('personal-finance:7', (s) => { puzzle(s).model.challenge.check = '1'; }), /already met/],
    ['a "Show me" that misses', broken('personal-finance:7', (s) => { puzzle(s).model.challenge.check = '0'; }), /does not meet the goal/],
    ['a "Show me" between two stops', broken('personal-finance:7', (s) => { const p = puzzle(s); p.puzzle.solve[p.model.sliders[0].key] = p.model.sliders[0].min + 0.123; }), /cannot stop at/],
    ['a "Show me" on a hidden slider', broken('personal-finance:7', (s) => { puzzle(s).puzzle.solve.ghost = 1; }), /has no slider here/],
    ['no hint', broken('personal-finance:4', (s) => { specs(s, 'answer').hints = []; }), /no hint/],
    ['an answer too long to type', broken('personal-finance:4', (s) => { specs(s, 'answer').answer = 12345678901; }), /cannot be typed/],
    ['an answer of nothing', broken('personal-finance:4', (s) => { const a = specs(s, 'answer'); a.tolerance = a.answer; }), /empty answer/],
    ['a piece nobody has', broken('personal-finance:7', (s) => { specs(s, 'voxel').piece = 'ghost'; }), /nothing in the voxel library/],
    ['a scene that starts solved', broken('personal-finance:7', (s) => { specs(s, 'voxel', (x) => x.find).find.min = -Infinity; }), /starts solved/],
    ['a missing picture', broken('personal-finance:7', (s) => { s.flatMap((x) => x.cards ?? []).find((c) => c.kind === 'picture').demo = 'ghost'; }), /no picture called/],
    ['a long caption', broken('personal-finance:7', (s) => { s.flatMap((x) => x.cards ?? []).find((c) => c.kind === 'picture').caption += 'x'.repeat(130); }), /a caption is/],
    ['a long title', broken('personal-finance:7', (s) => { s.find((x) => x.type === 'mobileDeck').title = 'x'.repeat(43); }), /the title is/],
    ['a dash', broken('personal-finance:7', (s) => { s[0].title = 'Taxes \u2014 again'; }), /a dash/],
    ['an ask for a screen that moved', strayAsks({ ...PHONE_ASKS, '4:0': { ask: 'x' } }, sources), /"4:0"/],
    ['an ask for a lesson that left', strayAsks({ ...PHONE_ASKS, '99:0': { ask: 'x' } }, sources), /"99:0"/],
  ];
  const quiet = cases.filter(([, found, want]) => !found.some((p) => want.test(p)));
  for (const [name, found] of quiet) console.error(`  QUIET on ${name} (got: ${found[0] ?? 'nothing'})`);
  for (const key of ['personal-finance:4', 'personal-finance:7']) assert.deepEqual(broken(key, () => {}), [], `${key} is clean, or the cases above prove nothing`);
  if (quiet.length) process.exit(1);
  console.log(`lab-lesson-pin --selftest: OK, all ${String(cases.length)} detectors fire`);
} else {
  const problems = strayAsks(PHONE_ASKS, sources);
  const played = await loadCourseLessons('personal-finance');
  for (const key of Object.keys(LAB_LOADERS)) {
    const steps = stepsOf(key);
    if (!steps) { problems.push(`${key}: did not load, so the old lesson plays`); continue; }
    problems.push(...labProblems(key, steps, sources[key].length));
    // the course loader hands a learner this lesson, not the synced one, and keeps the course's title
    const lesson = played.find((l) => `personal-finance:${String(l.num)}` === key);
    const ids = (list) => list.map((s) => (s.type === 'mobileDeck' ? s.sourceId : s.situation));
    if (!lesson || JSON.stringify(ids(lesson.steps)) !== JSON.stringify(ids(steps))) problems.push(`${key}: the course does not play it`);
  }
  assert.equal(labs.size, 13, 'the number of hands-on lessons moved');
  if (problems.length) { console.error(`lab-lesson-pin: ${String(problems.length)} problem(s)\n  ${problems.join('\n  ')}`); process.exit(1); }
  console.log(`lab-lesson-pin: OK (13 hands-on lessons, ${String([...labs.values()].flat().length)} screens, every goal reachable and every ask on its screen)`);
}

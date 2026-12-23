/**
 * The lesson graphs: every one is loaded, every one works, and every one fits a phone.
 *
 * WHAT EACH PART WOULD CATCH.
 *  1. LOADED. lesson-graphs.ts lists the recipe files by hand. A file the sync adds and nobody lists
 *     would leave its lessons with words where the graph should be, and nothing would crash.
 *  2. PLACED. Every graph step in the lessons a learner gets has a recipe, and every recipe has a
 *     lesson. A lesson replaced whole keeps its recipe for the day it falls back.
 *  3. WORKS. The website's own checks (compute.ts): every formula reads, Atlas only drags sliders that
 *     exist to places they can stop, and the goal can be reached but is not already met. Then the
 *     numbers: finite at every slider's ends and at its start.
 *  4. FITS. Words and counts stay inside what was measured on an iPhone SE on 23 Dec 2026.
 *  5. SUMS. graph-kit.ts, which is the app's own.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/graph-card-pin.mjs [--selftest]
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { COURSES, loadCourseLessons as loadAuthored } from '../src/lib/curriculum/courseIndex.ts';
import { loadCourseLessons } from '../src/lib/curriculum/index.ts';
import { focusOf, niceMax, pourInto, snap, tick, valueAt } from '../src/lib/graph-kit.ts';
import { LAB_LOADERS } from '../src/lib/lab-lessons/index.ts';
import { loadGraphs } from '../src/lib/lesson-graphs.ts';
import { challengeProblems, checkModel, compute } from '../src/lib/pathway/graph/compute.ts';
import { isReplacedLesson } from './native-skip.mjs';

const ROOT = join(import.meta.dirname, '..');
const RECIPES = 'src/lib/pathway/graph/recipes';
/** Shared numbers, not graphs. */
const NOT_RECIPES = new Set(['taxBrackets']);

/**
 * Ceilings just above the longest one there is (23 Dec 2026), seen to fit an iPhone SE with the
 * sliders on screen. A longer line pushes the chart off the top, so shorten it on the website.
 */
const MOST = { title: 42, prompt: 150, say: 145, ask: 130, done: 160, label: 46, note: 18, sliders: 4, readouts: 3, beats: 5, bars: 4, series: 3 };

/** Everything wrong with one graph, in words. */
export function graphProblems(where, model) {
  const bad = [...checkModel(model), ...challengeProblems(model)].map((p) => `${where}: ${p}`);
  if (bad.length) return bad; // a formula that does not read cannot be run
  if (!model.challenge) bad.push(`${where}: nothing for the learner to reach`);
  for (const pick of ['min', 'default', 'max']) {
    const { chart, readouts } = compute(model, model.sliders.map((s) => s[pick]));
    const drawn = chart.kind === 'lines' ? chart.series.flatMap((s) => s.points.map((p) => p.y))
      : chart.kind === 'buckets' ? chart.buckets.flatMap((b) => [b.filled, b.cost]) : chart.bars.flatMap((b) => b.segments.map((s) => s.value));
    if (!drawn.length) bad.push(`${where}: draws nothing with the sliders at ${pick}`);
    if (![...drawn, ...readouts.map((r) => r.value)].every(Number.isFinite)) bad.push(`${where}: a number breaks with the sliders at ${pick}`);
  }
  const over = (what, n, most) => { if (n > most) bad.push(`${where}: ${what} is ${String(n)}, over ${String(most)}`); };
  const c = model.chart;
  over('the title', model.title?.length ?? 0, MOST.title);
  over('the opening line', model.prompt.length, MOST.prompt);
  over('the number of tour steps', model.tour.length, MOST.beats);
  over('the number of sliders', model.sliders.length, MOST.sliders);
  over('the number of figures', model.readouts.length, MOST.readouts);
  if (c.kind === 'bars') over('the number of bars', c.bars.length, MOST.bars);
  if (c.kind === 'lines') over('the number of lines', c.series.length, MOST.series);
  for (const b of model.tour) { over(`"${b.say}"`, b.say.length, MOST.say); over('a chart note', b.note?.text.length ?? 0, MOST.note); }
  if (model.challenge) { over('the goal', model.challenge.ask.length, MOST.ask); over('the ending', model.challenge.done.length, MOST.done); }
  for (const x of [...model.sliders, ...model.readouts, ...(c.kind === 'bars' ? c.bars : c.kind === 'lines' ? c.series : c.buckets)]) over(`"${x.label}"`, x.label.length, MOST.label);
  const words = JSON.stringify(model);
  if (/[\u2013\u2014]/.test(words)) bad.push(`${where}: a dash in its words`);
  return bad;
}

/** Recipe files on disk that lesson-graphs.ts never loads, and any it loads that are gone. */
export function unlisted(files, source) {
  const listed = [...source.matchAll(/recipes\/(\w+)'/g)].map((m) => m[1]);
  return [
    ...files.filter((f) => !NOT_RECIPES.has(f) && !listed.includes(f)).map((f) => `${RECIPES}/${f}.ts is not in lesson-graphs.ts, so its graphs never load`),
    ...listed.filter((f) => !files.includes(f)).map((f) => `lesson-graphs.ts loads ${f}, which is not there`),
    ...listed.filter((f, i) => listed.indexOf(f) !== i).map((f) => `lesson-graphs.ts loads ${f} twice`),
  ];
}

const cardsOf = (steps) => steps.flatMap((s) => (s.type === 'mobileDeck' ? s.cards : []));

/** Graph steps with no graph on the phone, and recipes with no lesson. */
export function unplaced(course, authored, lessons, recipes, replaced) {
  const bad = [];
  for (const [i, lesson] of lessons.entries()) {
    const where = `${course}:${String(lesson.num)}`;
    if (replaced(course, lesson.num)) continue;
    const asked = authored[i].steps.some((s) => s.type === 'interactiveGraph');
    const drawn = cardsOf(lesson.steps).filter((c) => c.kind === 'interactive' && c.spec.kind === 'graph');
    if (asked && drawn.length !== 1) bad.push(`${where}: its graph step shows ${String(drawn.length)} graphs, not one`);
    if (asked && drawn.length && drawn[0].spec.model !== recipes[lesson.num]) bad.push(`${where}: shows a graph that is not its recipe`);
    if (!asked && recipes[lesson.num]) bad.push(`${where}: has a recipe and no graph step to show it`);
  }
  for (const n of Object.keys(recipes)) if (!lessons.some((l) => l.num === Number(n))) bad.push(`${course}:${n}: a recipe for a lesson that does not exist`);
  return bad;
}

function checkKit() {
  assert.deepEqual([0, -5, 1, 7, 13, 101, 4200].map(niceMax), [1, 1, 1, 8, 15, 120, 5000]);
  for (let v = 1; v < 1e7; v = v * 1.37 + 0.3) assert.ok(niceMax(v) >= v && niceMax(v) <= v * 2, `an axis for ${String(v)} tops out at ${String(niceMax(v))}`);
  assert.deepEqual([tick(40000, '$'), tick(-2500, '$'), tick(3_250_000, '$'), tick(15e12, '$'), tick(20, '%'), tick(12, 'yrs')], ['$40K', '-$2.5K', '$3.25M', '$15T', '20%', '12']);
  const line = [{ x: 0, y: 0 }, { x: 10, y: 100 }, { x: 20, y: 50 }];
  assert.deepEqual([-1, 0, 5, 10, 15, 99].map((x) => valueAt(line, x)), [0, 0, 50, 100, 75, 50]);
  const slider = { key: 'k', label: 'k', min: 5, max: 30, step: 2.5, default: 5, unit: '' };
  assert.deepEqual([-9, 5, 6.2, 6.3, 29.9, 99].map((v) => snap(slider, v)), [5, 5, 5, 7.5, 30, 30], 'a finger always lands on a stop inside the slider');
  assert.deepEqual(pourInto(250, [100, 100, 100]), [1, 1, 0.5], 'jars fill in order');
  assert.deepEqual(pourInto(-3, [100]), [0]);
  assert.deepEqual([focusOf('bar:2', () => 0), focusOf('readout:0', () => 0), focusOf('slider:rate', () => 0), focusOf('x:years', () => 7), focusOf(undefined, () => 0)],
    [{ bar: 2 }, { readout: 0 }, { slider: 'rate' }, { x: 7 }, {}]);
}

const files = readdirSync(join(ROOT, RECIPES)).map((f) => f.replace(/\.ts$/, ''));
const source = readFileSync(join(ROOT, 'src/lib/lesson-graphs.ts'), 'utf8');

if (process.argv.includes('--selftest')) {
  const pf = await loadGraphs('personal-finance');
  const raw = await loadAuthored('corporate-finance');
  const cf = await loadCourseLessons('corporate-finance');
  const cfRecipes = await loadGraphs('corporate-finance');
  const broken = (change) => { const m = structuredClone(pf[7]); change(m); return graphProblems('test', m); };
  const at = cf.findIndex((l) => cardsOf(l.steps).some((c) => c.kind === 'interactive' && c.spec.kind === 'graph'));
  const without = structuredClone(cf);
  without[at].steps = without[at].steps.filter((s) => !cardsOf([s]).some((c) => c.kind === 'interactive' && c.spec.kind === 'graph'));
  const none = () => false;
  const cases = [
    ['a recipe file nobody loads', unlisted([...files, 'brandNew'], source), /brandNew\.ts is not in/],
    ['a listed file that is gone', unlisted(files.slice(1), source), /which is not there/],
    ['a formula with an unknown name', broken((m) => { m.readouts[0].value = 'nonsense * 2'; }), /unknown name/],
    ['a tour that leaves the slider', broken((m) => { m.tour[0].set = { [m.sliders[0].key]: 9e9 }; }), /outside/],
    ['a goal that is already met', broken((m) => { m.challenge.check = '1'; }), /already met/],
    ['a goal nobody can reach', broken((m) => { m.challenge.check = '0'; }), /cannot be reached/],
    ['no goal at all', broken((m) => { delete m.challenge; }), /nothing for the learner/],
    ['an opening line that is too long', broken((m) => { m.prompt = 'x'.repeat(MOST.prompt + 1); }), /the opening line is/],
    ['a label that is too long', broken((m) => { m.readouts[0].label = 'x'.repeat(MOST.label + 1); }), /over 46/],
    ['five sliders', broken((m) => { m.sliders = [...m.sliders, ...[0, 1, 2, 3].map((i) => ({ ...m.sliders[0], key: `extra${String(i)}`, min: 0, max: 1, step: 1, default: 0 }))]; m.challenge.check = 'extra0 > 0'; }), /number of sliders/],
    ['a dash', broken((m) => { m.readouts[0].label = 'Tax \u2013 owed'; }), /a dash/],
    ['a graph step that lost its graph', unplaced('corporate-finance', raw, without, cfRecipes, none), /shows 0 graphs/],
    ['a recipe on the wrong lesson', unplaced('corporate-finance', raw, cf, { ...cfRecipes, [cf[at].num]: pf[7] }, none), /not its recipe/],
    ['a recipe for lesson 99', unplaced('corporate-finance', raw, cf, { ...cfRecipes, 99: pf[7] }, none), /does not exist/],
  ];
  const quiet = cases.filter(([, found, want]) => !found.some((p) => want.test(p)));
  for (const [name, found] of quiet) console.error(`  QUIET on ${name} (got: ${found[0] ?? 'nothing'})`);
  assert.deepEqual(graphProblems('PF7', pf[7]), [], 'the untouched graph is clean, or the cases above prove nothing');
  if (quiet.length) process.exit(1);
  console.log(`graph-card-pin --selftest: OK, all ${String(cases.length)} detectors fire`);
} else {
  checkKit();
  const problems = unlisted(files, source);
  let recipes = 0, shown = 0;
  for (const course of COURSES) {
    const [authored, lessons, graphs] = [await loadAuthored(course.id), await loadCourseLessons(course.id), await loadGraphs(course.id)];
    for (const [n, model] of Object.entries(graphs)) { recipes += 1; problems.push(...graphProblems(`${course.id}:${n}`, model)); }
    problems.push(...unplaced(course.id, authored, lessons, graphs, isReplacedLesson));
    shown += cardsOf(lessons.flatMap((l) => l.steps)).filter((c) => c.kind === 'interactive' && c.spec.kind === 'graph').length;
  }
  for (const key of Object.keys(LAB_LOADERS)) for (const [i, s] of (await LAB_LOADERS[key]()).steps.entries()) if (s.kind === 'explore') problems.push(...graphProblems(`${key} screen ${String(i + 1)}`, s.model));
  // 251 -> 252 on 2026-12-23: Corporate Finance 3's "$24 for 400 Years" got a recipe of its own.
  assert.equal(recipes, 252, 'the number of graph recipes moved: a sync added or dropped some, so look at which');
  if (problems.length) { console.error(`graph-card-pin: ${String(problems.length)} problem(s)\n  ${problems.join('\n  ')}`); process.exit(1); }
  console.log(`graph-card-pin: OK (${String(recipes)} recipes work at both ends of every slider, ${String(shown)} graph cards in the lessons, every graph step has its own)`);
}

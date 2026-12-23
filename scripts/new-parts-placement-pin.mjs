/**
 * PLACEMENT PIN: the two hand-placed build-up clips render, in the WRAPPED loader, where they were
 * put, and no card that draws its own Atlas leaves the lesson's floating one on screen.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/new-parts-placement-pin.mjs
 *
 * WHY THIS EXISTS. A builder that works is not a part a learner sees: the first placed parts each
 * shipped with a passing builder pin while the app showed none of them. So this asks the loader
 * lesson.tsx reads (src/lib/curriculum/index.ts), not the builder.
 *
 * SMALLER SINCE 2026-12-23. It held 24 placements of seven kinds. Every lesson was rewritten that
 * month and every graph got the website's own recipe, so all but these two lost the figures they
 * were written around and were removed (parts/placements.ts says why).
 *
 * WHAT IT ASSERTS:
 *   1. PLACEMENTS holds exactly the positions written out here, no more and no fewer.
 *   2. Each renders one interactive card, the clip, in the chart's place, with every other card
 *      byte-identical to the derived deck and the takeaway still last.
 *   3. No other card repeats a sentence the clip shows (CONSTITUTION 5.1).
 *   4. Across all 300 lessons there are exactly that many clips.
 *   5. ONE MASCOT PER SCREEN (CONSTITUTION 5.6): every interactive kind any lesson uses whose card
 *      draws an Atlas is named in cardDrawsAtlas, and lesson.tsx reads the answer.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const imported = (path) => import(pathToFileURL(join(ROOT, path)).href);

const W = await imported('src/lib/curriculum/index.ts');
const RAW = await imported('src/lib/curriculum/courseIndex.ts');
const { deriveDeck } = await imported('src/lib/mobile-lesson/derive.ts');
const { stepId } = await imported('src/lib/mobile-lesson/stepId.ts');
const { PLACEMENTS } = await imported('src/lib/mobile-lesson/parts/placements.ts');
const { textOf } = await imported('src/lib/mobile-lesson/clickthrough/buildup.ts');

// Written out, NOT read from PLACEMENTS, so an emptied or edited table fails instead of agreeing
// with itself.
const EXPECTED = ['corporate-finance:15:1', 'personal-finance:13:1'];

const failures = [];
const fail = (msg) => failures.push(msg);
const specOf = (card) => (card?.kind === 'interactive' ? card.spec : null);

for (const k of EXPECTED) if (!PLACEMENTS[k]) fail(`${k} is not in PLACEMENTS`);
for (const k of Object.keys(PLACEMENTS)) if (!EXPECTED.includes(k)) fail(`${k} is in PLACEMENTS but this pin does not expect it`);

for (const key of EXPECTED) {
  const [course, num, idx] = key.split(':');
  const deck = (await W.loadCourseLessons(course)).find((l) => l.num === Number(num))?.steps?.[Number(idx)];
  if (deck?.type !== 'mobileDeck') { fail(`${key} WRAPPED step is ${deck?.type ?? 'missing'}, not a deck`); continue; }
  const parts = deck.cards.map(specOf).filter(Boolean);
  if (parts.length !== 1 || parts[0].kind !== 'build') { fail(`${key} renders ${parts.map((s) => s.kind).join(',') || 'no interactive'}, expected one build`); continue; }

  const rawStep = (await RAW.loadCourseLessons(course)).find((l) => l.num === Number(num)).steps[Number(idx)];
  const derived = deriveDeck(rawStep, stepId(course, Number(num), Number(idx), rawStep));
  const at = derived.cards.findIndex((c) => c.kind === 'chart');
  if (specOf(deck.cards[at])?.kind !== 'build') fail(`${key} the clip is not in the chart's place (card ${at})`);
  if (deck.cards.length !== derived.cards.length) fail(`${key} card count changed ${derived.cards.length} -> ${deck.cards.length}`);
  deck.cards.forEach((c, i) => {
    if (i === at) return;
    // The one allowed change: a scene note that talked about the chart goes when the chart does.
    const { explain, ...scene } = derived.cards[i]?.scene ?? {};
    const before = explain && !c.scene?.explain ? { ...derived.cards[i], scene } : derived.cards[i];
    if (JSON.stringify(c) !== JSON.stringify(before)) fail(`${key} card ${i} (${c.kind}) changed when the clip was placed`);
    if (/\b(?:bars?|slices?|press each|tap each|the chart|the graph)\b/i.test(c.scene?.explain ?? '')) fail(`${key} still says "${c.scene.explain}" about a chart the clip replaced`);
  });
  const takeawayAt = deck.cards.findIndex((c) => c.kind === 'takeaway');
  if (takeawayAt >= 0 && takeawayAt !== deck.cards.length - 1) fail(`${key} puts the takeaway before the clip`);

  // Labels of one to three words may match (the chart they replaced matched too); a sentence may not.
  const siblings = deck.cards.filter((c) => specOf(c) !== parts[0]).map((c) => JSON.stringify(c)).join(' ');
  for (const line of textOf(parts[0])) {
    if (line.trim().split(/\s+/).length >= 4 && siblings.includes(line)) fail(`${key} repeats "${line}" on another card`);
  }
}

const used = new Map();
for (const course of RAW.COURSES) {
  for (const lesson of await W.loadCourseLessons(course.id)) {
    for (const step of lesson.steps) for (const c of step.cards ?? []) {
      const k = specOf(c)?.kind;
      if (k) used.set(k, (used.get(k) ?? 0) + 1);
    }
  }
}
if (used.get('build') !== EXPECTED.length) fail(`the 300 lessons render ${used.get('build') ?? 0} build clips, the table places ${EXPECTED.length}`);

// 5. Source checks, because the card files import React Native and cannot load under node.
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const CARD_FILE = {
  build: 'src/components/mobile-lesson/clickthrough/buildup-card.tsx',
  story: 'src/components/mobile-lesson/parts/story-card.tsx',
  toggle: 'src/components/mobile-lesson/parts/toggle-scene-card.tsx',
  ledger: 'src/components/mobile-lesson/parts/growth-ledger-card.tsx',
  voxel: 'src/components/voxel/voxel-card.tsx',
  graph: 'src/components/graph/graph-card.tsx',
  answer: 'src/components/mobile-lesson/answer-card.tsx',
};
const deckSrc = read('src/components/mobile-lesson/card-deck.tsx');
const from = deckSrc.indexOf('export function cardDrawsAtlas');
const drawsFn = deckSrc.slice(from, deckSrc.indexOf('\n}', from));
let mascots = 0;
for (const kind of used.keys()) {
  if (!CARD_FILE[kind]) { fail(`no card file known for the "${kind}" card; add it to this pin`); continue; }
  if (!/<(?:Atlas|AtlasCue)\b/.test(read(CARD_FILE[kind]))) continue;
  mascots += 1;
  if (!drawsFn.includes(`'${kind}'`)) fail(`the ${kind} card draws its own Atlas but cardDrawsAtlas does not name it, so the lesson shows two`);
}
if (mascots === 0) fail('found no card that draws Atlas; this pin is not reading the card files');
const lessonSrc = read('src/app/lesson.tsx');
if (!/onAtlasCard=\{setDeckAtlas\}/.test(lessonSrc)) fail('lesson.tsx does not pass onAtlasCard to CardDeck');
// The float stays mounted since 2026-09-28 and takes the guard as `hidden={!(...)}`; either form.
if (!/\{atlasContext && !deckAtlas\b[^}]*\? \(|hidden=\{!\(atlasContext && !deckAtlas\b/.test(lessonSrc)) fail('lesson.tsx floats Ask-Atlas without checking deckAtlas');

if (failures.length) {
  console.error(`new-parts-placement-pin: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`new-parts-placement-pin: OK. ${EXPECTED.length} clips in the chart's place with their neighbours untouched; cards in use ${[...used].map(([k, n]) => `${k} ${n}`).join(', ')}; ${mascots} kinds draw their own Atlas and hide the float.`);

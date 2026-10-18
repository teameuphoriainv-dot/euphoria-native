#!/usr/bin/env node
/**
 * App-only question fixes (src/lib/mobile-lesson/question-fixes.ts): every fix still targets the
 * question it was written against, and every fixed question is a well-formed question.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/question-fixes-pin.mjs
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/question-fixes-pin.mjs --selftest
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/question-fixes-pin.mjs --print <course:lesson:index|course:lesson:cN>
 *
 * WHAT IT PREVENTS.
 *   - A STALE FIX. The curriculum is regenerated from the web repo. A fix whose source question moved
 *     stops applying at runtime (the synced question shows), which is the safe failure, but a silent
 *     one: the build-up the fix restored is quietly gone. This pin fails and prints the new
 *     fingerprint, so the fix is re-read against the new question.
 *   - A FIX THAT DOES NOT REACH THE PHONE. Checked through the WRAPPED loader (curriculum/index.ts),
 *     the one the app renders: the fixed text must be what the learner sees, not just what the table
 *     says (the raw loader reports every edit as healthy, reference memory: two loadCourseLessons).
 *   - A BROKEN QUESTION. A right answer out of range, a duplicate option, an empty explanation, an em
 *     or en dash (CONSTITUTION 4), or a correct option that is the only long one (a giveaway the
 *     audit flags as code D).
 *
 * `--print` gives the fingerprint and the raw JSON for a key, which is how a fix is written.
 */
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imported = (rel) => import(pathToFileURL(join(ROOT, rel)).href);

const F = await imported('src/lib/mobile-lesson/question-fixes.ts');
const O = await imported('src/lib/mobile-lesson/overrides.ts');
const { stepId } = await imported('src/lib/mobile-lesson/stepId.ts');
const { LESSON_FIXES } = await imported('src/lib/mobile-lesson/fixes/index.ts');
const RAW = await imported('src/lib/curriculum/courseIndex.ts');
const WRAPPED = await imported('src/lib/curriculum/index.ts');

const DASH = /[–—]/;
/** The correct option may be longer than every other one by at most this factor (code D, giveaway). */
const LONGEST_RATIO = 1.6;

const parseKey = (key) => {
  const [course, lesson, at] = key.split(':');
  const challenge = at?.startsWith('c');
  return { course, lesson: Number(lesson), index: Number(challenge ? at.slice(1) : at), challenge };
};

/** Problems with one fixed question, whatever its type. Pure: the selftest feeds it broken copies. */
export function checkQuestion(where, q) {
  const P = [];
  const texts = [];
  const strings = (v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
  if (q.type === 'trueFalse' || Array.isArray(q.statements)) {
    if (!q.statements?.length) P.push(`${where}: no statements`);
    (q.statements ?? []).forEach((st, i) => {
      if (typeof st.s !== 'string' || !st.s.trim()) P.push(`${where}: statement ${String(i)} is empty`);
      if (typeof st.a !== 'boolean') P.push(`${where}: statement ${String(i)} has no true/false answer`);
    });
  } else if (q.type === 'keyTermsCards') {
    // The vocab quiz asks `ask` when it is there; an ask that names its own term is answered by reading.
    for (const t of q.terms ?? []) {
      if (!t.term || !t.definition) P.push(`${where}: a term without its word or definition`);
      if (typeof t.ask === 'string' && t.ask.toLowerCase().includes(String(t.term).toLowerCase())) P.push(`${where}: the ask for "${t.term}" names its own term`);
    }
  } else if (q.type === 'dragSort') {
    // IF21 to IF25 printed "1." to "5." on their items: the order was on screen.
    for (const it of q.items ?? []) if (/^\s*\d+[.)]\s/.test(strings(it).join(' '))) P.push(`${where}: a sort item starts with its own number`);
  } else if (q.type === 'match' || q.type === 'matchingPairs') {
    if (!(q.pairs ?? []).length) P.push(`${where}: no pairs`);
  } else if (Array.isArray(q.options)) {
    const opts = q.options ?? [];
    if (typeof q.question !== 'string' || !q.question.trim()) P.push(`${where}: no question`);
    if (opts.length < 2 || opts.length > 5) P.push(`${where}: ${String(opts.length)} options (2 to 5)`);
    if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= opts.length) P.push(`${where}: correct ${String(q.correct)} is not an option index`);
    const flat = opts.map((o) => (typeof o === 'string' ? o : strings(o).join(' ')));
    if (new Set(flat.map((o) => o.trim().toLowerCase())).size !== flat.length) P.push(`${where}: duplicate options`);
    const explain = q.explanation ?? q.explanationCorrect ?? q.outcome ?? '';
    if (q.type !== 'scenario' && !String(explain).trim()) P.push(`${where}: no explanation`);
    // A shared explanation that opens "Correct" is shown after a wrong pick too (8 synced quizzes did).
    if (q.type === 'quiz' && /^\s*correct\b/i.test(String(q.explanation ?? ''))) P.push(`${where}: the explanation opens with "Correct" but quiz explanations show after wrong answers too`);
    const right = flat[q.correct] ?? '';
    const others = flat.filter((_, i) => i !== q.correct);
    if (others.length && right.length > LONGEST_RATIO * Math.max(...others.map((o) => o.length))) {
      P.push(`${where}: the right option is the only long one (${String(right.length)} vs ${String(Math.max(...others.map((o) => o.length)))} chars), a giveaway`);
    }
  }
  texts.push(...strings(q));
  if (texts.some((t) => DASH.test(t ?? ''))) P.push(`${where}: an em or en dash in learner-facing text`);
  return P;
}

async function rawTarget(key) {
  const k = parseKey(key);
  const lessons = await RAW.loadCourseLessons(k.course);
  const lesson = lessons.find((l) => l.num === k.lesson);
  if (!lesson) return { k, raw: null, why: `no lesson ${String(k.lesson)} in ${k.course}` };
  const raw = k.challenge ? lesson.challenge?.[k.index] : lesson.steps[k.index];
  return { k, raw: raw ?? null, why: raw ? '' : `no ${k.challenge ? 'challenge question' : 'step'} ${String(k.index)}` };
}

/** Every entry in one table against the live corpus, through the wrapped loader. */
async function checkTable(table, { challenge }) {
  const P = [];
  for (const [key, fix] of Object.entries(table)) {
    const { k, raw, why } = await rawTarget(key);
    if (k.challenge !== challenge) { P.push(`${key}: in the wrong table`); continue; }
    if (!raw) { P.push(`${key}: ${why}`); continue; }
    if (!challenge && !F.FIXABLE_TYPES.has(raw.type)) { P.push(`${key}: a ${String(raw.type)} step is not fixable here (overrides.ts or a native lesson)`); continue; }
    const now = F.questionFingerprint(raw);
    if (now !== fix.fingerprint) { P.push(`${key}: STALE, written against ${fix.fingerprint}, the source is now ${now}. Re-read the new question, then update the fix.`); continue; }
    if (typeof fix.why !== 'string' || fix.why.trim().length < 12) P.push(`${key}: no reason recorded`);
    const merged = { ...raw, ...fix.patch };
    P.push(...checkQuestion(key, merged));
    // It reaches the phone: the wrapped loader serves exactly the patched fields.
    // Searched, not indexed: withCappedPractice keeps at most 5 practice screens, so a later question
    // can sit at a different index on the phone, or not be shown at all (a fix nobody would see).
    const lesson = (await WRAPPED.loadCourseLessons(k.course)).find((l) => l.num === k.lesson);
    const pool = challenge ? (lesson?.challenge ?? []) : (lesson?.steps ?? []);
    const serves = (q) => Object.entries(fix.patch).every(([field, value]) => JSON.stringify(q?.[field]) === JSON.stringify(value));
    if (!pool.some(serves)) P.push(`${key}: the app does not show the fixed question (dropped by the practice cap, or a field is not served)`);
  }
  return P;
}

/*
 * Deck overrides from the lesson fix modules: the key must still be the live step's stepId (a re-sync
 * that changes the step's text changes the id, and the override would silently stop applying), and the
 * phone must serve the override's cards for that step.
 */
async function checkDecks(table) {
  const P = [];
  for (const [key, deck] of Object.entries(table)) {
    const [course, lessonText, indexText] = key.split(':');
    const lesson = (await RAW.loadCourseLessons(course)).find((l) => l.num === Number(lessonText));
    const step = lesson?.steps?.[Number(indexText)];
    if (!step) { P.push(`deck ${key}: no such step`); continue; }
    const live = stepId(course, Number(lessonText), Number(indexText), step);
    if (live !== key) { P.push(`deck ${key}: STALE, the step is now ${live}. Re-read it, then re-key the override.`); continue; }
    if (DASH.test(JSON.stringify(deck))) P.push(`deck ${key}: an em or en dash in learner-facing text`);
    const wrapped = (await WRAPPED.loadCourseLessons(course)).find((l) => l.num === Number(lessonText));
    const served = wrapped?.steps?.find((st) => st.sourceId === key);
    if (!served || JSON.stringify(served.cards) !== JSON.stringify(deck.cards)) P.push(`deck ${key}: the app does not serve the override's cards`);
  }
  return P;
}

/** Each lesson's fix module: one per lesson, a summary, and keys that belong to that lesson. */
function checkModules() {
  const P = [];
  const seen = new Set();
  for (const f of LESSON_FIXES) {
    if (seen.has(f.key)) P.push(`${f.key}: two fix modules`);
    seen.add(f.key);
    if (typeof f.summary !== 'string' || f.summary.trim().length < 12) P.push(`${f.key}: no summary`);
    for (const k of [...Object.keys(f.questions ?? {}), ...Object.keys(f.challenge ?? {}), ...Object.keys(f.decks ?? {})]) {
      if (!k.startsWith(`${f.key}:`)) P.push(`${f.key}: key ${k} belongs to another lesson`);
    }
  }
  return P;
}

async function selftest() {
  const good = { type: 'quiz', question: 'Which one is a loan?', options: ['A bond', 'A stock', 'Cash'], correct: 0, explanation: 'A bond is a loan.' };
  if (checkQuestion('clean', good).length) { console.error('question-fixes-pin --selftest: the clean question is not clean'); process.exit(1); }
  const cases = [
    ['a right answer out of range', /not an option index/, (q) => { q.correct = 3; }],
    ['duplicate options', /duplicate/, (q) => { q.options = ['A bond', 'a bond', 'Cash']; }],
    ['an em dash', /dash/, (q) => { q.explanation = 'A bond — a loan.'; }],
    ['no explanation', /no explanation/, (q) => { q.explanation = ''; }],
    ['the only long right option', /giveaway/, (q) => { q.options = ['A loan you give a company or a government, paid back later', 'A stock', 'Cash']; }],
    ['one option', /options \(2 to 5\)/, (q) => { q.options = ['A bond']; }],
    ['a quiz explanation that opens "Correct"', /opens with "Correct"/, (q) => { q.explanation = 'Correct! A bond is a loan.'; }],
    ['a numbered sort item', /starts with its own number/, (q) => { Object.assign(q, { type: 'dragSort', items: ['1. Save', '2. Invest'] }); delete q.options; }],
    ['a vocab ask that names its term', /names its own term/, (q) => { Object.assign(q, { type: 'keyTermsCards', terms: [{ term: 'Bond', definition: 'A loan', ask: 'Which word fits a bond?' }] }); delete q.options; }],
  ];
  let quiet = 0;
  for (const [name, expect, mutate] of cases) {
    const copy = structuredClone(good);
    mutate(copy);
    if (!checkQuestion('mutant', copy).some((p) => expect.test(p))) { quiet += 1; console.error(`  QUIET on ${name}`); }
  }
  // A stale fingerprint on a real question must fail, not apply.
  const lessons = await RAW.loadCourseLessons('investing-fundamentals');
  const idx = lessons[1].steps.findIndex((s) => s.type === 'quiz');
  if (idx < 0) { console.error('question-fixes-pin --selftest: no quiz in IF2 to test against'); process.exit(1); }
  const step = lessons[1].steps[idx];
  const stale = await checkTable({ [`investing-fundamentals:2:${String(idx)}`]: { fingerprint: 'deadbeef', why: 'selftest stale fixture', patch: { question: 'x?' } } }, { challenge: false });
  if (!stale.some((p) => /STALE/.test(p))) { quiet += 1; console.error('  QUIET on a stale fingerprint'); }
  if (F.questionFingerprint(step) === F.questionFingerprint({ ...step, question: `${String(step.question)} ` })) { quiet += 1; console.error('  QUIET: the fingerprint ignores the question text'); }
  // A deck override keyed to a step that is not its stepId must be reported stale.
  const heavy = lessons[1].steps.findIndex((st) => st.type === 'teachingSlide');
  if (heavy >= 0) {
    const real = stepId('investing-fundamentals', 2, heavy, lessons[1].steps[heavy]);
    const fake = `${real.split(':').slice(0, 3).join(':')}:deadbeef`;
    const out = await checkDecks({ [fake]: { type: 'mobileDeck', sourceType: 'teachingSlide', label: 'x', title: 'x', cards: [] } });
    if (!out.some((p) => /STALE/.test(p))) { quiet += 1; console.error('  QUIET on a stale deck override'); }
  } else { quiet += 1; console.error('  no teachingSlide in IF2 to test the deck check against'); }
  if (quiet) { console.error(`question-fixes-pin --selftest: ${String(quiet)} detector(s) stayed quiet`); process.exit(1); }
  console.log(`question-fixes-pin --selftest: OK, all ${String(cases.length + 3)} detectors fire`);
}

const argv = process.argv.slice(2);
if (argv.includes('--selftest')) {
  await selftest();
} else if (argv.includes('--print')) {
  const key = argv[argv.indexOf('--print') + 1];
  const { raw, why } = await rawTarget(key ?? '');
  if (!raw) { console.error(`question-fixes-pin --print: ${why || 'usage: --print course:lesson:index|course:lesson:cN'}`); process.exit(2); }
  console.log(`${key}  fingerprint ${F.questionFingerprint(raw)}\n${JSON.stringify(raw, null, 2)}`);
} else {
  const problems = [
    ...checkModules(),
    ...(await checkTable(F.QUESTION_FIXES, { challenge: false })),
    ...(await checkTable(F.CHALLENGE_FIXES, { challenge: true })),
    ...(await checkDecks(O.MOBILE_COPY)),
  ];
  if (problems.length) {
    console.error(`question-fixes-pin: ${String(problems.length)} problem(s)\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`question-fixes-pin: OK, ${String(LESSON_FIXES.length)} lesson(s): ${String(Object.keys(F.QUESTION_FIXES).length)} question, ${String(Object.keys(F.CHALLENGE_FIXES).length)} challenge and ${String(Object.keys(O.MOBILE_COPY).length)} deck fix(es) current, well formed and served`);
}

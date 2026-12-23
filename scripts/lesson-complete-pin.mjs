#!/usr/bin/env node
// ============================================================================
// LESSON COMPLETE PIN: the end of a lesson is ONE moment, the picture keeps time with its sound, and
// Reduce Motion lands on the end state.
//
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/lesson-complete-pin.mjs              all checks
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/lesson-complete-pin.mjs --unit-only  not lesson.tsx
//   node --import ./scripts/ts-resolve-hooks.mjs scripts/lesson-complete-pin.mjs --selftest   prove each can go red
//
// WHY THIS EXISTS. The done screen has been a stack of seven effects, then Atlas on a beam, and since
// 2026-12-22 a trophy he bursts out of, with a sound mixed to it. Each check is a way it quietly
// goes back or comes apart:
//
//   1. TIMELINE. The words follow the burst, in order, and all of it is over in two seconds. The burst
//      is the scene's own number. Read by RUNNING the PURE region of the component (types stripped by
//      Node), not by regex, so a typo is a number that fails rather than a pattern that still matches.
//   2. SOUND. The file is as long as the scene, and it is the file the finish plays. Picture, taps and words
//      run from the moment the sound is heard, a sound that never starts cannot hold them up, and leaving
//      takes it out.
//   3. SIZE. Every art pixel is a whole number of real ones, the picture covers the screen, and it
//      leaves room for the words on the smallest iPhone.
//   4. ONE MOMENT. The component imports none of the old effect stack and draws exactly one Atlas: the
//      one in the scene.
//   5. MOTION. Nothing here springs or loops: the overshoot belongs to Atlas, inside the scene
//      (AGENTS.md). No hardcoded hex (design rule 8).
//   6. REDUCED MOTION = END STATE. Every shared value starts at its end value under the setting and is
//      set to it in the `if (reduced)` branch; the chips derive from `reduced` directly.
//   7. NOTHING LOST. XP, euphorium and streak all reach a NumberRollup; the title is unchanged.
//   8. LIFECYCLE. Every beat timer is cleared on unmount (Continue can be tapped mid-sequence).
//   9. VOICEOVER. The stage is one stop labelled with the lesson title.
//  10. INTEGRATION. lesson.tsx's DONE block renders <LessonComplete> and none of the old stack, plays no
//      second finish sound, and gets the shader ready before the first note.
// ============================================================================
import { Buffer } from 'node:buffer';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { join } from 'node:path';

import { VICTORY, VICTORY_SIZE, victoryBody } from '../src/lib/voxel/victoryScene.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
// Comments are stripped before any source scan: the component's header NAMES what it replaced in
// order to explain it, and must not trip the scan it is explaining.
const strip = (t) => t
  .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/[^\n]*$/gm, '')
  .replace(/([^:'"`])\/\/[^\n]*$/gm, '$1');

const OLD_STACK = ['Confetti', 'CelebrationRays', 'CelebrationWipe', 'RewardPop', 'PixelBeam', 'PathNode'];
/** Points wide, points tall, pixels a point: SE, 17 Pro, 17 Pro Max, 11 inch iPad. */
const SCREENS = [[375, 667, 2], [402, 874, 3], [440, 956, 3], [834, 1210, 2]];

async function pure(src) {
  const m = /\/\/ PURE:BEGIN[^\n]*\n([\s\S]*?)\/\/ PURE:END/.exec(src);
  if (!m) throw new Error('PURE:BEGIN/PURE:END region not found');
  const js = stripTypeScriptTypes(m[1].replace(/\}\s+as const;/g, '};'));
  return import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
}

async function checkComponent(raw) {
  const f = [];
  const check = (ok, msg) => { if (!ok) f.push(msg); };

  // 1. numbers, by running the code
  let mod;
  try { mod = await pure(raw); } catch (e) { return [`pure region did not run: ${e.message}`]; }
  const B = mod.COMPLETE_BEATS ?? {};
  check(B.pop === VICTORY.pop * 1000, `COMPLETE_BEATS.pop is ${String(B.pop)}, but Atlas leaves the cup at ${String(VICTORY.pop * 1000)} in the scene`);
  check(B.title > B.pop && B.title - B.pop <= 150, `the title comes ${String(B.title - B.pop)}ms after the burst; it should land with it`);
  check(B.chips > B.title && B.line > B.chips, 'the title, the chips and the line are out of order');
  check(B.line <= 2000, `the last beat is at ${String(B.line)}ms; the finish is over in two seconds`);
  check(Math.max(...VICTORY.lands) < VICTORY.pop, 'a block lands after Atlas has left the cup');

  // 3. size
  for (const [w, h, ratio] of SCREENS) {
    const pt = mod.artPoint?.(h, ratio), across = mod.artWidth?.(w, pt);
    const at = `${String(w)}x${String(h)}`;
    check(Number.isInteger(Math.round(pt * ratio * 1e6) / 1e6), `${at}: an art pixel is ${String(pt * ratio)} real pixels, so squares come out uneven`);
    check(across * pt >= w && across % 2 === 0, `${at}: the picture is ${String(across * pt)}pt wide and the screen ${String(w)}`);
    check((VICTORY_SIZE[1] - 2 * mod.BLEED) * pt <= h * 0.32, `${at}: the picture takes ${String(Math.round((VICTORY_SIZE[1] - 2 * mod.BLEED) * pt))}pt of ${String(h)}, leaving too little for the words`);
  }

  // 2. one clock with the sound
  const src = strip(raw);
  check(/const heard = sfxTime\('complete'\);/.test(src) && /born\.current = performance\.now\(\) - into;/.test(src), 'the clock does not start where the sound is');
  check(/heard === 0 && performance\.now\(\) - asked < WAIT_MS/.test(src) && Number(/WAIT_MS = (\d+)/.exec(src)?.[1]) <= 400, 'a sound that never starts holds the finish up');
  check(!/COMPLETE_BEATS\.(title|chips|pop)[,)]/.test(src) && /at \* 1000 - into/.test(src), 'something runs from when the sound was asked for, not from when it began');
  check(victoryBody(Number(/EMPTY = (-[\d.]+)/.exec(src)?.[1])).voxels.length === 0, 'a block hangs in the air while the sound starts');
  check((src.match(/feedback\('lessonComplete'\)/g) ?? []).length === 1, 'the finish sound is asked for more than once');
  check(/performance\.now\(\) - born\.current/.test(src) && /clock=\{clock\}/.test(src), 'the picture is not drawn at the time since the sound started');
  check(/fadeSfx\('complete'\)/.test(src) && (src.match(/\bleave\b/g) ?? []).length >= 3, 'leaving the screen does not take the sound out');
  check(/VICTORY\.lands\.map\([^;]*feedback\('trophyLand'\)/.test(src), 'the blocks land without a tap in the hand');

  // 4. one moment
  for (const name of OLD_STACK) check(!new RegExp(`\\b${name}\\b`).test(src), `lesson-complete.tsx uses ${name}, part of what this moment replaced`);
  check((src.match(/<Atlas[\s/>]/g) ?? []).length === 0, 'lesson-complete.tsx draws a second Atlas; he is already in the scene');
  check((src.match(/<VoxelStage\b/g) ?? []).length === 1 && /scene=\{victoryBody\}/.test(src) && /loose=\{victoryLoose\}/.test(src), 'the stage does not draw the finish scene and its shower');

  // 5. motion + colour
  check(!/withSpring|withRepeat/.test(src), 'lesson-complete.tsx springs or loops something');
  const hex = src.match(/#[0-9A-Fa-f]{6}\b/g) ?? [];
  check(hex.length === 0, `hardcoded hex in lesson-complete.tsx: ${hex.join(', ')}`);
  for (const k of ['pop', 'title', 'chips', 'line']) check(new RegExp(`COMPLETE_BEATS\\.${k}\\b`).test(src), `COMPLETE_BEATS.${k} is declared but nothing on screen runs on it`);

  // 6. reduced motion = end state
  check(/useReducedMotion\(\)/.test(src), 'no useReducedMotion in lesson-complete.tsx');
  const shared = [...src.matchAll(/const (\w+) = useSharedValue\(([^)]*)\)/g)];
  check(shared.length >= 2, `expected the title and chips shared values, found ${String(shared.length)}`);
  const branch = /if \(reduced\) \{([\s\S]*?)return leave;\s*\}/.exec(src)?.[1] ?? '';
  check(branch.length > 0, 'no `if (reduced) { ... return leave; }` branch in the choreography effect');
  for (const [, name, init] of shared) {
    const end = /reduced \? ([^:]+) :/.exec(init)?.[1]?.trim();
    check(end !== undefined, `${name} does not start at its end value under Reduce Motion`);
    check(new RegExp(`${name}\\.set\\(${end ?? '__'}\\)`).test(branch), `the reduced branch does not set ${name} to its end value ${String(end)}`);
  }
  check(/chipsLive\s*=\s*reduced \|\|/.test(src), 'the chips are not live from the first frame under Reduce Motion');

  // 7. nothing lost
  for (const v of ['xp', 'coins', 'streakDays']) check(new RegExp(`<NumberRollup value=\\{${v}\\}`).test(src), `${v} no longer reaches a NumberRollup chip`);
  check(/Lesson complete!/.test(src), 'the "Lesson complete!" title is gone');
  check(/<AtlasSpeech\b/.test(src), 'Atlas\'s closing line is gone');

  // 8. lifecycle: tapping Continue early must not leave taps and state writes behind on a dead screen
  const timers = (src.match(/setTimeout\(/g) ?? []).length;
  const listed = (/\n\s*beats = \[([\s\S]*?)\n\s*\];/.exec(src)?.[1].match(/setTimeout\(/g) ?? []).length;
  check(timers > 0 && timers === listed, `${String(timers - listed)} of ${String(timers)} timers are outside the list that is cleared`);
  check(/beats\.forEach\(clearTimeout\)/.test(src) && /cancelAnimationFrame\(raf\)/.test(src), 'the beat timers are never cleared on unmount');
  check(!/setInterval\(/.test(src), 'lesson-complete.tsx starts an interval');

  // 9. VoiceOver
  check(/<View [^>]*accessible [^>]*accessibilityLabel=\{`\$\{lessonTitle\}, complete`\}/.test(src), 'the stage is not one VoiceOver stop labelled with the lesson title');
  return f;
}

/** 2. the sound file itself. `seconds` is measured, so a file swapped for a short chime is caught. */
function checkSound(sfx, feedbackSrc, seconds) {
  const f = [];
  const file = /\bcomplete: require\('\.\.\/\.\.\/(assets\/sounds\/[^']+)'\)/.exec(strip(sfx))?.[1];
  if (!file || !existsSync(join(ROOT, file))) return ['sfx.ts has no finish sound on disk'];
  const long = seconds ?? Number(/estimated duration: ([\d.]+)/.exec(execFileSync('afinfo', [join(ROOT, file)], { encoding: 'utf8' }))?.[1]);
  if (!(long >= VICTORY.calm && long <= VICTORY.calm + 2)) f.push(`${file} lasts ${String(long)}s; the scene is busy for ${String(VICTORY.calm)}s, so this is not the sound mixed to it`);
  if (!/lessonComplete: \{ s: 'complete' \}/.test(strip(feedbackSrc))) f.push('feedback.ts: lessonComplete does not play the finish sound');
  if (!/warmSfx\(\[[^\]]*'complete'/.test(strip(feedbackSrc))) f.push('feedback.ts: the finish sound is not loaded before it is needed');
  return f;
}

function checkIntegration(lessonRaw) {
  const f = [];
  const src = strip(lessonRaw);
  const start = src.search(/idx === DONE && \(/);
  if (start < 0) return ['lesson.tsx: no `idx === DONE && (` block found; this pin has drifted from the code'];
  const end = src.indexOf('idx === STREAK', start);
  const block = src.slice(start, end < 0 ? undefined : end);
  if (!/<LessonComplete\b/.test(block)) f.push('lesson.tsx DONE block does not render <LessonComplete>');
  for (const name of OLD_STACK) if (new RegExp(`<${name}\\b`).test(block)) f.push(`lesson.tsx DONE block still renders <${name}>`);
  if (/feedback\('lessonComplete'\)/.test(src)) f.push('lesson.tsx plays the finish sound as well, so it starts twice');
  if (!/warmVoxelStage\(\)/.test(src)) f.push('lesson.tsx does not compile the voxel shader early, so the first notes play over nothing');
  return f;
}

const component = read('src/components/lesson-complete.tsx');
const sfx = read('src/lib/sfx.ts'), fb = read('src/lib/feedback.ts');
const mac = process.platform === 'darwin';

if (process.argv.includes('--selftest')) {
  // Each mutation is one real regression shape; each must be caught, and the clean file must pass.
  const mutations = {
    'burst moved off the scene': (s) => s.replace('pop: 1050,', 'pop: 900,'),
    'title late': (s) => s.replace('title: 1120,', 'title: 1470,'),
    'beats reordered': (s) => s.replace('chips: 1480,', 'chips: 1950,'),
    'finish drags on': (s) => s.replace('line: 1900,', 'line: 2600,'),
    'uneven art pixels': (s) => s.replace('Math.max(1, Math.round((screenHeight / 437) * ratio)) / ratio', 'screenHeight / 437'),
    'picture narrower than the phone': (s) => s.replace('2 * Math.ceil(screenWidth / point / 2)', '210'),
    'picture too tall': (s) => s.replace('screenHeight / 437', 'screenHeight / 300'),
    'clock starts when the sound is asked for': (s) => s.replace('performance.now() - into;', 'performance.now();'),
    'a dead sound holds everything up': (s) => s.replace('WAIT_MS = 300', 'WAIT_MS = 4000'),
    'taps ahead of the notes': (s) => s.replace('at * 1000 - into', 'at * 1000'),
    'title ahead of the burst': (s) => s.replace('COMPLETE_BEATS.title - into', 'COMPLETE_BEATS.title'),
    'a block hangs while it waits': (s) => s.replace('EMPTY = -0.24', 'EMPTY = -0.02'),
    'the wait is never cancelled': (s) => s.replace('      cancelAnimationFrame(raf);\n', ''),
    'picture on its own clock': (s) => s.replace('          clock={clock}\n', ''),
    'sound left playing': (s) => s.replace("fadeSfx('complete')", 'undefined'),
    'landings not felt': (s) => s.replace("feedback('trophyLand')", 'undefined'),
    'confetti back': (s) => s.replace('import { AtlasSpeech }', "import { Confetti } from '@/components/confetti';\nimport { AtlasSpeech }"),
    'second Atlas': (s) => s.replace('        <VoxelStage\n', '        <Atlas size={40} />\n        <VoxelStage\n'),
    'shower lost': (s) => s.replace('          loose={victoryLoose}\n', ''),
    'chip springs': (s) => s.replace('withDelay(COMPLETE_BEATS.chips - into, withTiming(1, enter))', 'withDelay(COMPLETE_BEATS.chips - into, withSpring(1))'),
    'hex literal': (s) => s.replace('color: theme.iconLilac', "color: '#D29BF7'"),
    'reduced branch drops a value': (s) => s.replace('      titleIn.set(1);\n', ''),
    'reduced start mid-motion': (s) => s.replace('const titleIn = useSharedValue(reduced ? 1 : 0)', 'const titleIn = useSharedValue(0)'),
    'chips wait under reduced': (s) => s.replace('chipsLive = reduced || chipsTimer', 'chipsLive = chipsTimer'),
    'streak chip lost': (s) => s.replace('<NumberRollup value={streakDays}', '<NumberRollup value={0}'),
    'beat unused': (s) => s.replace('delay={reduced ? 0 : COMPLETE_BEATS.line}', 'delay={0}'),
    'timers not cleared': (s) => s.replace('      beats.forEach(clearTimeout);\n', ''),
    'timer outside the list': (s) => s.replace('      beats = [', '      setTimeout(() => setChipsTimer(true), 10);\n      beats = ['),
    'stage label lost': (s) => s.replace(' accessibilityLabel={`${lessonTitle}, complete`}', ''),
  };
  const bad = [];
  const clean = await checkComponent(component);
  if (clean.length) bad.push(`clean component fails: ${clean.join('; ')}`);
  for (const [name, mutate] of Object.entries(mutations)) {
    const mutated = mutate(component);
    if (mutated === component) { bad.push(`mutation "${name}" no longer applies; update the selftest`); continue; }
    if ((await checkComponent(mutated)).length === 0) bad.push(`mutation "${name}" was NOT caught`);
  }
  const sounds = {
    'a short chime': checkSound(sfx, fb, 0.6),
    'finish event silent': checkSound(sfx, fb.replace("lessonComplete: { s: 'complete' }", "lessonComplete: { h: 'light' }"), 4),
    'sound not loaded early': checkSound(sfx, fb.replace("'wrong', 'complete',", "'wrong',"), 4),
    'file missing': checkSound(sfx.replace('lesson_complete.m4a', 'gone.m4a'), fb, 4),
  };
  for (const [name, found] of Object.entries(sounds)) if (!found.length) bad.push(`sound: "${name}" was NOT caught`);
  const done = (inside, extra = '') => `useEffect(() => { warmLesson(); warmVoxelStage(); }, []); ${extra} x {challengeStage === 'none' && idx === DONE && (${inside})} {idx === STREAK}`;
  const good = '<ScrollView><LessonComplete xp={xp} /></ScrollView>';
  if (checkIntegration(done('<View><Confetti /><Atlas /></View>')).length === 0) bad.push('integration: an old done block with <Confetti> was NOT caught');
  if (checkIntegration(done(good, "feedback('lessonComplete');")).length === 0) bad.push('integration: a second finish sound was NOT caught');
  if (checkIntegration(done(good).replace('warmVoxelStage();', '')).length === 0) bad.push('integration: a cold shader was NOT caught');
  if (checkIntegration(done(good)).length !== 0) bad.push(`integration: a wired done block fails: ${checkIntegration(done(good)).join('; ')}`);
  if (bad.length) {
    console.error(`lesson-complete-pin --selftest FAILED:\n  - ${bad.join('\n  - ')}`);
    process.exit(1);
  }
  console.log(`lesson-complete-pin --selftest ok: ${String(Object.keys(mutations).length)} component, ${String(Object.keys(sounds).length)} sound and 3 integration mutations caught, clean file passes`);
  process.exit(0);
}

// the file's length is read with afinfo, which only a Mac has; elsewhere that one number is taken on trust, and said so
const failures = [...await checkComponent(component), ...checkSound(sfx, fb, mac ? undefined : VICTORY.calm)];
const unit = process.argv.includes('--unit-only');
if (!unit) failures.push(...checkIntegration(read('src/app/lesson.tsx')));
if (failures.length) {
  console.error(`lesson-complete-pin FAILED (${String(failures.length)}):\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}
console.log(`lesson-complete-pin ok: the words follow the burst, one clock with the sound${mac ? '' : ' (its length not measured here)'}, one Atlas, reduced = end state${unit ? ' (integration skipped)' : ', wired into lesson.tsx'}`);

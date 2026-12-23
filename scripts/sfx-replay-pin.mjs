#!/usr/bin/env node
// ============================================================================
// SFX REPLAY PIN: a sound asked for again is heard again.
//
//   node scripts/sfx-replay-pin.mjs [--selftest]
//
// The right-answer chime played every other time, because play() was called before an asynchronous
// rewind had landed (src/lib/sfx-restart.ts has the story). This runs that file against a player that
// behaves like iOS's: play() at the end of a sound stops at once, and a rewind takes a moment and does
// not start anything. It also holds sfx.ts to using it, since one bare seekTo there brings the bug back.
// ============================================================================
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { playFromStart, rewind } from '../src/lib/sfx-restart.ts';

const ROOT = join(import.meta.dirname, '..');
const LONG = 0.5;
const tick = () => new Promise((r) => setTimeout(r, 1));

/** `rewinds`: does the app put it back to the start when it ends? */
function phone(rewinds) {
  const p = {
    currentTime: 0, playing: false, heard: 0,
    play() { if (p.currentTime >= LONG) { p.playing = false; return; } if (!p.playing && p.currentTime === 0) p.heard++; p.playing = true; },
    async seekTo(s) { const was = p.playing; await tick(); p.currentTime = s; if (was && p.playing) p.heard++; },
    finish() { p.currentTime = LONG; p.playing = false; if (rewinds) void rewind(p); },
  };
  return p;
}

/** Five plays, each asked for after the last one ended, or in the middle of it. */
async function heard(play, { rewinds, early }) {
  const p = phone(rewinds);
  for (let i = 0; i < 5; i++) {
    play(p);
    await tick(); await tick(); await tick();
    if (early) { if (p.playing) p.currentTime = LONG / 2; } else { p.finish(); await tick(); await tick(); }
  }
  return p.heard;
}

const CASES = { 'after it ended': { rewinds: true }, 'after it ended, before the rewind': { rewinds: false }, 'in the middle of it': { rewinds: true, early: true } };
async function check(play) {
  const bad = [];
  for (const [name, how] of Object.entries(CASES)) { const n = await heard(play, how); if (n !== 5) bad.push(`asked for five times ${name}, heard ${n}`); }
  return bad;
}
function wired(src) {
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/[^\n]*$/gm, '');
  const bad = [];
  if (!/playFromStart\(p\)/.test(code)) bad.push('sfx.ts does not play through playFromStart');
  if (/\.seekTo\(/.test(code)) bad.push('sfx.ts rewinds by hand; use sfx-restart.ts');
  if (!/didJustFinish\) void rewind\(p\)/.test(code)) bad.push('sfx.ts does not put a sound back to its start when it ends');
  return bad;
}

const sfx = readFileSync(join(ROOT, 'src/lib/sfx.ts'), 'utf8');
if (process.argv.includes('--selftest')) {
  const old = (p) => { void p.seekTo(0); p.play(); };
  const missed = [];
  if (!(await check(old)).length) missed.push('the old way of playing passes');
  if (!(await check((p) => p.play())).length) missed.push('never rewinding passes');
  if (!wired(sfx.replace('playFromStart(p);', 'void p.seekTo(0); p.play();')).length) missed.push('a bare seekTo in sfx.ts passes');
  if (!wired(sfx.replace('didJustFinish', 'isLoaded')).length) missed.push('a sound left at its end passes');
  if (missed.length) { console.error(`sfx-replay-pin --selftest FAILED:\n  ${missed.join('\n  ')}`); process.exit(1); }
  console.log(`sfx-replay-pin --selftest: the old way is caught (${(await check(old)).join('; ')})`);
} else {
  const bad = [...await check(playFromStart), ...wired(sfx)];
  if (bad.length) { console.error(`sfx-replay-pin FAILED:\n  ${bad.join('\n  ')}`); process.exit(1); }
  console.log('sfx-replay-pin: a sound asked for five times is heard five times, ended or not');
}

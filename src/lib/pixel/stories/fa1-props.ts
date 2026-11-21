/**
 * The props of FA1's story ("Which shirt sells best?"), the first Financial Analytics story: Moon Tees on
 * Elm Street after closing, Deon choosing which of his three shirts to print more of, Sid's hunch and
 * Sriyan's sales log. fa1-places.ts draws the places and fa1-story.ts composes both into frames and stills.
 *
 * THE COURSE'S LOOK, THE CAST'S OWN COLOURS. The cast (./cast) is drawn on STORY_PALETTE and stays exactly
 * as every other story draws it. What makes this a Financial Analytics story is the world around them:
 * FA1_PALETTE adds the data works' navy steel (fa-kit FA_STEEL's four tones, under keys no story uses, so
 * a still that stamps a friend into a frame never repaints a key), and the data keeps the kit's order of
 * colours wherever it shows: blue raw records, teal a clean check, gold the decision.
 *
 * THE THREE SHIRTS, told apart by colour and mark everywhere they appear (rail, bar caps, legend, stack):
 *   Moon  white with the Moon Tees gold crescent (IF4's TEE redrawn at rail size), the shop's classic.
 *   Star  gold with a white star: the one that sells, and the decision's colour in the course kit.
 *   Wave  blue with a white wave.
 * None is a friend's colour (Sriyan teal, Sid orchid), so no shirt reads as one friend's pick.
 *
 * BARS ARE DATA GEOMETRY (AGENTS.md): they draw themselves upward from the axis on a monotonic run of
 * frames, never fall, and rest full. Each bar's frames open with blank frames, so bars that share one
 * `play` cue rise one after another without a staggered cue (a `play` actor shows its still until its cue
 * starts, which would flash a full bar first). Heights are to scale: totals 1 px a sale, weekly 2 px.
 *
 * NUMBERS ON ART: none. Every number is a crisp label on the card, never pixels; a "written" number in
 * the log is a pencil mark, not a digit.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { glint as if1Glint, STORY_PALETTE } from './if1-props';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/*
 * The data works' navy (fa-kit FA_STEEL a c e Z) under digit keys, plus one rim step the kit draws with its
 * shared greys. Digits 6 to 9 are free in every story palette (1 to 5 are the fire ramp).
 */
export const FA1_PALETTE: Record<string, string> = {
  ...STORY_PALETTE,
  '6': '#20253A', // steel: walls
  '7': '#151827', // steel in shadow: seams, wainscot, floor
  '8': '#323A57', // steel catching light: trims, lit edges
  '9': '#4B5578', // a rim lit by the window or a lamp
  Z: '#0E1019', // cast shadow, the board's glass
};

export const fspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'fa', 'story'],
  palette: FA1_PALETTE,
  rows,
  ...extra,
});

/* ── the three shirts ──────────────────────────────────────────────────────────────────────────── */

/**
 * Full size on the shop rail, 10x9: a hook on the rod, the shoulders and sleeves, the body lit on its left
 * and shaded on its right, the chest mark. Each is its own drawing, not a recolour, so the marks read.
 */
export const railMoon = fspr('fa1s-rail-moon', [
  '....XX....',
  '.WWw..wwx.',
  'WWwwwwwwwx',
  'Wwwwyywwxx',
  '.WwyGwwwx.',
  '.WwyGwwwx.',
  '.WwwyGwwx.',
  '.Wwwwwwwx.',
  '.xxxxxxxx.',
]);
/** Gold, a white five-point star on the chest. */
export const railStar = fspr('fa1s-rail-star', [
  '....XX....',
  '.yyG..GGg.',
  'yyGGGGGGGg',
  'yGGGGwGGgg',
  '.yGwwwwwg.',
  '.yGGwwwGg.',
  '.yGGwGwGg.',
  '.yGGGGGGg.',
  '.gggggggg.',
]);
/** Blue, a white wave across the chest. */
export const railWave = fspr('fa1s-rail-wave', [
  '....XX....',
  '.BBb..bbu.',
  'BBbbbbbbbu',
  'Bbbbbbbbuu',
  '.Bbwwbbbu.',
  '.Bwbbwbwu.',
  '.Bbbbbwbu.',
  '.Bbbbbbbu.',
  '.uuuuuuuu.',
]);

/** The same three as 6x5 marks: bar caps, the chart's legend, the log's column heads. */
export const MINI_MOON = ['WW..wx', 'Wwwwwx', '.WyGx.', '.Wwwx.', '.xxxx.'];
export const MINI_STAR = ['yG..Gg', 'yGGGGg', '.ywGg.', '.yGGg.', '.gggg.'];
export const MINI_WAVE = ['Bb..bu', 'Bbbbbu', '.Bwbu.', '.Bbbu.', '.uuuu.'];
export const keyMoon = fspr('fa1s-key-moon', MINI_MOON);
export const keyStar = fspr('fa1s-key-star', MINI_STAR);

/* ── the hunch and the log ─────────────────────────────────────────────────────────────────────── */

/**
 * Sid's hunch, 11x9: a thought cloud with the Moon shirt's gold crescent in it, its two trailing puffs
 * leading down to the right, to his head. Lit on its upper left, its underside in shade.
 */
export const bubble = fspr('fa1s-bubble', [
  '..xwwwwwx..',
  '.xwwwwwwwx.',
  'xwwwwyGwwwX',
  'xwwwyGwwwwX',
  'xwwwyGwwwwX',
  '.xwwwyGwwX.',
  '..XXXXXXX..',
  '........xw.',
  '.........xX',
]);

/**
 * Sriyan's sales log held shut, 6x5: a teal cover (teal is his colour) with a cream label, the page
 * edges along the foot. Held just outside a hand, edge to edge, never over a body.
 */
const LOG = ['tTTTTt', 'tTwwTt', 'tTTTTt', 'tTTTTt', 'wwwwxX'];
export const log = fspr('fa1s-log', LOG);
/** The log carried on a walk: two copies of itself, so it takes the walker's clock and 1px arrival bob. */
export const logWalk = fspr('fa1s-log-walk', LOG, { frames: [LOG, LOG], frameMs: 150 });

/**
 * The decision, 8x7: three folded Star shirts stacked on the counter, each lit on its upper left, the
 * top one showing its white star.
 */
export const starStack = fspr('fa1s-star-stack', [
  '.yGGGGg.',
  'yGGwGGGg',
  'gggggggO',
  'yGGGGGGg',
  'gggggggO',
  'yGGGGGGg',
  'OOOOOOOO',
]);

/** One folded Star shirt, 6x4, held just outside Sid's hand in the Financial analytics still: the data's pick. */
export const starHeld = fspr('fa1s-star-held', ['.yGGg.', 'yGwGGg', 'yGGGGg', 'gggggO']);

/** A one-shot glint: IF1's, an empty still, so it leaves nothing behind (an effect may touch a thing). */
export const glint: PixelSprite = { ...if1Glint, id: 'fa1s-glint', name: 'fa1s-glint' };

/* ── the log's four week lines (toggle 1, the log still) ─────────────────────────────────────────── */

/**
 * One week's line, 27x3: a pencil week box, then three pencil numbers under the Moon, Star and Wave
 * columns (marks, not digits). Each week's marks differ, and week 1's Moon number is two marks wide:
 * the 15 that was typed for a 5.
 */
function weekLine(id: string, moonWide: boolean, k: number): PixelSprite {
  // Handwriting at arm's length: a looped stroke per number, never a readable digit.
  const loops = [['.DD.', 'D..D'], ['D..D', '.DD.'], ['DD..', '..DD']];
  const one = (j: number) => ['....', ...loops[(k + j) % 3]];
  const two = ['.DD..D.', 'D..DD.D'];
  const rows = ['XXX', 'XwX', 'XXX'].map((r) => r.padEnd(27, '.'));
  const stamp = (x: number, cells: readonly string[]) => cells.forEach((c, y) => { rows[y] = rows[y].slice(0, x) + c + rows[y].slice(x + c.length); });
  stamp(5, moonWide ? ['.......', ...two] : one(0));
  stamp(13, one(1));
  stamp(21, one(2));
  return fspr(id, rows);
}
export const week1 = weekLine('fa1s-week-1', true, 0);
export const week2 = weekLine('fa1s-week-2', false, 1);
export const week3 = weekLine('fa1s-week-3', false, 2);
export const week4 = weekLine('fa1s-week-4', false, 0);

/* ── bars ──────────────────────────────────────────────────────────────────────────────────────── */

type Ramp = { lit: string; body: string; shade: string };
const RAMP = {
  moon: { lit: 'W', body: 'w', shade: 'x' },
  star: { lit: 'y', body: 'G', shade: 'g' },
  wave: { lit: 'B', body: 'b', shade: 'u' },
} satisfies Record<string, Ramp>;

/** A solid bar `w` wide and `h` tall: lit left column, body, shaded right column, a lit top. */
function barRows(w: number, h: number, r: Ramp): string[] {
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => (x === 0 || y === 0 ? r.lit : x === w - 1 ? r.shade : r.body)).join(''));
}

/**
 * A Moon bar with a typo in it, `w` wide: the real `realH` rows in the Moon's white, and on top the
 * `extraH` rows the typo added, hatched in amber (a warning, never red: CONSTITUTION 5 colours).
 */
function typoRows(w: number, realH: number, extraH: number): string[] {
  const extra = Array.from({ length: extraH }, (_, y) => Array.from({ length: w }, (_, x) => (x === 0 || y === 0 ? '5' : (x + y) % 3 === 0 ? '3' : '4')).join(''));
  return [...extra, ...barRows(w, realH, RAMP.moon)];
}

/**
 * Frames that draw `full` upward: `lead` blank frames, then `steps` frames each keeping more of the
 * bottom rows, the last the whole picture (the still). Monotonic: a frame never shows less than the last.
 */
function rising(full: readonly string[], lead: number, steps: number): string[][] {
  const h = full.length;
  const blank = full.map((r) => '.'.repeat(r.length));
  const grow = Array.from({ length: steps }, (_, k) => {
    const keep = Math.ceil((h * (k + 1)) / steps);
    return full.map((r, y) => (y >= h - keep ? r : '.'.repeat(r.length)));
  });
  return [...Array.from({ length: lead }, () => blank), ...grow];
}
const BAR_MS = 70;
/** Blank frames before a bar rises: past the 260ms fade of what the last chart left (4 x 70ms = 280ms). */
const LEAD = 4;

/** A total bar, 8 wide, `h` px for `h` sales, with its shirt's mark as a cap (6x5, centred, one row up). */
function totalBar(id: string, h: number, r: Ramp, cap: readonly string[], lead: number): PixelSprite {
  const top = [...cap.map((c) => `.${c}.`), '........'];
  const body = barRows(8, h, r);
  const hidden = top.map(() => '........');
  // The bar rises with its cap hidden, then the cap lands whole on the last frame (never a sliver of shirt).
  const frames = [...rising(body, lead, 5).map((f) => [...hidden, ...f]), [...top, ...body]];
  return fspr(id, [...top, ...body], { frames, frameMs: BAR_MS });
}
/** Story beat 4 and the Analyze state: 14, 20 and 12 sales, rising left to right. */
export const barMoon = totalBar('fa1s-bar-moon', 14, RAMP.moon, MINI_MOON, LEAD);
export const barStar = totalBar('fa1s-bar-star', 20, RAMP.star, MINI_STAR, LEAD + 3);
export const barWave = totalBar('fa1s-bar-wave', 12, RAMP.wave, MINI_WAVE, LEAD + 6);
/** The still "Why clean first?": the Moon total with the typo in (24): its real 14, and 10 typed extra. */
export const barMoonTypo = fspr('fa1s-bar-moon-typo', [...MINI_MOON.map((c) => `.${c}.`), '........', ...typoRows(8, 14, 10)]);

/** A weekly bar, 6 wide, 2 px a sale, on a canvas `tall` rows high so bars of one chart share a top-left row. */
function weekBar(id: string, tall: number, body: readonly string[], lead: number, animate = true): PixelSprite {
  const pad = Array.from({ length: tall - body.length }, () => '......');
  const full = [...pad, ...body];
  return fspr(id, full, animate ? { frames: rising(body, lead, 4).map((f) => [...pad, ...f]), frameMs: BAR_MS } : {});
}
const weekly = (sales: number, r: Ramp) => barRows(6, sales * 2, r);
/*
 * The Moon shirt's weeks as first typed (15, 4, 3, 2) and its week 1 fixed (5). The typo bar and its fix
 * share one 30-row canvas so the `ghost` crossfade between them happens on the same axis.
 */
export const WEEK_TALL = 30;
export const wkM1 = weekBar('fa1s-wk-m1', WEEK_TALL, typoRows(6, 10, 20), LEAD);
export const wkM1Fix = weekBar('fa1s-wk-m1-fix', WEEK_TALL, weekly(5, RAMP.moon), 0, false);
export const wkM2 = weekBar('fa1s-wk-m2', 8, weekly(4, RAMP.moon), LEAD + 2);
export const wkM3 = weekBar('fa1s-wk-m3', 6, weekly(3, RAMP.moon), LEAD + 4);
export const wkM4 = weekBar('fa1s-wk-m4', 4, weekly(2, RAMP.moon), LEAD + 6);
/** The Star shirt's weeks, 2, 4, 6 and 8. */
export const wkS1 = weekBar('fa1s-wk-s1', 4, weekly(2, RAMP.star), LEAD);
export const wkS2 = weekBar('fa1s-wk-s2', 8, weekly(4, RAMP.star), LEAD + 2);
export const wkS3 = weekBar('fa1s-wk-s3', 12, weekly(6, RAMP.star), LEAD + 4);
export const wkS4 = weekBar('fa1s-wk-s4', 16, weekly(8, RAMP.star), LEAD + 6);

/** The model's guess for next week, 10 sales: a dashed gold outline, 6x20. A guess is drawn, never filled. */
const DASHED = Array.from({ length: 20 }, (_, y) => Array.from({ length: 6 }, (_, x) => ((y === 0 || x === 0 || x === 5) && (x + y) % 2 === 0 ? 'G' : '.')).join(''));
export const wkGuess = fspr('fa1s-wk-guess', DASHED);
/**
 * The still "A guess, not a promise": the same outline, and inside it a solid Star bar for what really sold
 * (6), shorter than week 4: the pattern broke, and the gap under the dashed top is the miss.
 */
export const wkMiss = fspr('fa1s-wk-miss', DASHED.map((row, y) => (y >= 8 ? [...row].map((_, x) => (x === 0 || y === 8 ? 'y' : x === 5 ? 'g' : 'G')).join('') : row)));

/** Cleaned: a teal check, 6x5 (teal is the course's clean colour), lit on its long stroke. */
export const check = fspr('fa1s-check', ['.....T', '....Tt', 'T..Tt.', 'tTTt..', '.tt...']);
/** Not checked yet: an amber mark, 2x7, over the typo's bar in the still. */
export const mark = fspr('fa1s-mark', ['54', '43', '43', '43', '..', '43', '33']);

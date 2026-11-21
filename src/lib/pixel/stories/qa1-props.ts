/**
 * The props of QA1's story ("Shirts for Saturday"), the first Quantitative Analysis story: Deon has to pick
 * how many shirts Moon Tees prints for Saturday, Sid goes with his gut (30) and Sriyan brings the sales of the
 * last 10 Saturdays. qa1-places.ts draws the places and qa1-story.ts composes both into frames and stills.
 *
 * THE COURSE'S LOOK, THE CAST'S OWN COLOURS. The cast (./cast) is drawn on STORY_PALETTE and stays exactly as
 * every other story draws it. What makes this a Quantitative Analysis story is the chalkboard: the kit's own
 * qaChalkboard (gold frame, teal slate), where the math is drawn LITERALLY in chalk, as the course opener's
 * board is. Every prop here is on STORY_PALETTE and uses no key the shop's palette (cf1-props CF1_PALETTE)
 * or the kit's (QA_PALETTE, which adds only Z) paints another way, so any of them stamps into any frame's
 * still without an ifCompose clash.
 *
 * CHALK COLOURS KEEP ONE MEANING EACH, on every screen that shows them:
 *   white chalk    a past Saturday's sales (a bar), the axes.
 *   orchid dashed  Sid's guess (orchid is Sid's colour in every story).
 *   gold dashed    the average; gold solid, with the gold dial on the axis, a rule being tested.
 *   amber hatch    shirts a rule would have run out of (a warning, never red: CONSTITUTION 5 colours).
 *   dotted chalk   shirts printed and left unsold.
 *   dashed outline something that has not happened yet (the next Saturday). A guess is drawn, never filled.
 *
 * BARS ARE DATA GEOMETRY (AGENTS.md): to scale (1 px a shirt, foot on the x axis), they draw themselves upward
 * on a monotonic run of frames, never fall, and rest full. Each bar's frames open with blank frames, so bars
 * that share one cue rise one after another (fa1-props.ts `rising`, the same rule).
 *
 * NUMBERS ON ART: none. Every number is a crisp label or a caption, never pixel digits. A tally mark is a
 * pencil stroke, not a digit.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { log as fa1Log } from './fa1-props';
import { box, glint as if1Glint, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── the chart's grid (qa1-places.ts draws the board around it) ────────────────────────────────────────── */

/** The x axis row: a bar of `s` shirts fills rows 40 - s to 39. */
export const AXIS_Y = 40;
/** The y axis column; lines start one pixel right of it. */
export const AXIS_X = 8;
/** Saturday bar i's left edge: 3 wide, 2 apart, so ten bars span x 10..57. */
export const barX = (i: number) => 10 + 5 * i;
export const BAR_W = 3;
/** A chart line's left edge and width: x 9..58, from the y axis to past the last bar. */
export const LINE_X = 9;
export const LINE_W = 50;
/** The scene row a count of `s` shirts reaches: the line for a rule of `s`, or the top of a bar of `s`. */
export const rowOf = (s: number) => AXIS_Y - s;

/*
 * THE TEN SATURDAYS (Example numbers, qa1.ts): 10, 13, 9, 15, 11, 17, 12, 14, 8 and 11 shirts. Sum 120,
 * average 12, fewest 8 (bar 8), most 17 (bar 5). The lesson data imports these, so a picture and a caption can
 * never disagree about a Saturday.
 */
export const SATURDAYS = [10, 13, 9, 15, 11, 17, 12, 14, 8, 11] as const;
export const FEWEST_AT = SATURDAYS.indexOf(Math.min(...SATURDAYS) as (typeof SATURDAYS)[number]);
export const MOST_AT = SATURDAYS.indexOf(Math.max(...SATURDAYS) as (typeof SATURDAYS)[number]);

/* ── small builders ────────────────────────────────────────────────────────────────────────────────────── */

type Ramp = { lit: string; body: string; shade: string };
const CHALK: Ramp = { lit: 'W', body: 'w', shade: 'x' };
const GOLD: Ramp = { lit: 'y', body: 'G', shade: 'g' };
const BLUE: Ramp = { lit: 'B', body: 'b', shade: 'u' };
const TEAL: Ramp = { lit: 'T', body: 'T', shade: 't' };

/** A solid bar `w` wide and `h` tall: a lit top and left column, the body, a shaded right column. */
function barRows(w: number, h: number, r: Ramp): string[] {
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => (y === 0 || x === 0 ? r.lit : x === w - 1 ? r.shade : r.body)).join(''));
}

/**
 * Frames that draw `full` upward: `lead` blank frames, then `steps` frames each keeping more of the bottom rows,
 * the last the whole picture (the still). Monotonic: a frame never shows less than the one before.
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
/** Blank frames before bar 0 rises (past a 260ms fade of what the last picture left), then 2 more per bar. */
const LEAD = 4;
const LEAD_STEP = 2;
const RISE_STEPS = 4;

/* ── the ten Saturdays ─────────────────────────────────────────────────────────────────────────────────── */

/** Saturday bar i in chalk, rising on its own beat: the rows its still shows are the ones baked into `board`. */
export const satBarRows = (i: number): string[] => barRows(BAR_W, SATURDAYS[i], CHALK);
export const satBars: PixelSprite[] = SATURDAYS.map((_, i) =>
  spr(`qa1s-sat-${String(i)}`, satBarRows(i), { frames: rising(satBarRows(i), LEAD + LEAD_STEP * i, RISE_STEPS), frameMs: BAR_MS }),
);
/** The fewest and the most, re-chalked in gold over their white bars (the Range state and its still). */
export const barLow = spr('qa1s-bar-low', barRows(BAR_W, SATURDAYS[FEWEST_AT], GOLD));
export const barHigh = spr('qa1s-bar-high', barRows(BAR_W, SATURDAYS[MOST_AT], GOLD));

/* ── lines on the board ────────────────────────────────────────────────────────────────────────────────── */

/** A one-row dashed line `w` wide: `on` pixels of `ch`, then a gap, ending on a drawn pixel. */
function dashed(w: number, ch: string, on = 2, off = 1): string {
  const row = Array.from({ length: w }, (_, x) => (x % (on + off) < on ? ch : '.'));
  row[w - 1] = ch;
  return row.join('');
}
/** Sid's guess, 30 shirts: orchid, dashed (a guess), two rows thick so it reads as the beat's big moment. */
export const sidLine = spr('qa1s-sid-line', [dashed(LINE_W, 'q'), dashed(LINE_W, 'P')]);
/** The average, 12: gold, dashed (a measure, not a rule), across the whole chart. */
export const avgLine = spr('qa1s-avg-line', [dashed(LINE_W, 'G')]);

/**
 * A rule tested on the ten Saturdays (screen 5): one picture per rule, its solid gold line at the rule's row,
 * every bar that rises past it capped in amber where it ran out, and the gap between a shorter bar and the
 * line dotted in chalk: shirts printed and left unsold. One sprite, so its line, caps and dots can never
 * collide with each other; the next rule's picture fades in only once this one has gone (qa1.ts).
 * Returned with the scene row its top-left sits on.
 */
function ruleRows(print: number): { rows: string[]; top: number } {
  const top = Math.min(rowOf(print), ...SATURDAYS.map((s) => rowOf(s)));
  const bottom = Math.max(rowOf(print), ...SATURDAYS.filter((s) => s < print).map((s) => rowOf(s) - 1));
  const g: Grid = grid(LINE_W, bottom - top + 1);
  const line = rowOf(print) - top;
  SATURDAYS.forEach((s, i) => {
    const x0 = barX(i) - LINE_X;
    if (s > print) {
      // Ran out: the bar's rows above the line, hatched in strong amber (a pale cap read as more chalk).
      for (let y = rowOf(s); y < rowOf(print); y++) for (let x = 0; x < BAR_W; x++) {
        const yy = y - rowOf(s);
        put(g, x0 + x, y - top, yy === 0 ? '4' : (x + yy) % 2 === 0 ? '3' : '4');
      }
    } else if (s < print) {
      // Left unsold: the column between the line and the bar's top, dotted chalk on its two edges.
      for (let y = rowOf(print) + 1; y < rowOf(s); y++) if ((y - rowOf(print)) % 2 === 1) {
        put(g, x0, y - top, 'x');
        put(g, x0 + BAR_W - 1, y - top, 'X');
      }
    }
  });
  for (let x = 0; x < LINE_W; x++) put(g, x, line, x === 0 ? 'y' : 'G');
  return { rows: rowsOf(g), top };
}
const RULE_30 = ruleRows(30);
const RULE_12 = ruleRows(12);
const RULE_15 = ruleRows(15);
export const rule30 = spr('qa1s-rule-30', RULE_30.rows);
export const rule12 = spr('qa1s-rule-12', RULE_12.rows);
export const rule15 = spr('qa1s-rule-15', RULE_15.rows);
/** Where each rule's picture rests (its line spans the chart from LINE_X). */
export const RULE_TOP = { 30: RULE_30.top, 12: RULE_12.top, 15: RULE_15.top } as const;

/** The dial on the y axis, 3x5, pointing at the rule's row from the left: it slides when a chip is tapped. */
export const dial = spr('qa1s-dial', ['G..', 'yG.', 'yyG', 'yG.', 'G..']);
/** The dial's top-left for a rule of `s` shirts: its point is on the line's row. */
export const dialAt = (s: number) => ({ x: 5, y: rowOf(s) - 2 });

/* ── the next Saturday (board-next, screens 5 and 7) ───────────────────────────────────────────────────── */

/** The next Saturday's column on board-next: 7 wide, right of the dashed divider (5 left no room for a readable mark). */
export const NEXT_X = 63;
export const NEXT_W = 7;

/** A dashed outline `w` x `h` in `ch`, every other pixel round its edge: something that has not happened. */
function outline(w: number, h: number, ch: string): string[] {
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => ((y === 0 || y === h - 1 || x === 0 || x === w - 1) && (x + y) % 2 === 0 ? ch : '.')).join(''),
  );
}
/**
 * The model's guess for the next Saturday: a dashed gold box from the fewest (8) to the most (17) the ten
 * Saturdays sold, with a faint gold dot down its middle where most of them fell.
 */
const RANGE_H = Math.max(...SATURDAYS) - Math.min(...SATURDAYS) + 1;
export const nextRange = spr('qa1s-next-range', outline(NEXT_W, RANGE_H, 'G').map((r, y) => (y > 0 && y < RANGE_H - 1 && y % 2 === 1 ? `${r.slice(0, 3)}g${r.slice(4)}` : r)));
export const NEXT_RANGE_AT = { x: NEXT_X, y: rowOf(Math.max(...SATURDAYS)) } as const;
/**
 * A street fair: a tall dashed amber bar from the axis up past every Saturday (32 rows, about twice the most),
 * hatched faintly inside. What the model never saw. Not a number: it carries no label figure.
 */
const FAIR_H = 32;
const FAIR_ROWS = outline(NEXT_W, FAIR_H, '4').map((r, y) => [...r].map((c, x) => (c === '.' && x > 0 && x < NEXT_W - 1 && y > 0 && y < FAIR_H - 1 && (x + y) % 4 === 0 ? '3' : c)).join(''));
/** It shoots up from the axis when its chip is tapped (a short lead, then six growing frames). */
export const nextFair = spr('qa1s-next-fair', FAIR_ROWS, { frames: rising(FAIR_ROWS, 3, 6), frameMs: BAR_MS });
export const NEXT_FAIR_AT = { x: NEXT_X, y: AXIS_Y - FAIR_H } as const;
/** Not happened yet: a dashed chalk outline as tall as a usual Saturday, a chalk question mark inside it. */
const UNKNOWN_H = 14;
/** A chalk question mark, 5x7. */
const ASK = ['.www.', 'w...w', '....w', '...w.', '..w..', '.....', '..w..'];
export const nextUnknown = spr('qa1s-next-unknown', outline(NEXT_W, UNKNOWN_H, 'x').map((r, y) => (y >= 3 && y < 3 + ASK.length ? `${r[0]}${ASK[y - 3]}${r[NEXT_W - 1]}` : r)));
export const NEXT_UNKNOWN_AT = { x: NEXT_X, y: AXIS_Y - UNKNOWN_H } as const;

/* ── practice charts (question scenes) ─────────────────────────────────────────────────────────────────── */

/**
 * Practice 10: a bakery's 7 days (9, 14, 10, 13, 8, 11, 15 muffins) in the same colours screen 5 taught: each
 * day's sales a white chalk bar, the rule being tested ("bake 12") a solid gold line lit at its left end. One
 * sprite: the line is part of the picture, so nothing collides. Returned with its top-left; qa1.ts states the
 * same numbers in the question, and `board-bakery` puts the axis ticks under these bars (BAKERY_TICKS).
 */
export const BAKERY = [9, 14, 10, 13, 8, 11, 15] as const;
export const BAKERY_RULE = 12;
const BAKERY_X0 = 21;
export const bakery = spr('qa1s-bakery', (() => {
  const tall = Math.max(...BAKERY);
  const w = BAKERY.length * 5 + 1;
  const g = grid(w, tall);
  BAKERY.forEach((s, i) => stampRows(g, barRows(BAR_W, s, CHALK), 1 + 5 * i, tall - s));
  const line = tall - BAKERY_RULE;
  for (let x = 0; x < w; x++) put(g, x, line, x === 0 ? 'y' : 'G');
  return rowsOf(g);
})());
export const BAKERY_AT = { x: BAKERY_X0 - 1, y: AXIS_Y - Math.max(...BAKERY) } as const;
/** The x of each bakery bar's middle column: board-bakery's axis ticks. */
export const BAKERY_TICKS: readonly number[] = BAKERY.map((_, i) => BAKERY_X0 + 5 * i + 1);

/** Screen 4: the hoodies Moon Tees sold on 4 Saturdays. The log's tally marks and the question share them. */
export const HOODIES = [4, 6, 5, 9] as const;

/**
 * Practice 11: two stands that both average 20 a day, drawn half size (1 px for 2 sales) on their own little
 * baselines, with a chalk A and B under them. Stand A: 18, 22, 20, 22, 18 (steady). Stand B: 6, 34, 14, 30, 16
 * (jumpy). Both sum to 100 over 5 days.
 */
export const STAND_A = [18, 22, 20, 22, 18] as const;
export const STAND_B = [6, 34, 14, 30, 16] as const;
const LETTER: Record<'A' | 'B', string[]> = { A: ['.w.', 'w.w', 'www', 'w.w', 'w.w'], B: ['ww.', 'w.w', 'ww.', 'w.w', 'ww.'] };
function standChart(days: readonly number[], ramp: Ramp, letter: 'A' | 'B'): string[] {
  const tall = Math.max(...days) / 2;
  const w = days.length * 5 - 2;
  const g = grid(w + 2, tall + 8);
  days.forEach((s, i) => stampRows(g, barRows(BAR_W, s / 2, ramp), 1 + 5 * i, tall - s / 2));
  box(g, 0, tall, w + 2, 1, 'x');
  stampRows(g, LETTER[letter], Math.floor((w + 2) / 2) - 1, tall + 2);
  return rowsOf(g);
}
export const standA = spr('qa1s-stand-a', standChart(STAND_A, BLUE, 'A'));
export const standB = spr('qa1s-stand-b', standChart(STAND_B, TEAL, 'B'));
/** Both charts' baselines on row 34, A on the left, B on the right, clear of the slate's 2px feather. */
export const STAND_A_AT = { x: 12, y: 34 - Math.max(...STAND_A) / 2 } as const;
export const STAND_B_AT = { x: 46, y: 34 - Math.max(...STAND_B) / 2 } as const;

/* ── the shop's things ─────────────────────────────────────────────────────────────────────────────────── */

/** Sriyan's teal sales log, fa1's drawing (the log he keeps in every story), on this story's palette. */
export const log = spr('qa1s-log', fa1Log.rows);
/** The log carried on a walk: two copies of itself, so it rides the walker's clock and 1px arrival bob. */
export const logWalk = spr('qa1s-log-walk', fa1Log.rows, { frames: [fa1Log.rows, fa1Log.rows], frameMs: 150 });

/**
 * Sid's gut feeling, 13x10: a thought cloud holding a tall tower of folded shirts in his orchid (lots of
 * them), its two trailing puffs leading down to the right, to his head. Lit on its upper left, its underside
 * in shade. (A wide gold pile in the first draft read as pancakes; a wide orchid one as a dome.)
 */
export const bubble = spr('qa1s-bubble', [
  '...xwwwwwx...',
  '..xwwqqqPwwx.',
  '.xwwwPPPpwwwx',
  'xwwwwqqqPwwwX',
  'xwwwwPPPpwwwX',
  'xwwwwqqqPwwwX',
  '.xwwwPPPpwwX.',
  '..XXXXXXXXX..',
  '.........xw..',
  '..........xX.',
]);

/** Folded shirts on the counter, 8x7: three layers, each lit on its top and left. */
const PILE = (top: string, mid: string, low: string) => [`.${top.slice(1, 7)}.`, top, 'xxxxxxxX', mid, 'xxxxxxxX', low, 'XXXXXXXX'];
/** Blank shirts waiting to be printed: plain white. */
export const blanks = spr('qa1s-blanks', PILE('wwwwwwwx', 'wwwwwwwx', 'wwwwwwwx'));
/** The same pile printed: the Moon Tees gold crescent on the top shirt, a gold edge on each one under it. */
export const printed = spr('qa1s-printed', ['.wwyywx.', 'wwyGwwwx', 'xxxxxxxX', 'wwwwwGwx', 'xxxxxxxX', 'wwwwwGwx', 'XXXXXXXX']);
/** Blue hoodies on the counter (screen 4's scene): a hood's dark opening and two drawstrings on top. */
export const hoodies = spr('qa1s-hoodies', ['.BbuubB.', 'BbbwbwbB', 'uuuuuuuu', 'Bbbbbbbu', 'uuuuuuuu', 'Bbbbbbbu', 'uuuuuuuu']);

/** A one-shot glint: IF1's, an empty still, so it leaves nothing behind (an effect may touch a thing). */
export const glint: PixelSprite = { ...if1Glint, id: 'qa1s-glint', name: 'qa1s-glint' };

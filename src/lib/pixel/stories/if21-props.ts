/**
 * The props of IF21's pictures ("When to reset?", the short lesson after lesson 19's "Deon's hot stock" and
 * lesson 20's fees), drawn in the IF4, IF8 and IF9 story style: STORY_PALETTE keys, light from the left,
 * outlines in the deep steps (never K on the dark canvas). if21-story.ts composes them over IF8's Friday
 * frame and IF8's bare cork board.
 *
 * WHAT EACH PROP SAYS, so a learner can follow the pictures with the captions off:
 *   bar-*      Deon's mix as one bar: orchid for stocks on the left, teal for bonds on the right (the
 *              colours IF4 gave owning and lending, and IF9's mix bar and board chips). The bar is the WHOLE
 *              mix, 40 pixels wide, so each pixel is 2.5% and the orchid part's width is honest: 20 is half,
 *              23 is 57%, 25 is 63% (62.5, "about 63%"), 26 is 65%, 28 is 70%. Stamped whole, never grown (AGENTS.md):
 *              a reset is one bar crossfading into another.
 *   limits     a white bracket over the bar whose two legs stand over its 40% and 60% columns (16 and 24):
 *              the limits picked ahead of time. Inside the bracket is "leave it alone"; an orchid edge past
 *              the right leg is "past the limit".
 *   cal-once   IF8's Friday calendar (a month on the wall, a dot for each day), with ONE gold day: a reset
 *              on a date picked ahead of time, once a year.
 *   cal-daily  the same calendar with EVERY day gold: a reset every time prices move.
 *   fees       a pile of IF4's edge-on gold coins, IF20's fee stacks: what many trades can cost.
 *   plan-line  a dotted white line down the middle of two bars: where half and half was (the `run` still).
 *
 * NUMBERS ON ART: none. A percent is a caption or a crisp label, never pixels.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and the
 * lesson data (native-lessons/if21.ts) places every prop by these sizes: every bar is 40x5, the bracket 9x4,
 * a calendar 15x15, the fees 6x8.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr } from './if1-props';

/* ── the mix bar (40x5): the whole mix, orchid stocks then teal bonds ─────────────────────────────── */

/** The bar's width in pixels: the whole mix. One pixel is 2.5%. */
export const BAR_W = 40;
const fill = (n: number, ch: string) => ch.repeat(Math.max(0, n));

/** One part of the bar, `w` wide: a lit top row, three base rows and a shaded foot, its right edge in shade. */
function part(w: number, [lit, base, shade]: readonly [string, string, string]): string[] {
  return [
    `${fill(w - 1, lit)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    fill(w, shade),
  ];
}
/** IF9's stock and bond colours: orchid (lit Q, base q, shade P) and teal (lit m, base T, shade t). */
const STOCKS: readonly [string, string, string] = ['Q', 'q', 'P'];
const BONDS: readonly [string, string, string] = ['m', 'T', 't'];

/** A mix with `stockPx` of its 40 pixels in stocks: the orchid part, then the teal part, edge to edge. */
function mixBar(id: string, stockPx: number): PixelSprite {
  const a = part(stockPx, STOCKS);
  const b = part(BAR_W - stockPx, BONDS);
  return spr(id, a.map((row, y) => `${row}${b[y] ?? ''}`));
}
/** Half and half: Deon's plan (IF9's). */
export const bar50 = mixBar('if21s-bar-50', 20);
/** 57% stocks: a little over plan, inside the limits (practice 1). 22.8 pixels, drawn as 23. */
export const bar57 = mixBar('if21s-bar-57', 23);
/** About 63% stocks: the real run's end (2019 to 2021). 25.2 pixels, drawn as 25. */
export const bar63 = mixBar('if21s-bar-63', 25);
/** 65% stocks: past a 60% limit, as practice 2 states it. */
export const bar65 = mixBar('if21s-bar-65', 26);
/**
 * 70% stocks: Deon's tilted mix in the story and the toggle, where no number is said. Four pixels past the
 * bracket's right leg, so "past the limit" reads at phone scale (26 pixels, two past, was a near miss).
 */
export const bar70 = mixBar('if21s-bar-70', 28);

/* ── the limits (9x4): a bracket whose legs stand over the bar's 40% and 60% columns ──────────────── */

/** Where the bracket's left leg stands, in bar columns: 16 of 40 is 40%; the right leg, 24, is 60%. */
export const LIMIT_COL = 16;
/**
 * White, its right leg and top end in light grey (the lamp is on the left). Legs three rows long, so at phone
 * scale the bracket reads as two posts marking a zone over the bar, not a handle (rendered 2026-10-21).
 */
export const limits = spr('if21s-limits', ['wwwwwwwwx', 'w.......x', 'w.......x', 'w.......x']);

/* ── the calendars (15x15): IF8's Friday calendar, with the reset days in gold ─────────────────────── */

/**
 * IF8's calendar shape (if8-places.ts `calendar`): two rings over a binding, a white page, a dark line for
 * the month's name, then seven days across and four weeks down, every day a grey dot. `gold` picks the days
 * drawn gold, the reset days. No digits: a dot is a day, not a count. Never red.
 */
function calendar(id: string, gold: (day: number, week: number) => boolean): PixelSprite {
  const g = grid(15, 15);
  for (const rx of [3, 11]) {
    put(g, rx, 0, 'x');
    put(g, rx, 1, 'X');
  }
  box(g, 0, 2, 15, 1, 'x');
  box(g, 0, 3, 15, 1, 'X');
  put(g, 14, 2, 'X');
  put(g, 14, 3, 'D');
  box(g, 0, 4, 14, 10, 'w');
  box(g, 14, 4, 1, 11, 'x');
  box(g, 0, 14, 15, 1, 'x');
  box(g, 4, 5, 6, 1, 'X');
  for (let week = 0; week < 4; week += 1) for (let day = 0; day < 7; day += 1) put(g, 1 + day * 2, 7 + week * 2, gold(day, week) ? 'G' : 'x');
  return spr(id, rowsOf(g));
}
/** One gold day, the first of the month: a reset on a date, like every January. */
export const calOnce = (() => {
  const s = calendar('if21s-cal-once', (day, week) => day === 0 && week === 0);
  // The one day is drawn 2x2 (lit on its upper left), so it reads as THE day at phone scale, not a speck.
  const rows = s.rows.map((r) => [...r]);
  const set = (x: number, y: number, c: string) => {
    const line = rows[y];
    if (line) line[x] = c;
  };
  set(1, 7, 'y');
  set(2, 7, 'G');
  set(1, 8, 'G');
  set(2, 8, 'g');
  return { ...s, rows: rows.map((r) => r.join('')) };
})();
/** Every day gold: a reset every time prices move. */
export const calDaily = calendar('if21s-cal-daily', () => true);

/* ── fees (6x8): four of IF4's edge-on gold coins, IF20's fee stacks ──────────────────────────────── */

const EDGE_A = ['.yyGg.', 'OGggOO'];
const EDGE_B = ['.yGGg.', 'OGgggO'];
/** What many trades can cost: four coins, every other one a hair to the left (IF20's stacks). */
export const fees = spr('if21s-fees', [...EDGE_A, ...EDGE_B, ...EDGE_A, ...EDGE_B]);

/* ── the real run's still: where half and half was ─────────────────────────────────────────────────── */

/** A dotted white line, 1x7: dropped between two stacked bars at the half mark. */
export const planLine = spr('if21s-plan-line', ['x', '.', 'x', '.', 'x', '.', 'x']);

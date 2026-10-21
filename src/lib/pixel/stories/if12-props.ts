/**
 * The props of IF12's pictures ("Sid's order for Monday", the short lesson after IF11's "Sid's fund chart"),
 * drawn in IF11's style on IF11's phone close-up: STORY_PALETTE keys, light from the left, outlines in the
 * deep steps. if12-story.ts lays them on the phone's screen (x 9..52, the chart area from row 18).
 *
 * ONE DAY, TWO ORDERS. Monday's candle (IF11's mark: a thin line from the day's highest price to its lowest,
 * a box from its first price to its last, green when it closed higher) with an order drawn on it:
 *   - the market order: only the open, a white tick across where the box will be (IF11's state 1), because
 *     Sid's order went through as the market opened, before the rest of the day existed;
 *   - a limit order: a gold dashed line at its price, the way a trading app draws a waiting order on a
 *     chart. If the day's thin line reaches the line, the price got there; if the line sits under the thin
 *     line's end, it never did. Gold, never green or red, which are the candle's own colours here.
 * The candle and its line are ONE sprite, so nothing is two actors overlapping (story-motion-pin).
 *
 * DRAWN FROM PRICES, NEVER BY HAND. Monday's open, high, low and close and both limit prices are the lesson
 * data's example figures (MONDAY, LIMIT_HIT, LIMIT_MISS there); one function turns prices into rows, so the
 * labels at their price levels and the lines always agree. No price is drawn: every figure is a label pill.
 *
 * WHAT CHANGES IS A NEW ACTOR AT THE SAME SPOT (IF5's toggle rule): the open tick, then the candle with the
 * line at $48, then with the line at $46, every one 13 x 31 with the candle in the same columns, so a chip
 * change crossfades in place.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { grid, put, rowsOf, spr, type Grid } from './if1-props';

/* ── a candle from four prices (IF11's drawing, the same steps) ───────────────────────────────── */

/** A day's four prices: the open, the high, the low and the close. */
export interface Day {
  o: number;
  h: number;
  l: number;
  c: number;
}

/** Light, base and deep steps of a candle colour, lit from the upper left. */
type Ramp = readonly [lit: string, base: string, deep: string];
const GREEN: Ramp = ['m', 'N', 'n'];
const RED: Ramp = ['s', 'R', 'r'];
/** A day whose colour is the question: IF11's muted greys. */
const MUTED: Ramp = ['x', 'X', 'D'];

/**
 * One candle: its thin line one pixel wide in the body's base colour, its box `w` wide (odd, so the line is
 * centred), a lit left column and top row, a deep right column and bottom row. `row(price)` maps a price to
 * a grid row (higher prices, lower rows).
 */
function drawCandle(g: Grid, x0: number, row: (p: number) => number, d: Day, w: number, ramp: Ramp | null = null): void {
  const [lit, base, deep] = ramp ?? (d.c >= d.o ? GREEN : RED);
  const mid = x0 + (w - 1) / 2;
  for (let y = row(d.h); y <= row(d.l); y++) put(g, mid, y, base);
  const top = row(Math.max(d.o, d.c));
  const bottom = row(Math.min(d.o, d.c));
  for (let y = top; y <= bottom; y++) {
    for (let x = x0; x < x0 + w; x++) {
      const edgeL = x === x0;
      const edgeR = x === x0 + w - 1;
      put(g, x, y, y === bottom && !edgeL ? deep : edgeR ? deep : edgeL || y === top ? lit : base);
    }
  }
}

/* ── Monday ────────────────────────────────────────────────────────────────────────────────────── */

/** Monday's example prices (the lesson data's MONDAY): it opened at $50 and closed higher, at $51. Green. */
export const MONDAY: Day = { o: 50, h: 52, l: 47, c: 51 };
/** The toggle's two limit prices: one Monday's price reached ($48), one it never did ($46). */
export const LIMIT_HIT = 48;
export const LIMIT_MISS = 46;
/** Five rows per dollar, from the high ($52, row 0) down to the lower limit ($46, row 30). */
export const MONDAY_PX_PER_DOLLAR = 5;
const mondayRow = (p: number) => Math.round((MONDAY.h - p) * MONDAY_PX_PER_DOLLAR);
/** Every Monday sprite is 13 x 31: the candle's box in columns 3..9, its thin line in column 6. */
const MW = 13;
const MH = mondayRow(LIMIT_MISS) + 1;
const BOX_X = 3;
const BOX_W = 7;
/** The row a price sits on in a Monday sprite (the lesson data places labels by it). */
export const mondayRowOf = mondayRow;

/** The limit: a gold dashed line 13 wide from column `x0`, two on and one off, lit over the thin line. */
function limitLine(g: Grid, price: number, x0 = 0): void {
  const y = mondayRow(price);
  for (let x = 0; x < MW; x++) if (x % 3 !== 2) put(g, x0 + x, y, 'G');
}

const monday = (id: string, draw: (g: Grid) => void, w = MW): PixelSprite => {
  const g = grid(w, MH);
  draw(g);
  return spr(id, rowsOf(g));
};

/** State 1: only the open, a white tick across where the box will be. The market order went through here. */
export const mOpen = monday('if12s-m-open', (g) => {
  for (let x = BOX_X; x < BOX_X + BOX_W; x++) put(g, x, mondayRow(MONDAY.o), 'w');
});

/** State 2: Monday's finished candle and the $48 limit, which its thin line crosses: the price got there. */
export const mLimitHit = monday('if12s-m-limit-hit', (g) => {
  drawCandle(g, BOX_X, mondayRow, MONDAY, BOX_W);
  limitLine(g, LIMIT_HIT);
});

/** State 3: the same candle and the $46 limit, under the thin line's end: the price never got that low. */
export const mLimitMiss = monday('if12s-m-limit-miss', (g) => {
  drawCandle(g, BOX_X, mondayRow, MONDAY, BOX_W);
  limitLine(g, LIMIT_MISS);
});

/**
 * The takeaway's picture: both orders on one day, 15 x 31. A white arrow (3 x 5) points at the open, where
 * the market order bought, two columns clear of the box; the gold $46 line waits under the thin line, never
 * reached. The candle sits two columns further right than in the toggle's sprites, to make room.
 */
export const mBoth = monday('if12s-m-both', (g) => {
  drawCandle(g, BOX_X + 2, mondayRow, MONDAY, BOX_W);
  const y = mondayRow(MONDAY.o);
  for (let dy = -2; dy <= 2; dy++) put(g, 0, y + dy, 'w');
  for (let dy = -1; dy <= 1; dy++) put(g, 1, y + dy, dy === 1 ? 'x' : 'w');
  put(g, 2, y, 'w');
  limitLine(g, LIMIT_MISS, 2);
}, MW + 2);

/* ── practice 2's day ──────────────────────────────────────────────────────────────────────────── */

/**
 * Practice 2's candle (a low of $31 and a high of $35 in the question), in IF11's muted greys: the question
 * gives no open or close, so it shows no colour, and no line, which would answer it. Six rows per dollar,
 * 7 x 25.
 */
export const P2: Day = { o: 32, h: 35, l: 31, c: 34 };
export const qCandle = (() => {
  const row = (p: number) => Math.round((P2.h - p) * 6);
  const g = grid(BOX_W, row(P2.l) + 1);
  drawCandle(g, 0, row, P2, BOX_W, MUTED);
  return spr('if12s-q-candle', rowsOf(g));
})();

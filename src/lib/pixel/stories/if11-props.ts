/**
 * The props of IF11's pictures ("Sid's fund chart", the short lesson after lesson 10's story), drawn in
 * IF4, IF6 and IF10's story style: STORY_PALETTE keys, light from the left, outlines in the deep steps.
 * if11-story.ts lays them on IF4's driveway (beat 1) and on the phone close-up (if11-places.ts).
 *
 * ONE IDEA, DRAWN LITERALLY: a candle. A thin vertical line from the day's highest price to its lowest,
 * and a box from its first price (the open) to its last (the close): green when it closed higher than it
 * opened, red when lower (Nasdaq glossary, "Candlestick chart"; Fidelity: "Most commonly, a green or white
 * body indicates the price has gone up, and a red or black body indicates that it has gone down"). Green
 * and red here are the kit's own sentiment steps (N and R), never amber or gold, which mean money and a
 * drop's direction elsewhere in the stories.
 *
 * DRAWN FROM PRICES, NEVER BY HAND. Each candle is an open, high, low and close turned into rows by one
 * function, so the toggle's Friday (open $50, high $52, low $47, close $48, the lesson data's example
 * prices), the week's Friday and the labels at their price levels always agree. Prices are never drawn:
 * every figure is a label pill on the card.
 *
 * WHAT CHANGES IS A NEW ACTOR AT THE SAME SPOT (IF5's toggle rule): the open tick, then the tick and the
 * thin line, then the finished red candle. Each enters after the last has faded, so nothing overlaps.
 * The week dims to its ghost twin, every day grey but Friday, when Atlas picks it.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import { grid, put, rowsOf, spr } from './if1-props';

/* ── a candle from four prices ─────────────────────────────────────────────────────────────────── */

/** A day's four prices: the open, the high, the low and the close. Units are the caller's. */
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
/** A day no one is looking at: the same candle in greys (IF6's MUTED steps). */
const MUTED: Ramp = ['x', 'X', 'D'];

/**
 * One candle drawn into a grid: its thin line one pixel wide in the body's base colour, its box `w` wide
 * (odd, so the line is centred), a lit left column and top row, a deep right column and bottom row.
 * `row(price)` maps a price to a grid row (higher prices, lower rows). `ramp` null: the default colour,
 * green if it closed higher than it opened, red if lower.
 */
function drawCandle(g: string[][], x0: number, row: (p: number) => number, d: Day, w: number, ramp: Ramp | null = null): void {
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

/* ── Friday, the toggle's candle, built in three steps ─────────────────────────────────────────── */

/** Friday's example prices (the lesson data's FRIDAY; the labels say them). */
export const FRIDAY: Day = { o: 50, h: 52, l: 47, c: 48 };
/** Six rows per dollar, so the four label pills fit at their price levels. */
export const FRIDAY_PX_PER_DOLLAR = 6;
/** Friday's box is 7 wide; the sprites below are 7 x 31, the high on row 0 and the low on row 30. */
const FW = 7;
const fridayRow = (p: number) => Math.round((FRIDAY.h - p) * FRIDAY_PX_PER_DOLLAR);
const FH = fridayRow(FRIDAY.l) + 1;

/** State 1: only the open, a white tick across where the box will be. */
export const cOpen = spr('if11s-c-open', (() => {
  const g = grid(FW, FH);
  for (let x = 0; x < FW; x++) put(g, x, fridayRow(FRIDAY.o), 'w');
  return rowsOf(g);
})());

/** State 2: the open tick, and the thin line from the day's high to its low, grey: no colour yet. */
export const cSwing = spr('if11s-c-swing', (() => {
  const g = grid(FW, FH);
  for (let y = 0; y < FH; y++) put(g, (FW - 1) / 2, y, 'x');
  for (let x = 0; x < FW; x++) put(g, x, fridayRow(FRIDAY.o), 'w');
  return rowsOf(g);
})());

/** State 3: Friday's finished candle, red: it closed lower than it opened. */
export const cRed = spr('if11s-c-red', (() => {
  const g = grid(FW, FH);
  drawCandle(g, 0, fridayRow, FRIDAY, FW);
  return rowsOf(g);
})());

/**
 * The idea card's green candle, the same size: a day that closed higher than it opened (example shape,
 * no prices shown), so the two sit side by side as the same kind of mark in its two colours.
 */
export const cGreen = spr('if11s-c-green', (() => {
  const g = grid(FW, FH);
  drawCandle(g, 0, fridayRow, { o: 48.5, h: 51.5, l: 47, c: 51 }, FW);
  return rowsOf(g);
})());

/* ── the question scenes' candles ──────────────────────────────────────────────────────────────── */

/**
 * Practice 1's candle (open $20, high $24, low $19, close $22 in the question), in the muted greys of the
 * week's other days: its shape, but not its colour, which is what the question asks. Never white: some
 * charts draw a day that closed higher in white (Nasdaq glossary). Five rows per dollar, 7 x 26.
 */
export const P1: Day = { o: 20, h: 24, l: 19, c: 22 };
export const cAsked = spr('if11s-c-asked', (() => {
  const row = (p: number) => Math.round((P1.h - p) * 5);
  const g = grid(FW, row(P1.l) + 1);
  drawCandle(g, 0, row, P1, FW, MUTED);
  return rowsOf(g);
})());

/**
 * Practice 2's candle: green, a long thin line above the box and a short one below, so the top of the line
 * (the high) is a real slip for "where is the last price". 7 x 25, no prices.
 */
export const cGreenLong = spr('if11s-c-green-long', (() => {
  const d: Day = { o: 10, h: 18, l: 9.5, c: 14 };
  const row = (p: number) => Math.round((d.h - p) * 3);
  const g = grid(FW, row(d.l) + 1);
  drawCandle(g, 0, row, d, FW);
  return rowsOf(g);
})());

/* ── the week on Sid's phone ───────────────────────────────────────────────────────────────────── */

/**
 * Eight days of Sid's fund, oldest on the left, Friday last: made-up prices (never shown), climbing with
 * the swings of lesson 2, green and red mixed, and Friday the toggle's candle (open 50, high 52, low 47,
 * close 48) at this smaller scale. Three rows per dollar, boxes 3 wide, 2 apart: 38 x 25.
 */
const WEEK: readonly Day[] = [
  { o: 45, h: 46.5, l: 44, c: 46 },
  { o: 46, h: 47, l: 45, c: 45.3 },
  { o: 45.3, h: 48, l: 45, c: 47.5 },
  { o: 47.5, h: 49, l: 47, c: 48.7 },
  { o: 48.7, h: 49.5, l: 46.7, c: 47 },
  { o: 47, h: 50, l: 46.7, c: 49.7 },
  { o: 49.7, h: 51, l: 49, c: 50 },
  FRIDAY,
];
const DAY_W = 3;
const DAY_GAP = 2;
const weekRow = (p: number) => Math.round((52 - p) * 3);
const WEEK_H = weekRow(44) + 1;
/** Friday's column in the week sprite (its box's left edge), for the glint over it. */
export const FRIDAY_IN_WEEK = (WEEK.length - 1) * (DAY_W + DAY_GAP);

/**
 * The days from `first` on, each in the colour `look` gives it (null: its own). `extraDashed` adds the next
 * day's slot after Friday. The takeaway still starts two days in (first 2), so the slot sits well inside the
 * screen: drawn after all eight, it touched the bezel and read as a scrollbar.
 */
function week(id: string, look: (i: number) => Ramp | null, extraDashed = false, first = 0): ReturnType<typeof spr> {
  const shown = WEEK.slice(first);
  const width = shown.length * (DAY_W + DAY_GAP) - DAY_GAP + (extraDashed ? DAY_GAP + DAY_W : 0);
  const g = grid(width, WEEK_H);
  shown.forEach((d, i) => drawCandle(g, i * (DAY_W + DAY_GAP), weekRow, d, DAY_W, look(i + first)));
  if (extraDashed) {
    // The next day: not yet happened, so only a dashed outline, around where Friday closed.
    // A box's top and bottom edges solid, its sides dashed, with a dashed line above and below it.
    const x0 = shown.length * (DAY_W + DAY_GAP);
    const top = weekRow(FRIDAY.c) - 4;
    for (let x = x0; x < x0 + DAY_W; x++) {
      put(g, x, top, 'X');
      put(g, x, top + 8, 'X');
    }
    for (let y = top + 2; y < top + 8; y += 2) {
      put(g, x0, y, 'X');
      put(g, x0 + DAY_W - 1, y, 'X');
    }
    for (const y of [top - 4, top - 2, top + 10, top + 12]) put(g, x0 + 1, y, 'D');
  }
  return spr(id, rowsOf(g));
}

/** The week, every day in its colour. */
export const days = week('if11s-days', () => null);
/** The same week with every day but Friday muted: Atlas picks one candle. Ghost twin of `days`. */
export const daysFriday = week('if11s-days-friday', (i) => (i === WEEK.length - 1 ? null : MUTED));
/**
 * The last six days and a dashed outline after Friday: the next day, which no chart shows yet (takeaway
 * still). 33 x 25.
 */
export const daysNext = week('if11s-days-next', () => null, true, 2);

/* ── Sid's phone, held, on the driveway ────────────────────────────────────────────────────────── */

/**
 * The phone in Sid's hand, 4 x 7: a grey body lit on its left, a blue lit screen with three tiny bars on
 * it, green and red. It rests just left of his hand (cast.ts: Sid's hand is his column 0, rows 11 and 12).
 */
export const phoneSmall = spr('if11s-phone-small', [
  'xXXD',
  'xuND',
  'xNuD',
  'xuRD',
  'xNuD',
  'xuuD',
  'DDDD',
]);

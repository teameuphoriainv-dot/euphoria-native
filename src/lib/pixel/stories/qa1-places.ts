/**
 * The places of QA1's story ("Shirts for Saturday"), drawn as shapes. qa1-story.ts composes them into frames
 * and stills.
 *
 * MOON TEES IS NOT REDRAWN HERE. The shop is CF1's drawing, imported whole (cf1-story.ts `frames.shop`): the
 * night window onto Elm Street on the left, the round Moon Tees sign over Deon, two brass lamps, the walnut
 * counter with the gold crescent and the glass case of shirts on the right. Of the five shops drawn on
 * 2026-10-28 (if4-places garage, pf1, cf1, bs1, fa1), CF1's holds every feature the others share: the left
 * window with the crescent moon (IF4, FA1, CF1), the crescent sign hung over Deon (IF4, CF1), the counter's
 * gold crescent (CF1, FA1, BS1), shirts on the right (IF4, PF1, CF1), Deon at (33, 22) behind a counter whose
 * top is row 37 (every one of them). The only change this lesson makes is `shopSnow`: the same pieces with
 * snow laid on the street outside the window, for the winter question (practice 12).
 *
 * THE COURSE'S ROOM is the chalkboard: the Quantitative Analysis kit's qaChalkboard (gold frame, teal slate,
 * chalk tray), close up, on the kit's charcoal wall (qaRoom). The kit draws the math literally in chalk, as
 * the course opener's board does, so the ten Saturdays are chalk bars on it.
 *
 * THE BOARD'S GRID (qa1-props.ts; the lesson data's coordinates):
 *   rows 2..3     the frame's top (in the faded margin); the slate is rows 4..41, x 5..74.
 *   rows 5..9     a line of chalk writing (left) and a chalk shirt doodle (centre right): what the chart is of.
 *   row 10        Sid's guess (30). Pixel Atlas rests at (63, 5) on story beats, right of every line's end.
 *   rows 23..39   the Saturday bars (8 to 17 shirts), foot on the x axis (row 40), bar i at x 10 + 5i.
 *   x 5..7        the dial's lane, left of the y axis (x 8).
 *   x 61, 63..67  board-next only: a dashed divider and the next Saturday's column.
 *   rows 42..45   the frame's foot and the chalk tray; row 46 the baseboard; rows 46..53 the label lane.
 * Light from the left (the bars' lit left columns and tops), outlines in the deep steps, never K.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { ifCompose } from '../scenes/if-kit';
import { qaChalkboard, qaRoom } from '../scenes/qa-kit';
import { SHOP_WINDOW, shopRoom, streetView } from './cf1-places';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { AXIS_X, AXIS_Y, BAR_W, barX, NEXT_W, NEXT_X, rowOf, SATURDAYS, satBarRows } from './qa1-props';

const W = 80;
const H = 60;

/* ── the chalkboard ────────────────────────────────────────────────────────────────────────────────────── */

/** The board's outer box on the wall: frame x 3..76, rows 2..45 (tray included). */
export const BOARD = { x: 3, y: 2, w: 74, h: 44 } as const;
/** Gold glints on the frame's foot (layers): light from the shop catching the bevel. */
export const FRAME_GLINTS = [{ x: 18, y: 42 }, { x: 47, y: 42 }, { x: 70, y: 42 }] as const;

/** Chalk handwriting along one row: word-length strokes with one-pixel gaps (never a readable word). */
function scribble(g: Grid, x0: number, y: number, len: number, seed: number, ink: string): void {
  let x = x0;
  let word = 0;
  while (x < x0 + len) {
    const wl = 2 + ((seed + word * 5) % 4);
    for (let i = 0; i < wl && x < x0 + len; i++, x++) put(g, x, y, ink);
    x += 1;
    word += 1;
  }
}

/** A T-shirt doodled in chalk, 11x6, lit on its left: what the chart counts. */
const SHIRT_DOODLE = ['...wx.xx...', '.wwxxxxxxx.', 'wwxxxxxxxxx', 'wx.wxxxx.xX', '...wxxxx...', '...wxxxxX..'];
/** A chalk eraser lying on the tray, and two sticks of chalk. */
const ERASER = ['DDDDDD', 'xXXXXD'];

export interface BoardOptions {
  /** The chart's two axes and their ticks. Off for the two-stands practice, which draws its own baselines. */
  axes: boolean;
  /** The ten Saturdays baked in (the same rows the rising bars end on). */
  bars: boolean;
  /** The dashed divider and the next Saturday's slot. */
  next: boolean;
  /**
   * The x of each tick under the x axis, one per bar, and the axis ends past the last one. Default: the ten
   * Saturdays. Practice 10's bakery gives its own seven, so no tick stands under a day that is not there.
   */
  ticks?: readonly number[];
}

/** The chalk drawn on the slate (and the tray's things), as an 80x60 overlay for the board's base. */
function chalk(o: BoardOptions): PixelSprite {
  const g = grid(W, H);
  // Old chalk wiped off: faint darker arcs on the slate where the eraser went, so it reads as a used board.
  for (const [cx, cy, r] of [[30, 16, 9], [62, 30, 8], [20, 34, 6]] as const) {
    for (let a = 0; a < 14; a++) {
      const t = Math.PI * (0.15 + (a / 14) * 0.7);
      put(g, cx + Math.round(Math.cos(t) * r * 1.6), cy - Math.round(Math.sin(t) * r * 0.55), 'n');
    }
  }
  // The floor in front of the board: dark planks with lighter seams, the board's shadow along the baseboard.
  for (let y = 47; y < H; y++) for (let x = 0; x < W; x++) {
    const plank = Math.floor((y - 47) / 4);
    if ((y - 47) % 4 === 3 || (x + plank * 17) % 29 === 0) put(g, x, y, 'k');
  }
  box(g, 4, 47, 72, 1, 'k');
  // A line of chalk writing at the top left, and the shirt doodle: the board is about Saturday's shirts.
  scribble(g, 11, 6, 22, 3, 'X');
  scribble(g, 11, 8, 14, 1, 'X');
  stampRows(g, SHIRT_DOODLE, 44, 4);
  if (o.axes) {
    const ticks = o.ticks ?? SATURDAYS.map((_, i) => barX(i) + 1);
    const right = o.next ? NEXT_X + NEXT_W + 1 : Math.max(...ticks) + BAR_W;
    box(g, AXIS_X, 7, 1, AXIS_Y - 7 + 1, 'x');
    box(g, AXIS_X, AXIS_Y, right - AXIS_X + 1, 1, 'x');
    // Ticks every 10 shirts on the y axis (no numbers: the labels and captions carry them).
    for (const s of [10, 20, 30]) box(g, AXIS_X - 2, rowOf(s), 2, 1, 'X');
    // A tick under each day's bar on the x axis.
    for (const x of ticks) put(g, x, AXIS_Y + 1, 'X');
  }
  if (o.bars) SATURDAYS.forEach((s, i) => stampRows(g, satBarRows(i), barX(i), rowOf(s)));
  if (o.next) {
    // The divider: a dashed chalk line between the past and the next Saturday, and the next one's tick.
    for (let y = 8; y < AXIS_Y; y += 2) put(g, NEXT_X - 2, y, 'X');
    put(g, NEXT_X + 2, AXIS_Y + 1, 'X');
  }
  // On the tray: a white and a gold stick of chalk, and an eraser at the right.
  box(g, 15, BOARD.y + BOARD.h - 2, 3, 1, 'w');
  put(g, 17, BOARD.y + BOARD.h - 2, 'x');
  box(g, 21, BOARD.y + BOARD.h - 2, 3, 1, 'G');
  put(g, 23, BOARD.y + BOARD.h - 2, 'g');
  stampRows(g, ERASER, 58, BOARD.y + BOARD.h - 3);
  return spr(`qa1s-chalk-${o.axes ? 'a' : ''}${o.bars ? 'b' : ''}${o.next ? 'n' : ''}${o.ticks ? 't' : ''}`, rowsOf(g));
}

/** The board on its wall: the kit's room and chalkboard, then this lesson's chalk. */
export function boardRoom(id: string, o: BoardOptions): PixelSprite {
  return ifCompose(id, W, H, [
    { sprite: qaRoom, x: 0, y: 0 },
    { sprite: qaChalkboard('qa1s-chalkboard', BOARD.w, BOARD.h), x: BOARD.x, y: BOARD.y },
    { sprite: chalk(o), x: 0, y: 0 },
  ]);
}

/* ── the shop in winter (practice 12) ──────────────────────────────────────────────────────────────────── */

/**
 * Snow on Elm Street, laid over CF1's street view before the shop's room goes on top (so the window frame
 * stays in front): a white kerb and pavement, snow on the awning and along the roof across the street.
 */
function snowOverlay(): PixelSprite {
  const g = grid(W, H);
  const { x, y, w, h } = SHOP_WINDOW;
  // The roof line across the street, capped in snow.
  box(g, x, y + 8, 13, 1, 'w');
  for (let i = 0; i < 13; i += 3) put(g, x + i, y + 9, 'x');
  // The awning's top, snowed on.
  for (let i = 0; i < 13; i++) put(g, x + i, y + 16, i % 2 === 0 ? 'w' : 'x');
  // The pavement under fresh snow, a lit drift where the street lamp's light falls, the kerb's shadow.
  box(g, x, y + 18, w, h - 18, 'x');
  box(g, x, y + 18, w, 1, 'w');
  box(g, x + 12, y + h - 4, 8, 2, 'w');
  box(g, x, y + h - 1, w, 1, 'X');
  return spr('qa1s-snow-street', rowsOf(g));
}

export const shopSnowParts = (): PixelSprite[] => [streetView('open'), snowOverlay(), shopRoom('open')];

/**
 * Falling snow for the window, three frames of flakes drifting down, drawn only where the window is glass
 * (the cells shopRoom leaves see-through inside SHOP_WINDOW), so no flake lands on the frame or the transom.
 */
export const snowfall: PixelSprite = (() => {
  const { x, y, w, h } = SHOP_WINDOW;
  const room = shopRoom('open').rows;
  const glass = (i: number, j: number) => room[y + j]?.[x + i] === '.';
  const flake = (i: number, j: number) => (i * 5 + j * 3) % 17 === 0 || (i * 7 + j * 2) % 23 === 0;
  const frame = (shift: number) => Array.from({ length: h }, (_, j) => Array.from({ length: w }, (__, i) => (glass(i, j) && flake(i, j - shift) ? (j % 3 === 0 ? 'W' : 'w') : '.')).join(''));
  return spr('qa1s-snowfall', frame(0), { frames: [frame(0), frame(2), frame(4)], frameMs: 320 });
})();

/* ── Sriyan's log open on the desk (screen 4's still) ──────────────────────────────────────────────────── */

/** The open log's spread on the desk, and where its four tally rows sit on the left page. */
export const SPREAD = { x0: 8, x1: 71, y0: 11, y1: 47 } as const;
const SPINE = 39;
export const TALLY_AT = { x: 14, y: 21 } as const;
export const TALLY_STEP = 6;

/** A blue hoodie, 11x8, the page's heading: the hood's dark opening, both sleeves hanging, the pocket's seam. */
const HOODIE_ICON = ['....BBb....', '...BuuuB...', '.BBBuuuBBb.', 'BBBBBBBBBbb', 'BB.BBBBBb.b', 'BB.BBBBBb.b', '...BbbbBb..', '...BBBBBb..'];

/**
 * Tally marks for `n`, 5 rows tall, in pencil: every five is four strokes with a slash through them, then a
 * gap. A count anyone can check by eye, with no digit drawn. The slash is drawn first, a step lighter, and
 * the strokes over it, so each of the four stays one unbroken dark line (one colour for both merged them
 * into a block at 3x that no one could count).
 */
function tally(g: Grid, x0: number, y0: number, n: number): void {
  let x = x0;
  for (let left = n; left > 0; left -= 5) {
    const strokes = Math.min(4, left);
    if (left >= 5) for (let i = 0; i < 9; i++) put(g, x - 1 + i, y0 + 4 - Math.round((i * 4) / 8), 'X');
    for (let k = 0; k < strokes; k++) box(g, x + 2 * k, y0, 1, 5, 'D');
    x += 2 * strokes + 3;
  }
}

/**
 * The quant desk from above, the kit's gold wood (qaDesk's G and g), lit from the upper left by the desk lamp,
 * with Sriyan's teal log open on it: the left page heads a blue hoodie and counts four Saturdays of hoodies
 * in tally marks (4, 6, 5, 9), the right page holds pencil notes and his pencil.
 */
export function tallyDesk(counts: readonly number[]): PixelSprite {
  const g = grid(W, H);
  for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) {
    const seam = yy % 8 === 7;
    // The lamp's pool on the wood, upper left: lit inside, a one-pixel checker only at its edge.
    const d = Math.hypot((xx - 4) / 1.7, yy - 2);
    const lit = d < 11 || (d < 13 && (xx + yy) % 2 === 0);
    put(g, xx, yy, seam ? (lit ? 'G' : 'g') : lit ? 'y' : (xx * 3 + yy * 7) % 41 === 0 ? 'g' : 'G');
  }
  const { x0, x1, y0, y1 } = SPREAD;
  box(g, x0, y0 + 1, x1 - x0 + 1, y1 - y0, 'T');
  box(g, x0, y0 + 1, 1, y1 - y0, 'm');
  box(g, x1, y0 + 1, 1, y1 - y0, 't');
  box(g, x0, y1, x1 - x0 + 1, 1, 't');
  box(g, x0 + 1, y1 + 1, x1 - x0 + 1, 1, 'O');
  for (let xx = x0 + 1; xx < x1; xx++) {
    const d = Math.abs(xx + 0.5 - (SPINE + 1));
    const top = d < 2.5 ? y0 + 2 : d < 6 ? y0 + 1 : y0;
    for (let yy = top; yy <= y1 - 2; yy++) put(g, xx, yy, 'w');
    put(g, xx, y1 - 1, 'x');
  }
  for (let yy = y0 + 2; yy < y1 - 1; yy++) {
    put(g, SPINE - 1, yy, 'x');
    put(g, SPINE, yy, 'X');
    put(g, SPINE + 1, yy, 'X');
    put(g, SPINE + 2, yy, 'x');
  }
  // The left page's head: a blue hoodie, a pencil rule under it.
  // The rule runs under the hoodie, never through it (row 20, the first tally starts on row 21).
  stampRows(g, HOODIE_ICON, TALLY_AT.x + 7, y0 + 1);
  box(g, TALLY_AT.x - 2, y0 + 9, 24, 1, 'X');
  // One row per Saturday: a pencil box for the day, then its tally.
  counts.forEach((n, k) => {
    const ty = TALLY_AT.y + k * TALLY_STEP;
    stampRows(g, ['XXX', 'XwX', 'XXX'], TALLY_AT.x - 2, ty + 1);
    tally(g, TALLY_AT.x + 3, ty, n);
  });
  // Right page: pencil notes, and Sriyan's teal pencil lying across its foot.
  scribble(g, 44, 15, 14, 2, 'D');
  scribble(g, 44, 19, 20, 4, 'X');
  scribble(g, 44, 22, 16, 1, 'X');
  scribble(g, 44, 25, 18, 3, 'X');
  scribble(g, 44, 28, 12, 2, 'X');
  stampRows(g, ['DttttTTTwF', '.ttttttt..'], 55, 40);
  return spr('qa1s-tally-desk', rowsOf(g));
}

/* ── the opener's monitor, drawn over for the LTCM card ────────────────────────────────────────────────── */

/** The plot inside the course opener's monitor (scenes/qa1-opener.ts): x 30..47, rows 23..33. */
export const MONITOR_PLOT = { x: 30, y: 23, w: 18, h: 11 } as const;

/**
 * A model's guess and what happened, on the opener's screen: from one point, a dashed gold line (the guess)
 * climbs gently while the solid amber line (what happened) falls away from it. A picture of a guess missing,
 * not a chart of any real price: it has no scale and no numbers.
 */
export const monitorMiss: PixelSprite = (() => {
  const { w, h } = MONITOR_PLOT;
  const g = grid(w, h, 'b');
  const start = { x: 1, y: 4 };
  for (let i = 0; i < w - 1; i++) {
    const guess = start.y - Math.round((i * 3) / (w - 2));
    if (i % 3 < 2) put(g, start.x + i, guess, 'G');
    const real = start.y + Math.round((i * i * 6) / ((w - 2) * (w - 2)));
    put(g, start.x + i, real, i < 4 ? '4' : '3');
    put(g, start.x + i, real + 1, i < 4 ? '.' : '2');
  }
  put(g, start.x, start.y, 'y');
  return spr('qa1s-monitor-miss', rowsOf(g).map((r) => r.replace(/\./g, 'b')));
})();

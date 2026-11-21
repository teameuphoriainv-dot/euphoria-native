/**
 * The places of FA1's story, drawn as shapes: Moon Tees on Elm Street after closing (the shop, its chart
 * board, the counter top with Sriyan's sales log open on it) and the pipeline wall for the takeaway.
 * fa1-story.ts composes them into frames and stills.
 *
 * THE COURSE'S WORLD. The walls are the data works' navy steel (fa-kit's FA_STEEL tones, FA1_PALETTE), the
 * board is the kit's analyzer glass with its faint grid, and the five boxes of the pipeline wall are the
 * kit's stations in miniature. Moon Tees keeps its own wood counter and gold crescent, so the shop is still
 * Deon's shop. Light from the left (lit left edges and tops, shade right and under), outlines in the deep
 * steps, and every outer five pixels are wall, floor or board frame only (StoryVignette fades them).
 *
 * THE SHOP'S STAGE GRID (spec.md section 5; story-motion-pin plays the lesson on it):
 *   rows 1..12   track lights on the ceiling; the shirt rail at row 4 (x 19..60), its three shirts on rows
 *                4..12 (layers, so they sway); the window over Sriyan's spot (x 4..18, rows 5..20); x 62..75
 *                kept plain for pixel Atlas at (63, 5).
 *   rows 13..22  plain wall: the shirts' name pills (row 13, clear of Deon's hair on row 22) and Sid's hunch
 *                bubble (47, 14).
 *   rows 22..43  people: Sriyan's ink x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), Sid's ink x 59..70.
 *                The counter top is row 37 (x 23..56).
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the label lane: plain floor.
 * Behind each friend the wall is plain navy, so dark hair, warm skin and the teal and orchid hoodies read.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { deon, fspr, MINI_MOON, MINI_STAR, MINI_WAVE } from './fa1-props';

const W = 80;
const H = 60;

/** Where Deon is drawn into the shop (story-motion-pin finds him there on its own). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The counter's top row; Deon's hands rest on it. */
export const COUNTER_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;
/** The window over Sriyan's spot: the frame's outer box. Its glass gets the street as layers. */
export const WINDOW = { x: 4, y: 5, w: 15, h: 16 } as const;
/** The rail's rod row and where each shirt's layer hangs. */
export const RAIL_Y = 4;
export const SHIRTS = { moon: { x: 21, y: 4 }, star: { x: 36, y: 4 }, wave: { x: 51, y: 4 } } as const;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

/** The navy wall: plain panels with a seam (shadow, then a lit edge) at each `seams` x; a ceiling above. */
function wall(g: Grid, seams: readonly number[], top = 3, bottom = FLOOR_Y): void {
  box(g, 0, 0, W, 2, 'Z');
  box(g, 0, 2, W, 1, '7');
  box(g, 0, top, W, bottom - top, '6');
  for (const s of seams) {
    box(g, s, top, 1, bottom - top, '7');
    box(g, s + 1, top, 1, bottom - top, '8');
  }
}

/** A lit chair rail and the darker wainscot under it, from row `y` to the floor. */
function wainscot(g: Grid, y: number, x0 = 0, x1 = W): void {
  box(g, x0, y, x1 - x0, 1, '8');
  box(g, x0, y + 1, x1 - x0, FLOOR_Y - y - 1, '7');
  for (let x = x0 + 3; x < x1; x += 9) box(g, x, y + 2, 1, FLOOR_Y - y - 3, 'Z');
}

/** Navy floorboards: a lit edge on the floor line, then planks in shadow with staggered dark seams. */
function floor(g: Grid): void {
  box(g, 0, FLOOR_Y, W, 1, '8');
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const band = Math.floor((y - FLOOR_Y - 1) / 4);
    for (let x = 0; x < W; x++) {
      const seamRow = (y - FLOOR_Y - 1) % 4 === 3;
      const joint = (x + band * 13) % 26 === 0;
      put(g, x, y, seamRow || joint ? 'Z' : '7');
    }
  }
}

/* ── the shop ──────────────────────────────────────────────────────────────────────────────────── */

/** The three track lights over the shirts: a fixture on the ceiling, its bulb a layer at (x + 1, y + 2). */
export const TRACK_LIGHTS = [{ x: 24, y: 1 }, { x: 39, y: 1 }, { x: 54, y: 1 }] as const;

export const shopRoom: PixelSprite = (() => {
  const g = grid(W, H);
  wall(g, [21, 57]);
  // The track lights' pools on the wall behind each shirt: a cone of lit steel, checker-dithered at its
  // edge, from the fixture down to row 15, so the three shirts read as the shop's display.
  for (const { x: lx } of TRACK_LIGHTS) {
    for (let y = 3; y < 16; y++) {
      const half = 1 + Math.floor((y - 3) / 2.2);
      for (let x = lx + 2 - half; x <= lx + 2 + half; x++) {
        const edge = Math.abs(x - (lx + 2)) >= half - 0.5;
        if (!edge || (x + y) % 2 === 0) put(g, x, y, '8');
      }
    }
  }
  box(g, 20, 1, 41, 1, '8');
  for (const { x: lx, y: ly } of TRACK_LIGHTS) stampRows(g, ['9XX8', '.Z7.'], lx, ly);
  wainscot(g, 30, 0, 23);
  wainscot(g, 30, 57, W);
  // A back door at the right edge (it sits in the faded margin): a steel frame and a dark glass panel.
  box(g, 74, 12, 6, FLOOR_Y - 12, '7');
  box(g, 74, 12, 1, FLOOR_Y - 12, '9');
  box(g, 76, 15, 3, 10, 'Z');
  put(g, 75, 30, 'G');
  // The window: a steel frame lit on its top and left, glass left clear (the street is a sprite under it
  // in the frame), a mullion and a transom, a deep sill.
  const { x, y, w, h } = WINDOW;
  box(g, x, y, w, h, '7');
  box(g, x, y, w, 1, '9');
  box(g, x, y, 1, h, '9');
  box(g, x + 2, y + 2, w - 4, h - 4, '.');
  box(g, x + 7, y + 2, 1, h - 4, '8');
  box(g, x + 2, y + 7, w - 4, 1, '8');
  box(g, x - 1, y + h, w + 2, 1, '9');
  box(g, x - 1, y + h + 1, w + 2, 1, 'Z');
  // The shirt rail: two wall brackets, a steel rod lit on its top.
  box(g, 19, RAIL_Y - 2, 1, 3, '8');
  box(g, 60, RAIL_Y - 2, 1, 3, '7');
  box(g, 19, RAIL_Y, 42, 1, 'x');
  box(g, 19, RAIL_Y + 1, 42, 1, 'X');
  // Deon behind his counter.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The counter: a lit wooden top, its lip, a front of wide boards with seams, the Moon Tees crescent.
  box(g, 23, COUNTER_Y, 34, 1, 'h');
  box(g, 23, COUNTER_Y + 1, 34, 1, 'A');
  box(g, 24, COUNTER_Y + 2, 32, FLOOR_Y - COUNTER_Y - 2, 'a');
  for (const sx of [30, 49]) box(g, sx, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'd');
  box(g, 24, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'A');
  stampRows(g, ['.yy.', 'yG..', 'yG..', '.yGg'], 38, COUNTER_Y + 2);
  // The counter's shadow on the floor.
  floor(g);
  box(g, 24, FLOOR_Y + 1, 33, 1, 'Z');
  return fspr('fa1s-shop-room', rowsOf(g));
})();

/**
 * Elm Street through the window (the glass is x 6..16, rows 7..18, split by a mullion and a transom):
 * the night sky with a crescent moon in the top-left pane, across the road a shop roof and one warm
 * upstairs window in the lower-right pane, and the road. The lamp's head is a layer.
 */
export const shopStreet: PixelSprite = (() => {
  const g = grid(W, H);
  const gx = WINDOW.x + 2;
  const gy = WINDOW.y + 2;
  box(g, gx, gy, 11, 12, 'k');
  box(g, gx, gy + 4, 11, 2, 'l');
  stampRows(g, ['.ww', 'wQ.', 'wQ.', '.ww'], gx + 1, gy);
  // Across the road: a flat roof line, a dark facade, a warm window with a lit sill.
  box(g, gx, gy + 6, 11, 1, '8');
  box(g, gx, gy + 7, 11, 4, '7');
  box(g, gx + 7, gy + 8, 3, 2, 'G');
  box(g, gx + 7, gy + 8, 1, 2, 'y');
  box(g, gx + 1, gy + 8, 2, 2, 'Z');
  box(g, gx, gy + 11, 11, 1, 'D');
  // The street lamp's post on the near kerb, left pane.
  box(g, gx + 3, gy + 4, 1, 8, 'X');
  return fspr('fa1s-shop-street', rowsOf(g));
})();

/* ── the chart board ───────────────────────────────────────────────────────────────────────────── */

/** The board's outer frame and its glass. Bars stand on the axis (row AXIS_Y - 1 is their foot). */
export const BOARD = { x0: 7, y0: 5, x1: 61, y1: 41 } as const;
export const AXIS_Y = 38;
/** The clock right of the board (9x9, its minute hand a layer on the face's centre), a calendar under it. */
export const CLOCK = { x: 64, y: 19 } as const;

export const boardRoom: PixelSprite = (() => {
  const g = grid(W, H);
  wall(g, [3, 76]);
  // The frame: steel, lit on its top and left, shadow right and under; a lip under it for the markers.
  const { x0, y0, x1, y1 } = BOARD;
  box(g, x0, y0, x1 - x0 + 1, y1 - y0 + 1, '8');
  box(g, x0, y0, x1 - x0 + 1, 1, '9');
  box(g, x0, y0, 1, y1 - y0 + 1, '9');
  box(g, x1, y0 + 1, 1, y1 - y0, '7');
  box(g, x0 + 1, y1, x1 - x0, 1, '7');
  // The glass: dark, a faint grid every 5 px (the kit's analyzer glass), a sheen on its top-left corner.
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) put(g, x, y, (y - y0) % 5 === 0 || (x - x0) % 8 === 0 ? '7' : 'Z');
  // The glass catches the shop's light on its upper left: a short diagonal sheen.
  for (let k = 0; k < 4; k++) put(g, x0 + 3 + k, y0 + 5 - k, '6');
  // The axis every bar stands on, in chalk grey.
  box(g, x0 + 3, AXIS_Y, x1 - x0 - 5, 1, 'X');
  // The marker lip, with a teal and a gold marker resting on it.
  box(g, x0 + 4, y1 + 1, x1 - x0 - 7, 1, '9');
  box(g, x0 + 4, y1 + 2, x1 - x0 - 7, 1, 'Z');
  stampRows(g, ['tTTTT'], 14, y1);
  stampRows(g, ['gGGGy'], 48, y1);
  // The wall clock, 9x9: a round steel ring lit on its upper left, a cream face with four hour ticks, a
  // centre pin and a short hour hand toward eight. The minute hand is a layer turning round the pin. (The
  // hour hand once ran from the nine tick to the pin and met the three tick: a bar across a circle, which
  // read as a no-entry sign.)
  stampRows(g, [
    '..99987..',
    '.9wwDww7.',
    '9wwwwwww7',
    '9wwwwwww7',
    '9DwwDwwD7',
    '9wwDwwww7',
    '8wDwwwww7',
    '.8wwDww7.',
    '..77777..',
  ], CLOCK.x, CLOCK.y);
  // Under it, a month's calendar: a gold ring, a teal header, four week rows (the log's four weeks).
  stampRows(g, [
    '..y...y..',
    '8TTTTTTT7',
    '8wwwwwwwx',
    '8wXwXwXwx',
    '8wwwwwwwx',
    '8wXwXwXwx',
    '8wwwwwwwx',
    '8wXwXwXwx',
    '8wwwwwwwx',
    '8wXwXwXwx',
    '8xxxxxxxx',
  ], CLOCK.x, CLOCK.y + 12);
  floor(g);
  return fspr('fa1s-board-room', rowsOf(g));
})();

/* ── the counter top, with the log open on it ──────────────────────────────────────────────────── */

/** The open log: its left page holds the sales table, its right page Sriyan's notes. */
export const SPREAD = { x0: 8, x1: 71, y0: 9, y1: 46 } as const;
const SPINE = 39;
/** Where the first week's line sits; the other three follow every WEEK_STEP rows. */
export const WEEK_AT = { x: 12, y: 21 } as const;
export const WEEK_STEP = 6;

/** Pencil handwriting along one row: word-length dashes with one-pixel gaps (IF25's, in its own ink). */
function scribble(g: Grid, x0: number, y: number, len: number, seed: number, ink = 'X'): void {
  let x = x0;
  let word = 0;
  while (x < x0 + len) {
    const wl = 2 + ((seed + word * 5) % 4);
    for (let i = 0; i < wl && x < x0 + len; i++, x++) put(g, x, y, ink);
    x += 1;
    word += 1;
  }
}

export const logDesk: PixelSprite = (() => {
  const g = grid(W, H);
  // The counter top seen from above: wide planks in the shop's wood, a seam every 7 rows, a little grain.
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const seam = y % 7 === 6;
    put(g, x, y, seam ? 'd' : (x * 5 + y * 11) % 23 === 0 ? 'a' : 'A');
  }
  const { x0, x1, y0, y1 } = SPREAD;
  // The cover (teal, Sriyan's) shows a pixel round the pages, lit on its left, shadow under.
  box(g, x0, y0 + 1, x1 - x0 + 1, y1 - y0, 'T');
  box(g, x0, y0 + 1, 1, y1 - y0, 'm');
  box(g, x1, y0 + 1, 1, y1 - y0, 't');
  box(g, x0, y1, x1 - x0 + 1, 1, 't');
  box(g, x0 + 1, y1 + 1, x1 - x0 + 1, 1, 'd');
  // The pages, dipping into a shaded spine; the page block's edge along the foot.
  for (let x = x0 + 1; x < x1; x++) {
    const d = Math.abs(x + 0.5 - (SPINE + 1));
    const top = d < 2.5 ? y0 + 2 : d < 6 ? y0 + 1 : y0;
    for (let y = top; y <= y1 - 2; y++) put(g, x, y, 'w');
    put(g, x, y1 - 1, 'x');
  }
  for (let y = y0 + 2; y < y1 - 1; y++) {
    put(g, SPINE - 1, y, 'x');
    put(g, SPINE, y, 'X');
    put(g, SPINE + 1, y, 'X');
    put(g, SPINE + 2, y, 'x');
  }
  for (let y = y0; y < y1 - 1; y++) put(g, x1 - 1, y, 'x');
  // Left page: a ruled table. The three shirts head their columns; a pencil rule under the heads, faint
  // lines for the weeks. The week lines themselves are actors (they appear as Sriyan collects them).
  // The heads sit in a shaded band, so the white Moon shirt reads on the white page.
  box(g, WEEK_AT.x - 1, 12, 29, 7, 'Q');
  box(g, WEEK_AT.x - 1, 12, 29, 1, 'x');
  stampRows(g, MINI_MOON, WEEK_AT.x + 5, 13);
  stampRows(g, MINI_STAR, WEEK_AT.x + 13, 13);
  stampRows(g, MINI_WAVE, WEEK_AT.x + 21, 13);
  box(g, WEEK_AT.x - 1, 19, 29, 1, 'X');
  for (let k = 0; k < 4; k++) box(g, WEEK_AT.x - 1, WEEK_AT.y + 4 + k * WEEK_STEP, 29, 1, 'x');
  box(g, WEEK_AT.x + 4, 13, 1, 30, 'x');
  // Right page: a heading, two lines of notes, and a small pencil sketch of three bars.
  scribble(g, 44, 13, 12, 2, 'D');
  scribble(g, 44, 17, 20, 4);
  scribble(g, 44, 20, 14, 1);
  box(g, 46, 36, 18, 1, 'X');
  for (const [bx, bh] of [[48, 6], [54, 9], [60, 5]] as const) {
    box(g, bx, 36 - bh, 1, bh, 'X');
    box(g, bx + 3, 36 - bh, 1, bh, 'X');
    box(g, bx, 36 - bh, 4, 1, 'X');
  }
  // Sriyan's teal pencil across the right page's foot, and a short stack of receipts above the book.
  stampRows(g, ['DttttTTTwF', '.ttttttt..'], 56, 40);
  // Two receipts from the register, curled at the foot, the top one offset: what Sriyan checks a typo against.
  stampRows(g, ['wwwwww', 'wDDwDw', 'wwwwww', 'wDDDww', 'wwwwww', 'wDwDDw', 'xwxwxw'], 64, 1);
  stampRows(g, ['Wwwwwx', 'wDDwwx', 'wwwwwx', 'wDwDDx', 'wwwwwx', 'xwxwxx'], 59, 2);
  return fspr('fa1s-log-desk', rowsOf(g));
})();

/* ── the pipeline wall (the takeaway) ──────────────────────────────────────────────────────────── */

/** The five boxes' left edges, their top row, and the conduit row the data runs along under them. */
export const STEP_XS = [6, 20, 34, 48, 62] as const;
export const STEP_Y = 19;
export const CONDUIT_Y = 35;
/** The course's pipeline map (fa-kit faPipelineMap, 32x7) hangs over the stations; its lights are a layer. */
export const MAP_AT = { x: 24, y: 6 } as const;

/** One station: a steel cabinet lit on its left with a dark screen (7x6) holding the step's mark. */
function station(g: Grid, x: number, mark: readonly string[]): void {
  box(g, x, STEP_Y, 11, 13, '8');
  box(g, x, STEP_Y, 11, 1, '9');
  box(g, x, STEP_Y, 1, 13, '9');
  box(g, x + 10, STEP_Y + 1, 1, 12, '7');
  box(g, x + 1, STEP_Y + 12, 10, 1, '7');
  box(g, x + 2, STEP_Y + 2, 7, 7, 'Z');
  stampRows(g, mark, x + 3, STEP_Y + 3);
  // Two feet down to the conduit, and a lamp socket on the cabinet face (its light is a layer).
  box(g, x + 2, STEP_Y + 13, 1, CONDUIT_Y - STEP_Y - 13, '7');
  box(g, x + 8, STEP_Y + 13, 1, CONDUIT_Y - STEP_Y - 13, '7');
  box(g, x + 4, STEP_Y + 10, 3, 1, '7');
}

export const pipelineRoom: PixelSprite = (() => {
  const g = grid(W, H);
  wall(g, [], 3);
  wainscot(g, 40);
  // Collect: the teal log. Clean: the teal check. Analyze: three bars. Model: two rising bars and a dotted
  // taller one, the guess.
  // Decide: a Star shirt. All drawn as 5-wide marks inside 7x6 screens.
  const marks: string[][] = [
    ['tTTTt', 'tTwTt', 'tTTTt', 'tTTTt', 'wwwwx'],
    ['....T', '...Tt', 'T.Tt.', 'tTt..', '.t...'],
    ['..y..', '..G..', 'w.G..', 'w.GB.', 'w.GB.'],
    ['....G', '.....', '..y.G', '..G..', 'y.G.G'],
    ['yG.Gg', 'GGGGg', '.GwG.', '.yGg.', '.ggg.'],
  ];
  STEP_XS.forEach((x, k) => station(g, x, marks[k]));
  // The conduit: a steel pipe with a glass channel (its packets are a layer), flanges every 14 px.
  box(g, 4, CONDUIT_Y - 1, 72, 1, '9');
  box(g, 4, CONDUIT_Y, 72, 1, 'Z');
  box(g, 4, CONDUIT_Y + 1, 72, 1, '7');
  for (let x = 10; x < 76; x += 14) box(g, x, CONDUIT_Y - 2, 1, 5, '8');
  // Little arrows between the boxes, the way the data flows: left to right.
  for (const x of STEP_XS.slice(1)) stampRows(g, ['X.', 'XX', 'X.'], x - 3, STEP_Y + 5);
  floor(g);
  return fspr('fa1s-pipeline-room', rowsOf(g));
})();

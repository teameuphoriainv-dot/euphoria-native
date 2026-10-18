/**
 * The places of IF8's story drawn as shapes: the small fund box on Deon's table, the fund up close on
 * the workbench, Deon's cork board on the garage wall, and the Friday calendar. if8-story.ts lays them
 * over IF4's driveway and bench (imported read-only) to make the frames.
 *
 * Same rules as the kit, IF1 and IF4: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE. Every frame's outer five pixels are wall, sky or ground only: StoryVignette fades
 * them into the lesson background (STORY_FEATHER_PX), so the picture blends into the screen.
 *
 * THE FUND is the object lesson 6 drew (if6-props.ts): a wooden box seen a little from above, a
 * compartment per company, each company's pieces 2x2 squares lit on their upper left, then a planked
 * front. Its companies are IF6's card-stripe colours (gold, green, blue, pink), never teal or orchid
 * (Sriyan's and Sid's), so a share, a white card with a dot of each, visibly comes out of this box.
 *
 * THE BOARD GEOMETRY the lesson data relies on (lesson-spec.md section 3.2):
 *   Friday k's coin at (6, ROW_Y[k]), its shares from (15, ROW_Y[k] + 1), 4x4 cards 1px apart, 10 to
 *   a row (a 10-share row ends at x 63); a shelf under each row; screen 6's arrow at (68, 13) and the
 *   second arrow of `ups-downs` at (68, 26), so x 66..74 stays bare cork on rows 12..32.
 *   The bare board (screen 7): two columns of 5 hang from row 12 at x 10 and x 38 (Sid's 30 reach row
 *   40), pixel Atlas sits on a peg shelf at (63, 20), the jar stands on the bench at (47, 35).
 *   The bench top is row 42; its plank front, from row 44, carries the floor labels at y 46.
 *
 * SHARED WITH IF19 (if19-story.ts, read-only there): `fundCrate()` and `CRATE`. IF19 cuts the crate
 * and its shadow out as 30x20 from (CRATE.x, CRATE.y), so the box, its heaped pieces and the shadow all
 * stay inside x CRATE.x..CRATE.x + CRATE.w + 4, rows CRATE.y..CRATE.y + 19.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';

const W = 80;
const H = 60;

/* ── the companies (IF6's Hue, lit from the upper left) ────────────────────────────────────────── */

/**
 * One company's colour as [light, base, dark, deep]: IF6's card-stripe hues (if6-props.ts), lit from
 * the upper left, plus the deep step its pieces' seams sink into when they are packed in a box.
 */
type Hue = readonly [string, string, string, string];
const GOLD: Hue = ['y', 'G', 'g', 'O'];
const GREEN: Hue = ['N', 'N', 'n', 'n'];
const BLUE: Hue = ['B', 'B', 'b', 'u'];
const PINK: Hue = ['F', 'F', 'f', 'I'];
/** Left to right, the order of a share's dots (gold, green over blue, pink). */
const COMPANIES: readonly Hue[] = [GOLD, GREEN, BLUE, PINK];

/** One piece of one company, 2x2 lit on its upper left (IF6's piece). */
function piece(g: Grid, x: number, y: number, [lit, base, dark]: Hue): void {
  put(g, x, y, lit);
  put(g, x + 1, y, base);
  put(g, x, y + 1, base);
  put(g, x + 1, y + 1, dark);
}

/**
 * A compartment packed with one company's pieces, 5x8: 2x2 pieces (L lit, B base, D dark) laid like
 * bricks, a row offset from the rows above and below, their seams sunk in the company's deep step (X),
 * so it reads as a heap of that company and not as a grid of windows. Neighbouring compartments take
 * the two courses in turn, so the four heaps do not stand in step.
 */
const PACKED = [
  ['LBXLB', 'BDXBD', 'XXXXX', 'XLBXL', 'XBDXB', 'XXXXX', 'LBXLB', 'BDXBD'],
  ['XLBXL', 'XBDXB', 'XXXXX', 'LBXLB', 'BDXBD', 'XXXXX', 'XLBXL', 'XBDXB'],
] as const;

/* ── the small fund box on Deon's table (driveway frames) ──────────────────────────────────────── */

/**
 * The fund, 8x7, on the RIGHT end of Deon's table (the busy frame stacks shirts on the left end): the
 * same wooden box in miniature, four compartments with a piece of a different company poking up out of
 * each (IF6's small box), a lit rim, a planked front lit on the left. Frame art: the beat 1 coin slides
 * over its mouth and fades there, so it needs no CONTAINERS entry.
 */
export const fundBox = spr('if8s-fund-box', [
  '.y.N.B.F',
  'hGANABAf',
  'hhhhhhhA',
  'hAAAAAAa',
  'haaadaaa',
  'hAAAAAAa',
  '.aaaaaa.',
]);
/** Where the box stands: x 48..55, rows 30..36, its foot on the table top (row 37). */
export const FUND_AT = { x: 48, y: 30 } as const;

/* ── the fund up close (story beat 2) ──────────────────────────────────────────────────────────── */

/** The fund close up, on IF4's bench: x 17..41 (25 wide), rows 18..35, standing on the bench top (36). */
export const CRATE = { x: 17, y: 18, w: 25, h: 18 } as const;
/** The far rim of the box (its pieces heap proud of it on row CRATE.y) and the near rim, lit. */
const BACK_RIM = CRATE.y + 1;
const FRONT_RIM = CRATE.y + 10;

/**
 * The fund close up, 25x18 in an 80x60 sprite: IF6's wooden box seen a little from above. The open top
 * shows four compartments, one per company, each packed with that company's pieces (PACKED: 2x2
 * squares lit on their upper left, laid like bricks), with one more piece heaped proud of the far rim,
 * so the box reads as full. Then the near rim, lit, and a front of three planks
 * with dark seams, lit down its left post and shaded down its right. Its shadow falls right, on the
 * bench top, away from the lamp's side of the room.
 */
export function fundCrate(): PixelSprite {
  const g = grid(W, H);
  const { x: x0, y: y0, w } = CRATE;
  const bottom = y0 + CRATE.h - 1;
  // The open top: the box's dark floor, the far rim lit by the room, the side walls and the dividers.
  box(g, x0 + 1, BACK_RIM + 1, w - 2, FRONT_RIM - BACK_RIM - 1, 'd');
  box(g, x0, BACK_RIM, w, 1, 'A');
  box(g, x0 + 1, BACK_RIM, w - 2, 1, 'h');
  box(g, x0, BACK_RIM, 1, FRONT_RIM - BACK_RIM, 'h');
  box(g, x0 + w - 1, BACK_RIM, 1, FRONT_RIM - BACK_RIM, 'a');
  for (let k = 1; k < COMPANIES.length; k += 1) box(g, x0 + k * 6, BACK_RIM + 1, 1, FRONT_RIM - BACK_RIM - 1, 'A');
  // The pieces: each compartment packed full, then one more heaped proud of the far rim, set left or
  // right by turns so the four heaps do not stand in step.
  COMPANIES.forEach((hue, k) => {
    const cx = x0 + 1 + k * 6;
    const [lit, base, dark, deep] = hue;
    const paint: Record<string, string> = { L: lit, B: base, D: dark, X: deep };
    stampRows(g, (PACKED[k % 2] ?? PACKED[0]).map((r) => [...r].map((c) => paint[c] ?? c).join('')), cx, BACK_RIM + 1);
    piece(g, cx + (k % 2 === 0 ? 1 : 2), y0, hue);
  });
  // The near rim, then the front: three planks with dark seams, the left post lit, the right in shade.
  box(g, x0, FRONT_RIM, w, 1, 'h');
  for (let y = FRONT_RIM + 1; y < bottom; y += 1) box(g, x0, y, w, 1, (y - FRONT_RIM) % 3 === 0 ? 'a' : 'A');
  for (let y = FRONT_RIM + 1; y < bottom; y += 1) if ((y - FRONT_RIM) % 3 !== 0) put(g, x0 + 8 + (Math.floor((y - FRONT_RIM) / 3) % 2) * 9, y, 'a');
  box(g, x0, FRONT_RIM, 1, bottom - FRONT_RIM, 'h');
  box(g, x0 + w - 1, FRONT_RIM, 1, bottom - FRONT_RIM + 1, 'a');
  box(g, x0 + 1, bottom, w - 2, 1, 'a');
  // Its shadow darkens the bench's lit lip to its right, away from the lamp's side of the room.
  box(g, x0 + w, 36, 4, 1, 'A');
  return spr('if8s-crate', rowsOf(g));
}

/* ── the Friday calendar (still `auto`) ────────────────────────────────────────────────────────── */

/**
 * A month on the garage wall, 15x15, in IF1's calendar shape (two rings over a binding, a white page),
 * its binding grey so the only colour on it is gold: a dark line for the month's name, then seven days
 * across and four weeks down, every day a grey dot but the fifth column, Fridays, each a gold dot. The
 * same day every week is the habit. No digits: a dot is a day, not a count. Never red (a loss, here).
 */
export const calendar: PixelSprite = (() => {
  const g = grid(15, 15);
  // The two rings over the binding, then the binding: lit top, a shaded right end.
  for (const rx of [3, 11]) {
    put(g, rx, 0, 'x');
    put(g, rx, 1, 'X');
  }
  box(g, 0, 2, 15, 1, 'x');
  box(g, 0, 3, 15, 1, 'X');
  put(g, 14, 2, 'X');
  put(g, 14, 3, 'D');
  // The page, shaded down its right edge and along its foot; the month's name; the days.
  box(g, 0, 4, 14, 10, 'w');
  box(g, 14, 4, 1, 11, 'x');
  box(g, 0, 14, 15, 1, 'x');
  box(g, 4, 5, 6, 1, 'X');
  for (let week = 0; week < 4; week += 1) for (let day = 0; day < 7; day += 1) put(g, 1 + day * 2, 7 + week * 2, day === 4 ? 'G' : 'x');
  return spr('if8s-calendar', rowsOf(g));
})();

/* ── the cork board on the garage wall (screens 2, 4, 6, 7) ────────────────────────────────────── */

/** The lamp over the board, top right: the same hanging lamp as IF4's bench close-up. */
export const BOARD_LAMP = { x: 67, y: 2 } as const;
/** The board's wooden frame, outer edge: x 2..77, rows 9..41. The cork inside: x 4..75, rows 11..40. */
export const BOARD = { x: 2, y: 9, w: 76, h: 33 } as const;
export const CORK = { x: 4, y: 11, w: 72, h: 30 } as const;
export const BENCH_TOP = 42;
/** Friday k's row: its coin at (COIN_X, ROW_Y[k]), its shares from (SHARES_X, ROW_Y[k] + 1). */
export const ROW_Y = [13, 22, 31] as const;
export const COIN_X = 6;
export const SHARES_X = 15;
/** The shelf under a row's shares: from the coin's socket to a pixel past a 10-share row. */
const SHELF = { x: SHARES_X - 2, w: 52 } as const;
/** A Friday's empty coin socket, 6x6: the coin's silhouette sunk into the cork. */
const SOCKET = ['.dddd.', 'dddddd', 'dddddd', 'dddddd', 'dddddc', '.dccc.'];
/** Screen 7's two columns hang from row 12 at these x; Atlas's peg shelf under (63, 20). */
export const COLUMN_X = [10, 38] as const;
const COLUMN_W = 24;
export const PERCH = { x: 64, y: 32, w: 10 } as const;
/** The brass nails that hold the board to the wall, on its top rail (two twinkle: if8-story.ts). */
export const NAILS = [{ x: 8, y: 9 }, { x: 70, y: 9 }] as const;

/** IF4's wall boards (if4-places.ts draws them the same way; it does not export them). */
function boards(g: Grid, x0: number, y0: number, w: number, h: number): void {
  for (let y = y0; y < y0 + h; y++) {
    const band = Math.floor((y - y0) / 4);
    const k = (y - y0) % 4;
    for (let x = x0; x < x0 + w; x++) put(g, x, y, k === 3 ? 'l' : (x + band * 11) % 23 === 0 ? 'l' : k === 0 ? 'j' : 'i');
  }
}

/** A fixed scatter, 0..1 per cell: an integer hash, so no rows, columns or diagonals line up. */
function scatter(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/**
 * Night cork: the dark cork e with pale grains (c), most of them under the lamp in the top right and
 * thinning across the board, so the board is lit from where the lamp hangs. No two grains touch, even
 * corner to corner, so the texture never forms a line, and nothing darker than the cork is scattered,
 * so no grain reads as a stray mark beside a coin. A pixel of inner shadow under the top rail and beside
 * the left rail gives the frame its depth.
 */
function cork(g: Grid): void {
  const { x: cx, y: cy, w, h } = CORK;
  const lamp = { x: BOARD_LAMP.x + 2, y: BOARD_LAMP.y + 5 };
  const grain = (x: number, y: number) => g[y]?.[x] === 'c';
  for (let y = cy; y < cy + h; y++) {
    for (let x = cx; x < cx + w; x++) {
      put(g, x, y, 'e');
      if (grain(x - 1, y) || grain(x - 1, y - 1) || grain(x, y - 1) || grain(x + 1, y - 1)) continue;
      const near = Math.hypot((x - lamp.x) / 1.5, y - lamp.y);
      const p = scatter(x, y);
      if (p < (near < 18 ? 0.16 : near < 36 ? 0.09 : 0.05)) put(g, x, y, 'c');
    }
  }
  box(g, cx, cy, w, 1, 'd');
  box(g, cx, cy, 1, h, 'd');
}

/**
 * The garage wall close up with Deon's board: IF4's plank wall under a dark ceiling, the board in a
 * two-pixel wooden frame (lit top and left, shaded right and bottom, two brass nails in its top rail),
 * resting on the workbench top (row 42) whose plank front fills the floor band. `rows` draws the three
 * Friday rows (a coin socket and a shelf each); without it the cork is bare but for screen 7's brass
 * tacks over each column and Atlas's peg shelf.
 */
export function boardWall(rows: boolean): PixelSprite {
  const g = grid(W, H);
  boards(g, 0, 0, W, BENCH_TOP);
  box(g, 0, 0, W, 2, 'l');
  // The lamp's cord from the ceiling.
  box(g, BOARD_LAMP.x + 2, 0, 1, BOARD_LAMP.y, 'D');
  // The frame: lit along the top and left, in shade along the right and bottom, mitred at the corners.
  const { x: bx, y: by, w: bw, h: bh } = BOARD;
  box(g, bx, by, bw, 1, 'h');
  box(g, bx, by + 1, bw, 1, 'A');
  box(g, bx, by, 1, bh, 'h');
  box(g, bx + 1, by + 1, 1, bh - 1, 'A');
  box(g, bx + bw - 2, by + 1, 1, bh - 1, 'A');
  box(g, bx + bw - 1, by, 1, bh, 'a');
  box(g, bx + 1, by + bh - 1, bw - 1, 1, 'a');
  box(g, bx + 2, by + bh - 2, bw - 4, 1, 'A');
  put(g, bx + bw - 1, by, 'A');
  put(g, bx, by + bh - 1, 'A');
  cork(g);
  // Two brass nails in the top rail: a lit head over its shade.
  for (const n of NAILS) stampRows(g, ['oO'], n.x, n.y);
  if (rows) {
    for (const ry of ROW_Y) {
      // The shelf the cards stand on: a lit top, its shadow on the cork under it, a dark end grain.
      box(g, SHELF.x, ry + 5, SHELF.w, 1, 'h');
      box(g, SHELF.x, ry + 6, SHELF.w, 1, 'a');
      put(g, SHELF.x + SHELF.w - 1, ry + 5, 'A');
      // The coin socket: a dark round recess in the coin's own shape, its lower lip catching the lamp
      // (light from the upper left falls on the far wall of a hole). Hidden once the coin is in.
      stampRows(g, SOCKET, COIN_X, ry);
    }
  } else {
    // Screen 7: a brass tack over each column's top corners, where its cards hang.
    for (const cx of COLUMN_X) for (const tx of [cx + 1, cx + COLUMN_W - 3]) stampRows(g, ['oO'], tx, CORK.y);
    // Atlas's peg shelf: a lit top on two brackets.
    box(g, PERCH.x, PERCH.y, PERCH.w, 1, 'h');
    box(g, PERCH.x, PERCH.y + 1, PERCH.w, 1, 'a');
    put(g, PERCH.x + 1, PERCH.y + 2, 'a');
    put(g, PERCH.x + PERCH.w - 2, PERCH.y + 2, 'a');
  }
  // The workbench: a lit edge, then IF4's plank front with staggered seams.
  box(g, 0, BENCH_TOP, W, 1, 'h');
  box(g, 0, BENCH_TOP + 1, W, 1, 'A');
  for (let y = BENCH_TOP + 2; y < H; y++) {
    const k = (y - BENCH_TOP - 2) % 6;
    box(g, 0, y, W, 1, k === 5 ? 'd' : k === 0 ? 'A' : 'a');
    if (k !== 5) for (const sx of [26, 52]) put(g, sx + (Math.floor((y - BENCH_TOP - 2) / 6) % 2) * 5, y, 'd');
  }
  return spr(rows ? 'if8s-board-wall' : 'if8s-board-wall-bare', rowsOf(g));
}

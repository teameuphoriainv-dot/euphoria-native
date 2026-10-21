/**
 * The places of IF23's pictures ("Sell and wait?", the short lesson after lesson 22's story) drawn as
 * shapes: the chalkboard on Moon Tees' garage wall, now carrying Sid's fund (lesson 6: a fund that copies
 * the S&P 500, lesson 16: "a fund that holds 500 big US companies") instead of lesson 19's Skyhop.
 * if23-story.ts lays it under IF1's lamp to make the frames and stills.
 *
 * The same board as lesson 19 (if19-places.ts draws it the same way and exports none of its helpers):
 * IF4's plank wall, a two-pixel wooden frame lit top and left, a dark green slate with old eraser swipes,
 * a tray with chalk and an eraser. Light from the left, outlines in the deep steps (never K on the dark
 * canvas), keys from STORY_PALETTE, no digits or words in pixels. Every place's outer five pixels are wall
 * only: StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * WHAT IS DRAWN ON IT, by stage:
 *   drop, jump, calm  an Example price of one piece of Sid's fund, in chalk, on a ZERO-BASED scale ($0 is
 *                     the chalk axis on row 44, every $1 is 0.24 rows, lesson 19's own scale), so the drop
 *                     is drawn its true size: $100 on row 20, $90 on row 22, $70 on row 27. The line is
 *                     drawn as far as the stage; data never moves like a price (AGENTS.md), so a toggle
 *                     crossfades between the stages' frames.
 *   days              REAL DATA (FRED SP500, 2016-10-21 to 2026-10-20): a 10-year time line across the
 *                     middle, with the S&P 500's 10 best days as green tiles stacked above it and its 10
 *                     worst as amber tiles stacked below it, each at its date (DAY_SPOTS).
 *   long              a long schematic line with dips that ends far higher: the takeaway's picture.
 *
 * THE GEOMETRY the lesson data relies on: CHART's vertices (the lesson's dots and labels are placed by
 * them), and the empty right half of the slate in `drop` (x 40 to 70, rows 10 to 40), where pixel Atlas
 * floats in story beat 3.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';

const W = 80;
const H = 60;

/** The board's wooden frame, outer edge: x 6..73, rows 7..47. The slate inside: x 8..71, rows 9..46. */
export const BOARD = { x: 6, y: 7, w: 68, h: 41 } as const;
export const SLATE = { x: 8, y: 9, w: 64, h: 38 } as const;
/** The chalk tray's lit lip, a row under the frame. */
const TRAY_Y = 48;
/** IF1's hanging lamp over the middle of the board; its glass, where the flame layer goes, is (37, 5). */
export const BOARD_LAMP = { x: 36, y: 2 } as const;

type Pt = readonly [number, number];

/**
 * One piece of Sid's fund, Example prices, zero-based (header): calm around $100, the drop to the low
 * ($70), the jump (to $90) a few days later, then the slower climb and calm around $100 again.
 */
export const CHART = {
  axisY: 44,
  axisX: 11,
  before: [[13, 20], [15, 19], [17, 20], [19, 21], [21, 20], [23, 19], [25, 20]] as const,
  drop: [[28, 22], [30, 25]] as const,
  low: [33, 27] as const,
  top: [36, 22] as const,
  after: [[38, 23], [41, 22], [44, 21], [47, 21], [50, 20], [53, 19], [56, 20], [59, 20], [62, 19], [65, 20]] as const,
  end: [68, 20] as const,
};

/**
 * The takeaway's long line: schematic, no prices. Two dips on the way (one deep, one shallow), each
 * climbed back, and an end far higher than the start. Its end is where the gold dot rides.
 */
export const LONG = {
  path: [[13, 38], [16, 37], [18, 38], [21, 35], [24, 33], [26, 34], [29, 31], [31, 32], [33, 38], [35, 34], [38, 29], [41, 30], [44, 26], [46, 28], [48, 24], [50, 23], [52, 28], [54, 23], [57, 20], [60, 21], [63, 17], [66, 15]] as const,
  end: [68, 13] as const,
};

/*
 * THE 10 BEST AND 10 WORST DAYS (FRED SP500 daily closes, 2016-10-21 to 2026-10-20; one day's change is
 * its close over the day before's). Time runs from x 12 (Oct 2016) to x 70 (Oct 2026), 5.8 px a year; each
 * spot is a 3-wide column centred on its dates. Best: 2018-12-26; 2020-03-02, 03-10, 03-13, 03-17, 03-24,
 * 03-26, 04-06; 2022-11-10; 2025-04-09. Worst: 2020-02-27, 03-09, 03-11, 03-12, 03-16, 03-18, 04-01, 06-11
 * (June 11 lands at x 33.1, inside the spring column); 2025-04-03, 04-04. 8 of the 10 best came 1 to 8 days
 * after one of the 10 worst; 2018-12-26 and 2022-11-10 did not.
 */
export const DAYS_AXIS_Y = 28;
export const DAY_SPOTS = [
  { x: 24, best: 1, worst: 0 },
  { x: 31, best: 7, worst: 8 },
  { x: 46, best: 1, worst: 0 },
  { x: 60, best: 1, worst: 2 },
] as const;
/** The start of each calendar year from 2017 to 2026 on the time line (x 12 is 2016-10-21). */
const YEAR_TICKS = [13, 19, 25, 31, 36, 42, 48, 54, 60, 65];

export type FundBoardStage = 'drop' | 'jump' | 'calm' | 'days' | 'long';

/** IF4's wall boards (if4-, if8- and if19-places draw them the same way; none exports them). */
function boards(g: Grid, x0: number, y0: number, w: number, h: number): void {
  for (let y = y0; y < y0 + h; y++) {
    const band = Math.floor((y - y0) / 4);
    const k = (y - y0) % 4;
    for (let x = x0; x < x0 + w; x++) put(g, x, y, k === 3 ? 'l' : (x + band * 11) % 23 === 0 ? 'l' : k === 0 ? 'j' : 'i');
  }
}

/** The cells of a line from a to b, one per step along its longer axis (vertices included). */
function cells([x0, y0]: Pt, [x1, y1]: Pt): [number, number][] {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  return Array.from({ length: n + 1 }, (_, i) => [Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n)]);
}

/**
 * Chalk: mostly bright, with a dimmer grain where the stick skipped, never on a vertex (the lesson's dots
 * sit there) and never two dim cells in a row, so the line never looks broken at 4x (lesson 19's rule).
 */
const grain = (x: number, y: number) => (x * 13 + y * 7) % 5 === 0;
function chalk(g: Grid, path: readonly Pt[]): void {
  const corners = new Set(path.map(([x, y]) => `${String(x)},${String(y)}`));
  let lastDim = false;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    if (!a || !b) continue;
    for (const [x, y] of cells(a, b)) {
      const dim: boolean = !corners.has(`${String(x)},${String(y)}`) && !lastDim && grain(x, y);
      put(g, x, y, dim ? 'x' : 'w');
      lastDim = dim;
    }
  }
}

/**
 * Sid's fund in chalk, 7x4, top left of the slate: lesson 6's box of many companies' pieces, three pieces
 * of three colours poking up out of it. Whose price this is, as lesson 19's board carried Skyhop's mark.
 */
const FUND_MARK = ['.y.N.F.', 'wwwwwww', 'w.x.x.w', 'wwwwwww'];

/** A best day (green) or a worst day (amber) on the `days` board: 3x2, a lit top row over a shaded one. */
const BEST_TILE = ['mNN', 'nnn'];
const WORST_TILE = ['544', '333'];

/**
 * The garage wall close up with the chalkboard (lesson 19's board, header), with Sid's fund mark and,
 * by `stage`, the Example price line, the real best and worst days, or the long line.
 */
export function fundBoard(stage: FundBoardStage): PixelSprite {
  const g = grid(W, H);
  boards(g, 0, 0, W, H);
  box(g, 0, 0, W, 1, 'l');
  // The lamp's cord, and its warm light on the planks just round it: lit lips first, then the boards.
  const glass = { x: BOARD_LAMP.x + 2, y: BOARD_LAMP.y + 4 };
  box(g, glass.x, 0, 1, BOARD_LAMP.y, 'D');
  for (let y = 1; y < BOARD.y; y++) for (let x = 24; x < 54; x++) {
    const d = Math.hypot((x - glass.x) / 2.6, y - glass.y);
    const ch = g[y]?.[x];
    if (ch === 'j' && d < 5.5) put(g, x, y, d < 3.5 ? 'c' : (x + y) % 2 === 0 ? 'c' : 'j');
    else if (ch === 'i' && d < 3.2) put(g, x, y, 'j');
  }
  // The frame, with mitred corners where each lit edge meets a shaded one.
  const { x: bx, y: by, w: bw, h: bh } = BOARD;
  box(g, bx, by, bw, bh, 'A');
  box(g, bx, by, bw, 1, 'h');
  box(g, bx, by, 1, bh, 'h');
  box(g, bx + bw - 1, by + 1, 1, bh - 1, 'a');
  box(g, bx + 1, by + bh - 1, bw - 1, 1, 'a');
  put(g, bx + bw - 1, by, 'A');
  put(g, bx, by + bh - 1, 'A');
  // The slate, and a soft pool of the lamp's light on its top edge, under the lamp.
  const { x: sx, y: sy, w: sw, h: sh } = SLATE;
  box(g, sx, sy, sw, sh, 'v');
  for (let y = sy; y < sy + 3; y++) for (let x = glass.x - 9; x <= glass.x + 9; x++) {
    const d = Math.abs(x - glass.x) / 3 + (y - sy) * 1.2;
    if (d < 1.6 || (d < 3.2 && (x + y) % 2 === 0)) put(g, x, y, 'V');
  }
  // Old eraser swipes, faint, only where nothing of the lesson's goes (the bottom left, under every line).
  for (const [x, y, w] of [[15, 40, 6], [17, 41, 9], [60, 45, 6]] as const) box(g, x, y, w, 1, 'V');
  stampRows(g, FUND_MARK, 14, 11);

  if (stage === 'days') {
    // The time line across the middle, a tick at the start of each year, then the tiles at their dates.
    box(g, 11, DAYS_AXIS_Y, 60, 1, 'X');
    for (const tx of YEAR_TICKS) put(g, tx, DAYS_AXIS_Y + 1, 'X');
    for (const spot of DAY_SPOTS) {
      for (let k = 0; k < spot.best; k++) stampRows(g, BEST_TILE, spot.x, DAYS_AXIS_Y - 2 - 2 * k);
      for (let k = 0; k < spot.worst; k++) stampRows(g, WORST_TILE, spot.x, DAYS_AXIS_Y + 1 + 2 * k);
    }
  } else {
    // The axes in dim chalk: up the left, and $0 along the bottom; a tick every 8 rows.
    box(g, CHART.axisX, 12, 1, CHART.axisY - 12, 'X');
    box(g, CHART.axisX, CHART.axisY, 58, 1, 'X');
    for (const ty of [20, 28, 36]) put(g, CHART.axisX - 1, ty, 'X');
    if (stage === 'long') chalk(g, [...LONG.path, LONG.end]);
    else {
      const path: Pt[] = [...CHART.before, ...CHART.drop, CHART.low];
      if (stage === 'jump' || stage === 'calm') path.push(CHART.top);
      if (stage === 'calm') path.push(...CHART.after, CHART.end);
      chalk(g, path);
    }
  }
  // The tray: a lit lip and its front, the shadow it throws on the wall; chalk and an eraser on it.
  box(g, bx - 1, TRAY_Y, bw + 2, 1, 'h');
  box(g, bx - 1, TRAY_Y + 1, bw + 2, 1, 'A');
  box(g, bx, TRAY_Y + 2, bw, 1, 'a');
  put(g, bx + bw, TRAY_Y + 1, 'a');
  stampRows(g, ['.hhhhhhA', 'hAAAAAAa', 'xXXXXXXD'], 14, 45);
  stampRows(g, ['wwwwx'], 57, 47);
  stampRows(g, ['wx'], 64, 47);
  put(g, 62, 47, 'x');
  return spr(`if23s-board-${stage}`, rowsOf(g));
}

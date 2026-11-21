/**
 * The places of WM1's story ("Is Sid rich?"), drawn as shapes in the Wealth Management kit's world: an
 * old estate at night, marble and dark foliage, gold kept to money and lamplight (scenes/wm-kit.ts).
 * wm1-story.ts composes them into frames and stills.
 *
 *   pageTable   Sriyan's notebook open on a park table at night, lit by a lamp off the upper left: the
 *               left page lists what Sid owns, the right page what he owes. The lesson's ledger.
 *   parkDusk    Elm Street's park after work: the kit's oak, a bench with Sriyan's savings jar, a hedge,
 *               the kit's lamp post, the street's rooftops against a sunset.
 *   parkGate    the park's iron gate on Elm Street at night: a low stone wall under the lamp, the moon.
 *   pillars     the course's house of five pillars, close: five medallions on the frieze (earn, save,
 *               invest, protect, transfer), drawn unlit; the lesson lights them as actors.
 *
 * MOON TEES IS NOT DRAWN HERE. The shop is CF1's drawing, imported unchanged by wm1-story.ts, so it is
 * the same shop in every pathway (owner check, 2026-10-28).
 *
 * Same rules as the kit and IF4: light from the upper left, outlines in the deep steps, keys from
 * WM1_PALETTE. Every place keeps its outer five pixels to sky, wall, wood, foliage or paving, because
 * StoryVignette fades them (STORY_FEATHER_PX).
 *
 * THE STAGE GRID (wm1.ts places the cast on it; story-motion-pin plays it):
 *   rows 22..43  people in the park frames: Sriyan's ink x 9..20, Sid's ink x 59..70. Floor line row 44.
 *   rows 46..53  the floor lane: label pills.
 *   page         heading pills on rows 10..16, item slots on the left page (PAGE), the result pill on
 *                rows 47..53, pixel Atlas over the gutter at (34, 4).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { wmColumn, wmHedge, wmLampPost, wmOak } from '../scenes/wm-kit';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { MEDALLION_DIM, MEDALLIONS, wmInk, wspr } from './wm1-props';

const W = 80;
const H = 60;

/** The floor line every foot stands on, in the park frames. */
export const FLOOR_Y = 44;

const oak = wmInk(wmOak, 'wm1s-oak');
const hedge = wmInk(wmHedge, 'wm1s-hedge');

/* ── the notebook on the table ─────────────────────────────────────────────────────────────────── */

/** The notebook's pages: the left page (own) and the right page (owe), and the spine between. */
export const PAGE = { top: 9, bottom: 53, left: { x0: 6, x1: 38 }, right: { x0: 41, x1: 73 }, spine: 39 } as const;
/** The ruled lines, every 8 rows: each item sits on one. */
export const RULES = [14, 22, 30, 38, 46] as const;

/** Night wood: planks seven rows deep, a dark seam under each, a lamplit pool from the upper left. */
function table(g: Grid): void {
  for (let y = 0; y < H; y++) {
    const plank = Math.floor(y / 7);
    for (let x = 0; x < W; x++) {
      const seam = y % 7 === 6 || (x + plank * 17) % 31 === 0;
      const d = Math.hypot(x - 4, (y - 2) * 1.3);
      // Two steps of light; only the one row where they meet is checkered, so the pool's edge is soft.
      const edge = (r: number) => Math.abs(d - r) < 0.9 && (x + y) % 2 === 0;
      const wood = d < 22 ? (edge(22) ? 'e' : 'c') : d < 40 ? (edge(40) ? 'H' : 'e') : 'H';
      const grain = (x * 5 + y * 3 + plank * 7) % 23 === 0;
      put(g, x, y, seam ? 'd' : grain ? (wood === 'H' ? 'e' : 'a') : wood);
    }
  }
}

/**
 * Paper under a lamp on the upper left: the left page catches more of it than the right, and the paper
 * darkens a step where it curves down into the spine. Flat fills, no dither, so the page stays quiet.
 */
function paper(g: Grid, x0: number, x1: number, y0: number, y1: number, lit: boolean): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, lit && x < x1 - 2 ? '^' : '=');
}

export const pageTable: PixelSprite = (() => {
  const g = grid(W, H);
  table(g);
  // The cover: teal, a lit edge along its top and left, the page block's edge showing under the pages.
  box(g, 4, 7, 72, 50, ':');
  box(g, 4, 7, 72, 1, 't');
  box(g, 4, 7, 1, 50, 't');
  box(g, 5, 54, 70, 1, '-');
  box(g, 5, 55, 70, 1, 'x');
  // The two pages.
  paper(g, PAGE.left.x0 - 1, PAGE.left.x1, PAGE.top, PAGE.bottom, true);
  paper(g, PAGE.right.x0, PAGE.right.x1 + 1, PAGE.top, PAGE.bottom, false);
  // The ruled lines, stopping short of each page's edges.
  for (const y of RULES) {
    for (let x = PAGE.left.x0 + 2; x <= PAGE.left.x1 - 1; x++) put(g, x, y, '-');
    for (let x = PAGE.right.x0 + 1; x <= PAGE.right.x1 - 1; x++) put(g, x, y, '-');
  }
  // The spine: the pages curving down into it, a dark crease, the stitching.
  for (let y = PAGE.top; y <= PAGE.bottom; y++) {
    put(g, PAGE.spine - 1, y, '-');
    put(g, PAGE.spine, y, 'X');
    put(g, PAGE.spine + 1, y, 'x');
    put(g, PAGE.spine + 2, y, '-');
  }
  for (let y = PAGE.top + 3; y < PAGE.bottom; y += 6) put(g, PAGE.spine, y, 'D');
  // A pencil lying on the right page's foot, point toward the spine.
  stampRows(g, ['..........ffF', '.DXGGGGGGGGy.', 'DXgggggggGG..'].map((r) => r.padEnd(13, '.')), 58, 49);
  // A ribbon bookmark hanging from the spine's foot.
  box(g, PAGE.spine + 1, PAGE.bottom + 1, 1, 4, 'P');
  put(g, PAGE.spine + 1, PAGE.bottom + 5, 'p');
  return wspr('wm1s-page-table', rowsOf(g));
})();

/* ── the park ──────────────────────────────────────────────────────────────────────────────────── */

/** Sriyan's savings jar on the bench (frame art): clear glass, so the week's coins show inside it. */
export const JAR = { x: 28, y: 23, w: 10, h: 12 } as const;
/** The saved coins, bottom up, inside the jar's glass (6x2 each). */
export const JAR_COINS = [
  { x: 30, y: 32 },
  { x: 30, y: 30 },
  { x: 30, y: 28 },
  { x: 30, y: 26 },
] as const;
export const BENCH = { x0: 25, x1: 47, seat: 35 } as const;
export const PARK_LAMP = { x: 72, y: 20 } as const;

/** A dusk sky in four bands, each meeting the next through one checkered row. */
function duskSky(g: Grid, y1: number): void {
  const bands: [number, string][] = [[0, ';'], [8, '!'], [15, '?'], [21, '*']];
  for (let y = 0; y <= y1; y++) for (let x = 0; x < W; x++) {
    let ch = bands[0][1];
    for (const [from, c] of bands) if (y >= from) ch = c;
    // Where one band meets the next, every fourth pixel of the row above takes the lower colour.
    const next = bands.find(([from]) => from === y + 1);
    if (next && (x + y * 2) % 4 === 0) ch = next[1];
    put(g, x, y, ch);
  }
}

/**
 * A clipped hedge as one band (cheaper than stamping the kit's hedge eight times, and the same look): a
 * rounded top in bumps of eight pixels, lit on each bump's upper left, darker at its foot.
 */
function hedgeBand(g: Grid, top: number, bottom: number): void {
  for (let x = 0; x < W; x++) {
    const k = x % 8;
    const crown = top + [2, 1, 0, 0, 0, 1, 1, 2][k];
    for (let y = crown; y <= bottom; y++) put(g, x, y, y === bottom ? '0' : '<');
    if (k >= 1 && k <= 3) put(g, x, crown, '>');
    if (k === 2) put(g, x, crown + 1, '>');
  }
}

/**
 * Elm Street's houses beyond the park: slate gables (mid-dark and cool, so the friends' dark hair reads in
 * front of them), each roof lit on its left slope, chimneys, a few windows lit for the evening.
 */
function rooftops(g: Grid): void {
  const houses: [x0: number, w: number, eave: number, chimney: number][] = [
    [-2, 15, 22, 9],
    [13, 13, 25, -1],
    [26, 16, 21, 30],
    [42, 12, 24, -1],
    [54, 15, 20, 64],
    [69, 13, 23, 73],
  ];
  for (const [x0, w, eave, chimney] of houses) {
    const peak = Math.floor(w / 2);
    for (let i = 0; i < w; i++) {
      const rise = Math.min(i, w - 1 - i, 5);
      const top = eave - rise;
      for (let y = top; y < 34; y++) put(g, x0 + i, y, y === top ? (i <= peak ? 'X' : 'D') : y < eave ? 'k' : 'D');
    }
    if (chimney >= 0) {
      box(g, chimney, eave - 8, 2, 4, 'k');
      put(g, chimney, eave - 8, 'X');
    }
    // Windows under the eaves, some lit.
    for (let wx = x0 + 2; wx < x0 + w - 2; wx += 5) {
      const lit = (wx * 7 + eave) % 3 !== 0;
      box(g, wx, eave + 2, 2, 2, lit ? 'G' : 'k');
      if (lit) put(g, wx, eave + 2, 'y');
    }
  }
}

/** The lawn and the gravel path: grass behind the feet, the path widening toward us from the floor line. */
function lawnAndPath(g: Grid, night: boolean): void {
  for (let y = 36; y < H; y++) for (let x = 0; x < W; x++) {
    const tuft = (x * 3 + y * 5) % 37 === 0;
    put(g, x, y, tuft ? '>' : '<');
  }
  for (let y = FLOOR_Y; y < H; y++) {
    const spread = Math.round(((y - FLOOR_Y) * 10) / (H - FLOOR_Y));
    for (let x = 0; x < W; x++) {
      if (x < 2 - spread || x > 77 + spread) continue;
      const speck = (x * 7 + y * 13) % 31 === 0;
      put(g, x, y, y === FLOOR_Y ? (night ? 'D' : 'X') : speck ? 'D' : 'k');
    }
  }
}

/** The bench: slatted back, a lit seat edge, iron legs. Sriyan's jar stands on its left end. */
function bench(g: Grid): void {
  const { x0, x1, seat } = BENCH;
  for (const y of [seat - 6, seat - 4]) {
    box(g, x0, y, x1 - x0 + 1, 1, 'h');
    box(g, x0, y + 1, x1 - x0 + 1, 1, 'A');
  }
  box(g, x0, seat, x1 - x0 + 1, 1, 'h');
  box(g, x0, seat + 1, x1 - x0 + 1, 1, 'a');
  for (const lx of [x0 + 1, x1 - 1]) {
    box(g, lx, seat - 7, 1, 7, 'D');
    box(g, lx, seat + 2, 1, FLOOR_Y - seat - 2, 'D');
    put(g, lx - 1, FLOOR_Y - 1, 'D');
    put(g, lx + 1, FLOOR_Y - 1, 'D');
  }
  // The jar: a lid, a rim, a clear glass body lit on its left (its inside left open, so what is in it shows).
  const { x, y, w, h } = JAR;
  box(g, x + 2, y, w - 4, 2, 'X');
  box(g, x + 2, y, w - 4, 1, 'x');
  box(g, x + 1, y + 2, w - 2, 1, 'x');
  for (let j = y + 3; j < y + h - 1; j++) {
    put(g, x, j, 'x');
    put(g, x + w - 1, j, 'X');
  }
  box(g, x + 1, y + h - 1, w - 2, 1, 'x');
  put(g, x + 1, y + 3, 'x');
  put(g, x + w - 2, y + 3, 'X');
  for (let j = y + 4; j < y + 9; j += 2) put(g, x + 1, j, 'w');
}

export const parkDusk: PixelSprite = (() => {
  const g = grid(W, H);
  duskSky(g, 35);
  rooftops(g);
  // The far hedge along the park's edge, behind everyone's legs.
  hedgeBand(g, 30, 36);
  lawnAndPath(g, false);
  stampRows(g, oak.rows, -9, 4);
  bench(g);
  stampRows(g, wmLampPost.rows, PARK_LAMP.x, PARK_LAMP.y);
  return wspr('wm1s-park-dusk', rowsOf(g));
})();

/* ── the park gate ─────────────────────────────────────────────────────────────────────────────── */

/*
 * Sid's bike leans on the low wall at (34, 34), right of centre, so its box (x 34 to 50) stays clear of the
 * value pills the page's "Spread out" state puts at x 17 to 38: the toggle crossfades between the gate and
 * the page, and a leaving pill may never pass over the bike. NO RACK (check round, 2026-10-29): two hoops
 * filled exactly the bike's box, crossed its frame and tires, and merged with its white outline once it was
 * gone, so at 4x the turning point read as a tangle. On bare stone the bike, and then its outline, read alone.
 */
export const GATE_LAMP = { x: 72, y: 20 } as const;

export const parkGate: PixelSprite = (() => {
  const g = grid(W, H);
  box(g, 0, 0, W, 40, 'K');
  // A faint band of glow low in the sky from the town: a solid band, its top edge broken every fourth pixel.
  box(g, 0, 21, W, 5, 'k');
  for (let x = 0; x < W; x += 4) put(g, x, 20, 'k');
  // The hedge and the oak's canopy inside the fence.
  hedgeBand(g, 27, 34);
  for (let y = 35; y < FLOOR_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, (x * 3 + y * 5) % 29 === 0 ? '>' : '<');
  stampRows(g, oak.rows.slice(0, 22), -12, 0);
  // The iron fence: a top rail, spear-tipped bars every fourth pixel, a lower rail; the bars nearest the
  // lamp catch its light.
  for (let x = 0; x < W; x++) {
    put(g, x, 25, 'D');
    put(g, x, 39, 'D');
  }
  for (let x = 2; x < W; x += 4) {
    const near = x > 58;
    put(g, x, 22, near ? 'x' : 'X');
    put(g, x, 23, near ? 'X' : 'D');
    for (let y = 24; y < FLOOR_Y; y++) put(g, x, y, near && y < 32 ? 'X' : 'D');
  }
  // The stone gate pier on the left: dressed blocks lit on the left, a capstone.
  for (let y = 17; y < FLOOR_Y; y++) for (let x = 0; x < 6; x++) {
    const joint = (y - 17) % 5 === 4 || (x === 3 && Math.floor((y - 17) / 5) % 2 === 0);
    put(g, x, y, joint ? 'D' : x === 0 ? 'x' : 'X');
  }
  box(g, 0, 15, 7, 1, 'x');
  box(g, 0, 16, 7, 1, 'X');
  // The fence stands on a low stone wall, lit grey, so the bike's dark tires and blue frame read in front
  // of it. The wall ends in a squared pier short of the lamp: Sid stands in the gate's opening, where his
  // grey trousers are seen against the dark hedge, not against grey stone.
  const WALL_END = 52;
  box(g, 6, 36, WALL_END - 6, 1, 'x');
  for (let y = 37; y < FLOOR_Y; y++) for (let x = 6; x < WALL_END; x++) {
    const joint = y === 40 || (x + (y < 40 ? 0 : 5)) % 10 === 0;
    put(g, x, y, joint ? 'D' : 'X');
  }
  for (let y = 33; y < FLOOR_Y; y++) {
    put(g, WALL_END, y, y === 33 ? 'x' : 'X');
    put(g, WALL_END + 1, y, 'D');
  }
  // The sidewalk: paving slabs, joints every eight pixels, a curb lit by the lamp.
  for (let y = FLOOR_Y; y < H; y++) for (let x = 0; x < W; x++) {
    const joint = (x + (Math.floor((y - FLOOR_Y) / 5) % 2) * 4) % 8 === 0 || (y - FLOOR_Y) % 5 === 4;
    put(g, x, y, y === FLOOR_Y ? 'X' : joint ? 'K' : 'k');
  }
  stampRows(g, wmLampPost.rows, GATE_LAMP.x, GATE_LAMP.y);
  return wspr('wm1s-park-gate', rowsOf(g));
})();

/* ── the house of five pillars ─────────────────────────────────────────────────────────────────── */

/** The five medallions' top-left corners on the frieze, in the lesson's order. */
export const MEDALLION_AT = [
  { x: 6, y: 9 },
  { x: 20, y: 9 },
  { x: 34, y: 9 },
  { x: 48, y: 9 },
  { x: 62, y: 9 },
] as const;

export const pillars: PixelSprite = (() => {
  const g = grid(W, H);
  box(g, 0, 0, W, H, 'K');
  // The pediment: a low gable, its raking cornice lit on the left slope, the dark tympanum, the kit's
  // gold oak (the family tree the house holds up) in the middle.
  for (let y = 1; y <= 7; y++) {
    const half = Math.round(((y - 1) * 37) / 6);
    const x0 = 39 - half;
    const x1 = 40 + half;
    for (let x = x0; x <= x1; x++) put(g, x, y, x <= x0 + 1 ? 'w' : x >= x1 - 1 ? 'X' : y === 1 ? 'x' : 'D');
  }
  stampRows(g, ['..yG..', '.yGGg.', 'gGGgg.', '..g...', '.ggg..'], 37, 2);
  box(g, 2, 7, 76, 1, 'w');
  box(g, 2, 8, 76, 1, 'X');
  // The frieze: marble, a dark panel under each medallion, triglyphs between.
  for (let y = 9; y < 22; y++) for (let x = 3; x < 77; x++) put(g, x, y, x < 5 ? 'w' : 'x');
  for (const m of MEDALLION_AT) box(g, m.x - 1, m.y - 1, 14, 14, 'D');
  const dims = [MEDALLIONS.earn, MEDALLIONS.save, MEDALLIONS.invest, MEDALLIONS.protect, MEDALLIONS.transfer];
  MEDALLION_AT.forEach((m, i) => stampRows(g, MEDALLION_DIM(dims[i]), m.x, m.y));
  for (const tx of [18, 32, 46, 60]) for (let y = 9; y < 22; y++) put(g, tx, y, y % 2 === 0 ? 'X' : 'w');
  // The architrave.
  box(g, 2, 22, 76, 1, 'w');
  box(g, 2, 23, 76, 1, 'X');
  // The back wall between the columns, with a lamplit doorway in each bay.
  for (let y = 24; y < 42; y++) for (let x = 3; x < 77; x++) put(g, x, y, y < 26 ? 'K' : 'k');
  for (const dx of [17, 31, 45, 59]) {
    for (let y = 29; y < 42; y++) {
      put(g, dx, y, 'O');
      put(g, dx + 1, y, 'g');
      put(g, dx + 2, y, 'O');
    }
  }
  // Five columns, one under each medallion.
  const column = [...wmColumn.rows.slice(0, 16), ...wmColumn.rows.slice(18)];
  for (const m of MEDALLION_AT) stampRows(g, column, m.x + 2, 24);
  // Three steps, each wider than the one above.
  for (let k = 0; k < 3; k++) {
    const y = 42 + k * 2;
    box(g, 2 - k, y, 76 + 2 * k, 1, 'w');
    box(g, 2 - k, y + 1, 76 + 2 * k, 1, 'X');
  }
  // The lawn, a gravel walk up the middle, hedges either side.
  for (let y = 48; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, (x * 3 + y * 5) % 13 === 0 ? '>' : '<');
  for (let y = 48; y < H; y++) {
    const half = 9 + Math.round((y - 48) * 0.8);
    for (let x = 40 - half; x < 40 + half; x++) put(g, x, y, (x * 7 + y * 13) % 17 === 0 ? 'D' : 'k');
  }
  stampRows(g, hedge.rows, -3, 47);
  stampRows(g, hedge.rows, 71, 47);
  return wspr('wm1s-pillars', rowsOf(g));
})();

/**
 * The places of GE1's story ("The harbor fair"), drawn as shapes: the Moon Tees stall on the boardwalk
 * at the harbor fair (at dusk, then at night), Sriyan's list close up, the whole harbor town from the
 * hill, and the whole country from high above. ge1-story.ts composes them into frames and stills.
 *
 * THE COURSE'S WORLD. Global Economics is a harbor at dusk (scenes/ge-kit.ts): indigo and violet sky, a
 * low red sun, dark water, ships and cranes. The fair stands on the boardwalk of that harbor, so the
 * story opens in the same picture the pathway's opener and backdrop paint, and the zoom-out ends on the
 * pathway's own subject, a whole country.
 *
 * Same rules as the IF stories: light from the left, outlines in the deep steps, keys from GE1_PALETTE.
 * Every place keeps its outer five pixels to sky, water, wood or land only, because StoryVignette fades
 * them into the lesson background (STORY_FEATHER_PX).
 *
 * THE STAGE GRID every fair frame keeps (IF4's, so the shared cast stands where it always stands):
 *   rows 1..15   the sky band: the Ferris wheel behind the stall, pixel Atlas, thought bubbles.
 *   rows 22..43  people: Sriyan's ink at x 9..20, Deon at DEON_AT, Sid's ink at x 59..70.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the floor band: floor label pills and things set down.
 * Behind the friends' heads is dark water, so dark hair, warm skin and the teal and orchid hoodies read.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { deon, spr } from './ge1-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the fair frames (story-motion-pin finds him there as a cast figure). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The table top: Deon's hands rest on its ends. */
export const TABLE_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;
/** The stall: posts, awning and the two shirt rails either side of Deon. */
export const STALL = { x0: 22, x1: 57, awningTop: 15 } as const;
export const RAIL_L = { x: 25, y: 22 } as const;
export const RAIL_R = { x: 47, y: 22 } as const;
/** The Ferris wheel behind the stall: hub and radius. Only the part above the awning shows. */
export const WHEEL = { cx: 40, cy: 9, r: 7 } as const;
/** The low sun on the right of the horizon (dusk only). */
export const SUN = { x: 73, y: 20 } as const;
export const HORIZON_Y = 20;
/** The boardwalk's two lamp posts (x of each post) and the row their lanterns hang from. */
export const LAMP_POSTS = [2, 76] as const;
export const LAMP_TOP = 16;

type Mode = 'dusk' | 'night';

/* ── the sky, the sea and the boardwalk ────────────────────────────────────────────────────────── */

/** Bands with stepped edges (a few long runs, never a dither: each run is one rect). */
function bands(g: Grid, rows: [number, string][], step: (x: number, y: number) => number): void {
  for (let y = 0; y < HORIZON_Y; y++) {
    for (let x = 0; x < W; x++) {
      const yy = y + step(x, y);
      let key = rows[0][1];
      for (const [from, k] of rows) if (yy >= from) key = k;
      put(g, x, y, key);
    }
  }
}

const DUSK: [number, string][] = [[0, 'K'], [5, 'k'], [9, '0'], [12, '6'], [14, 'E'], [16, 'I'], [18, '2']];
const NIGHT: [number, string][] = [[0, 'K'], [7, 'k'], [12, '0'], [17, '6']];
/** A slow wave on each band edge, so the bands read as cloud, not stripes. */
const wave = (x: number) => (Math.floor(x / 9) % 3 === 1 ? 1 : Math.floor(x / 13) % 2 === 0 ? 0 : -1);

function seaAndCoast(g: Grid, mode: Mode): void {
  // The far coast on the left: low hills in shadow on the horizon, the sea open to the right.
  const hill = [19, 19, 18, 18, 17, 17, 17, 18, 18, 17, 16, 16, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20];
  hill.forEach((top, x) => { for (let y = top; y <= HORIZON_Y; y++) put(g, x, y, mode === 'dusk' ? 'k' : 'K'); });
  // The water, lighter far out where it catches the sky, darker close in.
  for (let y = HORIZON_Y + 1; y <= 37; y++) {
    for (let x = 0; x < W; x++) {
      const far = y <= 24;
      const ripple = (x * 7 + y * 11) % 23 < 3 && y % 2 === 0;
      put(g, x, y, far ? (ripple ? '=' : '~') : ripple ? '=' : y <= 30 ? '=' : '_');
    }
  }
  // Where the sea meets the sky, a lit line: the low sun's red at dusk, faint haze at night.
  for (let x = 22; x < W; x++) put(g, x, HORIZON_Y, mode === 'dusk' ? '3' : 'Y');
  if (mode === 'dusk') {
    // The sun, half sunk behind the sea line: a pale core, an amber body, an orange rim.
    stampRows(g, ['..34443..', '.3455543.', '345555543', '345555543'], SUN.x - 4, HORIZON_Y - 4);
    // Its path on the water, two rows only: below them is the friends' heads, which stay on dark water.
    stampRows(g, ['.44444.'], SUN.x - 3, HORIZON_Y + 1);
    stampRows(g, ['33.333.33'], SUN.x - 4, HORIZON_Y + 2);
  }
}

/** The boardwalk: a rail at the water's edge, the far planks, the lit floor line, the near planks. */
function boardwalk(g: Grid): void {
  // The rail along the water: a lit top, posts every 7 pixels, the far planks under it.
  box(g, 0, 34, W, 1, 'A');
  box(g, 0, 35, W, 1, 'a');
  for (let x = 2; x < W; x += 7) box(g, x, 36, 1, 2, 'a');
  for (let y = 38; y < FLOOR_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, y === 38 ? 'd' : (y - 38) % 2 === 1 ? 'e' : 'd');
  box(g, 0, FLOOR_Y, W, 1, 'c');
  // Two lamp posts at the boardwalk's ends, in the fade: they frame the stage and hold the light strings.
  for (const px of LAMP_POSTS) {
    box(g, px, LAMP_TOP + 3, 2, FLOOR_Y - LAMP_TOP - 3, 'a');
    box(g, px, LAMP_TOP + 3, 1, FLOOR_Y - LAMP_TOP - 3, 'A');
    stampRows(g, ['.XX.', 'X44X', 'X44X', '.DD.'], px - 1, LAMP_TOP - 1);
  }
  // The near planks: long boards, a dark seam every third row, joints staggered, a few lit grains.
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const board = Math.floor((y - FLOOR_Y - 1) / 3);
    const seam = (y - FLOOR_Y - 1) % 3 === 2;
    for (let x = 0; x < W; x++) {
      const joint = (x + board * 17) % 29 === 0;
      put(g, x, y, seam || joint ? 'd' : (x * 5 + y * 3) % 31 === 0 ? 'c' : 'e');
    }
  }
}

/* ── the Moon Tees stall ───────────────────────────────────────────────────────────────────────── */

function stall(g: Grid, mode: Mode): void {
  const { x0, x1, awningTop: top } = STALL;
  // The back wall: dark cloth, a little warmer near the top where the lights hang.
  for (let y = top + 5; y < TABLE_Y; y++) for (let x = x0 + 3; x <= x1 - 3; x++) put(g, x, y, y < top + 8 ? 'i' : 'l');
  // The posts, lit on their left.
  for (const px of [x0 + 1, x1 - 2]) {
    box(g, px, top, 2, TABLE_Y - top, 'A');
    box(g, px, top, 1, TABLE_Y - top, 'h');
  }
  // The awning: teal and white stripes, 3 wide, a narrower top row, a shaded valance and scallops.
  for (let y = top; y <= top + 5; y++) {
    const inset = y === top ? 2 : 0;
    for (let x = x0 + inset; x <= x1 - inset; x++) {
      const teal = Math.floor((x - x0) / 3) % 2 === 0;
      if (y === top + 5) {
        // Scallops: only the middle pixel of each stripe hangs down.
        if ((x - x0) % 3 === 1) put(g, x, y, teal ? 't' : 'x');
        continue;
      }
      const shade = y === top + 4;
      put(g, x, y, teal ? (shade ? 't' : 'T') : shade ? 'x' : 'w');
    }
  }
  // The rails: a grey bar with a hook at each end.
  for (const r of [RAIL_L, RAIL_R]) {
    box(g, r.x, r.y - 1, 8, 1, 'X');
    put(g, r.x, r.y - 2, 'x');
    put(g, r.x + 7, r.y - 2, 'D');
  }
  // Deon behind his table.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The table: a lit top, its front lip, and the banner with the Moon Tees gold crescent.
  box(g, x0, TABLE_Y, x1 - x0 + 1, 1, 'h');
  box(g, x0, TABLE_Y + 1, x1 - x0 + 1, 1, 'A');
  box(g, x0 + 1, TABLE_Y + 2, x1 - x0 - 1, FLOOR_Y - TABLE_Y - 2, 'k');
  box(g, x0 + 1, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'D');
  stampRows(g, ['.yy', 'yG.', '.yG'], 38, TABLE_Y + 3);
  if (mode === 'night') {
    // At night the cloth catches the bulbs along the awning: a warm line under it.
    box(g, x0 + 3, top + 6, x1 - x0 - 5, 1, 'j');
  }
}

/** The fair at dusk or at night: sky, far coast, sea, boardwalk and the Moon Tees stall with Deon. */
export function fairBase(mode: Mode): PixelSprite {
  const g = grid(W, H);
  bands(g, mode === 'dusk' ? DUSK : NIGHT, (x) => wave(x));
  seaAndCoast(g, mode);
  boardwalk(g);
  stall(g, mode);
  return spr(`ge1s-fair-${mode}`, rowsOf(g));
}

/* ── the Ferris wheel behind the stall (a layer: it turns) ─────────────────────────────────────── */

/**
 * The wheel's visible top, 17x15, in `frames` steps of a turn: a grey rim with bulbs, six spokes, a
 * gondola at each spoke's end. Rows at and below the awning top are left empty, so the layer, drawn
 * over the base, never covers the stall. At night the bulbs are lit gold.
 */
export function wheelSprite(id: string, mode: Mode): PixelSprite {
  const { cx, cy, r } = WHEEL;
  const ox = cx - 8;
  const oy = 1;
  const frame = (turn: number): string[] => {
    const g = grid(17, 15);
    const plot = (x: number, y: number, ch: string) => { if (y + oy < STALL.awningTop) put(g, x - ox, y - oy, ch); };
    // Spokes first, so the rim and the gondolas sit over them.
    for (let k = 0; k < 6; k++) {
      const a = turn + (k * Math.PI) / 3;
      for (let t = 1; t < r; t++) plot(Math.round(cx + Math.cos(a) * t), Math.round(cy + Math.sin(a) * t), 'X');
    }
    // The rim: every point of the circle, a bulb on every third one.
    for (let s = 0; s < 48; s++) {
      const a = (s / 48) * Math.PI * 2;
      const x = Math.round(cx + Math.cos(a) * r);
      const y = Math.round(cy + Math.sin(a) * r);
      plot(x, y, s % 4 === 0 ? (mode === 'night' ? 'y' : 'G') : 'x');
    }
    // A gondola hanging under each spoke's end: a teal or orchid cab, its roof lit.
    for (let k = 0; k < 6; k++) {
      const a = turn + (k * Math.PI) / 3;
      const x = Math.round(cx + Math.cos(a) * r);
      const y = Math.round(cy + Math.sin(a) * r);
      const c = k % 2 === 0 ? ['T', 't'] : ['q', 'P'];
      plot(x, y + 1, c[0]);
      plot(x + 1, y + 1, c[1]);
      plot(x, y + 2, c[1]);
      plot(x + 1, y + 2, c[1]);
    }
    // The hub.
    plot(cx, cy, 'w');
    return rowsOf(g);
  };
  const frames = [0, 1, 2].map((k) => frame((k * Math.PI) / 9));
  return spr(id, frames[0], { frames, frameMs: 520 });
}

/* ── bunting, string lights ────────────────────────────────────────────────────────────────────── */

/**
 * A string of lights, `w` wide: a dark wire sagging `sag` pixels between its two ends (the left end
 * `drop` pixels lower than the right when `drop` is negative), a bulb every third pixel from `offset`.
 * Two strings out of step, twinkling, read as chasing fair lights.
 */
export function lightString(id: string, w: number, leftY: number, rightY: number, sag: number, offset: number, lit: string): PixelSprite {
  const h = Math.max(leftY, rightY) + sag + 2;
  const g = grid(w, h);
  for (let x = 0; x < w; x++) {
    const p = x / (w - 1);
    const y = Math.round(leftY + (rightY - leftY) * p + Math.sin(p * Math.PI) * sag);
    put(g, x, y, 'D');
    if ((x + offset) % 3 === 0 && x > 0 && x < w - 1) put(g, x, y + 1, lit);
  }
  return spr(id, rowsOf(g));
}

/** One string of bulbs, every third pixel lit: two strings out of step read as chasing lights. */
export const bulbString = (id: string, width: number, offset: number, lit: string): PixelSprite =>
  spr(id, [Array.from({ length: width }, (_, x) => ((x + offset) % 3 === 0 ? lit : '.')).join('')]);

/* ── Sriyan's list, close up ───────────────────────────────────────────────────────────────────── */

/** The page and where the three items, their labels and the tick go (lesson data reads these). */
export const PAGE = { x0: 14, y0: 5, x1: 68, y1: 54 } as const;
export const LIST_ROWS = [10, 23, 36] as const;
export const ICON_X = 22;

/**
 * Sriyan's notebook, open on the Moon Tees table at night: cream paper with ruled lines and a pink
 * margin, wire coils down its left edge, his teal cover behind, a pencil beside it on the wood.
 */
export const listPage: PixelSprite = (() => {
  const g = grid(W, H);
  // The table under it: long boards, lit by the stall's bulbs on the left.
  for (let y = 0; y < H; y++) {
    const board = Math.floor(y / 6);
    for (let x = 0; x < W; x++) {
      const seam = y % 6 === 5;
      const joint = (x + board * 23) % 37 === 0;
      put(g, x, y, seam || joint ? 'd' : x < 6 && y % 6 === 0 ? 'c' : 'e');
    }
  }
  const { x0, y0, x1, y1 } = PAGE;
  // The teal cover, a little larger than the page, and its shadow on the wood.
  box(g, x0 - 2, y0 + 1, x1 - x0 + 4, y1 - y0 + 1, 't');
  box(g, x0 - 2, y0 + 1, 1, y1 - y0 + 1, 'T');
  box(g, x0 + 1, y1 + 2, x1 - x0 + 3, 1, 'Z');
  box(g, x1 + 2, y0 + 3, 1, y1 - y0, 'Z');
  // The page: cream, shaded along its right and bottom edges.
  box(g, x0, y0, x1 - x0 + 1, y1 - y0 + 1, '%');
  box(g, x1, y0, 1, y1 - y0 + 1, '&');
  box(g, x0, y1, x1 - x0 + 1, 1, '&');
  // Ruled lines every 4 rows, and the margin.
  for (let y = y0 + 4; y < y1 - 1; y += 4) box(g, x0 + 1, y, x1 - x0 - 1, 1, '&');
  box(g, x0 + 5, y0, 1, y1 - y0, 'F');
  // The wire coils down the left edge.
  for (let y = y0 + 2; y < y1 - 1; y += 4) {
    put(g, x0 - 1, y, 'x');
    put(g, x0, y, 'X');
    put(g, x0 + 1, y, 'D');
  }
  // A small teal star doodled in the bottom left corner: Sriyan's mark.
  stampRows(g, ['..t..', '.tTt.', '..t..'], x0 + 8, y1 - 6);
  // The pencil on the wood beside the page: gold body, pink eraser, a sharpened tip.
  const px = 73;
  box(g, px, 14, 2, 1, 'F');
  box(g, px, 15, 2, 1, 'X');
  for (let y = 16; y < 36; y++) { put(g, px, y, 'y'); put(g, px + 1, y, 'G'); }
  put(g, px, 36, 'h');
  put(g, px + 1, 36, 'A');
  put(g, px, 37, 'K');
  return spr('ge1s-list-page', rowsOf(g));
})();

/* ── the whole town, from the hill ─────────────────────────────────────────────────────────────── */

export const TOWN_WHEEL = { x: 9, y: 21 } as const;
export const TOWN_CHIMNEY = { x: 60, y: 31 } as const;
export const TOWN_CRANES = [{ x: 47, y: 14 }, { x: 58, y: 14 }] as const;

/** One small house seen from the front: a two-row gable roof in `roof`, a wall in `wall`, lit windows. */
function house(g: Grid, x: number, base: number, w: number, h: number, roof: string, wall: string, lit: readonly number[]): void {
  const top = base - h;
  for (let y = top; y < base; y++) for (let i = 0; i < w; i++) put(g, x + i, y, wall);
  for (let i = -1; i <= w; i++) put(g, x + i, top - 1, i === -1 ? 'D' : roof);
  for (let i = 1; i < w - 1; i++) put(g, x + i, top - 2, i === 1 ? 'D' : roof);
  lit.forEach((i) => { put(g, x + i, top + 1, 'y'); put(g, x + i, top + 2, 'G'); });
}

/**
 * The harbor town at dusk from the hill above it: the bay and the far coast, the fair's tents and its
 * little wheel on the waterfront, the port with two gantry cranes and a docked container ship, the
 * town's houses and a workshop, the hill road in front.
 */
export const townBase: PixelSprite = (() => {
  const g = grid(W, H);
  bands(g, [[0, 'K'], [4, 'k'], [8, '0'], [11, '6'], [14, 'E'], [16, 'I'], [18, '2']], (x) => wave(x));
  // The far coast across the bay, and the bay itself.
  for (let x = 0; x < W; x++) for (let y = HORIZON_Y - (x > 30 && x < 52 ? 1 : 0); y <= HORIZON_Y; y++) put(g, x, y, 'k');
  for (let y = HORIZON_Y + 1; y < 34; y++) for (let x = 0; x < W; x++) put(g, x, y, (x * 7 + y * 11) % 19 < 2 ? '=' : y < 25 ? '~' : '=');
  // The port on the right: a quay, two gantry cranes, stacked containers, a ship at the berth.
  box(g, 44, 31, 36, 3, 'X');
  box(g, 44, 31, 36, 1, 'x');
  // Each gantry crane: two legs on the quay under a portal beam, a braced tower, an apex with two stays,
  // and a long boom out over the ship with a trolley lowering a gold spreader on its cable.
  const line = (x0: number, y0: number, x1: number, y1: number, ch: string) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let t = 0; t <= n; t++) put(g, Math.round(x0 + ((x1 - x0) * t) / n), Math.round(y0 + ((y1 - y0) * t) / n), ch);
  };
  for (const c of TOWN_CRANES) {
    box(g, c.x, c.y + 6, 1, 31 - c.y - 6, 'X');
    box(g, c.x + 5, c.y + 6, 1, 31 - c.y - 6, 'D');
    box(g, c.x, c.y + 6, 6, 1, 'X');
    line(c.x, c.y + 7, c.x + 5, c.y + 12, 'D');
    box(g, c.x + 2, c.y + 1, 2, 5, 'D');
    box(g, c.x + 2, c.y + 1, 1, 5, 'X');
    line(c.x + 2, c.y, c.x - 9, c.y + 3, 'D');
    line(c.x + 3, c.y, c.x + 8, c.y + 3, 'D');
    box(g, c.x - 9, c.y + 3, 18, 1, 'x');
    box(g, c.x - 9, c.y + 4, 18, 1, 'D');
    box(g, c.x - 5, c.y + 5, 2, 1, 'X');
    box(g, c.x - 5, c.y + 6, 1, 3, 'D');
    box(g, c.x - 7, c.y + 9, 5, 1, 'G');
  }
  const conts: [number, number, string][] = [[66, 29, 'r'], [70, 29, 'b'], [74, 29, 'n'], [68, 27, 'g'], [72, 27, 't']];
  for (const [x, y, c] of conts) { box(g, x, y, 4, 2, c); put(g, x + 3, y, 'K'); }
  // The ship at the berth: hull, containers, a bridge at the stern.
  box(g, 45, 28, 18, 2, 'D');
  box(g, 46, 30, 16, 1, '1');
  for (const [x, c] of [[49, 'r'], [52, 'b'], [55, 't'], [58, 'G']] as [number, string][]) box(g, x, 26, 3, 2, c);
  box(g, 45, 24, 3, 4, 'x');
  put(g, 46, 25, 'K');
  // The waterfront on the left: the boardwalk, the fair's striped tents and its wheel's stand.
  box(g, 0, 32, 44, 2, 'e');
  box(g, 0, 32, 44, 1, 'c');
  for (const [x, c] of [[20, 'T'], [27, 'q'], [34, 'T']] as [number, string][]) {
    stampRows(g, ['..' + c + '..', '.' + c + 'w' + c + '.', c + 'w' + c + 'w' + c, c + 'w' + c + 'w' + c], x, 28);
  }
  box(g, TOWN_WHEEL.x + 2, 29, 1, 3, 'D');
  box(g, TOWN_WHEEL.x + 8, 29, 1, 3, 'D');
  // The town: rows of houses climbing the hill, lit windows, a workshop with a chimney.
  for (let y = 34; y < 46; y++) for (let x = 0; x < W; x++) put(g, x, y, 'Y');
  const roofs = ['6', 'E', 'D', '6', 'E'];
  for (let k = 0; k < 9; k++) house(g, 1 + k * 9, 41, 7, 4, roofs[k % roofs.length], k % 2 ? 'k' : 'Y', [1, 4]);
  for (let k = 0; k < 8; k++) house(g, 5 + k * 9, 47, 6, 4, roofs[(k + 2) % roofs.length], 'k', [2]);
  // The workshop: a row of three lit windows and a wide door, so it reads as a building (two windows
  // alone in a dark box read as a face).
  box(g, 56, 34, 9, 7, 'D');
  box(g, 57, 35, 7, 5, 'k');
  for (const x of [58, 60, 62]) put(g, x, 36, 'G');
  box(g, 59, 38, 3, 2, 'a');
  box(g, TOWN_CHIMNEY.x, TOWN_CHIMNEY.y, 2, 3, 'D');
  // The hill in front, and the road winding up it.
  for (let y = 47; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, y < 50 ? '8' : (x * 3 + y * 5) % 17 === 0 ? '8' : '7');
  for (let y = 47; y < H; y++) {
    const cx = 40 + Math.round(Math.sin((y - 47) / 4) * 6);
    for (let x = cx - 2 - Math.floor((y - 47) / 4); x <= cx + 2 + Math.floor((y - 47) / 4); x++) put(g, x, y, 'e');
    put(g, cx - 3 - Math.floor((y - 47) / 4), y, 'c');
  }
  // Round trees on the hill either side of the road, lit on their upper left.
  for (const [tx, ty] of [[7, 48], [16, 51], [61, 49], [70, 47]] as [number, number][]) {
    stampRows(g, ['.888.', '88889', '88899', '.999.', '..a..'], tx, ty);
  }
  return spr('ge1s-town', rowsOf(g));
})();

/* ── the whole country, from high above ────────────────────────────────────────────────────────── */

/** A lighthouse on the coast, top-left of its 3x5 tower; the lamp blinks just above the top. */
export const LIGHTHOUSE = { x: 16, y: 27 } as const;

/** The country's cities, biggest first: the capital in the middle, a port on the coast. */
export const CITIES = [
  { x: 44, y: 30, r: 3 },
  { x: 24, y: 42, r: 2 },
  { x: 62, y: 20, r: 2 },
  { x: 60, y: 46, r: 2 },
  { x: 33, y: 16, r: 1 },
] as const;

/**
 * The country at night from high above: dark sea on the left with the coast running down it, green
 * land with lighter fields, mountains with snow in the top right, a river to the sea, cities as
 * clusters of gold light joined by roads, the capital with a small white dome.
 */
export const countryBase: PixelSprite = (() => {
  const g = grid(W, H);
  // The coast: x of the shore for each row, the sea west of it.
  const shore = (y: number) => 14 + Math.round(Math.sin(y / 7) * 4 + Math.sin(y / 3.1) * 1.5) + (y > 44 ? (y - 44) * 2 : 0);
  for (let y = 0; y < H; y++) {
    const s = shore(y);
    for (let x = 0; x < W; x++) {
      if (x < s) put(g, x, y, (x * 5 + y * 9) % 53 === 0 ? '~' : x < s - 3 ? '_' : '=');
      else if (x === s) put(g, x, y, '8');
      else put(g, x, y, (x * 3 + y * 7) % 61 === 0 ? '9' : '7');
    }
  }
  // Fields: lighter patches in a loose grid.
  for (const [x, y, w, h] of [[28, 6, 5, 3], [50, 34, 6, 3], [36, 44, 5, 4], [66, 30, 6, 3], [26, 26, 4, 3], [52, 8, 4, 3], [70, 52, 5, 3], [44, 52, 6, 2]] as [number, number, number, number][]) box(g, x, y, w, h, '8');
  // Mountains in the top right, snow on their peaks, lit on the left slopes.
  for (const [mx, my, s] of [[66, 12, 6], [74, 10, 5], [58, 9, 4]] as [number, number, number][]) {
    for (let k = 0; k <= s; k++) for (let i = -k; i <= k; i++) put(g, mx + i, my - s + k, k <= 1 ? 'x' : i < 0 ? 'X' : 'D');
  }
  // The river from the mountains to the sea.
  let rx = 64;
  for (let y = 13; y < 40; y++) {
    rx += Math.round(Math.sin(y / 2.7));
    rx = Math.max(shore(y) + 1, rx - (y % 3 === 0 ? 2 : 1));
    put(g, rx, y, '=');
    put(g, rx + 1, y, '~');
  }
  // Roads between the cities, dotted gold.
  const road = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const n = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y));
    for (let t = 0; t <= n; t += 1) if (t % 2 === 0) put(g, Math.round(a.x + ((b.x - a.x) * t) / n), Math.round(a.y + ((b.y - a.y) * t) / n), 'O');
  };
  road(CITIES[0], CITIES[1]);
  road(CITIES[0], CITIES[2]);
  road(CITIES[0], CITIES[3]);
  road(CITIES[0], CITIES[4]);
  road(CITIES[1], CITIES[3]);
  // The cities: a block of dark town with gold windows, bigger for bigger cities.
  for (const c of CITIES) {
    for (let y = c.y - c.r; y <= c.y + c.r; y++) for (let x = c.x - c.r - 1; x <= c.x + c.r + 1; x++) {
      const edge = y === c.y - c.r || y === c.y + c.r || x === c.x - c.r - 1 || x === c.x + c.r + 1;
      put(g, x, y, edge ? ((x * 3 + y * 5) % 4 === 0 ? 'G' : 'Y') : (x * 7 + y * 3) % 5 === 0 ? 'O' : 'y');
    }
  }
  // The capital's dome, just above its lights.
  stampRows(g, ['..x..', '.xwx.', 'xwwwX', 'XDXDX'], CITIES[0].x - 2, CITIES[0].y - CITIES[0].r - 4);
  // The port city's pier on the coast, and a lighthouse on the point above it (its lamp is a layer).
  box(g, shore(CITIES[1].y) - 3, CITIES[1].y, 4, 1, 'X');
  stampRows(g, ['.D.', 'DxD', 'DrD', 'DxD', 'DDD'], LIGHTHOUSE.x, LIGHTHOUSE.y);
  return spr('ge1s-country', rowsOf(g));
})();

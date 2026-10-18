/**
 * The places of IF19's story ("Deon's hot stock") drawn as shapes: Skyhop's price in chalk on a board
 * on Moon Tees' garage wall, and Skyhop's drone shop, open and then shut. if19-story.ts lays them over
 * the kit's stage and IF4's and IF8's finished frames (imported read-only) to make the frames.
 *
 * Same rules as the kit, IF1, IF4 and IF8: light from the left, outlines in the deep steps (never K on
 * the dark canvas), keys from STORY_PALETTE, no digits or words in pixels. Every place's outer five
 * pixels are wall, sky or ground only: StoryVignette fades them into the lesson background
 * (STORY_FEATHER_PX), so the picture blends into the screen.
 *
 * THE BOARD GEOMETRY the lesson data relies on (factory/if19 lesson-spec.md sections 3.2 and 4):
 *   The price is drawn on a zero-based scale: $0 is the chalk axis on row 44 and every $1 is 0.24 rows,
 *   so $50 (before the hype) sits on row 32, $100 (the top, where Deon buys) on row 20 and $60 (where
 *   he sells) on row 30. Its vertices, which the lesson's dots and labels are placed by, are CHART: the
 *   buy dot (3x3) centres on CHART.peak at (40, 19), the sell dot on CHART.low at (49, 29). The redraw
 *   gives the chalk a rough texture but never moves a vertex.
 *   Kept bare for the lesson's things: the chat bubbles of the crowd beside the climb (12..40, 10..26),
 *   the fear bubbles beside the drop (52..71, 34..43), and every label spot (section 4's table).
 *
 * THE SHOP GEOMETRY: Skyhop's front is x 7..38 on the pavement line (row 44), its sign on rows 18..23
 * so a question band from row 18 still shows it. The sky right of x 40 stays open on rows 5..27 for the
 * amber price arrow and the "Price down 40%" pill; the flying drones are layers below row 27.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { DRONE_SHOW, DRONE_SHOW_DARK } from './if19-props';

const W = 80;
const H = 60;

/* ── the chalkboard on the garage wall (screens 3, 7, 10, 11) ─────────────────────────────────── */

/** The board's wooden frame, outer edge: x 6..73, rows 7..47. The slate inside: x 8..71, rows 9..46. */
export const BOARD = { x: 6, y: 7, w: 68, h: 41 } as const;
export const SLATE = { x: 8, y: 9, w: 64, h: 38 } as const;
/** The chalk tray's lit lip, a row under the frame. */
export const TRAY_Y = 48;
/** IF1's hanging lamp over the middle of the board; its glass, where the flame layer goes, is (37, 5). */
export const BOARD_LAMP = { x: 36, y: 2 } as const;

/**
 * Skyhop's price, in chalk (Example prices), on a zero-based scale (see the header). calm is lesson 2's
 * small swings around $50; then the fast climb to the peak, the gentle turn, the crash to the low, and
 * from the low two dashed maybes: a climb back (up) and a fall all the way to $0 (down).
 */
export const CHART = {
  axisY: 44,
  axisX: 11,
  calm: [[13, 33], [15, 32], [17, 34], [19, 33], [21, 31], [23, 33], [25, 32], [27, 31], [30, 32]] as const,
  peak: [41, 20] as const,
  turn: [44, 22] as const,
  low: [50, 30] as const,
  up: [66, 21] as const,
  down: [64, 44] as const,
};

type Pt = readonly [number, number];

/** IF4's wall boards (if4-places.ts and if8-places.ts draw them the same way; neither exports them). */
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
 * Chalk: mostly bright, with a dimmer grain where the stick skipped, never on a vertex (the lesson's
 * dots sit there) and never two dim cells in a row, so the line never looks broken at 4x.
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
 * A dashed chalk path in the dimmer chalk: a maybe, not a price. 3 on and 2 off: on a diagonal a
 * 2-on dash breaks into loose dots at 4x and stops reading as one path.
 */
function dashed(g: Grid, a: Pt, b: Pt): void {
  cells(a, b).forEach(([x, y], i) => {
    if (i > 1 && (i - 2) % 5 < 3) put(g, x, y, 'x');
  });
}

export type BoardStage = 'rise' | 'turn' | 'drop' | 'maybe';
const STAGE_N: Record<BoardStage, number> = { rise: 1, turn: 2, drop: 3, maybe: 4 };

/**
 * The garage wall close up with the chalkboard: IF4's plank wall and ceiling, the lamp's warm light on
 * the planks and on the top of the slate, a two-pixel wooden frame (lit top and left, shaded right and
 * bottom), old eraser swipes, dim chalk axes with ticks, Skyhop's chevron in chalk by the price, and a
 * tray with a stick of chalk, a stub and an eraser. The price line is drawn as far as `stage`.
 */
export function boardWall(stage: BoardStage): PixelSprite {
  const n = STAGE_N[stage];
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
  // The frame.
  const { x: bx, y: by, w: bw, h: bh } = BOARD;
  box(g, bx, by, bw, bh, 'A');
  box(g, bx, by, bw, 1, 'h');
  box(g, bx, by, 1, bh, 'h');
  box(g, bx + bw - 1, by + 1, 1, bh - 1, 'a');
  box(g, bx + 1, by + bh - 1, bw - 1, 1, 'a');
  // Mitred corners: a dark joint where each lit edge meets a shaded one.
  put(g, bx + bw - 1, by, 'A');
  put(g, bx, by + bh - 1, 'A');
  // The slate, and a soft pool of the lamp's light on its top edge, under the lamp.
  const { x: sx, y: sy, w: sw, h: sh } = SLATE;
  box(g, sx, sy, sw, sh, 'v');
  for (let y = sy; y < sy + 3; y++) for (let x = glass.x - 9; x <= glass.x + 9; x++) {
    const d = Math.abs(x - glass.x) / 3 + (y - sy) * 1.2;
    if (d < 1.6 || (d < 3.2 && (x + y) % 2 === 0)) put(g, x, y, 'V');
  }
  // Old eraser swipes, faint and only where nothing of the lesson's goes.
  for (const [x, y, w] of [[57, 11, 7], [59, 12, 9], [15, 39, 6], [17, 40, 9], [62, 45, 6]] as const) box(g, x, y, w, 1, 'V');
  // Skyhop's mark in chalk by its price, the sign's bold chevron small: whose price this is.
  stampRows(g, ['..w..', '.wxw.', 'wx.xw'], 14, 13);
  // The axes in dim chalk: up the left, and $0 along the bottom; a tick every 8 rows.
  box(g, CHART.axisX, 12, 1, CHART.axisY - 12, 'X');
  box(g, CHART.axisX, CHART.axisY, 58, 1, 'X');
  for (const ty of [20, 28, 36]) put(g, CHART.axisX - 1, ty, 'X');
  // The price, as far as this stage.
  const path: Pt[] = [...CHART.calm, CHART.peak];
  if (n >= 2) path.push(CHART.turn);
  if (n >= 3) path.push(CHART.low);
  chalk(g, path);
  if (n >= 4) {
    dashed(g, CHART.low, CHART.up);
    dashed(g, CHART.low, CHART.down);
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
  return spr(`if19s-board-${stage}`, rowsOf(g));
}

/* ── Skyhop's shop (screens 5 and 6) ─────────────────────────────────────────────────────────── */

export const SHOP = { x: 7, w: 32, top: 14 } as const;
/** The shop window's glass (x 10..25, rows 29..38) and the door opening (x 29..36, rows 26..43). */
export const SHOP_WINDOW = { x: 10, y: 29, w: 16, h: 10 } as const;
export const SHOP_DOOR = { x: 29, y: 26, w: 8, h: 18 } as const;
/** The rooftop beacon's lamp, where its blinking layer goes. */
export const BEACON = { x: 33, y: 8 } as const;
const FLOOR_Y = 44;

/** Skyhop's mark: a bold chevron, a hop up, 7x4. Its light (neon) and dark (unlit) forms. */
const CHEVRON = ['...w...', '..www..', '.ww.ww.', 'ww...ww'];

/**
 * The pavement: a sidewalk of wide slabs (faint joints, a few grey specks) from the shop's foot (row 44)
 * to a lit kerb on row 52, then the dark road. Below row 55 is the feather: road only.
 */
const KERB_Y = 52;
function pavement(g: Grid): void {
  for (let y = FLOOR_Y + 1; y < H; y++) for (let x = 0; x < W; x++) {
    let ch = (x * 7 + y * 13) % 31 === 0 ? 'D' : 'k';
    if (y < KERB_Y && (y === 48 || (x + (y < 48 ? 0 : 7)) % 14 === 0)) ch = 'l';
    if (y === KERB_Y) ch = 'X';
    if (y === KERB_Y + 1) ch = 'D';
    if (y > KERB_Y + 1) ch = (x * 5 + y * 11) % 37 === 0 ? 'D' : 'l';
    put(g, x, y, ch);
  }
  box(g, 0, FLOOR_Y, W, 1, 'D');
}

/**
 * Skyhop's front at night, open or shut: a parapet with a rooftop beacon mast, a navy facade of boards
 * lit on its left edge, a sign board with the chevron, a sky blue striped awning over a wide display
 * window, a door, a kick plate under the window, and the sidewalk in front. Open, the sign glows, the
 * window is warm and full of drones and the door stands open with warm light falling on the sidewalk.
 * Shut, the sign is dark, the window is dark glass with unsold drones on both shelves and a pale streak
 * of reflected moonlight, the awning is in shadow and a shutter is down over the door.
 */
export function shopFront(open: boolean): PixelSprite {
  const g = grid(W, H);
  const { x: x0, w, top } = SHOP;
  const x1 = x0 + w - 1;
  pavement(g);
  if (open) {
    // The door's warm light on the sidewalk: a low wedge, solid by the step and dithered out as it
    // widens toward us; the window's fainter glow, one dithered row under the sill.
    const { x: dx, w: dw } = SHOP_DOOR;
    for (let y = FLOOR_Y + 1; y < FLOOR_Y + 6; y++) {
      const t = y - FLOOR_Y;
      for (let x = dx - t; x < dx + dw + t; x++) {
        const solid = t <= 2 && x >= dx - 1 && x < dx + dw + 1;
        if (solid || (x + y) % 2 === 0) put(g, x, y, 'e');
      }
    }
    for (let x = SHOP_WINDOW.x - 1; x <= SHOP_WINDOW.x + SHOP_WINDOW.w; x++) if ((x + FLOOR_Y + 1) % 2 === 0) put(g, x, FLOOR_Y + 1, 'e');
  }
  box(g, x0 - 1, FLOOR_Y, w + 2, 1, 'D');
  // The beacon mast on the roof: a thin grey pole on a little plate.
  box(g, BEACON.x + 1, BEACON.y + 1, 1, top - BEACON.y - 1, 'X');
  stampRows(g, ['DXD'], BEACON.x, top - 1);
  // The parapet: a lit cap overhanging both sides, its underside in shade.
  box(g, x0 - 1, top, w + 2, 1, 'x');
  put(g, x1 + 1, top, 'X');
  box(g, x0 - 1, top + 1, w + 2, 1, 'D');
  // The facade: navy boards, a shadow line under each, the left edge catching the moon, the right in shade.
  for (let y = top + 2; y < FLOOR_Y; y++) box(g, x0, y, w, 1, (y - top) % 3 === 1 ? 'k' : 'u');
  box(g, x0, top + 2, 1, FLOOR_Y - top - 2, 'b');
  box(g, x1, top + 2, 1, FLOOR_Y - top - 2, 'k');
  // The sign board, rows 18..23: dark board, a trim lit along its top, the chevron and its two wings.
  box(g, x0 + 2, 18, w - 4, 6, 'D');
  box(g, x0 + 2, 18, w - 4, 1, open ? 'X' : 'D');
  box(g, x0 + 3, 19, w - 6, 4, open ? 'k' : 'l');
  const cx = x0 + Math.floor((w - 7) / 2);
  stampRows(g, CHEVRON.map((r) => (open ? r : r.replace(/w/g, 'X'))), cx, 19);
  if (open) {
    // The neon's glow on the board round the chevron.
    for (let y = 19; y < 23; y++) for (let x = cx - 1; x < cx + 8; x++) {
      if (g[y]?.[x] !== 'k') continue;
      const lit = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ddx, ddy]) => g[y + (ddy ?? 0)]?.[x + (ddx ?? 0)] === 'w');
      if (lit) put(g, x, y, 'b');
    }
  }
  box(g, x0 + 5, 21, cx - x0 - 7, 1, open ? 'B' : 'D');
  box(g, cx + 9, 21, x1 - cx - 13, 1, open ? 'B' : 'D');
  // The awning over the window, rows 25..27: sky blue and white stripes, its top edge in the sign's
  // shadow, a scalloped hem.
  const ax = SHOP_WINDOW.x - 2;
  const aw = SHOP_WINDOW.w + 4;
  for (let i = 0; i < aw; i++) {
    const stripe = Math.floor(i / 2) % 2 === 0;
    const [lit, shade] = open ? (stripe ? ['B', 'b'] : ['w', 'x']) : stripe ? ['b', 'u'] : ['X', 'D'];
    put(g, ax + i, 25, shade);
    put(g, ax + i, 26, lit);
    if (i % 2 === 0) put(g, ax + i, 27, lit);
  }
  // The window: a dark frame, the glass, Skyhop's big drone on show on a shelf, parcels below.
  const { x: wx, y: wy, w: ww, h: wh } = SHOP_WINDOW;
  box(g, wx - 1, wy - 1, ww + 2, wh + 2, 'D');
  if (open) {
    // Warm light inside: bright under the ceiling, mellow lower down, dithered between.
    for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) {
      const t = y - wy;
      put(g, x, y, t < 1 ? 'y' : t < 2 ? ((x + y) % 2 === 0 ? 'y' : 'o') : t < 5 ? 'o' : t < 6 ? ((x + y) % 2 === 0 ? 'o' : 'c') : 'c');
    }
  } else {
    box(g, wx, wy, ww, wh, 'k');
  }
  // The display shelf (row wy + 6), lit along its top edge, and the window's floor (its last row).
  box(g, wx, wy + 6, ww, 1, open ? 'h' : 'D');
  box(g, wx, wy + 7, ww, 1, open ? 'a' : 'k');
  box(g, wx, wy + wh - 1, ww, 1, open ? 'a' : 'D');
  stampRows(g, open ? DRONE_SHOW : DRONE_SHOW_DARK, wx + 1, wy + 2);
  if (open) {
    // Parcels ready to fly: three small boxes lit on their left.
    stampRows(g, ['hA.hhA', 'Aa.hAa'], wx + 2, wy + 8);
    stampRows(g, ['hhA', 'hAa'], wx + 10, wy + 8);
  } else {
    // Unsold: a second drone, boxed, and moonlight on the dark glass in two pale streaks.
    stampRows(g, ['XXXXXD', 'XDDDDD'], wx + 2, wy + 8);
    stampRows(g, ['XXXD', 'XDDD'], wx + 10, wy + 8);
    for (let k = 0; k < 3; k++) put(g, wx + 12 + k, wy + 2 - k, 'D');
    for (let k = 0; k < 2; k++) put(g, wx + 14 + k, wy + 2 - k, 'D');
  }
  // The sill under the window, lit on top.
  box(g, wx - 2, wy + wh + 1, ww + 4, 1, 'x');
  put(g, wx + ww + 1, wy + wh + 1, 'X');
  // The door.
  const { x: dx, y: dy, w: dw, h: dh } = SHOP_DOOR;
  box(g, dx - 1, dy - 1, dw + 2, dh + 1, 'D');
  box(g, dx - 1, dy - 1, 1, dh + 1, 'X');
  if (open) {
    for (let y = dy; y < dy + dh; y++) for (let x = dx; x < dx + dw; x++) {
      const t = y - dy;
      put(g, x, y, t < 2 ? 'y' : t < 12 ? 'o' : t < 13 ? ((x + y) % 2 === 0 ? 'o' : 'c') : 'c');
    }
    // A glimpse inside: a counter on the right, and the open door's edge on the left in shade.
    box(g, dx + 4, dy + 10, 4, 1, 'h');
    box(g, dx + 4, dy + 11, 4, dh - 11, 'a');
    box(g, dx, dy, 1, dh, 'c');
  } else {
    // A roller shutter: slats catching the moon on their top edges, a handle, and a blank tag hung on it.
    for (let y = dy; y < dy + dh; y++) for (let x = dx; x < dx + dw; x++) put(g, x, y, (y - dy) % 3 === 0 ? 'X' : (y - dy) % 3 === 2 ? 'k' : 'D');
    box(g, dx + 2, dy + dh - 2, 4, 1, 'x');
    stampRows(g, ['..D...', '.D.D..', 'hhhhhA', 'hxxxXa', 'aaaaaa'], dx + 1, dy + 4);
  }
  return spr(`if19s-shop-${open ? 'open' : 'shut'}`, rowsOf(g));
}

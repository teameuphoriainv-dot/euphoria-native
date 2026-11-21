/**
 * The places of AA1's story ("Deon's messy notebook"), drawn as shapes: Moon Tees' back office and the ledger
 * board on its wall. aa1-story.ts composes them into frames and stills. The shop itself is NOT drawn here:
 * the story stands in CF1's Moon Tees shop, imported unchanged (aa1-story.ts says why).
 *
 * THE COURSE'S ROOM. Both are the Applied Accounting kit's ledger hall in miniature (scenes/aa-kit.ts): a dark
 * plum wall, a green banker's lamp, green leather, polished brass and ledgers, light from the left, outlines in
 * the deep steps and never a K outline. The back office keeps the shop's own composition (a night window on the
 * left, Deon at the middle, glass on the right), so it reads as the room behind the shop the learner just saw.
 *
 * THE STAGE GRID the office keeps (the same as every Moon Tees room, so the shared cast stands where it always
 * does; story-motion-pin plays the lesson on it):
 *   rows 0..4    ceiling and the lamp's cord: the faded margin.
 *   rows 22..43  people: Sriyan's ink x 9..20 in front of the window, Deon at DEON_AT (x 33..46, rows 22..36),
 *                Sid's ink x 59..70 in front of the ledger cabinet's glass, so both heads read on cool glass.
 *   row 37       the desk top: Deon's hands rest on the row above it, things stand on it.
 *   row 44       the floor line every foot stands on.
 *
 * THE BOARD's grid (aa1.ts places the bars on it): slate rows 9..48 inside a walnut frame and a brass bead, the
 * bars at rows 24..31 and 34..41 from x 10, figure labels at y 15 and y 42, pixel Atlas on the tray at (63, 43).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { aa1Text, aspr, deon } from './aa1-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the office (story-motion-pin finds him there on its own). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The desk's top row: Deon's hands rest on the row above it. */
export const DESK_Y = 37;
export const FLOOR_Y = 44;

/* ── the lamp ──────────────────────────────────────────────────────────────────────────────────── */

/**
 * The kit's green banker's lamp as a pendant, 13x7: a brass cap and cord, the green glass shade lit on its left
 * shoulder, and the warm rim of its bulb under it. Hung over Deon in the office and over the board.
 */
const PENDANT = [
  '......D......',
  '.....OgO.....',
  '...nNNNNNn...',
  '..nNmmNNNNn..',
  '.nNmNNNNNNNn.',
  'nNNNNNNNNNNNn',
  'ttnnnnnnnnntt',
];
/** Where the bulb's glow layer sits on the pendant (aa1-story.ts twinkles it). */
export const PENDANT_BULB = { x: 2, y: 7 } as const;

/**
 * A lamp's pool of light on a wall, centred on (cx, cy), in `lit`, with a one-pixel checker at its rim so the
 * edge is soft. Only pixels in `on` are lit, so anything already drawn there keeps its colour.
 */
function pool(g: Grid, cx: number, cy: number, rx: number, ry: number, on: string, lit: string): void {
  for (let y = Math.max(0, cy - ry - 1); y <= Math.min(H - 1, cy + ry + 1); y++) {
    for (let x = Math.max(0, cx - rx - 1); x <= Math.min(W - 1, cx + rx + 1); x++) {
      if (g[y]?.[x] !== on) continue;
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
      // Solid inside, one checker band at the rim: a dither all over read as a dotted ring at 4x.
      if (d < 0.78 || (d < 0.95 && (x + y) % 2 === 0)) put(g, x, y, lit);
    }
  }
}

/* ── the back office ───────────────────────────────────────────────────────────────────────────── */

export const OFFICE_WINDOW = { x: 4, y: 7, w: 17, h: 22 } as const;
export const CABINET = { x: 58, y: 7, w: 18, h: 24 } as const;
export const OFFICE_LAMP = { x: 34, y: 0 } as const;
export const DESK = { x0: 12, x1: 67 } as const;

/** Dark plum panelling: the wall in `k`, a seam in `K` every twelve columns, and the lamp's pool behind Deon. */
function officeWall(g: Grid): void {
  box(g, 0, 0, W, 3, 'K');
  box(g, 0, 3, W, 1, 'O');
  for (let y = 4; y < FLOOR_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 12 === 5 ? 'K' : 'k');
  // The dado rail in brass, lit on top, at the height of the desk's drawers.
  box(g, 0, 31, W, 1, 'G');
  box(g, 0, 32, W, 1, 'O');
  for (let y = 33; y < FLOOR_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 12 === 5 ? 'K' : y === 33 ? 'K' : 'i');
  // The pendant's light on the wall behind Deon's head: the plum lit one step.
  pool(g, 40, 17, 16, 12, 'k', 'j');
}

/** The night window: a walnut frame lit top and left, a crossbar, the sky, a crescent moon and Elm Street's roofs. */
function officeWindow(g: Grid): void {
  const { x, y, w, h } = OFFICE_WINDOW;
  box(g, x - 1, y - 1, w + 2, h + 2, 'c');
  box(g, x - 1, y - 1, w + 2, 1, 'C');
  box(g, x - 1, y - 1, 1, h + 2, 'C');
  box(g, x, y, w, h, 'u');
  // A lighter band of sky low down, where the street's lights glow.
  box(g, x, y + 12, w, h - 12, 'b');
  for (let i = 0; i < w; i++) if (i % 2 === 0) put(g, x + i, y + 11, 'b');
  stampRows(g, ['..ww', '.wQ.', 'wQ..', '.wQ.', '..ww'], x + 2, y + 2);
  // Roofs across the street: a pitched one, a flat one with a chimney, one lit window each.
  for (let i = 0; i < 9; i++) box(g, x + i, y + h - 6 + Math.abs(4 - i), 1, 6, 'l');
  box(g, x + 10, y + h - 5, 7, 5, 'l');
  box(g, x + 13, y + h - 7, 1, 2, 'l');
  put(g, x + 4, y + h - 2, 'G');
  put(g, x + 12, y + h - 2, 'y');
  box(g, x + 15, y + h - 3, 1, 1, 'G');
  // The bars and the sill: a cross of walnut, the sill lit on top.
  box(g, x + 8, y, 1, h, 'c');
  box(g, x, y + 8, w, 1, 'c');
  box(g, x - 2, y + h + 1, w + 4, 1, 'C');
  box(g, x - 2, y + h + 2, w + 4, 1, 'U');
}

/**
 * The ledger cabinet: walnut, two glass doors over three shelves of bound ledgers in the kit's colours, dim
 * behind the glass, which catches the lamp in one short streak. Sid's head is seen against its cool glass.
 */
function cabinet(g: Grid): void {
  const { x, y, w, h } = CABINET;
  box(g, x - 1, y - 1, w + 2, h + 2, 'c');
  box(g, x - 1, y - 1, w + 2, 1, 'C');
  box(g, x - 1, y - 1, 1, h + 2, 'C');
  box(g, x, y, w, h, 'u');
  // Deep steps only: behind glass at night the spines are dim, so Sid's hoodie stays the brightest thing there.
  const spines = ['n', 'E', 't', 'O', 'n', 'I', 'E', 'u', 'O', 't'];
  for (const [k, sy] of [y + 1, y + 9, y + 17].entries()) {
    for (let i = 0; i < w - 2; i++) {
      const c = spines[(i + k * 3) % spines.length] ?? 'n';
      const tall = (i + k) % 4 === 0 ? 0 : 1;
      box(g, x + 1 + i, sy + tall, 1, 6 - tall, c);
      if (i % 3 === 1) put(g, x + 1 + i, sy + 2, 'g');
    }
    box(g, x, sy + 6, w, 1, 'c');
  }
  // The doors' meeting stile and the two glass streaks.
  box(g, x + Math.floor(w / 2), y, 1, h, 'c');
  for (let i = 0; i < 5; i++) put(g, x + 2 + i, y + 7 - i, 'b');
  put(g, x + Math.floor(w / 2) - 1, y + 12, 'y');
  put(g, x + Math.floor(w / 2) + 1, y + 12, 'y');
}

/** The desk: a green leather top, a brass rail, walnut drawers with brass pulls, lit on its left end. */
function desk(g: Grid): void {
  const { x0, x1 } = DESK;
  box(g, x0 - 1, DESK_Y, x1 - x0 + 3, 1, 'm');
  box(g, x0 - 1, DESK_Y + 1, x1 - x0 + 3, 1, 'n');
  box(g, x0, DESK_Y + 2, x1 - x0 + 1, 1, 'G');
  box(g, x0, DESK_Y + 2, 2, 1, 'y');
  box(g, x0, DESK_Y + 3, x1 - x0 + 1, FLOOR_Y - DESK_Y - 3, 'c');
  box(g, x0, DESK_Y + 3, 1, FLOOR_Y - DESK_Y - 3, 'C');
  box(g, x1, DESK_Y + 3, 1, FLOOR_Y - DESK_Y - 3, 'H');
  // Drawer seams every eleven columns, a brass pull in each drawer, and the kneehole's shadow under Deon.
  for (let x = x0 + 11; x < x1 - 2; x += 11) box(g, x, DESK_Y + 3, 1, FLOOR_Y - DESK_Y - 3, 'H');
  for (let x = x0 + 5; x < x1 - 2; x += 11) put(g, x, DESK_Y + 5, 'y');
  box(g, 34, DESK_Y + 3, 12, FLOOR_Y - DESK_Y - 3, 'K');
  box(g, x0, FLOOR_Y - 1, x1 - x0 + 1, 1, 'H');
}

/** Floorboards, rows FLOOR_Y..59: a shadow line under the skirting, then planks three rows deep, joints staggered. */
function floor(g: Grid): void {
  box(g, 0, FLOOR_Y, W, 1, 'K');
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const plank = Math.floor((y - FLOOR_Y - 1) / 3);
    const k = (y - FLOOR_Y - 1) % 3;
    for (let x = 0; x < W; x++) {
      const joint = (x + plank * 13) % 26 === 0;
      put(g, x, y, k === 2 || joint ? 'l' : k === 0 ? 'j' : 'i');
    }
  }
}

export const officeRoom: PixelSprite = (() => {
  const g = grid(W, H);
  officeWall(g);
  officeWindow(g);
  cabinet(g);
  // The pendant's cord from the ceiling, then the lamp over Deon.
  box(g, OFFICE_LAMP.x + 6, 0, 1, 1, 'D');
  stampRows(g, PENDANT, OFFICE_LAMP.x, OFFICE_LAMP.y + 1);
  floor(g);
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  desk(g);
  return aspr('aa1s-office-room', rowsOf(g));
})();

/* ── the ledger board ──────────────────────────────────────────────────────────────────────────── */

export const BOARD = { x0: 5, x1: 74, y0: 9, y1: 48 } as const;
export const BOARD_LAMP = { x: 34, y: 0 } as const;
/** The chalk T of the lists (story beat 3): its rule's row and its divider's column. */
export const T_RULE_Y = 19;
export const T_DIVIDER_X = 40;

export type BoardKind = 'plain' | 'lists' | 'gap' | 'tee';

/** Chalk words in the kit's hand (with aa1Text's clearer W and N): lit `w` on the slate, each a column apart. */
function chalkWord(g: Grid, text: string, cx: number, y: number): void {
  const t = aa1Text(`aa1s-chalk-${text}`, text, 'w').rows;
  stampRows(g, t, cx - Math.floor(t[0].length / 2), y);
}

/** A chalk line, every third pixel a step dimmer so it reads as chalk, not paint. */
function chalkLine(g: Grid, x0: number, y0: number, x1: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, (x + y) % 3 === 0 ? 'x' : 'w');
}

/**
 * The board: the plum wall, a walnut frame lit top and left, a brass bead, green slate with the pendant's pool
 * of light across its top, a few erased chalk smudges, and the chalk tray. `lists` adds the chalk T headed OWNS |
 * OWES (story beat 3); `gap` the dashed chalk box where the owners' part goes (beats 4 and 5); `tee` a T headed
 * DEBIT | CREDIT (the debit and credit card).
 */
export function boardRoom(kind: BoardKind): PixelSprite {
  const g = grid(W, H, 'k');
  box(g, 0, 0, W, 3, 'K');
  for (let y = 3; y < H; y++) for (let x = 0; x < W; x++) if (x % 12 === 5) put(g, x, y, 'K');
  // The frame: walnut, lit on its top and left, a brass bead inside it.
  box(g, 2, 6, 76, 46, 'c');
  box(g, 2, 6, 76, 1, 'C');
  box(g, 2, 6, 1, 46, 'C');
  box(g, 77, 7, 1, 45, 'H');
  box(g, 3, 51, 75, 1, 'H');
  box(g, 4, 8, 72, 42, 'O');
  box(g, 4, 8, 72, 1, 'G');
  box(g, 4, 8, 1, 42, 'G');
  // The slate, its shadow under the bead's top and right, and the lamp's light across its top.
  box(g, BOARD.x0, BOARD.y0, BOARD.x1 - BOARD.x0 + 1, BOARD.y1 - BOARD.y0 + 1, 'V');
  box(g, BOARD.x0, BOARD.y0, BOARD.x1 - BOARD.x0 + 1, 1, 'v');
  box(g, BOARD.x1, BOARD.y0, 1, BOARD.y1 - BOARD.y0 + 1, 'v');
  // The lamp's light falls on the slate's top edge only: a pool across the whole slate read as a dotted ring
  // over the bars at 4x, so the light is a soft lit band under the shade.
  box(g, 26, BOARD.y0 + 1, 29, 1, 'L');
  box(g, 30, BOARD.y0 + 2, 21, 1, 'L');
  for (let x = 24; x < 57; x += 2) put(g, x, BOARD.y0 + 3, 'L');
  // Erased chalk: faint arcs where old sums were wiped, kept out of the bars' rows.
  for (const [sx, sy] of [[9, 11], [61, 12], [14, 46], [66, 46], [52, 10]] as const) {
    for (let i = 0; i < 5; i++) {
      const c = g[sy + (i % 2)]?.[sx + i];
      if (c === 'V' || c === 'L') put(g, sx + i, sy + (i % 2), c === 'L' ? 'V' : 'L');
    }
  }
  // The chalk tray: a walnut ledge lit on top, two stubs of chalk and the felt eraser on it.
  box(g, 1, 52, 78, 1, 'C');
  box(g, 1, 53, 78, 1, 'c');
  box(g, 1, 54, 78, 1, 'H');
  stampRows(g, ['wwx'], 14, 51);
  stampRows(g, ['wx'], 19, 51);
  stampRows(g, ['CCCCCh'], 48, 50);
  stampRows(g, ['DDDDDD'], 48, 51);
  box(g, 0, 55, W, 5, 'K');
  // The pendant over the board's top edge.
  box(g, BOARD_LAMP.x + 6, 0, 1, 1, 'D');
  stampRows(g, PENDANT, BOARD_LAMP.x, BOARD_LAMP.y + 1);
  if (kind === 'lists' || kind === 'tee') {
    chalkLine(g, 8, T_RULE_Y, 71, T_RULE_Y);
    chalkLine(g, T_DIVIDER_X, 12, T_DIVIDER_X, 46);
    const [left, right] = kind === 'lists' ? ['OWNS', 'OWES'] : ['DEBIT', 'CREDIT'];
    chalkWord(g, left, 24, 12);
    chalkWord(g, right, 56, 12);
  }
  if (kind === 'gap') {
    // The owners' slot, x 10..41, rows 34..41: a dashed chalk box the OWNERS bar slides into.
    for (let x = 10; x <= 41; x++) if (x % 2 === 0) { put(g, x, 34, 'x'); put(g, x, 41, 'x'); }
    for (let y = 34; y <= 41; y++) if (y % 2 === 0) { put(g, 10, y, 'x'); put(g, 41, y, 'x'); }
  }
  return aspr(`aa1s-board-${kind}`, rowsOf(g));
}

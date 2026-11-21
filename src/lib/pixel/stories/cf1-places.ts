/**
 * The places of CF1's story ("Moon Tees grows up"), drawn as shapes: Moon Tees' workroom (the print
 * bench), its shop on Elm Street (the counter, open and on a slow night), and the shop wall with the
 * three decision plaques. cf1-story.ts composes them into frames and stills.
 *
 * THE COURSE'S ROOM. Every interior here is the Corporate Finance kit's head office in miniature: wine
 * stripe wallpaper over a walnut wainscot with a brass dado rail, a dark floor (scenes/cf-kit.ts cfHall),
 * redrawn in CF1_PALETTE (cf1-props.ts) so the shared cast stamps beside it. Light from the left, outlines
 * in the deep steps, no K outline. Lamps throw warm pools onto the wallpaper (the `8` and `#` steps), and
 * the pools sit behind the people's heads, so dark hair keeps an edge on the wine wall.
 *
 * THE STAGE GRID every frame keeps (spec.md section 4; story-motion-pin plays the lesson on it):
 *   rows 0..4    ceiling and crown moulding: the faded margin, nothing that means anything.
 *   rows 5..16   the wall band: pixel Atlas floats here at ATLAS spots kept clear of fittings.
 *   rows 22..43  people: Sriyan's ink x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), Sid's ink x 59..70.
 *   row 37       the counter or bench top: Deon's hands rest on the row above, things stand on it.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the label lane: plain floorboards (or the board's wainscot).
 * In the shop, Sriyan's spot is in front of the shop window and Sid's in front of the glass display case,
 * so both heads are seen against cool glass; Deon's head sits in the sconces' warm pools.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { cfDoor, cfHall, cfPlaque, cfSconce, cfShadowShort, cfSignFinance, cfSignInvest, cfSignReturn, cfCfo, cfCompose } from '../scenes/cf-kit';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { cspr, deon } from './cf1-props';
import { printerNew } from './if4-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the workroom and shop frames (story-motion-pin finds him there on its own). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The counter's and the bench's top row: Deon's hands rest on the row above it. */
export const TOP_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;
/** Printer 1, drawn into the workroom on the bench left of Deon; printer 2's spot right of him. */
export const PRINTER_1 = { x: 18, y: 29 } as const;
export const PRINTER_2 = { x: 50, y: 29 } as const;

/* ── the room every interior shares ────────────────────────────────────────────────────────────── */

/** Wine stripe wallpaper: a darker stripe every fourth column, as cfHall's. */
function wallpaper(g: Grid, y0: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 4 === 1 ? '7' : '6');
}

/**
 * A lamp's pool of light on the wallpaper, centred on (cx, cy): the close ring `#`, the far ring `8`,
 * a one-pixel checker where the far ring meets the plain wall so the edge is soft. The stripes stay a step
 * darker inside the pool, so it reads as light falling on the paper, not paint. Only wallpaper pixels
 * are lit: anything already drawn there keeps its colour.
 */
function pool(g: Grid, cx: number, cy: number, near: number, far: number): void {
  for (let y = Math.max(0, cy - far - 2); y <= Math.min(H - 1, cy + far + 2); y++) {
    for (let x = Math.max(0, cx - far * 2); x <= Math.min(W - 1, cx + far * 2); x++) {
      const c = g[y]?.[x];
      if (c !== '6' && c !== '7' && c !== '8' && c !== '#') continue;
      const d = Math.hypot((x - cx) / 1.35, y - cy);
      const stripe = x % 4 === 1;
      const odd = (x + y) % 2 === 0;
      // Two steps of light, each fading into the next through a one-pixel checker band.
      const step = d < near - 1 ? 2 : d < near + 1 ? (odd ? 2 : 1) : d < far - 1 ? 1 : d < far + 1 ? (odd ? 1 : 0) : 0;
      if (step === 2) put(g, x, y, stripe ? '8' : '#');
      else if (step === 1) put(g, x, y, stripe ? '6' : '8');
    }
  }
}

/** The ceiling, the crown moulding and the wallpaper down to the dado rail. */
function room(g: Grid): void {
  box(g, 0, 0, W, 2, '0');
  box(g, 0, 2, W, 1, '9');
  box(g, 0, 3, W, 1, 'O');
  wallpaper(g, 4, 30);
}

/**
 * The walnut wainscot under a brass rail, rows 31..43: cfHall's panels (a lit bevel on top, a dark
 * frame), ten pixels to a panel, and the skirting's shadow on the floor line.
 */
function wainscot(g: Grid, y0 = 31, y1 = FLOOR_Y - 1): void {
  box(g, 0, y0, W, 1, 'O');
  box(g, 0, y0 + 1, W, 1, 'g');
  for (let y = y0 + 2; y <= y1; y++) for (let x = 0; x < W; x++) {
    const px = x % 10;
    const py = y - (y0 + 2);
    const last = y1 - (y0 + 2);
    let c = 'a';
    if (px === 0 || px === 9 || py === 0 || py === last) c = '9';
    else if (py === 1 && px > 1 && px < 8) c = 'O';
    else if (px === 1 || py === last - 1) c = '9';
    put(g, x, y, c);
  }
}

/** Floorboards, rows FLOOR_Y..59: a shadow line under the skirting, then planks three rows deep, joints staggered. */
function floor(g: Grid): void {
  box(g, 0, FLOOR_Y, W, 1, '0');
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const plank = Math.floor((y - FLOOR_Y - 1) / 3);
    const k = (y - FLOOR_Y - 1) % 3;
    for (let x = 0; x < W; x++) {
      const joint = (x + plank * 13) % 26 === 0;
      put(g, x, y, k === 2 || joint ? 'l' : k === 0 ? 'j' : 'k');
    }
  }
}

/** A walnut counter or bench from x0 to x1: a lit top lip, a brass-trimmed front, panel seams, a lit left edge. */
function counter(g: Grid, x0: number, x1: number, emblem: boolean): void {
  box(g, x0 - 1, TOP_Y, x1 - x0 + 3, 1, 'h');
  box(g, x0 - 1, TOP_Y + 1, x1 - x0 + 3, 1, 'A');
  box(g, x0, TOP_Y + 2, x1 - x0 + 1, 1, '9');
  // The front: lighter walnut than the wainscot behind it, so the counter stands out from the wall.
  box(g, x0, TOP_Y + 3, x1 - x0 + 1, FLOOR_Y - TOP_Y - 3, 'A');
  for (let x = x0 + 6; x < x1 - 2; x += 9) box(g, x, TOP_Y + 3, 1, FLOOR_Y - TOP_Y - 3, 'a');
  box(g, x0, TOP_Y + 3, 1, FLOOR_Y - TOP_Y - 3, 'h');
  box(g, x1, TOP_Y + 2, 1, FLOOR_Y - TOP_Y - 2, '9');
  box(g, x0, FLOOR_Y - 1, x1 - x0 + 1, 1, 'a');
  if (emblem) {
    // The Moon Tees crescent in brass on a dark plate on the counter's front, centred under Deon.
    const cx = Math.floor((x0 + x1) / 2) - 1;
    box(g, cx - 3, TOP_Y + 3, 9, 5, '9');
    box(g, cx - 3, TOP_Y + 3, 9, 1, 'O');
    stampRows(g, ['..yy.', '.yG..', '..yG.'], cx - 1, TOP_Y + 4);
  }
}

/** A gold-framed wall plaque, 11x11, lit on its top and left edges; its dark face takes a 7x7 sign at (2, 2). */
const PLAQUE = cfPlaque.rows.map((row) => row.replace(/a/g, '9'));

/* ── the workroom: the print bench ─────────────────────────────────────────────────────────────── */

export const WORK_LAMP = { x: 38, y: 6 } as const;
export const WORK_WINDOW = { x: 58, y: 6, w: 14, h: 13 } as const;
export const WORK_CLOCK = { x: 44, y: 8 } as const;

/** A cork board of order slips on the workroom wall, 15x12: the orders that keep coming. */
const CORK = (() => {
  const g = grid(15, 12);
  box(g, 0, 0, 15, 12, 'A');
  box(g, 0, 0, 15, 1, 'h');
  box(g, 0, 0, 1, 12, 'h');
  box(g, 0, 11, 15, 1, '9');
  box(g, 14, 0, 1, 12, '9');
  box(g, 1, 1, 13, 10, 'c');
  for (const [x, y] of [[2, 2], [9, 3], [5, 6], [11, 7], [2, 8]] as const) put(g, x + 1, y + 1, 'e');
  // Five order slips, pinned in the shop's colours.
  for (const [x, y, pin] of [[2, 2, 'T'], [7, 2, 'G'], [11, 3, 'q'], [3, 6, 'G'], [8, 6, 'T']] as const) {
    box(g, x, y, 3, 4, 'w');
    box(g, x + 2, y, 1, 4, 'x');
    box(g, x, y + 2, 2, 1, 'x');
    put(g, x + 1, y, pin);
  }
  return rowsOf(g);
})();

export const workroomRoom: PixelSprite = (() => {
  const g = grid(W, H);
  room(g);
  // The window onto Elm Street's roofs: a walnut frame lit top and left, one upright bar, a sill. The
  // glass is left open here: the frame lays the night sky under it.
  const { x, y, w, h } = WORK_WINDOW;
  box(g, x - 1, y - 1, w + 2, h + 2, 'a');
  box(g, x - 1, y - 1, w + 2, 1, 'h');
  box(g, x - 1, y - 1, 1, h + 2, 'h');
  box(g, x, y, w, h, '.');
  box(g, x + 8, y, 1, h, 'a');
  box(g, x - 2, y + h + 1, w + 4, 1, 'h');
  box(g, x - 2, y + h + 2, w + 4, 1, '9');
  // The cork board, and a shelf of ink under it in the shop's three colours.
  stampRows(g, CORK, 6, 9);
  box(g, 5, 24, 17, 1, 'h');
  box(g, 5, 25, 17, 1, '9');
  stampRows(g, ['.D.', 'TTt', 'TTt'], 7, 21);
  stampRows(g, ['.D.', 'qqP', 'qqP'], 12, 21);
  stampRows(g, ['.D.', 'yGg', 'yGg'], 17, 21);
  // The lamp's cord, and its light on the wall behind Deon's head.
  box(g, WORK_LAMP.x + 2, 4, 1, WORK_LAMP.y - 4, 'D');
  pool(g, WORK_LAMP.x + 2, WORK_LAMP.y + 12, 5, 10);
  wainscot(g);
  floor(g);
  // Deon behind his bench, printer 1 on it.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  counter(g, 15, 70, false);
  stampRows(g, printerNew.rows, PRINTER_1.x, PRINTER_1.y);
  return cspr('cf1s-workroom-room', rowsOf(g));
})();

/** The night behind the workroom window: dark sky, a crescent moon, Elm Street's roofs with one lit window. */
export const workroomSky: PixelSprite = (() => {
  const g = grid(W, H);
  const { x, y, w, h } = WORK_WINDOW;
  box(g, x, y, w, h, 'Y');
  for (let i = 0; i < w; i++) put(g, x + i, y + Math.max(0, 6 - i), 'Z');
  stampRows(g, ['..ww', '.wQ.', 'wQ..', '.wQ.', '..ww'], x + 1, y + 1);
  // Roofs: a pitched one and a flat one, a chimney, one lit window.
  for (let i = 0; i < 8; i++) box(g, x + i, y + h - 5 + Math.abs(3 - i) - 1, 1, 6, '0');
  box(g, x + 9, y + h - 4, 5, 4, '0');
  box(g, x + 11, y + h - 6, 1, 2, '0');
  box(g, x + 3, y + h - 2, 2, 1, 'g');
  box(g, x + 10, y + h - 2, 1, 1, 'G');
  return cspr('cf1s-workroom-sky', rowsOf(g));
})();

/* ── the shop: the counter on Elm Street ───────────────────────────────────────────────────────── */

export const SHOP_WINDOW = { x: 5, y: 6, w: 20, h: 24 } as const;
export const STREET_LAMP = { x: 20, y: 16 } as const;
export const CASE = { x: 57, y: 7, w: 18, h: 23 } as const;
export const SIGN_AT = { x: 33, y: 7 } as const;
export const SCONCES = [{ x: 27, y: 18 }, { x: 49, y: 18 }] as const;

/** The Moon Tees sign, 10x9: a round dark board with a lit rim on its left and the gold crescent. */
const SIGN = ['..DDDDDD..', '.DkkkkkkD.', 'DXkkyykkkD', 'DXkyGkkkkD', 'DkkyGkkkkD', 'DkkyGkkkkD', 'DkkkyGkkkD', '.DkkkkkkD.', '..DDDDDD..'];
const TEE_FOLD = ['wwyGx', 'wwwwx', 'xxxxX'];
const recolourRows = (rows: string[], swap: Record<string, string>) => rows.map((r) => [...r].map((c) => swap[c] ?? c).join(''));

export function shopRoom(mode: 'open' | 'slow'): PixelSprite {
  const g = grid(W, H);
  room(g);
  // The shop window: a walnut frame, a transom bar at row 13, the glass left open for the street.
  const { x, y, w, h } = SHOP_WINDOW;
  box(g, x - 1, y - 1, w + 2, h + 2, 'a');
  box(g, x - 1, y - 1, w + 2, 1, 'h');
  box(g, x - 1, y - 1, 1, h + 2, 'h');
  box(g, x, y, w, h, '.');
  box(g, x, y + 7, w, 1, 'a');
  box(g, x + 9, y, 1, 7, 'a');
  // The sign on two chains, and the sconces' brass, each throwing its pool of light.
  box(g, SIGN_AT.x + 2, 4, 1, 3, 'D');
  box(g, SIGN_AT.x + 7, 4, 1, 3, 'D');
  if (mode === 'open') for (const s of SCONCES) pool(g, s.x + 2, s.y + 1, 6, 11);
  else for (const s of SCONCES) pool(g, s.x + 2, s.y + 1, 0, 6);
  stampRows(g, SIGN, SIGN_AT.x, SIGN_AT.y);
  for (const s of SCONCES) stampRows(g, mode === 'open' ? cfSconce.rows : recolourRows(cfSconce.rows, { y: '3', G: '2', g: '1' }), s.x, s.y);
  // The display case: a walnut frame, glass, two glass shelves of folded shirts; the low pane is clear
  // glass, so Sid's head is seen against it.
  const c = CASE;
  box(g, c.x - 1, c.y - 1, c.w + 2, c.h + 2, 'a');
  box(g, c.x - 1, c.y - 1, c.w + 2, 1, 'h');
  box(g, c.x - 1, c.y - 1, 1, c.h + 2, 'h');
  box(g, c.x, c.y, c.w, c.h, 'Y');
  for (let i = 0; i < c.h; i++) for (let j = 0; j < 2; j++) put(g, c.x + 2 + j + Math.floor(i / 2), c.y + i, i < 12 ? 'Z' : 'Y');
  for (const sy of [c.y + 5, c.y + 11]) {
    box(g, c.x, sy, c.w, 1, 'x');
    box(g, c.x, sy, 4, 1, 'w');
  }
  const top = mode === 'open' ? [['w', 'x'], ['T', 't'], ['q', 'P']] : [['T', 't']];
  top.forEach(([lit, deep], i) => stampRows(g, recolourRows(TEE_FOLD, { w: lit, x: deep }), c.x + 1 + i * 6, c.y + 2));
  const second = mode === 'open' ? [['q', 'P'], ['w', 'x']] : [];
  second.forEach(([lit, deep], i) => stampRows(g, recolourRows(TEE_FOLD, { w: lit, x: deep }), c.x + 3 + i * 7, c.y + 8));
  wainscot(g);
  floor(g);
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  counter(g, 22, 57, true);
  return cspr(`cf1s-shop-${mode}`, rowsOf(g));
}

/**
 * Elm Street through the shop window: the night sky and a crescent moon in the transom panes, the shop
 * across the street with a lit window, and a street lamp whose light catches the glass (`+`).
 */
export function streetView(mode: 'open' | 'slow'): PixelSprite {
  const g = grid(W, H);
  const { x, y, w, h } = SHOP_WINDOW;
  box(g, x, y, w, h, 'Y');
  // The transom: sky, a moon in the left pane.
  stampRows(g, ['.ww.', 'wQ..', 'wQ..', '.ww.'], x + 2, y + 1);
  // Across the street: a dark facade, its lit window, a striped awning.
  box(g, x, y + 8, 13, 10, '0');
  box(g, x + 2, y + 10, 7, 5, mode === 'open' ? 'g' : '9');
  box(g, x + 2, y + 10, 7, 1, mode === 'open' ? 'y' : 'a');
  box(g, x + 5, y + 10, 1, 5, '0');
  for (let i = 0; i < 13; i++) put(g, x + i, y + 17, i % 2 === 0 ? 'a' : '9');
  // The pavement under the lamp, lit, then the kerb: behind Sriyan's head, so his hair reads on it.
  box(g, x, y + 18, w, h - 18, 'Z');
  box(g, x, y + h - 2, w, 1, '+');
  box(g, x, y + h - 1, w, 1, 'Y');
  // The street lamp: a post and a lantern head, its light falling on the glass and the pavement.
  box(g, STREET_LAMP.x, STREET_LAMP.y + 3, 1, h - (STREET_LAMP.y - y) - 4, 'D');
  stampRows(g, ['.D.', 'DDD', 'D.D'], STREET_LAMP.x - 1, STREET_LAMP.y);
  // Its light: a small halo on the glass round the head, and a lit patch of pavement under it.
  if (mode === 'open') {
    for (const [dx, dy] of [[-2, 1], [2, 1], [-2, 2], [2, 2], [-1, 3], [1, 3]] as const) put(g, STREET_LAMP.x + dx, STREET_LAMP.y + dy, 'Z');
    box(g, STREET_LAMP.x - 3, y + h - 3, 7, 1, '+');
  }
  return cspr(`cf1s-street-${mode}`, rowsOf(g));
}

/* ── the board: the shop wall with the three decision plaques ──────────────────────────────────── */

export const PLAQUES = [{ x: 9, y: 18 }, { x: 35, y: 18 }, { x: 61, y: 18 }] as const;
export const BOARD_SCONCES = [{ x: 25, y: 20 }, { x: 51, y: 20 }] as const;

export const boardWall: PixelSprite = (() => {
  const g = grid(W, H);
  room(g);
  wallpaper(g, 31, TOP_Y - 1);
  for (const s of BOARD_SCONCES) pool(g, s.x + 2, s.y + 1, 6, 11);
  for (const p of PLAQUES) stampRows(g, PLAQUE, p.x, p.y);
  for (const s of BOARD_SCONCES) stampRows(g, cfSconce.rows, s.x, s.y);
  // The ledge the three things stand on: a lit lip, its shadow, then the wainscot.
  box(g, 0, TOP_Y, W, 1, 'h');
  box(g, 0, TOP_Y + 1, W, 1, 'A');
  box(g, 0, TOP_Y + 2, W, 1, '0');
  wainscot(g, TOP_Y + 3, H - 1);
  return cspr('cf1s-board', rowsOf(g));
})();

/* ── the head office, for the CFO term card ────────────────────────────────────────────────────── */

/**
 * The course's head office (the cf kit's hall, unchanged, on its own palette): three walnut doors under
 * their plaques, the invest, finance and return signs, a brass lamp, and the CFO in front of the wall.
 * The same hall this lesson's opener draws, so the CFO card points back to the first screen.
 */
export const headOffice: PixelSprite = cfCompose('cf1s-head-office', cfHall, [
  [cfDoor, 7, 15],
  [cfDoor, 33, 15],
  [cfDoor, 59, 15],
  [cfPlaque, 8, 4],
  [cfPlaque, 34, 4],
  [cfPlaque, 60, 4],
  [cfSignInvest, 10, 6],
  [cfSignFinance, 36, 6],
  [cfSignReturn, 62, 6],
  [cfSconce, 51, 22],
  [cfShadowShort, 25, 42],
  [cfCfo, 21, 16],
]);

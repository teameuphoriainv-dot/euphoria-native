/**
 * The places of IF4's story, drawn as shapes: the Moon Tees garage inside, its front on the driveway
 * (open, busy, slow and shut), a close-up of the workbench, and a half-built school. if4-story.ts
 * composes them with the kit's stage into frames and stills.
 *
 * Same rules as the kit and IF1: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE. Every place is a night scene whose outer five pixels are sky, wall or ground only,
 * because StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * THE STAGE GRID every frame keeps (lesson-spec.md section 3.2):
 *   rows 5..20   the sky band: pixel Atlas, or sky label pills. Kept plain where Atlas floats.
 *   rows 22..43  people: Sriyan's ink at x 9..21, Deon at DEON_AT, Sid's ink at x 59..71.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the floor band: floor label pills and coins on the ground.
 * Backdrops behind the friends' heads are mid-dark and cool, so dark hair, warm skin and the teal
 * and orchid hoodies all read against them.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { deon } from './if4-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the garage and driveway frames (story-motion-pin's FIGURES entry). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The top row of the bench (garage) and the folding table (driveway): Deon's hands rest on it. */
export const TABLE_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

/** A finished Moon Tees shirt, 8x7: white, shaded right, a tiny gold moon on the chest. */
export const TEE = ['ww.xx.wx', 'wwwwwwwx', '.wwyGwx.', '.wwywwx.', '.wwwwwx.', '.wwwwwx.', '.xxxxxx.'];
/** The same shirt in teal and orchid, for the busy rail. */
const TEE_TEAL = TEE.map((r) => r.replace(/w/g, 'T').replace(/x/g, 't'));
const TEE_ORCHID = TEE.map((r) => r.replace(/w/g, 'q').replace(/x/g, 'P'));
export const tee = spr('if4s-tee', TEE);

/** Horizontal wall boards: i, a seam of l every fourth row, staggered joints, a lit lip on each board. */
function boards(g: Grid, x0: number, y0: number, w: number, h: number): void {
  for (let y = y0; y < y0 + h; y++) {
    const band = Math.floor((y - y0) / 4);
    const k = (y - y0) % 4;
    for (let x = x0; x < x0 + w; x++) {
      const joint = (x + band * 11) % 23 === 0;
      put(g, x, y, k === 3 ? 'l' : joint ? 'l' : k === 0 ? 'j' : 'i');
    }
  }
}

/** Night concrete: a lit edge on the floor line, then k with sparse grey specks. */
function concrete(g: Grid, x0: number, x1: number, y0: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, (x * 7 + y * 13) % 29 === 0 ? 'D' : 'k');
}

/* ── the garage, inside ────────────────────────────────────────────────────────────────────────── */

export const GARAGE_WINDOW = { x: 5, y: 5, w: 14, h: 12 } as const;
export const GARAGE_LAMP = { x: 38, y: 3 } as const;
export const BENCH = { x: 24, w: 33 } as const;

/** The garage wall, bench and floor, with Deon stamped behind the bench. The window's glass is left
 * transparent: the frame lays a small night sky under it. */
export const garageRoom: PixelSprite = (() => {
  const g = grid(W, H);
  boards(g, 0, 0, W, FLOOR_Y);
  // The ceiling in shadow, and a beam.
  box(g, 0, 0, W, 2, 'l');
  box(g, 0, 2, W, 1, 'k');
  // The window: a wooden frame lit on its top and left, one upright bar, a sill.
  const { x, y, w, h } = GARAGE_WINDOW;
  box(g, x - 1, y - 1, w + 2, h + 2, 'A');
  box(g, x - 1, y - 1, w + 2, 1, 'h');
  box(g, x - 1, y - 1, 1, h + 2, 'h');
  box(g, x, y, w, h, '.');
  box(g, x + 9, y, 1, h, 'A');
  box(g, x - 2, y + h + 1, w + 4, 1, 'h');
  box(g, x - 2, y + h + 2, w + 4, 1, 'a');
  // The lamp's cord from the ceiling.
  box(g, GARAGE_LAMP.x + 2, 2, 1, GARAGE_LAMP.y - 2, 'D');
  // The Moon Tees sign under the lamp: a round dark board, a gold crescent, a lit rim on the left.
  const sign = ['..DDDDD..', '.DkkkkkD.', 'DkkyykkkD', 'DkyGkkkkD', 'DkyGkkkkD', 'DkkyGkkkD', '.DkkkkkD.', '..DDDDD..'];
  stampRows(g, sign, 36, 11);
  put(g, 36, 13, 'X');
  put(g, 36, 14, 'X');
  put(g, 37, 12, 'X');
  // The clothesline on the right: a cord, two pegs.
  box(g, 52, 6, 23, 1, 'D');
  put(g, 51, 5, 'A');
  put(g, 75, 5, 'A');
  stampRows(g, TEE, 55, 7);
  put(g, 57, 6, 'h');
  // Ink for the printer on the window sill, in the shop's three colours.
  stampRows(g, ['.D.', 'TTt', 'TTt'], x + 1, y + h - 2);
  stampRows(g, ['.D.', 'qqP', 'qqP'], x + 5, y + h - 2);
  stampRows(g, ['.D.', 'yGg', 'yGg'], x + 10, y + h - 2);
  // Deon behind the bench.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The workbench: an overhanging top lit along its front lip, a darker front with board seams, legs.
  box(g, BENCH.x - 1, TABLE_Y, BENCH.w + 2, 1, 'h');
  box(g, BENCH.x - 1, TABLE_Y + 1, BENCH.w + 2, 1, 'A');
  box(g, BENCH.x, TABLE_Y + 2, BENCH.w, FLOOR_Y - TABLE_Y - 2, 'a');
  for (let bx = BENCH.x + 5; bx < BENCH.x + BENCH.w - 2; bx += 8) box(g, bx, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'd');
  box(g, BENCH.x, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'A');
  // The floor: a lit edge, then concrete.
  box(g, 0, FLOOR_Y, W, 1, 'D');
  concrete(g, 0, W - 1, FLOOR_Y + 1, H - 1);
  return spr('if4s-garage-room', rowsOf(g));
})();

/** The small night sky behind the garage window: dark, a crescent moon in the left pane, low hills. */
export const garageSky: PixelSprite = (() => {
  const g = grid(W, H);
  const { x, y, w, h } = GARAGE_WINDOW;
  box(g, x, y, w, h, 'k');
  box(g, x, y + h - 4, w, 4, 'E');
  for (let i = 0; i < w; i++) box(g, x + i, y + h - 2 + (i % 5 === 1 ? -1 : 0), 1, 2, 'v');
  stampRows(g, ['..ww', '.wQ.', 'wQ..', 'wQ..', '.wQ.', '..ww'], x + 2, y + 1);
  return spr('if4s-garage-sky', rowsOf(g));
})();

/* ── the driveway: the garage from outside ─────────────────────────────────────────────────────── */

/**
 * The driveway's moon: the stage's moon redrawn smaller and higher (rows 2 to 12), so the sky label
 * pills, which sit on rows 13 to 20, never cover it. The patch first paints the stage's own moon out.
 */
export const smallMoon: PixelSprite = (() => {
  const g = grid(W, H);
  box(g, 3, 1, 18, 18, 'k');
  stampRows(g, [
    '...EEEEEE...',
    '..EEEwwEEE..',
    '.EEwwwwwwEE.',
    '.EwwxwwwwQE.',
    'EEwwwwwwQQEE',
    'EEwxwwwQQQEE',
    'EEwwwwxQQQEE',
    '.EwwwwQQQQE.',
    '.EEwwQQQQEE.',
    '..EEEQQEEE..',
    '...EEEEEE...',
  ], 4, 2);
  return spr('if4s-small-moon', rowsOf(g));
})();

export const HOUSE = { x: 21, w: 39, top: 16 } as const;
export const DOOR = { x: 25, w: 31, top: 18 } as const;
export const INSIDE_LAMP = { x: 38, y: 17 } as const;
export const RAIL = { x: 47, y: 21, w: 8 } as const;

type FrontMode = 'open' | 'busy' | 'slow' | 'closed';

/**
 * The garage front for one mode: the house and roof, the open door's lit inside (or the rolled-down
 * door), Deon at his folding table, the lawns and the driveway. The inside lamp's glass and every
 * twinkle are layers (if4-story.ts).
 */
export function garageFront(mode: FrontMode): PixelSprite {
  const g = grid(W, H);
  const { x: hx, w: hw, top } = HOUSE;
  // The roof: courses of dark shingles (a shadow line under every other course), a few staggered
  // joints, the lit left slope, a wooden fascia.
  for (let y = top - 7; y < top; y++) {
    const inset = top - 1 - y;
    const course = (top - y) % 2 === 0;
    for (let x = hx - 2 + inset; x < hx + hw + 2 - inset; x++) put(g, x, y, course ? 'k' : (x + y * 3) % 9 === 0 ? 'k' : 'D');
    put(g, hx - 2 + inset, y, 'X');
  }
  box(g, hx - 2, top - 1, hw + 4, 1, 'h');
  box(g, hx - 2, top, hw + 4, 1, 'a');
  // Siding: boards lit along their top edge, the corner lit on the left.
  for (let y = top + 1; y < FLOOR_Y; y++) for (let x = hx; x < hx + hw; x++) put(g, x, y, (y - top) % 3 === 0 ? 'X' : 'D');
  box(g, hx, top + 1, 1, FLOOR_Y - top - 1, 'x');
  // The door opening.
  const { x: dx, w: dw, top: dt } = DOOR;
  if (mode === 'closed') {
    // Rolled down: dark corrugated panels, each catching the moon on its top edge, a gold handle.
    // Darker than the siding round it, so the shut door reads as a door and Deon stands out in front.
    for (let y = dt; y < FLOOR_Y; y++) for (let x = dx; x < dx + dw; x++) put(g, x, y, (y - dt) % 4 === 0 ? 'D' : (y - dt) % 4 === 3 ? 'l' : 'k');
    box(g, dx + 13, FLOOR_Y - 3, 5, 1, 'G');
    box(g, dx + 13, FLOOR_Y - 2, 5, 1, 'g');
  } else {
    // Open: the dark back wall, the warm pool of the lamp's light on it, a shelf of folded shirts.
    box(g, dx, dt, dw, FLOOR_Y - dt, 'l');
    const glow = mode === 'slow' ? 'e' : 'c';
    for (let y = dt + 1; y < dt + 12; y++) for (let x = dx; x < dx + dw; x++) {
      // Rings of light falling off from the bulb, checker-dithered where one ring meets the next.
      const d = Math.hypot((x - (INSIDE_LAMP.x + 2)) / 1.6, y - (INSIDE_LAMP.y + 4)) + ((x + y) % 2 === 0 ? 0.5 : -0.5);
      if (d < 6) put(g, x, y, glow);
      else if (d < 9) put(g, x, y, 'e');
      else if (d < 12) put(g, x, y, 'i');
    }
    // A shelf of folded shirts on the left, a clothes rail on the right.
    box(g, dx + 1, 27, 7, 1, 'h');
    if (mode !== 'slow') {
      stampRows(g, ['wwwx', 'TTTt'], dx + 2, 25);
      stampRows(g, ['qqP'], dx + 2, 24);
    }
    box(g, RAIL.x - 1, RAIL.y, RAIL.w + 3, 1, 'X');
    box(g, RAIL.x - 1, RAIL.y, 1, FLOOR_Y - RAIL.y - 1, 'D');
    // The rail: one shirt most nights, three crowded together on a great one, none on a slow one.
    if (mode === 'open') stampRows(g, TEE, RAIL.x + 1, RAIL.y + 1);
    if (mode === 'busy') [TEE, TEE_TEAL, TEE_ORCHID].forEach((t, i) => stampRows(g, t, RAIL.x - 3 + i * 2, RAIL.y + 1));
    // The inside lamp's hook.
    put(g, INSIDE_LAMP.x + 2, dt, 'D');
  }
  // The door's frame, lit on the left.
  box(g, dx - 1, dt - 1, dw + 2, 1, 'a');
  box(g, dx - 1, dt - 1, 1, FLOOR_Y - dt + 1, 'h');
  box(g, dx + dw, dt - 1, 1, FLOOR_Y - dt + 1, 'a');
  // Deon behind his folding table.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  if (mode === 'busy') stampRows(g, ['wwwwx', 'TTTTt', 'wwwwx', 'qqqqP'], 27, TABLE_Y - 4);
  box(g, 25, TABLE_Y, 31, 1, 'h');
  box(g, 25, TABLE_Y + 1, 31, 1, 'A');
  // The table's banner: dark cloth, the gold crescent in the middle, a lit hem.
  box(g, 26, TABLE_Y + 2, 29, FLOOR_Y - TABLE_Y - 2, 'k');
  box(g, 26, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'D');
  stampRows(g, ['.yy', 'yG.', '.yG'], 39, TABLE_Y + 2);
  // The lawns either side, the driveway widening toward us.
  const lawn = (x: number, y: number) => ((x * 3 + y * 5) % 17 === 0 ? 'L' : 'V');
  for (let y = 38; y < FLOOR_Y; y++) {
    for (let x = 0; x < hx; x++) put(g, x, y, lawn(x, y));
    for (let x = hx + hw; x < W; x++) put(g, x, y, lawn(x, y));
  }
  for (let y = FLOOR_Y; y < H; y++) {
    const spread = Math.round(((y - FLOOR_Y) * 14) / (H - FLOOR_Y));
    const x0 = 22 - spread;
    const x1 = 58 + spread;
    for (let x = 0; x < W; x++) {
      if (x >= x0 && x <= x1) put(g, x, y, y === FLOOR_Y ? 'X' : (x * 7 + y * 13) % 29 === 0 ? 'D' : 'k');
      else put(g, x, y, y > 54 ? 'v' : lawn(x, y));
    }
  }
  return spr(`if4s-front-${mode}`, rowsOf(g));
}

/* ── the bench, close up (screen 7) ────────────────────────────────────────────────────────────── */

export const BENCH_LAMP = { x: 67, y: 3 } as const;

/** The workbench close up: the board wall, a lamp in the top right, the bench top and its front. */
export const benchClose: PixelSprite = (() => {
  const g = grid(W, H);
  boards(g, 0, 0, W, 36);
  box(g, 0, 0, W, 2, 'l');
  box(g, BENCH_LAMP.x + 2, 0, 1, BENCH_LAMP.y, 'D');
  // The bench top, lit along its edge, and its front: wide boards with dark seams.
  box(g, 0, 36, W, 1, 'h');
  box(g, 0, 37, W, 1, 'A');
  for (let y = 38; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, (y - 38) % 6 === 5 ? 'd' : (y - 38) % 6 === 0 ? 'A' : 'a');
  for (let y = 38; y < H; y++) for (const sx of [26, 52]) put(g, sx + Math.floor((y - 38) / 6) % 2, y, 'd');
  return spr('if4s-bench', rowsOf(g));
})();

/* ── the school (screen 9) ─────────────────────────────────────────────────────────────────────── */

/**
 * A half-built school: a finished brick ground floor with a door and two lit windows, a timber top
 * floor still in scaffolding, a crane arm above, and the city's flag. Drawn for screen 9's question
 * band (rows 18 to 50), so the brick floor, the door and the flag sit inside it.
 */
export const school: PixelSprite = (() => {
  const g = grid(W, H);
  // The crane behind the building: its mast rises from behind the top floor, its arm reaches left
  // over the site with a hook line, clear of the moon. Its tip light is a layer.
  box(g, 38, 6, 2, 13, 'o');
  for (let y = 7; y < 19; y += 2) put(g, 39, y, 'g');
  box(g, 22, 6, 28, 1, 'o');
  for (let x = 23; x < 50; x += 3) put(g, x, 7, 'g');
  box(g, 26, 7, 1, 7, 'D');
  box(g, 25, 14, 3, 1, 'X');
  // The timber top floor: posts, two beams, a plank walk.
  const top = 18;
  for (const px of [9, 17, 25, 33, 41]) box(g, px, top, 2, 9, 'h');
  for (const px of [9, 17, 25, 33, 41]) box(g, px + 1, top, 1, 9, 'A');
  box(g, 8, top, 36, 1, 'h');
  box(g, 8, top + 4, 36, 1, 'A');
  box(g, 7, top + 8, 38, 1, 'h');
  // Scaffold poles and cross braces in grey.
  box(g, 7, top - 2, 1, 27, 'X');
  box(g, 44, top - 2, 1, 27, 'X');
  for (let k = 0; k < 6; k++) put(g, 8 + k, top + 1 + k, 'x');
  // The brick ground floor: rows of bricks, staggered, lit on the left.
  const fy = 27;
  for (let y = fy; y < FLOOR_Y; y++) for (let x = 8; x < 45; x++) {
    const row = y - fy;
    const mortar = row % 3 === 2 || (x + (Math.floor(row / 3) % 2) * 3) % 6 === 0;
    put(g, x, y, mortar ? 'a' : x < 10 ? 'h' : 'A');
  }
  // The door, and two windows lit gold from inside.
  box(g, 23, 34, 7, 10, 'a');
  box(g, 24, 35, 5, 9, 'u');
  box(g, 24, 35, 1, 9, 'b');
  put(g, 28, 39, 'G');
  for (const wx of [12, 34]) {
    box(g, wx - 1, 30, 8, 7, 'a');
    box(g, wx, 31, 6, 5, 'y');
    box(g, wx + 3, 31, 1, 5, 'G');
    box(g, wx, 33, 6, 1, 'G');
  }
  // The city flag, teal with a gold band, on a pole by the road.
  box(g, 50, 18, 1, 26, 'x');
  stampRows(g, ['TTTTTt', 'TTTTTt', 'yyyyyG', 'TTTTTt', 'tttttt'], 51, 19);
  // The ground: a kerb of grass, then the road.
  for (let y = 40; y < FLOOR_Y; y++) for (let x = 45; x < W; x++) put(g, x, y, (x * 3 + y * 5) % 11 === 0 ? 'L' : 'V');
  for (let y = 40; y < FLOOR_Y; y++) for (let x = 0; x < 8; x++) put(g, x, y, 'V');
  box(g, 0, FLOOR_Y, W, 1, 'X');
  concrete(g, 0, W - 1, FLOOR_Y + 1, H - 1);
  return spr('if4s-school', rowsOf(g));
})();

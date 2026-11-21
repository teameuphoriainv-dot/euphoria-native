/**
 * The places of BS1's story ("The shop next door"), drawn as shapes in the Business Strategy kit's
 * night colours (scenes/bs-kit.ts): dark stone streets lit gold, the house in orchid and gold, a rival
 * in red. bs1-story.ts composes them into frames and stills.
 *
 *   shopFront   Moon Tees on Elm Street: an orchid and gold awning, the gold crescent sign, Deon at
 *               his counter in the lit shop window. 'plain' (beat 1) has a rail of plain white tees and
 *               a quiet house next door; 'team' has the custom team shirts and a team pennant that the
 *               plan puts there, and the big shop's left end next door (bigShopEnd).
 *   nextDoor    the big new shop next door, taller and brighter: a red sign, a red and white awning,
 *               a long window piled with plain white tees, a glass door. Moon Tees' corner on the left,
 *               a plain tee hanging there ('plain', beat 2) or a team shirt ('team', after the plan).
 *   backRoom    Moon Tees' back room: the planning board on the stone wall (the kit's parchment), a
 *               work table with Deon behind it, a hanging lantern, shelves of folded shirts.
 *   boardClose  the planning board close up, Moon Tees' crescent in the middle, for the five forces.
 *
 * Same rules as the kit and IF4: light from the left (lit left edges and tops, shade right and under),
 * outlines in the deep steps, keys from STORY_PALETTE (the base palette plus IF's wood, skin and wall
 * keys; no BS kit sprite used here carries its own palette, so ifCompose never sees a key twice).
 * Every place is a night scene whose outer five pixels are sky, stone, wood or paving only, because
 * StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * THE STAGE GRID (the lesson data's coordinates; story-motion-pin plays them):
 *   rows 5..16   right of Moon Tees (x 62..74) on the street, open sky in beat 1 and the big shop's
 *                plain upper wall in beat 5, above its awning (row 17); a bare wall left of the board
 *                (x 6..17) in the back room: where pixel Atlas floats.
 *   rows 22..43  people: Sriyan's ink at x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), Sid's ink
 *                at x 59..70. The counter or table top is row 37.
 *   row 44       the curb or floor line every foot stands on.
 *   rows 46..54  the label lane: plain paving or floor.
 * Behind each spot the wall is mid-dark stone from row 22 down, so hair, skin and both hoodies read.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { TEE } from './if4-places';
import { deon } from './cast';

const W = 80;
const H = 60;

/** Where Deon is stamped into the shop and back room (story-motion-pin finds him there on its own). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The counter (shop) and work table (back room) top row: Deon's hands rest on it. */
export const COUNTER_Y = 37;
/** The curb or floor line every foot stands on. */
export const FLOOR_Y = 44;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

/** A night sky: near-black at the very top (inside the feather), the kit's dusk stone colour below. */
function sky(g: Grid, x0: number, x1: number, y1: number): void {
  for (let y = 0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      // A sparse dither row between the two, never a checker band.
      const band = y < 4 ? 'l' : y === 4 && (x * 3 + y) % 4 === 0 ? 'l' : 'k';
      put(g, x, y, band);
    }
  }
}

/**
 * Dressed stone in the kit's night greys: courses three rows tall (a dark mortar line on the third)
 * and joints every `joint` pixels, staggered by half. `lit` marks the top-left pixel of every third
 * block. Sparse on purpose: a frame keeps under 900 rects at rest (story-cards-pin), and a joint or a
 * lit pixel each split a run.
 */
function stone(g: Grid, x0: number, y0: number, w: number, h: number, face = 'D', mortar = 'k', lit = '', joint = 10): void {
  for (let y = y0; y < y0 + h; y++) {
    const course = Math.floor((y - y0) / 3);
    const k = (y - y0) % 3;
    for (let x = x0; x < x0 + w; x++) {
      const u = (x - x0 + (course % 2) * Math.floor(joint / 2)) % joint;
      let c = face;
      if (k === 2 || u === 0) c = mortar;
      else if (lit && k === 0 && u === 1 && (course + Math.floor((x - x0) / joint)) % 3 === 0) c = lit;
      put(g, x, y, c);
    }
  }
}

/**
 * The street: a lit curb, a gutter, then wide flagstones in two courses, the nearer one taller, each
 * stone lit along its top edge. Few joints, so the paving stays a quiet lane for label pills.
 */
function paving(g: Grid, y0: number): void {
  box(g, 0, y0, W, 1, 'X');
  box(g, 0, y0 + 1, W, 1, 'D');
  const courses = [[y0 + 2, 5, 14], [y0 + 7, 7, 18]] as const;
  courses.forEach(([top, tall, wide], i) => {
    for (let y = top; y < Math.min(H, top + tall); y++) {
      for (let x = 0; x < W; x++) {
        const u = (x + i * Math.floor(wide / 2)) % wide;
        put(g, x, y, u === 0 || y === top + tall - 1 ? 'K' : y === top && u < wide - 2 ? 'l' : 'k');
      }
    }
  });
  for (let y = y0 + 14; y < H; y++) box(g, 0, y, W, 1, 'K');
}

/** A small round lantern-lit window: an O frame, gold glass, a cross bar, a lit sill. */
function litWindow(g: Grid, x: number, y: number, w: number, h: number): void {
  box(g, x - 1, y - 1, w + 2, h + 2, 'O');
  box(g, x, y, w, h, 'G');
  box(g, x, y, w - 1, 1, 'y');
  box(g, x, y, 1, h - 1, 'y');
  box(g, x + Math.floor(w / 2), y, 1, h, 'O');
  box(g, x, y + Math.floor(h / 2), w, 1, 'O');
  box(g, x - 1, y + h + 1, w + 2, 1, 'x');
}

/** The Moon Tees sign: a round dark board, a gold crescent lit on its left, a gold rim. */
export const SIGN = ['..OOOOO..', '.OkkkkkO.', 'OkkyykkkO', 'OkyGkkkkO', 'OkyGkkkkO', 'OkkyGkkkO', '.OkkkkkO.', '..OOOOO..'];

/* ── Moon Tees on Elm Street ───────────────────────────────────────────────────────────────────── */

export const SHOP = { x0: 21, x1: 59, top: 6 } as const;
/** The open shop window, where Deon stands at his counter. */
export const OPENING = { x0: 24, x1: 56, top: 22 } as const;
export const SHOP_SIGN = { x: 36, y: 8 } as const;
/** The bulb inside the shop: its glass is a layer (bs1-story.ts). */
export const SHOP_BULB = { x: 40, y: 22 } as const;
/** The wall lantern on the left neighbour's bracket (bsLantern is a layer). */
export const STREET_LANTERN = { x: 15, y: 13 } as const;
export const SMALL_MOON = { x: 4, y: 2 } as const;
/** A team shirt: orchid, a gold crescent on the chest, a gold band at the hem (the house colours). */
export const TEAM_TEE = ['qq.PP.qP', 'qqqqqqqP', '.qqyGqP.', '.qqyqqP.', '.qqqqqP.', '.GGGGGg.', '.EEEEEE.'];
/** A team pennant: a gold-trimmed orchid swallowtail on a short rod. */
const PENNANT = ['GGGGGGg', 'qqPPPPE', 'qPyGPPE', 'qPPPPPE', 'qPPEPPE', 'qPE.EPE', 'qE...EE'];

export type ShopMode = 'plain' | 'team';

/**
 * The big shop's left end, right of Moon Tees once it has opened (every 'team' frame comes after beat 2):
 * the next-door frame's shop seen from Moon Tees' side of the alley. Its paler stone, red and white
 * awning (level with Moon Tees' own) and bright window of plain tees, so the rival never vanishes from
 * the street (check 2026-10-28: the first draft kept beat 1's quiet house here). No sign corner: pixel
 * Atlas floats on this wall in beat 5, clear of the awning below.
 */
function bigShopEnd(g: Grid): void {
  const x0 = 61;
  box(g, 60, 0, 1, FLOOR_Y, 'K');
  box(g, x0, 4, W - x0, 1, 'x');
  box(g, x0, 5, W - x0, 1, 'X');
  stone(g, x0, 6, W - x0, FLOOR_Y - 6, 'X', 'D', 'x');
  box(g, x0, 6, 1, FLOOR_Y - 6, 'x');
  for (let x = x0 + 1; x < W; x++) {
    const stripe = Math.floor((x - x0 - 1) / 3) % 2 === 0;
    put(g, x, 18, stripe ? 'R' : 'w');
    put(g, x, 19, stripe ? 'r' : 'x');
    put(g, x, 20, (x - x0) % 3 === 1 ? 'X' : stripe ? '1' : 'X');
  }
  box(g, x0 + 1, 17, W - x0 - 1, 1, '1');
  box(g, x0 + 1, 21, W - x0 - 1, 1, 'D');
  // The long window, as next door: a dark frame, cool bright light, shelves of folded plain tees.
  box(g, 63, 22, W - 63, 20, 'D');
  box(g, 64, 23, W - 64, 18, 'X');
  box(g, 64, 23, W - 64, 2, 'x');
  for (const sy of [30, 36]) for (let x = 65; x < W - 1; x += 4) stampRows(g, ['wwx', 'xxx', 'wwx', 'xxx', 'wwx'], x, sy - 5);
}

export function shopFront(mode: ShopMode): PixelSprite {
  const g = grid(W, H);
  sky(g, 0, W - 1, 21);
  // The moon over the left roofs (the IF4 driveway's small moon shape), clear of the label rows.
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
  ], SMALL_MOON.x, SMALL_MOON.y);

  // The left neighbour: a low gable under the moon (its slope lit on the left), stone walls, a lit
  // upper window above the left spot's head.
  // A squat chimney on the gable, lit on its left.
  box(g, 14, 10, 3, 4, 'K');
  box(g, 14, 10, 1, 4, 'D');
  box(g, 13, 9, 5, 1, 'D');
  for (let y = 13; y < 18; y++) {
    const half = Math.round((y - 13) * 2.4) + 1;
    for (let x = 10 - half; x <= 10 + half; x++) put(g, x, y, x <= 10 - half + 1 ? 'D' : (x + y) % 5 === 0 ? 'k' : 'K');
  }
  box(g, 0, 18, 21, 1, 'X');
  stone(g, 0, 19, 21, FLOOR_Y - 19, 'D', 'k', '', 9);
  litWindow(g, 5, 20, 6, 2);

  if (mode === 'plain') {
    // Before the big shop opens (beat 1), the right neighbour is a quiet house: a lower roof line so the
    // sky over it stays open for Atlas.
    box(g, 60, 18, 20, 1, 'D');
    box(g, 60, 19, 20, 1, 'K');
    stone(g, 60, 20, 20, FLOOR_Y - 20, 'D', 'k', '', 9);
    // Its dark doorway behind the right spot's legs, and a lit window past it.
    box(g, 66, 32, 8, FLOOR_Y - 32, 'K');
    box(g, 66, 31, 8, 1, 'X');
    litWindow(g, 75, 24, 3, 4);
  } else {
    bigShopEnd(g);
  }

  // Moon Tees: a stone facade with a lit cornice.
  const { x0, x1, top } = SHOP;
  box(g, x0, top, x1 - x0 + 1, 1, 'x');
  box(g, x0, top + 1, x1 - x0 + 1, 1, 'X');
  stone(g, x0, top + 2, x1 - x0 + 1, 15, 'D', 'k', 'X');
  // Pillars, lit on the left.
  box(g, x0, top + 2, 1, FLOOR_Y - top - 2, 'x');
  box(g, x0 + 1, top + 2, 2, FLOOR_Y - top - 2, 'X');
  box(g, x1 - 2, top + 2, 2, FLOOR_Y - top - 2, 'D');
  box(g, x1, top + 2, 1, FLOOR_Y - top - 2, 'k');
  stampRows(g, SIGN, SHOP_SIGN.x, SHOP_SIGN.y);
  // Two little gold sconces either side of the sign.
  for (const sx of [30, 49]) stampRows(g, ['.y.', 'OGO', '.O.'], sx, 11);

  // The awning: orchid and gold stripes, a lit top, a scalloped hem, its shadow under it.
  for (let x = x0 + 1; x < x1; x++) {
    const stripe = Math.floor((x - x0 - 1) / 3) % 2 === 0;
    put(g, x, 17, stripe ? 'q' : 'y');
    put(g, x, 18, stripe ? 'P' : 'G');
    put(g, x, 19, stripe ? 'P' : 'G');
    put(g, x, 20, (x - x0) % 3 === 1 ? '.' : stripe ? 'p' : 'g');
  }
  box(g, x0 + 1, 16, x1 - x0 - 1, 1, 'E');

  // The lit shop inside: a warm back wall, the bulb's pool of light, falling off in dithered rings.
  const { x0: ox0, x1: ox1, top: otop } = OPENING;
  for (let y = otop - 1; y < COUNTER_Y; y++) {
    for (let x = ox0; x <= ox1; x++) {
      const d = Math.hypot((x - SHOP_BULB.x - 1) / 1.5, y - SHOP_BULB.y - 1) + ((x + y) % 2 === 0 ? 0.5 : -0.5);
      put(g, x, y, d < 7 ? 'c' : d < 11 ? 'e' : d < 14 ? 'i' : 'l');
    }
  }
  box(g, ox0, otop - 1, ox1 - ox0 + 1, 1, 'K');
  // The bulb's cord.
  put(g, SHOP_BULB.x + 1, otop - 1, 'D');
  // Left: a shelf of folded shirts. Right: a clothes rail.
  box(g, 25, 27, 8, 1, 'h');
  box(g, 25, 28, 8, 1, 'a');
  box(g, 25, 33, 8, 1, 'h');
  box(g, 25, 34, 8, 1, 'a');
  if (mode === 'plain') {
    stampRows(g, ['wwwx', 'xxxX', 'wwwx'], 26, 24);
    stampRows(g, ['wwx', 'xxX', 'wwx'], 30, 24);
    stampRows(g, ['wwwx', 'xxxX', 'wwwx'], 26, 30);
  } else {
    // The top shelf holds folded team shirts; the lower one is left bare, where a new design is laid out.
    stampRows(g, ['qqqP', 'PPPp', 'GGGg'], 26, 24);
    stampRows(g, ['yGg', 'OOO', 'qqP'], 30, 24);
    stampRows(g, PENNANT, 26, 35 - PENNANT.length - 7);
  }
  // The rail: a lit bar on a dark post.
  box(g, 47, 23, 10, 1, 'x');
  box(g, 55, 23, 1, COUNTER_Y - 23, 'D');
  // One shirt on the rail, on a hanger hook.
  put(g, 51, 24, 'D');
  stampRows(g, mode === 'plain' ? TEE : TEAM_TEE, 48, 25);

  // Deon at his counter.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The counter: a lit wooden top, an orchid cloth front with the gold crescent, a gold hem.
  box(g, ox0, COUNTER_Y, ox1 - ox0 + 1, 1, 'h');
  box(g, ox0, COUNTER_Y + 1, ox1 - ox0 + 1, 1, 'A');
  box(g, ox0 + 1, COUNTER_Y + 2, ox1 - ox0 - 1, FLOOR_Y - COUNTER_Y - 3, 'E');
  box(g, ox0 + 1, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 3, 'p');
  box(g, ox0 + 1, FLOOR_Y - 1, ox1 - ox0 - 1, 1, 'g');
  stampRows(g, ['.yy', 'yG.', '.yG'], 39, COUNTER_Y + 2);

  paving(g, FLOOR_Y);
  return spr(`bs1s-shop-${mode}`, rowsOf(g));
}

/* ── the big new shop next door ────────────────────────────────────────────────────────────────── */

export const BIG = { x0: 19, x1: 76, top: 4 } as const;
/** The big shop's long window and its glass door. */
export const BIG_WINDOW = { x0: 22, x1: 54, top: 22, bottom: 40 } as const;
export const BIG_DOOR = { x0: 59, x1: 70, top: 22 } as const;
/** The red sign's lamp row: a layer of bulbs that chase (bs1-story.ts). */
export const BIG_SIGN = { x0: 26, x1: 69, y: 7 } as const;

/**
 * 'plain' is beat 2 (Moon Tees still sells plain tees, one hangs in its corner); 'team' is every later
 * use (the toggles and a practice scene), where Moon Tees' corner shows a team shirt, because the plan
 * said no more plain tees (check 2026-10-28).
 */
export function nextDoor(mode: ShopMode = 'plain'): PixelSprite {
  const g = grid(W, H);
  sky(g, 0, W - 1, 21);

  // Moon Tees' right end on the left: its cornice, a strip of stone, the awning's last stripes, the lit
  // shop corner and the counter's orchid cloth. Far enough left that nobody stands in front of it.
  box(g, 0, 6, 18, 1, 'x');
  box(g, 0, 7, 18, 1, 'X');
  stone(g, 0, 8, 18, 8, 'D', 'k', 'X');
  box(g, 0, 16, 17, 1, 'E');
  for (let x = 0; x < 17; x++) {
    const stripe = Math.floor(x / 3) % 2 === 0;
    put(g, x, 17, stripe ? 'q' : 'y');
    put(g, x, 18, stripe ? 'P' : 'G');
    put(g, x, 19, stripe ? 'P' : 'G');
    put(g, x, 20, x % 3 === 1 ? '.' : stripe ? 'p' : 'g');
  }
  for (let y = 21; y < COUNTER_Y; y++) for (let x = 0; x < 15; x++) put(g, x, y, (x + y) % 2 === 0 && y < 27 ? 'e' : 'i');
  stampRows(g, mode === 'plain' ? TEE : TEAM_TEE, 5, 24);
  box(g, 0, COUNTER_Y, 15, 1, 'h');
  box(g, 0, COUNTER_Y + 1, 15, 1, 'A');
  box(g, 0, COUNTER_Y + 2, 14, FLOOR_Y - COUNTER_Y - 3, 'E');
  box(g, 0, FLOOR_Y - 1, 14, 1, 'g');
  // Moon Tees' right pillar, then the narrow alley between the two shops.
  box(g, 15, 8, 2, FLOOR_Y - 8, 'D');
  box(g, 17, 8, 1, FLOOR_Y - 8, 'k');
  box(g, 18, 0, 1, FLOOR_Y, 'K');

  // The big shop: taller, paler stone, its own cornice.
  const { x0, x1, top } = BIG;
  box(g, x0, top, x1 - x0 + 1, 1, 'x');
  box(g, x0, top + 1, x1 - x0 + 1, 1, 'X');
  stone(g, x0, top + 2, x1 - x0 + 1, FLOOR_Y - top - 2, 'X', 'D', 'x');
  box(g, x0, top + 2, 1, FLOOR_Y - top - 2, 'x');
  box(g, x1, top + 2, 1, FLOOR_Y - top - 2, 'D');
  // The sign: a long red board, lit on its top and left, a white tee and a gold price tag on it.
  box(g, BIG_SIGN.x0 - 1, 6, BIG_SIGN.x1 - BIG_SIGN.x0 + 3, 9, '1');
  box(g, BIG_SIGN.x0, 7, BIG_SIGN.x1 - BIG_SIGN.x0 + 1, 7, 'r');
  box(g, BIG_SIGN.x0, 7, BIG_SIGN.x1 - BIG_SIGN.x0 + 1, 1, 'R');
  box(g, BIG_SIGN.x0, 7, 1, 7, 'R');
  stampRows(g, ['ww.xx.wx', 'wwwwwwwx', '.wwwwwx.', '.wwwwwx.', '.xxxxxx.'], 34, 8);
  stampRows(g, ['.GGGGG', 'GyGGGg', 'GGGGGg', '.ggggg'], 45, 9);
  stampRows(g, ['ww.xx.wx', 'wwwwwwwx', '.wwwwwx.', '.wwwwwx.', '.xxxxxx.'], 54, 8);
  // The awning: red and white stripes, lit on top, a scalloped hem and its shadow.
  for (let x = x0 + 1; x < x1; x++) {
    const stripe = Math.floor((x - x0 - 1) / 3) % 2 === 0;
    put(g, x, 16, stripe ? 'R' : 'w');
    put(g, x, 17, stripe ? 'r' : 'x');
    put(g, x, 18, stripe ? 'r' : 'x');
    put(g, x, 19, (x - x0) % 3 === 1 ? 'X' : stripe ? '1' : 'X');
  }
  box(g, x0 + 1, 15, x1 - x0 - 1, 1, '1');
  box(g, x0 + 1, 20, x1 - x0 - 1, 1, 'D');

  // The long window: bright, cool light, shelves piled high with folded plain white tees.
  const wnd = BIG_WINDOW;
  box(g, wnd.x0 - 1, wnd.top - 1, wnd.x1 - wnd.x0 + 3, wnd.bottom - wnd.top + 3, 'D');
  // Cool bright light inside, a step under the white tees so the stacks read as things on shelves.
  box(g, wnd.x0, wnd.top, wnd.x1 - wnd.x0 + 1, wnd.bottom - wnd.top + 1, 'X');
  box(g, wnd.x0, wnd.top, wnd.x1 - wnd.x0 + 1, 3, 'x');
  for (const sy of [28, 34, 40]) {
    box(g, wnd.x0, sy, wnd.x1 - wnd.x0 + 1, 1, 'X');
    // Stacks of folded tees on each shelf, every fourth pixel a stack, three folds tall.
    for (let x = wnd.x0 + 1; x < wnd.x1 - 1; x += 4) {
      stampRows(g, ['wwx', 'xxx', 'wwx', 'xxx', 'wwx'], x, sy - 5);
    }
  }
  // A glint line across the glass (light from the left).
  for (let k = 0; k < 5; k++) put(g, wnd.x0 + 2 + k, wnd.top + 6 - k, 'W');
  // The glass door, lit, with a gold handle.
  box(g, BIG_DOOR.x0 - 1, BIG_DOOR.top - 1, BIG_DOOR.x1 - BIG_DOOR.x0 + 3, FLOOR_Y - BIG_DOOR.top + 1, 'D');
  box(g, BIG_DOOR.x0, BIG_DOOR.top, BIG_DOOR.x1 - BIG_DOOR.x0 + 1, FLOOR_Y - BIG_DOOR.top, 'x');
  box(g, BIG_DOOR.x0 + 5, BIG_DOOR.top, 1, FLOOR_Y - BIG_DOOR.top, 'D');
  put(g, BIG_DOOR.x0 + 4, 33, 'G');
  put(g, BIG_DOOR.x0 + 6, 33, 'G');
  // Under the window, a strip of dark wall.
  box(g, wnd.x0 - 1, wnd.bottom + 2, wnd.x1 - wnd.x0 + 3, FLOOR_Y - wnd.bottom - 2, 'D');

  // The house past it on the right, in shade.
  box(g, x1 + 1, 0, W - x1 - 1, FLOOR_Y, 'K');
  paving(g, FLOOR_Y);
  // Bright light from the big window falling on the paving: the near flagstones a step lighter.
  for (let y = FLOOR_Y + 2; y < FLOOR_Y + 6; y++) for (let x = wnd.x0 + (y - FLOOR_Y); x < wnd.x1 - (y - FLOOR_Y); x++) {
    if (g[y]?.[x] === 'k') put(g, x, y, 'D');
  }
  return spr(`bs1s-next-door-${mode}`, rowsOf(g));
}

/* ── the back room ─────────────────────────────────────────────────────────────────────────────── */

/** The planning board on the back wall: a framed cork board above Deon's head. */
export const BOARD = { x0: 24, x1: 55, top: 3, bottom: 20 } as const;
/** Sriyan's sheet of notes pinned on the board's left half (the kit's parchment, small). */
export const NOTES = { x: 28, y: 7 } as const;
/** The back room's lantern hook (bsLantern hangs here as a layer). */
export const ROOM_LANTERN = { x: 63, y: 3 } as const;
export const TABLE = { x0: 21, x1: 59 } as const;

/**
 * A framed cork board: a dark outline, a wooden frame lit on its top and left, warm cork inside with a
 * shadow under the frame's lit edges and a sparse speckle.
 */
function corkBoard(g: Grid, x0: number, x1: number, top: number, bottom: number): void {
  box(g, x0, top, x1 - x0 + 1, bottom - top + 1, 'a');
  box(g, x0 + 1, top + 1, x1 - x0 - 1, bottom - top - 1, 'A');
  box(g, x0 + 1, top + 1, x1 - x0 - 1, 1, 'h');
  box(g, x0 + 1, top + 1, 1, bottom - top - 1, 'h');
  for (let y = top + 2; y <= bottom - 2; y++) {
    for (let x = x0 + 2; x <= x1 - 2; x++) {
      const shade = y === top + 2 || x === x0 + 2;
      put(g, x, y, shade ? 'e' : (x * 7 + y * 13) % 29 === 0 ? 'e' : (x * 5 + y * 11) % 37 === 0 ? 'A' : 'c');
    }
  }
}

/** A sheet of the kit's parchment pinned to the cork: gold paper, shaded right and under, a red pin. */
export function paper(g: Grid, x: number, y: number, w: number, h: number, lines = 0): void {
  box(g, x + 1, y + 1, w, h, 'e');
  box(g, x, y, w, h, 'y');
  box(g, x + w - 1, y, 1, h, 'G');
  box(g, x, y + h - 1, w, 1, 'G');
  for (let k = 0; k < lines; k++) box(g, x + 2, y + 3 + k * 2, w - 4 - (k % 2) * 2, 1, 'g');
  put(g, x + Math.floor(w / 2), y, 'R');
  put(g, x + Math.floor(w / 2), y + 1, 'r');
}

export function backRoom(): PixelSprite {
  const g = grid(W, H);
  // The stone wall, dark, the war room's colours.
  stone(g, 0, 0, W, FLOOR_Y, 'k', 'K', 'D');
  // A beam under the ceiling.
  box(g, 0, 0, W, 2, 'a');
  box(g, 0, 2, W, 1, 'A');
  // The planning board, and Sriyan's notes pinned on its left half.
  corkBoard(g, BOARD.x0, BOARD.x1, BOARD.top, BOARD.bottom);
  paper(g, NOTES.x, NOTES.y, 9, 10, 3);
  // The lantern's cord.
  box(g, ROOM_LANTERN.x + 2, 3, 1, 1, 'D');
  // Lantern light on the stones round it: their faces a step lighter near the flame.
  for (let y = 4; y < 19; y++) for (let x = 57; x < 76; x++) {
    const d = Math.hypot(x - ROOM_LANTERN.x - 2, (y - ROOM_LANTERN.y - 5) * 1.3);
    if (d < 7 && g[y]?.[x] === 'k') put(g, x, y, 'D');
  }
  // Shelves of folded shirts: one on the left under Atlas's spot, one on the right under the lantern.
  box(g, 5, 19, 14, 1, 'h');
  box(g, 5, 20, 14, 1, 'a');
  // Kept to rows 16..18, so pixel Atlas floats clear above them at (7, 4).
  stampRows(g, ['wwwx', 'qqqP', 'PPPp'], 6, 16);
  stampRows(g, ['TTTt', 'tttt', 'wwwx'], 11, 16);
  stampRows(g, ['yGg', 'OOO'], 16, 17);
  box(g, 61, 19, 14, 1, 'h');
  box(g, 61, 20, 14, 1, 'a');
  stampRows(g, ['qqqP', 'PPPp', 'GGGg', 'qqqP'], 62, 15);
  stampRows(g, ['wwwx', 'xxxX', 'wwwx'], 67, 16);
  stampRows(g, ['TTt', 'ttt'], 72, 17);

  // Deon behind the work table.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The work table: a lit top, a dark front with two board seams, legs.
  box(g, TABLE.x0, COUNTER_Y, TABLE.x1 - TABLE.x0 + 1, 1, 'h');
  box(g, TABLE.x0, COUNTER_Y + 1, TABLE.x1 - TABLE.x0 + 1, 1, 'A');
  box(g, TABLE.x0 + 1, COUNTER_Y + 2, TABLE.x1 - TABLE.x0 - 1, 3, 'a');
  for (const sx of [30, 40, 50]) box(g, sx, COUNTER_Y + 2, 1, 3, 'd');
  box(g, TABLE.x0 + 1, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'A');
  box(g, TABLE.x1 - 2, COUNTER_Y + 2, 2, FLOOR_Y - COUNTER_Y - 2, 'a');
  box(g, TABLE.x0 + 2, COUNTER_Y + 5, TABLE.x1 - TABLE.x0 - 4, FLOOR_Y - COUNTER_Y - 5, 'l');

  // The floor: a lit edge, then wide planks.
  box(g, 0, FLOOR_Y, W, 1, 'A');
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const plank = Math.floor((y - FLOOR_Y - 1) / 4);
    for (let x = 0; x < W; x++) {
      const seam = (y - FLOOR_Y - 1) % 4 === 3 || (x + plank * 13) % 29 === 0;
      put(g, x, y, seam ? 'd' : 'e');
    }
  }
  return spr('bs1s-back-room', rowsOf(g));
}

/* ── the planning board, close up ──────────────────────────────────────────────────────────────── */

export const SHEET = { x0: 4, x1: 75, top: 3, bottom: 56 } as const;
/** Moon Tees' crescent in the middle of the sheet, 12x12, top-left. */
export const EMBLEM = { x: 34, y: 23 } as const;

const EMBLEM_ROWS = [
  '...OOOOOO...',
  '..OkkkkkkO..',
  '.OkkkyykkkO.',
  'OkkkyGkkkkkO',
  'OkkyGkkkkkkO',
  'OkkyGkkkkkkO',
  'OkkyGkkkkkkO',
  'OkkyGkkkkkkO',
  'OkkkyGkkkkkO',
  '.OkkkyykkkO.',
  '..OkkkkkkO..',
  '...OOOOOO...',
];

export function boardClose(): PixelSprite {
  const g = grid(W, H);
  stone(g, 0, 0, W, H, 'k', 'K', '', 12);
  corkBoard(g, SHEET.x0, SHEET.x1, SHEET.top, SHEET.bottom);
  // Moon Tees in the middle: its crescent on a pinned sheet.
  paper(g, EMBLEM.x - 2, EMBLEM.y - 3, 16, 17);
  stampRows(g, EMBLEM_ROWS, EMBLEM.x, EMBLEM.y);
  return spr('bs1s-board-close', rowsOf(g));
}

/**
 * The places of IF16's story ("Slow times on Elm Street"), drawn as shapes: Elm Street at night (a
 * bakery, Moon Tees' new shop and a bike shop) in five moods, and the chalkboard on Moon Tees' back wall
 * in four rulings. if16-story.ts composes them with the kit's stage into frames and stills.
 *
 * Same rules as the kit, IF1 and IF4: light from the left (lit left edges and tops, shade right and
 * under), outlines in the deep steps, keys from STORY_PALETTE. Every place is a night scene whose outer
 * five pixels are sky, wall, board frame or paving only, because StoryVignette fades them into the
 * lesson background (STORY_FEATHER_PX).
 *
 * THE STREET'S STAGE GRID (lesson-spec.md section 3.2; story-motion-pin plays the lesson on it):
 *   rows 5..16   x 34..45 is open sky over Moon Tees' low roof, where pixel Atlas floats at (34, 5).
 *                Nothing is drawn there; the far roofs between the tall shops stop either side of it.
 *   rows 11..21  the tall shops' cornices and upper windows; the hiring signs hang in those windows at
 *                (12, 16) and (64, 16), two rows clear of every head.
 *   rows 17..20  Moon Tees' sign board; marquee bulbs down its two pillars below it.
 *   rows 22..43  people: the left spot's ink at x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), the
 *                right spot's ink at x 59..70. The counter top is row 37.
 *   row 44       the curb, the floor line every foot stands on.
 *   rows 46..54  the label lane: plain paving.
 * Behind each spot the shop window's glass starts at row 28 (left) and 26 (right), so the caps and hair
 * of the people standing there sit on brick or blue paint and their faces and hoodies on lit glass.
 *
 * THE MOODS. A slow street is not only dimmer windows: the facades lose the light that spilled on them
 * (brick, paint, awning and trim each step down a ramp), the pools of light on the paving go, and Moon
 * Tees' bulbs burn low. The people and Deon keep their colours, so the cast always reads.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, calendar, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { TEE } from './if4-places';
import { deon, deonWorried } from './if16-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into every street frame (story-motion-pin finds him there on its own). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The counter's top row: Deon's hands rest on it, the unsold shirts and a sold one stand on it. */
export const COUNTER_Y = 37;
/** The curb: the floor line every foot stands on. */
export const FLOOR_Y = 44;
/** The wall calendar on Moon Tees' back wall: the `calendar` actor plays on top of this twin. */
export const CALENDAR_AT = { x: 24, y: 22 } as const;
/** The bakery's chimney stack (its cap is the row above, its steam a layer) and the upper windows' glass. */
export const CHIMNEY = { x: 16, y: 8 } as const;
export const BAKERY_UPPER = { x: 8, y: 15, w: 12, h: 6 } as const;
export const BIKE_UPPER = { x: 62, y: 15, w: 12, h: 6 } as const;
/**
 * Moon Tees' marquee bulbs, one down each pillar (x 23 and x 57) every third row from row 22. They are
 * layers so they can chase and dim; on the pillars they frame the shopfront and stay clear of the
 * gold name above, Deon, the calendar and a hiring sign hung under the board.
 */
export const BULBS = { x0: 23, x1: 57, y: 22, n: 7 } as const;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

type Glow = 'lit' | 'dim' | 'dark';
/** Window glass: a warm room under its lamp, a room with the lights low, an empty dark room. */
function glass(g: Grid, x0: number, y0: number, w: number, h: number, glow: Glow): void {
  box(g, x0, y0, w, h, glow === 'lit' ? 'o' : glow === 'dim' ? 'e' : 'l');
  box(g, x0, y0, w, 1, glow === 'lit' ? 'y' : glow === 'dim' ? 'c' : 'l');
}

/** Curtains tied back at each side of a pane: full at top and bottom, pinched at the tie. */
function curtains(g: Grid, x0: number, x1: number, y0: number, h: number, ink: string, shade: string): void {
  for (let k = 0; k < h; k++) {
    const full = k < 2 || k > h - 3;
    put(g, x0, y0 + k, ink);
    put(g, x1, y0 + k, shade);
    if (full) put(g, x0 + 1, y0 + k, ink);
    if (full) put(g, x1 - 1, y0 + k, shade);
  }
}

/**
 * Night paving: a lit curb, three courses of slabs with dark joints (each course's joints offset from
 * the last), and a trapezoid of warm light thrown onto the slabs in front of each lit window.
 */
function paving(g: Grid, pools: readonly (readonly [number, number])[]): void {
  box(g, 0, FLOOR_Y, W, 1, 'X');
  box(g, 0, FLOOR_Y + 1, W, H - FLOOR_Y - 1, 'k');
  for (const jy of [49, 54]) box(g, 0, jy, W, 1, 'l');
  for (const [y0, y1, off] of [[45, 48, 3], [50, 53, 8], [55, 59, 3]] as const) for (let x = off; x < W; x += 10) box(g, x, y0, 1, y1 - y0 + 1, 'l');
  for (const [x0, x1] of pools) {
    box(g, x0, FLOOR_Y + 1, x1 - x0 + 1, 1, 'e');
    box(g, x0 + 2, FLOOR_Y + 2, x1 - x0 - 3, 1, 'e');
    box(g, x0 + 5, FLOOR_Y + 3, x1 - x0 - 9, 1, 'j');
  }
}

/* ── Elm Street ───────────────────────────────────────────────────────────────────────────────── */

export type StreetMode = 'busy' | 'slow' | 'quiet' | 'back' | 'mixed';
type Shop = 'lit' | 'dim' | 'dark' | 'shut';
const MOODS: Record<StreetMode, { bakery: Shop; moon: Glow; bike: Shop; stack: boolean; tees: number; worried: boolean }> = {
  busy: { bakery: 'lit', moon: 'lit', bike: 'lit', stack: false, tees: 3, worried: false },
  slow: { bakery: 'dim', moon: 'dim', bike: 'dim', stack: true, tees: 3, worried: true },
  quiet: { bakery: 'dark', moon: 'dark', bike: 'shut', stack: true, tees: 3, worried: true },
  back: { bakery: 'lit', moon: 'lit', bike: 'shut', stack: false, tees: 2, worried: false },
  mixed: { bakery: 'lit', moon: 'dim', bike: 'lit', stack: true, tees: 3, worried: true },
};
/** The glow a shop's windows take, from its state. A shut shop's glass is dark behind its boards. */
const glowOf = (s: Shop): Glow => (s === 'shut' ? 'dark' : s);

/** Unsold shirts folded on the counter, 5x6: teal, white and orchid, each lit on its top and left. */
export const UNSOLD = ['mTwTt', 'ttttt', 'wwyxx', 'xxxxD', 'qQwqP', 'PPPPp'];
const TEE_TEAL = TEE.map((r) => r.replace(/w/g, 'T').replace(/x/g, 't'));
const TEE_ORCHID = TEE.map((r) => r.replace(/w/g, 'q').replace(/x/g, 'P'));

/** The bakery's facade, a ramp per mood: brick, mortar, cornice cap, frieze, awning top and underside. */
const BAKERY_INK = {
  lit: { brick: 'c', mortar: 'e', cap: 'h', frieze: 'A', deep: 'a', pink: 'F', cream: 'w', pinkU: 'f', creamU: 'x', curtain: 'F', curtainU: 'f' },
  dim: { brick: 'e', mortar: 'd', cap: 'A', frieze: 'a', deep: 'd', pink: 'f', cream: 'x', pinkU: 'I', creamU: 'X', curtain: 'f', curtainU: 'I' },
  dark: { brick: 'e', mortar: 'd', cap: 'a', frieze: 'a', deep: 'd', pink: 'I', cream: 'X', pinkU: 'I', creamU: 'D', curtain: 'I', curtainU: 'I' },
} as const;

/** Loaves for the bakery's shelves: a round loaf, a scored baguette, a croissant; lit and dim crusts. */
const BREAD = {
  lit: [['.hyh.', 'hhhhA', 'AAAAa'], ['.hyhyh', 'AAAAAa'], ['h.h.h', 'hhhhA', '.AAa.']],
  dim: [['.AhA.', 'AAAAa', 'aaaad'], ['.AhAhA', 'aaaaad'], ['A.A.A', 'AAAAa', '.aad.']],
  dark: [['.iji.', 'iiiil', 'lllll'], ['.ijiji', 'llllll'], ['i.i.i', 'iiiil', '.ill.']],
} as const;

/**
 * The bakery, x 0..22: two storeys of warm brick under a lit cornice, a chimney, an upper window with
 * pink curtains, a pink and cream awning, and a shop window of bread behind whoever stands on the left.
 */
function bakery(g: Grid, s: Shop): void {
  const glow = glowOf(s);
  const k = BAKERY_INK[glow];
  for (let y = 11; y < FLOOR_Y; y++) for (let x = 0; x < 23; x++) {
    const mortar = y % 3 === 2 || (x + (Math.floor(y / 3) % 2) * 3) % 6 === 0;
    put(g, x, y, mortar ? k.mortar : k.brick);
  }
  box(g, 22, 11, 1, FLOOR_Y - 11, k.mortar);
  // The chimney stack: four bricks wide, its left face catching the moon, a cap with a dark mouth.
  box(g, CHIMNEY.x, CHIMNEY.y, 5, 4, k.brick);
  box(g, CHIMNEY.x, CHIMNEY.y + 2, 5, 1, k.mortar);
  box(g, CHIMNEY.x, CHIMNEY.y, 1, 4, k.cap);
  box(g, CHIMNEY.x + 4, CHIMNEY.y, 1, 4, k.mortar);
  box(g, CHIMNEY.x - 1, CHIMNEY.y - 1, 7, 1, k.cap);
  box(g, CHIMNEY.x + 1, CHIMNEY.y - 2, 3, 1, 'd');
  // The cornice: a lit cap, a frieze, a row of dentils.
  box(g, 0, 11, 23, 1, k.cap);
  box(g, 0, 12, 23, 1, k.frieze);
  for (let x = 0; x < 23; x += 2) put(g, x, 13, k.deep);
  // The upper window: a dark frame, glass, a mullion, curtains tied back, a lit sill.
  const u = BAKERY_UPPER;
  box(g, u.x - 1, u.y - 1, u.w + 2, u.h + 2, 'a');
  glass(g, u.x, u.y, u.w, u.h, glow);
  box(g, u.x + 5, u.y, 1, u.h, 'a');
  curtains(g, u.x, u.x + u.w - 1, u.y, u.h, k.curtain, k.curtainU);
  box(g, u.x - 2, u.y + u.h + 1, u.w + 4, 1, k.cap);
  // The awning: pink and cream stripes three pixels wide, its underside in shade, a scalloped hem.
  for (let x = 0; x < 23; x++) {
    const pink = Math.floor(x / 3) % 2 === 0;
    put(g, x, 22, pink ? k.pink : k.cream);
    put(g, x, 23, pink ? k.pinkU : k.creamU);
    if (x % 3 === 1) put(g, x, 24, pink ? k.pinkU : k.creamU);
  }
  // The shop window: a dark frame, glass, two shelves of bread.
  box(g, 1, 27, 21, 14, 'a');
  glass(g, 2, 28, 19, 12, glow);
  const [round, baguette, croissant] = BREAD[glow];
  const shelf = glow === 'lit' ? 'A' : glow === 'dim' ? 'a' : 'i';
  box(g, 2, 34, 19, 1, shelf);
  stampRows(g, baguette, 3, 32);
  stampRows(g, round, 10, 31);
  stampRows(g, croissant, 16, 31);
  box(g, 2, 39, 19, 1, shelf);
  for (const bx of [3, 8, 13]) stampRows(g, round.slice(1), bx, 37);
  // The kick panel under the window, lit along its top.
  box(g, 1, 41, 21, 3, k.frieze);
  box(g, 1, 41, 21, 1, k.cap);
}

/** Moon Tees' name in gold either side of its crescent, 32x3: a tiny "Moon", the crescent, a tiny "Tees". */
const SIGN = [
  'yy.yy............yy.yyy.........',
  'y.y.y.yy.yy.yyy.yG...y..yy.yy..y',
  'G...G.GG.GG.G.G..yG..G..GG.GG.G.',
];

/**
 * Moon Tees, x 23..57: ONE storey, so the sky above it stays open for Atlas. A sign board with its
 * gold name, marquee bulbs down both pillars (layers), the open shopfront: board back wall in a warm
 * light, the calendar, a rail of shirts, Deon behind his counter.
 */
function moonTees(g: Grid, glow: Glow, tees: number, stack: boolean, worried: boolean): void {
  // The open sky over the low roof (the stage's far hill painted out), and far roofs either side of
  // Atlas's patch (x 34..45), darker than the sky.
  box(g, 23, 11, 35, 6, 'k');
  stampRows(g, ['....ll....', '...llll..l', '..llllllll', 'llllllllll'], 23, 13);
  stampRows(g, ['.......l..', 'l....llll.', 'lll.llllll', 'llllllllll'], 48, 13);
  // The sign board: a lit cap, a dark board edged in the deep neutral, the name in gold.
  box(g, 23, 17, 35, 1, 'X');
  box(g, 23, 18, 35, 3, 'k');
  box(g, 23, 18, 1, 3, 'D');
  box(g, 57, 18, 1, 3, 'D');
  // The name burns as bright as the shop: full gold when it is busy, lower when it is slow.
  const gild = glow === 'lit' ? { y: 'y', G: 'G' } : glow === 'dim' ? { y: 'G', G: 'g' } : { y: 'g', G: 'O' };
  stampRows(g, SIGN.map((r) => r.replace(/[yG]/g, (c) => gild[c as 'y' | 'G'])), 25, 18);
  // The shopfront: board back wall (a seam every fourth row, staggered joints), lit by the bulbs.
  for (let y = 21; y < FLOOR_Y; y++) box(g, 24, y, 33, 1, (y - 21) % 4 === 3 || glow === 'dark' ? 'l' : 'i');
  if (glow !== 'dark') {
    const [hot, warm] = glow === 'lit' ? ['c', 'e'] : ['j', 'j'];
    for (let y = 22; y < 33; y++) for (let x = 24; x < 57; x++) {
      const d = Math.hypot((x - 40) / 2.3, y - 21);
      if (d < 4.6 || (d < 5.4 && (x + y) % 2 === 0)) put(g, x, y, hot);
      else if (d < 8.5) put(g, x, y, warm);
    }
  }
  // The shadow under the sign board, then the pillars: the left one lit, the right one in shade.
  box(g, 24, 21, 33, 1, 'l');
  box(g, 23, 21, 1, FLOOR_Y - 21, 'h');
  box(g, 57, 21, 1, FLOOR_Y - 21, 'a');
  stampRows(g, calendar.rows, CALENDAR_AT.x, CALENDAR_AT.y);
  // The clothes rail on the back wall, its brackets, the shirts (Deon stands in front of them).
  box(g, 45, 27, 12, 1, 'X');
  put(g, 45, 26, 'D');
  put(g, 56, 26, 'D');
  const hanging = [TEE, TEE_TEAL, TEE_ORCHID].slice(3 - tees);
  hanging.forEach((t, i) => stampRows(g, t, 49 - (hanging.length - 1 - i) * 2, 28));
  stampRows(g, (worried ? deonWorried : deon).rows, DEON_AT.x, DEON_AT.y);
  if (stack) stampRows(g, UNSOLD, 27, 31);
  // The counter: a lit top, a wooden front with a dark banner carrying the crescent.
  box(g, 26, COUNTER_Y, 29, 1, 'h');
  box(g, 26, COUNTER_Y + 1, 29, 1, 'A');
  box(g, 27, COUNTER_Y + 2, 27, FLOOR_Y - COUNTER_Y - 2, 'a');
  box(g, 27, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'A');
  box(g, 33, COUNTER_Y + 2, 14, FLOOR_Y - COUNTER_Y - 2, 'k');
  box(g, 33, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'D');
  stampRows(g, ['.yy', 'yG.', '.yG'], 39, COUNTER_Y + 3);
}

/** The bike shop's facade, a ramp per mood: board base and its lit edge, cornice, trim, sign. */
const BIKE_INK = {
  lit: { paint: 'u', edge: 'b', cap: 'B', band: 'b', trim: 'x', sill: 'w', icon: 'x', curtain: 'B', curtainU: 'b' },
  dim: { paint: 'u', edge: 'l', cap: 'b', band: 'u', trim: 'X', sill: 'x', icon: 'X', curtain: 'b', curtainU: 'u' },
  dark: { paint: 'u', edge: 'l', cap: 'u', band: 'u', trim: 'D', sill: 'X', icon: 'D', curtain: 'u', curtainU: 'u' },
} as const;

/** A bicycle side on, 11x6: seat, bars, a frame and two wheels. */
const BIKE_ICON = ['..xx....x..', '...x...xx..', '..xxxxxx...', '.xx.xxx.xx.', 'x..xx..x..x', '.xx.....xx.'];

/**
 * The bike shop, x 58..79: two storeys of blue clapboard, a bicycle sign on its roof, an upper window,
 * a big window with a bike in it. Shut, both windows are boarded with planks.
 */
function bikeShop(g: Grid, s: Shop): void {
  const glow = glowOf(s);
  const k = BIKE_INK[glow];
  // The rooftop sign: a board lit on its top and left, the bicycle in white.
  box(g, 62, 3, 13, 8, k.band);
  box(g, 62, 3, 13, 1, k.cap);
  box(g, 62, 3, 1, 8, k.cap);
  box(g, 74, 4, 1, 7, 'u');
  stampRows(g, BIKE_ICON.map((r) => r.replace(/x/g, k.icon)), 63, 4);
  // Clapboard: each board lit along its top edge, the corner lit on the left.
  for (let y = 11; y < FLOOR_Y; y++) box(g, 58, y, 22, 1, y % 3 === 0 ? k.edge : k.paint);
  box(g, 58, 11, 1, FLOOR_Y - 11, k.cap);
  // The cornice: a lit cap, a band, dentils.
  box(g, 58, 11, 22, 1, k.cap);
  box(g, 58, 12, 22, 1, k.band);
  for (let x = 59; x < W; x += 2) put(g, x, 13, 'u');
  // The upper window: trim, glass, a mullion, curtains, a sill.
  const u = BIKE_UPPER;
  box(g, u.x - 1, u.y - 1, u.w + 2, u.h + 2, k.trim);
  glass(g, u.x, u.y, u.w, u.h, glow);
  box(g, u.x + 6, u.y, 1, u.h, k.trim);
  if (s !== 'shut') curtains(g, u.x, u.x + u.w - 1, u.y, u.h, k.curtain, k.curtainU);
  box(g, u.x - 2, u.y + u.h + 1, u.w + 4, 1, k.sill);
  if (s === 'shut') {
    // Two planks crossed over the glass, each lit on its upper edge.
    for (let i = 0; i < u.w; i++) {
      const y1 = u.y + Math.floor((i * (u.h - 1)) / (u.w - 1));
      const y2 = u.y + u.h - 1 - Math.floor((i * (u.h - 1)) / (u.w - 1));
      put(g, u.x + i, Math.min(y1 + 1, u.y + u.h - 1), 'a');
      put(g, u.x + i, Math.max(y2 - 1, u.y), 'a');
      put(g, u.x + i, y1, 'A');
      put(g, u.x + i, y2, 'A');
    }
  }
  // The lintel over the shop window: a band lit along its top.
  box(g, 59, 23, 21, 1, k.cap);
  box(g, 59, 24, 21, 1, 'u');
  // The shop window: trim, glass, a bike inside; shuttered with three planks when the shop is shut.
  box(g, 59, 25, 21, 16, k.trim);
  glass(g, 60, 26, 20, 14, glow);
  if (s !== 'shut') {
    const ink = glow === 'lit' ? 'D' : 'a';
    stampRows(g, [
      '.........kk..',
      '..kk......k..',
      '...k....kkkk.',
      '.DDDkkkkk.DDD',
      'D..Dk...kD..D',
      'D.D.D..kD.D.D',
      'D..D.....D..D',
      '.DDD......DDD',
    ].map((r) => r.replace(/[Dk]/g, ink)), 63, 31);
  } else {
    for (const py of [27, 31, 35]) {
      box(g, 59, py, 21, 3, 'A');
      box(g, 59, py, 21, 1, 'h');
      box(g, 59, py + 2, 21, 1, 'a');
      put(g, 61, py + 1, 'D');
      put(g, 76, py + 1, 'D');
    }
  }
  box(g, 59, 41, 21, 3, k.paint);
  box(g, 59, 41, 21, 1, k.edge);
}

/** One Elm Street front in a mood: the three shops, Deon, and the paving. The sky is the stage's. */
export function streetFront(mode: StreetMode): PixelSprite {
  const m = MOODS[mode];
  const g = grid(W, H);
  bakery(g, m.bakery);
  moonTees(g, m.moon, m.tees, m.stack, m.worried);
  bikeShop(g, m.bike);
  const pools: [number, number][] = [];
  if (m.bakery === 'lit') pools.push([1, 21]);
  if (m.moon === 'lit') pools.push([26, 54]);
  if (m.bike === 'lit') pools.push([59, 79]);
  paving(g, pools);
  return spr(`if16s-street-${mode}`, rowsOf(g));
}

/* ── the chalkboard on Moon Tees' back wall ───────────────────────────────────────────────────── */

/**
 * The close-up board: a dark wood frame whose outer edge lies in the feather, a slate of the kit's
 * darkest night green with old chalk smudged into it, and a chalk tray along the bottom holding a stick
 * of chalk and a felt eraser. The tray is the board's tell, so it sits above the bottom feather.
 */
export const SLATE = { x0: 3, y0: 3, x1: 76, y1: 51 } as const;
export type BoardKind = 'timeline' | 'bars' | 'two' | 'plain';
export function boardBase(kind: BoardKind): PixelSprite {
  const g = grid(W, H);
  const { x0, y0, x1, y1 } = SLATE;
  box(g, 0, 0, W, H, 'l');
  box(g, x0 - 2, y0 - 2, x1 - x0 + 5, y1 - y0 + 5, 'a');
  box(g, x0 - 2, y0 - 2, x1 - x0 + 5, 1, 'A');
  box(g, x0 - 2, y0 - 2, 1, y1 - y0 + 5, 'A');
  box(g, x0, y0, x1 - x0 + 1, y1 - y0 + 1, 'v');
  // Old chalk, rubbed out: a few soft smears in the slate's mid green, never in a line.
  for (const [sx, sy, sw] of [[9, 8, 3], [24, 12, 2], [57, 7, 3], [69, 22, 2], [18, 27, 3], [62, 37, 3], [29, 46, 2], [50, 49, 3], [8, 40, 2], [46, 24, 2]] as const) box(g, sx, sy, sw, 1, 'V');
  // The tray: a lit lip, its shelf, a stick of chalk and a felt eraser resting on it.
  box(g, x0 - 2, y1 + 1, x1 - x0 + 5, 1, 'h');
  box(g, x0 - 2, y1 + 2, x1 - x0 + 5, 1, 'A');
  box(g, x0 - 2, y1 + 3, x1 - x0 + 5, 1, 'a');
  stampRows(g, ['wwwwx'], 60, y1);
  stampRows(g, ['hhhhhA', 'XXXXXD'], 12, y1 - 1);
  if (kind === 'timeline') {
    // A chalk time line, rough where the chalk skipped, with a tick at December 2007, June 2009 and
    // February 2020 (the dates are in the captions; no digits on the board).
    for (let x = 6; x <= 74; x++) put(g, x, 33, x % 11 === 3 ? 'X' : 'x');
    for (const tx of [6, 14, 73]) box(g, tx, 32, 1, 3, 'w');
  }
  if (kind === 'bars') for (let x = 8; x <= 71; x++) put(g, x, 46, x % 11 === 3 ? 'X' : 'x');
  if (kind === 'two') for (let y = 18; y <= 51; y++) if (y % 3 !== 2) put(g, 39, y, 'x');
  return spr(`if16s-board-${kind}`, rowsOf(g));
}

/* ── chalk drawing, for the stills ────────────────────────────────────────────────────────────── */

/** A chalk polyline on a clear canvas: `w` with the odd skipped pixel in `x`, as chalk drags. */
export function chalkLine(id: string, pts: readonly (readonly [number, number])[], skip = true): PixelSprite {
  const g = grid(W, H);
  let n = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [[ax, ay], [bx, by]] = [pts[i], pts[i + 1]];
    const steps = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
    for (let k = 0; k <= steps; k++) {
      put(g, Math.round(ax + ((bx - ax) * k) / steps), Math.round(ay + ((by - ay) * k) / steps), skip && n % 9 === 4 ? 'x' : 'w');
      n += 1;
    }
  }
  return spr(id, rowsOf(g));
}

/**
 * The places of IF22's story, drawn as shapes: a night skatepark with the Glow Boards stall and its
 * loud three-board poster, and a street of two small shops for screen 12's question. if22-story.ts
 * composes them with the kit's stage into frames and stills; IF4's garage and bench are reused as they
 * are (if4-story.ts).
 *
 * Same rules as the kit, IF1 and IF4: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE. Every place is a night scene whose outer five pixels are sky, ramp or ground only,
 * because StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * THE STAGE GRID (IF4's, lesson-spec.md section 3.2):
 *   rows 5..21   the sky band: the poster's three boards (the slogan labels light them on screen 8),
 *                pixel Atlas at (63, 5). Kept plain at x 62..74, rows 5..13, where Atlas floats.
 *   rows 22..43  people: Sriyan's ink at x 9..21, the seller at SELLER_AT, Sid's ink at x 59..71.
 *   row 44       the floor line every foot stands on.
 *   rows 46..54  the floor band: floor label pills and the three red flags, plain concrete only.
 * Backdrops behind the friends are dark and cool (ramps in the deepest step), so dark hair, grey and
 * dark trousers and the teal and orchid hoodies all read in front of them.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { seller } from './if22-props';

const W = 80;
const H = 60;

/** Where the seller is stamped into the skatepark frame (story-motion-pin's FIGURES entry for if22). */
export const SELLER_AT = { x: 33, y: 22 } as const;
/** The counter's top row: the seller's hands rest just above it, the sheet and the loans stand on it. */
export const COUNTER_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;

/* ── the poster: three slogan boards ──────────────────────────────────────────────────────────────── */

/**
 * The three boards, in scene pixels, each under the slogan label screen 8 lights on it: the top board
 * under "Everyone's in!" at (20, 5), the left under "No risk!" at (6, 14), the right under "Buy now!"
 * at (47, 14). The right board stops at x 63 so pixel Atlas at (63, 5) keeps a pixel of air.
 */
export const BOARDS = {
  top: { x: 19, y: 5, w: 33, h: 8 },
  left: { x: 5, y: 14, w: 20, h: 8 },
  right: { x: 46, y: 14, w: 18, h: 8 },
} as const;
type Board = (typeof BOARDS)[keyof typeof BOARDS];

/** The kiosk: posts at x 23..24 and 56..57, an awning over them, the counter in front. */
export const KIOSK = { x0: 23, x1: 57, awning: 17 } as const;
/** The lantern hung under the awning, inside the stall's left corner. */
export const STALL_LAMP = { x: 26, y: 22 } as const;
/** The board on show on the stall's right wall, standing on end: its box's top-left corner. */
export const DISPLAY = { x: 49, y: 23 } as const;
/**
 * The board on show, 6x12, underside out: a pink deck rounded at nose and tail, lit down its left
 * edge, with the Glow Boards wheel mark in white; a grey truck across it near each end, a wheel at each
 * truck's tip (dark here, lit by the frame's wheel lights layer: DECK_WHEELS).
 */
const DECK = [
  '..FF..',
  '.FFFf.',
  'DXXXXD',
  '.FFfI.',
  '.FwfI.',
  '.wFwI.',
  '.FwfI.',
  '.FFfI.',
  '.FFfI.',
  'DXXXXD',
  '.FffI.',
  '..fI..',
];
/** Where the four wheels are, relative to DISPLAY, for the lights layer. */
export const DECK_WHEELS = { rows: [2, 9], cols: [0, 5] } as const;
/** The small crescent moon, lit on its left: the light every figure here is lit from. */
export const MOON = { x: 8, y: 6 } as const;

/**
 * Lettering nobody can read, "greeked" as a sign looks from across the park: a headline of chunky
 * word blocks two pixels tall (lit on top), a line of small print under it, and a big exclamation mark
 * at the end. The labels carry the words; the art only has to look loud.
 */
const HEADLINE = { top: [5, 3, 6, 4, 5], side: [4, 3, 4] } as const;

/**
 * One board: a solid deep amber frame, a dark face, a greeked shout ending in "!". The frame is drawn
 * plain on purpose: its bulbs are the chasing layers (boardBulbs), so under Reduce Motion it still
 * reads as a ring of lit bulbs, and the base pays four rects for the frame instead of one per bulb.
 */
function drawBoard(g: Grid, b: Board, words: readonly number[]): void {
  box(g, b.x, b.y, b.w, b.h, 'O');
  box(g, b.x + 1, b.y + 1, b.w - 2, b.h - 2, 'K');
  // The shadow the board throws on whatever is behind its lower edge.
  box(g, b.x + 1, b.y + b.h, b.w - 1, 1, 'l');
  // The headline, then the small print, then the "!" (a bar, a gap, a dot).
  const text = words.reduce((n, w) => n + w + 1, 0) - 1;
  const x0 = b.x + Math.floor((b.w - 2 - text - 3) / 2) + 1;
  let x = x0;
  for (const w of words) {
    box(g, x, b.y + 2, w, 1, 'W');
    box(g, x, b.y + 3, w, 1, 'x');
    x += w + 1;
  }
  for (let k = x0; k < x0 + text - 2; k += 1) if ((k - x0) % 4 !== 3) put(g, k, b.y + 5, 'X');
  const bang = x0 + text + 2;
  box(g, bang, b.y + 1, 1, 2, 'W');
  put(g, bang, b.y + 3, 'x');
  put(g, bang, b.y + 5, 'W');
}

/* ── the park ─────────────────────────────────────────────────────────────────────────────────────── */

/**
 * A quarter pipe seen from the side, dark against the field: its deck at `top`, curving down to the
 * floor line. `dir` 1 rises to the left (the stage's left ramp), -1 rises to the right.
 */
function quarterPipe(g: Grid, xFoot: number, xLip: number, top: number, dir: 1 | -1): void {
  const span = Math.abs(xFoot - xLip);
  const surface = (x: number): number => {
    const t = Math.abs(xFoot - x) / span;
    return Math.round(FLOOR_Y - 1 - (FLOOR_Y - 1 - top) * t * t);
  };
  const xs: number[] = [];
  for (let x = Math.min(xFoot, xLip) - (dir === 1 ? 6 : 0); x <= Math.max(xFoot, xLip) + (dir === -1 ? 6 : 0); x++) xs.push(x);
  for (const x of xs) {
    const beyond = dir === 1 ? x <= xLip : x >= xLip;
    const s = beyond ? top : surface(x);
    for (let y = s; y < FLOOR_Y; y++) {
      // Transition lines follow the curve two and five pixels in, the side panel's plywood seams.
      const depth = y - s;
      put(g, x, y, depth === 0 ? (beyond ? 'X' : 'D') : (depth === 3 || depth === 7) && !beyond ? 'k' : 'l');
    }
  }
  // The coping: a grey pipe along the lip, lit on its top.
  for (let k = 0; k < 3; k++) put(g, xLip + dir * -k, top - 1, 'x');
  put(g, xLip, top, 'X');
}

/**
 * Night concrete: the lit floor line, then plain k, so the floor band (rows 46..54) stays quiet under
 * the label pills and the red flags. A few short scuffs give it grain; the slab joints only start in the
 * bottom feather. Each mark is a run, never a scatter of single specks, which cost a rect apiece (the
 * first draft's specks and dotted joints spent 278 rects on the ground alone).
 */
const SCUFFS: readonly (readonly [number, number, number, string])[] = [
  [7, 46, 3, 'l'], [24, 48, 2, 'D'], [61, 47, 4, 'l'], [70, 50, 2, 'D'], [14, 52, 4, 'l'], [44, 53, 3, 'D'],
  [52, 51, 2, 'l'],
];
function concrete(g: Grid, y0: number): void {
  box(g, 0, y0, W, H - y0, 'k');
  box(g, 0, FLOOR_Y, W, 1, 'D');
  // The counter and the friends cast a soft shadow on the row under the floor line.
  box(g, 0, FLOOR_Y + 1, W, 1, 'l');
  for (const [x, y, w, c] of SCUFFS) box(g, x, y, w, 1, c);
  // The slab joints, in the bottom feather only.
  box(g, 0, 57, W, 1, 'l');
  for (const x of [11, 33, 56, 72]) box(g, x, 58, 1, 2, 'l');
}

/**
 * The skatepark over the kit's stage (whose sky, hills and field show round it): two dark quarter pipes
 * behind where the friends stand, the Glow Boards stall in the middle with the seller stamped in behind
 * its counter, and the poster's three boards above. The lantern's glass, the bulbs, the board's wheel
 * lights and the stars are layers (if22-story.ts).
 */
export const skatepark: PixelSprite = (() => {
  const g = grid(W, H);
  // The kit stage's big moon painted out (the left board hangs where it was), a small crescent instead.
  box(g, 4, 2, 16, 16, 'k');
  stampRows(g, ['..ww', '.wQ.', 'wQ..', 'wQ..', '.wQ.', '..ww'], MOON.x, MOON.y);
  // The ramps: a tall one rising to the left behind Sriyan, a lower one rising to the right behind Sid.
  quarterPipe(g, 21, 5, 28, 1);
  quarterPipe(g, 58, 73, 31, -1);
  concrete(g, FLOOR_Y);

  // The stall's back wall: dark boards, warmed by the lantern in the left corner (rings of its light).
  const { x0, x1, awning } = KIOSK;
  for (let y = awning + 4; y < COUNTER_Y; y++) for (let x = x0 + 2; x < x1 - 1; x++) {
    const d = Math.hypot((x - (STALL_LAMP.x + 2)) / 1.4, y - (STALL_LAMP.y + 4)) + ((x + y) % 2 === 0 ? 0.5 : -0.5);
    put(g, x, y, d < 5 ? 'c' : d < 8 ? 'e' : (x - x0) % 6 === 1 ? 'l' : 'i');
  }
  // A light-up board on show, standing on end against the right wall with its underside out, as a skate
  // shop hangs one: a long deck rounded at both ends, two trucks across it, a wheel at each truck's tip.
  // Upright and long it reads as a board, never as a face (two wheel pairs side by side under a deck,
  // the first draft, did). Two pegs hold it to the wall.
  stampRows(g, DECK, DISPLAY.x, DISPLAY.y);
  put(g, DISPLAY.x + 2, DISPLAY.y + 12, 'X');
  put(g, DISPLAY.x + 3, DISPLAY.y + 12, 'D');
  // The seller behind the counter.
  stampRows(g, seller.rows, SELLER_AT.x, SELLER_AT.y);
  // The posts, lit on the left, from the awning down to the counter.
  for (const px of [x0, x1 - 1]) {
    box(g, px, awning, 1, COUNTER_Y - awning, 'h');
    box(g, px + 1, awning, 1, COUNTER_Y - awning, 'A');
  }
  // The awning: Glow Boards blue in four-pixel stripes, a deep edge on top, a scalloped hem.
  const stripe = (x: number) => (Math.floor((x - x0) / 4) % 2 === 0 ? 'B' : 'b');
  box(g, x0 - 1, awning, x1 - x0 + 2, 1, 'u');
  for (let y = awning + 1; y < awning + 4; y++) for (let x = x0 - 1; x <= x1; x++) put(g, x, y, y === awning + 3 ? 'u' : stripe(x));
  for (let x = x0 - 1; x <= x1; x++) if ((x - x0) % 4 === 1 || (x - x0) % 4 === 2) put(g, x, awning + 4, stripe(x));
  // The counter: an overhanging top lit along its lip, a deep blue front panel with the board logo.
  box(g, x0 - 1, COUNTER_Y, x1 - x0 + 2, 1, 'h');
  box(g, x0 - 1, COUNTER_Y + 1, x1 - x0 + 2, 1, 'A');
  box(g, x0, COUNTER_Y + 2, x1 - x0, FLOOR_Y - COUNTER_Y - 2, 'u');
  box(g, x0, COUNTER_Y + 2, 1, FLOOR_Y - COUNTER_Y - 2, 'b');
  box(g, x0, FLOOR_Y - 1, x1 - x0, 1, 'l');
  stampRows(g, ['B.........b', '.BBBBBBBbb.', '..D.....D..'], 35, COUNTER_Y + 2);

  // The poster: the top board stands on two legs on the awning, the side boards hang from the posts.
  for (const lx of [28, 42]) box(g, lx, BOARDS.top.y + BOARDS.top.h, 1, awning - BOARDS.top.y - BOARDS.top.h, 'X');
  // A thin dark bar ties the three boards into one poster: the top board sits on it, the side boards
  // hang from it on two short hangers each.
  box(g, BOARDS.left.x + 1, BOARDS.top.y + BOARDS.top.h, BOARDS.right.x + BOARDS.right.w - BOARDS.left.x - 2, 1, 'D');
  drawBoard(g, BOARDS.top, HEADLINE.top);
  drawBoard(g, BOARDS.left, HEADLINE.side);
  drawBoard(g, BOARDS.right, HEADLINE.side);
  return spr('if22s-skatepark', rowsOf(g));
})();

/** A board's frame pixels, walking clockwise from its top-left corner. */
function ring(b: Board): [number, number][] {
  const out: [number, number][] = [];
  for (let x = 0; x < b.w; x++) out.push([x, 0]);
  for (let y = 1; y < b.h; y++) out.push([b.w - 1, y]);
  for (let x = b.w - 2; x >= 0; x--) out.push([x, b.h - 1]);
  for (let y = b.h - 2; y > 0; y--) out.push([0, y]);
  return out;
}

/**
 * The chasing light on one board: the frame's bulbs (every other frame pixel) taken one in three, from
 * `phase`. Three phases twinkling out of step run the light round the frame; at rest (Reduce Motion)
 * all three show, and the frame reads as a ring of lit bulbs with dark gaps, never a solid line.
 */
export function boardBulbs(id: string, b: Board, phase: number): PixelSprite {
  const g = grid(b.w, b.h);
  ring(b).forEach(([x, y], i) => { if (i % 2 === 0 && (i / 2 + phase) % 3 === 0) put(g, x, y, '5'); });
  return spr(id, rowsOf(g));
}

/* ── the street of two shops (screen 12's question scene) ─────────────────────────────────────────── */

/**
 * Shop A, the bakery, and Shop B, the bike shop: the same size, the same lit windows, equally kept.
 * Each door is at its shop's left end and each window's panel under the name pill ("Shop A" at
 * (12, 37), "Shop B" at (52, 37), 3x boxes x 12..34.3 and 52..74, rows 37..45.7), so the pills
 * cover a plain panel and never a door.
 */
export const SHOPS = { a: { x: 5, w: 33 }, b: { x: 43, w: 33 } } as const;
export const SHOP_TOP = 12;
/** The lamp between the shops, its glass at (STREET_LAMP.x + 1, STREET_LAMP.y + 3). */
export const STREET_LAMP = { x: 38, y: 18 } as const;
/** Each shop's lit window, for the flicker layers. */
export const WINDOWS = { a: { x: 13, y: 26, w: 23, h: 9 }, b: { x: 52, y: 26, w: 22, h: 9 } } as const;

export const street: PixelSprite = (() => {
  const g = grid(W, H);
  const shop = (x0: number, w: number, wall: (x: number, y: number) => string, stripeA: string, stripeB: string, sign: readonly string[], win: { x: number; y: number; w: number; h: number }) => {
    // The wall from the parapet to the pavement, a lit cap along the top, the left corner lit.
    for (let y = SHOP_TOP; y < FLOOR_Y + 1; y++) for (let x = x0; x < x0 + w; x++) put(g, x, y, wall(x, y));
    box(g, x0 - 1, SHOP_TOP, w + 2, 1, 'x');
    box(g, x0 - 1, SHOP_TOP + 1, w + 2, 1, 'X');
    box(g, x0, SHOP_TOP + 2, 1, FLOOR_Y - SHOP_TOP - 1, 'h');
    // The sign board over the awning: dark wood, the shop's picture in the middle.
    const sx = x0 + Math.floor((w - 14) / 2);
    box(g, sx, SHOP_TOP + 2, 14, 5, 'a');
    box(g, sx, SHOP_TOP + 2, 14, 1, 'A');
    stampRows(g, sign, sx + Math.floor((14 - sign[0].length) / 2), SHOP_TOP + 3);
    // The awning: two-colour stripes, three pixels each, a deep edge on top, a scalloped hem.
    const ay = SHOP_TOP + 8;
    const st = (x: number) => (Math.floor((x - x0) / 3) % 2 === 0 ? stripeA : stripeB);
    box(g, x0 - 1, ay, w + 2, 1, 'D');
    for (let y = ay + 1; y < ay + 4; y++) for (let x = x0 - 1; x <= x0 + w; x++) put(g, x, y, st(x));
    for (let x = x0 - 1; x <= x0 + w; x++) if ((x - x0) % 3 === 1) put(g, x, ay + 4, st(x));
    // The door, at the shop's left end, clear of the name pill: a frame, a panel lit on its left, a
    // small lit pane, a gold knob.
    const dx = x0 + 1;
    box(g, dx, 26, 6, FLOOR_Y - 26, 'a');
    box(g, dx + 1, 27, 4, FLOOR_Y - 27, 'A');
    box(g, dx + 1, 27, 1, FLOOR_Y - 27, 'h');
    box(g, dx + 2, 29, 2, 4, 'y');
    put(g, dx + 4, 36, 'G');
    // The window: a dark frame round warm glass, a shelf; the goods are stamped by the caller.
    box(g, win.x - 1, win.y - 1, win.w + 2, win.h + 2, 'a');
    box(g, win.x, win.y, win.w, win.h, 'y');
    box(g, win.x, win.y + win.h - 2, win.w, 1, 'G');
    box(g, win.x - 2, win.y + win.h + 1, win.w + 4, 1, 'h');
    // Under the window a plain panel (the name pill sits here), lit on its top edge.
    box(g, win.x - 1, win.y + win.h + 2, win.w + 2, FLOOR_Y - win.y - win.h - 2, 'a');
    box(g, win.x - 1, win.y + win.h + 2, win.w + 2, 1, 'A');
  };
  // The sky band is the kit's stage; the street starts with the far rooftops, dark against it.
  for (let x = 0; x < W; x++) for (let y = SHOP_TOP + 4 - ((x * 5) % 7 < 3 ? 2 : 0); y < FLOOR_Y; y++) put(g, x, y, 'l');
  // Shop A, the bakery: warm brick, pink and cream stripes, a loaf on its sign.
  const brick = (x: number, y: number) => {
    const row = y - SHOP_TOP;
    const mortar = row % 3 === 2 || (x + (Math.floor(row / 3) % 2) * 3) % 6 === 0;
    return mortar ? 'a' : 'A';
  };
  shop(SHOPS.a.x, SHOPS.a.w, brick, 'F', 'w', ['..hhhh..', '.hoooohA', 'hooooooA', '.AAAAAA.'], WINDOWS.a);
  // The bakery's shelf: a round loaf scored across its top, a layer cake on a stand in the middle (the
  // one thing that says "bakery" at a glance), and a long loaf; each sits on the shelf, lit from the left.
  for (const [lx, rows] of [
    [14, ['.hoh.', 'hohoA', 'hhhAa']],
    [21, ['..ww...', '.wwwwx.', 'FwFwFwf', 'FFFFFFf', 'hhhhhhA', 'FFFFFff', '..aAa..']],
    [29, ['.hohoh.', 'hhhhhAa']],
  ] as const) {
    stampRows(g, rows, lx, WINDOWS.a.y + WINDOWS.a.h - 2 - rows.length);
  }
  // Shop B, the bike shop: grey siding, blue and cream stripes, a wheel on its sign.
  const siding = (x: number, y: number) => ((y - SHOP_TOP) % 3 === 0 ? 'X' : x % 9 === 0 ? 'X' : 'D');
  shop(SHOPS.b.x, SHOPS.b.w, siding, 'B', 'w', ['..DDD..', '.D.D.D.', 'DDDDDDD', '.D.D.D.', '..DDD..'], WINDOWS.b);
  // A bike in the bike shop's window, side on: two spoked wheels, a frame, a seat and handlebars.
  stampRows(g, [
    '...kk.......kk..',
    '....k......k....',
    '....kkkkkkkk....',
    '.DDDkD....kDDD..',
    'D..kD.k..k.D.kD.',
    'D.Dk.D.kk..DkD.D',
    'D..D.D.....D...D',
    '.DDD........DDD.',
  ], WINDOWS.b.x + 3, WINDOWS.b.y);
  // The street lamp between the shops: a dark post, its head (the glass is the frame's flame layer).
  box(g, STREET_LAMP.x + 2, STREET_LAMP.y + 7, 1, FLOOR_Y - STREET_LAMP.y - 7, 'D');
  box(g, STREET_LAMP.x + 1, FLOOR_Y - 1, 3, 1, 'D');
  stampRows(g, ['..X..', '.XXD.', 'XXXXD', 'D4y4D', 'D454D', 'D444D', '.DDD.'], STREET_LAMP.x, STREET_LAMP.y);
  // The pavement: a lit kerb, then slabs.
  box(g, 0, FLOOR_Y, W, 1, 'X');
  for (let y = FLOOR_Y + 1; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, (y - FLOOR_Y) % 5 === 0 || (x + Math.floor((y - FLOOR_Y) / 5) * 4) % 10 === 0 ? 'l' : 'k');
  return spr('if22s-street', rowsOf(g));
})();

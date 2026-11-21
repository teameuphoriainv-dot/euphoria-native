/**
 * The places of BF1's story ("Only 2 left!"). bf1-story.ts composes them into frames and stills.
 *
 * MOON TEES IS CF1'S SHOP, IMPORTED, NOT REDRAWN (2026-10-28: the checkers found the shop drawn differently in
 * each lesson). Of the five drawings (if4's garage, pf1's, cf1's and fa1's shop rooms, bs1's front), cf1's
 * shopRoom is the one the others most resemble: if4, pf1 and cf1 hang the round crescent sign over Deon; cf1
 * and fa1 put him behind a wood counter with the crescent on its front; if4, pf1, cf1 and fa1 all have a window
 * at the top left. So `shop` and `late` are cf1's shopRoom and streetView, 'open' and 'slow', exactly, with
 * cf1's own lamps and rain as layers (bf1-story.ts). This file only adds what the story needs around it.
 *
 *   counterClose  NEW: the same counter up close, the wine wallpaper and brass rail behind it, a gold rail for
 *                 two hanging tees, the crescent plate on its front. Screen 5's sign toggle and practice 3.
 *   notebookOpen  NEW: Sriyan's teal notebook open on the walnut counter, two ruled pages and a pencil.
 *                 Screen 4's puzzle and screen 6's feelings bars.
 *   phoneClose    NEW: a phone showing a game shop (a crown, a red countdown banner reading 5:00, BUY, both in
 *                 the BF kit's own lettering) over the fair's blurred night lights. Screen 5's third state and
 *                 practice 1.
 *   elmStreet     NEW (2026-10-29): Elm Street at night outside, the far side's shopfronts, a street lamp, the
 *                 fair's wheel far off. Moon Tees itself is not in it. Practice 4.
 *   fairBooth     the BF kit's own night fairground (bfFairground, keys renamed only) with a coin-flip booth in
 *                 the open middle the kit leaves for a lesson's cast. Practice 2.
 *
 * Same rules as IF4: light from the left (lit left edges and tops, shade right and under), outlines in the deep
 * steps, keys from BF1_PALETTE. The outer five pixels of every place are wall, wood, sky or casing only,
 * because StoryVignette fades them (STORY_FEATHER_PX).
 *
 * THE STAGE GRID in the shop (the lesson data's coordinates; story-motion-pin plays them):
 *   rows 5..21   the wall: Atlas at (43, 5) right of the round sign; Sid's bolt over his head; the thought
 *                bubble right of Sriyan's head; the storm cloud over Deon (late).
 *   rows 22..43  people: Sriyan's ink x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), Sid's ink x 59..70.
 *                The two glow tees hang at rows 23..30 either side of Deon's head, below the sconces.
 *   row 37       the counter top; its front rows 38..43 carries the sale card (x 23..32, left of the plate).
 *   row 44       the floor line every foot stands on.
 *   rows 46..52  the label lane: plain floorboards.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { bfFairground } from '../scenes/bf-kit-a';
import { bfText } from '../scenes/bf-kit-c';
import { cfSconce } from '../scenes/cf-kit';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { BF1_PALETTE, bspr } from './bf1-props';

export { DEON_AT, SCONCES, SHOP_WINDOW, STREET_LAMP, shopRoom, streetView } from './cf1-places';

const W = 80;
const H = 60;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

/** CF1's wine stripe wallpaper: a darker stripe every fourth column. */
function wallpaper(g: Grid, y0: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 4 === 1 ? '7' : '6');
}

/** A lamp's pool on the wallpaper (cf1's two steps, checker-softened), only over wallpaper pixels. */
function pool(g: Grid, cx: number, cy: number, near: number, far: number): void {
  for (let y = Math.max(0, cy - far - 2); y <= Math.min(H - 1, cy + far + 2); y++) {
    for (let x = Math.max(0, cx - far * 2); x <= Math.min(W - 1, cx + far * 2); x++) {
      const c = g[y]?.[x];
      if (c !== '6' && c !== '7') continue;
      const d = Math.hypot((x - cx) / 1.35, y - cy);
      const odd = (x + y) % 2 === 0;
      const step = d < near - 1 ? 2 : d < near + 1 ? (odd ? 2 : 1) : d < far - 1 ? 1 : d < far + 1 ? (odd ? 1 : 0) : 0;
      const stripe = x % 4 === 1;
      if (step === 2) put(g, x, y, stripe ? '8' : '#');
      else if (step === 1) put(g, x, y, stripe ? '6' : '8');
    }
  }
}

/** Walnut planks, horizontal, `rows` deep: a dark seam under each, a staggered joint, lit streaks on the left. */
function planks(g: Grid, y0: number, y1: number, depth: number): void {
  for (let y = y0; y <= y1; y++) {
    const k = (y - y0) % depth;
    const plank = Math.floor((y - y0) / depth);
    for (let x = 0; x < W; x++) {
      const joint = (x + plank * 17) % 34 === 0;
      let c = k === depth - 1 || joint ? 'a' : 'A';
      if (c === 'A' && k === 0 && x < 30 && (x + plank) % 5 !== 0) c = 'h';
      if (x > 73) c = c === 'h' ? 'A' : 'a';
      if (x > 76) c = '9';
      put(g, x, y, c);
    }
  }
}

/* ── the counter up close ──────────────────────────────────────────────────────────────────────── */

/** Where the two big tees hang on the gold rail, and where the sale card stands on the counter. */
export const BIG_TEES = [{ x: 9, y: 18 }, { x: 25, y: 18 }] as const;
export const BIG_SALE = { x: 54, y: 24 } as const;
export const CLOSE_SCONCE = { x: 43, y: 4 } as const;
/** The counter top's lit lip in the close-up; things stand on the rows above it. */
export const CLOSE_TOP_Y = 41;

export const counterClose: PixelSprite = (() => {
  const g = grid(W, H);
  wallpaper(g, 0, 31);
  pool(g, CLOSE_SCONCE.x + 2, CLOSE_SCONCE.y + 2, 7, 13);
  // The brass dado rail and the walnut wainscot behind the counter, as in the shop.
  box(g, 0, 32, W, 1, 'O');
  box(g, 0, 33, W, 1, 'g');
  for (let y = 34; y < CLOSE_TOP_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 12 === 0 || x % 12 === 11 ? '9' : 'a');
  // The tees' rail: two brackets and a gold rod, lit on top.
  box(g, 6, 18, 1, 4, 'O');
  box(g, 40, 18, 1, 4, 'g');
  box(g, 6, 20, 35, 1, 'y');
  box(g, 6, 21, 35, 1, 'O');
  // The counter: a lit lip, the top seen from the front, a shadow line, then the front with seams.
  box(g, 0, CLOSE_TOP_Y, W, 1, 'h');
  box(g, 0, CLOSE_TOP_Y + 1, W, 2, 'A');
  box(g, 0, CLOSE_TOP_Y + 3, W, 1, '9');
  for (let y = CLOSE_TOP_Y + 4; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 13 === 6 ? 'a' : x < 4 ? 'h' : 'A');
  // The Moon Tees crescent in brass on its dark plate, centred on the front.
  box(g, 34, 49, 13, 8, '9');
  box(g, 34, 49, 13, 1, 'O');
  stampRows(g, ['..yyy..', '.yG....', 'yG.....', 'yG.....', '.yGg...'], 37, 50);
  stampRows(g, cfSconce.rows, CLOSE_SCONCE.x, CLOSE_SCONCE.y);
  return bspr('bf1s-counter-close', rowsOf(g));
})();

/* ── the notebook up close ─────────────────────────────────────────────────────────────────────── */

/** The two pages' paper (left x 9..38, right x 41..70, rows 8..52) and the spine between them. */
export const PAGE = { left: 9, right: 41, w: 30, top: 8, bottom: 52, spine: 39 } as const;
/** The bars start here, just right of the spine; the labels sit on the left page in the same rows. */
export const BAR_X = 42;
export const BAR_ROWS = { found: 16, lost: 27 } as const;
/** The page's top right corner, which lifts in the draught (a layer). */
export const PAGE_CORNER = { x: 66, y: 8 } as const;

export const notebookOpen: PixelSprite = (() => {
  const g = grid(W, H);
  planks(g, 0, H - 1, 7);
  // The teal cover in its deep step, lit only along its top and left edges (the light is upper left), so the
  // cover frames the pages instead of outshining the bars drawn on them (second render pass, 2026-10-28).
  box(g, PAGE.left - 2, PAGE.top - 2, 2 * PAGE.w + 6, PAGE.bottom - PAGE.top + 5, 't');
  box(g, PAGE.left - 2, PAGE.top - 2, 2 * PAGE.w + 5, 1, 'T');
  box(g, PAGE.left - 2, PAGE.top - 2, 1, PAGE.bottom - PAGE.top + 4, 'T');
  box(g, PAGE.right + PAGE.w + 2, PAGE.top - 1, 1, PAGE.bottom - PAGE.top + 4, 'D');
  box(g, PAGE.left - 1, PAGE.bottom + 2, 2 * PAGE.w + 5, 1, 'D');
  // The shadow the notebook throws to the lower right on the wood.
  box(g, PAGE.left, PAGE.bottom + 3, 2 * PAGE.w + 6, 1, '9');
  box(g, PAGE.right + PAGE.w + 3, PAGE.top, 1, PAGE.bottom - PAGE.top + 3, '9');
  // Paper: lamplit, ruled every 4 rows, shaded toward the spine where the pages curve down.
  for (const x0 of [PAGE.left, PAGE.right]) {
    box(g, x0, PAGE.top, PAGE.w, PAGE.bottom - PAGE.top + 1, '=');
    for (let y = PAGE.top + 4; y < PAGE.bottom; y += 4) box(g, x0 + 2, y, PAGE.w - 4, 1, '-');
  }
  box(g, PAGE.left + PAGE.w - 2, PAGE.top, 2, PAGE.bottom - PAGE.top + 1, '-');
  box(g, PAGE.right, PAGE.top, 1, PAGE.bottom - PAGE.top + 1, '-');
  box(g, PAGE.spine, PAGE.top - 1, 2, PAGE.bottom - PAGE.top + 3, 'D');
  box(g, PAGE.spine, PAGE.top - 1, 1, PAGE.bottom - PAGE.top + 3, 't');
  // A pencil lying across the right page's foot: graphite tip, gold body, pink eraser, lit along its top.
  stampRows(g, ['.....yyyyyyyyyyy..', 'DXxGGGGGGGGGGGGgFF', '.....gggggggggggfF'], 50, PAGE.bottom - 5);
  return bspr('bf1s-notebook-open', rowsOf(g));
})();

/** The page corner lifting and settling, 5x5: frames over the right page's top right. */
const CORNER_FLAT = ['=====', '=====', '=====', '=====', '====='];
const CORNER_UP = ['TT===', 'T-===', '-====', '=====', '====='];
export const pageCorner = bspr('bf1s-page-corner', CORNER_FLAT, {
  frames: [CORNER_FLAT, CORNER_FLAT, CORNER_FLAT, ['T====', '=====', '=====', '=====', '====='], CORNER_UP, ['T====', '=====', '=====', '=====', '=====']],
  frameMs: 320,
});

/* ── the phone up close ────────────────────────────────────────────────────────────────────────── */

export const PHONE = { x: 24, y: 8, w: 32 } as const;
export const SCREEN = { x: 27, y: 12, w: 26, bottom: 56 } as const;
/** The countdown banner's clock, whose hand ticks round (a layer). */
export const CLOCK_AT = { x: 30, y: 35 } as const;
/** The banner's time, "5:00" (13x5, x 37 to 49): its colon blinks (a layer), the way a countdown's does. */
export const TIME_AT = { x: 37, y: 35 } as const;

/** A game shop's crown, 14x10: gold, lit upper left, three gems. The thing the countdown sells. */
const CROWN = [
  '.y....y....y..',
  'yGy..yGy..yGy.',
  'yGGyyGGGyyGGgO',
  'yGGGGGGGGGGGgO',
  'yGFGGGTGGGqGgO',
  'yGGGGGGGGGGGgO',
  'yyyyyyyyyyyGgO',
  'GGGGGGGGGGGggO',
  '.OOOOOOOOOOOO.',
];

export const phoneClose: PixelSprite = (() => {
  const g = grid(W, H);
  box(g, 0, 0, W, H, '%');
  // The fair far behind, out of focus: a low glow band and a dark midway.
  box(g, 0, 44, W, 16, '&');
  box(g, 0, 52, W, 8, 'k');
  // The phone: a dark body lit along its left edge, round corners, running off the bottom (held from below).
  const { x, y, w } = PHONE;
  box(g, x, y, w, H - y, 'D');
  box(g, x, y + 2, 1, H - y - 2, 'X');
  box(g, x + 1, y, w - 2, 1, 'X');
  put(g, x, y, '%');
  put(g, x + w - 1, y, '%');
  box(g, x + w - 1, y + 2, 1, H - y - 2, 'k');
  box(g, x + 12, y + 1, 8, 1, 'k');
  // The screen.
  box(g, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.bottom - SCREEN.y, 'Y');
  // The shop's header bar.
  box(g, SCREEN.x, SCREEN.y, SCREEN.w, 4, 't');
  box(g, SCREEN.x + 2, SCREEN.y + 1, 6, 2, 'T');
  box(g, SCREEN.x + SCREEN.w - 4, SCREEN.y + 1, 2, 2, 'w');
  // The item tile: a deep orchid card, lit on top, the crown on it.
  box(g, SCREEN.x + 3, 18, SCREEN.w - 6, 15, 'E');
  box(g, SCREEN.x + 3, 18, SCREEN.w - 6, 1, 'p');
  box(g, SCREEN.x + 3, 18, 1, 15, 'p');
  stampRows(g, CROWN, SCREEN.x + 6, 21);
  // The red countdown banner: a white clock face on the left (its hand is a layer) and the time left, "5:00",
  // in the kit's 3x5 hand, the same time the lesson's words give ('Deal ends in 5:00!'). Check, 2026-10-29:
  // the banner had three pink dashes where the time goes, so at 3x the question's clock read as a white dot.
  box(g, SCREEN.x + 1, 34, SCREEN.w - 2, 7, 'R');
  box(g, SCREEN.x + 1, 34, SCREEN.w - 2, 1, 's');
  box(g, SCREEN.x + 1, 40, SCREEN.w - 2, 1, 'r');
  stampRows(g, ['.www.', 'wwwww', 'wwwww', 'wwwww', '.www.'], CLOCK_AT.x, CLOCK_AT.y);
  // The colon between them is the `colon` layer, so it can blink.
  stampRows(g, bfText('bf1s-five', '5', 'W').rows, TIME_AT.x, TIME_AT.y);
  stampRows(g, bfText('bf1s-zeros', '00', 'W').rows, TIME_AT.x + 6, TIME_AT.y);
  // The BUY button, in the BF kit's own 3x5 hand.
  box(g, SCREEN.x + 4, 42, SCREEN.w - 8, 7, 'N');
  box(g, SCREEN.x + 4, 42, SCREEN.w - 8, 1, 'm');
  box(g, SCREEN.x + 4, 48, SCREEN.w - 8, 1, 'n');
  stampRows(g, bfText('bf1s-buy', 'BUY', 'W').rows, SCREEN.x + 8, 43);
  return bspr('bf1s-phone-close', rowsOf(g));
})();

/** The clock hand going round: four positions on the banner's white face, 3x3 over its centre. */
const HAND = [['.D.', '.D.', '...'], ['...', '.DD', '...'], ['...', '.D.', '.D.'], ['...', 'DD.', '...']];
export const clockHand = bspr('bf1s-clock-hand', HAND[0] ?? [], { frames: HAND, frameMs: 500 });
/** The time's colon, 1x5, at TIME_AT.x + 4: a layer that blinks, the banner's red showing between its dots. */
export const colon = bspr('bf1s-colon', ['.', 'W', '.', 'W', '.']);

/* ── Elm Street at night ───────────────────────────────────────────────────────────────────────── */

/*
 * NEW (review, 2026-10-29): practice 4's picture was the shop counter again, the same strip as screen 2's,
 * so two questions looked alike. This is outside, on the pavement of Elm Street after the shop: the far side
 * of the street (stone shopfronts, lit windows, a striped awning), a street lamp between the friends, and over
 * the low roof the top of the fair's Ferris wheel (the course's fairground, practice 2's place, far off). Moon
 * Tees itself is not drawn, so there is no second drawing of it. Only practice 4's strip shows this frame,
 * rows 14 to 46 at 3x, so everything that matters sits in those rows.
 *
 *   rows 14..24  sky over the low roofs: the lamp's lantern and the wheel's lit rim against it.
 *   rows 17..33  the far shopfronts; a lit window behind each friend's head, so dark hair reads on it.
 *   rows 34..39  the far kerb and the road.
 *   rows 40..46  the near pavement, the lamp's pool of light on it; feet on row 43, shadows on row 44.
 *
 * The friends stand where the lesson puts them (ELM_SRI, ELM_SID), facing each other under the lamp.
 */
export const ELM_SRI = { x: 14, y: 23 } as const;
export const ELM_SID = { x: 52, y: 23 } as const;
/** The lamp: its post's left column, and the lantern head's top-left (5x5). */
export const ELM_LAMP = { x: 38, y: 20, head: { x: 36, y: 15 } } as const;
/** The Ferris wheel far off: its hub and radius. Its top, rows 15 to 20 with the spokes, shows over shop C's roof. */
export const ELM_WHEEL = { cx: 51, cy: 22, r: 7 } as const;
/** Shop C's cornice row: the wheel is drawn only above it. */
const ELM_C_TOP = 21;
/** Lit windows (B's under the awning behind Sriyan's head, C's behind Sid's curls, D's up high). */
export const ELM_WINDOWS = [{ x: 18, y: 25, w: 12, h: 6 }, { x: 49, y: 24, w: 11, h: 7 }, { x: 66, y: 23, w: 5, h: 3 }] as const;

export const elmStreet: PixelSprite = (() => {
  const g = grid(W, H);
  // Sky: the course's night, lifting to the glow the fair throws up near the roofs.
  box(g, 0, 0, W, 14, '%');
  box(g, 0, 14, W, 12, '&');
  for (let x = 0; x < W; x += 3) put(g, x, 13, '&');

  // The far side of the street. House A (left, low), shop B (tall, the awning), shop C (low, under the
  // wheel), house D (right). Each facade is lit on its left edge and has a cornice lit on top.
  const facade = (x0: number, x1: number, top: number, wall: string, seam: string) => {
    box(g, x0, top, x1 - x0 + 1, 1, 'X');
    box(g, x0, top + 1, x1 - x0 + 1, 33 - top, wall);
    for (let y = top + 4; y < 33; y += 4) box(g, x0 + 1, y, x1 - x0, 1, seam);
    box(g, x0, top + 1, 1, 33 - top, 'X');
  };
  facade(0, 13, 22, 'k', 'i');
  facade(14, 35, 17, 'D', 'k');
  facade(36, 60, ELM_C_TOP, 'k', 'i');
  facade(61, 79, 20, 'D', 'k');

  // The wheel far off, over shop C's low roof: a rim of dim spokes and a ring, behind everything near.
  const { cx, cy, r } = ELM_WHEEL;
  for (let y = cy - r - 1; y < ELM_C_TOP; y++) {
    for (let x = cx - r - 1; x <= cx + r + 1; x++) {
      const d = Math.hypot(x - cx, y - cy);
      // The rim in the deep neutral (it must hold on the night sky), the spokes a step darker.
      if (Math.abs(d - r) < 0.6) put(g, x, y, 'D');
      else if (d < r - 0.5 && (Math.abs(x - cx) < 0.5 || Math.abs(Math.abs(x - cx) - Math.abs(y - cy)) < 0.5)) put(g, x, y, 'j');
    }
  }

  // Shop B: a striped pink and white awning over its big lit window (the window glass is gold, its top and
  // left lit, two mullions), a dark sill under it.
  for (let x = 15; x <= 34; x++) {
    const stripe = Math.floor((x - 15) / 3) % 2 === 0;
    put(g, x, 21, stripe ? 'F' : 'w');
    put(g, x, 22, stripe ? 'f' : 'x');
    if ((x - 15) % 3 !== 2) put(g, x, 23, stripe ? 'I' : 'X');
  }
  const [wB, wC, wD] = ELM_WINDOWS;
  /** A shop window: a gold frame, warm glass lit on its top and left, mullions, a dark sill. */
  const shopWindow = (w: { x: number; y: number; w: number; h: number }, mullions: number[]) => {
    box(g, w.x - 1, w.y - 1, w.w + 2, w.h + 2, 'O');
    box(g, w.x, w.y, w.w, w.h, 'g');
    box(g, w.x, w.y, w.w, 1, 'G');
    box(g, w.x, w.y, 1, w.h, 'G');
    for (const mx of mullions) box(g, w.x + mx, w.y, 1, w.h, 'O');
    box(g, w.x - 1, w.y + w.h + 1, w.w + 2, 1, '9');
  };
  shopWindow(wB, [4, 8]);
  // Shop C: a wide window behind Sid's curls, so his dark hair reads on warm glass; a dark door at its left.
  shopWindow(wC, [5]);
  box(g, 41, 26, 5, 7, 'l');
  box(g, 41, 26, 1, 7, 'i');
  box(g, 40, 25, 7, 1, 'X');
  // House D: one small lit window up high; house A: one in its wall.
  box(g, wD.x - 1, wD.y - 1, wD.w + 2, wD.h + 2, 'O');
  box(g, wD.x, wD.y, wD.w, wD.h, 'G');
  box(g, 4, 25, 5, 4, 'O');
  box(g, 5, 26, 3, 2, 'g');

  // The far kerb, lit along its top, then the road with its dashed middle line.
  box(g, 0, 33, W, 1, 'X');
  box(g, 0, 34, W, 1, 'D');
  box(g, 0, 35, W, 5, 'l');
  for (let x = 2; x < W; x += 8) box(g, x, 37, 4, 1, 'D');

  // The near pavement: a lit kerb edge, slabs with staggered joints.
  box(g, 0, 40, W, 1, 'X');
  box(g, 0, 41, W, H - 41, 'j');
  for (let y = 45; y < H; y += 5) box(g, 0, y, W, 1, 'i');
  for (let y = 41; y < H; y++) for (let x = (Math.floor((y - 41) / 5) % 2) * 6; x < W; x += 12) put(g, x, y, 'i');
  // The lamp's pool of light on the slabs round its foot: one flat step of the stone, kept between the friends'
  // shoes (x 29 to 48) so their feet read on the plain slabs. Render passes: a wide dithered grey read as a
  // puddle, a warm brown one as mud, and a lighter core inside the step as a grey mound round the post (check,
  // 2026-10-29); one small flat ellipse reads as light.
  for (let y = 41; y < 47; y++) {
    for (let x = 29; x < 49; x++) {
      const d = Math.hypot((x - ELM_LAMP.x - 0.5) / 1.9, (y - 42) * 1.25);
      if (d < 4.6) put(g, x, y, 'D');
    }
  }
  // Each friend's shadow on the slabs, under their feet.
  box(g, ELM_SRI.x + 3, 44, 10, 1, 'i');
  box(g, ELM_SID.x + 1, 44, 10, 1, 'i');

  // The street lamp: a dark post lit on its left, a wider foot, a cross bar, and the lantern head.
  const { x: lx, y: ly, head } = ELM_LAMP;
  box(g, lx, ly, 2, 44 - ly, 'D');
  box(g, lx, ly, 1, 44 - ly, 'X');
  box(g, lx - 1, 41, 4, 3, 'D');
  box(g, lx - 1, 41, 1, 3, 'X');
  stampRows(g, ['.DDD.', 'DyyGD', 'DyGGD', 'DGGgD', '.DDD.'], head.x, head.y);
  box(g, head.x + 2, head.y - 1, 1, 1, 'D');
  return bspr('bf1s-elm-street', rowsOf(g));
})();

/** The lamp's light, 7x7 round the lantern head: four soft gold specks, a layer that breathes. */
export const elmLampGlow = bspr('bf1s-elm-glow', ['...y...', '.......', '.......', 'y.....y', '.......', '.......', '...y...']);
/** A lit window's glow, flickering as someone moves inside. */
export const elmWindowGlow = (id: string, w: number, h: number) => bspr(id, Array.from({ length: h }, (_, y) => (y === 0 ? 'y' : 'G').repeat(w)));
/** Where the bulbs layer goes: the wheel's top arc, over shop C's roof. */
export const ELM_BULBS_AT = { x: ELM_WHEEL.cx - ELM_WHEEL.r - 1, y: ELM_WHEEL.cy - ELM_WHEEL.r - 1 } as const;
/**
 * The wheel's bulbs: lit dots on the part of its rim that shows over the roof (above row ELM_C_TOP), in the
 * course's pink, gold and teal, a layer that twinkles.
 */
export const elmWheelBulbs: PixelSprite = (() => {
  const { cx, cy, r } = ELM_WHEEL;
  const g = grid(2 * r + 3, ELM_C_TOP - ELM_BULBS_AT.y);
  const colours = ['F', 'y', 'T'];
  for (let k = 0; k <= 10; k++) {
    const a = Math.PI + (k * Math.PI) / 10;
    const gx = Math.round(cx + r * Math.cos(a));
    const gy = Math.round(cy + r * Math.sin(a));
    if (gy < ELM_C_TOP) put(g, gx - ELM_BULBS_AT.x, gy - ELM_BULBS_AT.y, colours[k % 3] ?? 'y');
  }
  return bspr('bf1s-elm-bulbs', rowsOf(g));
})();

/* ── the fair ──────────────────────────────────────────────────────────────────────────────────── */

/**
 * The BF fairground, its two night keys renamed (V, J) and nothing else changed: in this story V is the
 * shop's glass and J is Deon's skin (BF1_PALETTE), and ifCompose would refuse the clash.
 */
export const fairground: PixelSprite = {
  ...bfFairground,
  id: 'bf1s-fairground',
  name: 'bf1s-fairground',
  palette: BF1_PALETTE,
  rows: bfFairground.rows.map((r) => r.replace(/V/g, '%').replace(/J/g, '&')),
};

/** Where the booth stands (its top-left) and its coin. The booth is 24 wide, its counter top on row 39. */
export const BOOTH = { x: 28, y: 18 } as const;

/**
 * A coin-flip booth, 24x28: a pink and white striped awning with a scalloped edge, two posts, a dark back
 * wall with a big gold coin on it, a pink counter. Lit from the left.
 */
export const booth: PixelSprite = (() => {
  const g = grid(24, 28);
  // Awning: stripes, a lit top, a scalloped hem.
  for (let x = 0; x < 24; x++) {
    const stripe = Math.floor(x / 3) % 2 === 0;
    for (let y = 1; y < 5; y++) put(g, x, y, stripe ? (y === 1 ? 'w' : 'x') : y === 1 ? 'F' : 'f');
    put(g, x, 0, 'I');
    if (x % 3 !== 2) put(g, x, 5, stripe ? 'x' : 'f');
  }
  // Posts.
  box(g, 1, 6, 2, 22, 'X');
  box(g, 1, 6, 1, 22, 'x');
  box(g, 21, 6, 2, 22, 'D');
  // The back wall and the big coin on it.
  box(g, 3, 6, 18, 15, 'k');
  box(g, 3, 6, 18, 1, 'D');
  stampRows(g, ['...OOOO...', '..OyyyGO..', '.OyyGGGgO.', 'OyyGGGGggO', 'OyGGGGGggO', 'OyGGGGgggO', 'OGGGGgggOO', '.OGgggggO.', '..OOOOOO..'], 7, 9);
  // The counter: a lit pink top, its front, a dark foot.
  box(g, 0, 21, 24, 1, 'F');
  box(g, 0, 22, 24, 5, 'f');
  box(g, 0, 22, 1, 5, 'F');
  box(g, 0, 27, 24, 1, 'I');
  for (const sx of [6, 12, 18]) box(g, sx, 23, 1, 3, 'I');
  return bspr('bf1s-booth', rowsOf(g));
})();

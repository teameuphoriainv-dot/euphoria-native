/**
 * BF1's story art ("Only 2 left!"): every picture the native lesson's story, toggle, term, idea and takeaway
 * cards and its question scenes draw. One evening at Moon Tees on Elm Street, and a night at the fair.
 *
 *   shop      Moon Tees open in the evening: CF1's shop exactly (bf1-places.ts says why): the window and its
 *             street lamp on the left (Sriyan's spot), the round moon sign and two brass lamps over Deon at his
 *             counter, the glass case of shirts on the right (Sid's spot). Beats 1 to 3, the screen 3 toggle.
 *   late      closing time on a rainy night: CF1's slow shop exactly, the lamps low, rain on the window,
 *             Deon alone. Beats 4 and 5, screen 7's question, the takeaway.
 *   counter   the counter up close: two glow tees on a gold rail, the sale card, the crescent plate. Screen 5.
 *   notebook  Sriyan's notebook open on the counter. Screen 4's puzzle and screen 6's feelings bars.
 *   phone     a game shop's countdown on a phone, the fair's lights behind. Screen 5's third state, practice 1.
 *   fair      the BF course's own night fairground with a coin-flip booth. Practice 2.
 *   street    Elm Street at night after the shop, the friends under a street lamp, the fair's wheel far off
 *             over a roof. Practice 4 (new 2026-10-29: its picture was screen 2's shop strip again).
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and practice 4's
 * question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on the left
 * at (7, 23), Sid always on the right at (59, 23), Deon drawn into the shop at DEON_AT (33, 22). A held thing
 * rests just outside a hand, never on a body: Sriyan's notebook at (21, 33), Sid's tee at (51, 31).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). The kits' and other stories' sprites are imported read-only.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { bfFairgroundLayers } from '../scenes/bf-kit-a';
import { ifCompose, ifGoldMote, ifStar, type IfStamp } from '../scenes/if-kit';
import { cspr } from './cf1-props';
import { emberFlame } from './if1-props';
import {
  atlas,
  ballSketch,
  barFound,
  barLost,
  batSketch,
  bigSale,
  bigTeeA,
  bigTeeB,
  bill,
  billGhost,
  boltSid,
  boltSri,
  bspr,
  cloud,
  coin,
  coinSketch,
  dream,
  glint,
  gust,
  heart,
  notebook,
  sale,
  scribble,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  teeL,
  teeR,
  zap,
} from './bf1-props';
import {
  booth,
  BOOTH,
  CLOCK_AT,
  clockHand,
  CLOSE_SCONCE,
  colon,
  counterClose,
  ELM_BULBS_AT,
  ELM_LAMP,
  ELM_WINDOWS,
  elmLampGlow,
  elmStreet,
  elmWheelBulbs,
  elmWindowGlow,
  fairground,
  notebookOpen,
  PAGE_CORNER,
  pageCorner,
  phoneClose,
  SCONCES,
  SHOP_WINDOW,
  shopRoom,
  STREET_LAMP,
  streetView,
  TIME_AT,
} from './bf1-places';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

const scene = (id: string, label: string, stamps: readonly IfStamp[], layers: SceneLayer[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, stamps),
  layers,
});

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[], extra: SceneLayer[] = []): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], [...frame.layers, ...extra]);

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── the shop: CF1's, with CF1's own lamps and rain ────────────────────────────────────────────── */

/* The same sprites and layer spots as cf1-story.ts's shopLayers, so the shop moves as it does there. */
const sconceGlow = cspr('cf1s-sconce-glow', ['.yyy.', 'yyyyy']);
const lampGlow = cspr('cf1s-street-glow', ['y']);
const dropAt = (x: number, y: number) => (x * 7 + (((y % 16) + 16) % 16) * 5) % 23 === 0;
const rainFrame = (shift: number): string[] =>
  Array.from({ length: 16 }, (_, y) => Array.from({ length: SHOP_WINDOW.w }, (__, x) => (dropAt(x, y - shift) ? 'B' : dropAt(x, y + 1 - shift) ? 'x' : '.')).join(''));
const windowRain = cspr('cf1s-rain', rainFrame(0), { frames: [rainFrame(0), rainFrame(3)], frameMs: 170 });

const openLayers: SceneLayer[] = [
  ...SCONCES.map((s, i): SceneLayer => ({ sprite: sconceGlow, x: s.x, y: s.y, motion: twinkle(1900 + i * 500, i * 0.45, 0.7) })),
  { sprite: lampGlow, x: STREET_LAMP.x, y: STREET_LAMP.y + 1, motion: twinkle(1500, 0.2, 0.55) },
  { sprite: ifStar, x: SHOP_WINDOW.x + 13, y: SHOP_WINDOW.y + 2, motion: twinkle(2300, 0.4) },
  { sprite: ifGoldMote, x: SCONCES[0].x + 4, y: SCONCES[0].y - 3, motion: drift(4, 3100, 0.2) },
  { sprite: ifGoldMote, x: SCONCES[1].x, y: SCONCES[1].y - 2, motion: drift(4, 2700, 0.7) },
];
const lateLayers: SceneLayer[] = [
  ...SCONCES.map((s, i): SceneLayer => ({ sprite: emberFlame, x: s.x + 1, y: s.y, motion: twinkle(1300 + i * 400, i * 0.5, 0.4) })),
  { sprite: windowRain, x: SHOP_WINDOW.x, y: SHOP_WINDOW.y + 8 },
];

const shop = scene(
  'bf1s-shop',
  'Moon Tees on Elm Street in the evening: Deon behind his walnut counter under the round moon sign and two brass lamps, the shop window on the left, a glass case of shirts on the right.',
  [{ sprite: streetView('open'), x: 0, y: 0 }, { sprite: shopRoom('open'), x: 0, y: 0 }],
  openLayers,
);

const late = scene(
  'bf1s-late',
  'Moon Tees at closing time on a rainy night: rain on the window, the brass lamps burning low, the shirt case nearly bare, Deon alone at the counter.',
  [{ sprite: streetView('slow'), x: 0, y: 0 }, { sprite: shopRoom('slow'), x: 0, y: 0 }],
  lateLayers,
);

/* ── the counter up close ──────────────────────────────────────────────────────────────────────── */

const counter = scene(
  'bf1s-counter',
  "Moon Tees' counter up close: a gold rail on the wine wallpaper, a brass lamp, and the counter's walnut front with its moon plate.",
  [{ sprite: counterClose, x: 0, y: 0 }],
  [
    { sprite: sconceGlow, x: CLOSE_SCONCE.x, y: CLOSE_SCONCE.y, motion: twinkle(2100, 0.3, 0.7) },
    { sprite: ifGoldMote, x: CLOSE_SCONCE.x + 4, y: CLOSE_SCONCE.y + 4, motion: drift(5, 3300, 0.1) },
    { sprite: ifGoldMote, x: CLOSE_SCONCE.x - 3, y: CLOSE_SCONCE.y + 6, motion: drift(4, 2900, 0.6) },
  ],
);

/* ── the notebook up close ─────────────────────────────────────────────────────────────────────── */

const notebookFrame = scene(
  'bf1s-notebook',
  "Sriyan's teal notebook lying open on the walnut counter, two ruled pages and a pencil across the foot of the right one.",
  [{ sprite: notebookOpen, x: 0, y: 0 }],
  [
    { sprite: pageCorner, x: PAGE_CORNER.x, y: PAGE_CORNER.y },
    { sprite: ifGoldMote, x: 4, y: 30, motion: drift(5, 3500, 0.3) },
    { sprite: ifGoldMote, x: 74, y: 40, motion: drift(4, 3000, 0.8) },
  ],
);

/* ── the phone up close ────────────────────────────────────────────────────────────────────────── */

/** The fair's lights out of focus: soft 3x3 dots in the course's pink, gold, teal and orchid. */
const bokeh = (id: string, c: string) => bspr(id, [`.${c}.`, `${c}${c}${c}`, `.${c}.`]);
const phone = scene(
  'bf1s-phone',
  "A phone showing a game shop: a gold crown for sale, a red banner with a clock counting down from 5:00, and a green BUY button, the fair's lights blurred behind.",
  [{ sprite: phoneClose, x: 0, y: 0 }],
  [
    { sprite: clockHand, x: CLOCK_AT.x + 1, y: CLOCK_AT.y + 1 },
    { sprite: colon, x: TIME_AT.x + 4, y: TIME_AT.y, motion: twinkle(1000, 0.2, 0.25) },
    { sprite: bokeh('bf1s-bokeh-f', 'F'), x: 8, y: 14, motion: twinkle(2600, 0.1, 0.3) },
    { sprite: bokeh('bf1s-bokeh-y', 'y'), x: 15, y: 30, motion: twinkle(3100, 0.5, 0.3) },
    { sprite: bokeh('bf1s-bokeh-t', 'T'), x: 64, y: 12, motion: twinkle(2800, 0.7, 0.3) },
    { sprite: bokeh('bf1s-bokeh-q', 'q'), x: 69, y: 32, motion: twinkle(2400, 0.3, 0.3) },
  ],
);

/* ── the fair ──────────────────────────────────────────────────────────────────────────────────── */

const fair = scene(
  'bf1s-fair',
  'A fair at night: a striped big top on the left, a Ferris wheel on the right, bulbs strung overhead, and a pink coin-flip booth with a big gold coin in the middle.',
  [{ sprite: fairground, x: 0, y: 0 }, { sprite: booth, x: BOOTH.x, y: BOOTH.y }],
  [...bfFairgroundLayers, { sprite: glint, x: BOOTH.x + 9, y: BOOTH.y + 10 }],
);

/* ── Elm Street at night ───────────────────────────────────────────────────────────────────────── */

/* Practice 4's place (bf1-places.ts says why it is new): the lamp breathes, the windows flicker, the wheel's
 * bulbs twinkle far off, and two stars show over the low roofs. */
const street = scene(
  'bf1s-street',
  "Elm Street at night: stone shopfronts with lit windows across the road, a street lamp on the pavement, and the top of the fair's Ferris wheel over a roof.",
  [{ sprite: elmStreet, x: 0, y: 0 }],
  [
    { sprite: elmLampGlow, x: ELM_LAMP.head.x - 1, y: ELM_LAMP.head.y - 1, motion: twinkle(1700, 0.2, 0.4) },
    ...ELM_WINDOWS.map((w, i): SceneLayer => ({
      sprite: elmWindowGlow(`bf1s-elm-window-${String(i)}`, w.w, 1),
      x: w.x,
      y: w.y,
      motion: twinkle(2300 + i * 700, i * 0.37, 0.6),
    })),
    { sprite: elmWheelBulbs, x: ELM_BULBS_AT.x, y: ELM_BULBS_AT.y, motion: twinkle(1300, 0.5, 0.35) },
    { sprite: ifStar, x: 7, y: 16, motion: twinkle(2500, 0.1) },
    { sprite: ifStar, x: 72, y: 15, motion: twinkle(2900, 0.6) },
  ],
);

/* ── where the lesson puts things (the stills use the same spots) ──────────────────────────────── */

export const SPOTS = {
  sriyan: { x: 7, y: 23 },
  sid: { x: 59, y: 23 },
  notebook: { x: 21, y: 33 },
  sidTee: { x: 51, y: 31 },
  teeL: { x: 23, y: 23 },
  sale: { x: 23, y: 38 },
  boltSid: { x: 62, y: 12 },
  boltSri: { x: 12, y: 12 },
  dream: { x: 12, y: 10 },
  bill: { x: 48, y: 32 },
  cloud: { x: 29, y: 5 },
  bigTees: [{ x: 9, y: 18 }, { x: 25, y: 18 }],
  bigSale: { x: 54, y: 24 },
  bat: { x: 44, y: 21 },
  ball: { x: 61, y: 29 },
  scribble: { x: 13, y: 22 },
  barFound: { x: 42, y: 16 },
  barLost: { x: 42, y: 27 },
} as const;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const at = (sprite: IfStamp['sprite'], p: { x: number; y: number }): IfStamp => ({ sprite, x: p.x, y: p.y });

const stills: Record<string, SceneArt> = {
  fast: still('bf1s-still-fast', 'Sid at the Moon Tees counter holding his new glow tee, a pink lightning bolt over his head.', shop, [
    at(teeL, SPOTS.teeL),
    at(sid, SPOTS.sid),
    at(teeR, SPOTS.sidTee),
    at(boltSid, SPOTS.boltSid),
  ]),
  slow: still('bf1s-still-slow', 'Sriyan at the Moon Tees counter with his notebook open, a thought bubble with a moon beside his head.', shop, [
    at(teeL, SPOTS.teeL),
    at(sriyan, SPOTS.sriyan),
    at(notebook, SPOTS.notebook),
    at(dream, SPOTS.dream),
  ]),
  shortcut: still('bf1s-still-shortcut', "A pencil sketch of a bat and a ball on the right page of Sriyan's open notebook.", notebookFrame, [
    at(scribble, SPOTS.scribble),
    at(batSketch, SPOTS.bat),
    at(ballSketch, SPOTS.ball),
  ]),
  bias: still('bf1s-still-bias', "Moon Tees' counter up close: two glow tees on the gold rail and a red sale card with a big white exclamation mark.", counter, [
    ...SPOTS.bigTees.map((p, i) => at(i ? bigTeeB : bigTeeA, p)),
    at(bigSale, SPOTS.bigSale),
  ]),
  loss: still('bf1s-still-loss', "In Sriyan's notebook, two bars from the spine: a short green one ending in a smile, and a red one twice as long ending in a frown.", notebookFrame, [
    at(barFound, SPOTS.barFound),
    at(barLost, SPOTS.barLost),
  ]),
  friends: still('bf1s-still-friends', 'Sriyan with his notebook and Sid with his glow tee on either side of Deon at the Moon Tees counter, the sale card on its front.', shop, [
    at(teeL, SPOTS.teeL),
    at(sale, SPOTS.sale),
    at(sriyan, SPOTS.sriyan),
    at(notebook, SPOTS.notebook),
    at(sid, SPOTS.sid),
    at(teeR, SPOTS.sidTee),
  ]),
  storm: still('bf1s-still-storm', 'Closing time at Moon Tees: a dark storm cloud raining over Deon, and a dashed outline on the counter where his bill was.', late, [
    at(billGhost, SPOTS.bill),
    at(cloud, SPOTS.cloud),
  ]),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'bf1',
  width: 80,
  height: 60,
  frames: { shop, late, counter, notebook: notebookFrame, phone, fair, street },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'tee-l': teeL,
    'tee-r': teeR,
    sale,
    coin,
    notebook,
    dream,
    'bolt-sid': boltSid,
    'bolt-sri': boltSri,
    zap,
    gust,
    bill,
    'bill-ghost': billGhost,
    heart,
    cloud,
    'big-tee-a': bigTeeA,
    'big-tee-b': bigTeeB,
    'big-sale': bigSale,
    scribble,
    bat: batSketch,
    ball: ballSketch,
    'bar-found': barFound,
    'bar-lost': barLost,
    'coin-sketch': coinSketch,
    glint,
  },
  // Back to front: the room's things, then people, then what they hold and money, then signs of feeling, light and Atlas.
  order: [
    'sale',
    'tee-l',
    'tee-r',
    'big-tee-a',
    'big-tee-b',
    'big-sale',
    'scribble',
    'bat',
    'ball',
    'coin-sketch',
    'bar-found',
    'bar-lost',
    'bill',
    'bill-ghost',
    'sriyan',
    'sid',
    'notebook',
    'coin',
    'heart',
    'cloud',
    'dream',
    'bolt-sid',
    'bolt-sri',
    'zap',
    'gust',
    'glint',
    'atlas',
  ],
};

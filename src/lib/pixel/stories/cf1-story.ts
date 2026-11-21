/**
 * CF1's story art ("Moon Tees grows up"): every picture the native lesson's story, toggle, term, idea
 * and takeaway cards and its question scenes draw. One made-up company, Moon Tees, in two rooms on Elm
 * Street, in the Corporate Finance course's wine-and-walnut colours.
 *
 *   workroom   the print bench: Deon behind it with printer 1, a spot for printer 2 on his right, a cork
 *              board of orders, a lamp over him, a window onto the roofs, the wall clock. Beats 1, 2, 4.
 *   shop       the counter on Elm Street: the shop window and its street lamp on the left (Sriyan's spot),
 *              the round Moon Tees sign over Deon, two brass sconces, the glass display case of shirts on
 *              the right (Sid's spot). Beats 3 and 5, the screen 4 and 6 toggles, question scenes.
 *   shop-slow  the same on a slow night: rain on the window, the sconces burning low, the case nearly bare.
 *   board      the shop wall close up: three gold plaques over a walnut ledge, where the three decisions
 *              light up one by one (screen 3).
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen 11's
 * question scene; `cfo` is the course's head office from this lesson's opener. A still never draws pixel
 * Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on the
 * left at (7, 23), Sid always on the right at (59, 23), Deon drawn into the middle at DEON_AT. A held thing
 * rests just outside a hand, never on a body: Sriyan's at (21, 33), Sid's at (54, 33) or a 4-wide coin at
 * (55, 33).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). The kit's sprites are imported read-only; nothing in scenes/** changes.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { cfClock } from '../scenes/cf-kit';
import { ifCompose, ifFlame, ifGoldMote, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { emberFlame, lanternHead } from './if1-props';
import {
  atlas,
  bike,
  bills,
  cash,
  coinA,
  coinAWalk,
  coinB,
  coinBWalk,
  coinBoard,
  coinOwn,
  cspr,
  glint,
  loanNote,
  noteBoard,
  orderBoxes,
  pieceBoard,
  pieceCard,
  press,
  printer2,
  printerBoard,
  printerShade,
  shirts,
  sid,
  sidWalk,
  signInvest,
  signRaise,
  signReturn,
  sriyan,
  sriyanWalk,
} from './cf1-props';
import { BOARD_SCONCES, boardWall, headOffice, PLAQUES, PRINTER_1, PRINTER_2, SCONCES, SHOP_WINDOW, shopRoom, STREET_LAMP, streetView, WORK_CLOCK, WORK_LAMP, WORK_WINDOW, workroomRoom, workroomSky } from './cf1-places';
import { pay1, pay2 } from './if4-props';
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

/* ── the workroom ──────────────────────────────────────────────────────────────────────────────── */

/**
 * The wall clock, its face dimmed to grey so it does not outshine the people, its second hand in brass
 * (the kit's red hand would read as a warning: CONSTITUTION 5 colours).
 */
const dimFace = (r: string) => r.replace(/r/g, 'G').replace(/w/g, 'x');
const clock = { ...cfClock, id: 'cf1s-clock', name: 'cf1s-clock', rows: cfClock.rows.map(dimFace), frames: (cfClock.frames ?? []).map((f) => f.map(dimFace)) };
/** Printer 1 at work: a gold bar scans down its screen, three steps then a pause. */
const SCREEN = (bar: number) => Array.from({ length: 3 }, (_, i) => (i === bar ? 'yyyyy' : 'kkkkk'));
const printing = cspr('cf1s-printing', SCREEN(-1), { frames: [SCREEN(0), SCREEN(1), SCREEN(2), SCREEN(-1)], frameMs: 260 });
const readyLight = cspr('cf1s-ready', ['T']);

const workroom = scene(
  'cf1s-workroom',
  "Moon Tees' workroom at night: Deon behind a long walnut bench with one printer, a cork board of orders, a lamp over him, a wall clock and a window onto the roofs.",
  [
    { sprite: workroomSky, x: 0, y: 0 },
    { sprite: workroomRoom, x: 0, y: 0 },
    { sprite: lanternHead, x: WORK_LAMP.x, y: WORK_LAMP.y },
  ],
  [
    { sprite: ifFlame, x: WORK_LAMP.x + 1, y: WORK_LAMP.y + 3 },
    { sprite: clock, x: WORK_CLOCK.x, y: WORK_CLOCK.y },
    { sprite: printing, x: PRINTER_1.x + 2, y: PRINTER_1.y + 2 },
    { sprite: readyLight, x: PRINTER_1.x + 9, y: PRINTER_1.y + 2, motion: twinkle(1400, 0.3, 0.35) },
    { sprite: ifStar, x: WORK_WINDOW.x + 10, y: WORK_WINDOW.y + 2, motion: twinkle(2300, 0.1) },
    { sprite: ifStarBig, x: WORK_WINDOW.x + 5, y: WORK_WINDOW.y + 4, motion: twinkle(2900, 0.6, 0.3) },
  ],
);

/* ── the shop ──────────────────────────────────────────────────────────────────────────────────── */

/** Each sconce's glass, glowing: a twinkle on its lit cap, out of step with the other. */
const sconceGlow = cspr('cf1s-sconce-glow', ['.yyy.', 'yyyyy']);
const lampGlow = cspr('cf1s-street-glow', ['y']);
const shopLayers = (mode: 'open' | 'slow'): SceneLayer[] =>
  mode === 'open'
    ? [
        ...SCONCES.map((s, i): SceneLayer => ({ sprite: sconceGlow, x: s.x, y: s.y, motion: twinkle(1900 + i * 500, i * 0.45, 0.7) })),
        { sprite: lampGlow, x: STREET_LAMP.x, y: STREET_LAMP.y + 1, motion: twinkle(1500, 0.2, 0.55) },
        { sprite: ifStar, x: SHOP_WINDOW.x + 13, y: SHOP_WINDOW.y + 2, motion: twinkle(2300, 0.4) },
        { sprite: ifGoldMote, x: SCONCES[0].x + 4, y: SCONCES[0].y - 3, motion: drift(4, 3100, 0.2) },
        { sprite: ifGoldMote, x: SCONCES[1].x, y: SCONCES[1].y - 2, motion: drift(4, 2700, 0.7) },
      ]
    : [
        ...SCONCES.map((s, i): SceneLayer => ({ sprite: emberFlame, x: s.x + 1, y: s.y, motion: twinkle(1300 + i * 400, i * 0.5, 0.4) })),
        { sprite: rain, x: SHOP_WINDOW.x, y: SHOP_WINDOW.y + 8 },
      ];
/** Rain on the window's low pane, 20x16: two frames of short streaks, a bright head over a grey tail. */
const dropAt = (x: number, y: number) => (x * 7 + (((y % 16) + 16) % 16) * 5) % 23 === 0;
const rainFrame = (shift: number): string[] =>
  Array.from({ length: 16 }, (_, y) => Array.from({ length: SHOP_WINDOW.w }, (__, x) => (dropAt(x, y - shift) ? 'B' : dropAt(x, y + 1 - shift) ? 'x' : '.')).join(''));
const rain = cspr('cf1s-rain', rainFrame(0), { frames: [rainFrame(0), rainFrame(3)], frameMs: 170 });

const shop = scene(
  'cf1s-shop',
  'Moon Tees on Elm Street at night: Deon behind a walnut counter under the round moon sign and two brass lamps, the shop window and a street lamp on the left, a glass case of shirts on the right.',
  [{ sprite: streetView('open'), x: 0, y: 0 }, { sprite: shopRoom('open'), x: 0, y: 0 }],
  shopLayers('open'),
);

const shopSlow = scene(
  'cf1s-shop-slow',
  'Moon Tees on a slow, rainy night: rain on the shop window, the brass lamps burning low and the shirt case nearly bare, Deon waiting at the counter.',
  [{ sprite: streetView('slow'), x: 0, y: 0 }, { sprite: shopRoom('slow'), x: 0, y: 0 }],
  shopLayers('slow'),
);

/* ── the board ─────────────────────────────────────────────────────────────────────────────────── */

const board = scene(
  'cf1s-board',
  "Moon Tees' wall close up: three empty gold plaques over a walnut ledge, between two brass lamps.",
  [{ sprite: boardWall, x: 0, y: 0 }],
  [
    ...BOARD_SCONCES.map((s, i): SceneLayer => ({ sprite: sconceGlow, x: s.x, y: s.y, motion: twinkle(2000 + i * 450, i * 0.5, 0.7) })),
    { sprite: ifGoldMote, x: BOARD_SCONCES[0].x + 3, y: BOARD_SCONCES[0].y - 3, motion: drift(5, 3300, 0.1) },
    { sprite: ifGoldMote, x: BOARD_SCONCES[1].x + 1, y: BOARD_SCONCES[1].y - 2, motion: drift(5, 2900, 0.6) },
  ],
);

/* ── where the lesson puts things (the stills use the same spots) ──────────────────────────────── */

export const SPOTS = {
  sriyan: { x: 7, y: 23 },
  sid: { x: 59, y: 23 },
  sriyanHolds: { x: 21, y: 33 },
  sidHolds: { x: 54, y: 33 },
  sidHoldsCoin: { x: 55, y: 33 },
  printer2: PRINTER_2,
  cash: { x: 30, y: 31 },
  bills: { x: 22, y: 28 },
  bike: { x: 5, y: 32 },
  press: { x: 62, y: 28 },
  shirts: { x: 63, y: 30 },
  signs: PLAQUES.map((p) => ({ x: p.x + 2, y: p.y + 2 })),
  ledge: { printer: { x: 8, y: 29 }, note: { x: 34, y: 31 }, piece: { x: 41, y: 31 }, coin: { x: 63, y: 31 } },
} as const;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const at = (sprite: IfStamp['sprite'], p: { x: number; y: number }): IfStamp => ({ sprite, x: p.x, y: p.y });

const stills: Record<string, SceneArt> = {
  three: still(
    'cf1s-three',
    "Moon Tees' wall with all three plaques lit: a green sprout over the printer, a blue bank over a loan paper and a purple card, a gold coin and arrow over a coin.",
    board,
    [
      ...[signInvest, signRaise, signReturn].map((s, i) => at(s, SPOTS.signs[i] ?? { x: 0, y: 0 })),
      at(printerBoard, SPOTS.ledge.printer),
      at(noteBoard, SPOTS.ledge.note),
      at(pieceBoard, SPOTS.ledge.piece),
      at(coinBoard, SPOTS.ledge.coin),
    ],
  ),
  cfo: {
    id: 'cf1s-cfo',
    label: "A big company's head office: a finance chief in an orchid suit stands before three doors marked with a sprout, a bank and a coin.",
    width: W,
    height: H,
    base: headOffice,
    layers: [{ sprite: sconceGlow, x: 51, y: 22, motion: twinkle(2100, 0.3, 0.7) }],
  },
  loan: still(
    'cf1s-loan',
    'Sriyan stands at the Moon Tees counter holding his teal loan paper, with Deon behind the counter.',
    shop,
    [at(sriyan, SPOTS.sriyan), at(loanNote, SPOTS.sriyanHolds)],
  ),
  owner: still(
    'cf1s-owner',
    'Sid stands at the Moon Tees counter holding his purple card, a piece of Moon Tees, with Deon behind the counter.',
    shop,
    [at(sid, SPOTS.sid), at(pieceCard, SPOTS.sidHolds)],
  ),
  /*
   * The loan paper rests ON the printer it paid for (rows 23..28, on the printer's top row 29), and the two
   * interest coins stand on the bench just right of it (x 63..68, a column clear of the printer's x 50..61).
   * The bench ends at x 71: the coins used to sit at x 69..74 and hang off its end.
   */
  cost: still(
    'cf1s-cost',
    'In the workroom, the second printer stands on the bench beside Deon, the teal loan paper on top of it and two small interest coins beside it.',
    workroom,
    [
      at(printer2, PRINTER_2),
      at(loanNote, { x: PRINTER_2.x + 4, y: PRINTER_2.y - 6 }),
      at(pay1, { x: PRINTER_2.x + 13, y: PRINTER_2.y + 6 }),
      at(pay2, { x: PRINTER_2.x + 13, y: PRINTER_2.y + 4 }),
    ],
  ),
  payout: still(
    'cf1s-payout',
    'At the Moon Tees counter, Sriyan holds his loan paper, a stack of cash sits by Deon, and Sid holds a small gold coin.',
    shop,
    [at(sriyan, SPOTS.sriyan), at(loanNote, SPOTS.sriyanHolds), at(cash, SPOTS.cash), at(sid, SPOTS.sid), at(coinOwn, SPOTS.sidHoldsCoin)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'cf1',
  width: 80,
  height: 60,
  frames: { workroom, shop, 'shop-slow': shopSlow, board },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'coin-a': coinA,
    'coin-a-walk': coinAWalk,
    'coin-b': coinB,
    'coin-b-walk': coinBWalk,
    'coin-own': coinOwn,
    'coin-board': coinBoard,
    note: loanNote,
    piece: pieceCard,
    'note-board': noteBoard,
    'piece-board': pieceBoard,
    'printer-2': printer2,
    'printer-ghost': printerShade,
    'printer-board': printerBoard,
    orders: orderBoxes,
    shirts,
    cash,
    bills,
    bike,
    press,
    'sign-invest': signInvest,
    'sign-raise': signRaise,
    'sign-return': signReturn,
    glint,
  },
  // Back to front: the room's things, then people, then what they hold and money, then light and Atlas.
  order: [
    'printer-ghost',
    'printer-2',
    'printer-board',
    'orders',
    'shirts',
    'bike',
    'press',
    'bills',
    'cash',
    'sign-invest',
    'sign-raise',
    'sign-return',
    'sriyan',
    'sid',
    'note',
    'piece',
    'note-board',
    'piece-board',
    'coin-board',
    'coin-a',
    'coin-b',
    'coin-own',
    'glint',
    'atlas',
  ],
};

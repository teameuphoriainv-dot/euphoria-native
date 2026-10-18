/**
 * IF4's story art ("Moon Tees needs a printer"): every picture the native lesson's story, toggle,
 * term, idea and takeaway cards and its question scenes draw. One made-up company, Moon Tees, in one
 * place, Deon's garage, on the IF opener's moonlit night.
 *
 *   garage           inside Moon Tees: a window onto the moon, a lamp over the Moon Tees sign,
 *                    shirts on a line, Deon behind his workbench. Story beats 1, 2 and 5.
 *   driveway         the garage from outside, door up and lit, Deon at a folding table in the
 *                    doorway. Story beats 3 and 4, the screen 3 toggle.
 *   driveway-busy    the same on a great night: string lights, a full rail, shirts on the table.
 *   driveway-slow    a slow night: the rail bare, the lamp burning low.
 *   driveway-closed  shut: the door rolled down, the lamp out, Deon still at his table.
 *   bench            the workbench close up under a lamp, for screen 7's three places for money.
 *   school           a half-built school and the city's flag, for screen 9's question.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen
 * 12's question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on
 * the left at (7, 23), Sid always on the right at (59, 23), Deon drawn into the middle at DEON_AT.
 * A held thing rests just outside a hand, never on a body: Sriyan's at (21, 33), Sid's at (54, 33).
 *
 * COMPOSED FROM THE KIT (if-kit*.ts) and IF1's story props and places, all imported read-only; nothing
 * in scenes/** or IF1's files changes. Every frame keeps a moving layer, framed layers stay inside
 * 32x32 and rest costs stay under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFirefly, ifFlame, ifGoldMote, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { bulbs, lanternHead, spr, sticker, ticket, ticketGhost } from './if1-props';
import { boothFront } from './if1-places';
import {
  atlas,
  bankMini,
  coinA,
  coinAWalk,
  coinB,
  coinBWalk,
  coinC,
  coinDiv,
  downL,
  downM,
  glint,
  note,
  noteBig,
  noteBigDim,
  orders,
  pay1,
  pay2,
  pay3,
  pay4,
  piece,
  pieceBig,
  pieceBigDim,
  pieceGhost,
  printerGhost,
  printerNew,
  printerOld,
  sid,
  sidWalk,
  smoke,
  sriyan,
  sriyanWalk,
  upL,
  upM,
  upS,
} from './if4-props';
import { BENCH_LAMP, benchClose, GARAGE_LAMP, GARAGE_WINDOW, garageFront, garageRoom, garageSky, HOUSE, INSIDE_LAMP, school, smallMoon, tee } from './if4-places';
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
const sway = (periodMs: number, phase: number) => ({ kind: 'drift' as const, amp: 1, periodMs, phase });

/* ── the garage, inside ────────────────────────────────────────────────────────────────────────── */

const garage = scene(
  'if4s-garage',
  "Inside Moon Tees at night: Deon behind his workbench under a hanging lamp and the company's moon sign, shirts drying on a line, the moon in the window.",
  [
    { sprite: garageSky, x: 0, y: 0 },
    { sprite: garageRoom, x: 0, y: 0 },
    { sprite: lanternHead, x: GARAGE_LAMP.x, y: GARAGE_LAMP.y },
  ],
  [
    { sprite: ifFlame, x: GARAGE_LAMP.x + 1, y: GARAGE_LAMP.y + 3 },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 8, y: GARAGE_WINDOW.y + 2, motion: twinkle(2300, 0.1) },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 12, y: GARAGE_WINDOW.y + 5, motion: twinkle(1900, 0.6, 0.3) },
    { sprite: tee, x: 65, y: 7, motion: sway(2600, 0.3) },
  ],
);

/* ── the driveway ──────────────────────────────────────────────────────────────────────────────── */

/** The inside lamp: a small shade over a bulb, hung from the door's top. Its bulb is a layer. */
const shade = spr('if4s-shade', ['.XXX.', 'XxxxX']);
const bulbGlow = spr('if4s-bulb', ['4y4']);
/** The same bulb burning low on a slow night: dim orange, flickering deeper. */
const bulbDim = spr('if4s-bulb-dim', ['232']);
const nightSky: SceneLayer[] = [
  { sprite: ifStarBig, x: 30, y: 4, motion: twinkle(2300, 0.1, 0.3) },
  { sprite: ifStar, x: 46, y: 3, motion: twinkle(1800, 0.4) },
  { sprite: ifStar, x: 56, y: 6, motion: twinkle(2600, 0.7) },
];
const lawnFlies: SceneLayer[] = [
  { sprite: ifFirefly, x: 8, y: 40, motion: drift(5, 3400, 0.1) },
  { sprite: ifFirefly, x: 70, y: 41, motion: drift(5, 3900, 0.6) },
];
const front = (mode: 'open' | 'busy' | 'slow' | 'closed'): IfStamp[] => [
  { sprite: ifStage, x: 0, y: 0 },
  { sprite: smallMoon, x: 0, y: 0 },
  { sprite: garageFront(mode), x: 0, y: 0 },
  ...(mode === 'closed' ? [] : [{ sprite: shade, x: INSIDE_LAMP.x, y: INSIDE_LAMP.y + 1 }]),
];
const bulb: SceneLayer = { sprite: bulbGlow, x: INSIDE_LAMP.x + 1, y: INSIDE_LAMP.y + 3, motion: twinkle(1700, 0.2, 0.75) };

const driveway = scene(
  'if4s-driveway',
  'Moon Tees from the driveway at night: the garage door up and lit inside, Deon at a folding table in the doorway, lawns either side, the moon above.',
  front('open'),
  [bulb, ...nightSky, ...lawnFlies],
);

/** String lights under the roof's edge: a bulb every fourth pixel, two strings out of step, so they chase. */
const lightString = (id: string, width: number, offset: number) =>
  spr(id, [Array.from({ length: width }, (_, x) => ((x + offset) % 4 === 0 ? 'y' : '.')).join('')]);
const lights: SceneLayer[] = [0, 2].map((k) => ({
  sprite: lightString(`if4s-lights-${String(k)}`, HOUSE.w + 4, k),
  x: HOUSE.x - 2,
  y: HOUSE.top,
  motion: twinkle(1100, k / 4, 0.3),
}));
const drivewayBusy = scene(
  'if4s-driveway-busy',
  'Moon Tees on a great night: string lights along the roof, a full rail of shirts and a stack of shirts on the table, Deon in the doorway.',
  front('busy'),
  [bulb, ...lights, ...nightSky.slice(0, 2), ...lawnFlies],
);

const drivewaySlow = scene(
  'if4s-driveway-slow',
  'Moon Tees on a slow night: the rail bare, the lamp inside burning low, nothing on the table, Deon waiting in the doorway.',
  front('slow'),
  [{ sprite: bulbDim, x: INSIDE_LAMP.x + 1, y: INSIDE_LAMP.y + 3, motion: twinkle(1300, 0.4, 0.35) }, ...nightSky, lawnFlies[0]],
);

const drivewayClosed = scene(
  'if4s-driveway-closed',
  'Moon Tees shut: the garage door rolled down and the lamp out, Deon standing at his table in front of it.',
  front('closed'),
  [nightSky[0], nightSky[2], { sprite: ifFirefly, x: 66, y: 42, motion: drift(6, 4200, 0.4) }],
);

/* ── the bench, close up ───────────────────────────────────────────────────────────────────────── */

const bench = scene(
  'if4s-bench',
  'The workbench close up under a lamp: a bare wooden top waiting for three things to be set on it.',
  [{ sprite: benchClose, x: 0, y: 0 }, { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y }],
  [
    { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
    { sprite: ifGoldMote, x: 66, y: 16, motion: drift(5, 3100, 0.2) },
    { sprite: ifGoldMote, x: 73, y: 19, motion: drift(4, 2700, 0.7) },
  ],
);

/* ── the school ────────────────────────────────────────────────────────────────────────────────── */

const schoolFrame = scene(
  'if4s-school',
  'A half-built school at night: a brick ground floor with lit windows, a timber top floor in scaffolding, a crane, and the city flag.',
  [{ sprite: ifStage, x: 0, y: 0 }, { sprite: school, x: 0, y: 0 }],
  [
    { sprite: spr('if4s-crane-light', ['4']), x: 22, y: 5, motion: twinkle(900, 0, 0.15) },
    { sprite: ifStar, x: 62, y: 7, motion: twinkle(2300, 0.3) },
    { sprite: ifStarBig, x: 70, y: 12, motion: twinkle(2700, 0.7, 0.3) },
    { sprite: ifFirefly, x: 47, y: 42, motion: drift(5, 3600, 0.2) },
    { sprite: ifFirefly, x: 74, y: 41, motion: drift(5, 4100, 0.65) },
  ],
);

/* ── IF1's ticket window, for one still ─────────────────────────────────────────────────────────── */

/**
 * The ticket window from lesson 1, kept on purpose: "if prices rise, those dollars buy less" points
 * back to lesson 1's movie tickets, so the same window, the same amber sticker and the same ten
 * tickets with one gone grey are the memory cue.
 */
const booth = scene(
  'if4s-booth',
  'The movie ticket window from lesson 1 under its marquee bulbs.',
  [{ sprite: ifStage, x: 0, y: 0 }, { sprite: boothFront, x: 0, y: 0 }],
  [
    { sprite: bulbs('if4s-booth-bulbs-a', 47, 0), x: 33, y: 11, motion: twinkle(900, 0, 0.35) },
    { sprite: bulbs('if4s-booth-bulbs-b', 47, 1), x: 33, y: 11, motion: twinkle(900, 0.5, 0.35) },
    { sprite: bulbs('if4s-booth-bulbs-c', 47, 2), x: 33, y: 13, motion: twinkle(900, 0.25, 0.35) },
    { sprite: ifStar, x: 12, y: 6, motion: twinkle(2300, 0.2) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 54, y: 33 } as const;
const PAYS: IfStamp[] = [pay1, pay2, pay3, pay4].map((sprite, k) => ({ sprite, x: 27, y: 50 - 2 * k }));
const TICKETS: IfStamp[] = Array.from({ length: 10 }, (_, k) => ({
  sprite: k === 9 ? ticketGhost : ticket,
  x: 38 + (k % 5) * 8,
  y: 37 + Math.floor(k / 5) * 5,
}));

const stills: Record<string, SceneArt> = {
  interest: still(
    'if4s-interest',
    'Sriyan holds his teal loan paper at the Moon Tees table. Beside him, four small gold coins are stacked on the driveway: his payments.',
    driveway,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: note, ...SRIYAN_HOLDS }, ...PAYS],
  ),
  payback: still(
    'if4s-payback',
    'Sriyan with empty hands beside his four small coins, and his big gold coin back on top of the stack.',
    driveway,
    [{ sprite: sriyan, ...SRIYAN_AT }, ...PAYS, { sprite: coinA, x: 27, y: 38 }],
  ),
  'booth-coin': still(
    'if4s-booth-coin',
    "At lesson 1's ticket window, an amber up arrow is stuck on the price board and one ticket has gone grey. Sriyan holds one small coin.",
    booth,
    [...TICKETS, { sprite: sticker, x: 53, y: 18 }, { sprite: sriyan, x: 10, y: 25 }, { sprite: coinDiv, x: 24, y: 35 }],
  ),
  dividend: still(
    'if4s-dividend',
    'On a busy night at Moon Tees, Sid holds his purple card, and a small gold coin lies on the driveway in front of him.',
    drivewayBusy,
    [{ sprite: sid, ...SID_AT }, { sprite: piece, ...SID_HOLDS }, { sprite: coinDiv, x: 49, y: 48 }],
  ),
  'paid-first': still(
    'if4s-paid-first',
    "Moon Tees is shut. A gold coin lies at Sriyan's feet as he holds his loan paper; Sid holds only the grey outline of his card.",
    drivewayClosed,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: note, ...SRIYAN_HOLDS }, { sprite: coinC, x: 24, y: 47 }, { sprite: sid, ...SID_AT }, { sprite: pieceGhost, ...SID_HOLDS }],
  ),
  three: still(
    'if4s-three',
    'Sriyan with his teal loan paper and Sid with his purple card stand on either side of Deon at the Moon Tees table, under the moon.',
    driveway,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: note, ...SRIYAN_HOLDS }, { sprite: sid, ...SID_AT }, { sprite: piece, ...SID_HOLDS }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if4',
  width: 80,
  height: 60,
  frames: {
    garage,
    driveway,
    'driveway-busy': drivewayBusy,
    'driveway-slow': drivewaySlow,
    'driveway-closed': drivewayClosed,
    bench,
    school: schoolFrame,
  },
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
    'coin-c': coinC,
    note,
    piece,
    'piece-ghost': pieceGhost,
    'pay-1': pay1,
    'pay-2': pay2,
    'pay-3': pay3,
    'pay-4': pay4,
    'coin-div': coinDiv,
    'printer-old': printerOld,
    'printer-ghost': printerGhost,
    'printer-new': printerNew,
    smoke,
    orders,
    glint,
    'bank-mini': bankMini,
    'note-big': noteBig,
    'note-big-dim': noteBigDim,
    'piece-big': pieceBig,
    'piece-big-dim': pieceBigDim,
    'up-s': upS,
    'up-m': upM,
    'down-m': downM,
    'up-l': upL,
    'down-l': downL,
  },
  // Back to front. Money lies over the hand that gives it and the paper it buys; the smoke, a glint
  // and Atlas are light and air over everything.
  order: [
    'printer-old',
    'printer-new',
    'orders',
    'sriyan',
    'sid',
    'bank-mini',
    'note-big',
    'piece-big',
    'note',
    'piece',
    'pay-1',
    'pay-2',
    'pay-3',
    'pay-4',
    'coin-div',
    'coin-a',
    'coin-b',
    'coin-c',
    'up-s',
    'up-m',
    'down-m',
    'up-l',
    'down-l',
    'smoke',
    'glint',
    'atlas',
  ],
};


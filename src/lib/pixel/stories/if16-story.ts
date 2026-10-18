/**
 * IF16's story art ("Slow times on Elm Street"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. Moon Tees has moved from Deon's garage (IF4) to a
 * shop on Elm Street, between a bakery and a bike shop, on the IF opener's moonlit night.
 *
 *   street-busy     Elm Street on a busy night: every window lit and curtained, steam from the bakery's
 *                   chimney, bread in its window, a bike in the bike shop's, Moon Tees' marquee bulbs warm.
 *                   Beat 1, screens 2, 3, 6.
 *   street-slow     the same street gone slow: windows and facades dimmed, no steam, Moon Tees' bulbs
 *                   and name burning low, unsold shirts on the counter, Deon worried. Beats 2 and 3, screen 3.
 *   street-quiet    darker still: the bakery dark but for one candle upstairs, Moon Tees' bulbs nearly
 *                   out, the bike shop boarded up. Beat 4 and screen 3's trough.
 *   street-back     lights back on at the bakery and Moon Tees, a shirt gone from the rail; the bike shop
 *                   is still boarded (it did not come back). Beat 5, screen 10, the takeaway.
 *   street-mixed    screen 4's question only: the bakery and the bike shop busy, Moon Tees alone slow.
 *   board-timeline  the chalkboard on Moon Tees' back wall with a chalk time line (screen 5).
 *   board-bars      the same board with a chalk baseline the toggle strip stands on (screen 7, 11).
 *   board-two       the board split down the middle: stocks left, economy right (screens 8, 12).
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen 13's
 * question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): the left spot (7, 23),
 * the right spot (59, 23), Deon drawn INTO every street frame at DEON_AT (33, 22), pixel Atlas at (34, 5)
 * in the open sky. A held bag rests just outside a hand, never on a body: (21, 33) and (54, 33).
 *
 * COMPOSED FROM THE KIT (if-kit*.ts), the shared cast, IF1's props and IF4's moon and shirt, all imported
 * read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under
 * 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { grid, put, rowsOf, spr } from './if1-props';
import { smallMoon } from './if4-places';
import {
  arrowE,
  arrowS,
  arrowSUp,
  atlas,
  bagA,
  bagAWalk,
  bagB,
  bagBWalk,
  barR1,
  barR2,
  barX,
  calendar,
  dropQ,
  glint,
  hireA,
  hireB,
  hireM,
  shirt,
  shopperA,
  shopperAWalk,
  shopperB,
  shopperBWalk,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  star,
  topE,
  topS,
  worthBar,
} from './if16-props';
import { BAKERY_UPPER, boardBase, BULBS, CHIMNEY, chalkLine, streetFront, type BoardKind, type StreetMode } from './if16-places';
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
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], [...frame.layers]);

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── Elm Street ───────────────────────────────────────────────────────────────────────────────── */

/**
 * Moon Tees' marquee bulbs down both pillars, one string per phase (every other bulb), so two strings out
 * of step chase. `only` lights just those bulbs (counted down the left pillar, then the right).
 */
const bulbString = (id: string, ink: string, parity: number, only?: readonly number[]) =>
  spr(id, Array.from({ length: (BULBS.n - 1) * 3 + 1 }, (_, y) => {
    const k = y / 3;
    const row = '.'.repeat(BULBS.x1 - BULBS.x0 + 1).split('');
    if (!Number.isInteger(k)) return row.join('');
    [0, 1].forEach((side) => {
      const index = side * BULBS.n + k;
      if (only ? only.includes(index) : (k + side) % 2 === parity) row[side ? row.length - 1 : 0] = ink;
    });
    return row.join('');
  }));
const bulbsLit: SceneLayer[] = [0, 1].map((p) => ({ sprite: bulbString(`if16s-bulbs-${String(p)}`, 'y', p), x: BULBS.x0, y: BULBS.y, motion: twinkle(1700, p / 2, 0.75) }));
const bulbsDim: SceneLayer[] = [0, 1].map((p) => ({ sprite: bulbString(`if16s-bulbs-dim-${String(p)}`, '3', p), x: BULBS.x0, y: BULBS.y, motion: twinkle(1300, p / 2 + 0.1, 0.35) }));
const bulbsLast: SceneLayer = { sprite: bulbString('if16s-bulbs-last', '2', 0, [1, 10]), x: BULBS.x0, y: BULBS.y, motion: twinkle(1500, 0.3, 0.3) };

/** The bakery's ovens: two soft puffs of steam rising from its chimney, out of step. */
const puff = spr('if16s-steam', ['.X', 'XX']);
const steam: SceneLayer[] = [
  { sprite: puff, x: CHIMNEY.x + 1, y: CHIMNEY.y - 5, motion: rise(3, 2600, 0) },
  { sprite: puff, x: CHIMNEY.x + 2, y: CHIMNEY.y - 4, motion: rise(3, 2600, 0.5) },
];
/** A lamp in the bakery's upstairs room: a soft hot spot on the glass that breathes. */
const lampUp: SceneLayer = { sprite: spr('if16s-lamp-up', ['55', '5.']), x: BAKERY_UPPER.x + 2, y: BAKERY_UPPER.y, motion: twinkle(1900, 0.3, 0.45) };
/**
 * The last light on a quiet night: a candle burning in the bakery's dark upstairs window, its slim
 * flame leaning and dimming (IF1's ember read as a plus at rest, so this one is a flame on a wick).
 */
const CANDLE = ['.4.', '.5.', '.w.', 'xwX'];
const candle = spr('if16s-candle', CANDLE, { frames: [CANDLE, ['4..', '.5.', '.w.', 'xwX'], ['.4.', '.4.', '.w.', 'xwX'], ['..4', '.5.', '.w.', 'xwX']], frameMs: 260 });
/** In the left pane, between its tied-back curtain and the mullion. */
const emberUp: SceneLayer = { sprite: candle, x: BAKERY_UPPER.x + 2, y: BAKERY_UPPER.y + 2 };
const sky: SceneLayer[] = [
  { sprite: ifStar, x: 27, y: 7, motion: twinkle(2300, 0.1) },
  { sprite: ifStarBig, x: 50, y: 4, motion: twinkle(2700, 0.5, 0.3) },
];

const street = (mode: StreetMode, label: string, layers: SceneLayer[]): SceneArt =>
  scene(`if16s-street-${mode}`, label, [{ sprite: ifStage, x: 0, y: 0 }, { sprite: smallMoon, x: 0, y: 0 }, { sprite: streetFront(mode), x: 0, y: 0 }], layers);

const streetBusy = street(
  'busy',
  'Elm Street on a busy night: a bakery with bread in its lit window, Moon Tees with Deon at the counter under warm bulbs, and a bike shop with a bike in its window.',
  [...sky, ...bulbsLit, ...steam, lampUp],
);
const streetSlow = street(
  'slow',
  'Elm Street gone slow: the bakery and bike shop windows dim and empty, Moon Tees lit low, unsold shirts on its counter, Deon worried.',
  [sky[1], ...bulbsDim],
);
const streetQuiet = street(
  'quiet',
  'Elm Street at its quietest: the bakery dark but for one candle upstairs, Moon Tees nearly dark, the bike shop boarded up.',
  [sky[0], bulbsLast, emberUp],
);
const streetBack = street(
  'back',
  'Elm Street lit again: bread in the bakery window, Moon Tees bright under its bulbs, while the bike shop stays boarded up.',
  [...sky, ...bulbsLit, ...steam, lampUp],
);
const streetMixed = street(
  'mixed',
  'Elm Street at night: the bakery and the bike shop lit and busy, while Moon Tees alone is lit low with unsold shirts on its counter.',
  [...sky, ...bulbsDim, ...steam, lampUp],
);

/* ── the chalkboard ──────────────────────────────────────────────────────────────────────────── */

/** Chalk dust drifting up off the board: two motes, kept out of the top band where Atlas floats. */
const mote = spr('if16s-dust', ['x']);
const dust: SceneLayer[] = [
  { sprite: mote, x: 35, y: 49, motion: rise(4, 3100, 0.2) },
  { sprite: mote, x: 70, y: 48, motion: rise(5, 3700, 0.7) },
];
const board = (kind: BoardKind, label: string): SceneArt => scene(`if16s-board-${kind}`, label, [{ sprite: boardBase(kind), x: 0, y: 0 }], dust);

const boardTimeline = board('timeline', "The chalkboard on Moon Tees' back wall, with a long chalk time line across it and three small ticks.");
const boardBars = board('bars', "The chalkboard on Moon Tees' back wall, with a chalk line along the bottom for a bar to stand on.");
const boardTwo = board('two', "The chalkboard on Moon Tees' back wall, split down the middle by a dashed chalk line.");
const boardPlain = board('plain', "The chalkboard on Moon Tees' back wall, wiped clean.");

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const LEFT = { x: 7, y: 23 } as const;
const RIGHT = { x: 59, y: 23 } as const;
const BAG_L = { x: 21, y: 33 } as const;
const BAG_R = { x: 54, y: 33 } as const;
const S = (sprite: IfStamp['sprite'], at: { x: number; y: number }): IfStamp => ({ sprite, x: at.x, y: at.y });

/**
 * Ten workers on two chalk lines, five and five, one in ten without a job (late 2009). Three skin tones
 * with their hair, the same teal work shirt; the tenth is the same figure as an empty grey outline (IF1's
 * ghost ticket idea: a dashed outline read as scattered dots at this size). Two rows of five are countable at a glance and twice the size of one row of ten.
 */
const WORKER = [
  '..HHH..',
  '.HHHHH.',
  '.HCCCU.',
  '..CCU..',
  '.TTTTt.',
  'TTTTTTt',
  'TTTTTtt',
  'C.TTt.U',
  '..DDD..',
  '..D.D..',
  '..D.D..',
  '.aa.aa.',
];
const TONES = [{}, { C: 'J', U: 'z' }, { C: 'S', U: 'M', H: 'o' }] as const;
const workerOf = (k: number) => spr(`if16s-worker-${String(k % 3)}`, WORKER.map((r) => [...r].map((c) => (TONES[k % 3] as Record<string, string>)[c] ?? c).join('')));
const workerGhost = spr('if16s-worker-ghost', WORKER.map((r, y) => [...r].map((c, x) => {
  if (c === '.') return '.';
  const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => (WORKER[y + dy]?.[x + dx] ?? '.') === '.');
  return edge ? 'X' : '.';
}).join('')));
const LINES_Y = [24, 44] as const;
const ground = chalkLine('if16s-ground', [[10, LINES_Y[0]], [69, LINES_Y[0]]]);
const ground2 = chalkLine('if16s-ground-2', [[10, LINES_Y[1]], [69, LINES_Y[1]]]);
const workers: IfStamp[] = Array.from({ length: 10 }, (_, k) => ({
  sprite: k === 9 ? workerGhost : workerOf(k),
  x: 13 + (k % 5) * 11,
  y: LINES_Y[Math.floor(k / 5)] - WORKER.length,
}));

/** The business cycle in one chalk line: climb 23, drop 8, climb 27, drop 6. No two parts alike, and the
 * second low is no higher than the first (no "each low is higher" rule is drawn). A faint time axis. */
const cycle = chalkLine('if16s-cycle', [[6, 34], [29, 13], [37, 38], [64, 15], [70, 38]]);
const axis = spr('if16s-axis', Array.from({ length: H }, (_, y) => (y === 44 ? `${'.'.repeat(6)}${'X'.repeat(68)}${'.'.repeat(6)}` : '.'.repeat(W))));

/** Since 1945, about 10.3 months against 64.2 (NBER), to scale: 9 px of amber over 56 px of green. */
const avgAmber = spr('if16s-avg-r', ['4'.repeat(9), ...Array.from({ length: 4 }, () => `${'4'.repeat(8)}3`), 'g'.repeat(9)]);
const avgGreen = spr('if16s-avg-x', ['m'.repeat(56), ...Array.from({ length: 4 }, () => 'N'.repeat(56)), 'n'.repeat(56)]);
const startLine = spr('if16s-start', Array.from({ length: 24 }, (_, y) => (y % 3 === 2 ? '.' : 'x')));

/**
 * Buyers look ahead: a dim chalk shop now, a long chalk arrow, the same shop bright later with a gold
 * coin over it. Each shop is a storefront (a flat roof, a scalloped awning, a window and a door) so it
 * reads as a shop, not a box.
 */
const SHOP = [
  'XXXXXXXXXXXXX',
  'X...........X',
  'XXXXXXXXXXXXX',
  '.X.X.X.X.X.X.',
  'X...........X',
  'X.XXXX..XXX.X',
  'X.X..X..X.X.X',
  'X.XXXX..X.X.X',
  'X.......X.X.X',
  'XXXXXXXXXXXXX',
];
const shopDim = spr('if16s-shop-dim', SHOP);
const shopLit = spr('if16s-shop-lit', SHOP.map((r, y) => [...r].map((c, x) => {
  if (c === 'X') return y === 2 || y === 3 ? 'y' : 'w';
  if ((y === 6 && x >= 3 && x <= 4) || (y >= 6 && y <= 8 && x === 9)) return 'o';
  return '.';
}).join('')));
const lookArrow = chalkLine('if16s-look-arrow', [[25, 33], [50, 33], [47, 30], [50, 33], [47, 36]], false);
/** The earnings buyers look ahead to: IF1's one-sum coin (6x6) in a ring of short gold rays. */
const coinBig = spr('if16s-coin-big', ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.']);
const coinRays = spr('if16s-coin-rays', ['....y....', '.y.....y.', '.........', '.........', 'y.......y', '.........', '.........', '.y.....y.', '....y....']);

/** The long climb after 1929: a dashed old high, a steep drop, a long bumpy way back up, 20 year ticks. */
const oldHigh = spr('if16s-old-high', Array.from({ length: H }, (_, y) => (y === 13 ? Array.from({ length: W }, (_, x) => (x >= 6 && x <= 74 && x % 2 === 0 ? 'x' : '.')).join('') : '.'.repeat(W))));
const climb = chalkLine('if16s-climb', [[6, 13], [9, 40], [13, 43], [17, 37], [22, 41], [29, 33], [33, 36], [41, 28], [46, 31], [54, 23], [58, 26], [66, 18], [74, 13]]);
const years = (() => {
  const g = grid(W, H);
  for (let k = 0; k < 20; k++) {
    const x = 7 + Math.round((k * 67) / 19);
    put(g, x, 47, 'X');
    if (k % 5 === 0) put(g, x, 48, 'X');
  }
  return spr('if16s-years', rowsOf(g));
})();

const stills: Record<string, SceneArt> = {
  econ: still(
    'if16s-econ',
    'Elm Street on a busy night: shoppers with bags at the bakery and the bike shop, hiring signs in their windows, Deon at the Moon Tees counter.',
    streetBusy,
    [S(hireA, { x: 12, y: 16 }), S(hireB, { x: 64, y: 16 }), S(shopperA, LEFT), S(shopperB, RIGHT), S(bagA, BAG_L), S(bagB, BAG_R)],
  ),
  recession: still('if16s-recession', 'Elm Street gone slow: no shoppers, dim windows, unsold shirts piled on the Moon Tees counter.', streetSlow, []),
  'ten-workers': still(
    'if16s-ten-workers',
    'On the chalkboard, ten little workers in two rows of five. Nine are bright; the tenth is an empty grey outline.',
    boardPlain,
    [S(ground, { x: 0, y: 0 }), S(ground2, { x: 0, y: 0 }), ...workers],
  ),
  'cycle-line': still(
    'if16s-cycle-line',
    'A chalk line on the board climbs for a long way, drops for a short way, then climbs again, each part a different length.',
    boardPlain,
    [S(axis, { x: 0, y: 0 }), S(cycle, { x: 0, y: 0 })],
  ),
  averages: still(
    'if16s-averages',
    'On the chalkboard, a short amber bar above a long green bar about six times longer.',
    boardPlain,
    [S(startLine, { x: 9, y: 15 }), S(avgAmber, { x: 10, y: 19 }), S(avgGreen, { x: 10, y: 31 })],
  ),
  bear: still(
    'if16s-bear',
    'On the chalkboard, a purple bar a fifth shorter than the dashed outline of its old high.',
    boardBars,
    [S(worthBar('if16s-bear-bar', 10, 25, 20), { x: 42, y: 21 })],
  ),
  bull: still(
    'if16s-bull',
    'On the chalkboard, the purple bar has grown back, still a little under the dashed outline of its old high.',
    boardBars,
    [S(worthBar('if16s-bull-bar', 10, 25, 24), { x: 42, y: 21 })],
  ),
  'look-ahead': still(
    'if16s-look-ahead',
    'On the chalkboard, a chalk arrow points from a dim little shop to a bright shop with a gold coin over it.',
    boardPlain,
    [S(shopDim, { x: 8, y: 29 }), S(lookArrow, { x: 0, y: 0 }), S(shopLit, { x: 56, y: 29 }), S(coinRays, { x: 58, y: 15 }), S(coinBig, { x: 60, y: 17 })],
  ),
  'long-climb': still(
    'if16s-long-climb',
    'On the chalkboard, a chalk line drops far below a dashed line, then takes a long, bumpy way back up to it.',
    boardPlain,
    [S(oldHigh, { x: 0, y: 0 }), S(years, { x: 0, y: 0 }), S(climb, { x: 0, y: 0 })],
  ),
  'elm-again': still(
    'if16s-elm-again',
    'Elm Street busy again at night, Sriyan and Sid on either side of Deon at the Moon Tees counter, a hiring sign in his shop.',
    streetBack,
    [S(hireA, { x: 12, y: 16 }), S(hireM, { x: 49, y: 21 }), S(sriyan, LEFT), S(sid, RIGHT)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const frames = {
  'street-busy': streetBusy,
  'street-slow': streetSlow,
  'street-quiet': streetQuiet,
  'street-back': streetBack,
  'street-mixed': streetMixed,
  'board-timeline': boardTimeline,
  'board-bars': boardBars,
  'board-two': boardTwo,
};

export const story: StoryArt = {
  id: 'if16',
  width: 80,
  height: 60,
  frames,
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'shopper-a': shopperA,
    'shopper-a-walk': shopperAWalk,
    'shopper-b': shopperB,
    'shopper-b-walk': shopperBWalk,
    'bag-a': bagA,
    'bag-a-walk': bagAWalk,
    'bag-b': bagB,
    'bag-b-walk': bagBWalk,
    'hire-a': hireA,
    'hire-b': hireB,
    'hire-m': hireM,
    shirt,
    calendar,
    glint,
    'bar-r1': barR1,
    'bar-x': barX,
    'bar-r2': barR2,
    star,
    'top-s': topS,
    'top-e': topE,
    'arrow-s': arrowS,
    'arrow-e': arrowE,
    'arrow-s-up': arrowSUp,
    'drop-q': dropQ,
  },
  // Back to front. Signs hang behind whoever stands below them, bags in front of the hand that holds
  // them, the chalk marks over the board, and a glint and Atlas are light and air over everything.
  order: [
    'calendar',
    'hire-a',
    'hire-b',
    'hire-m',
    'shirt',
    'shopper-a',
    'shopper-b',
    'sriyan',
    'sid',
    'bag-a',
    'bag-b',
    'bar-r1',
    'bar-x',
    'bar-r2',
    'star',
    'top-s',
    'top-e',
    'arrow-s',
    'arrow-s-up',
    'arrow-e',
    'drop-q',
    'glint',
    'atlas',
  ],
};

/**
 * The props of PF1's story ("Payday at Moon Tees"), drawn in the shared story style: STORY_PALETTE keys
 * (IF1's, so the cast from ./cast stamps beside them with no clash), light from the upper left, outlines in
 * the deep steps (never a K outline on the dark canvas; K and k are fills only). pf1-places.ts draws the
 * three places and pf1-story.ts composes both into frames and stills.
 *
 * THE CAST is ./cast, unchanged: Sriyan (teal hoodie, glasses, on the left, facing right), Sid (orchid
 * hoodie, curls, on the right, facing left), Deon (drawn INTO the shop frame behind the counter) and pixel
 * Atlas (story and toggle cards only). A held thing rests just OUTSIDE a hand, edge to edge, so no prop ever
 * overlaps a body: Sriyan's at (x + 14, y + 10), Sid's 6-wide at (x - 6, y + 10), 8-wide at (x - 8, y + 10).
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card or words in the caption.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { glint as if1Glint, spr } from './if1-props';

export { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** A week's pay as one big coin, 6x6: the shape IF4's friends hand each other (one coin is one sum). */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
/** Sriyan's pay, Sid's pay, the coin Deon hands Sid in the toggle, and the coin that pays the flat tire. */
export const coinSri = spr('pf1s-coin-sri', COIN);
export const coinSid = spr('pf1s-coin-sid', COIN);
export const coinPay = spr('pf1s-coin-pay', COIN);
export const coinFix = spr('pf1s-coin-fix', COIN);
/** The coin Sriyan lends, carried in his walking hand: two identical frames give it his walk clock (IF1's bill-walk). */
export const coinLoan = spr('pf1s-coin-loan', COIN);
export const coinLoanWalk = spr('pf1s-coin-loan-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });

/**
 * The money Sid needs and does not have, 6x6: IF10's missing pay (if10-props coinGone), the coin's shape as
 * an empty hole, four short white dashes round a disc of night wall (j). It rests over the door frame, the
 * shop's siding and the house's downpipe, where a bare grey dashed ring vanished (IF10 found the same): the
 * dark disc is what separates it from everything behind.
 */
export const coinNeed = spr('pf1s-coin-need', ['.jwwj.', 'jjjjjj', 'wjjjjw', 'wjjjjw', 'jjjjjj', '.jwwj.']);

/** One small coin per job on the table (spend, save, invest), 4x4: the PF kit's coin. */
const SMALL = ['.OO.', 'OyGO', 'OGgO', '.OO.'];
export const coinSpend = spr('pf1s-coin-spend', SMALL);
export const coinSave = spr('pf1s-coin-save', SMALL);
export const coinInvest = spr('pf1s-coin-invest', SMALL);
/**
 * What Sid has left after paying for the fix himself ("Money saved"): a small coin in the hand his big one
 * left, so the picture agrees with the "Left $10" label instead of ending empty-handed. Held at (x - 4, y + 11).
 */
export const coinLeft = spr('pf1s-coin-left', SMALL);

/* ── what Sid buys, and what breaks ────────────────────────────────────────────────────────────── */

/**
 * New headphones, 8x7: a white band lit on its upper left over two bright blue ear cups shaded below (blue is
 * nobody's colour in the cast, so they read as a new thing, not part of a hoodie). Held by Sid at (x - 8, y + 10).
 */
export const headphones = spr('pf1s-headphones', [
  '..wwwx..',
  '.w....x.',
  'w......x',
  'BB....BB',
  'BB....Bb',
  'Bb....bb',
  'bb....bb',
]);

/**
 * Sid's bike, 16x10, side on, front wheel on the right toward him: dark tires lit on their upper left
 * around grey hubs, a blue frame (top tube, seat tube, down tube, stays, fork) lit on its top edges, a dark
 * saddle and grey bars. The tires touch the bottom row, so at y 34 they stand on the floor line (row 44).
 */
type Px = readonly [x: number, y: number, ch: string];
const RING: readonly (readonly [number, number])[] = [
  [-1, -3], [0, -3], [1, -3], [-2, -2], [2, -2], [-3, -1], [3, -1], [-3, 0], [3, 0], [-3, 1], [3, 1], [-2, 2], [2, 2], [-1, 3], [0, 3], [1, 3],
];
/** A tire round a hub: the upper-left arc catches the light (D), the rest is rubber (k). */
const tire = (cx: number, cy: number): Px[] => [
  ...RING.map(([dx, dy]): Px => [cx + dx, cy + dy, dx + dy < -1 ? 'D' : 'k']),
  [cx, cy, 'X'],
];
const FRAME: Px[] = [
  // saddle and bars
  [4, 1, 'X'], [5, 1, 'D'], [6, 1, 'D'], [10, 0, 'x'], [11, 0, 'X'], [12, 0, 'D'], [11, 1, 'D'],
  // top tube, lit along its top
  [5, 2, 'b'], [6, 2, 'B'], [7, 2, 'B'], [8, 2, 'B'], [9, 2, 'B'], [10, 2, 'B'], [11, 2, 'b'],
  // seat tube down to the cranks
  [6, 3, 'B'], [6, 4, 'B'], [7, 5, 'b'], [7, 6, 'B'],
  // down tube from the head to the cranks
  [10, 3, 'B'], [9, 4, 'B'], [9, 5, 'b'], [8, 6, 'b'],
  // seat stay and chain stay to the back hub
  [4, 3, 'b'], [4, 4, 'b'], [4, 5, 'b'], [5, 6, 'b'], [6, 6, 'b'],
  // fork
  [11, 3, 'B'], [12, 4, 'b'], [12, 5, 'b'],
  // cranks and pedal
  [7, 7, 'X'], [8, 8, 'D'],
];
const paint = (pxs: readonly Px[]): string[] => {
  const g = Array.from({ length: 10 }, () => new Array<string>(16).fill('.'));
  for (const [x, y, ch] of pxs) if (g[y] && x >= 0 && x < 16) g[y][x] = ch;
  return g.map((r) => r.join(''));
};
export const bike = spr('pf1s-bike', paint([...tire(3, 6), ...tire(12, 6), ...FRAME]));

/**
 * The same bike with the front tire flat: the rim sinks a row and the tire spreads into a wide squashed
 * foot on the ground, and the fork reaches down to the lower hub. The `ghost` twin of `bike`, so the change
 * is one crossfade in place, never two bikes.
 */
const FLAT_FRONT: Px[] = [
  [11, 4, 'D'], [12, 4, 'k'], [13, 4, 'k'], [10, 5, 'D'], [14, 5, 'k'], [9, 6, 'D'], [15, 6, 'k'], [9, 7, 'k'], [15, 7, 'k'],
  [9, 8, 'k'], [10, 8, 'k'], [14, 8, 'k'], [15, 8, 'k'], [8, 9, 'k'], [9, 9, 'k'], [10, 9, 'k'], [11, 9, 'k'], [12, 9, 'k'], [13, 9, 'k'], [14, 9, 'k'], [15, 9, 'k'],
  [12, 7, 'X'], [12, 6, 'b'],
];
export const bikeFlat = spr('pf1s-bike-flat', paint([...tire(3, 6), ...FRAME, ...FLAT_FRONT]));
/**
 * The same flat bike as its own actor whose ghost is the FULL bike, for the "same flat tire" toggle: the
 * flat tire fills only after Sid's coin has gone (cause, then effect; toggle.ts), which `bike` (full, ghosting
 * to flat) cannot do, since a toggle state can only turn a ghost on at a time, not off.
 */
export const bikeFix: PixelSprite = { ...bikeFlat, id: 'pf1s-bike-fix', name: 'pf1s-bike-fix' };

/** A puff of air from the tire: an EFFECT (its still is empty), so nothing is left once it has popped. */
export const pop = spr('pf1s-pop', ['.....', '.....', '.....', '.....', '.....'], {
  frames: [
    ['.....', '.....', '..w..', '.....', '.....'],
    ['.....', '.x.x.', '..w..', '.x.x.', '.....'],
    ['x...x', '..x..', '.x.x.', '..x..', 'x...x'],
    ['x...x', '.....', '.....', '.....', 'x...x'],
  ],
  frameMs: 130,
});

/** A one-shot glint (IF1's: an empty still, so it leaves nothing behind). */
export const glint: PixelSprite = { ...if1Glint, id: 'pf1s-glint', name: 'pf1s-glint' };

/* ── the table's things (frame art, stamped by pf1-places.ts) ──────────────────────────────────── */

/**
 * The invest pot, 9x7, and its sprout, 6x6, a separate swaying layer. The pot is the PF kit's terracotta
 * (fire ramp 1 to 4) and the sprout grows from its RIGHT side, so the coin dropped in on the left never
 * covers a leaf.
 */
export const investPot = spr('pf1s-invest-pot', [
  '.kkkkkkk.',
  '144333321',
  '122222221',
  '.1433321.',
  '.1333321.',
  '.1332221.',
  '..11111..',
]);
export const SPROUT_ROWS = ['.NN..N', 'mNNnNN', '.mNnN.', '...n..', '...n..', '...n..'];
export const sprout = spr('pf1s-sprout', SPROUT_ROWS, {
  frames: [
    SPROUT_ROWS,
    ['..NN.N', '.mNNNN', '.mNnN.', '...n..', '...n..', '...n..'],
    SPROUT_ROWS,
    ['NN..N.', 'mNNnN.', '.mNnN.', '...n..', '...n..', '...n..'],
  ],
  frameMs: 600,
});

/**
 * For the "saving or investing" still: what invested money can do, up in green and down in amber (never
 * red, CONSTITUTION 5 colours), as 5x4 chevrons (a caret up, a caret down), lit on the left arm: at 5x5
 * a block arrow's head and stem merge, and both read as plus signs at phone size. Sizes are equal and stand
 * for no amount.
 */
export const arrowUp = spr('pf1s-arrow-up', ['..N..', '.NNn.', 'NN.nn', 'N...n']);
export const arrowDown = spr('pf1s-arrow-down', ['4...g', '44.gg', '.44g.', '..4..']);

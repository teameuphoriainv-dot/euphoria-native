/**
 * IF14's story art ("Paying for later", the short lesson right after IF13's "Moon Tees' great year"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw.
 * Back in IF13's world, on the IF opener's moonlit night.
 *
 *   garage    IF4's (through IF13), the same object: inside Moon Tees, Deon behind his bench. Story beat
 *             1 recalls IF13's beat 3 there (the kept coins, the second printer's dashed outline).
 *   driveway  IF4's ordinary night (through IF13). Story beat 2: Sriyan and Sid walk up.
 *   boards    IF13's felt boards, the same object and the same split: the LEFT board is one share's
 *             price in coins, the RIGHT board what that share brings in a year (IF13: the cash it pays;
 *             here: the profit it makes). Screen 2's toggle, practice 1, and two stills.
 *   bench     IF4's close up of the workbench (through IF5). Story beat 3 (the two companies), screen
 *             3's toggle (many growth stocks and many value stocks), practice 2 and 3, the takeaway.
 *
 * FIGURES DRAWN INTO THE FRAMES (no actor or label may touch them): Deon, at IF4's DEON_AT (33, 22), in
 * garage and driveway. The boards and the bench draw no one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan at (7, 23) holding at (21, 33); Sid at (59,
 * 23) holding at (54, 33); pixel Atlas indoors at (21, 6), outdoors at (62, 5), on the bench at (40, 8).
 * On the boards, the price counts in from (11, 9) and the profit from (49, 9), 5 to a row (IF13's grid);
 * the hoped-for profit lies under the lit coin at (49, 14). On the bench (top row 36): the two company
 * cards at (14, 24) and (56, 24); cards A and B at (18, 24) and (52, 24); the growth block at (8, 25)
 * with its arrows at (29, 25), the value block at (44, 25) with its down arrow at (65, 25) and its short
 * up arrow standing on the bench at (65, 31). Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene.
 * A still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF4's, IF5's and IF13's art and this lesson's props, all
 * imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs
 * stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt } from '../scenes/types';
import type { PixelSprite } from '../types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { note, piece, printerGhost, printerNew } from './if4-props';
import { downLong, downShort } from './if5-props';
import { story as if5 } from './if5-story';
import { coinS, coinSGhost, noteWalk, pieceWalk, stackKeep, stackPay } from './if13-props';
import { story as if13 } from './if13-story';
import { ask, bakeryCard, cardA, cardB, coinP, gameCard, growthBlock, later, upLong, upShort, valueBlock } from './if14-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps]),
  layers: [...frame.layers],
});

/** One frame of another lesson's art, by its id there. A missing one is an authoring error, so it fails loudly. */
function frameOf(art: StoryArt, id: string): SceneArt {
  const frame = art.frames[id];
  if (!frame) throw new Error(`if14 story: ${art.id} has no frame "${id}"`);
  return frame;
}

/* ── frames: IF13's and IF5's, the same objects (same ids, so the compile caches are shared) ───── */

const garage = frameOf(if13, 'garage');
const driveway = frameOf(if13, 'driveway');
const boards = frameOf(if13, 'boards');
const bench = frameOf(if5, 'bench');

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

/** n copies of a 3x4 sprite laid out exactly as StoryStage lays out a count (story.ts copyAt): 5 to a row, gap 1. */
const count = (sprite: PixelSprite, at: { x: number; y: number }, n: number, from = 0): IfStamp[] =>
  Array.from({ length: n }, (_, j) => {
    const k = j + from;
    return { sprite, x: at.x + (k % 5) * 4, y: at.y + Math.floor(k / 5) * 5 };
  });
/**
 * The boards' grids (IF13's SHARES_AT and COINS_AT). The hoped-for profit lies under the lit coin at (49, 14), the
 * grid's second and third rows, so `hopes` draws its grey rings as copies 5 to 14 of the profit grid.
 */
const PRICE_AT = { x: 11, y: 9 } as const;
const PROFIT_AT = { x: 49, y: 9 } as const;
/** The two blocks on the bench. */
const GROWTH_AT = { x: 8, y: 25 } as const;
const VALUE_AT = { x: 44, y: 25 } as const;

const stills: Record<string, SceneArt> = {
  // The growth stock's price beside its profit: 25 coins for 1 (screen 2's "Growth stocks and value stocks").
  pricey: still(
    'if14s-pricey',
    'On the left felt board, 25 small gold coins: the price of one share. On the right board, 1 coin: the profit it makes in a year.',
    boards,
    [...count(coinS, PRICE_AT, 25), ...count(coinP, PROFIT_AT, 1)],
  ),
  // The hoped-for profit did not come and the price fell: IF13's grey outlines on both boards (screen 2's
  // "Sid's answer, and the catch" card).
  hopes: still(
    'if14s-hopes',
    'Most of the 25 price coins on the left board are grey outlines now. On the right, 1 coin, and the hoped-for coins below it are grey outlines too.',
    boards,
    [
      ...count(coinS, PRICE_AT, 10),
      ...count(coinSGhost, PRICE_AT, 15, 10),
      ...count(coinP, PROFIT_AT, 1),
      ...count(coinSGhost, PROFIT_AT, 10, 5),
    ],
  ),
  // Nobody knows which leads next (screen 3's takeaway): both blocks, a question mark over each.
  turns: still(
    'if14s-turns',
    'Two blocks of small company tiles on the workbench, cool colours on the left and warm ones on the right, with a white question mark over each.',
    bench,
    [
      { sprite: growthBlock, ...GROWTH_AT },
      { sprite: valueBlock, ...VALUE_AT },
      { sprite: ask, x: GROWTH_AT.x + 8, y: 17 },
      { sprite: ask, x: VALUE_AT.x + 8, y: 17 },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if14',
  width: W,
  height: H,
  frames: { garage, driveway, boards, bench },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    note,
    'note-walk': noteWalk,
    piece,
    'piece-walk': pieceWalk,
    'printer-new': printerNew,
    'printer-ghost': printerGhost,
    'stack-keep': stackKeep,
    'stack-pay': stackPay,
    'coin-s': coinS,
    'coin-p': coinP,
    later,
    'game-card': gameCard,
    'bakery-card': bakeryCard,
    'card-a': cardA,
    'card-b': cardB,
    growth: growthBlock,
    value: valueBlock,
    'down-long': downLong,
    'down-short': downShort,
    'up-long': upLong,
    'up-short': upShort,
  },
  // Back to front. The printers behind the bench things; the friends behind what they hold; cards and coins;
  // the arrows over the blocks; Atlas is air over everything.
  order: [
    'printer-new',
    'printer-ghost',
    'sriyan',
    'sid',
    'note',
    'piece',
    'stack-keep',
    'stack-pay',
    'coin-s',
    'coin-p',
    'later',
    'game-card',
    'bakery-card',
    'card-a',
    'card-b',
    'growth',
    'value',
    'down-long',
    'down-short',
    'up-long',
    'up-short',
    'atlas',
  ],
};

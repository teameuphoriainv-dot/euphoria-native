/**
 * IF2's story art ("Ups and downs", the short lesson right after lesson 1's "Maya's $100"): every picture
 * the native lesson's story, toggles, idea and takeaway cards and its question scenes draw. Lessons 1 to 3
 * are Maya's (owner, 2026-10-17), so this is lesson 1's world: the same night, the same Maya.
 *
 *   stand        IF1's frame, the same object: Sunny Juice with its keeper. Story beat 1 (a great summer).
 *   stand-rain   IF1's: the stall in the rain. Story beat 2 (the drop from the high) and practice 1.
 *   bank         IF1's: the stone bank. Story beat 3 (insured savings don't drop).
 *   orchard      IF1's: the night orchard. Story beat 4, where Atlas asks the lesson's question.
 *   board        NEW (if2-places.ts): Maya's bedroom wall with a slate board. The two real-data toggles
 *                and two question scenes: bars for bonds, a mix and stocks, then squares for the years.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only IF1's keeper, in stand and stand-rain. Maya,
 * the customer and pixel Atlas are actors.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Maya at (3, 26) at the stand and the board, (6, 26)
 * at the bank, walking in to (15, 26) in the orchard (IF1's own spots); the tiles at TILES_AT, standing on
 * row 54 below the counter; on the board, the bar pair at BARS_AT and the squares at GRID_AT, inside the
 * slate. Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the takeaway cards. A still never draws pixel Atlas.
 *
 * COMPOSED FROM IF1's frames and props, pixel Atlas from the shared cast, and this lesson's props and
 * place, all imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and
 * rest costs stay under 900 rects (story-cards-pin).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, ifFlame, ifStar, type IfStamp } from '../scenes/if-kit';
import { atlas } from './cast';
import { coin5, customerA, customerAWalk, glint, lanternHead, maya, mayaWalk, pottedSprout, shield, spr } from './if1-props';
import { story as if1 } from './if1-story';
import { BOARD, boardWall, LAMP, SHELF } from './if2-places';
import { BAR_W, barsBonds, barsHalf, barsStocks, grid1, grid10, grid20, tiles100, tiles150, tiles200, tilesHigh } from './if2-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

/** Where the lesson data puts things (native-lessons/if2.ts uses the same numbers). */
export const TILES_AT = { x: 16, y: 47 } as const;
export const BARS_AT = { x: 61, y: 7 } as const;
export const GRID_AT = { x: 40, y: 7 } as const;
const MAYA_AT = { x: 3, y: 26 } as const;

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps]),
  layers: [...frame.layers],
});

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });

/* ── frames: IF1's, the same objects (same ids, so the compile caches are shared) ──────────────────── */

const stand = if1.frames.stand as SceneArt;
const standRain = if1.frames['stand-rain'] as SceneArt;
const bank = if1.frames.bank as SceneArt;
const orchard = if1.frames.orchard as SceneArt;

/* ── the new frame: Maya's board ───────────────────────────────────────────────────────────────────── */

const board: SceneArt = {
  id: 'if2s-board',
  label: "Maya's bedroom at night: a big dark slate board on the wall, and a shelf with a lamp and a potted sprout.",
  width: W,
  height: H,
  base: ifCompose('if2s-board-base', W, H, [
    { sprite: boardWall, x: 0, y: 0 },
    { sprite: lanternHead, x: LAMP.x, y: LAMP.y },
    { sprite: pottedSprout, x: SHELF.x + 9, y: SHELF.y - 7 },
  ]),
  layers: [
    { sprite: ifFlame, x: LAMP.x + 1, y: LAMP.y + 3 },
    // Two chalk specks on the slate catch the lamplight now and then, in its left corners, clear of every
    // bar, square and label.
    { sprite: ifStar, x: BOARD.x + 6, y: BOARD.y + 3, motion: twinkle(2600, 0.3, 0.15) },
    { sprite: ifStar, x: BOARD.x + 4, y: BOARD.y + BOARD.h - 5, motion: twinkle(3100, 0.7, 0.15) },
  ],
};

/* ── stills ────────────────────────────────────────────────────────────────────────────────────────── */

/** The three bar pairs side by side, bonds to stocks, one chalk line under all three. */
const PAIR_XS = [32, 46, 60] as const;
/** The chalk line between two pairs in the still: 4 pixels, as the pairs are 14 apart and 10 wide. */
const chalk = spr('if2s-chalk', ['xxxx']);

const stills: Record<string, SceneArt> = {
  // Screen 2's takeaway: the toggle's three pairs at once, so the order is one picture. No labels: the
  // card says it in words.
  'three-bars': still(
    'if2s-three-bars',
    'On the slate, three pairs of bars: teal, half teal and half purple, then purple. Each green bar up is taller than the last, and each amber bar down is longer.',
    board,
    [
      { sprite: maya, ...MAYA_AT },
      ...PAIR_XS.map((x, i) => ({ sprite: [barsBonds, barsHalf, barsStocks][i] ?? barsBonds, x, y: BARS_AT.y })),
      // The chalk line runs on between the pairs, so the three read as one chart with one zero.
      ...[0, 1].map((i) => ({ sprite: chalk, x: (PAIR_XS[i] ?? 0) + BAR_W, y: BARS_AT.y + 8 })),
    ],
  ),
  // Screen 3's takeaway: every 20-year stretch since 1928 ended higher, all green.
  'grid-20': still(
    'if2s-grid-20',
    'Maya beside the slate board, which is full of small green squares: every 20-year stretch of big US stocks since 1928 ended higher.',
    board,
    [{ sprite: maya, ...MAYA_AT }, { sprite: grid20, ...GRID_AT }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if2',
  width: 80,
  height: 60,
  frames: { stand, 'stand-rain': standRain, bank, orchard, board },
  stills,
  actors: {
    maya,
    'maya-walk': mayaWalk,
    'customer-a': customerA,
    'customer-a-walk': customerAWalk,
    atlas,
    tiles: tiles100,
    'tiles-200': tiles200,
    'tiles-high': tilesHigh,
    'tiles-150': tiles150,
    shield,
    'coin-5': coin5,
    'bars-bonds': barsBonds,
    'bars-half': barsHalf,
    'bars-stocks': barsStocks,
    'grid-1': grid1,
    'grid-10': grid10,
    'grid-20': grid20,
    glint,
  },
  // Back to front: the tiles and the board's marks, then the people, then the shield and coin; a glint and
  // Atlas are light and air over everything.
  order: ['tiles', 'tiles-high', 'bars-bonds', 'bars-half', 'bars-stocks', 'grid-1', 'grid-10', 'grid-20', 'maya', 'customer-a', 'shield', 'coin-5', 'glint', 'atlas'],
};

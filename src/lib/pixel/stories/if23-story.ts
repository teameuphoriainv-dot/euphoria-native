/**
 * IF23's story art ("Sell and wait?", the short lesson right after lesson 22's "The Glow Boards pitch"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw.
 * Back in Moon Tees' garage, where lesson 22 ended, on the IF opener's moonlit night.
 *
 *   garage      IF4's garage, the same object lesson 22 used: Deon at his bench. Story beats 1 and 2, and
 *               screen 4's question scene.
 *   board-drop  the chalkboard on the garage wall (if23-places.ts) with an Example price of one piece of
 *               Sid's fund falling to its low. Story beat 3 and the toggle's first state.
 *   board-jump  the same line, jumping most of the way back a few days later. The toggle's second state.
 *   board-calm  the same line, climbing on to where it began and resting. The toggle's third state and
 *               screen 3's question scene.
 *   bench       IF4's workbench close up, the same object: the `twenty` still's stage.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and screen 5's question
 * scene; a still never draws pixel Atlas (those cards show the floating one).
 *   days    REAL: the S&P 500's 10 best and 10 worst days of the 10 years to October 2026 (FRED), on the board.
 *   twenty  REAL: the 20 years 2006 to 2025, one card each, amber for the 3 down years (NYU Stern).
 *   long    a long chalk line with dips that ends far higher, a gold dot riding its end.
 *
 * FIGURES DRAWN INTO A FRAME (story-motion-pin finds them): only Deon, in `garage`, at IF4's DEON_AT.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan on the left at (7, 23), Sid on the right at
 * (59, 23), lesson 22's spots; Sid's piece rests just outside his hand at (54, 33). Pixel Atlas sits in the
 * garage between the window and the lamp at (24, 4), with Sriyan's thought bubble under him at (22, 17), and
 * floats over the empty right half of the slate in `board-drop`. Nothing rests in the outer five pixels.
 *
 * COMPOSED FROM the shared cast, IF1's lamp, IF4's garage and bench, IF6's piece of Sid's fund, IF19's
 * dots and thought bubble, and this lesson's board and props, all imported read-only. Every frame keeps a
 * moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan } from './cast';
import { lanternHead, spr } from './if1-props';
import { story as if4 } from './if4-story';
import { fpSid } from './if6-props';
import { dotBuy, dotSell, think } from './if19-props';
import { BOARD, BOARD_LAMP, fundBoard, LONG, type FundBoardStage } from './if23-places';
import { fpSidDim, fpSidWalk, yearCards } from './if23-props';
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
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── IF4's garage and bench, the same objects ──────────────────────────────────────────────────── */

const garage = if4.frames.garage;
const bench = if4.frames.bench;
if (!garage || !bench) throw new Error('if23: IF4 garage or bench missing');

/* ── the chalkboard ────────────────────────────────────────────────────────────────────────────── */

const BOARD_LABELS: Record<FundBoardStage, string> = {
  drop: "A chalkboard on Moon Tees' garage wall under a hanging lamp. In chalk, the price of one piece of Sid's fund runs flat, then falls fast.",
  jump: "The chalkboard under the lamp: the price of a piece of Sid's fund falls fast, then a few days later jumps most of the way back up.",
  calm: "The chalkboard under the lamp: the price falls fast, jumps most of the way back, then climbs on to where it began and rests.",
  days: 'The chalkboard under the lamp: a time line across 10 years, green tiles stacked above it and amber tiles below it, mostly in the same two spots.',
  long: 'The chalkboard under the lamp: a long chalk line with two dips, each climbed back, ending far higher than it began.',
};
const board = (stage: FundBoardStage): SceneArt =>
  scene(`if23s-board-${stage}`, BOARD_LABELS[stage], [{ sprite: fundBoard(stage), x: 0, y: 0 }, { sprite: lanternHead, x: BOARD_LAMP.x, y: BOARD_LAMP.y }], [
    { sprite: ifFlame, x: BOARD_LAMP.x + 1, y: BOARD_LAMP.y + 3 },
    // The lamp catching the frame's top rail, and chalk dust drifting up off the tray (lesson 19's board).
    { sprite: spr(`if23s-rail-glint-${stage}`, ['y']), x: BOARD.x + 26, y: BOARD.y, motion: twinkle(2600, 0.3, 0.3) },
    { sprite: { ...ifGoldMote, id: `if23s-mote-${stage}` }, x: 49, y: 5, motion: drift(3, 3300, 0.2) },
    { sprite: spr(`if23s-dust-${stage}`, ['x']), x: 66, y: 46, motion: drift(4, 3900, 0.6) },
  ]);

/* ── stills (idea and takeaway cards, and screen 5's question scene; never pixel Atlas) ─────────── */

const stills: Record<string, SceneArt> = {
  days: board('days'),
  twenty: still(
    'if23s-twenty',
    "Twenty small cards stand in a row on Deon's bench, one for each year from 2006 to 2025: seventeen green up years and three amber down years.",
    bench,
    [{ sprite: yearCards, x: 10, y: 28 }],
  ),
  // The gold dot centres on the line's end (3x3 dot, end at LONG.end).
  long: still('if23s-long', BOARD_LABELS.long + ' A gold dot rides its end.', board('long'), [{ sprite: dotBuy, x: LONG.end[0] - 1, y: LONG.end[1] - 1 }]),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if23',
  width: 80,
  height: 60,
  frames: {
    garage,
    bench,
    'board-drop': board('drop'),
    'board-jump': board('jump'),
    'board-calm': board('calm'),
  },
  stills,
  actors: {
    sriyan,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'fp-sid': fpSid,
    'fp-sid-walk': fpSidWalk,
    'fp-sid-dim': fpSidDim,
    think,
    'dot-sold': dotSell,
    'dot-stayed': dotBuy,
  },
  // Back to front: the people, what they hold and think, the dots on the chalk line, then Atlas (air).
  order: ['sriyan', 'sid', 'fp-sid', 'think', 'dot-sold', 'dot-stayed', 'atlas'],
};

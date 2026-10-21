/**
 * IF21's story art ("When to reset?", the short lesson after lesson 19's "Deon's hot stock" and lesson 20's
 * fees): every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes
 * draw. Back at Moon Tees, on the IF opener's moonlit night.
 *
 *   friday  IF8's frame, the same object (IF19 and IF20 use it too): the driveway, Deon at his folding table
 *           with his small fund box. Story beat 1 (Sid's phone buzzing with the hype, IF19's bubbles).
 *   board   IF8's bare cork board, the same object (IF9 put Deon's mix on it): Deon's mix as one bar, the
 *           limits over it, a calendar pinned beside it, a pile of fees on the shelf. Story beats 2 and 3,
 *           the toggle and both practice quizzes.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, in `friday`, at IF4's DEON_AT (33, 22).
 * The board has no one in it.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): on `friday`, IF19's spots (Sriyan at (7, 23), Sid at
 * (61, 23) with his phone at (57, 31), the brag bubbles over the roof, Atlas in the sky at (62, 5)). On the
 * board (cork x 4..75, rows 11..40): the calendar at CAL (6, 14), the bar at BAR (22, 22), 40x5, the limits
 * at LIMITS (38, 17), a row clear of the bar, the fees on IF8's shelf at FEES (66, 24), pixel Atlas at IF8's
 * board spot (63, 20) in the story only. Nothing rests in the outer five pixels.
 *
 * Stills are frames with their props stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF8's frames, IF19's phone and bubbles, all imported read-only, and
 * this lesson's props. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay
 * under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan } from './cast';
import { story as if8 } from './if8-story';
import { bragA, bragB, bragC, glint, phone, phoneWalk } from './if19-props';
import { bar50, bar57, bar63, bar65, bar70, BAR_W, calDaily, calOnce, fees, LIMIT_COL, limits, planLine } from './if21-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

/** A still: a frame with props stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps]),
  layers: [...frame.layers],
});

/* ── frames: IF8's, the same objects (same ids, so the compile caches are shared) ──────────────── */

const friday = if8.frames.friday as SceneArt;
const board = if8.frames['board-bare'] as SceneArt;

/* ── where the props stand on the board (the lesson data uses the same numbers) ──────────────────── */

export const CAL = { x: 6, y: 14 } as const;
export const BAR = { x: 22, y: 22 } as const;
/** The bracket's legs over the bar's 40% and 60% columns, its foot a row clear of the bar's top. */
export const LIMITS = { x: BAR.x + LIMIT_COL, y: BAR.y - 5 } as const;
export const FEES = { x: 66, y: 24 } as const;
/** The real run's two bars, one over the other, and the half mark dotted down between them. */
const RUN_TOP = { x: BAR.x, y: 15 } as const;
const RUN_LOW = { x: BAR.x, y: 29 } as const;

/* ── stills (idea and takeaway cards, and a question scene; never pixel Atlas) ─────────────────── */

const stills: Record<string, SceneArt> = {
  // The idea card's real run: half and half at the start (top), about 63% stocks three years later with no
  // trades (below), and the dotted half mark between them, so the orchid edge has plainly moved right of it.
  run: still(
    'if21s-run',
    "Two bars on a cork board, orchid for stocks and teal for bonds. The top one is half and half; the lower one's orchid part runs well past the dotted half mark.",
    board,
    [
      { sprite: bar50, ...RUN_TOP },
      { sprite: planLine, x: BAR.x + BAR_W / 2, y: RUN_TOP.y + 6 },
      { sprite: bar63, ...RUN_LOW },
    ],
  ),
  // The takeaway and the true/false: the two ways, picked ahead of time. A calendar with one gold day, and
  // the limits over a mix at its plan.
  rules: still(
    'if21s-rules',
    'A cork board: a calendar page with one gold day, and beside it a bar, half orchid and half teal, under a white bracket marking its limits.',
    board,
    [
      { sprite: calOnce, ...CAL },
      { sprite: limits, ...LIMITS },
      { sprite: bar50, ...BAR },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if21',
  width: 80,
  height: 60,
  frames: { friday, board },
  stills,
  actors: {
    sriyan,
    sid,
    'sid-walk': sidWalk,
    atlas,
    phone,
    'phone-walk': phoneWalk,
    'brag-a': bragA,
    'brag-b': bragB,
    'brag-c': bragC,
    // Deon's mix in the story: half and half, then crossfaded into 'bar-70' (the tilt).
    mix: bar50,
    'bar-50': bar50,
    'bar-57': bar57,
    'bar-65': bar65,
    'bar-70': bar70,
    limits,
    'cal-once': calOnce,
    'cal-daily': calDaily,
    fees,
    glint,
  },
  // Back to front. The calendar, the bar and the bracket lie on the cork, the fees on the shelf; the people
  // stand, the phone lies over Sid's hand; the bubbles, the glint and Atlas are air and light.
  order: ['cal-once', 'cal-daily', 'mix', 'bar-50', 'bar-57', 'bar-65', 'bar-70', 'limits', 'fees', 'sriyan', 'sid', 'phone', 'brag-a', 'brag-b', 'brag-c', 'glint', 'atlas'],
};

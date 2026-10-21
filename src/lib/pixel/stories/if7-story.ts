/**
 * IF7's story art ("One price a day", the short lesson right after lesson 6's "One piece, many companies"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw. Back
 * at Moon Tees, the made-up company from lesson 4, on the IF opener's moonlit night.
 *
 *   bench-clock  IF6's frame, the same object: the workbench under a wall clock. Story beat 1 (Sid's ETF,
 *                lesson 6 recalled), the first toggle (Deon's fund through the day), the takeaway still and
 *                the shares question.
 *   driveway     IF4's frame (through IF6), the same object: Deon at his folding table with his small
 *                white fund card from lesson 6's screen 3. Story beats 2 and 3.
 *   bench        IF4's close up of the workbench (through IF6): the S&P 500 list on the wall, the fund
 *                boxes, the magnifier and the target-date stacks. The second toggle, the idea still and
 *                the fee question.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, in `driveway`, at IF4's DEON_AT
 * (if4-places.ts). The two bench frames have no one in them.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): on the bench clock frame the hands sit on the face's
 * pin at (9, 8) and a big card at (35, 24); on the bench the list hangs at (8, 8), a box stands at (46, 22),
 * the magnifier hovers at (37, 12), the two stacks stand at (29, 22) and (39, 22), clear of both. Nothing
 * rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the takeaway and idea cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF4's and IF6's props and frames, and this lesson's props, all
 * imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay
 * under 900 rects (story-cards-pin).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas } from './cast';
import { glint } from './if4-props';
import { boxBig, feeL, feeS, fpBig, fpDeon, hands, hands2, listBigNamed } from './if6-props';
import { story as if6 } from './if6-story';
import { bonds, bondsMany, boxPicked, fpDeonBig, hands4, magnifier, stocks, stocksFew } from './if7-props';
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

/* ── frames: IF6's, the same objects (same ids, so the compile caches are shared) ──────────────── */

const benchClock = if6.frames['bench-clock'] as SceneArt;
const driveway = if6.frames.driveway as SceneArt;
const bench = if6.frames.bench as SceneArt;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

/** The clock face's pin, where every set of hands is laid: IF6's CLOCK (8, 7) plus (1, 1). */
const HANDS_AT = { x: 9, y: 8 } as const;

const stills: Record<string, SceneArt> = {
  // The first toggle's takeaway: after the close, Deon's card under the clock at 4.
  'one-price': still(
    'if7s-one-price',
    "Deon's white-edged fund card on the workbench under the wall clock, its hands at 4 o'clock: after the market closes.",
    benchClock,
    [{ sprite: hands4, ...HANDS_AT }, { sprite: fpDeonBig, x: 35, y: 24 }],
  ),
  // The idea card: a picked fund (its magnifier above) beside a fund that copies a list. Coin sizes are
  // ORDINAL (bigger, tiny), never amounts, as IF6 drew its fees.
  'fee-gap': still(
    'if7s-fee-gap',
    'Two fund boxes on the workbench. A bigger gold coin floats over the left one, picked under a magnifier; a tiny coin over the right one.',
    bench,
    [
      { sprite: boxPicked, x: 6, y: 22 },
      { sprite: feeL, x: 10, y: 15 },
      { sprite: magnifier, x: 19, y: 11 },
      { sprite: boxBig, x: 46, y: 22 },
      { sprite: feeS, x: 57, y: 16 },
    ],
  ),
  // The second takeaway and the last question: two friends' fund cards under the clock. Sid's is bought
  // like a stock, Deon's once a day; both copy a list.
  'two-ways': still(
    'if7s-two-ways',
    "Under the wall clock, Sid's purple-edged fund card and Deon's white-edged one stand side by side on the workbench.",
    benchClock,
    [{ sprite: hands, ...HANDS_AT }, { sprite: fpBig, x: 30, y: 24 }, { sprite: fpDeonBig, x: 46, y: 24 }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if7',
  width: 80,
  height: 60,
  frames: {
    'bench-clock': benchClock,
    driveway,
    bench,
  },
  stills,
  actors: {
    atlas,
    glint,
    hands,
    'hands-2': hands2,
    'hands-4': hands4,
    'fp-big': fpBig,
    'fp-deon': fpDeon,
    'fp-deon-big': fpDeonBig,
    share: fpDeon,
    'list-big-named': listBigNamed,
    'box-big': boxBig,
    'box-picked': boxPicked,
    magnifier,
    'fee-s': feeS,
    'fee-l': feeL,
    stocks,
    'stocks-few': stocksFew,
    bonds,
    'bonds-many': bondsMany,
  },
  // Back to front. The wall's list and the boxes, the stacks and cards on the bench; the clock's hands over
  // its face; the lens, coins, a glint and Atlas are air and light over everything.
  order: [
    'list-big-named',
    'box-big',
    'stocks',
    'bonds',
    'fp-big',
    'fp-deon-big',
    'fp-deon',
    'share',
    'hands',
    'hands-4',
    'magnifier',
    'fee-l',
    'fee-s',
    'glint',
    'atlas',
  ],
};

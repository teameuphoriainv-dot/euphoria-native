/**
 * IF12's story art ("Sid's order for Monday", Understanding Market Orders, the short lesson right after
 * IF11's "Sid's fund chart"): every picture the native lesson's story, toggle, idea and takeaway cards and
 * its question scenes draw. No new place: it is IF11's world, the night after IF11's Friday.
 *
 *   driveway  IF4's Moon Tees driveway through IF10 and IF11, the same object: Deon drawn in at his
 *             folding table. Story beat 1 (Sid takes out his phone, as in IF11's beat 1) and practice 1.
 *   phone     IF11's close-up of Sid's phone in his hands, the same object. Story beats 2 and 3, the
 *             toggle, practice 2, the true/false screen and the takeaway still.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin finds him): only Deon, in `driveway`, at IF4's DEON_AT.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): on the driveway, Sriyan at (7, 23) and Sid at (59, 23)
 * with his phone at (55, 31), as in lessons 4 to 11. On the phone, IF11's week with its blank next day at
 * (14, 22) (IF11's takeaway spot); Monday's sprites at (12, 20), so the candle's box is IF11's Friday's
 * (x 15..21) and the gold lines run x 12..24, every label right of them from x 26; practice 2's grey candle
 * at (27, 21); pixel Atlas right of the phone at (62, 8).
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards. A still never draws
 * pixel Atlas: those cards show the floating one. The idea card's still is IF6's own ETF picture (Sid's
 * card under the 10 o'clock clock), the same object: a one-picture recall of lesson 6.
 *
 * Every frame keeps a moving layer (IF11's string lights; IF6's pendulum), framed layers stay inside 32x32
 * and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sriyan } from './cast';
import { glint } from './if4-props';
import { story as if6 } from './if6-story';
import { daysNext, phoneSmall } from './if11-props';
import { story as if11 } from './if11-story';
import { mBoth, mLimitHit, mLimitMiss, mOpen, qCandle } from './if12-props';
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

/* ── frames: IF11's, the same objects (so the compile caches are shared) ───────────────────────── */

const driveway = if11.frames.driveway as SceneArt;
const phone = if11.frames.phone as SceneArt;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

/** Monday's sprites' spot on the screen (the lesson data's BIG). */
const BIG = { x: 12, y: 20 } as const;

const stills: Record<string, SceneArt> = {
  // The idea card ("by day too"): lesson 6's ETF picture, the fund whose price changes while he waits.
  'by-day': if6.stills.etf as SceneArt,
  // The takeaway: both orders on Monday's candle, the market order's arrow at the open and the lower
  // limit's gold line under the thin line.
  both: still(
    'if12s-both',
    "Monday's green candle on Sid's phone. A white arrow marks the open, where a market order bought; a gold dashed line waits below the day's lowest price.",
    phone,
    // Centred on the screen (x 9..52): the 15-wide sprite from x 23.
    [{ sprite: mBoth, x: 23, y: BIG.y }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if12',
  width: 80,
  height: 60,
  frames: { driveway, phone },
  stills,
  actors: {
    sriyan,
    sid,
    atlas,
    'phone-small': phoneSmall,
    'days-next': daysNext,
    'm-open': mOpen,
    'm-limit-hit': mLimitHit,
    'm-limit-miss': mLimitMiss,
    'q-candle': qCandle,
    glint,
  },
  // Back to front: the people, what they hold, the marks on the screen, then light and Atlas.
  order: ['sriyan', 'sid', 'phone-small', 'days-next', 'm-open', 'm-limit-hit', 'm-limit-miss', 'q-candle', 'glint', 'atlas'],
};

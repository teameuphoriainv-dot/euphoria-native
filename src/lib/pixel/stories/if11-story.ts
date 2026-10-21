/**
 * IF11's story art ("Sid's fund chart", Reading Stock Charts, the short lesson right after lesson 10's
 * "Sriyan's first paycheck"): every picture the native lesson's story, toggle, idea and takeaway cards
 * and its question scenes draw.
 *
 *   driveway  IF4's Moon Tees driveway, the same object lesson 10 reused: Deon drawn in at his folding
 *             table. Story beat 1: Sid, who keeps his fund pieces in a regular account (lesson 10), opens
 *             it on his phone.
 *   phone     NEW (if11-places.ts): the close-up of Sid's phone in his hands, the driveway out of focus
 *             behind it. Story beats 2 and 3, the toggle, all three question scenes and both stills.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin finds him): only Deon, in `driveway`, at IF4's DEON_AT. The
 * phone close-up has only Sid's hands at its edges, never over the screen.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): on the driveway, Sriyan on the left at (7, 23) and
 * Sid on the right at (59, 23), where lessons 4 to 10 put them, Sid's phone just left of his hand at
 * (55, 31). On the phone, the week of candles at (12, 22) and Friday's big candle at (15, 20), its labels
 * from x 25 at their price levels; pixel Atlas right of the phone at (62, 8).
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards. A still never draws
 * pixel Atlas: those cards show the floating one.
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFirefly, ifStar, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sriyan } from './cast';
import { glint } from './if4-props';
import { story as if10 } from './if10-story';
import { cAsked, cGreen, cGreenLong, cOpen, cRed, cSwing, days, daysFriday, daysNext, phoneSmall } from './if11-props';
import { bokeh, bokehSmall, phoneClose } from './if11-places';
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
const twinkle = (periodMs: number, phase: number, min = 0.25) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── frames ────────────────────────────────────────────────────────────────────────────────────── */

/** Lesson 10's driveway (IF4's object, so the compile caches are shared). */
const driveway = if10.frames.driveway as SceneArt;

/**
 * The close-up. The string lights behind it, out of focus, twinkle slowly on the sky right of the phone
 * and below Atlas's spot; a firefly drifts on the hedge. Nothing on the screen moves: a chart that
 * flickered would show prices that do not exist (AGENTS.md).
 */
const phone = scene(
  'if11s-phone',
  "A close-up of Sid's phone in his hands at night, the Moon Tees driveway's lights soft behind it. The screen shows his fund's name and an empty chart grid.",
  [{ sprite: phoneClose, x: 0, y: 0 }],
  [
    { sprite: bokeh, x: 66, y: 27, motion: twinkle(2600, 0.1) },
    { sprite: bokehSmall, x: 59, y: 33, motion: twinkle(3100, 0.55) },
    { sprite: bokeh, x: 70, y: 36, motion: twinkle(2900, 0.8) },
    { sprite: bokehSmall, x: 62, y: 23, motion: twinkle(3400, 0.35) },
    { sprite: ifStar, x: 58, y: 6, motion: twinkle(1900, 0.4, 0.2) },
    { sprite: ifFirefly, x: 70, y: 46, motion: drift(4, 3600, 0.2) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

/** Friday's big candle's spot on the screen (the lesson data's BIG_AT). */
const BIG = { x: 15, y: 20 } as const;

const stills: Record<string, SceneArt> = {
  // The idea card: the same mark in its two colours, side by side on the phone.
  colors: still(
    'if11s-colors',
    "Two candles side by side on Sid's phone: a green one, which closed higher than it opened, and a red one, which closed lower.",
    phone,
    [
      { sprite: cGreen, x: 19, y: BIG.y },
      { sprite: cRed, x: 34, y: BIG.y },
    ],
  ),
  // The takeaway: the last six days, and a dashed outline where the next day would go, centred on the
  // screen (x 9..52) so the outline sits clear of the bezel.
  past: still(
    'if11s-past',
    "Six days of green and red candles on Sid's phone, and after Friday only a dashed outline: the next day, which no chart shows yet.",
    phone,
    [{ sprite: daysNext, x: 14, y: 22 }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if11',
  width: 80,
  height: 60,
  frames: { driveway, phone },
  stills,
  actors: {
    sriyan,
    sid,
    atlas,
    'phone-small': phoneSmall,
    days,
    'days-friday': daysFriday,
    'c-open': cOpen,
    'c-swing': cSwing,
    'c-red': cRed,
    'c-asked': cAsked,
    'c-green-long': cGreenLong,
    glint,
  },
  // Back to front: the people, what they hold, the marks on the screen, then light and Atlas.
  order: ['sriyan', 'sid', 'phone-small', 'days', 'c-open', 'c-swing', 'c-red', 'c-asked', 'c-green-long', 'glint', 'atlas'],
};

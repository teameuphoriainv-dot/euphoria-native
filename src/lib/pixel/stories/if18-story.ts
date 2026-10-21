/**
 * IF18's story art ("Sid sells his piece", the short lesson on the tax on a gain): every picture the native
 * lesson's story, toggle, idea and takeaway cards and its question scenes draw. It starts on Elm Street as
 * lessons 16 and 17 left it, then goes where lesson 10 put tax, on the IF opener's moonlit night.
 *
 *   street-back  IF16's frame, the same object: Elm Street lit again, the bike shop still boarded. Story
 *                beat 1 (Sid's piece of Moon Tees is worth more now).
 *   town         IF10's frame, the same object: Main Street's town hall, where lesson 10's tax coins land
 *                on the steps. Story beats 2 to 4 (the sale and its tax), the true/false still.
 *   bench        IF4's workbench close up, the same object, with IF10's little town hall standing on it
 *                (where tax goes on the bench) and lesson 1's wall calendar. Both toggles, both quiz
 *                scenes, the idea and takeaway stills.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin finds him itself): only Deon, in `street-back`, at IF16's
 * DEON_AT (33, 22). The town and the bench have no one drawn in.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sid on the right at (59, 23), where lessons 4, 10 and
 * 16 put him, his held piece at (53, 32) (6x8) and a held coin at (53, 33) (6x6), just outside his hand.
 * Deon's hiring sign at (49, 21), where lesson 16 left it. On Main Street, tax lands on the hall steps at
 * (37, 40) (IF10's STEP_COIN). On the bench (top row 36): the calendar at (12, 12) on the wall, the gain
 * coin at (20, 30) or (14, 30), Sid's fund card at (32, 24), the little hall at (62, 24) with tax at its
 * foot. Nothing meaningful rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF16's and IF10's frames and props, IF4's bench, and this lesson's
 * props, all imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest
 * costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk } from './cast';
import { calendar, hallMini } from './if10-props';
import { story as if10 } from './if10-story';
import { glint, hireM } from './if16-props';
import { frames as if16 } from './if16-story';
import { down, fund, fundGhost, gain, pay, pieceHeld, pieceHeldWalk, tax, taxBig, taxSmall } from './if18-props';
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

/* ── frames: IF16's and IF10's, the same objects (same ids, so the compile caches are shared) ──── */

const streetBack = if16['street-back'];
const town = if10.frames.town;
const bench = if10.frames.bench;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const S = (sprite: IfStamp['sprite'], x: number, y: number): IfStamp => ({ sprite, x, y });

const stills: Record<string, SceneArt> = {
  // "The real US rates": the toggle's end, owned over a year. The calendar on the wall, the gain on the
  // bench, and only the small tax coin at the little hall's foot.
  rates: still(
    'if18s-rates',
    "Lesson 1's wall calendar over the workbench. A gold coin stands on the bench, and a tiny coin waits at the foot of the little town hall.",
    bench,
    [S(calendar, 12, 12), S(gain, 20, 30), S(hallMini, 62, 24), S(taxSmall, 57, 33)],
  ),
  // The takeaway: the gain, the fund sold at a loss (its outline), and less tax at the little hall.
  cancel: still(
    'if18s-cancel',
    "On the workbench, a gold coin, a grey outline where Sid's fund card stood, and a tiny coin at the foot of the little town hall.",
    bench,
    [S(gain, 14, 30), S(fundGhost, 32, 24), S(hallMini, 62, 24), S(taxSmall, 57, 33)],
  ),
  // The true/false scene: the sale on Main Street, beat 3's end. Sid holds what he was paid; a tiny coin
  // has landed on the hall steps.
  sold: still(
    'if18s-sold',
    'Sid in front of the town hall holding a gold coin, what he was paid for his piece. A tiny coin lies on the hall steps.',
    town,
    [S(sid, 59, 23), S(pay, 53, 33), S(tax, 37, 40)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if18',
  width: 80,
  height: 60,
  frames: {
    'street-back': streetBack,
    town,
    bench,
  },
  stills,
  actors: {
    sid,
    'sid-walk': sidWalk,
    atlas,
    piece: pieceHeld,
    'piece-walk': pieceHeldWalk,
    pay,
    tax,
    gain,
    'tax-big': taxBig,
    'tax-small': taxSmall,
    fund,
    'fund-ghost': fundGhost,
    down,
    hall: hallMini,
    calendar,
    'hire-m': hireM,
    glint,
  },
  // Back to front. The sign, the calendar and the little hall are part of the place, then Sid, then what he
  // holds and what stands on the bench; coins lie over everything they land by, and a glint and Atlas are
  // light and air over all of it.
  order: ['hire-m', 'calendar', 'hall', 'fund', 'sid', 'piece', 'pay', 'gain', 'down', 'tax', 'tax-big', 'tax-small', 'glint', 'atlas'],
};

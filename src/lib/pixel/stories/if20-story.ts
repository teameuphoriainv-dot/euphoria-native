/**
 * IF20's story art ("Help, for a fee", the short lesson right after lesson 19's "Deon's hot stock"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw.
 * Moon Tees from lesson 4, Deon's Friday fund box from lesson 8, Sid's phone from lesson 19, on the IF
 * opener's moonlit night.
 *
 *   friday      IF8's Friday driveway with the fund box (IF19's `friday`), the same object. Story beats 1
 *               and 2 and the true/false scene.
 *   fund-bench  IF4's workbench close up with IF8's fund crate on it (IF19 cut the same crate for its
 *               `two-funds` still): Deon's fund up close. Story beat 3, the toggle, practice 1 and the
 *               takeaway still.
 *   two-crates  the same bench with two of the crates, IF19's `two-funds` layout. Practice 2.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, at IF4's DEON_AT (33, 22), in
 * `friday` (IF8's frame). The bench frames have no one in them.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan on the left at (7, 23), Sid on the right at
 * (61, 23) with his phone at (57, 31) (IF19's spots), Atlas in the sky at (62, 5), the ad over the roof at
 * (45, 7). No prop stands over IF8's little fund box in `friday` (x 48..55, rows 30..36): the white Moon Tees
 * shirt hangs right above it, and a gold coin there read as a logo on the shirt. On the bench (top row 36) the crate's box is x 8..32, rows 18..35; IF6's fee coin floats over it at
 * (22, 12), the phone stands at (58, 30) under the ad at (52, 17), and the fee stacks stand at x 38 and 52
 * (`fee-all` at 45). Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards. A still never draws
 * pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF4's bench, IF6's fee coin, IF8's Friday frame and crate and
 * IF19's phone and think bubble, all imported read-only, and this lesson's props. Every frame keeps a
 * moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan } from './cast';
import { spr } from './if1-props';
import { ad, feeAdv, feeAll, feeFund, secHigh, secLow } from './if20-props';
import { story as if4 } from './if4-story';
import { feeL, feeS } from './if6-props';
import { CRATE, fundCrate } from './if8-places';
import { story as if8 } from './if8-story';
import { phone, phoneWalk, think } from './if19-props';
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

/* ── frames ────────────────────────────────────────────────────────────────────────────────────── */

const friday = if8.frames.friday;
const bench = if4.frames.bench;
if (!friday || !bench) throw new Error('if20: IF8 friday frame or IF4 bench missing');

/** IF8's fund crate cut to its box and the shadow it throws, 30x20 from (17, 18): IF19's own cut. */
const crate = spr(
  'if20s-fund-crate',
  fundCrate().rows.slice(CRATE.y, CRATE.y + 20).map((r) => r.slice(CRATE.x, CRATE.x + CRATE.w + 5)),
);
/** Where the crate stands on the bench: its box x 8..32, rows 18..35, its shadow on the bench lip. */
const CRATE_AT = { x: 8, y: 18 } as const;

const fundBench = still(
  'if20s-fund-bench',
  "Deon's fund up close: a wooden box on the workbench under a lamp, packed with small pieces of four companies.",
  bench,
  [{ sprite: crate, ...CRATE_AT }],
);
/** IF19's `two-funds` layout: two identical crates side by side. */
const twoCrates = still(
  'if20s-two-crates',
  'Two identical fund boxes side by side on the workbench under a lamp, each packed with pieces of four companies.',
  bench,
  [{ sprite: crate, x: 9, y: 18 }, { sprite: crate, x: 41, y: 18 }],
);

/* ── stills (idea and takeaway cards; never pixel Atlas) ────────────────────────────────────────── */

const stills: Record<string, SceneArt> = {
  // The SEC's example: the 0.25% pile on the left under IF6's tiny fee coin, the 1% pile on the right under
  // its bigger one, one coin shorter, with the coin the bigger fee took as a hollow outline.
  'sec-20': still(
    'if20s-sec-20',
    'Two piles of gold coins on the workbench. A tiny coin floats over the taller left pile, a bigger one over the right pile, which is one coin shorter.',
    bench,
    [
      { sprite: feeS, x: 26, y: 17 },
      { sprite: secLow, x: 24, y: 22 },
      { sprite: feeL, x: 49, y: 15 },
      { sprite: secHigh, x: 48, y: 22 },
    ],
  ),
  // The takeaway: Deon's fund with both yearly fees beside it, the toggle's second state.
  'all-fees': still(
    'if20s-all-fees',
    "Deon's fund box on the workbench, with two stacks of gold coins beside it: a short one for the fund's fee and a taller one for the advisor's.",
    fundBench,
    [{ sprite: feeFund, x: 40, y: 30 }, { sprite: feeAdv, x: 56, y: 24 }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if20',
  width: 80,
  height: 60,
  frames: {
    friday,
    'fund-bench': fundBench,
    'two-crates': twoCrates,
  },
  stills,
  actors: {
    sriyan,
    sid,
    'sid-walk': sidWalk,
    atlas,
    phone,
    'phone-walk': phoneWalk,
    think,
    ad,
    'fee-l': feeL,
    'fee-fund': feeFund,
    'fee-adv': feeAdv,
    'fee-all': feeAll,
  },
  // Back to front. The phone lies over Sid's hand; the stacks stand on the bench; the fee coin floats over
  // Deon's box; the bubbles and Atlas are air.
  order: ['sriyan', 'sid', 'phone', 'fee-fund', 'fee-adv', 'fee-all', 'fee-l', 'ad', 'think', 'atlas'],
};

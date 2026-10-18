/**
 * IF6's story art ("One piece, many companies"): every picture the native lesson's story, toggle,
 * term, idea and takeaway cards and its question scenes draw. Back at Moon Tees, the made-up company
 * from lesson 4, on the IF opener's moonlit night.
 *
 *   driveway     IF4's frame, the same object: Moon Tees from the driveway, Deon at his folding table.
 *                Story beat 1 (Sid's one piece) and screen 3's question (Deon's fund card).
 *   workshop     inside the garage with the bench clear (if6-places.ts): the long list unrolls on the
 *                wall, the fund box lands on the bench. Story beats 2 to 5, the `friends` still.
 *   bench        IF4's close up of the workbench, the same object: the fund box, Sid's card, the list,
 *                the two friends' funds and their coin piles. Screens 2, 4, 7 and 8.
 *   bench-clock  the bench with a wall clock, for the fund bought like a stock (screen 6).
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, in `driveway`, at IF4's DEON_AT
 * (if4-places.ts). The workshop leaves him out on purpose, so no frame here adds a figure.
 *
 * WHERE THINGS STAND (lesson-spec.md section 3.2): Sriyan on the left at (7, 23), Sid on the right at
 * (59, 23), as in lesson 4; a held card rests just outside a hand, Sriyan's at (21, 33), Sid's at
 * (54, 33). The fund box sits on the workshop bench at (32, 29); the close-up boxes, cards, the list
 * and the piles stand on IF4's bench top (row 36). Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and three
 * question scenes. A still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF4's places, props and frames, and IF1's helpers, all
 * imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs
 * stay under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFirefly, ifFlame, ifGoldMote, ifStar, type IfStamp } from '../scenes/if-kit';
import { lanternHead } from './if1-props';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { BENCH_LAMP, benchClose, GARAGE_LAMP, GARAGE_WINDOW, garageSky, tee } from './if4-places';
import { glint, pieceBig } from './if4-props';
import { story as if4 } from './if4-story';
import { CLOCK, CLOCK_CASE, CLOCK_NAIL, clockCase, clockFace, clockNail, pendulum, PENDULUM_AT, workshopRoom } from './if6-places';
import {
  boxBig,
  boxBigDim,
  boxBigShut,
  boxSid,
  boxSri,
  coin1,
  coin2,
  coin3,
  downs,
  feeL,
  feeS,
  fpBig,
  fpBigDent,
  fpBigDim,
  fpDeon,
  fpSid,
  fpSri,
  fundBox,
  hands,
  hands2,
  listBig,
  listBigNamed,
  listRoll,
  mtPiece,
  mtPieceWalk,
  pileSid1,
  pileSid10,
  pileSid30,
  pileSri1,
  pileSri10,
  pileSri30,
  reachMark,
  upFund,
  upList,
} from './if6-props';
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
const sway = (periodMs: number, phase: number) => ({ kind: 'drift' as const, amp: 1, periodMs, phase });

/* ── frames ────────────────────────────────────────────────────────────────────────────────────── */

/** IF4's frames, the same objects (same ids, so the compile caches are shared). */
const driveway = if4.frames.driveway as SceneArt;
const bench = if4.frames.bench as SceneArt;

/**
 * The workshop: IF4's garage with Deon gone home. Its life is IF4's (the lamp's flame, two stars in
 * the window, the drying tee swaying on its line) plus a firefly drifting over the hills outside.
 */
const workshop = scene(
  'if6s-workshop',
  'Inside Moon Tees at night with the workbench clear: a hanging lamp over the round moon sign, a shirt drying on a line, the moon in the window.',
  [
    { sprite: garageSky, x: 0, y: 0 },
    { sprite: workshopRoom, x: 0, y: 0 },
    { sprite: lanternHead, x: GARAGE_LAMP.x, y: GARAGE_LAMP.y },
  ],
  [
    { sprite: ifFlame, x: GARAGE_LAMP.x + 1, y: GARAGE_LAMP.y + 3 },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 8, y: GARAGE_WINDOW.y + 2, motion: twinkle(2300, 0.1) },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 12, y: GARAGE_WINDOW.y + 5, motion: twinkle(1900, 0.6, 0.3) },
    { sprite: ifFirefly, x: GARAGE_WINDOW.x + 5, y: GARAGE_WINDOW.y + 9, motion: drift(3, 3300, 0.4) },
    { sprite: tee, x: 65, y: 7, motion: sway(2600, 0.3) },
  ],
);

/**
 * The bench close up with a wall clock on its left: IF4's bench, the same lamp, flame and motes, and
 * a round clock on a nail with a little pendulum case under it. The pendulum swings the whole time;
 * the hands are an actor and move only when a chip changes the hour.
 */
const benchClock = scene(
  'if6s-bench-clock',
  'The workbench close up under a lamp, a round wall clock with a swinging pendulum hanging on the boards above it.',
  [
    { sprite: benchClose, x: 0, y: 0 },
    { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y },
    { sprite: clockNail, x: CLOCK_NAIL.x, y: CLOCK_NAIL.y },
    { sprite: clockFace, x: CLOCK.x, y: CLOCK.y },
    { sprite: clockCase, x: CLOCK_CASE.x, y: CLOCK_CASE.y },
  ],
  [
    { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
    { sprite: pendulum, x: PENDULUM_AT.x, y: PENDULUM_AT.y },
    { sprite: ifGoldMote, x: 66, y: 16, motion: drift(5, 3100, 0.2) },
    { sprite: ifGoldMote, x: 73, y: 19, motion: drift(4, 2700, 0.7) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const HANDS_AT = { x: CLOCK.x + 1, y: CLOCK.y + 1 } as const;

const stills: Record<string, SceneArt> = {
  'fund-box': still(
    'if6s-fund-box',
    'A wooden fund box on the workbench, a different company in each compartment. Three small striped cards stand beside it: teal, white and purple.',
    bench,
    [{ sprite: fpSri, x: 14, y: 30 }, { sprite: boxBig, x: 28, y: 22 }, { sprite: fpDeon, x: 56, y: 30 }, { sprite: fpSid, x: 63, y: 30 }],
  ),
  // Two of Sid's pieces the same size (IF4's big Moon Tees card, his big fund card), so neither
  // reads as the bigger thing: a share of one company beside a share of a fund.
  share: still(
    'if6s-share',
    "On the workbench, Sid's purple Moon Tees card with its gold moon, beside his card striped with many companies' colours.",
    bench,
    [{ sprite: pieceBig, x: 27, y: 24 }, { sprite: fpBig, x: 43, y: 24 }],
  ),
  list: still(
    'if6s-list',
    'A long list pinned to the workshop wall, its name lit gold at the top, then rows of small company marks.',
    bench,
    [{ sprite: listBigNamed, x: 30, y: 8 }],
  ),
  copy: still(
    'if6s-copy',
    'The list pinned on the wall, gold at the top, and a fund box on the bench holding the same companies in the same colours.',
    bench,
    [{ sprite: listBigNamed, x: 8, y: 8 }, { sprite: boxBig, x: 46, y: 22 }],
  ),
  'low-cost': still(
    'if6s-low-cost',
    'A fund box on the workbench with one tiny gold coin above it: a small cost.',
    bench,
    [{ sprite: boxBig, x: 28, y: 22 }, { sprite: feeS, x: 39, y: 18 }],
  ),
  etf: still(
    'if6s-etf',
    "Sid's striped card on the workbench under a wall clock showing 10 o'clock.",
    benchClock,
    [{ sprite: hands, ...HANDS_AT }, { sprite: fpBig, x: 35, y: 24 }],
  ),
  both: still(
    'if6s-both',
    'A wall clock above the workbench, and a fund box on the bench: how you buy it, and what it holds.',
    benchClock,
    [{ sprite: hands, ...HANDS_AT }, { sprite: boxBig, x: 40, y: 22 }],
  ),
  'fee-coin': still(
    'if6s-fee-coin',
    "Two fund boxes on the workbench, teal and purple. A bigger coin floats up out of the teal one, a tiny coin out of the purple one.",
    bench,
    [{ sprite: boxSri, x: 6, y: 22 }, { sprite: feeL, x: 16, y: 15 }, { sprite: boxSid, x: 42, y: 22 }, { sprite: feeS, x: 53, y: 16 }],
  ),
  gap: still(
    'if6s-gap',
    "Two piles of gold coins after 30 years: Sriyan's on the left, shorter, with a dashed outline where the gap is; Sid's on the right, taller.",
    bench,
    [{ sprite: pileSri30, x: 14, y: 16 }, { sprite: pileSid30, x: 46, y: 16 }, { sprite: fpSri, x: 29, y: 30 }, { sprite: fpSid, x: 61, y: 30 }],
  ),
  // Two up arrows side by side on one line, each beside its own thing: the list's, then the fund's,
  // a few rows shorter under a dashed line at the list's tip. Order, not amounts.
  trail: still(
    'if6s-trail',
    "The list on the wall and a fund box on the bench, a green up arrow beside each. The fund's arrow stops a little short of the list's, under a dashed line.",
    bench,
    [
      { sprite: listBigNamed, x: 8, y: 8 },
      { sprite: upList, x: 29, y: 20 },
      { sprite: upFund, x: 38, y: 23 },
      { sprite: reachMark, x: 37, y: 20 },
      { sprite: boxBig, x: 46, y: 22 },
    ],
  ),
  friends: still(
    'if6s-friends',
    'Sriyan and Sid in the Moon Tees garage, each holding a small striped card, a piece of his fund, the fund box on the bench between them.',
    workshop,
    [
      { sprite: sriyan, x: 7, y: 23 },
      { sprite: fpSri, x: 21, y: 33 },
      { sprite: sid, x: 59, y: 23 },
      { sprite: fpSid, x: 54, y: 33 },
      { sprite: fundBox, x: 32, y: 29 },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if6',
  width: 80,
  height: 60,
  frames: {
    driveway,
    workshop,
    bench,
    'bench-clock': benchClock,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'mt-piece': mtPiece,
    'mt-piece-walk': mtPieceWalk,
    glint,
    'list-roll': listRoll,
    box: fundBox,
    'coin-1': coin1,
    'coin-2': coin2,
    'coin-3': coin3,
    'fp-sri': fpSri,
    'fp-sid': fpSid,
    'fp-deon': fpDeon,
    'fee-l': feeL,
    'fee-s': feeS,
    'box-big': boxBig,
    'box-big-shut': boxBigShut,
    'box-big-dim': boxBigDim,
    'fp-big': fpBig,
    'fp-big-dent': fpBigDent,
    'fp-big-dim': fpBigDim,
    downs,
    'list-big': listBig,
    'list-big-named': listBigNamed,
    hands,
    'hands-2': hands2,
    'box-sri': boxSri,
    'box-sid': boxSid,
    'pile-sri-1': pileSri1,
    'pile-sri-10': pileSri10,
    'pile-sri-30': pileSri30,
    'pile-sid-1': pileSid1,
    'pile-sid-10': pileSid10,
    'pile-sid-30': pileSid30,
  },
  // Back to front. The wall's list and the boxes behind the people; the cards a hand holds over the
  // hand; the clock's hands over its face; coins, a glint and Atlas are air and light over everything.
  order: [
    'list-roll',
    'list-big',
    'box',
    'box-big',
    'box-sri',
    'box-sid',
    'pile-sri-1',
    'pile-sid-1',
    'pile-sri-10',
    'pile-sid-10',
    'pile-sri-30',
    'pile-sid-30',
    'sriyan',
    'sid',
    'fp-big',
    'fp-sri',
    'fp-sid',
    'fp-deon',
    'mt-piece',
    'hands',
    'downs',
    'coin-1',
    'coin-2',
    'coin-3',
    'fee-l',
    'fee-s',
    'glint',
    'atlas',
  ],
};

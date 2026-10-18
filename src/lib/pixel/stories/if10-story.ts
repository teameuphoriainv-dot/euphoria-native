/**
 * IF10's story art ("Sriyan's first paycheck"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. Years from now, Sriyan's first paycheck is
 * smaller than the pay he earned; the three friends each keep their investments in a different kind of
 * account, drawn as a glass case in the friend's own colour.
 *
 *   driveway   IF4's Moon Tees driveway, reused as is: the story returns there, so it is the real place,
 *              Deon drawn in at his folding table. Story beats 1 to 4, the screen 7 toggle, screens 11
 *              and 12's question scenes.
 *   bench      IF4's workbench close up under its lamp, reused as is. Story beat 5 and the toggles of
 *              screens 4, 5, 8 and 9: the cases, the little town hall and the little office stand on it.
 *   town       NEW: Main Street at night, the town hall on its square (if10-places.ts). Screen 2,
 *              "where his pay went", and screen 3's question scene.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen 14's
 * question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (lesson-spec.md section 3.2; story-motion-pin plays them): Sriyan always on the left
 * at (7, 23), his paycheck at (21, 33); Sid always on the right at (59, 23), his fund at (54, 32); Deon
 * drawn into the driveway at DEON_AT (story-motion-pin finds him there on its own). On the bench, things
 * stand on the bench top (their last row is 35). Nothing meaningful rests in the 5px feather.
 *
 * NO FIGURE IS DRAWN INTO A NEW FRAME. The town is empty of people; Deon is drawn into IF4's driveway only.
 *
 * COMPOSED FROM THE KIT, IF1, IF4 and IF6, all imported read-only. Every frame keeps a moving layer,
 * framed layers stay inside 32x32 and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFirefly, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { smallMoon } from './if4-places';
import { story as if4 } from './if4-story';
import {
  arrowUp,
  atlas,
  calendar,
  caseGold,
  caseGoldFull,
  caseOrchid,
  caseOrchidFull,
  caseTeal,
  caseTealFull,
  coinA1,
  coinA2,
  coinD1,
  coinD2,
  coinDiv,
  coinEarn,
  coinGone,
  coinHis,
  coinHis2,
  coinIn,
  coinJob,
  coinMatch,
  coinOut,
  coinOver,
  coinPay,
  coinSDash,
  coinSGhost,
  coinTax,
  coinTax2,
  coinTax3,
  downSmall,
  fund,
  glint,
  hallMini,
  officeMini,
  paycheck,
  paycheckBig,
  paycheckWalk,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  stackG,
  stackG10,
  stackG30,
  stackR,
  stackR10,
  stackR30,
  tee,
  upSmall,
} from './if10-props';
import { doorGlow, flag, HALL_DOOR, HALL_FLAG, HALL_LANTERN, HALL_WINDOWS, lanternGlow, townHall, windowGlow } from './if10-places';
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
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[], extra: SceneLayer[] = []): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], [...frame.layers, ...extra]);

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── the two places the story returns to: IF4's own frames ─────────────────────────────────────── */

const driveway = if4.frames.driveway;
const bench = if4.frames.bench;

/* ── the town hall on Main Street ──────────────────────────────────────────────────────────────── */

const town = scene(
  'if10s-town',
  'Main Street at night: the town hall with its dome and flag under the moon, its door and windows lit warm, lawns either side and a stone square in front of its steps.',
  [
    { sprite: ifStage, x: 0, y: 0 },
    { sprite: smallMoon, x: 0, y: 0 },
    { sprite: townHall, x: 0, y: 0 },
  ],
  [
    { sprite: flag, x: HALL_FLAG.x, y: HALL_FLAG.y },
    { sprite: lanternGlow, x: HALL_LANTERN.x, y: HALL_LANTERN.y, motion: twinkle(2100, 0.3, 0.3) },
    { sprite: doorGlow, x: HALL_DOOR.x, y: HALL_DOOR.y, motion: twinkle(2300, 0.2, 0.35) },
    ...HALL_WINDOWS.map(({ x, y }, k) => ({ sprite: windowGlow, x, y, motion: twinkle(2900 + 600 * k, 0.55 + 0.25 * k, 0.3) })),
    { sprite: ifStarBig, x: 60, y: 6, motion: twinkle(2300, 0.1, 0.3) },
    { sprite: ifStar, x: 25, y: 8, motion: twinkle(1800, 0.5) },
    { sprite: ifStar, x: 70, y: 13, motion: twinkle(2600, 0.7) },
    { sprite: ifFirefly, x: 8, y: 40, motion: drift(5, 3400, 0.1) },
    { sprite: ifFirefly, x: 71, y: 41, motion: drift(5, 3900, 0.6) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const at = (sprite: IfStamp['sprite'], x: number, y: number): IfStamp => ({ sprite, x, y });

const stills: Record<string, SceneArt> = {
  cases: still(
    'if10s-cases',
    "The three friends' glass cases in a row on Deon's workbench, teal, gold and purple, each with a striped fund card inside.",
    bench,
    [at(caseTealFull, 12, 27), at(caseGoldFull, 35, 27), at(caseOrchidFull, 58, 27)],
  ),
  inside: still(
    'if10s-inside',
    "Sid's purple case on the bench with a striped fund card inside, a small green up arrow and an amber down arrow beside it.",
    bench,
    [at(caseOrchidFull, 34, 27), at(upSmall, 46, 27), at(downSmall, 46, 32)],
  ),
  tax: still(
    'if10s-tax',
    'Sriyan holds his paycheck in front of the town hall. A small coin from it lies on the hall steps.',
    town,
    [at(sriyan, 7, 23), at(paycheck, 21, 33), at(coinTax, 37, 40)],
  ),
  regular: still(
    'if10s-regular',
    'Sid in front of the town hall, his purple case at the foot of its steps and a dividend coin just above it.',
    town,
    [at(sid, 59, 23), at(caseOrchidFull, 47, 39), at(coinDiv, 53, 34)],
  ),
  later: still(
    'if10s-later',
    "Deon's gold case on the bench under lesson 1's wall calendar: money that waits for many years.",
    bench,
    [at(calendar, 35, 13), at(caseGoldFull, 34, 27)],
  ),
  retire: still(
    'if10s-retire',
    'A teal case on the bench beside the little town hall. A coin drops into the case, and nothing goes to the hall.',
    bench,
    [at(caseTealFull, 34, 27), at(hallMini, 62, 24), at(coinEarn, 37, 21)],
  ),
  two: still(
    'if10s-two',
    "Two cases on the bench: the teal one beside a little office, from Sriyan's job, and the gold one Deon opened himself.",
    bench,
    [at(officeMini, 6, 24), at(caseTealFull, 18, 27), at(caseGoldFull, 48, 27)],
  ),
  paycheck: still(
    'if10s-paycheck',
    "Sriyan's paycheck standing on the bench and his teal case, a coin from the paycheck on its way in.",
    bench,
    [at(paycheckBig, 7, 29), at(caseTealFull, 34, 27), at(coinHis, 36, 19)],
  ),
  match: still(
    'if10s-match',
    'The teal case and the little office building, a smaller coin from the office on its way into the case.',
    bench,
    [at(caseTealFull, 34, 27), at(officeMini, 62, 24), at(coinMatch, 52, 21)],
  ),
  vest: still(
    'if10s-vest',
    "The teal case with Sriyan's own coin beside it, solid, and the job's coin on the other side, only an outline.",
    bench,
    [at(coinHis, 26, 30), at(caseTealFull, 34, 27), at(coinSDash, 46, 32), at(officeMini, 62, 24)],
  ),
  ira: still(
    'if10s-ira',
    "Deon at his Moon Tees table, his gold case in front of it with a coin dropping in.",
    driveway,
    [at(caseGoldFull, 35, 39), at(coinEarn, 38, 34)],
  ),
  roth: still(
    'if10s-roth',
    'A coin beside the gold case and a small coin already at the foot of the little town hall: the tax paid first.',
    bench,
    [at(coinIn, 24, 30), at(caseGoldFull, 34, 27), at(hallMini, 62, 24), at(coinTax, 57, 33)],
  ),
  why: still(
    'if10s-why',
    'The gold Roth IRA case with a tall coin stack and the purple regular case with a shorter one. A small coin sits at the little town hall.',
    bench,
    [at(caseGoldFull, 8, 27), at(stackR30, 19, 16), at(caseOrchidFull, 36, 27), at(stackG30, 47, 16), at(hallMini, 62, 24), at(coinTax, 57, 33)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if10',
  width: 80,
  height: 60,
  frames: { driveway, bench, town },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    paycheck,
    'paycheck-walk': paycheckWalk,
    'paycheck-big': paycheckBig,
    fund,
    'case-teal': caseTeal,
    'case-teal-full': caseTealFull,
    'case-gold': caseGold,
    'case-gold-full': caseGoldFull,
    'case-orchid': caseOrchid,
    'case-orchid-full': caseOrchidFull,
    'hall-mini': hallMini,
    'office-mini': officeMini,
    'coin-gone': coinGone,
    'coin-his': coinHis,
    'coin-his2': coinHis2,
    'coin-in': coinIn,
    'coin-out': coinOut,
    'coin-pay': coinPay,
    'coin-earn': coinEarn,
    'coin-div': coinDiv,
    'coin-match': coinMatch,
    'coin-a1': coinA1,
    'coin-a2': coinA2,
    'coin-over': coinOver,
    'coin-d1': coinD1,
    'coin-d2': coinD2,
    'coin-tax': coinTax,
    'coin-tax2': coinTax2,
    'coin-tax3': coinTax3,
    'coin-job': coinJob,
    'coin-s-ghost': coinSGhost,
    'coin-s-dash': coinSDash,
    'stack-r': stackR,
    'stack-r10': stackR10,
    'stack-r30': stackR30,
    'stack-g': stackG,
    'stack-g10': stackG10,
    'stack-g30': stackG30,
    'arrow-up': arrowUp,
    'up-s': upSmall,
    'down-s': downSmall,
    tee,
    calendar,
    glint,
  },
  // Back to front: the buildings and cases, then the people, then paper, then money (a coin lies over
  // the case it drops into), then marks, light and Atlas.
  order: [
    'calendar',
    'hall-mini',
    'office-mini',
    'paycheck-big',
    'case-teal',
    'case-gold',
    'case-orchid',
    'case-teal-full',
    'case-gold-full',
    'case-orchid-full',
    'stack-r',
    'stack-g',
    'sriyan',
    'sid',
    'tee',
    'paycheck',
    'fund',
    'coin-in',
    'coin-out',
    'coin-his',
    'coin-his2',
    'coin-pay',
    'coin-earn',
    'coin-div',
    'coin-match',
    'coin-a1',
    'coin-a2',
    'coin-over',
    'coin-d1',
    'coin-d2',
    'coin-job',
    'coin-tax',
    'coin-tax2',
    'coin-tax3',
    'coin-gone',
    'arrow-up',
    'up-s',
    'down-s',
    'glint',
    'atlas',
  ],
};

/**
 * QA1's story art ("Shirts for Saturday"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw.
 *
 *   shop         Moon Tees on Elm Street at night, CF1's frame imported whole (cf1-story.ts): Deon behind the
 *                walnut counter under the moon sign. Story beats 1, 2, 3 and 5; question scenes.
 *   shop-rain    the same shop on a rainy night, CF1's `shop-slow` imported whole. Screen 6's question.
 *   shop-snow    the same shop in winter: snow on the street and falling past the window. Practice 12.
 *   workroom     CF1's Moon Tees workroom imported whole: Deon at the print bench by his printer. Practice 13.
 *   board-empty  the course kit's chalkboard close up, its axes drawn, no bars yet. Story beat 4 (the bars
 *                rise), the first toggle's first state.
 *   board-bakery the same board with one axis tick under each of the bakery's seven days. Practice 10.
 *   board        the same board with the ten Saturdays chalked in. The first toggle's Range and Average, the
 *                backtest toggle.
 *   board-next   the board with a dashed divider and a column for the next Saturday. The model toggle.
 *   board-blank  the chalkboard with no chart on it, for practice 11's two small charts.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and two question
 * scenes. A still never draws pixel Atlas: those cards show the floating one. `quant` is the course opener
 * itself (scenes/qa1-opener.ts), so the card that names quantitative finance points back to the first screen;
 * `miss` is the same desk with its screen redrawn (a guess and what happened moving apart).
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left at
 * (7, 23), Sid on the right at (59, 23), Deon drawn into the shop at (33, 22). Sriyan's log rests just
 * outside his hand at (21, 33); Sid holds it at (53, 33). The shirt pile on the counter at (48, 30). Sid's
 * gut bubble at (45, 18), clear of pixel Atlas at (43, 5). On the board, Atlas rests at (63, 5).
 *
 * Every frame keeps a moving layer; framed layers stay inside 32x32; rest costs stay under 900 rects.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { qa1Opener } from '../scenes/qa1-opener';
import { qaMoteWhite } from '../scenes/qa-kit';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { story as cf1Story } from './cf1-story';
import { SHOP_WINDOW } from './cf1-places';
import { spr } from './if1-props';
import { boardRoom, FRAME_GLINTS, MONITOR_PLOT, monitorMiss, shopSnowParts, snowfall, tallyDesk, type BoardOptions } from './qa1-places';
import {
  atlas,
  avgLine,
  bakery,
  BAKERY_TICKS,
  barHigh,
  barLow,
  barX,
  blanks,
  bubble,
  dial,
  dialAt,
  FEWEST_AT,
  glint,
  HOODIES,
  hoodies,
  LINE_X,
  log,
  logWalk,
  MOST_AT,
  NEXT_RANGE_AT,
  NEXT_UNKNOWN_AT,
  nextFair,
  nextRange,
  nextUnknown,
  printed,
  rowOf,
  RULE_TOP,
  rule12,
  rule15,
  rule30,
  SATURDAYS,
  satBars,
  sid,
  sidLine,
  sidWalk,
  sriyan,
  sriyanWalk,
  standA,
  standB,
} from './qa1-props';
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
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[], layers: SceneLayer[] = frame.layers): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], layers);

const twinkle = (periodMs: number, phase: number, min = 0.25) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── the shop ──────────────────────────────────────────────────────────────────────────────────────────── */

/** CF1's Moon Tees, unchanged: the same drawing every pathway's Moon Tees should be. */
const shop = cf1Story.frames.shop;
/** CF1's same shop on a rainy night (its `shop-slow`), unchanged: a different hour for screen 6's question. */
const shopRain = cf1Story.frames['shop-slow'];
/**
 * CF1's Moon Tees workroom, unchanged: the print bench where Deon prints, his printer on his left. Practice
 * 13's picture, so the true or false screen is not the shop strip of screen 2 again.
 */
const workroom = cf1Story.frames.workroom;

const shopSnow: SceneArt = {
  id: 'qa1s-shop-snow',
  label: 'Moon Tees on a snowy winter night: snow falling past the shop window onto a white street, Deon behind the counter under the moon sign.',
  width: W,
  height: H,
  base: ifCompose('qa1s-shop-snow-base', W, H, shopSnowParts().map((sprite) => ({ sprite, x: 0, y: 0 }))),
  layers: [...shop.layers, { sprite: snowfall, x: SHOP_WINDOW.x, y: SHOP_WINDOW.y }],
};

/* ── the chalkboard ────────────────────────────────────────────────────────────────────────────────────── */

/** The gold frame catching the light, out of step; chalk dust drifting up off the tray. */
const frameGlint = spr('qa1s-frame-glint', ['y']);
const boardLayers: SceneLayer[] = [
  ...FRAME_GLINTS.map((p, k): SceneLayer => ({ sprite: frameGlint, x: p.x, y: p.y, motion: twinkle(2300 + k * 400, k / 3, 0.2) })),
  { sprite: qaMoteWhite, x: 27, y: 43, motion: drift(3, 3600, 0.2) },
  { sprite: qaMoteWhite, x: 66, y: 43, motion: drift(3, 4100, 0.65) },
];
const board = (id: string, label: string, o: BoardOptions): SceneArt => ({ id, label, width: W, height: H, base: boardRoom(`${id}-base`, o), layers: boardLayers });

const boardEmpty = board('qa1s-board-empty', "Sriyan's chalkboard close up: a teal slate in a gold frame with two chalk axes, a line of chalk writing and a chalk shirt doodle.", { axes: true, bars: false, next: false });
const boardBars = board('qa1s-board', "Sriyan's chalkboard with ten white chalk bars, one for each of Moon Tees' last ten Saturdays, short and tall.", { axes: true, bars: true, next: false });
const boardNext = board('qa1s-board-next', "Sriyan's chalkboard with the ten Saturday bars, a dashed chalk divider, and an empty column for the next Saturday.", { axes: true, bars: true, next: true });
const boardBlank = board('qa1s-board-blank', 'A chalkboard close up: a teal slate in a gold frame with a line of chalk writing and a shirt doodle at the top.', { axes: false, bars: false, next: false });
const boardBakery = board('qa1s-board-bakery', 'A chalkboard close up with two chalk axes and a tick under each of seven days, ready for a chart.', { axes: true, bars: false, next: false, ticks: BAKERY_TICKS });

/* ── stills ────────────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const PILE_AT = { x: 48, y: 30 } as const;
const at = (sprite: IfStamp['sprite'], p: { x: number; y: number }): IfStamp => ({ sprite, x: p.x, y: p.y });
const RULE_15_AT = { x: LINE_X, y: RULE_TOP[15] } as const;

const stills: Record<string, SceneArt> = {
  range: still(
    'qa1s-range',
    "The ten Saturday bars on Sriyan's chalkboard, the shortest and the tallest chalked over in gold.",
    boardBars,
    [at(barLow, { x: barX(FEWEST_AT), y: rowOf(SATURDAYS[FEWEST_AT]) }), at(barHigh, { x: barX(MOST_AT), y: rowOf(SATURDAYS[MOST_AT]) })],
  ),
  average: still(
    'qa1s-average',
    "The ten Saturday bars on the chalkboard with a dashed gold line across them: some bars stand above it and some below.",
    boardBars,
    [at(avgLine, { x: LINE_X, y: rowOf(12) })],
  ),
  backtest: still(
    'qa1s-backtest',
    'The ten Saturday bars with a gold rule line across them and a gold dial on the axis: one tall bar runs past it in amber, the rest have dotted gaps.',
    boardBars,
    [at(rule15, RULE_15_AT), at(dial, dialAt(15))],
  ),
  unknown: still(
    'qa1s-unknown',
    'The tested rule on the ten Saturday bars, and past a dashed divider, the next Saturday as an empty dashed outline with a chalk question mark.',
    boardNext,
    [at(rule15, RULE_15_AT), at(dial, dialAt(15)), at(nextUnknown, NEXT_UNKNOWN_AT)],
  ),
  model: still(
    'qa1s-model',
    'The ten Saturday bars and, in the next Saturday column, a dashed gold box from the shortest bar to the tallest: the guess.',
    boardNext,
    [at(nextRange, NEXT_RANGE_AT)],
  ),
  tally: {
    id: 'qa1s-tally',
    label: "Sriyan's teal sales log open on a gold desk under a lamp: a blue hoodie at the top of the page and four rows of pencil tally marks, one per Saturday.",
    width: W,
    height: H,
    base: tallyDesk(HOODIES),
    layers: [{ sprite: qaMoteWhite, x: 5, y: 6, motion: drift(4, 3900, 0.3) }],
  },
  quant: { ...qa1Opener, id: 'qa1s-quant' },
  miss: {
    ...qa1Opener,
    id: 'qa1s-miss',
    label: "A quant at a desk late at night, the monitor showing a dashed gold guess climbing while the real line drops away from it.",
    base: ifCompose('qa1s-miss-base', W, H, [{ sprite: qa1Opener.base, x: 0, y: 0 }, { sprite: monitorMiss, x: MONITOR_PLOT.x, y: MONITOR_PLOT.y }]),
    // The opener's wobbling signal tip would sit on the redrawn screen.
    layers: qa1Opener.layers.filter((l) => l.sprite.id !== 'qa1-opener-line-tip'),
  },
  ending: still(
    'qa1s-ending',
    'At the Moon Tees counter, Sriyan holds his teal sales log, a pile of freshly printed shirts sits by Deon, and Sid stands on the right.',
    shop,
    [at(sriyan, SRIYAN_AT), at(log, SRIYAN_HOLDS), at(printed, PILE_AT), at(sid, SID_AT)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────────────── */

const SAT_IDS = satBars.map((_, i) => `sat-${String(i)}`);

export const story: StoryArt = {
  id: 'qa1',
  width: 80,
  height: 60,
  frames: {
    shop,
    'shop-rain': shopRain,
    'shop-snow': shopSnow,
    workroom,
    'board-empty': boardEmpty,
    board: boardBars,
    'board-next': boardNext,
    'board-blank': boardBlank,
    'board-bakery': boardBakery,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    log,
    'log-walk': logWalk,
    bubble,
    blanks,
    printed,
    hoodies,
    glint,
    ...Object.fromEntries(satBars.map((s, i) => [SAT_IDS[i], s])),
    'bar-low': barLow,
    'bar-high': barHigh,
    'sid-line': sidLine,
    'avg-line': avgLine,
    'rule-30': rule30,
    'rule-12': rule12,
    'rule-15': rule15,
    dial,
    'next-range': nextRange,
    'next-fair': nextFair,
    bakery,
    'stand-a': standA,
    'stand-b': standB,
  },
  // Back to front: the chart (bars, then the lines over them), the friends, what they hold and what lies on
  // the counter, then the thought bubble, light and Atlas over everything.
  order: [
    ...SAT_IDS,
    'bar-low',
    'bar-high',
    'avg-line',
    'sid-line',
    'rule-30',
    'rule-12',
    'rule-15',
    'dial',
    'next-range',
    'next-fair',
    'bakery',
    'stand-a',
    'stand-b',
    'sriyan',
    'sid',
    'log',
    'blanks',
    'printed',
    'hoodies',
    'bubble',
    'glint',
    'atlas',
  ],
};

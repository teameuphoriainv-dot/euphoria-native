/**
 * FA1's story art ("Which shirt sells best?"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. Moon Tees on Elm Street after closing, in the
 * Financial Analytics world's navy (fa1-props.ts FA1_PALETTE).
 *
 *   shop   inside Moon Tees: the window onto Elm Street over Sriyan's spot, the rail with the Moon, Star and
 *          Wave shirts, Deon behind his counter. Story beats 1, 2, 3 and 5; toggle 2's Decide state.
 *   board  the shop's chart board close up, a wall clock beside it. Story beat 4; toggles 1 and 2.
 *   log    the counter top close up, Sriyan's sales log open on it. Toggle 1's Collect state.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and two question
 * scenes. A still never draws pixel Atlas: those cards show the floating one. `pipeline` is the one still on
 * its own wall: the five steps as five small stations of the course's data works.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left at
 * (7, 23), Sid on the right at (59, 23), Deon drawn into the shop at DEON_AT. A held log rests just outside a
 * hand, never on a body: Sriyan's at (21, 33), Sid's at (53, 33). Pixel Atlas at (63, 5) in the shop and by
 * the board. Bars stand on the board's axis (their foot on row 37): totals 8 wide at x 13, 29 and 45, weekly
 * bars 6 wide at x 13, 22, 31, 40 and 49.
 *
 * Every frame keeps a moving layer; framed layers stay inside 32x32; rest costs stay under 900 rects.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { FA_MAP_LIGHTS, faLamp, faMapChase, faMoteGold, faMoteTeal, faPacketRun, faPipelineMap } from '../scenes/fa-kit';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import {
  atlas,
  barMoon,
  barMoonTypo,
  barStar,
  barWave,
  bubble,
  check,
  fspr,
  glint,
  keyMoon,
  keyStar,
  log,
  logWalk,
  mark,
  railMoon,
  railStar,
  railWave,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  starHeld,
  starStack,
  week1,
  week2,
  week3,
  week4,
  wkGuess,
  wkM1,
  wkM1Fix,
  wkM2,
  wkM3,
  wkM4,
  wkMiss,
  wkS1,
  wkS2,
  wkS3,
  wkS4,
} from './fa1-props';
import { BOARD, boardRoom, CLOCK, CONDUIT_Y, logDesk, MAP_AT, pipelineRoom, SHIRTS, shopRoom, shopStreet, STEP_XS, STEP_Y, TRACK_LIGHTS, WEEK_AT, WEEK_STEP, WINDOW } from './fa1-places';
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

const twinkle = (periodMs: number, phase: number, min = 0.25) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const sway = (periodMs: number, phase: number) => ({ kind: 'drift' as const, amp: 1, periodMs, phase });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── the shop ──────────────────────────────────────────────────────────────────────────────────── */

/** The street lamp's head, a star over Elm Street and the track lights' bulbs: small lights that breathe. */
const lampHead = fspr('fa1s-lamp-head', ['4y4']);
const star = fspr('fa1s-star', ['w']);
const bulb = fspr('fa1s-bulb', ['y5']);
const shirts: SceneLayer[] = [
  { sprite: railMoon, ...SHIRTS.moon, motion: sway(2900, 0.1) },
  { sprite: railStar, ...SHIRTS.star, motion: sway(3300, 0.55) },
  { sprite: railWave, ...SHIRTS.wave, motion: sway(3100, 0.8) },
];
const shop = scene(
  'fa1s-shop',
  'Inside Moon Tees after closing: Deon behind his counter, the Moon, Star and Wave shirts on a rail, a window onto Elm Street at night.',
  [{ sprite: shopStreet, x: 0, y: 0 }, { sprite: shopRoom, x: 0, y: 0 }],
  [
    ...shirts,
    { sprite: lampHead, x: WINDOW.x + 4, y: WINDOW.y + 5, motion: twinkle(2100, 0.2, 0.55) },
    { sprite: star, x: WINDOW.x + 11, y: WINDOW.y + 3, motion: twinkle(1900, 0.6, 0.2) },
    ...TRACK_LIGHTS.map((t, k): SceneLayer => ({ sprite: bulb, x: t.x + 1, y: t.y + 1, motion: twinkle(2600, k / 3, 0.7) })),
  ],
);

/* ── the board ─────────────────────────────────────────────────────────────────────────────────── */

/** The clock's minute hand turning, 5x5 centred on the face's pin, two pixels long, a quarter turn a frame. */
const HAND_UP = ['..D..', '..D..', '..D..', '.....', '.....'];
const clockHand = fspr('fa1s-clock-hand', HAND_UP, {
  frames: [HAND_UP, ['.....', '.....', '..DDD', '.....', '.....'], ['.....', '.....', '..D..', '..D..', '..D..'], ['.....', '.....', 'DDD..', '.....', '.....']],
  frameMs: 900,
});
/** The board's power light, on the frame's lower right. */
const boardLed = fspr('fa1s-board-led', ['N']);
const board = scene(
  'fa1s-board',
  "Moon Tees' chart board close up: dark glass with a faint grid and a chalk axis, markers on its lip, a wall clock beside it.",
  [{ sprite: boardRoom, x: 0, y: 0 }],
  [
    { sprite: clockHand, x: CLOCK.x + 2, y: CLOCK.y + 2 },
    { sprite: boardLed, x: BOARD.x1 - 3, y: BOARD.y1 - 2, motion: twinkle(1700, 0.1, 0.35) },
    { sprite: faMoteTeal, x: 68, y: 40, motion: drift(6, 3600, 0.2) },
  ],
);

/* ── the log, open on the counter ──────────────────────────────────────────────────────────────── */

const logFrame = scene(
  'fa1s-log',
  "Sriyan's sales log open on the Moon Tees counter: a table headed by the Moon, Star and Wave shirts, notes and a pencil, receipts beside it.",
  [{ sprite: logDesk, x: 0, y: 0 }],
  [
    { sprite: faMoteGold, x: 5, y: 14, motion: drift(5, 3900, 0.1) },
    { sprite: faMoteGold, x: 74, y: 30, motion: drift(6, 4300, 0.6) },
    { sprite: faMoteTeal, x: 6, y: 40, motion: drift(5, 3500, 0.4) },
  ],
);

/* ── the pipeline wall (the takeaway's still) ──────────────────────────────────────────────────── */

/** Data runs left to right and changes colour as it goes: blue raw, teal clean, green found, gold decided. */
const packets = faPacketRun('fa1s-packets', 72, [[STEP_XS[1] - 4, 'B'], [STEP_XS[2] - 4, 'T'], [STEP_XS[4] - 4, 'N'], [80, 'y']], 6, 170);
const pipelineWall = scene(
  'fa1s-pipeline-wall',
  "The course's pipeline map lit over five small stations joined by a pipe: a log, a check, three bars, a dashed bar and a Star shirt.",
  [{ sprite: pipelineRoom, x: 0, y: 0 }, { sprite: faPipelineMap, ...MAP_AT }],
  [
    // The map lights each step in turn, then all five (the course opener's own chase).
    { sprite: faMapChase, x: MAP_AT.x + FA_MAP_LIGHTS.x, y: MAP_AT.y + FA_MAP_LIGHTS.y },
    { sprite: packets, x: 4, y: CONDUIT_Y },
    ...STEP_XS.map((x, k): SceneLayer => ({ sprite: faLamp, x: x + 5, y: STEP_Y + 10, motion: twinkle(1400, k / 5, 0.3) })),
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 53, y: 33 } as const;
const WEEKS: IfStamp[] = [week1, week2, week3, week4].map((sprite, k) => ({ sprite, x: WEEK_AT.x, y: WEEK_AT.y + k * WEEK_STEP }));
/** Weekly bars on the board: column k's left edge, and the top row a bar `tall` rows high starts on. */
const COL = [13, 22, 31, 40, 49] as const;
const top = (tall: number) => 38 - tall;

const stills: Record<string, SceneArt> = {
  log: still('fa1s-log-still', "Sriyan's sales log open on the counter: four weeks of sales written under the Moon, Star and Wave shirts.", logFrame, WEEKS),
  fixed: still(
    'fa1s-fixed',
    "The Moon shirt's four weeks on the board, small bars stepping down, the first week's bar fixed to its real size with a teal check over it.",
    board,
    [
      { sprite: keyMoon, x: 52, y: 9 },
      { sprite: wkM1Fix, x: COL[0], y: top(30) },
      { sprite: wkM2, x: COL[1], y: top(8) },
      { sprite: wkM3, x: COL[2], y: top(6) },
      { sprite: wkM4, x: COL[3], y: top(4) },
      { sprite: check, x: COL[0], y: 21 },
    ],
  ),
  typo: still(
    'fa1s-typo',
    "The board's three totals added up with the typo still in: the Moon shirt's bar, in amber, towers over the Star and Wave bars.",
    board,
    [
      { sprite: barMoonTypo, x: 13, y: 38 - 30 },
      { sprite: barStar, x: 29, y: 38 - 26 },
      { sprite: barWave, x: 45, y: 38 - 18 },
      { sprite: mark, x: 22, y: 9 },
    ],
  ),
  model: still(
    'fa1s-model',
    "The Star shirt's four weeks on the board, gold bars climbing in even steps, and a dashed gold outline one step higher for next week.",
    board,
    [
      { sprite: keyStar, x: 11, y: 9 },
      { sprite: wkS1, x: COL[0], y: top(4) },
      { sprite: wkS2, x: COL[1], y: top(8) },
      { sprite: wkS3, x: COL[2], y: top(12) },
      { sprite: wkS4, x: COL[3], y: top(16) },
      { sprite: wkGuess, x: COL[4], y: top(20) },
    ],
  ),
  miss: still(
    'fa1s-miss',
    "The Star shirt's climbing bars and the dashed outline of the guess for next week, with a shorter solid bar inside it: what really sold.",
    board,
    [
      { sprite: keyStar, x: 11, y: 9 },
      { sprite: wkS1, x: COL[0], y: top(4) },
      { sprite: wkS2, x: COL[1], y: top(8) },
      { sprite: wkS3, x: COL[2], y: top(12) },
      { sprite: wkS4, x: COL[3], y: top(16) },
      { sprite: wkMiss, x: COL[4], y: top(20) },
    ],
  ),
  analytics: still(
    'fa1s-analytics',
    'Sriyan holds his teal sales log and Sid holds one of the new gold Star shirts, either side of Deon at the Moon Tees counter.',
    shop,
    // No stack here: the Decide state just showed it, and on the counter it would run into Sid's shirt.
    [
      { sprite: sriyan, ...SRIYAN_AT },
      { sprite: log, ...SRIYAN_HOLDS },
      { sprite: sid, ...SID_AT },
      { sprite: starHeld, ...SID_HOLDS },
    ],
  ),
  pipeline: pipelineWall,
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'fa1',
  width: 80,
  height: 60,
  frames: { shop, board, log: logFrame },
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
    'star-stack': starStack,
    glint,
    'week-1': week1,
    'week-2': week2,
    'week-3': week3,
    'week-4': week4,
    'bar-moon': barMoon,
    'bar-star': barStar,
    'bar-wave': barWave,
    'wk-m1': wkM1,
    'wk-m1-fix': wkM1Fix,
    'wk-m2': wkM2,
    'wk-m3': wkM3,
    'wk-m4': wkM4,
    'wk-s1': wkS1,
    'wk-s2': wkS2,
    'wk-s3': wkS3,
    'wk-s4': wkS4,
    'wk-guess': wkGuess,
    'key-moon': keyMoon,
    'key-star': keyStar,
    check,
  },
  // Back to front: the friends, then what they hold and what lies on the counter, then the chart, and
  // light and Atlas over everything.
  order: [
    'sriyan',
    'sid',
    'log',
    'star-stack',
    'bubble',
    'week-1',
    'week-2',
    'week-3',
    'week-4',
    'bar-moon',
    'bar-star',
    'bar-wave',
    'wk-m1',
    'wk-m2',
    'wk-m3',
    'wk-m4',
    'wk-s1',
    'wk-s2',
    'wk-s3',
    'wk-s4',
    'wk-guess',
    'key-moon',
    'key-star',
    'check',
    'glint',
    'atlas',
  ],
};

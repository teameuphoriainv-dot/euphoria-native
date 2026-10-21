/**
 * IF24's story art ("A month of practice", the short lesson between lesson 23's "Sell and wait?" and
 * lesson 25's "Day 30 at Moon Tees"): every picture the native lesson's story, toggle, idea and takeaway
 * cards and its question scenes draw. Back in Moon Tees' garage, where lessons 22 and 23 left the friends and
 * where lesson 25 finds them on day 30, on the IF opener's moonlit night.
 *
 *   garage   IF4's Moon Tees garage, recomposed unchanged as IF25 does (moon window, lamp over the sign,
 *            shirts on the line, Deon behind his workbench). The story's three beats.
 *   journal  Sriyan's practice journal open on the workbench on day 1 (if24-places.ts practiceSpread): three
 *            rule lines with empty slots, four blank week lines. The toggle, practice 1's question scene.
 *   bench    IF4's workbench close up, recomposed as IF25 does (moon sign, a shirt on a hanger). Practice 2's
 *            question scene: IF25's two grey journals, Ana's and Ben's, in IF25's own spots.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and practice 3's scene;
 * a still never draws pixel Atlas (those cards show the floating one).
 *   days   REAL: on lesson 23's chalkboard, May 2025's 21 days and the 9 years 2017 to 2025, green up and
 *          amber down (FRED SP500; if24-places.ts daysBoard).
 *   day-1  the three friends with their practice journals, still closed: the month about to start.
 *
 * FIGURES DRAWN INTO A FRAME (story-motion-pin finds them): only Deon, in `garage`, at IF4's DEON_AT
 * (33, 22).
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan on the left at (7, 23), Sid on the right at
 * (59, 23), lesson 22's, 23's and 25's spots. A held thing rests just outside a hand: Sriyan's at (21, 33),
 * Sid's at (54, 33); Deon's journal stands on the bench in front of his apron at (35, 30), IF25's spot.
 * Pixel Atlas sits between the window and the lamp at (21, 6), IF4's and IF25's spot.
 *
 * COMPOSED FROM the shared cast, IF1's lamp, IF4's garage and bench, IF6's and IF23's piece of Sid's fund,
 * IF25's journals, calendar icon, page arrow, bench wall and page corner, lesson 23's chalkboard and this
 * lesson's places and props, all imported read-only (no other lesson's story module, so this lesson's chunk
 * carries none of their other pictures). Every frame keeps a moving layer, framed layers stay inside 32x32
 * and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, ifStar, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan } from './cast';
import { lanternHead, spr } from './if1-props';
import { BENCH_LAMP, benchClose, GARAGE_LAMP, GARAGE_WINDOW, garageRoom, garageSky, tee } from './if4-places';
import { glint } from './if4-props';
import { fpSid } from './if6-props';
import { BOARD, BOARD_LAMP } from './if23-places';
import { fpSidDim, fpSidWalk } from './if23-props';
import { benchCordPatch, benchWall, CORNER, HANGER_AT, hangingTee, journalCord, pageCorner } from './if25-places';
import { icoCheck, journalA, journalB, journalDeon, journalSid, journalSri, pageDrop } from './if25-props';
import { daysBoard, JOURNAL_LAMP, practiceSpread } from './if24-places';
import { coinPretend, icoFelt, icoWhy } from './if24-props';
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

/* ── the garage: IF4's, recomposed as IF25 does ────────────────────────────────────────────────── */

const garage = scene(
  'if24s-garage',
  "Inside Moon Tees at night: Deon behind his workbench under a hanging lamp and the shop's moon sign, shirts drying on a line, the moon in the window.",
  [
    { sprite: garageSky, x: 0, y: 0 },
    { sprite: garageRoom, x: 0, y: 0 },
    { sprite: lanternHead, x: GARAGE_LAMP.x, y: GARAGE_LAMP.y },
  ],
  [
    { sprite: ifFlame, x: GARAGE_LAMP.x + 1, y: GARAGE_LAMP.y + 3 },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 8, y: GARAGE_WINDOW.y + 2, motion: twinkle(2300, 0.1) },
    { sprite: ifStar, x: GARAGE_WINDOW.x + 12, y: GARAGE_WINDOW.y + 5, motion: twinkle(1900, 0.6, 0.3) },
    { sprite: tee, x: 65, y: 7, motion: sway(2600, 0.3) },
  ],
);

/* ── the bench close up: IF4's, recomposed as IF25 does ────────────────────────────────────────── */

const bench = scene(
  'if24s-bench',
  "The Moon Tees workbench close up under a hanging lamp: the shop's round moon sign on the wall, a finished shirt on a hanger by the lamp.",
  [{ sprite: benchClose, x: 0, y: 0 }, { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y }, { sprite: benchWall, x: 0, y: 0 }],
  [
    { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
    { sprite: hangingTee, x: HANGER_AT.x, y: HANGER_AT.y, motion: sway(2600, 0.3) },
    { sprite: ifGoldMote, x: 64, y: 13, motion: drift(5, 3100, 0.2) },
    { sprite: ifGoldMote, x: 72, y: 16, motion: drift(4, 2700, 0.7) },
  ],
);

/* ── Sriyan's practice journal, day 1 ──────────────────────────────────────────────────────────── */

const journal = scene(
  'if24s-journal',
  "Sriyan's teal practice journal lies open on the Moon Tees workbench under a lamp: three rule lines on the left page, four blank week lines on the right.",
  [
    { sprite: benchClose, x: 0, y: 0 },
    { sprite: benchCordPatch, x: BENCH_LAMP.x + 2, y: 0 },
    { sprite: journalCord, x: JOURNAL_LAMP.x + 2, y: 0 },
    { sprite: lanternHead, x: JOURNAL_LAMP.x, y: JOURNAL_LAMP.y },
    { sprite: practiceSpread, x: 0, y: 0 },
  ],
  [
    { sprite: ifFlame, x: JOURNAL_LAMP.x + 1, y: JOURNAL_LAMP.y + 3 },
    { sprite: pageCorner, x: CORNER.x, y: CORNER.y },
    { sprite: ifGoldMote, x: 18, y: 12, motion: drift(4, 3300, 0.15) },
    { sprite: ifGoldMote, x: 30, y: 11, motion: drift(5, 2900, 0.65) },
  ],
);

/* ── stills (idea and takeaway cards, and practice 3's question scene; never pixel Atlas) ──────── */

/** Lesson 23's board under its lamp, as if23-story.ts lays it, with this lesson's real days and years. */
const days = scene(
  'if24s-days',
  "Lesson 23's chalkboard under the lamp: a row of thin day ticks, green above the line and amber below, over a row of nine wide year cards, two of them amber.",
  [{ sprite: daysBoard, x: 0, y: 0 }, { sprite: lanternHead, x: BOARD_LAMP.x, y: BOARD_LAMP.y }],
  [
    { sprite: ifFlame, x: BOARD_LAMP.x + 1, y: BOARD_LAMP.y + 3 },
    { sprite: spr('if24s-rail-glint', ['y']), x: BOARD.x + 26, y: BOARD.y, motion: twinkle(2600, 0.3, 0.3) },
    { sprite: { ...ifGoldMote, id: 'if24s-mote-days' }, x: 49, y: 5, motion: drift(3, 3300, 0.2) },
    { sprite: spr('if24s-dust', ['x']), x: 66, y: 46, motion: drift(4, 3900, 0.6) },
  ],
);

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 54, y: 33 } as const;
const DEON_BOOK = { x: 35, y: 30 } as const;

const stills: Record<string, SceneArt> = {
  days,
  'day-1': still(
    'if24s-day-1',
    'Day 1 at Moon Tees: Sriyan and Sid hold their new practice journals, still closed, and Deon has his on the bench between them.',
    garage,
    [
      { sprite: journalDeon, ...DEON_BOOK },
      { sprite: sriyan, ...SRIYAN_AT },
      { sprite: journalSri, ...SRIYAN_HOLDS },
      { sprite: sid, ...SID_AT },
      { sprite: journalSid, ...SID_HOLDS },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if24',
  width: 80,
  height: 60,
  frames: { garage, journal, bench },
  stills,
  actors: {
    sriyan,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'fp-sid': fpSid,
    'fp-sid-walk': fpSidWalk,
    'fp-sid-dim': fpSidDim,
    'coin-pretend': coinPretend,
    'journal-sri': journalSri,
    'journal-sid': journalSid,
    'journal-deon': journalDeon,
    'journal-a': journalA,
    'journal-b': journalB,
    'ico-why': icoWhy,
    'ico-check': icoCheck,
    'ico-felt': icoFelt,
    'page-drop': pageDrop,
    glint,
  },
  // Back to front: Deon's journal behind the friends' hands, the people and what they hold, the icons and
  // the arrow lying on paper, then light and air (the pretend coin, a glint, Atlas) over everything.
  order: [
    'journal-deon',
    'sriyan',
    'sid',
    'journal-sri',
    'journal-sid',
    'fp-sid',
    'journal-a',
    'journal-b',
    'ico-why',
    'ico-check',
    'ico-felt',
    'page-drop',
    'coin-pretend',
    'glint',
    'atlas',
  ],
};

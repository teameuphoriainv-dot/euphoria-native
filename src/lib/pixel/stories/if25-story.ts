/**
 * IF25's story art ("Day 30 at Moon Tees"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. The course's last lesson goes back to IF4's
 * place, Deon's garage, on the same moonlit night, so the three friends meet where the course left
 * them.
 *
 *   garage     IF4's Moon Tees garage, recomposed unchanged (moon window, lamp over the sign, shirts on
 *              the line, Deon behind his workbench). Story beats 1 to 5, the screen 2 and 3 toggles.
 *   bench      IF4's workbench close up under its lamp, the shop's moon sign and a shirt on a hanger on
 *              the wall (if25-places.ts `benchWall`). Screen 11's question, the `years` still.
 *   journal    Deon's practice journal open on the workbench, one pencil line a week. Screen 5's
 *              toggle, screen 12's question, the `rule-card` still.
 *   plan-wall  Sriyan's one-page plan pinned to the garage wall, six lines in pencil. Screen 7.
 *   board      the garage with three blank plan pages on a cork strip over the three friends, Deon
 *              behind his bench. Screen 9's toggle, screen 13's question, the `graduation` still.
 *
 * FIGURES DRAWN INTO A FRAME (no character or label may touch them; story-motion-pin's FIGURES):
 *   Deon (cast.ts `deon`) at DEON_AT (33, 22), in `garage` (IF4's garageRoom) and `board` (boardRoom).
 *   No other frame draws a person.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen
 * 14's question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left
 * at (7, 23), Sid on the right at (59, 23), Deon drawn into the middle. A held thing rests just
 * outside a hand: Sriyan's at (21, 33), Sid's at (54, 33), the phone at (55, 33). Deon's journal stands
 * on the bench in front of his apron at (35, 30).
 *
 * COMPOSED from the kit, the shared cast and IF1's and IF4's story props and places, all imported
 * read-only (never IF4's story module, so this lesson's chunk carries none of IF4's other pictures).
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900
 * rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, ifStar, type IfStamp } from '../scenes/if-kit';
import { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { calendar, lanternHead, spr } from './if1-props';
import { BENCH_LAMP, benchClose, DEON_AT, GARAGE_LAMP, GARAGE_WINDOW, garageRoom, garageSky, tee } from './if4-places';
import { glint, printerNew, upL, upS } from './if4-props';
import {
  BOARD_LAMP,
  benchCordPatch,
  benchWall,
  boardRoom,
  CORNER,
  HANGER_AT,
  hangingTee,
  JOURNAL_LAMP,
  journalCord,
  journalSpread,
  PAGE_XS,
  PLAN_ICON_X,
  PLAN_LAMP,
  pageCorner,
  planLineY,
  planWall,
} from './if25-places';
import {
  check,
  cross,
  downDash,
  icoAdd,
  icoCheck,
  icoDrop,
  icoGoal,
  icoMix,
  icoRule,
  journalA,
  journalB,
  journalDeon,
  journalDeonOpen,
  journalSid,
  journalSidWalk,
  journalSri,
  journalSriWalk,
  mark,
  mixLong,
  mixLongB,
  mixNear,
  page,
  pageDrop,
  phone,
  ruleCard,
} from './if25-props';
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
const sway = (periodMs: number, phase: number) => ({ kind: 'drift' as const, amp: 1, periodMs, phase });

/* ── the garage and the bench: IF4's, recomposed ───────────────────────────────────────────────── */

const garage = scene(
  'if25s-garage',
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

const bench = scene(
  'if25s-bench',
  "The Moon Tees workbench close up under a hanging lamp: the shop's round moon sign on the wall, a finished shirt on a hanger by the lamp.",
  [{ sprite: benchClose, x: 0, y: 0 }, { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y }, { sprite: benchWall, x: 0, y: 0 }],
  [
    { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
    { sprite: hangingTee, x: HANGER_AT.x, y: HANGER_AT.y, motion: sway(2600, 0.3) },
    { sprite: ifGoldMote, x: 64, y: 13, motion: drift(5, 3100, 0.2) },
    { sprite: ifGoldMote, x: 72, y: 16, motion: drift(4, 2700, 0.7) },
  ],
);

/* ── the journal, open on the bench ────────────────────────────────────────────────────────────── */

const journal = scene(
  'if25s-journal',
  'A practice journal lies open on the Moon Tees workbench under a lamp: one pencil line for each week on the left page, the right page waiting.',
  [
    { sprite: benchClose, x: 0, y: 0 },
    { sprite: benchCordPatch, x: BENCH_LAMP.x + 2, y: 0 },
    { sprite: journalCord, x: JOURNAL_LAMP.x + 2, y: 0 },
    { sprite: lanternHead, x: JOURNAL_LAMP.x, y: JOURNAL_LAMP.y },
    { sprite: journalSpread, x: 0, y: 0 },
  ],
  [
    { sprite: ifFlame, x: JOURNAL_LAMP.x + 1, y: JOURNAL_LAMP.y + 3 },
    { sprite: pageCorner, x: CORNER.x, y: CORNER.y },
    { sprite: ifGoldMote, x: 18, y: 12, motion: drift(4, 3300, 0.15) },
    { sprite: ifGoldMote, x: 30, y: 11, motion: drift(5, 2900, 0.65) },
  ],
);

/* ── the plan on the wall ──────────────────────────────────────────────────────────────────────── */

const planWallFrame = scene(
  'if25s-plan-wall',
  "Sriyan's plan pinned to the garage wall with two teal pins: one tall page, six lines written in pencil, each with an empty box at its start.",
  [{ sprite: planWall, x: 0, y: 0 }, { sprite: lanternHead, x: PLAN_LAMP.x, y: PLAN_LAMP.y }],
  [
    { sprite: ifFlame, x: PLAN_LAMP.x + 1, y: PLAN_LAMP.y + 3 },
    { sprite: ifGoldMote, x: 69, y: 15, motion: drift(5, 3200, 0.3) },
    { sprite: ifGoldMote, x: 73, y: 18, motion: drift(4, 2800, 0.8) },
  ],
);

/* ── the board ─────────────────────────────────────────────────────────────────────────────────── */

const board = scene(
  'if25s-board',
  'The Moon Tees garage with three blank plan pages pinned on a cork strip across the wall, Deon behind his workbench under them.',
  [{ sprite: boardRoom, x: 0, y: 0 }, { sprite: lanternHead, x: BOARD_LAMP.x, y: BOARD_LAMP.y }],
  [
    { sprite: ifFlame, x: BOARD_LAMP.x + 1, y: BOARD_LAMP.y + 3 },
    { sprite: ifGoldMote, x: 26, y: 14, motion: drift(5, 3400, 0.1) },
    { sprite: ifGoldMote, x: 54, y: 16, motion: drift(4, 2900, 0.55) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 54, y: 33 } as const;
const DEON_BOOK = { x: 35, y: 30 } as const;
const friends: IfStamp[] = [
  { sprite: sriyan, ...SRIYAN_AT },
  { sprite: journalSri, ...SRIYAN_HOLDS },
  { sprite: sid, ...SID_AT },
  { sprite: journalSid, ...SID_HOLDS },
];
/** A pushpin for a card on the wall, gold. */
const goldPin = spr('if25s-gold-pin', ['yG', 'Gg']);
/** The `years` calendar keeps turning its page: a year going by, then a rest, again and again. */
const CAL = calendar.frames ?? [calendar.rows];
const yearsGoBy = spr('if25s-years', calendar.rows, { frames: [CAL[0], CAL[0], CAL[0], CAL[0], CAL[0], CAL[1], CAL[2], CAL[3]], frameMs: 180 });

const stills: Record<string, SceneArt> = {
  outcome: still(
    'if25s-outcome',
    'Sriyan and Sid hold their journals on either side of Deon at the Moon Tees bench. A small green up arrow floats by Sriyan, a big one by Sid.',
    garage,
    [{ sprite: journalDeon, ...DEON_BOOK }, ...friends, { sprite: upS, x: 23, y: 20 }, { sprite: upL, x: 52, y: 17 }],
  ),
  process: still(
    'if25s-process',
    'Sriyan and Sid hold their journals by the Moon Tees bench: a teal check by Sriyan, who kept his plan, and an amber cross by Sid, who broke his.',
    garage,
    [{ sprite: journalDeon, ...DEON_BOOK }, ...friends, { sprite: check, x: 23, y: 19 }, { sprite: cross, x: 52, y: 19 }],
  ),
  'day-30': still(
    'if25s-day-30',
    'Day 30 at Moon Tees: Sriyan and Sid hold their journals, and Deon holds his open on the bench between them.',
    garage,
    [{ sprite: journalDeonOpen, ...DEON_BOOK }, ...friends],
  ),
  years: still(
    'if25s-years-still',
    "A wall calendar over the Moon Tees workbench turns its pages, year after year, above Deon's closed journal.",
    bench,
    [{ sprite: journalDeon, x: 34, y: 29 }],
    [{ sprite: yearsGoBy, x: 36, y: 14 }],
  ),
  'rule-card': still(
    'if25s-rule-card',
    "Deon's open journal on the bench: three amber marks on one week's line, and a small white rule card with a teal top on the next page.",
    journal,
    [0, 1, 2].map((k): IfStamp => ({ sprite: mark, x: 27 + 4 * k, y: 24 })).concat([{ sprite: ruleCard, x: 47, y: 20 }]),
  ),
  'deon-calm': still(
    'if25s-deon-calm',
    'Deon at his bench on a calm night, his journal closed in front of him and his rule card pinned on the wall beside him.',
    garage,
    [{ sprite: journalDeon, ...DEON_BOOK }, { sprite: ruleCard, x: 21, y: 20 }, { sprite: goldPin, x: 26, y: 19 }],
  ),
  'plan-page': still(
    'if25s-plan-page',
    "Sriyan's one-page plan on the garage wall with all six lines lit: a gold flag, an amber down arrow, a mix of three colours, a coin with a plus, a calendar and a rule card.",
    planWallFrame,
    [icoGoal, icoDrop, icoMix, icoAdd, icoCheck, icoRule].map((sprite, k): IfStamp => ({ sprite, x: PLAN_ICON_X, y: planLineY(k) })),
  ),
  'sriyan-page': still(
    'if25s-sriyan-page',
    "Sriyan holds his finished one-page plan in the Moon Tees garage, Deon at the bench beside him with his journal closed.",
    garage,
    [{ sprite: journalDeon, ...DEON_BOOK }, { sprite: sriyan, ...SRIYAN_AT }, { sprite: page, ...SRIYAN_HOLDS }],
  ),
  'deon-goal': still(
    'if25s-deon-goal',
    "Deon at his bench with the Moon Tees printer in front of him and a calendar pinned on the wall beside him: his goal and his timing.",
    garage,
    [{ sprite: printerNew, x: 35, y: 29 }, { sprite: calendar, x: 22, y: 18 }],
  ),
  graduation: still(
    'if25s-graduation',
    'Three finished plans pinned over the three friends: mostly purple over Sriyan and over Sid, mostly teal over Deon at his bench.',
    board,
    [...friends, { sprite: mixLong, x: PAGE_XS[0] + 2, y: 12 }, { sprite: mixNear, x: PAGE_XS[1] + 2, y: 12 }, { sprite: mixLongB, x: PAGE_XS[2] + 2, y: 12 }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if25',
  width: 80,
  height: 60,
  frames: {
    garage,
    bench,
    journal,
    'plan-wall': planWallFrame,
    board,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'journal-sri': journalSri,
    'journal-sri-walk': journalSriWalk,
    'journal-sid': journalSid,
    'journal-sid-walk': journalSidWalk,
    'journal-deon': journalDeon,
    'journal-deon-open': journalDeonOpen,
    'journal-a': journalA,
    'journal-b': journalB,
    phone,
    check,
    cross,
    'down-dash': downDash,
    mark,
    'rule-card': ruleCard,
    page,
    'ico-goal': icoGoal,
    'ico-drop': icoDrop,
    'ico-mix': icoMix,
    'ico-add': icoAdd,
    'ico-check': icoCheck,
    'ico-rule': icoRule,
    'mix-long': mixLong,
    'mix-long-b': mixLongB,
    'mix-near': mixNear,
    'up-s': upS,
    'up-l': upL,
    // The lesson data's id; only screen 5 stamps it, on Deon's white page, so it is drawn for paper
    // (IF4's down-m read as an amber diamond there).
    'down-m': pageDrop,
    glint,
    'printer-new': printerNew,
    calendar,
  },
  // Back to front (lesson-spec.md section 3.5). Deon's journal and the printer stand behind the
  // friends' hands; the line icons and the rule card lie on paper; markers, a glint and Atlas are
  // light and air over everything.
  order: [
    'journal-deon',
    'printer-new',
    'sriyan',
    'sid',
    'journal-sri',
    'journal-sid',
    'journal-a',
    'journal-b',
    'phone',
    'page',
    'mix-long',
    'mix-long-b',
    'mix-near',
    'ico-goal',
    'ico-drop',
    'ico-mix',
    'ico-add',
    'ico-check',
    'ico-rule',
    'rule-card',
    'mark',
    'up-s',
    'up-l',
    'down-m',
    'down-dash',
    'check',
    'cross',
    'calendar',
    'glint',
    'atlas',
  ],
};

/** Deon is a figure drawn into `garage` and `board`; exported for story-motion-pin's FIGURES entry. */
export const FIGURE_DEON = { name: 'Deon', sprite: deon, at: DEON_AT } as const;

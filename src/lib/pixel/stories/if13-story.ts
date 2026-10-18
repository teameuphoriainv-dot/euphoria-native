/**
 * IF13's story art ("Moon Tees' great year"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. A year after IF4, in IF4's world with the shared
 * cast: Moon Tees has a great year, Deon pays its owners a dividend for each share, and Sid uses his to
 * buy one more share.
 *
 *   garage          IF4's, as it is: inside Moon Tees, Deon behind his bench. Beats 2 and 3, screen 2,
 *                   screen 3's question.
 *   driveway-busy   IF4's: the garage from outside on a great night. Beats 1, 4 and 5, screen 8, screen
 *                   10's question.
 *   driveway-slow   IF4's: a slow night. Screen 8 "Worth went down", screen 13's question.
 *   driveway        IF4's: an ordinary night. Only under the `friends` still.
 *   boards          NEW (if13-places.ts): two felt boards on the garage wall over the bench, under a
 *                   hanging lamp. Screens 4, 5 and 7, and the questions of 6, 11 and 12.
 *
 * FIGURES DRAWN INTO THE FRAMES (no actor or label may touch them; story-motion-pin's FIGURES entry):
 * Deon, front-facing, at DEON_AT (33, 22) in garage, driveway, driveway-busy and driveway-slow, and in
 * every still built on them. The boards frame draws no one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan at (7, 23)
 * holding at (21, 33); Sid at (59, 23) holding at (54, 33); things leaving Deon start at his right
 * hand (45, 34); pixel Atlas indoors at (21, 6), outdoors at (62, 5). On the boards, shares or a price
 * count in from (11, 9), coins from (49, 9), 5 to a row.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen 14's
 * question. A still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM IF4's art and the kit, all imported read-only. IF4's frames are module-local in
 * if4-story.ts, so they are reached through its `story`; both art modules load lazily, so IF4's art
 * loads with IF13's only when IF13 opens. Every frame keeps a moving layer, framed layers stay inside
 * 32x32 and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, type IfStamp } from '../scenes/if-kit';
import { lanternHead, spr } from './if1-props';
import { story as if4 } from './if4-story';
import { atlas, coinB, coinDiv, glint, note, piece, pieceBig, printerGhost, printerNew, sid, sidWalk, sriyan, sriyanWalk } from './if4-props';
import { BOARD_L, BOARD_R, boardsWall, COINS_AT, LAMP, SHARES_AT } from './if13-places';
import {
  coinOne,
  coinOneGhost,
  coinS,
  coinSGhost,
  noteWalk,
  pieceWalk,
  share,
  shareNew,
  stackKeep,
  stackPay,
  stackTop,
} from './if13-props';
import type { StoryArt } from './types';
import type { PixelSprite } from '../types';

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

/** One of IF4's frames, by its id there. A missing one is an authoring error, so it fails loudly. */
function if4Frame(id: string): SceneArt {
  const frame = if4.frames[id];
  if (!frame) throw new Error(`if13 story: IF4 has no frame "${id}"`);
  return frame;
}

const twinkle = (periodMs: number, phase: number, min: number) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── IF4's places, as they are ─────────────────────────────────────────────────────────────────── */

const garage = if4Frame('garage');
const driveway = if4Frame('driveway');
const drivewayBusy = if4Frame('driveway-busy');
const drivewaySlow = if4Frame('driveway-slow');

/* ── the boards ────────────────────────────────────────────────────────────────────────────────── */

/** The lamp catching the brass corners nearest it: a white point that comes and goes. */
const brassGlint = spr('if13s-brass-glint', ['w']);

const boards = scene(
  'if13s-boards',
  'The Moon Tees garage wall over the workbench, lit by a hanging lamp: two dark green felt boards in wooden frames with brass corners.',
  [{ sprite: boardsWall, x: 0, y: 0 }, { sprite: lanternHead, x: LAMP.x, y: LAMP.y }],
  [
    { sprite: ifFlame, x: LAMP.x + 1, y: LAMP.y + 3 },
    { sprite: ifGoldMote, x: 38, y: 18, motion: drift(5, 3100, 0.2) },
    { sprite: ifGoldMote, x: 42, y: 23, motion: drift(4, 2700, 0.7) },
    { sprite: brassGlint, x: BOARD_L.x + BOARD_L.w - 1, y: BOARD_L.y, motion: twinkle(2300, 0.15, 0) },
    { sprite: brassGlint, x: BOARD_R.x, y: BOARD_R.y, motion: twinkle(2900, 0.6, 0) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 54, y: 33 } as const;
const PRINTER_AT = { x: 35, y: 29 } as const;
const GHOST_PRINTER_AT = { x: 61, y: 36 } as const;

/** n copies of a 3x4 sprite laid out exactly as StoryStage lays out a count (story.ts copyAt): 5 to a row, gap 1. */
const count = (sprite: PixelSprite, at: { x: number; y: number }, n: number): IfStamp[] =>
  Array.from({ length: n }, (_, k) => ({ sprite, x: at.x + (k % 5) * 4, y: at.y + Math.floor(k / 5) * 5 }));
/** The 21st copy: the first slot of the fifth row. */
const NEXT_SLOT = { x: SHARES_AT.x, y: SHARES_AT.y + 4 * 5 } as const;

/** The year's money on the bench, flush: the costs on top, the part paid out, the part kept. */
const stack = (top: boolean, pay: boolean): IfStamp[] => [
  ...(top ? [{ sprite: stackTop, x: 50, y: 17 }] : []),
  ...(pay ? [{ sprite: stackPay, x: 50, y: 31 }] : []),
  { sprite: stackKeep, x: 50, y: 33 },
];

const stills: Record<string, SceneArt> = {
  profit: still(
    'if13s-profit',
    "Deon behind his bench in the Moon Tees garage. Beside the printer stands a short stack of three coins: what's left after the costs.",
    garage,
    [{ sprite: printerNew, ...PRINTER_AT }, ...stack(false, true)],
  ),
  choice: still(
    'if13s-choice',
    'Two coins kept on the bench beside the printer, and the dashed outline of a second printer waiting on the garage floor.',
    garage,
    [{ sprite: printerNew, ...PRINTER_AT }, ...stack(false, false), { sprite: printerGhost, ...GHOST_PRINTER_AT }],
  ),
  'per-share': still(
    'if13s-per-share',
    "Sid's 20 small purple share cards on the left felt board, and 20 small gold coins on the right board, one coin for each share.",
    boards,
    [...count(share, SHARES_AT, 20), ...count(coinS, COINS_AT, 20)],
  ),
  reinvest: still(
    'if13s-reinvest',
    "Sid's share cards on the left felt board, now 21: one new card has started a fifth row.",
    boards,
    [...count(share, SHARES_AT, 20), { sprite: shareNew, ...NEXT_SLOT }],
  ),
  drip: still(
    'if13s-drip',
    '21 share cards on the left felt board and 21 gold coins on the right: the next payday on the bigger pile of shares.',
    boards,
    [...count(share, SHARES_AT, 20), { sprite: shareNew, ...NEXT_SLOT }, ...count(coinS, COINS_AT, 21)],
  ),
  yield: still(
    'if13s-yield',
    'On the left felt board, 20 small gold coins: the price of one share. On the right board, 1 coin: the cash it pays in a year.',
    boards,
    [...count(coinS, SHARES_AT, 20), { sprite: coinOne, ...COINS_AT }],
  ),
  total: still(
    'if13s-total',
    'Sid on a busy night at Moon Tees, holding his purple card, a small gold coin on the table in front of Deon.',
    drivewayBusy,
    [{ sprite: sid, ...SID_AT }, { sprite: piece, ...SID_HOLDS }, { sprite: coinDiv, x: 49, y: 33 }],
  ),
  friends: still(
    'if13s-friends',
    "Sriyan with his teal loan paper and Sid with his purple card on either side of Deon at the Moon Tees table, a new small purple card at Sid's feet.",
    driveway,
    [
      { sprite: sriyan, ...SRIYAN_AT },
      { sprite: note, ...SRIYAN_HOLDS },
      { sprite: sid, ...SID_AT },
      { sprite: piece, ...SID_HOLDS },
      { sprite: shareNew, x: 49, y: 46 },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if13',
  width: 80,
  height: 60,
  frames: {
    garage,
    'driveway-busy': drivewayBusy,
    'driveway-slow': drivewaySlow,
    driveway,
    boards,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    note,
    'note-walk': noteWalk,
    piece,
    'piece-walk': pieceWalk,
    'piece-big': pieceBig,
    'printer-new': printerNew,
    'printer-ghost': printerGhost,
    'coin-div': coinDiv,
    'coin-b': coinB,
    glint,
    'stack-top': stackTop,
    'stack-pay': stackPay,
    'stack-keep': stackKeep,
    share,
    'share-new': shareNew,
    'coin-s': coinS,
    'coin-s-ghost': coinSGhost,
    'coin-one': coinOne,
    'coin-one-ghost': coinOneGhost,
  },
  // Back to front. The printers stand behind everything on the bench; the friends behind what they
  // hold; the stack's three parts flush; cards under coins; a glint and Atlas are light and air over all.
  order: [
    'printer-new',
    'printer-ghost',
    'sriyan',
    'sid',
    'piece-big',
    'note',
    'piece',
    'stack-keep',
    'stack-pay',
    'stack-top',
    'share',
    'share-new',
    'coin-s',
    'coin-one',
    'coin-div',
    'coin-b',
    'glint',
    'atlas',
  ],
};

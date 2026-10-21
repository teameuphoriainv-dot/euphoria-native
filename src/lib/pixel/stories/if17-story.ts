/**
 * IF17's story art ("The right to buy", the short lesson right after lesson 16's "Slow times on Elm
 * Street"): every picture the native lesson's story, toggle, idea and takeaway cards and its question
 * scenes draw. Back on Elm Street after the recession, on the IF opener's moonlit night.
 *
 *   street-back   IF16's frame, the same object: the street lit again, the bike shop still boarded. The
 *                 story's four beats, the toggle's "It climbs" and "Too late", practice 3's scene.
 *   street-quiet  IF16's frame, the same object: the street at its darkest, the bike shop boarded (so a
 *                 slow street AFTER lesson 16 still has no bike shop). The toggle's "It falls", practice 1
 *                 and 2's scenes.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin finds him itself): only Deon, at IF16's DEON_AT (33, 22).
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan on the left at (7, 23), Sid on the right at
 * (59, 23), where lessons 4 and 16 put them. A held prop rests just outside a hand: Sriyan's at (21, 33)
 * ((21, 32) for the 6x8 piece), Sid's at (54, 33) for a 5-wide paper, (53, 33) for a 6-wide coin and
 * (53, 32) for the 6x8 piece. Deon's hiring sign hangs at (49, 21), where lesson 16 left it. Pixel Atlas
 * floats at (34, 5), the open sky over Moon Tees. Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF16's frames, places and props, and this lesson's props (IF4's
 * piece among them, rimmed), all imported read-only. Every frame keeps a moving layer, framed layers stay
 * inside 32x32 and rest costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { spr } from './if1-props';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { boardBase } from './if16-places';
import { calendar, glint, hireM } from './if16-props';
import { frames as if16 } from './if16-story';
import { callBig, deal, dealGhost, fee, pay, pieceBought, pieceHeld, pieceHeldWalk, putBig, putPaper } from './if17-props';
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

/* ── frames: IF16's, the same objects (same ids, so the compile caches are shared) ─────────────── */

const streetBack = if16['street-back'];
const streetQuiet = if16['street-quiet'];

/**
 * Moon Tees' chalkboard wiped clean (IF16's board, `plain` ruling) with IF16's two drifting chalk motes,
 * for the calls-and-puts still only.
 */
const mote = spr('if17s-dust', ['x']);
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });
const dust: SceneLayer[] = [
  { sprite: mote, x: 35, y: 49, motion: rise(4, 3100, 0.2) },
  { sprite: mote, x: 70, y: 48, motion: rise(5, 3700, 0.7) },
];
const boardPlain: SceneArt = {
  id: 'if17s-board',
  label: "The chalkboard on Moon Tees' back wall, wiped clean.",
  width: W,
  height: H,
  base: ifCompose('if17s-board-base', W, H, [{ sprite: boardBase('plain'), x: 0, y: 0 }]),
  layers: dust,
};

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const LEFT = { x: 7, y: 23 } as const;
const RIGHT = { x: 59, y: 23 } as const;
const SRI_HAND = { x: 21, y: 33 } as const;
/** A held piece is 6x8 (if17-props.ts), so it rests one row higher and one column further left. */
const SID_PIECE = { x: 53, y: 32 } as const;
const HIRE_M = { x: 49, y: 21 } as const;
const S = (sprite: IfStamp['sprite'], at: { x: number; y: number }): IfStamp => ({ sprite, x: at.x, y: at.y });

const stills: Record<string, SceneArt> = {
  // "What an option is": the deal made. Sriyan holds his right, Sid still holds his piece.
  deal: still(
    'if17s-deal-still',
    "Elm Street lit again. Sriyan holds a cream deal paper with a green up mark; Sid holds his purple Moon Tees card. Deon's hiring sign is up.",
    streetBack,
    [S(hireM, HIRE_M), S(sriyan, LEFT), S(sid, RIGHT), S(deal, SRI_HAND), S(pieceHeld, SID_PIECE)],
  ),
  // "Calls and puts": two deal papers drawn big on Moon Tees' chalkboard, one with a green up arrow (a
  // right to buy) and one with an amber down arrow (a right to sell).
  'call-put': still(
    'if17s-call-put',
    "On Moon Tees' chalkboard, two big deal papers side by side: one with a green up arrow, one with an amber down arrow.",
    boardPlain,
    [S(callBig, { x: 18, y: 16 }), S(putBig, { x: 48, y: 16 })],
  ),
  // The takeaway: the right has ended. Sriyan's paper is only its grey corners; Sid still owns his piece.
  ended: still(
    'if17s-ended',
    "Elm Street lit again. Sriyan's deal paper has faded to a grey outline, while Sid still holds his purple Moon Tees card.",
    streetBack,
    [S(hireM, HIRE_M), S(sriyan, LEFT), S(sid, RIGHT), S(dealGhost, SRI_HAND), S(pieceHeld, SID_PIECE)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if17',
  width: 80,
  height: 60,
  frames: {
    'street-back': streetBack,
    'street-quiet': streetQuiet,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    piece: pieceHeld,
    'piece-walk': pieceHeldWalk,
    'piece-bought': pieceBought,
    deal,
    'deal-ghost': dealGhost,
    put: putPaper,
    fee,
    pay,
    'hire-m': hireM,
    calendar,
    glint,
  },
  // Back to front. The calendar and the sign hang on the shop behind everyone, then the people, then what
  // they hold; a glint and Atlas are light and air over everything.
  order: ['calendar', 'hire-m', 'sriyan', 'sid', 'piece', 'piece-bought', 'deal', 'deal-ghost', 'put', 'fee', 'pay', 'glint', 'atlas'],
};

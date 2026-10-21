/**
 * IF3's story art ("Time to grow", the short lesson right after lesson 2's "Ups and downs"): every picture the
 * native lesson's story, toggle, idea and takeaway cards and its question scenes draw. Lessons 1 to 3 are
 * Maya's (owner, 2026-10-17), so this is lesson 1's world: the same night, the same Maya, the same gold.
 *
 *   orchard  IF1's frame, the same object: the night orchard, its row of trees taller and heavier with coins
 *            down the row (the kit's own picture of time doing the work). Story beat 1, where lesson 2's last
 *            story beat left Maya and Atlas.
 *   stacks   IF1's `stacks` still used as a frame, the same object: Maya beside four coin stacks, each taller
 *            than the last by more, the picture of lesson 1's compound growth. Story beat 2 recalls it.
 *   ground   NEW here, IF1's own night ground (if1-story.ts composes the same three stamps for its `stacks`
 *            and `coin-plus` stills): the moon, the lantern, the tilled bed. Story beat 3, the toggle, the
 *            question scenes and both stills.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): Maya, in `stacks` only (IF1 stamped her into that
 * still at (14, 26)); that beat casts nothing but pixel Atlas, in the sky clear of her. Everywhere else Maya,
 * Ana, Ben and pixel Atlas are actors.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Maya at (8, 26) on the ground, right of the lantern,
 * her feet on row 46; the coin stacks stand on row 46 too (bottom row 46), one every 9 pixels from x 27: the
 * chain's x for now, year 9, 18, 27 and 36 is CHAIN_X. Ana at (8, 26) and Ben at (58, 26), each beside one
 * coin. Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas.
 *
 * COMPOSED FROM IF1's frames, still and props, pixel Atlas from the shared cast, the kit's stage, and this
 * lesson's props, all imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32
 * and rest costs stay under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifBed, ifCompose, ifFirefly, ifFlame, ifFlip, ifLanternPost, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { atlas } from './cast';
import { customerA, customerB, maya, mayaWalk } from './if1-props';
import { story as if1 } from './if1-story';
import { COIN_ROWS, missed16, stack1, stack16, stack2, stack4, stack8, target2 } from './if3-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

/** Where the lesson data puts things (native-lessons/if3.ts uses the same numbers). */
export const MAYA_AT = { x: 8, y: 26 } as const;
/** The bottom row every stack stands on: the tilled bed's top edge, where Maya's feet rest. */
export const GROUND_ROW = 46;
/** Left edge of each stack in the chain: now, then 9, 18, 27 and 36 years on. */
export const CHAIN_X = [27, 36, 45, 54, 63] as const;
/** The top-left a stack of `coins` coins rests at, standing on the ground in chain slot `slot`. */
export const stackAt = (slot: number, coins: number) => ({ x: CHAIN_X[slot] ?? 27, y: GROUND_ROW + 1 - coins * COIN_ROWS });

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps]),
  layers: [...frame.layers],
});

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── frames: IF1's, the same objects (same ids, so the compile caches are shared) ──────────────────── */

const orchard = if1.frames.orchard as SceneArt;
/** IF1's compound growth picture, Maya and her four stacks stamped in, as a frame for the recall beat. */
const stacks = if1.stills.stacks as SceneArt;

/* ── the new frame: IF1's night ground, empty ──────────────────────────────────────────────────────── */

/*
 * IF1's `ground` (if1-story.ts), the same three stamps and its sky's ambient layers: the stars sit where the
 * orchard's do, and the one firefly drifts right of the tallest stack (x 63 to 68), clear of it.
 */
const groundLayers: SceneLayer[] = [
  { sprite: ifFlame, x: 3, y: 27 },
  { sprite: ifStarBig, x: 30, y: 5, motion: twinkle(2300, 0, 0.3) },
  { sprite: ifStar, x: 41, y: 2, motion: twinkle(1800, 0.4) },
  { sprite: ifStar, x: 47, y: 12, motion: twinkle(2600, 0.7) },
  { sprite: ifStar, x: 66, y: 5, motion: twinkle(2900, 0.55) },
  { sprite: ifFirefly, x: 71, y: 44, motion: drift(5, 3600, 0.4) },
];
const ground: SceneArt = {
  id: 'if3s-ground',
  label: 'The orchard ground at night under a full moon, a lantern on its post at the left and a long tilled bed.',
  width: W,
  height: H,
  base: ifCompose('if3s-ground-base', W, H, [
    { sprite: ifStage, x: 0, y: 0 },
    { sprite: ifBed, x: 24, y: 47 },
    { sprite: ifLanternPost, x: 2, y: 24 },
  ]),
  layers: groundLayers,
};

/* ── the cast added here ───────────────────────────────────────────────────────────────────────────── */

/** Ana: IF1's second customer turned back to face right, so she faces Ben across the ground. */
const ana = ifFlip(customerB, 'if3s-ana');
/** Ben: IF1's first customer, facing left, toward Ana. */
const ben = { ...customerA, id: 'if3s-ben', name: 'if3s-ben' };

/* ── stills ────────────────────────────────────────────────────────────────────────────────────────── */

const CHAIN = [stack1, stack2, stack4, stack8, stack16] as const;

const stills: Record<string, SceneArt> = {
  // The idea card and the true/false scene: the toggle's "36 years" picture, $100 doubling four times.
  doublings: still(
    'if3s-doublings',
    'Maya beside five gold coin stacks in a row, each twice as tall as the one before: 1 coin, 2, 4, 8, then 16.',
    ground,
    [{ sprite: maya, ...MAYA_AT }, ...CHAIN.map((sprite, i) => ({ sprite, ...stackAt(i, 2 ** i) }))],
  ),
  // The takeaway: she waits 9 years, so the same row starts one slot later and ends at 8 coins, under the
  // dashed outline of the 16 she would have had.
  sooner: still(
    'if3s-sooner',
    'The same row started one step later: 1 coin, 2, 4, then 8, with a dashed outline above the 8 showing the 16 coins she would have had.',
    ground,
    [
      { sprite: maya, ...MAYA_AT },
      ...[stack1, stack2, stack4].map((sprite, i) => ({ sprite, ...stackAt(i + 1, 2 ** i) })),
      { sprite: missed16, ...stackAt(4, 16) },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if3',
  width: 80,
  height: 60,
  frames: { orchard, stacks, ground },
  stills,
  actors: {
    maya,
    'maya-walk': mayaWalk,
    atlas,
    ana,
    ben,
    // The chain started now: one actor per slot, so a chip change fades one picture out before the next in.
    'now-1': stack1,
    'now-2': stack2,
    'now-4': stack4,
    'now-8': stack8,
    'now-16': stack16,
    // The chain started 9 years later: the same coins, one slot to the right.
    'late-1': stack1,
    'late-2': stack2,
    'late-4': stack4,
    'late-8': missed16,
    target: target2,
    // One coin each for Ana and Ben (practice 2).
    'ana-coin': stack1,
    'ben-coin': stack1,
  },
  // Back to front: the stacks and outlines on the ground, then the people; Atlas is air over everything.
  order: ['now-1', 'now-2', 'now-4', 'now-8', 'now-16', 'late-1', 'late-2', 'late-4', 'late-8', 'target', 'ana-coin', 'ben-coin', 'maya', 'ana', 'ben', 'atlas'],
};

/**
 * The props of IF16's story ("Slow times on Elm Street"), drawn in the IF4 story style: STORY_PALETTE
 * keys, light from the left, outlines in the deep steps (O gold, E orchid, D neutral), never K on the
 * dark canvas. if16-places.ts draws Elm Street and the chalkboard, if16-story.ts composes both.
 *
 * THE CAST is the shared one (./cast): Sriyan on the left, Sid on the right, Deon drawn INTO the street
 * frames, pixel Atlas in the open sky over Moon Tees. Elm Street's two shoppers are IF1's townsfolk, so
 * the people buying here are lesson 1's customers: shopper A is IF1's customer A NOT flipped (she faces
 * right from the left spot, lit from the left), shopper B is IF1's customer B as exported.
 *
 * WHAT EACH PROP SAYS, so a learner can follow the story with the captions off:
 *   bag-a       a kraft bakery bag with a loaf poking out and the bakery's pink sticker: bread bought.
 *   bag-b       a blue bike-shop bag on rope handles with a cream band: something from the bike shop.
 *   hire-*      a hiring sign: a cream card on two strings, a little worker and a teal plus ("one more
 *               worker wanted"). Three ids, one drawing: one instance per window.
 *   shirt       a folded teal Moon Tees shirt, white collar, gold moon: a shirt made and sold.
 *   bar-r1/x/r2 the 2007 to 2020 timeline in chalk-board colours: amber recessions hang BELOW the time
 *               line, the green expansion stands ABOVE it. They fill from the left: time passing, never a
 *               price (AGENTS.md).
 *   star        a gold marker: the month jobs were all back (May 2014).
 *   top-s/e     a chalk hilltop with a small gold flag: "at a high".
 *   arrow-*     which way things went, amber down and green up (never red). Direction only, no size.
 *   drop-q      practice 11's picture as ONE sprite (so nothing touches): a bar in the toggle strip's
 *               colour under a dashed outline of its old high, drawn the way StripLayer dashes it.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and
 * the lesson data (factory/if16 lesson-spec.md section 3.3) places every prop by these sizes, so a redraw
 * keeps each box: bags 5x6, signs 7x5, the shirt 5x4, the star 3x3, hilltops 7x4, arrows 7x11.
 *
 * NUMBERS ON ART: none. Every amount and date is a crisp label or a caption, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { calendar as if1Calendar, customerB, customerBWalk, glint as if1Glint, maya, mayaWalk, recolour, spr } from './if1-props';
import { deon } from './cast';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── the townsfolk ─────────────────────────────────────────────────────────────────────────────── */

/** IF1's customer A swap (gold cap, deep skin, green hoodie, grey trousers), kept unflipped. */
const CUSTOMER_A = { '4': 'y', '3': 'G', '2': 'g', C: 'J', U: 'z', q: 'm', P: 'N', p: 'n', E: 'n', b: 'D', B: 'X' } as const;
export const shopperA = recolour(maya, 'if16s-shopper-a', CUSTOMER_A);
export const shopperAWalk = recolour(mayaWalk, 'if16s-shopper-a-walk', CUSTOMER_A);
export const shopperB: PixelSprite = { ...customerB, id: 'if16s-shopper-b', name: 'if16s-shopper-b' };
export const shopperBWalk: PixelSprite = { ...customerBWalk, id: 'if16s-shopper-b-walk', name: 'if16s-shopper-b-walk' };

/**
 * Deon worried, for the slow nights: the same sprite with his brows pulled up at their inner ends and
 * the corners of his mouth turned down. Same silhouette, so story-motion-pin still finds him in the frame
 * (findFigures matches a pose when most of each row matches).
 */
export const deonWorried: PixelSprite = spr('if16s-deon-worried', deon.rows.map((row, y) => {
  if (y === 2) return '...HJHJJHJH...';
  if (y === 6) return '.....zJJz.....';
  return row;
}));

/* ── what people carry ─────────────────────────────────────────────────────────────────────────── */

/*
 * A carried bag rides the walk clock: StoryStage shows `${actor}-walk` frames while a walking cue runs,
 * so a bag whose two frames are itself gets the walk's timing, easing and arrival bob (IF1's bill-walk
 * trick), and story-motion-pin counts it as carried.
 */
const twin = (id: string, rows: string[]): PixelSprite => spr(id, rows, { frames: [rows, rows], frameMs: 150 });

/** The bakery bag, 5x6: a loaf's crust over the rolled kraft top, the bakery's pink heart sticker. */
const BAG_A = ['.oy..', 'hgoA.', 'hhhhA', 'hFhhA', 'hhhhA', 'AAAAa'];
export const bagA = spr('if16s-bag-a', BAG_A);
export const bagAWalk = twin('if16s-bag-a-walk', BAG_A);

/** The bike shop's bag, 5x6: two rope handles, blue paper lit on the left, the shop's cream band. */
const BAG_B = ['.x.x.', 'BBBBb', 'BBBBb', 'wwwwx', 'BBBBb', 'bbbbu'];
export const bagB = spr('if16s-bag-b', BAG_B);
export const bagBWalk = twin('if16s-bag-b-walk', BAG_B);

/**
 * A hiring sign, 7x5: two strings, then a cream card shaded on its right and foot, a little dark
 * worker (head and shoulders) and a teal plus. It reads as "one more worker" without a word; a plus
 * alone read as a first-aid cross in the first draft (lesson-spec.md section 3.3).
 */
const HIRE = ['.D...D.', 'wwwwwTx', 'wwDwTTT', 'wDDDwTx', 'xxxxxxx'];
export const hireA = spr('if16s-hire-a', HIRE);
export const hireB = spr('if16s-hire-b', HIRE);
export const hireM = spr('if16s-hire-m', HIRE);

/** A folded Moon Tees shirt, 5x4: teal lit on its left, a white collar, the gold moon on its chest. */
export const shirt = spr('if16s-shirt', ['mTwTt', 'mTTTt', 'TyTTt', 'ttttt']);

/** IF1's wall calendar and glint, the same sprites (one sprite, one look, one compile cache entry). */
export const calendar: PixelSprite = if1Calendar;
export const glint: PixelSprite = if1Glint;

/* ── the timeline (screen 5): to scale, 59 px for 128 months ───────────────────────────────────── */

/**
 * A bar that fills from the left over `n` frames and rests full. Lit along the edge that touches the
 * time line (light falls on the line), its far edge in shadow, so it reads as chalk-board colour laid
 * against the line rather than a floating block.
 */
function grower(id: string, w: number, rows: readonly string[], n: number, frameMs: number): PixelSprite {
  const cut = (cols: number) => rows.map((row) => [...row].map((c, x) => (x < cols ? c : '.')).join(''));
  return spr(id, [...rows], { frames: Array.from({ length: n }, (_, k) => cut(Math.ceil((w * (k + 1)) / n))), frameMs });
}
/** Recession: amber, hanging under the line. Its top row meets the line, its foot in shade. */
const amberRows = (w: number) => ['4'.repeat(w), ...Array.from({ length: 4 }, () => `${'4'.repeat(w - 1)}3`.slice(-w)), 'g'.repeat(w)];
/** Expansion: green, standing on the line. Its lit top in mint, its foot (on the line) in deep green. */
const greenRows = (w: number) => ['m'.repeat(w), ...Array.from({ length: 4 }, () => 'N'.repeat(w)), 'n'.repeat(w)];
export const barR1 = grower('if16s-bar-r1', 8, amberRows(8), 4, 110);
export const barX = grower('if16s-bar-x', 59, greenRows(59), 10, 90);
export const barR2 = spr('if16s-bar-r2', ['4', '4', '4', '4', '4', 'g']);
/** Jobs back above their old high: a small gold star. */
export const star = spr('if16s-star', ['.y.', 'yGG', '.g.']);

/* ── spring 2020 (screen 8) ────────────────────────────────────────────────────────────────────── */

/** A chalk hilltop with a small gold flag on its top, 7x4: "at a high". Lit on its left slope. */
const TOP = ['...xyG.', '...xG..', '..wwX..', '.wwwXX.'];
export const topS = spr('if16s-top-s', TOP);
export const topE = spr('if16s-top-e', TOP);

/** Down, amber (never red): a 3px stem lit on its left, a 7px head, a tip in shade. 7x11. */
const DOWN = ['..443..', '..443..', '..443..', '..443..', '..443..', '..443..', '..443..', '4444443', '.44443.', '..443..', '...g...'];
/** Up, green: the same arrow turned over. */
const UP = ['...m...', '..mNn..', '.mNNNn.', 'mNNNNNn', '..mNn..', '..mNn..', '..mNn..', '..mNn..', '..mNn..', '..mNn..', '..nnn..'];
export const arrowS = spr('if16s-arrow-s', DOWN);
export const arrowE = spr('if16s-arrow-e', DOWN);
export const arrowSUp = spr('if16s-arrow-s-up', UP);

/* ── the toggle strip's bar, as pixels (screen 7's stills and practice 11) ──────────────────────── */

/**
 * The fund's worth as the toggle draws it: ONE bar in the strip's colour (LessonColors.accent, an orchid
 * between P and q), under StripLayer's dashed outline of the high, which lights every other cell of the
 * outline's top row and sides ((i + j) % 2 === 0 from the outline's top-left). Same rule here, so the
 * stills and the question picture look like the toggle the learner just used.
 */
export function worthBar(id: string, w: number, highH: number, nowH: number): PixelSprite {
  const rows = Array.from({ length: highH }, (_, j) => Array.from({ length: w }, (_, i) => {
    if (j >= highH - nowH) return i === 0 ? 'q' : 'P';
    return (j === 0 || i === 0 || i === w - 1) && (i + j) % 2 === 0 ? 'w' : '.';
  }).join(''));
  return spr(id, rows);
}
/** Practice 11: a $600 high, $450 now, at $25 a pixel: 18 px of bar under a 6 px dashed cap. 10x24. */
export const dropQ = worthBar('if16s-drop-q', 10, 24, 18);

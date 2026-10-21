/**
 * The props of IF23's pictures ("Sell and wait?", the short lesson after lesson 22's story), drawn in the
 * stories' style: STORY_PALETTE keys, light from the left, outlines in the deep steps (never K on the dark
 * canvas). if23-story.ts composes them over IF4's garage and bench and this lesson's chalkboard.
 *
 *   Sid's piece   lesson 6's own piece of Sid's fund (fpSid: an orchid edge round a face of company
 *                 stripes), carried on his walk, and its muted twin: lesson 6's "bad year" (fpBigDim) at
 *                 the small size, every stripe grey and the edge a step darker. One actor with a ghost twin
 *                 (IF4's rule), so the change crossfades in place.
 *   20 year cards REAL DATA (NYU Stern histretSP, S&P 500 with dividends): one small card per year from
 *                 2006 to 2025, green for an up year and amber for a down year (2008, 2018, 2022), standing
 *                 1 px apart in a row on the bench like lesson 5's row of company cards. No digits on art.
 *
 * Amber, never red, for a fall (the stories' rule).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';
import { fpSid } from './if6-props';

/** Lesson 6's piece of Sid's fund, 5x6, carried in his walking hand: two identical frames ride his walk clock. */
export const fpSidWalk = spr('if23s-fp-sid-walk', fpSid.rows, { frames: [fpSid.rows, fpSid.rows], frameMs: 150 });

/** The same piece in a drop that hits nearly every company: lesson 6's fpBigDim, small. Ghost twin. */
export const fpSidDim = spr('if23s-fp-sid-dim', ['PPPPp', 'PxXXp', 'PXXDp', 'PxXXp', 'PXXDp', 'ppppE']);

/* ── 20 years, one card each ──────────────────────────────────────────────────────────────────────── */

/** The first year on the row, and the down years in it (NYU Stern: 2008 -36.55%, 2018 -4.23%, 2022 -18.04%). */
export const FIRST_YEAR = 2006;
export const DOWN_YEARS: readonly number[] = [2008, 2018, 2022];
/**
 * A year card, 2x8: a lit top and left column over a shaded foot. Cards stand 1 px apart, so the 20 can be
 * counted: packed edge to edge (3 wide, v1) the row read as one striped bar at phone scale (render,
 * 2026-10-21). Eight rows tall, so each reads as a standing card, not a dash.
 */
const UP_CARD = ['mm', 'mN', 'mN', 'mN', 'mN', 'mN', 'mN', 'Nn'];
const DOWN_CARD = ['55', '54', '54', '54', '54', '54', '54', '43'];
const YEARS = 20;
/** The row of 20 year cards, 59x8 (2 px cards, 1 px gaps), standing on the bench top. */
export const yearCards = spr(
  'if23s-year-cards',
  Array.from({ length: 8 }, (_, y) =>
    Array.from({ length: YEARS }, (_, k) => ((DOWN_YEARS.includes(FIRST_YEAR + k) ? DOWN_CARD : UP_CARD)[y] ?? '..')).join('.'),
  ),
);

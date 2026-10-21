/**
 * The props of IF3's pictures ("Time to grow", the short lesson after lesson 2), drawn in IF1's story style:
 * the same palette keys (STORY_PALETTE), light from the left, outlines in the deep steps (never K on the dark
 * canvas). if3-story.ts composes them over IF1's night ground.
 *
 * ONE THING, DRAWN TO SCALE (AGENTS.md: a financial picture never implies an amount that did not happen):
 * Maya's money as a stack of gold coins, ONE COIN FOR EVERY $100 and every coin two rows tall, so a stack's
 * height is its dollars: $100 is 2 rows, $200 is 4, $400 is 8, $800 is 16, $1,600 is 32. The coin is lesson
 * 1's gold (if1-props `coin100`, Maya's money as one coin), seen from the side. Every amount in the lesson's
 * doubling chain is a whole number of coins, so nothing is rounded into the picture. Made-up numbers, on
 * cards tagged "Example".
 *
 * A DASHED OUTLINE is money that is not there: the $200 the story asks about (twice her one coin), and in
 * the "wait" picture the $1,600 she would have had, drawn over the $800 she has. Dashes in the light grey 'x',
 * not the 'X' of IF1's ghost ticket: on the night sky and the dark trees behind a 6-wide stack, 'X' dashes all
 * but vanished at 4x (render, 2026-10-21).
 *
 * NUMBERS ON ART: none. Every figure is a crisp label or a sentence on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';

/** A coin seen from the side: 6 wide, 2 rows. One coin stands for $100 (native-lessons/if3.ts, START). */
export const COIN_W = 6;
export const COIN_ROWS = 2;

/** The top coin: its lit face (rounded by the two clear corners), then its rim. */
const TOP = ['.yyGG.', 'OGGggO'];
/** Every coin under it: a dark seam where two coins meet, then the rim, lit on the left. */
const UNDER = ['OOGgOO', 'OyGggO'];

/** A stack of `coins` coins, 2 rows each, so the stack is exactly 2 x coins rows tall. */
function stackRows(coins: number): string[] {
  return [...TOP, ...Array.from({ length: coins - 1 }, () => UNDER).flat()];
}

/**
 * A dashed outline `coins` coins tall, standing on the ground: a dashed top edge and the two sides on every
 * other row, counted from the bottom so the outline reaches the ground line. `solid` coins stand inside it.
 */
function outlineRows(coins: number, solid = 0): string[] {
  const h = coins * COIN_ROWS;
  const filled = solid * COIN_ROWS;
  const inside = solid ? stackRows(solid) : [];
  return Array.from({ length: h }, (_, y) => {
    if (y >= h - filled) return inside[y - (h - filled)] ?? '......';
    if (y === 0) return 'x.xx.x';
    return (h - 1 - y) % 2 === 0 ? 'x....x' : '......';
  });
}

/* ── the chain: $100 doubling every 9 years, at 8% a year ─────────────────────────────────────────── */

/** $100 now, $200 at year 9, $400 at 18, $800 at 27, $1,600 at 36 (rule of 72: 72 / 8 = 9). */
export const stack1 = spr('if3s-stack-1', stackRows(1));
export const stack2 = spr('if3s-stack-2', stackRows(2));
export const stack4 = spr('if3s-stack-4', stackRows(4));
export const stack8 = spr('if3s-stack-8', stackRows(8));
export const stack16 = spr('if3s-stack-16', stackRows(16));

/** The $200 the story asks about: twice her one coin, not there yet. */
export const target2 = spr('if3s-target-2', outlineRows(2));

/**
 * If she waits 9 years: on the same day she has $800 (8 coins), with the $1,600 she would have had as a
 * dashed outline above it. One sprite, so the two never touch or drift apart.
 */
export const missed16 = spr('if3s-missed-16', outlineRows(16, 8));

/** The tallest prop, for the scenes' bands: 32 rows. */
export const TALLEST = 16 * COIN_ROWS;

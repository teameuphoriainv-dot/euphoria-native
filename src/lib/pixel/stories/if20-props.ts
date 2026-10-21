/**
 * The props of IF20's pictures ("Help, for a fee", the short lesson right after lesson 19's "Deon's hot
 * stock"), drawn in the IF4 story style: STORY_PALETTE keys, light from the left, outlines in the deep
 * steps (O gold, D neutral), never K on the dark canvas. if20-story.ts composes them over IF19's Friday
 * frame (which is IF8's) and IF4's workbench with IF8's fund crate on it.
 *
 * WHAT EACH PROP SAYS, so a learner can follow the pictures with the captions off:
 *   ad        an advisor's ad on Sid's phone: IF19's white chat bubble (the phone's voice since lesson 19)
 *             holding a dark percent sign, a fee quoted as a percent. Its tail points down and right,
 *             toward the phone.
 *   fee-*     fee money as stacks of IF4's edge-on gold coins on the workbench. The HEIGHTS are honest:
 *             3, 6 and 9 coins are $10, $20 and $30 (the fund's fee, the advisor's, and both together).
 *             `fee-all` is the other two stacked: the advisor's six under the fund's three.
 *   sec-*     the SEC's 20-year example: a pile of 7 coins and a pile of 6 with one hollow coin on top,
 *             208 : 179 (7 : 6 is 1.167, the real ratio 1.162). The hollow coin is what the bigger fee
 *             took, IF6's coin ghost.
 * The fund's own yearly fee coin is IF6's `fee-l` (lesson 6's expense ratio, the same object), imported
 * read-only by if20-story.ts.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label or a sentence on the card.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and the
 * lesson data (native-lessons/if20.ts) places every prop by these sizes.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';

/* ── the advisor's ad ──────────────────────────────────────────────────────────────────────────── */

/**
 * 11x10: IF19's chat bubble, wider, shaded grey on its right and bottom, with a dark percent sign (two
 * 2x2 dots and a slash) in its middle, and a tail leaving the bottom edge toward the phone below right.
 */
export const ad = spr('if20s-ad', [
  '.wwwwwwwww.',
  'wwwwwwwwwwx',
  'wwDDwwwDwwx',
  'wwDDwwDwwwx',
  'wwwwwDwwwwx',
  'wwwwDwwwwwx',
  'wwwDwwDDwwx',
  'wwDwwwDDwwx',
  '.xxxxxwwxx.',
  '.......wx..',
]);

/* ── fee money ─────────────────────────────────────────────────────────────────────────────────── */

/**
 * IF4's edge-on coin (IF19's piles), 6x2: a lit rim with rounded ends over a dark edge. Every other coin
 * sits a hair to the left, which keeps a stack from reading as a ruler.
 */
const EDGE_A = ['.yyGg.', 'OGggOO'];
const EDGE_B = ['.yGGg.', 'OGgggO'];
const coins = (n: number): string[] => Array.from({ length: n }, (_, k) => (k % 2 === 0 ? EDGE_A : EDGE_B)).flat();

/** The fund's yearly fee on Deon's $2,000: 3 coins, 6x6. */
export const feeFund = spr('if20s-fee-fund', coins(3));
/** The advisor's yearly fee on the same money: 6 coins, 6x12. */
export const feeAdv = spr('if20s-fee-adv', coins(6));
/** Both together: the fund's 3 coins on the advisor's 6, 6x18. */
export const feeAll = spr('if20s-fee-all', [...coins(3), ...coins(6)]);

/* ── the SEC's example ─────────────────────────────────────────────────────────────────────────── */

/** IF6's hollow coin: a grey outline of the same coin, what a fee took. */
const GHOST = ['.XXXX.', 'X....X'];
/** After 20 years with a 0.25% yearly fee: 7 coins, 6x14. */
export const secLow = spr('if20s-sec-low', coins(7));
/** With a 1% yearly fee: 6 coins under one hollow coin, 6x14, the same height as `secLow`. */
export const secHigh = spr('if20s-sec-high', [...GHOST, ...coins(6)]);

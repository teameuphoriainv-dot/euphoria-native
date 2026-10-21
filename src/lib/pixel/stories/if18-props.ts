/**
 * The props of IF18's pictures ("Sid sells his piece", the short lesson on the tax on a gain), drawn in the
 * IF4, IF6 and IF10 story style: STORY_PALETTE keys, light from the left, outlines in the deep steps, never K
 * on the dark canvas. if18-story.ts composes them over IF16's Elm Street, IF10's town hall and IF4's bench.
 *
 * ONE IDEA, DRAWN THE WAY LESSON 10 DREW TAX: a sale is a coin in the hand (IF4's one-sum coin), and the part
 * that goes to tax is a smaller coin that hops to the town hall (on Main Street, its steps; on the bench, the
 * little hall). Coin sizes are ORDINAL, IF10's rule: a bigger tax coin is more tax, never an exact amount.
 * Every amount is a crisp label or a sentence.
 *
 * WHAT IS REUSED AS IS: Sid's piece of Moon Tees is IF4's card in IF17's deep orchid rim (on Elm Street the
 * bare card melts into the orchid shirt on Moon Tees' rail); Sid's fund on the bench is IF6's orchid card
 * close up, the fund he held in lessons 6, 10 and 16. The amber down arrow is IF4's up arrow turned over.
 * Never red.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and the
 * lesson data places every held prop just outside a hand by these sizes: the rimmed piece 6x8, coins 6x6,
 * 4x4 and 3x3, the fund card and its outline 10x12, the arrow 5x6.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { ifCoin } from '../scenes/if-kit';
import { coinTiny, spr } from './if1-props';
import { coinA, piece } from './if4-props';
import { fpBig } from './if6-props';

/* ── Sid's piece of Moon Tees, held ────────────────────────────────────────────────────────────── */

/** IF4's piece (5x6) inside a deep orchid rim on its left, top and foot, 6x8: IF17's held piece, drawn again. */
const PIECE_HELD = ['EEEEEE', ...piece.rows.map((row) => `E${row}`), 'EEEEEE'];
export const pieceHeld = spr('if18s-piece', PIECE_HELD);
/** The same card in a walking hand: two identical frames, so it rides the walk clock (IF1's bill-walk trick). */
export const pieceHeldWalk = spr('if18s-piece-walk', PIECE_HELD, { frames: [PIECE_HELD, PIECE_HELD], frameMs: 150 });

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** What Sid is paid for his piece, in his hand: IF4's one-sum coin, 6x6. */
export const pay: PixelSprite = { ...coinA, id: 'if18s-pay', name: 'if18s-pay' };
/** The same sum standing on the bench: the gain from the sale. */
export const gain: PixelSprite = { ...coinA, id: 'if18s-gain', name: 'if18s-gain' };
/** The part of the gain that goes to tax on Main Street: IF1's tiny coin, 3x3 (IF10's coin-tax). */
export const tax: PixelSprite = { ...coinTiny, id: 'if18s-tax', name: 'if18s-tax' };
/** More tax, 4x4: the kit's coin in IF4's coin colours (IF10's coinS). Ordinal, never an amount. */
export const taxBig: PixelSprite = { ...ifCoin, id: 'if18s-tax-big', name: 'if18s-tax-big', palette: coinA.palette };
/** Less tax, 3x3: IF1's tiny coin. */
export const taxSmall: PixelSprite = { ...coinTiny, id: 'if18s-tax-small', name: 'if18s-tax-small' };

/* ── Sid's fund, close up on the bench ─────────────────────────────────────────────────────────── */

/** IF6's orchid fund card, 10x12, his own actor here. */
export const fund: PixelSprite = { ...fpBig, id: 'if18s-fund', name: 'if18s-fund' };
/**
 * The same card once he has sold it: only its outline, in the pale grey (IF17's ghost rule), the card's
 * whole 10x12 box so the crossfade happens in place. Ghost twin.
 */
export const fundGhost = spr('if18s-fund-ghost', [
  'xxxxxxxxxx',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'x........x',
  'xxxxxxxxxx',
]);
/**
 * Worth less than he paid: IF4's large up arrow turned over, in amber, 5x6 (a 3-wide stem over a 5-wide head,
 * shaded on its right). Never red. IF6's barbed line read as a down arrow only in its row of three; alone on
 * this bench it read as an anchor (rendered at 6x, 2026-10-21).
 */
export const down = spr('if18s-down', ['.44g.', '.44g.', '.44g.', '4444g', '.44g.', '..g..']);

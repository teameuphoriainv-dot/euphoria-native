/**
 * The props of IF17's pictures ("The right to buy", the short lesson after lesson 16's "Slow times on Elm
 * Street"), drawn in the IF4 and IF16 story style: STORY_PALETTE keys, light from the left, outlines in the
 * deep steps, never K on the dark canvas. if17-story.ts composes them over IF16's own street frames.
 *
 * ONE IDEA, DRAWN LITERALLY: an option is a paper Sriyan holds, a deal that gives him a RIGHT. It is not
 * lesson 4's loan paper (teal band, two lines of writing): it is a cream deal paper with a gold seal at its
 * foot, and a small triangle in its top corner that says which way the deal pays off. Green and pointing up
 * is a right to BUY (a call: it pays off when the price climbs); amber and pointing down is a right to SELL
 * (a put: it pays off when the price falls). Never red. When the right ends unused, the paper fades to its
 * grey corners, IF4's ghost rule for the piece.
 *
 * COLOURS: orchid is Sid's piece of Moon Tees (lessons 4 and 5), gold is money (the fee, the payment), teal
 * is Sriyan's. The papers are cream, so they never read as money or as a piece.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and the
 * lesson data places every held prop just outside a hand by these sizes: papers 5x7, coins 6x6, the piece 5x6.
 *
 * NUMBERS ON ART: none. Every amount, price and date is a crisp label or a sentence.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { grid, put, rowsOf, spr, stampRows } from './if1-props';
import { piece } from './if4-props';

/* ── the deal papers, held in a hand ───────────────────────────────────────────────────────────── */

/**
 * A deal paper, 5x7: cream paper lit on its left, shaded down its right edge and foot, a line of writing,
 * the corner triangle (3 then 1 wide), and a gold seal at the foot. `mark` draws the triangle's two rows.
 */
const paper = (mark: readonly [string, string]): string[] => [mark[0], mark[1], 'wwwwx', 'wDDDx', 'wwwwx', 'wDyGx', 'xxGgx'];
/** Up: a green triangle on the paper's top row (1 wide, then 3), lit on its left. */
const CALL = paper(['wwmwx', 'wmNnx']);
/** Down: an amber triangle (3 wide, then 1), its right in shade. */
const PUT = paper(['w443x', 'ww4wx']);

/** Sriyan's right to buy Sid's piece (the call). */
export const deal = spr('if17s-deal', CALL);
/**
 * The same right, ended unused: only its corners (IF4's ghost rule), in the PALE grey, not IF4's dark one: in
 * Sriyan's hand it sits on the bakery's lit wood and the dark grey corners vanished there (rendered at 6x,
 * 2026-10-20). Ghost twin.
 */
export const dealGhost = spr('if17s-deal-ghost', ['xx.xx', 'x...x', '.....', '.....', '.....', 'x...x', 'xx.xx']);
/** A right to sell (practice 2's put). */
export const putPaper = spr('if17s-put', PUT);

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** IF4's one-sum coin, 6x6: one coin is one sum, never a count. */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
/** The fee Sriyan pays for his right. */
export const fee = spr('if17s-fee', COIN);
/** What Sid is paid for his piece when Sriyan uses the right. */
export const pay = spr('if17s-pay', COIN);

/* ── the piece ─────────────────────────────────────────────────────────────────────────────────── */

/**
 * Sid's piece of Moon Tees as held on Elm Street, 6x8: IF4's piece (5x6) inside a deep orchid rim on its
 * left, top and foot. Held in Sid's hand it stands right in front of the orchid shirt on Moon Tees' rail,
 * and the bare card melted into it (rendered at 6x, 2026-10-20); the rim keeps it a card. Its right column
 * is the card's own shaded edge, so it still touches the hand edge to edge.
 */
const PIECE_HELD = ['EEEEEE', ...piece.rows.map((row) => `E${row}`), 'EEEEEE'];
export const pieceHeld = spr('if17s-piece', PIECE_HELD);
/** The same card carried in a walking hand: two identical frames, so it rides the walk clock (IF1's bill-walk trick). */
export const pieceHeldWalk = spr('if17s-piece-walk', PIECE_HELD, { frames: [PIECE_HELD, PIECE_HELD], frameMs: 150 });
/** The piece once Sriyan has bought it: the same card, its own actor so one id never jumps hands. */
export const pieceBought: PixelSprite = spr('if17s-piece-bought', PIECE_HELD);

/* ── the big papers: calls and puts on the chalkboard (the idea card's still) ──────────────────── */

/**
 * A deal paper drawn big, 14x18: cream, lit along its left and top, shade down the right edge and foot, a
 * 7-wide arrow in its top half (IF16's arrows: green up, amber down), three lines of writing and the gold
 * seal at its foot. The arrow is which way the price must go for the deal to pay off, never an amount.
 */
const UP = ['...m...', '..mNn..', '.mNNNn.', 'mNNNNNn', '..mNn..', '..mNn..', '..nnn..'];
const DOWN = ['..443..', '..443..', '..443..', '4444443', '.44443.', '..443..', '...g...'];
function bigPaper(id: string, arrow: readonly string[]): PixelSprite {
  const W = 14;
  const H = 18;
  const g = grid(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, x === W - 1 || y === H - 1 ? 'x' : 'w');
  for (let y = 0; y < H - 1; y++) put(g, 0, y, 'W');
  for (let x = 0; x < W - 1; x++) put(g, x, 0, 'W');
  stampRows(g, arrow, 3, 2);
  for (const [y, w] of [[11, 9], [13, 7]] as const) for (let x = 2; x < 2 + w; x++) put(g, x, y, 'D');
  stampRows(g, ['.yG', 'yGg', 'Ggg'], 9, 14);
  return spr(id, rowsOf(g));
}
export const callBig = bigPaper('if17s-call-big', UP);
export const putBig = bigPaper('if17s-put-big', DOWN);

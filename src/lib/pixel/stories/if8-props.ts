/**
 * The props of IF8's story ("Deon's Friday plan", Dollar Cost Averaging), drawn in IF1, IF4 and IF6's
 * story style: the same palette keys (STORY_PALETTE), light from the left, outlines in the deep steps
 * (never K on the dark canvas). if8-places.ts draws the places and if8-story.ts composes both.
 *
 * SIGNALS THE LESSON KEEPS (lesson-spec.md section 3): gold is always money, a white card is always
 * ONE SHARE, teal is Sriyan and orchid is Sid. So the fund's companies are drawn in IF6's card-stripe
 * colours (gold, green, blue, pink), never in teal or orchid, and a share is IF6's white-edged fund piece
 * (Deon's) shrunk to 4x4: a white card with a dot of each company, a slice of the whole box.
 *
 * SIZES ARE THE LESSON DATA'S (lesson-spec.md section 3.3): the board rows, the counted columns and the
 * motion pin all assume them, so a redraw keeps each sprite's width and height and refines the pixels.
 * `fallTrail` is also IF19's (if19-story.ts stamps it over IF8's driveway), so it keeps its 5x3 too.
 *
 * NUMBERS ON ART: none. A coin is one sum of money, never a count; a card is one share and IS counted
 * (the caption names the count, story-cards-pin checks it). Prices and worth are crisp labels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';
import { coinA, glint as if4Glint } from './if4-props';

export { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
export { downL, upL } from './if4-props';

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/**
 * One Friday's $20: IF4's friend coin, 6x6, rows read from IF4 so the two lessons' money is one object.
 * Each Friday on the board is its own id (one instance per id on stage), all the same picture: the
 * same dollars every week is the lesson.
 */
const COIN = coinA.rows;
export const coin20 = spr('if8s-coin-20', COIN);
export const coinW = [1, 2, 3].map((k) => spr(`if8s-coin-w${String(k)}`, COIN));
/** Sriyan's coin on screen 5 (he tries the plan himself). */
export const coinS = spr('if8s-coin-s', COIN);
/** A fourth coin for the stills that heap or spread money (pile). */
export const coinX = spr('if8s-coin-x', COIN);

/**
 * A fee taken from a buy (still `fees`): the same coin with its bottom-right corner broken away,
 * outlined in deep gold round the break, and beside it on the bench the shard that broke off, in amber,
 * the lesson's colour for a cost (its down arrows, its warn pills). Lying beside the gap, not flying:
 * a chip in the air read as a spark off a fuse. ORDINAL: the shard is smaller than the coin, never an
 * amount.
 */
export const coinBit = spr('if8s-coin-bit', ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGgOO', 'OGgO..', '.OOO..']);
export const feeChip = spr('if8s-fee-chip', ['.4', '43']);
/** The coin dropping into the fund box: two specks of its fall above it (also IF19's, at 5x3). */
export const fallTrail = spr('if8s-fall-trail', ['..g..', '.....', '..O..']);

/* ── the share ─────────────────────────────────────────────────────────────────────────────────── */

/**
 * ONE SHARE, 4x4: a white card (lit top and left, shaded right and bottom, one deep corner) holding a
 * dot of each company in the fund: gold and green over blue and pink, one from each compartment. The
 * bottom-right corner is the deep neutral X, the rest of the edge the light grey x: no K.
 */
const SHARE = ['wwwx', 'wyNx', 'wBFx', 'xxxX'];
export const share = spr('if8s-share', SHARE);

/**
 * The same share, 8x8, rising out of the fund in story beat 2: the 4x4 card at twice the size, so the
 * two read as one object. A white card (a pure-white glint on its top-left corner, the light's side;
 * the right edge and foot in grey) with a white margin round a block of the four companies, each a 2x2
 * lit on its upper left: gold and green over blue and pink, one of each compartment of the box.
 */
export const shareBig = spr('if8s-share-big', [
  'Wwwwwwwx',
  'wwwwwwwx',
  'wwyGNNwx',
  'wwGgNnwx',
  'wwBBFFwx',
  'wwBbFfwx',
  'wwwwwwwx',
  'xxxxxxxX',
]);

/** A row of n shares 1px apart as ONE sprite, so a whole Friday can dim at once (screen 4, Why lower?). */
const rowOf = (n: number, tile: readonly string[]) => tile.map((r) => Array.from({ length: n }, () => r).join('.'));
/**
 * A share muted, the row a pricey Friday dims into: the same card in greys, its dots gone. Its lit edge
 * is the mid grey X and its face the deep grey D, a step under the lit cards but still five clear tiles
 * on the dark cork, so the learner can count 5 and 5 against the lit 10, plainly not the lit row.
 */
const SHARE_DIM = ['XXXD', 'XDDD', 'XDDD', 'DDDD'];
export const row5 = spr('if8s-row-5', rowOf(5, SHARE));
export const row10 = spr('if8s-row-10', rowOf(10, SHARE));
export const row5Dim = spr('if8s-row-5-dim', rowOf(5, SHARE_DIM));

/* ── Sid's jar ─────────────────────────────────────────────────────────────────────────────────── */

/**
 * Sid's savings, 5x7: a glass jar of gold coins under a grey screw lid. The lid is lit on its left; the
 * glass is a light rim (x) with a white glint down its left side and a dark band of air under the lid,
 * which is what makes it read as glass; the coins inside are gold, lit upper left, the deep gold where
 * the glass is thickest. Held at Sid's hand (56, 33).
 */
const JAR = ['.xXX.', 'xxXXD', 'Wkkkx', 'wyGGx', 'wGygx', 'xGGgx', '.xxX.'];
export const jar = spr('if8s-jar', JAR);
/** The jar on Sid's walk: two identical frames, so it rides his walk clock (IF1's bill-walk trick). */
export const jarWalk = spr('if8s-jar-walk', JAR, { frames: [JAR, JAR], frameMs: 150 });

/* ── effects ───────────────────────────────────────────────────────────────────────────────────── */

/** IF4's glint (an effect: its still is empty, so it leaves nothing behind), three ids so three can run. */
export const glint: PixelSprite = { ...if4Glint, id: 'if8s-glint', name: 'if8s-glint' };
export const glint2: PixelSprite = { ...if4Glint, id: 'if8s-glint-2', name: 'if8s-glint-2' };
export const glint3: PixelSprite = { ...if4Glint, id: 'if8s-glint-3', name: 'if8s-glint-3' };

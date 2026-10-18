/**
 * The props of IF5's pictures ("All in one piece", the short lesson after lesson 4's story), drawn in
 * IF1, IF4 and IF6's story style: the same palette keys (STORY_PALETTE), light from the left, outlines in
 * the deep steps (never K on the dark canvas). if5-story.ts composes them over IF4's own frames.
 *
 * ONE IDEA, DRAWN LITERALLY: Sid's money as ONE card (lesson 4's purple Moon Tees piece) or as TEN small
 * cards in a row on the workbench, each a different company, with his Moon Tees card one of the ten. The
 * small cards are IF4's piece silhouette (5x6), so the Moon Tees one IS lesson 4's piece and the other
 * nine read as the same kind of thing: a piece of a company. No basket, no eggs, no other metaphor.
 *
 * COLOURS: orchid is Moon Tees (Sid's piece in lesson 4) and teal is Sriyan's, so no other company is
 * orchid, lavender or teal. Gold means money everywhere else in the stories, so the cards' gold is a
 * company colour only on a card face, never a coin shape. Down arrows are amber, never red.
 *
 * WHAT CHANGES IS ONE ACTOR WITH GHOST TWINS (IF4's rule): the row lit, the row with the Moon Tees card
 * an outline (it shut down), and the row muted (a drop that hits nearly every company). The same
 * silhouette in all three, so a state change crossfades in place and nothing ever overlaps.
 *
 * NUMBERS ON ART: none. Arrow lengths are ORDINAL (longer, shorter), never amounts; every figure is a
 * crisp label or a sentence on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';
import { piece, pieceGhost } from './if4-props';

/* ── the companies ─────────────────────────────────────────────────────────────────────────────── */

/** One company's colour: [light, base, dark], lit from the upper left. */
type Hue = readonly [string, string, string];
const GOLD: Hue = ['y', 'G', 'g'];
const GREEN: Hue = ['m', 'N', 'n'];
const BLUE: Hue = ['B', 'B', 'b'];
const PINK: Hue = ['s', 'F', 'f'];
const WHITE: Hue = ['W', 'w', 'x'];
const ORANGE: Hue = ['4', '3', '2'];
const PEACH: Hue = ['S', 'S', 'M'];
const WOOD: Hue = ['h', 'A', 'a'];
const SKY: Hue = ['w', 'B', 'b'];
/** A company in a bad year: the same card in greys (IF6's MUTED). */
const MUTED: Hue = ['x', 'X', 'D'];

/**
 * A small company card, 5x6: IF4's piece silhouette with a lit top and left edge, a pale name stripe
 * across its face, and a deep edge bottom right. A card face, never a coin: no rounded corners.
 */
function card(h: Hue, stripe = 'w'): string[] {
  const [l, b, d] = h;
  return [
    `${l}${l}${l}${l}${b}`,
    `${l}${b}${b}${b}${d}`,
    `${l}${stripe}${stripe}${b}${d}`,
    `${l}${b}${b}${b}${d}`,
    `${l}${b}${b}${b}${d}`,
    `${b}${d}${d}${d}${d}`,
  ];
}
/** Lesson 4's piece in greys, by IF4's own `dim` mapping (light to x, base and crescent to X, deep to D). */
const pieceMuted = piece.rows.map((row) => row.replace(/[Qq]/g, 'x').replace(/[PyG]/g, 'X').replace(/[pE]/g, 'D'));

/** Lays cards side by side, `gap` pixels apart, into one sprite. */
function rowOf(cards: readonly (readonly string[])[], gap = 1): string[] {
  return Array.from({ length: 6 }, (_, y) => cards.map((c) => c[y] ?? '.....').join('.'.repeat(gap)));
}

/** The ten companies in Sid's row, left to right; index 2 is his Moon Tees piece from lesson 4. */
const TEN: readonly (Hue | 'moon-tees')[] = [GOLD, GREEN, 'moon-tees', BLUE, ORANGE, WHITE, PINK, WOOD, PEACH, SKY];
export const MOON_TEES_INDEX = 2;
const tenCards = (moonTees: readonly string[], others: (h: Hue) => string[] = (h) => card(h)): string[][] =>
  TEN.map((h) => (h === 'moon-tees' ? [...moonTees] : others(h)));

/** The row of ten small cards on the bench, 59x6: Sid's money split over ten companies. */
export const row10 = spr('if5s-row10', rowOf(tenCards(piece.rows)));
/** Moon Tees shut down: its card is lesson 4's grey outline, the other nine stay lit. Ghost twin. */
export const row10Gone = spr('if5s-row10-gone', rowOf(tenCards(pieceGhost.rows)));
/** A drop that hits nearly every company at once: every card muted, plain grey faces. Ghost twin. */
export const row10Dim = spr('if5s-row10-dim', rowOf(tenCards(pieceMuted, () => card(MUTED, 'X'))));

/** Five small cards, 29x6: Sriyan's $100 split five ways (practice 1). No Moon Tees card. */
export const row5 = spr('if5s-row5', rowOf([BLUE, GOLD, PINK, GREEN, WHITE].map((h) => card(h))));

/* ── one big card: all of Sid's money in Moon Tees ─────────────────────────────────────────────── */

/**
 * Lesson 4's big piece card (IF4's `piece-big`, imported by if5-story.ts) as a grey outline, 10x12: what
 * is left of it if Moon Tees shuts down. Corners only, like the small piece's ghost.
 */
export const pieceBigGhost = spr('if5s-piece-big-ghost', [
  'XXX....XXX',
  'X........X',
  'X........X',
  '..........',
  '..........',
  '..........',
  '..........',
  '..........',
  '..........',
  'X........X',
  'X........X',
  'XXX....XXX',
]);

/** Sid's small piece carried in his walking hand: two identical frames, so it rides his walk clock (IF1's bill-walk trick). */
export const pieceWalk = spr('if5s-piece-walk', piece.rows, { frames: [piece.rows, piece.rows], frameMs: 150 });

/* ── a drop that hits nearly every company ─────────────────────────────────────────────────────── */

/**
 * IF4's block down arrow (its `downL`), 5x6: a triangle head (5, 3, 1 wide) on a 3-wide stem, the right
 * column in gold shade (light from the left). The first draft used IF6's barbed line, which read as a
 * little sword at this size beside the cards.
 */
const STEM = '.44g.';
const HEAD = ['4444g', '.44g.', '..g..'];
const DOWN = [STEM, STEM, STEM, ...HEAD];
/** Five amber down arrows over the row of ten, 53x6, one over each pair of cards. Never red. */
export const downs10 = spr('if5s-downs10', (() => {
  const g = Array.from({ length: DOWN.length }, () => [...'.'.repeat(53)]);
  [0, 12, 24, 36, 48].forEach((x0) => DOWN.forEach((row, j) => [...row].forEach((c, i) => {
    const line = g[j];
    if (c !== '.' && line) line[x0 + i] = c;
  })));
  return g.map((r) => r.join(''));
})());

/* ── 2022: one company against a group of 500 (the idea card's still) ──────────────────────────── */

/**
 * One big company's card, 10x12, in blue: a lit edge, and the small cards' pale name stripe with a
 * shorter line under it. A plain card, no logo. It stands for Meta in the still; it names no one.
 */
export const oneBig = spr('if5s-one-big', [
  'BBBBBBBBBB',
  'BBbbbbbbbu',
  'Bbbbbbbbbu',
  'Bbwwwwwbbu',
  'Bbbbbbbbbu',
  'Bbwwwbbbbu',
  'Bbbbbbbbbu',
  'Bbbbbbbbbu',
  'Bbbbbbbbbu',
  'Bbbbbbbbbu',
  'Bbbbbbbbbu',
  'buuuuuuuuu',
]);

/** A group of many companies, 23x11: three rows of six small tiles, every colour, one blue (Meta is in it). */
export const manyBlock = spr('if5s-many', (() => {
  const hues: readonly Hue[] = [GOLD, GREEN, PINK, WHITE, ORANGE, WOOD, PEACH, SKY, GREEN, BLUE, GOLD, PINK, WHITE, WOOD, ORANGE, SKY, PEACH, GREEN];
  const tile = (h: Hue): string[] => [`${h[0]}${h[0]}${h[1]}`, `${h[0]}${h[1]}${h[2]}`, `${h[1]}${h[2]}${h[2]}`];
  const rows: string[] = [];
  for (let r = 0; r < 3; r += 1) {
    const tiles = hues.slice(r * 6, r * 6 + 6).map(tile);
    for (let y = 0; y < 3; y += 1) rows.push(tiles.map((t) => t[y]).join('.'));
    if (r < 2) rows.push('.'.repeat(23));
  }
  return rows;
})());

/**
 * The 2022 still's two arrows, 7 wide: a 4-row head (7, 5, 3, 1) on a 3-wide stem, the long one's stem 7
 * rows, the short one's 1. A 5-wide head on the long stem read as a pencil. Which fell further, never by
 * how much.
 */
const WIDE_STEM = '..44g..';
const WIDE_HEAD = ['444444g', '.4444g.', '..44g..', '...g...'];
export const downLong = spr('if5s-down-long', [...Array.from({ length: 7 }, () => WIDE_STEM), ...WIDE_HEAD]);
export const downShort = spr('if5s-down-short', [WIDE_STEM, ...WIDE_HEAD]);

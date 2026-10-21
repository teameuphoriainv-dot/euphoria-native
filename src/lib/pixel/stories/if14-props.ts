/**
 * The props of IF14's pictures ("Paying for later", the short lesson right after IF13's "Moon Tees' great
 * year"), drawn in IF1, IF4, IF5 and IF13's story style: the same palette keys (STORY_PALETTE), light from
 * the upper left, outlines in the deep steps (never K on the dark canvas). if14-story.ts composes them over
 * IF13's frames (garage, driveway, boards) and IF4's bench close-up.
 *
 * WHAT IS NEW, and the one rule each keeps:
 *   two companies   a game company (green, a gamepad on its face) and a bakery (cream, a loaf): IF5's big
 *                   card shape (10x12), a pale name stripe, the company's thing drawn under it. The game
 *                   company is green because IF5 made green one of its companies; orchid stays Moon Tees,
 *                   teal stays Sriyan's, and gold stays money (no card is gold).
 *   cards A and B   the same card shape with a letter instead of a thing: practice 2's two made-up shares.
 *   profit coins    IF13's dollar coin under its own id, so a share's yearly profit can be counted on the
 *                   right board while its price is counted on the left (IF13's board split: left the
 *                   price, right what one share brings in a year).
 *   later           profit buyers EXPECT later: hollow coins in deep gold, two rows of IF13's coin grid, so
 *                   they line up under the one lit coin and read as coins that are not there yet (IF4's
 *                   dashed printer and IF10's outline coin: an outline is something not yours yet).
 *   two groups      many growth stocks and many value stocks as two blocks of small company tiles (IF5's
 *                   tile), cool colours with the game company's green, warm ones with the bakery's cream.
 *   arrows          IF5's amber down arrows, imported, and green up arrows drawn to the same shape. Their
 *                   lengths are ORDER, never amounts: the labels carry the real percents.
 *   a question mark the takeaway's "nobody knows ahead of time", in white, never gold.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label or a sentence on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';
import { coinS } from './if13-props';

/* ── the two companies, and cards A and B ──────────────────────────────────────────────────────── */

/** A card's colours: [lit edge, face, deep edge, name stripe]. */
type CardHue = readonly [string, string, string, string];
const GREEN: CardHue = ['N', 'n', 'L', 'm'];
const CREAM: CardHue = ['w', 'S', 'M', 'M'];
const BLUE: CardHue = ['B', 'b', 'u', 'w'];
const ORANGE: CardHue = ['4', '3', '2', 'w'];

/**
 * A big company card, 10x12 (IF5's `oneBig` shape): a lit top row and left column, a deep right column and
 * bottom row, a name stripe on row 3, and `thing` (up to 8 wide, '.' shows the face) on rows 5 and down.
 */
function bigCard(id: string, h: CardHue, thing: readonly string[], named = true): ReturnType<typeof spr> {
  const [lit, face, deep, stripe] = h;
  const inner = (row: string) => `${lit}${row.replace(/\./g, face).padEnd(8, face)}${deep}`;
  // A named card's thing starts on row 5, under its name stripe; a lettered card's on row 3, centred.
  const top = named ? ['', `.${stripe.repeat(5)}`, ''] : [];
  const body = Array.from({ length: 9 - top.length }, (_, i) => thing[i] ?? '');
  return spr(id, [lit.repeat(10), `${lit}${lit}${face.repeat(7)}${deep}`, ...[...top, ...body].map(inner), deep.repeat(10)]);
}

/**
 * The game company: a white gamepad on a deep green face (a dark pad on the left, a red button on the
 * right, two grips), so the pad stands out at phone size.
 */
export const gameCard = bigCard('if14s-game-card', GREEN, ['', '.wwwwww.', 'wDwwwwrw', 'ww....ww', '', '']);
/** The bakery: a domed loaf with two pale score marks and a shaded base. */
export const bakeryCard = bigCard('if14s-bakery-card', CREAM, ['', '..CCCC..', '.CyCCyC.', 'CCCCCCCU', '.UUUUUU.', '']);

/** Practice 2's two made-up shares: plain cards with a white A and B, no name stripe (it read as a bar on the letter). */
export const cardA = bigCard('if14s-card-a', BLUE, ['', '...ww...', '..w..w..', '..wwww..', '..w..w..', '..w..w..'], false);
export const cardB = bigCard('if14s-card-b', ORANGE, ['', '..www...', '..w..w..', '..www...', '..w..w..', '..www...'], false);

/* ── profit on the boards ──────────────────────────────────────────────────────────────────────── */

/** One share's yearly profit, one coin per dollar on the right board: IF13's coin under its own id. */
export const coinP = spr('if14s-coin-p', coinS.rows);

/**
 * Profit buyers expect LATER: hollow coins in the deep golds (a ring, no face), 19x8, two rows of five in
 * IF13's grid (a 3x3 coin in a 3x4 cell, a pixel apart), laid under the one lit coin on the right board.
 */
const HOLLOW = ['gOg', 'O.O', 'gOg', '...'];
const hollowRow = (y: number) => Array.from({ length: 5 }, () => HOLLOW[y] ?? '...').join('.');
export const later = spr('if14s-later', [0, 1, 2, 3, 4, 0, 1, 2].map((y) => (y === 4 ? '.'.repeat(19) : hollowRow(y))));

/* ── many growth stocks and many value stocks ──────────────────────────────────────────────────── */

/** A tile's colours, [light, base, dark], lit from the upper left (IF5's company tiles). */
type Hue = readonly [string, string, string];
const T_GREEN: Hue = ['m', 'N', 'n'];
const T_BLUE: Hue = ['B', 'B', 'b'];
const T_SKY: Hue = ['w', 'B', 'b'];
const T_WHITE: Hue = ['W', 'w', 'x'];
const T_PINK: Hue = ['s', 'F', 'f'];
const T_CREAM: Hue = ['w', 'S', 'M'];
const T_WOOD: Hue = ['h', 'A', 'a'];
const T_ORANGE: Hue = ['4', '3', '2'];
const T_PEACH: Hue = ['S', 'M', 'z'];

/** Fifteen 3x3 tiles, five to a row, a pixel apart: 19x11. */
function block(id: string, hues: readonly Hue[]): ReturnType<typeof spr> {
  const tile = (h: Hue): string[] => [`${h[0]}${h[0]}${h[1]}`, `${h[0]}${h[1]}${h[2]}`, `${h[1]}${h[2]}${h[2]}`];
  const rows: string[] = [];
  for (let r = 0; r < 3; r += 1) {
    const tiles = hues.slice(r * 5, r * 5 + 5).map(tile);
    for (let y = 0; y < 3; y += 1) rows.push(tiles.map((t) => t[y]).join('.'));
    if (r < 2) rows.push('.'.repeat(19));
  }
  return spr(id, rows);
}
/** Growth stocks: cool colours, the game company's green the most common. */
export const growthBlock = block('if14s-growth', [
  T_GREEN, T_BLUE, T_GREEN, T_WHITE, T_SKY,
  T_SKY, T_GREEN, T_PINK, T_GREEN, T_BLUE,
  T_GREEN, T_WHITE, T_BLUE, T_SKY, T_GREEN,
]);
/** Value stocks: warm colours, the bakery's cream the most common. */
export const valueBlock = block('if14s-value', [
  T_CREAM, T_WOOD, T_ORANGE, T_CREAM, T_PEACH,
  T_WOOD, T_CREAM, T_PEACH, T_ORANGE, T_CREAM,
  T_PEACH, T_ORANGE, T_CREAM, T_WOOD, T_CREAM,
]);

/* ── up arrows, the twins of IF5's down arrows ─────────────────────────────────────────────────── */

/** IF5's wide arrow turned up, in green: a 4-row head (1, 3, 5, 7) on a 3-wide stem, the right column in shade. */
const UP_HEAD = ['...N...', '..NNn..', '.NNNNn.', 'NNNNNNn'];
const UP_STEM = '..NNn..';
/** 7x11: the long one (the same height as IF5's `downLong`). */
export const upLong = spr('if14s-up-long', [...UP_HEAD, ...Array.from({ length: 7 }, () => UP_STEM)]);
/** 7x5: the short one (the same height as IF5's `downShort`). */
export const upShort = spr('if14s-up-short', [...UP_HEAD, UP_STEM]);

/* ── nobody knows ──────────────────────────────────────────────────────────────────────────────── */

/** A small white question mark, 4x6, lit on its left. */
export const ask = spr('if14s-ask', ['.ww.', 'w..x', '...x', '..w.', '....', '..w.']);

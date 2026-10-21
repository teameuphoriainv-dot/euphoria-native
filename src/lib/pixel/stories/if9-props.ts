/**
 * The props of IF9's pictures ("One fund or three?", the short lesson right after lesson 8's "Deon's
 * Friday plan"), drawn in the IF4, IF6 and IF8 story style: STORY_PALETTE keys, light from the left,
 * outlines in the deep steps (never K on the dark canvas). if9-story.ts composes them over IF4's bench and
 * IF8's own frames.
 *
 * WHAT EACH COLOUR MEANS, kept the way IF4 set them and IF25 reads them back:
 *   orchid  owning: stocks. The US stock fund is light orchid (q), the other-countries fund deep (p),
 *           IF25's two "stock stripes" on its 3-fund mix icon (if25-props.ts icoMix).
 *   teal    lending: bonds (Sriyan's loan paper in lesson 4). The bond fund holds small teal-topped papers.
 *   gold    money (Deon's Friday coin). amber: a drop, never red.
 *
 * THE THREE FUNDS are IF6's wooden box seen a little from above, 20 wide here so three stand on one bench:
 * two tiers of compartments, each holding one company's piece (a 2x2 square lit on its upper left) or, in
 * the bond fund, one small paper; then a lit rim and a planked front with the fund's colour band. The
 * other-countries fund carries a small globe on its front. They are FRAME art (if9-story.ts), so nothing
 * is ever dropped into them as an actor.
 *
 * NUMBERS ON ART: none. A chip is $10 only because the toggle's footer says so ("Each chip on the board
 * stands for ten dollars"); the mix bars are SHAPES (mostly stocks, mostly bonds) like IF25's, stamped in
 * whole, never grown (AGENTS.md), and that toggle's footer says they are rough shapes.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';

/* ── the funds (20x14, frame art) ──────────────────────────────────────────────────────────────── */

/** One company's colour as [light, base, dark], lit from the upper left (IF6's and IF8's hues). */
type Hue = readonly [string, string, string];
const GOLD: Hue = ['y', 'G', 'g'];
const GREEN: Hue = ['m', 'N', 'n'];
const BLUE: Hue = ['B', 'B', 'b'];
const PINK: Hue = ['s', 'F', 'f'];
const WHITE: Hue = ['W', 'w', 'x'];
const ORANGE: Hue = ['4', '3', '2'];
const PEACH: Hue = ['S', 'S', 'M'];
const SKY: Hue = ['w', 'B', 'b'];
/** What sits in a compartment: a company's piece, or (the bond fund) a small loan paper. */
type Cubby = Hue | 'paper';

/** A compartment's two rows: a piece lit on its upper left, or a paper with a teal top over a white sheet. */
const cubbyRow = (c: Cubby, row: 0 | 1): string => {
  if (c === 'paper') return row === 0 ? 'Tt' : 'wx';
  return row === 0 ? `${c[0]}${c[1]}` : `${c[1]}${c[2]}`;
};
/** One tier, 20 wide: a lit left wall, five compartments with a dark inside and a wall between, a shaded right wall. */
const tierRow = (tier: readonly Cubby[], row: 0 | 1): string => `h${tier.map((c) => cubbyRow(c, row)).join('dA')}a`;

const fill = (n: number, ch: string) => ch.repeat(n);

/**
 * Small iron corner brackets on the front (IF6's `braced`): an L of three pixels at each corner, lit on
 * the left where the lamp's light falls, in shade on the right. A crate, not a cardboard carton.
 */
function braced(rows: string[], top: number, bottom: number): string[] {
  const g = rows.map((r) => [...r]);
  const w = (g[0] ?? []).length;
  const set = (x: number, y: number, c: string) => {
    const line = g[y];
    if (line) line[x] = c;
  };
  for (const [y, dy] of [[top, 1], [bottom, -1]] as const) {
    set(0, y, 'x');
    set(1, y, 'x');
    set(0, y + dy, 'x');
    set(w - 1, y, 'X');
    set(w - 2, y, 'X');
    set(w - 1, y + dy, 'X');
  }
  return g.map((r) => r.join(''));
}

/** A 5x5 globe: blue sea lit on its upper left, two green lands, a shaded rim. The "other countries" mark. */
const GLOBE = ['.BBb.', 'BNNBb', 'BBNNb', 'bNBNb', '.bbb.'];

/**
 * One fund, 20x14: the open top (two tiers of five), the near rim, then a front of planks with the fund's
 * colour band across the upper plank, and optionally the globe on the front's left half.
 */
function fund(id: string, tiers: readonly [readonly Cubby[], readonly Cubby[]], band: readonly [string, string], globe = false): PixelSprite {
  const plank = `h${fill(18, 'A')}a`;
  const rows = [
    `.${fill(18, 'h')}.`,
    tierRow(tiers[0], 0),
    tierRow(tiers[0], 1),
    `h${fill(18, 'A')}a`,
    tierRow(tiers[1], 0),
    tierRow(tiers[1], 1),
    `${fill(19, 'h')}a`,
    plank,
    `${fill(19, band[0])}${band[1]}`,
    fill(20, band[1]),
    `h${fill(19, 'a')}`,
    plank,
    plank,
    `.${fill(18, 'a')}.`,
  ];
  const g = braced(rows, 7, 12).map((r) => [...r]);
  if (globe) {
    GLOBE.forEach((line, j) => [...line].forEach((ch, i) => {
      const row = g[8 + j];
      // Centred on the 20-wide front: columns 7 to 11.
      if (ch !== '.' && row) row[7 + i] = ch;
    }));
  }
  return spr(id, g.map((r) => r.join('')));
}

/** The US stock fund: Deon's fund from lesson 8, IF8's company colours, a light orchid band. */
export const fundUs = fund('if9s-fund-us', [[GOLD, GREEN, BLUE, PINK, WHITE], [BLUE, GOLD, WHITE, GREEN, PINK]], ['q', 'P']);
/** Companies in other countries: other colours, a deep orchid band and the globe. */
export const fundWorld = fund('if9s-fund-world', [[ORANGE, PEACH, SKY, GREEN, WHITE], [PEACH, WHITE, ORANGE, SKY, GOLD]], ['P', 'p'], true);
/** The bond fund: small loan papers with teal tops (lesson 4's loan paper), a teal band. */
export const fundBonds = fund('if9s-fund-bonds', [Array(5).fill('paper') as Cubby[], Array(5).fill('paper') as Cubby[]], ['T', 't']);

/* ── the mix bar (30x5): how each fund's share of a mix looks, a shape, never data ──────────────── */

/** One stripe of the bar, `w` wide: a lit top row, three base rows, a shaded foot and right edge. */
function stripe(w: number, [lit, base, shade]: readonly [string, string, string]): string[] {
  return [
    `${fill(w - 1, lit)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    `${fill(w - 1, base)}${shade}`,
    fill(w, shade),
  ];
}
const US: readonly [string, string, string] = ['Q', 'q', 'P'];
const WORLD: readonly [string, string, string] = ['P', 'p', 'E'];
const BONDS: readonly [string, string, string] = ['m', 'T', 't'];
/** Three stripes a pixel apart, in the funds' order: US stocks, other countries' stocks, bonds. */
function mixBar(id: string, us: number, world: number, bonds: number): PixelSprite {
  const [a, b, c] = [stripe(us, US), stripe(world, WORLD), stripe(bonds, BONDS)];
  return spr(id, a.map((row, y) => `${row}.${b[y] ?? ''}.${c[y] ?? ''}`));
}
/** Mostly stocks: the two orchid stripes fill most of the bar. 15 + 1 + 8 + 1 + 5 = 30. */
export const mixFar = mixBar('if9s-mix-far', 15, 8, 5);
/** Less in stocks: mostly the teal stripe. 5 + 1 + 3 + 1 + 20 = 30. */
export const mixNear = mixBar('if9s-mix-near', 5, 3, 20);

/* ── the chips on Deon's board (4x4): each is $10 of his mix ───────────────────────────────────── */

/** $10 in his stock funds: an orchid card, lit on its upper left, shaded on its lower right. */
export const chipStock = spr('if9s-chip-stock', ['QQQq', 'QqqP', 'QqqP', 'qPPP']);
/** $10 in his bond fund: the same card in teal. */
export const chipBond = spr('if9s-chip-bond', ['mmmT', 'mTTt', 'mTTt', 'Tttt']);
/**
 * A stock chip once it is sold: a dashed grey outline where it stood (IF4's piece-ghost style), the
 * ghost sprite the "Sell some" state crossfades the chip into. The money moved, so the spot is empty.
 */
export const chipSold = spr('if9s-chip-sold', ['XX.X', 'X...', '...X', 'X.XX']);

/**
 * The props of IF2's pictures ("Ups and downs", the short lesson right after lesson 1's "Maya's $100"),
 * drawn in IF1's story style: the same palette keys (STORY_PALETTE), light from the left, outlines in the
 * deep steps (never K on the dark canvas; K is only the slate's fill, in if2-places.ts).
 *
 * THREE THINGS, ALL DRAWN TO SCALE (AGENTS.md: a financial picture never implies a price that did not
 * happen; nothing here moves through a height it never had, every change is a crossfade):
 *   tiles  lesson 1's ten pieces of Sunny Juice (if1-story.ts `pieces`, hers purple) standing on the
 *          ground, all one height, at $25 a row: $100 is 4 rows, $200 is 8, $150 is 6. The fall from the
 *          high stays as a dashed outline over every tile, so the drawdown is the dashed part. Made-up
 *          numbers, on a story tagged "Example story".
 *   bars   one green bar up (the average yearly growth) and one amber bar down (the worst single year) on
 *          a short chalk line, at 2% a row, for US government bonds, a half-and-half mix and big US
 *          stocks, 1928 to 2025 (NYU Stern histretSP, cited in native-lessons/if2.ts). A colour tab on
 *          top says which: teal is lending (IF1's shield and blender base, IF4's lender), orchid is owning
 *          (IF1's purple piece, IF4's owner), the mix is half of each.
 *   grids  one small square per year since 1928 (or per 10- or 20-year stretch, by the year it starts),
 *          a row per decade, green where big US stocks ended higher and amber where they lost money
 *          (NYU Stern histretSP, S&P 500 including dividends). Every square is a real year.
 *
 * NUMBERS ON ART: none. Every figure is a crisp label or a sentence on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';

/* ── tiles: lesson 1's ten pieces of Sunny Juice ───────────────────────────────────────────────────── */

/** Ten tiles, 5 wide, 1 apart (if1-story.ts `pieces`), 59 wide; every tile sprite is 8 rows, bottom-aligned. */
const TILE_COUNT = 10;
const TILE_W = 5;
const TILES_W = TILE_COUNT * (TILE_W + 1) - 1;
/** The tallest tile ($200 at $25 a row), so every variant shares one canvas and crossfades in place. */
export const TILES_H = 8;

/**
 * The strip at `h` rows, with a dashed outline up to `high` rows where the tiles stood before a fall.
 * Hers is tile 0, in lesson 1's purple ('q' lit top over 'P'); the rest are the muted pieces ('w' over 'x',
 * shaded 'X' on the right). The outline is 'X' on every other pixel of the top and the two sides.
 */
function tileRows(h: number, high = h): string[] {
  return Array.from({ length: TILES_H }, (_, y) => {
    const fromBottom = TILES_H - y; // 1 is the ground row
    return Array.from({ length: TILES_W }, (__, x) => {
      const k = Math.floor(x / (TILE_W + 1));
      const col = x % (TILE_W + 1);
      if (col === TILE_W) return '.';
      if (fromBottom <= h) {
        const top = fromBottom === h;
        if (k === 0) return top ? 'q' : 'P';
        return top ? 'w' : col === TILE_W - 1 ? 'X' : 'x';
      }
      if (fromBottom > high) return '.';
      // The dashed outline of the old height: its top edge, and the two sides on alternate rows.
      if (fromBottom === high) return col % 2 === 0 ? 'X' : '.';
      return (col === 0 || col === TILE_W - 1) && (high - fromBottom) % 2 === 0 ? 'X' : '.';
    }).join('');
  });
}

/** $100: what she paid in lesson 1 (4 rows). */
export const tiles100 = spr('if2s-tiles-100', tileRows(4));
/** $200 after a great summer (8 rows): the ghost twin `tiles` crossfades into. */
export const tiles200 = spr('if2s-tiles-200', tileRows(8));
/** The same $200 strip as its own actor, standing at the start of the rainy-year beat. */
export const tilesHigh = spr('if2s-tiles-high', tileRows(8));
/** $150 after a rainy year (6 rows), the dashed outline still at the $200 high: the drawdown. */
export const tiles150 = spr('if2s-tiles-150', tileRows(6, 8));

/* ── bars: growth a year and the worst year, 2% a row ──────────────────────────────────────────────── */

/** Bar pair geometry: a 10-wide sprite, the colour tab on rows 0..1, the up bar ending on row 7, the
 *  chalk line on row 8, the down bar from row 9. 22 rows down is the deepest (44%). */
export const BAR_W = 10;
const BAR_X0 = 2; // the bars are 6 wide, centred on the 10-wide chalk line
const BAR_BW = 6;
const UP_BOTTOM = 7;
const ZERO = 8;
const DOWN_MAX = 22;
export const BAR_H = ZERO + 1 + DOWN_MAX;

/** Whole rows at 2% a row, rounded: what each bar is drawn as. */
export const pctRows = (pct: number) => Math.round(pct / 2);

/**
 * One pair. `tab` is the colour key of each tab column (6 wide). The up bar is green (N, lit 'm' top,
 * shaded 'n' right), the down bar amber ('4', shaded 'g' right, a 'y' lit left edge): never red.
 */
function barRows(upRows: number, downRows: number, tab: readonly string[]): string[] {
  const g = Array.from({ length: BAR_H }, () => [...'.'.repeat(BAR_W)]);
  const put = (x: number, y: number, c: string) => {
    const row = g[y];
    if (row && x >= 0 && x < BAR_W) row[x] = c;
  };
  for (let i = 0; i < BAR_BW; i += 1) {
    put(BAR_X0 + i, 0, tab[i] ?? 'x');
    put(BAR_X0 + i, 1, tab[i] ?? 'x');
  }
  for (let j = 0; j < upRows; j += 1) {
    const y = UP_BOTTOM - j;
    for (let i = 0; i < BAR_BW; i += 1) put(BAR_X0 + i, y, j === upRows - 1 ? 'm' : i === BAR_BW - 1 ? 'n' : 'N');
  }
  for (let x = 0; x < BAR_W; x += 1) put(x, ZERO, 'x');
  for (let j = 0; j < downRows; j += 1) {
    const y = ZERO + 1 + j;
    for (let i = 0; i < BAR_BW; i += 1) put(BAR_X0 + i, y, i === 0 ? 'y' : i === BAR_BW - 1 ? 'g' : '4');
  }
  return g.map((r) => r.join(''));
}

const TEAL = ['T', 'T', 'T', 'T', 'T', 't'];
const HALF = ['T', 'T', 't', 'q', 'P', 'p'];
const ORCHID = ['q', 'P', 'P', 'P', 'P', 'p'];

/*
 * The real figures each pair is drawn from (NYU Stern histretSP, 1928 to 2025; native-lessons/if2.ts says
 * the same numbers): average growth a year (geometric) and the worst single year.
 *   bonds   10-year US Treasury: 4.53% a year, worst 2022, -17.83%  -> 2 rows up, 9 down
 *   half    half that, half the S&P 500, set back each year: 7.81%, worst 1931, -23.20%  -> 4 up, 12 down
 *   stocks  S&P 500 with dividends: 10.02% a year, worst 1931, -43.84%  -> 5 up, 22 down
 */
export const BARS = {
  bonds: { up: 4.53, down: 17.83 },
  half: { up: 7.81, down: 23.2 },
  stocks: { up: 10.02, down: 43.84 },
} as const;

export const barsBonds = spr('if2s-bars-bonds', barRows(pctRows(BARS.bonds.up), pctRows(BARS.bonds.down), TEAL));
export const barsHalf = spr('if2s-bars-half', barRows(pctRows(BARS.half.up), pctRows(BARS.half.down), HALF));
export const barsStocks = spr('if2s-bars-stocks', barRows(pctRows(BARS.stocks.up), pctRows(BARS.stocks.down), ORCHID));

/* ── grids: one square per year or stretch, a row per decade ───────────────────────────────────────── */

/*
 * NYU Stern histretSP (updated 2026-01-05), S&P 500 including dividends, 1928 to 2025. Every start year
 * whose stretch ended lower than it began (computed from the annual returns, compounded):
 *   1 year   26 of 98: the years below.
 *   10 years 5 of 89 stretches starting 1928 to 2016: 1928, 1929, 1930, 1999, 2000.
 *   20 years 0 of 79 stretches starting 1928 to 2006.
 */
const FIRST = 1928;
const LAST = 2025;
export const LOSING_YEARS: readonly number[] = [
  1929, 1930, 1931, 1932, 1934, 1937, 1939, 1940, 1941, 1946, 1953, 1957, 1962, 1966, 1969, 1973, 1974, 1977,
  1981, 1990, 2000, 2001, 2002, 2008, 2018, 2022,
];
export const LOSING_10Y_STARTS: readonly number[] = [1928, 1929, 1930, 1999, 2000];
export const LOSING_20Y_STARTS: readonly number[] = [];

/** A square is 2x2 with a 1-pixel gap: ten across (the year's last digit), one row per decade. */
const SQ = 2;
const PITCH = SQ + 1;
export const GRID_W = 10 * PITCH - 1;

/** The grid for stretches of `years` years: one square per start year that has a whole stretch by LAST. */
function gridRows(years: number, losing: readonly number[]): string[] {
  const lastStart = LAST - years + 1;
  const decades = Math.floor(lastStart / 10) - Math.floor(FIRST / 10) + 1;
  const g = Array.from({ length: decades * PITCH - 1 }, () => [...'.'.repeat(GRID_W)]);
  for (let year = FIRST; year <= lastStart; year += 1) {
    const r = Math.floor(year / 10) - Math.floor(FIRST / 10);
    const c = year % 10;
    const lost = losing.includes(year);
    for (let dy = 0; dy < SQ; dy += 1) for (let dx = 0; dx < SQ; dx += 1) {
      const row = g[r * PITCH + dy];
      // Lit on the top-left pixel, like every prop here.
      if (row) row[c * PITCH + dx] = lost ? (dx + dy === 0 ? 'y' : '4') : dx + dy === 0 ? 'm' : 'N';
    }
  }
  return g.map((row) => row.join(''));
}

export const grid1 = spr('if2s-grid-1', gridRows(1, LOSING_YEARS));
export const grid10 = spr('if2s-grid-10', gridRows(10, LOSING_10Y_STARTS));
export const grid20 = spr('if2s-grid-20', gridRows(20, LOSING_20Y_STARTS));

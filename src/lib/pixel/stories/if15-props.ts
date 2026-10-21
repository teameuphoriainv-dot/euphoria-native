/**
 * The props of IF15's pictures ("International Investing", the short lesson after IF14), in the IF4, IF9
 * and IF13 story style: STORY_PALETTE keys, light from the upper left, outlines in the deep steps.
 *
 * TWO REAL LINES, DRAWN TO SCALE (AGENTS.md: a financial picture never implies a price that did not happen).
 * The plot is linear with ZERO on row 32, the felt's last plot row, so no axis is cut and a drop looks as big
 * as it was. The two lines have their own units (index points, dollars), so each has its own scale and its
 * own dashed reference line, and they are never shown together.
 *   Japan  Shape traced from FRED series NIKKEI225 (Federal Reserve Bank of St. Louis), the Nikkei 225 at each
 *          year's last close, 1980 to 2023, then 22 February 2024 (39,098.68), the first close above the 29
 *          December 1989 record (38,915.87). No close from 4 January 1990 to 21 February 2024 reached it
 *          (fetched 2026-10-21). FRED's notes say redistributing the Nikkei data needs Nikkei's permission, so
 *          the app ships only the drawn line (JAPAN_LINE, pixel points on a zero to 40,000 scale), never the
 *          index values. The Nikkei 225 is a PRICE index ("price-weighted", with a separate Total Return Index
 *          for dividends, https://indexes.nikkei.co.jp/en/nkave/index/profile?idx=nk225), which is why the
 *          lesson says "Not counting dividends". https://fred.stlouisfed.org/series/NIKKEI225
 *   US     NYU Stern (Damodaran), histretSP, "S&P 500 (includes dividends)", value of $100 at the start of 2000
 *          (end of 1999) at each year's end through 2009: 100 to 90.86.
 *          https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *
 * COINS. Gold is a dollar (IF13's coin); silver with a hole is a yen coin (Japan's 5 and 50 yen coins have a
 * hole), so the two moneys read as two moneys on the felt. Groups of coins are laid out exactly as a
 * StoryStage count lays them (5 to a row, 4 across, 5 down), so a group and a count line up.
 *
 * NUMBERS ON ART: none. The years and dollars are crisp labels and captions, never pixel digits.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { ifCompose } from '../scenes/if-kit';
import { grid, put, recolour, rowsOf, spr } from './if1-props';
import { coinS } from './if13-props';
import { fundUs } from './if9-props';

/* ── the plot on the wide board (if15-places.ts BOARD) ─────────────────────────────────────────── */

/** Plot columns and the zero row: x 10..69, zero on row 32, the top of every scale on row 15. */
export const PLOT = { left: 10, right: 69, zero: 32, top: 15 } as const;

/**
 * Japan's line as drawn: one plot point per year end, 1980 to 2023, then 22 February 2024, each traced from the
 * FRED year-end close on a zero to 40,000 scale (x 10..69, zero on row 32, 40,000 on row 15). Pixel points, not
 * index values (header). The 1989 peak is at x 22 and touches row 15, the row its record high rounds to.
 */
const JAPAN_LINE: readonly (readonly [number, number])[] = [
  [10, 29], [11, 29], [13, 29], [14, 28], [15, 27], [17, 26], [18, 24], [19, 23], [21, 19], [22, 15], [23, 22],
  [25, 22], [26, 25], [27, 25], [29, 24], [30, 24], [31, 24], [33, 26], [34, 26], [35, 24], [37, 26], [38, 28],
  [39, 28], [41, 27], [42, 27], [43, 25], [45, 25], [46, 25], [47, 28], [49, 28], [50, 28], [51, 28], [53, 28],
  [54, 25], [55, 25], [57, 24], [58, 24], [59, 22], [61, 23], [62, 22], [63, 20], [65, 20], [66, 21], [67, 18],
  [69, 15],
];
/** The row of the 1989 record close (38,915.87 on the zero to 40,000 scale), where the dashed old high runs. */
const JAPAN_HIGH_ROW = 15;
/** $100 at the start of 2000 in the S&P 500 with dividends, at each year end (NYU Stern histretSP). */
export const US_DECADE: readonly (readonly [number, number])[] = [
  [1999, 100], [2000, 90.97], [2001, 80.19], [2002, 62.57], [2003, 80.32], [2004, 88.95], [2005, 93.25],
  [2006, 107.8], [2007, 113.72], [2008, 72.15], [2009, 90.86],
];
export const US_START = 100;
const US_TOP = 120;

type Pt = readonly [number, number];
const xOf = (t: number, from: number, to: number): number => Math.round(PLOT.left + ((t - from) / (to - from)) * (PLOT.right - PLOT.left));
const yOf = (v: number, top: number): number => Math.round(PLOT.zero - (v / top) * (PLOT.zero - PLOT.top));

/**
 * One chart: a dashed gold reference line on one row from x0 to x1 (the old high, or where the money started),
 * then a 1px line through the points over it, each segment stepped along its longer side (IF16's chalkLine), in
 * light chalk-white on the felt. One sprite, so the two never meet as two actors, cropped to its own box: `at`
 * is that box's corner, so it rests where its ink is.
 */
function chart(id: string, pts: readonly Pt[], ref: { x0: number; x1: number; y: number }): { sprite: PixelSprite; at: { x: number; y: number } } {
  const g = grid(80, 60);
  for (let x = ref.x0; x <= ref.x1; x++) if ((x - ref.x0) % 2 === 0) put(g, x, ref.y, 'y');
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i] as Pt;
    const [bx, by] = pts[i + 1] as Pt;
    const steps = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
    for (let k = 0; k <= steps; k++) put(g, Math.round(ax + ((bx - ax) * k) / steps), Math.round(ay + ((by - ay) * k) / steps), 'w');
  }
  return crop(id, rowsOf(g));
}

/** The sprite cut to the box round its ink, with that box's top-left corner. */
function crop(id: string, rows: readonly string[]): { sprite: PixelSprite; at: { x: number; y: number } } {
  const ys = rows.map((r, y) => (/[^.]/.test(r) ? y : -1)).filter((y) => y >= 0);
  const xs = rows.flatMap((r) => [...r].map((c, x) => (c === '.' ? -1 : x))).filter((x) => x >= 0);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { sprite: spr(id, rows.slice(y0, y1 + 1).map((r) => r.slice(x0, x1 + 1))), at: { x: x0, y: y0 } };
}

/** Where 1989 and February 2024 fall on the plot (the labels sit under them): the peak and the last point. */
export const X_1989 = 22;
export const X_2024 = 69;
/**
 * Japan's line and its dashed 1989 high, which runs from just past the peak to just short of the end, so the
 * line meets the high's row at both ends and the dashes never sit under it.
 */
const japan = chart('if15s-japan', JAPAN_LINE, {
  x0: X_1989 + 2,
  x1: X_2024 - 3,
  y: JAPAN_HIGH_ROW,
});
export const japanChart = japan.sprite;
export const JAPAN_AT = japan.at;
/** The US decade and its dashed $100 start, across the whole plot. */
const us = chart('if15s-us', US_DECADE.map(([t, v]): Pt => [xOf(t, 1999, 2009), yOf(v, US_TOP)]), {
  x0: PLOT.left,
  x1: PLOT.right,
  y: yOf(US_START, US_TOP),
});
export const usChart = us.sprite;
export const US_AT = us.at;

/* ── coins ─────────────────────────────────────────────────────────────────────────────────────── */

/**
 * One yen coin in IF13's 3x4 coin cell: silver, lit on its upper left, shade on its lower right, darker
 * corners so the square softens into a coin, and a hole in the middle where the felt shows through.
 */
export const yen = spr('if15s-yen', ['xWx', 'W.w', 'xwX', '...']);
/** One dollar: IF13's gold coin under this lesson's id. */
export const usd = spr('if15s-usd', coinS.rows);

/** n copies of a 3x4 coin laid out as a StoryStage count from (0, 0): 5 to a row, 4 across, 5 down. */
const group = (id: string, coin: PixelSprite, n: number): PixelSprite =>
  ifCompose(id, Math.min(n, 5) * 4 - 1, Math.ceil(n / 5) * 5 - 1, Array.from({ length: n }, (_, k) => ({ sprite: coin, x: (k % 5) * 4, y: Math.floor(k / 5) * 5 })));
/** Ten yen coins: the shares' price in yen, which never changes on screen 3. */
export const yen10 = group('if15s-yen-10', yen, 10);
/**
 * The dollar coins as a row of five and a row of four; the tenth and an eleventh are their own actors, so one can
 * go grey and one can arrive. Separate rows, so no actor's box holds another's (story-motion-pin contact).
 */
export const usd5 = group('if15s-usd-5', usd, 5);
export const usd4 = group('if15s-usd-4', usd, 4);
/** Where the second row, the 10th and the 11th coins sit relative to the grid's corner (count slots 5, 9, 10). */
export const SLOT_6 = { x: 0, y: 5 } as const;
export const SLOT_10 = { x: 4 * 4, y: 5 } as const;
export const SLOT_11 = { x: 0, y: 10 } as const;

/* ── the fund of one country (practice 2) ─────────────────────────────────────────────────────── */

/** A small flag, 6x4: white with a red disc in the middle, its right edge and foot in shade. Japan's. */
const FLAG = ['wwwwwx', 'wwrrwx', 'wwrrwx', 'xxxxxx'];
/**
 * IF9's US fund with a blue band in place of its orchid one and the flag on its front where IF9's other
 * fund carries its globe (columns 7 to 12, rows 8 to 11): pieces of many companies, all in one country.
 */
export const fundOne: PixelSprite = ifCompose('if15s-fund-one', 20, 14, [
  { sprite: recolour(fundUs, 'if15s-fund-one-body', { q: 'B', P: 'b' }), x: 0, y: 0 },
  { sprite: spr('if15s-flag', FLAG), x: 7, y: 8 },
]);

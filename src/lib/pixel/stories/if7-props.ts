/**
 * The props of IF7's pictures ("One price a day", the short lesson right after lesson 6's story), drawn in
 * IF4, IF5 and IF6's story style: the same palette keys (STORY_PALETTE), light from the left, outlines in the
 * deep steps (never K on the dark canvas; K is only the clock's centre pin, inside its face). if7-story.ts
 * composes them with IF6's own frames and props.
 *
 * WHAT IS NEW HERE, AND WHY EACH ONE IS DRAWN THE WAY IT IS:
 *   hands-4        the bench clock's hands at 4 o'clock: just after the market closes, when a mutual fund
 *                  sets its one price for the day. IF6's `hands` (10) and `hands-2` (2) are the same 9x9
 *                  silhouette on the same pin, so a chip change crossfades one set of hands.
 *   fp-deon-big    Deon's piece of his fund close up: IF6's big striped card with Deon's WHITE edge (IF6's
 *                  rule: the edge says whose, the stripes say a fund). Same 10x12 as Sid's `fp-big`.
 *   box-picked     a fund whose companies people pick: IF6's close-up box, the same 24x14 silhouette, but
 *                  its compartments hold a different mix with repeats (some companies bought more), so it
 *                  visibly does not match the list on the wall. Ghost twin of IF6's `box-big`.
 *   magnifier      the picking: a lens on a wooden handle, lit on its upper left. It hovers, never touches.
 *   stocks / bonds what a target-date fund holds: a stack of company cards (stocks) and a stack of loan
 *                  papers (bonds, IF4's teal-banded loan paper: "teal is lending"). Each stack has a twin of
 *                  the other height, bottom-aligned in the same box, so the shift toward bonds is a
 *                  crossfade in place and both stacks keep standing on the bench. Heights are ORDINAL
 *                  (more, fewer), never amounts.
 *
 * NUMBERS ON ART: none. Prices are crisp labels on the card ("Price: $30"); the year is a label too.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';

/** One company's colour: [light, base, dark], lit from the upper left (IF6's hues, the same keys). */
type Hue = readonly [string, string, string];
const GOLD: Hue = ['y', 'G', 'g'];
const GREEN: Hue = ['N', 'N', 'n'];
const BLUE: Hue = ['B', 'B', 'b'];
const PINK: Hue = ['F', 'F', 'f'];
const AMBER: Hue = ['4', '4', '3'];
const MINT: Hue = ['m', 'm', 'N'];
const ORANGE: Hue = ['3', '3', '2'];
const PEACH: Hue = ['S', 'S', 'M'];

const fill = (n: number, ch: string) => ch.repeat(Math.max(0, n));

/* ── the clock's hands at 4 o'clock (9x9, over IF6's bench-clock face) ────────────────────────────── */

/**
 * IF6's hands formula (if6-props.ts `handsAt`): a clear 9x9 ground centred on the face's pin at (4, 4),
 * the minute hand at 12 (three rows up), the hour hand two pixels toward the hour. 4 o'clock mirrors
 * IF6's 2 o'clock ([5, 4], [6, 3]) below the centre line.
 */
const handsAt = (id: string, hour: readonly [number, number][]): PixelSprite => {
  const g = Array.from({ length: 9 }, () => [...fill(9, '.')]);
  for (const y of [1, 2, 3]) (g[y] as string[])[4] = 'D';
  for (const [x, y] of hour) (g[y] as string[])[x] = 'D';
  (g[4] as string[])[4] = 'K';
  return spr(id, g.map((r) => r.join('')));
};
export const hands4 = handsAt('if7s-hands-4', [[5, 4], [6, 5]]);

/* ── Deon's card close up (10x12) ──────────────────────────────────────────────────────────────── */

/** IF6's big-card stripes, top to bottom: no teal, orchid or white, so no stripe melts into an edge. */
const BIG_STRIPES: readonly Hue[] = [GOLD, GREEN, BLUE, PINK, AMBER];
/** IF6's `bigCard` (if6-props.ts) with Deon's white edge, as his small card `fp-deon` has it. */
export const fpDeonBig = spr('if7s-fp-deon-big', [
  `${fill(9, 'w')}x`,
  ...BIG_STRIPES.flatMap((h) => [`w${h[0]}${fill(6, h[1])}${h[1]}x`, `w${h[1]}${fill(6, h[1])}${h[2]}x`]),
  `x${fill(8, 'x')}X`,
]);

/* ── a fund whose companies people pick (24x14) ────────────────────────────────────────────────── */

/**
 * IF6's close-up box (if6-props.ts `bigBox` and `braced`), redrawn row for row so the silhouette is the
 * same: a lit rim, two tiers of six compartments each holding a company's piece, then planks with iron
 * corner brackets. Only the pieces differ: a picked mix with repeats, not the list's twelve in order.
 */
function boxRows(tier1: readonly Hue[], tier2: readonly Hue[]): string[] {
  const cubbies = (tier: readonly Hue[], row: 0 | 1): string => {
    let s = 'h';
    tier.forEach((h, i) => {
      s += (row === 0 ? `${h[0]}${h[1]}` : `${h[1]}${h[2]}`) + (i === tier.length - 1 ? 'a' : 'dA');
    });
    return s;
  };
  const plank = 'hAAAAAAAAAAAAAAAAAAAAAAa';
  const rows = [
    '.hhhhhhhhhhhhhhhhhhhhhh.',
    cubbies(tier1, 0),
    cubbies(tier1, 1),
    'hAAAAAAAAAAAAAAAAAAAAAAa',
    cubbies(tier2, 0),
    cubbies(tier2, 1),
    'hhhhhhhhhhhhhhhhhhhhhhha',
    plank,
    plank,
    plank,
    'haaaaaaaaaaaaaaaaaaaaaaa',
    plank,
    plank,
    '.aaaaaaaaaaaaaaaaaaaaaa.',
  ];
  // IF6's iron corner brackets on rows 7 and 12: lit on the left, in shade on the right.
  const g = rows.map((r) => [...r]);
  const set = (x: number, y: number, c: string) => { const line = g[y]; if (line) line[x] = c; };
  for (const [y, dy] of [[7, 1], [12, -1]] as const) {
    set(0, y, 'x'); set(1, y, 'x'); set(0, y + dy, 'x');
    set(23, y, 'X'); set(22, y, 'X'); set(23, y + dy, 'X');
  }
  return g.map((r) => r.join(''));
}
export const boxPicked = spr('if7s-box-picked', boxRows([BLUE, BLUE, ORANGE, GOLD, GOLD, PINK], [ORANGE, MINT, BLUE, PEACH, GOLD, AMBER]));

/* ── the magnifier (9x9) ───────────────────────────────────────────────────────────────────────── */

/**
 * A round lens in a metal rim, lit on its upper left and in shade on its lower right, a pale glint in the
 * glass, and a wooden handle running down to the right. The glass is mostly clear, so the wall shows
 * through it: a lens, not a plate.
 */
export const magnifier = spr('if7s-magnifier', [
  '..xxxx...',
  '.xwB..X..',
  'xwB....X.',
  'xB.....X.',
  'x......X.',
  '.x....X..',
  '..XXXXhA.',
  '......hAa',
  '.......aa',
]);

/* ── a target-date fund's mix (two stacks, 7x14 each) ──────────────────────────────────────────── */

/** A company card 7x6 (IF5's small card, wider): lit top and left, a pale name stripe, deep bottom right. */
const company = (h: Hue): string[] => {
  const [l, b, d] = h;
  return [`${fill(6, l)}${b}`, `${l}${fill(5, b)}${d}`, `${l}ww${fill(3, b)}${d}`, `${l}${fill(5, b)}${d}`, `${l}${fill(5, b)}${d}`, `${b}${fill(6, d)}`];
};
/** IF4's loan paper (`note`), 7 wide: a teal band over cream paper with two lines of writing, edges in shade. */
const loanPaper = (): string[] => ['TTTTTTt', 'wwwwwwx', 'wDDDDwx', 'wwwwwwx', 'wDDDwwx', 'xxxxxxx'];

/**
 * Tallest stack: 5 cards. Each card above stands 2 rows higher and BEHIND the one below, so the front
 * card shows whole and every card behind it shows its top 2 rows: a company's colour, or a paper's teal
 * band over cream.
 */
const STACK_MAX = 5;
const STACK_H = 6 + (STACK_MAX - 1) * 2;
/** `cards` front (bottom) to back (top), drawn bottom-aligned in a 7x14 box so every twin stands on one row. */
function stack(cards: readonly string[][]): string[] {
  const g = Array.from({ length: STACK_H }, () => [...fill(7, '.')]);
  // Back to front: the highest card first, so each lower card is painted over the one behind it.
  [...cards].reverse().forEach((rows, r) => {
    const k = cards.length - 1 - r;
    const top = STACK_H - 6 - 2 * k;
    rows.forEach((row, j) => [...row].forEach((c, i) => { const line = g[top + j]; if (line) line[i] = c; }));
  });
  return g.map((r) => r.join(''));
}
/** Five different companies, bottom to top; a stack of fewer keeps the bottom ones. No teal (lending, the
 * papers) and no orchid (Sid's). */
const COMPANIES: readonly Hue[] = [GOLD, BLUE, GREEN, PINK, ORANGE];
const companies = (n: number) => stack(COMPANIES.slice(0, n).map(company));
const papers = (n: number) => stack(Array.from({ length: n }, loanPaper));
/** Many years from its year: mostly stocks. */
export const stocks = spr('if7s-stocks', companies(5));
export const bonds = spr('if7s-bonds', papers(2));
/** Its year near: fewer stocks, more bonds. Ghost twins of the two above, the same 7x14 box. */
export const stocksFew = spr('if7s-stocks-few', companies(2));
export const bondsMany = spr('if7s-bonds-many', papers(5));

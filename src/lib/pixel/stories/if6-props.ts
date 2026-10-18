/**
 * The props of IF6's story ("One piece, many companies"), drawn in IF1 and IF4's story style: the same
 * palette keys (STORY_PALETTE), light from the left, outlines in the deep steps (never K on the dark
 * canvas; K is the clock's centre pin, inside its face). if6-places.ts draws the places and
 * if6-story.ts composes both into frames and stills.
 *
 * THE FUND IS A WOODEN BOX (lesson-spec.md section 3.3), drawn literally, with a compartment for every
 * company and a different company's piece in each: the opener's index crate (scenes/if6.ts) grown up.
 * No basket, no other metaphor.
 *
 * THE TWELVE COMPANIES are twelve colours, the same twelve wherever companies show: the long list on
 * the wall, the big box's two tiers (the list's first column is the top tier, its second column the
 * second tier) and the stripes on a fund card. So "the same companies, in the list's colours" is true
 * in the pixels. GREEN is the company that closes on screen 2: the top tier's green compartment goes
 * dark and a one-pixel sliver at the end of Sid's card's green stripe goes grey, together.
 *
 * WHOSE IS WHOSE: teal is always Sriyan's, orchid always Sid's, gold always money. A fund card's EDGE
 * says whose it is (teal, orchid, or white for Deon); its striped FACE says it is a piece of a fund,
 * never the gold crescent, which is Moon Tees'. The cards' stripes leave out teal, orchid and white,
 * so no stripe melts into an edge, and all three cards carry the same stripes: same companies inside.
 *
 * SIZES ARE THE LESSON DATA'S (lesson-spec.md section 3.3): every coordinate and the motion pin assume
 * them, so a redraw keeps each sprite's width and height and refines the pixels inside.
 *
 * NUMBERS ON ART: none. Fee coins are ORDINAL (bigger, smaller), pile heights are exact only within a
 * chip, and every amount is a crisp label on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { ifCoin } from '../scenes/if-kit';
import { spr } from './if1-props';
import { piece } from './if4-props';

/* ── the companies ─────────────────────────────────────────────────────────────────────────────── */

/** One company's colour: [light, base, dark], lit from the upper left. */
type Hue = readonly [string, string, string];
const GOLD: Hue = ['y', 'G', 'g'];
const TEAL: Hue = ['T', 'T', 't'];
const ORCHID: Hue = ['q', 'P', 'p'];
const GREEN: Hue = ['N', 'N', 'n'];
const WHITE: Hue = ['w', 'w', 'x'];
const BLUE: Hue = ['B', 'B', 'b'];
const PINK: Hue = ['F', 'F', 'f'];
const AMBER: Hue = ['4', '4', '3'];
const LAVENDER: Hue = ['Q', 'Q', 'q'];
const MINT: Hue = ['m', 'm', 'N'];
const ORANGE: Hue = ['3', '3', '2'];
const PEACH: Hue = ['S', 'S', 'M'];
/** The white company as the list prints it: white on white paper would vanish, so a pale grey square. */
const ON_PAPER: ReadonlyMap<Hue, Hue> = new Map([[WHITE, ['x', 'x', 'X'] as Hue]]);
const inked = (h: Hue): Hue => ON_PAPER.get(h) ?? h;
/** The list's first column and the box's top tier. Green (index 3) is the company that closes. */
const TIER_1: readonly Hue[] = [GOLD, TEAL, ORCHID, GREEN, WHITE, BLUE];
/** The list's second column and the box's second tier. */
const TIER_2: readonly Hue[] = [PINK, AMBER, LAVENDER, MINT, ORANGE, PEACH];
const CLOSES = 3;
/** A piece muted: what a bad year does to every company inside (amber arrows over it, never red). */
const MUTED: Hue = ['x', 'X', 'D'];
/** The stripes every fund card carries, top to bottom: no teal, orchid or white, so none melts into an edge. */
const CARD_STRIPES: readonly Hue[] = [GOLD, GREEN, BLUE, PINK];
const BIG_STRIPES: readonly Hue[] = [GOLD, GREEN, BLUE, PINK, AMBER];
/** The stripe on Sid's big card that is the closing company's. */
const BIG_CLOSES = 1;

const fill = (n: number, ch: string) => ch.repeat(Math.max(0, n));

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** Money from many people dropping into the fund (story beat 4): the kit's coin, three of them. */
export const coin1: PixelSprite = { ...ifCoin, id: 'if6s-coin-1', name: 'if6s-coin-1' };
export const coin2: PixelSprite = { ...ifCoin, id: 'if6s-coin-2', name: 'if6s-coin-2' };
export const coin3: PixelSprite = { ...ifCoin, id: 'if6s-coin-3', name: 'if6s-coin-3' };
/** The yearly fee leaving a fund: a bigger coin and a tiny one. Sizes are ORDINAL, never amounts. */
export const feeL: PixelSprite = { ...ifCoin, id: 'if6s-fee-l', name: 'if6s-fee-l' };
export const feeS = spr('if6s-fee-s', ['yG', 'Gg']);

/* ── Sid's piece of Moon Tees (IF4) ────────────────────────────────────────────────────────────── */

/**
 * The same orchid card with the gold crescent that Sid bought in lesson 4 (IF4's `piece`, the same
 * object, so its compile cache is shared). Its walk twin is two identical frames, so the card rides
 * Sid's walk clock, easing and arrival bob (IF1's bill-walk trick).
 */
export const mtPiece: PixelSprite = piece;
export const mtPieceWalk = spr('if6s-mt-piece-walk', piece.rows, { frames: [piece.rows, piece.rows], frameMs: 150 });

/* ── the long list (story beat 2) ──────────────────────────────────────────────────────────────── */

/** One name on a list: a 2px company mark, a space, then a grey dash as long as the name. */
const LIST_NAMES = [3, 4, 2, 4, 3, 4, 2, 3, 4, 3, 2, 4];
const LIST_MARKS: readonly Hue[] = [...TIER_1, ...TIER_2];
/** Paper row k of the long list, 9 wide: cream-white, shaded in its right column. */
const rollPaper = (k: number): string => {
  if (k % 2 === 0 || k < 1) return `${fill(8, 'w')}x`;
  const i = (k - 1) / 2;
  const hue = inked(LIST_MARKS[i % LIST_MARKS.length] ?? GOLD);
  const len = LIST_NAMES[i % LIST_NAMES.length] ?? 3;
  return `w${hue[0]}${hue[1]}w${fill(len, 'X')}${fill(4 - len, 'w')}x`;
};
/** The nail the list hangs from, and its roller: a dark rod lit on the left. Both leave with the list. */
const NAIL = '....X....';
const ROD = 'XDDDDDDDD';
/** The paper still rolled up at the foot: thick while most of the list is wound, thin once it is out. */
const ROLL_THICK = ['xwwwwwwwX', 'XxxxxxxxD', '.DDDDDDD.'];
const ROLL_THIN = ['xxxxxxxxX', '.XXXXXXX.'];
const LIST_H = 28;
/** The list unrolled to `paper` rows (nail and rod included), its roll at the foot; padded to 9x28. */
function listAt(paper: number, roll: readonly string[]): string[] {
  const rows = [NAIL, ROD, ...Array.from({ length: Math.max(0, paper - 2) }, (_, k) => rollPaper(k + 1)), ...roll];
  return [...rows, ...Array.from({ length: LIST_H - rows.length }, () => fill(9, '.'))].slice(0, LIST_H);
}
/**
 * The long list unrolling down the wall: twelve company marks, each with its name, so a learner sees
 * "row after row of companies" without a word. Five frames at 110ms, played once (atMs 0, because a
 * play shows its still until it starts); the still is the whole list with a thin curl at its foot.
 */
const LIST_FULL = listAt(LIST_H - ROLL_THIN.length, ROLL_THIN);
export const listRoll = spr('if6s-list-roll', LIST_FULL, {
  frames: [listAt(3, ROLL_THICK), listAt(9, ROLL_THICK), listAt(15, ROLL_THICK), listAt(21, ROLL_THIN), LIST_FULL],
  frameMs: 110,
});

/* ── the fund: the story's box (16x8) ──────────────────────────────────────────────────────────── */

/**
 * The fund on the workshop bench, 16x8: five compartments with a different company's piece poking up
 * out of each, a lit rim and a planked body, like the opener's index crate. The coins of beat 4 land
 * on its top row and fade there, so nothing rests inside it.
 */
const STORY_BOX_HUES: readonly Hue[] = [GOLD, TEAL, ORCHID, GREEN, WHITE];
export const fundBox = spr('if6s-box', braced([
  `.${STORY_BOX_HUES.map((h) => `${h[0]}${h[1]}`).join('.')}.`,
  `h${STORY_BOX_HUES.map((h) => `${h[1]}${h[2]}`).join('A')}a`,
  'hhhhhhhhhhhhhhha',
  'hAAAAAAAAAAAAAAa',
  'hAAAAAAAAAAAAAAa',
  'haaaaaaaaaaaaaaa',
  'hAAAAAAAAAAAAAAa',
  '.aaaaaaaaaaaaaa.',
], 3, 6));

/* ── the fund close up (24x14) ─────────────────────────────────────────────────────────────────── */

/**
 * The open top seen from a little above: two rows of six compartments, each holding one company's
 * piece (a 2x2 square lit on its upper left) with the compartment's dark inside showing to its right,
 * walls between; then the front, a lit rim over planks. `hues` is the two tiers; null leaves a
 * compartment dark and empty (the company that closed).
 */
function bigBox(id: string, tier1: readonly (Hue | null)[], tier2: readonly (Hue | null)[], band?: readonly [string, string]): PixelSprite {
  const cubbies = (tier: readonly (Hue | null)[], row: 0 | 1): string => {
    let s = 'h';
    tier.forEach((h, i) => {
      const last = i === tier.length - 1;
      const pieceRow = h ? (row === 0 ? `${h[0]}${h[1]}` : `${h[1]}${h[2]}`) : 'KK';
      s += pieceRow + (last ? 'a' : h ? 'dA' : 'KA');
    });
    return s;
  };
  // The front: two wide planks under the lit rim, a dark seam between them, the owner's band (if any)
  // painted across the upper plank.
  const plank = 'hAAAAAAAAAAAAAAAAAAAAAAa';
  const seam = 'haaaaaaaaaaaaaaaaaaaaaaa';
  const upper = band ? [`${band[0]}${fill(22, band[0])}${band[1]}`, `${band[1]}${fill(22, band[1])}${band[1]}`] : [plank, plank];
  return spr(id, braced([
    '.hhhhhhhhhhhhhhhhhhhhhh.',
    cubbies(tier1, 0),
    cubbies(tier1, 1),
    'hAAAAAAAAAAAAAAAAAAAAAAa',
    cubbies(tier2, 0),
    cubbies(tier2, 1),
    'hhhhhhhhhhhhhhhhhhhhhhha',
    plank,
    ...upper,
    seam,
    plank,
    plank,
    '.aaaaaaaaaaaaaaaaaaaaaa.',
  ], 7, 12));
}

/**
 * Small iron corner brackets on a box's front, `top` and `bottom` its first and last full rows: an L
 * of three pixels at each corner, lit (x) on the left where the lamp catches it, in shade (X) on the
 * right. A crate, not a cardboard carton.
 */
function braced(rows: string[], top: number, bottom: number): string[] {
  const g = rows.map((r) => [...r]);
  const w = (g[0] ?? []).length;
  const set = (x: number, y: number, c: string) => { const line = g[y]; if (line) line[x] = c; };
  for (const [y, dy] of [[top, 1], [bottom, -1]] as const) {
    set(0, y, 'x'); set(1, y, 'x'); set(0, y + dy, 'x');
    set(w - 1, y, 'X'); set(w - 2, y, 'X'); set(w - 1, y + dy, 'X');
  }
  return g.map((r) => r.join(''));
}
export const boxBig = bigBox('if6s-box-big', TIER_1, TIER_2);
/** One company closed: its compartment dark and empty. `box-big`'s ghost twin, the same silhouette. */
export const boxBigShut = bigBox('if6s-box-big-shut', TIER_1.map((h, i) => (i === CLOSES ? null : h)), TIER_2);
/** A bad year for nearly all: every piece muted. Ghost twin. */
export const boxBigDim = bigBox('if6s-box-big-dim', TIER_1.map(() => MUTED), TIER_2.map(() => MUTED));
/** Whose fund is whose at a glance: a band along the front in the owner's colour. */
export const boxSri = bigBox('if6s-box-sri', TIER_1, TIER_2, ['T', 't']);
export const boxSid = bigBox('if6s-box-sid', TIER_1, TIER_2, ['q', 'P']);

/* ── a piece of a fund (5x6) ───────────────────────────────────────────────────────────────────── */

/**
 * IF4's piece silhouette with a striped face: a slice of every company inside. The edge is the
 * owner's colour, lit on its upper left; the face is the four card stripes.
 */
function fundPiece(id: string, lit: string, base: string, deep: string): PixelSprite {
  return spr(id, [
    `${fill(4, lit)}${base}`,
    ...CARD_STRIPES.map((h) => `${lit}${h[0]}${h[1]}${h[2]}${base}`),
    `${base}${fill(3, base)}${deep}`,
  ]);
}
export const fpSri = fundPiece('if6s-fp-sri', 'T', 't', 't');
export const fpSid = fundPiece('if6s-fp-sid', 'q', 'P', 'E');
export const fpDeon = fundPiece('if6s-fp-deon', 'w', 'x', 'X');

/* ── Sid's card close up (10x12) ───────────────────────────────────────────────────────────────── */

/**
 * The orchid card, five stripes of two rows; `stripes` may mute all. `sliver` greys ONE pixel column
 * (x 8, the face's rightmost) of one stripe's two rows, lit then shaded like the stripe it replaces:
 * one company closing out of 500 is a thin sliver of the piece, never a fifth of it.
 */
function bigCard(id: string, stripes: readonly Hue[], edge: readonly [string, string, string], sliver?: number): PixelSprite {
  const [lit, base, deep] = edge;
  return spr(id, [
    `${fill(9, lit)}${base}`,
    ...stripes.flatMap((h, i) => {
      const end = i === sliver ? MUTED : h;
      return [`${lit}${h[0]}${fill(6, h[1])}${end[1]}${base}`, `${lit}${h[1]}${fill(6, h[1])}${end[2]}${base}`];
    }),
    `${base}${fill(8, base)}${deep}`,
  ]);
}
const SID_EDGE = ['q', 'P', 'E'] as const;
export const fpBig = bigCard('if6s-fp-big', BIG_STRIPES, SID_EDGE);
/**
 * One company closed: a one-pixel sliver at the end of its stripe goes grey (review, 2026-10-17; the
 * first draft greyed the whole stripe, a fifth of the face, against a caption saying "only that tiny
 * slice"). Ghost twin.
 */
export const fpBigDent = bigCard('if6s-fp-big-dent', BIG_STRIPES, SID_EDGE, BIG_CLOSES);
/** A bad year: every stripe muted, the edge dimmed a step. Ghost twin. */
export const fpBigDim = bigCard('if6s-fp-big-dim', BIG_STRIPES.map(() => MUTED), ['P', 'p', 'E']);

/* ── a bad year (22x4) ─────────────────────────────────────────────────────────────────────────── */

/**
 * Three amber down arrows in a row over the box, 22x5: drawn as lines, a stem two rows long and two
 * barbs closing to a point, the right barb in gold shade (light from the left). Never red.
 *
 * Chosen from six shapes rendered side by side on this bench (factory/if6/render/cand). Every solid
 * shape failed at 4x: a bare head read as a funnel, IF4's `downM` (its one stem row as wide as the
 * head's middle) as a diamond, a stem over a filled head as a cross. Only the barbed line reads as a
 * down arrow and nothing else.
 */
const DOWN = ['..4..', '..4..', '4.4.g', '.44g.', '..g..'];
export const downs = spr('if6s-downs', (() => {
  const g = Array.from({ length: DOWN.length }, () => [...fill(22, '.')]);
  [1, 9, 17].forEach((x0) => DOWN.forEach((row, j) => [...row].forEach((c, i) => {
    const line = g[j];
    if (c !== '.' && line) line[x0 + i] = c;
  })));
  return g.map((r) => r.join(''));
})());

/* ── a bit behind the list (the `trail` still) ─────────────────────────────────────────────────── */

/**
 * A block up arrow, 7 wide and `tall` rows: a four-row head on a three-wide stem, lit on the left,
 * its stem's foot in shade. The `trail` still stands two of them on one line, the list's and the
 * fund's, so the fund's falls a few rows short at a glance. Heights are ORDINAL (taller, a bit
 * shorter), never amounts. The first draft's 5-wide head on a 20-row stem read as a green pole.
 */
const upArrow = (id: string, tall: number): PixelSprite =>
  spr(id, ['...m...', '..mNn..', '.mNNNn.', 'mNNNNNn', ...Array.from({ length: tall - 5 }, () => '..mNn..'), '..Nnn..']);
export const upList = upArrow('if6s-up-list', 16);
export const upFund = upArrow('if6s-up-fund', 13);
/** A dashed grey line at the list arrow's tip, carried across over the fund's: how far it falls short. */
export const reachMark = spr('if6s-reach-mark', ['X.X.X.X.X']);

/* ── the list close up (20x26) ─────────────────────────────────────────────────────────────────── */

/**
 * The list pinned to the wall: a sheet shaded on its right and foot, two pins, a dark header band
 * (its name, not yet said), then two columns of six companies, each a 2x2 colour square and a grey
 * dash for its name. Named, the header lights gold.
 */
function bigList(id: string, header: readonly [string, string, string, string]): PixelSprite {
  const [lit, base, edge, title] = header;
  const namesA = [4, 3, 4, 2, 4, 3];
  const namesB = [5, 3, 4, 5, 2, 4];
  const entry = (r: number, half: 0 | 1): string => {
    const a = inked(TIER_1[r] ?? GOLD);
    const b = inked(TIER_2[r] ?? GOLD);
    const sq = (h: Hue) => (half === 0 ? `${h[0]}${h[1]}` : `${h[1]}${h[2]}`);
    const dash = (n: number, w: number) => (half === 0 ? `${fill(n, 'X')}${fill(w - n, 'w')}` : fill(w, 'w'));
    return `ww${sq(a)}w${dash(namesA[r] ?? 3, 4)}w${sq(b)}w${dash(namesB[r] ?? 3, 5)}wx`;
  };
  const blank = `${fill(19, 'w')}x`;
  const rows = [
    blank,
    `wwDw${fill(13, 'w')}Dwx`,
    `ww${lit}${fill(14, base)}${edge}wx`,
    `ww${base}${title}${title}${title}${base}${title}${title}${base}${title}${title}${title}${title}${fill(3, base)}${edge}wx`,
    `ww${fill(16, edge)}wx`,
    blank,
  ];
  for (let r = 0; r < 6; r += 1) rows.push(entry(r, 0), entry(r, 1), blank);
  rows.push(blank, `${fill(19, 'x')}X`);
  return spr(id, rows);
}
export const listBig = bigList('if6s-list-big', ['X', 'D', 'D', 'X']);
export const listBigNamed = bigList('if6s-list-big-named', ['y', 'y', 'G', 'g']);

/* ── the clock's hands (9x9, over the bench-clock frame's face) ────────────────────────────────── */

/**
 * Hands only, on a clear ground, centred on the face's pin at (4, 4): the minute hand at 12, the hour
 * hand at 10 (`hands`) or at 2 (`hands-2`, its ghost twin, so a re-tap crossfades one set of hands).
 */
const handsAt = (id: string, hour: readonly [number, number][]): PixelSprite => {
  const g = Array.from({ length: 9 }, () => [...fill(9, '.')]);
  for (const y of [1, 2, 3]) (g[y] as string[])[4] = 'D';
  for (const [x, y] of hour) (g[y] as string[])[x] = 'D';
  (g[4] as string[])[4] = 'K';
  return spr(id, g.map((r) => r.join('')));
};
export const hands = handsAt('if6s-hands', [[3, 4], [2, 3]]);
export const hands2 = handsAt('if6s-hands-2', [[5, 4], [6, 3]]);

/* ── thirty years of coins (screen 8) ──────────────────────────────────────────────────────────── */

/** An edge-on coin from IF4's interest payments: a lit rim with rounded ends over a dark edge. */
const PAY_TOP = '.yyGg.';
const PAY_EDGE = 'OGggOO';
/** The coins the fee took, as hollow grey outlines of the same coins (IF1's coin ghost, IF4's piece ghost). */
const GHOST_TOP = '.XXXX.';
const GHOST_EDGE = 'X....X';
/**
 * Two columns of edge-on coins with a 2px gap, on a one-row band in the owner's colour, `tall` rows
 * in all. Sriyan's pile is drawn to Sid's height: `solid` rows of coins (band included) and, above
 * them, the coins the fee took as hollow outlines, topped with a rim like Sid's pile.
 */
function pile(id: string, tall: number, solid: number, band: string): PixelSprite {
  const coins = solid - 1;
  const column: string[] = [];
  // Top down: rim, edge, rim, edge... An odd count ends on a rim, the bottom coin's edge hidden by the band.
  for (let r = 0; r < coins; r += 1) column.push(r % 2 === 0 ? PAY_TOP : PAY_EDGE);
  const gap = tall - solid;
  const ghost = Array.from({ length: gap }, (_, r) => ((gap - r) % 2 === 1 ? GHOST_TOP : GHOST_EDGE));
  const both = (row: string) => `${row}..${row}`;
  return spr(id, [...ghost.map(both), ...column.map(both), band]);
}
const SRI_BAND = 'TTTTTTTTTTTTTt';
const SID_BAND = 'qqqqqqqqqqqqqP';
export const pileSri1 = pile('if6s-pile-sri-1', 8, 8, SRI_BAND);
export const pileSri10 = pile('if6s-pile-sri-10', 12, 11, SRI_BAND);
export const pileSri30 = pile('if6s-pile-sri-30', 20, 15, SRI_BAND);
export const pileSid1 = pile('if6s-pile-sid-1', 8, 8, SID_BAND);
export const pileSid10 = pile('if6s-pile-sid-10', 12, 12, SID_BAND);
export const pileSid30 = pile('if6s-pile-sid-30', 20, 20, SID_BAND);

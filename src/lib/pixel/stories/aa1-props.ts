/**
 * The props of AA1's story ("Deon's messy notebook"), the first Applied Accounting story: Sriyan turns Deon's
 * scribbled Moon Tees notebook into what Moon Tees owns, what it owes and what is left for its owners. Drawn in
 * the IF4 story style (the shared cast, light from the left, outlines in the deep steps, never a K outline on
 * the dark canvas) and in the Applied Accounting kit's colours (scenes/aa-kit.ts): green banker's-lamp glass,
 * green leather, polished brass and ledger paper, so the story reads as part of this course while the people
 * stay the people of every other story.
 *
 * ONE PALETTE, AA1_PALETTE: STORY_PALETTE itself, the cast's, so these sprites stamp beside the cast, onto CF1's
 * shop (CF1_PALETTE is a superset of STORY_PALETTE) and onto IF16's street without a clash. The aa
 * kit's own pieces carry AA_PALETTE, which gives h, a, c and z other colours than the cast's; they are recoloured
 * here onto their nearest STORY_PALETTE keys (`aaPiece`), so ifCompose never refuses a stamp.
 *
 * REUSED ON PURPOSE, so Moon Tees' things look the same in every course: IF4's printer and teal loan paper, and
 * CF1's cash bundle, folded shirts, clipboard of bills and shirt press. A learner who met them elsewhere sees the
 * same shop's same things; one who did not loses nothing.
 *
 * THE BARS are the lesson's one piece of data geometry (accounting's two sides): 2 scene pixels per $100,
 * 8 pixels tall, each lettered in the kit's 3x5 hand (aa1Text: the kit's, with a clearer W and N) with the part it stands for, so a figure on a
 * label is never without its name. Green OWNS (the kit's leather and lamp), gold cash, orchid OWNERS (orchid is
 * owning across the stories), amber OWES (amber, never red: CONSTITUTION 5 colours) and a white paper slab for a
 * bill. Teal was tried for OWES first and read as the same colour as the green OWNS bar at 4x, so it went.
 * Widths are fixed here and the lesson's labels say the same amounts: aa1.ts derives both from one table.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixel digits.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { aaBankersLamp, aaCharter, aaCoinDrop, aaScale, aaText } from '../scenes/aa-kit';
import { box, grid, put, recolour, rowsOf, stampRows, STORY_PALETTE } from './if1-props';
import { bills as cfBills, cash as cfCash, press as cfPress, shirts as cfShirts } from './cf1-props';
import { glint as ifGlint, note as ifNote, printerNew } from './if4-props';

export const AA1_PALETTE: Record<string, string> = { ...STORY_PALETTE };

export const aspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'aa', 'story'],
  palette: AA1_PALETTE,
  rows,
  ...extra,
});

/** A sprite with another id (one actor per id on stage, so a second coin is its own sprite). */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id });

/*
 * The aa kit's pieces on the story palette. AA_PALETTE's ledger paper (`a`), its ruling grey (`c`), its walnut
 * (`h`) and its cast shadow (`z`) become STORY_PALETTE's paper `w`, grey `x`, walnut `c` and ink `K`: the same
 * values or one step away, so the kit's things look like the kit's.
 */
const AA_TO_STORY = { a: 'w', c: 'x', h: 'c', z: 'K' } as const;
export const aaPiece = (sprite: PixelSprite, id: string): PixelSprite => ({ ...recolour(sprite, id, AA_TO_STORY), palette: AA1_PALETTE });

/* ── the cast: the shared friends and pixel Atlas (./cast) ─────────────────────────────────────── */

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── the notebook ──────────────────────────────────────────────────────────────────────────────── */

/**
 * Deon's messy notebook, 12x7: open on the counter, its pages crowded with dark scribbles at every angle, two
 * loose slips (a receipt and a bill) sticking out of the top. The walnut cover is lit on its left edge.
 */
export const notebookMessy = aspr('aa1s-notebook', [
  '.wx......wx.',
  '.wwx.w..wwx.',
  'hwXXwXwxwXwa',
  'hwwXwxXXwwXa',
  'hXwXXxwXXwXa',
  'hAAAAAhAAAAa',
  '.aaaaaaaaaa.',
]);

/**
 * The same notebook made tidy, 12x7: Sriyan's ledger, green-bound like the kit's, two neat ruled columns
 * either side of its spine, owns on the left page and owes on the right.
 */
export const ledgerTidy = aspr('aa1s-ledger', [
  '.wwwwwxwwww.',
  'nwNNNwxwTTwn',
  'nwwwwwxwwwwn',
  'nwNNwwxwTTTn',
  'nwwwwwxwwwwn',
  'mNNNNNnNNNNn',
  '.nnnnnnnnnn.',
]);

/**
 * Loose slips puffing up out of the notebook as it lands: an EFFECT. Its still is empty, so nothing is left
 * once it has played, and story-motion-pin lets it touch what it flies past.
 */
const SLIPS_EMPTY = ['..........', '..........', '..........', '..........', '..........'];
export const slips = aspr('aa1s-slips', SLIPS_EMPTY, {
  frames: [
    ['..........', '..........', '..........', '..w....x..', '.wx...wx..'],
    ['..........', '..w.......', '.wx...w...', '......wx..', '..........'],
    ['.w.....x..', 'wx....wx..', '..........', '..........', '..........'],
    ['x.......w.', '..........', '..........', '..........', '..........'],
  ],
  frameMs: 140,
});

/** IF4's glint (5 frames): light on a thing that just arrived. An effect, as the slips. */
export const glint = as(ifGlint, 'aa1s-glint');
/** A second glint, so both ends of the matching bars can catch the light at once (story beat 5). */
export const glintB = as(ifGlint, 'aa1s-glint-b');

/* ── lettering ─────────────────────────────────────────────────────────────────────────────────── */

/*
 * The kit's 3x5 hand, with a wider W and N. In 3 columns the kit's W ('#.#', '###') reads as a heavy H and its N
 * ('##.', '#.#') as a lowercase n, so at 4x the bars said "OHnS" (render check, 2026-10-29). A 5-wide W with its
 * two inner strokes and a 4-wide N with its diagonal read as the letters they are. Every other glyph is the kit's.
 */
const WIDE: Record<string, string[]> = {
  W: ['#...#', '#...#', '#.#.#', '#.#.#', '.#.#.'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
};
/** Letters a short word in `ink`, one transparent column between glyphs (aaText's spacing). */
export function aa1Text(id: string, text: string, ink: string): PixelSprite {
  const glyphs = [...text.toUpperCase()].map((ch, i) => WIDE[ch] ?? aaText(`${id}-${String(i)}`, ch, '#').rows);
  return aspr(id, [0, 1, 2, 3, 4].map((r) => glyphs.map((g) => (g[r] ?? '').replace(/#/g, ink)).join('.')));
}

/* ── Moon Tees' things (reused, so they look the same in every course) ─────────────────────────── */

/** Cash in the drawer, 8x6: CF1's two banded bundles of notes. Something Moon Tees owns. */
export const cash = as(cfCash, 'aa1s-cash');
/** Folded blank shirts, 9x7: CF1's stack. Owned, and not yet paid for (the shirt bill). */
export const shirts = as(cfShirts, 'aa1s-shirts');
/** One of Moon Tees' printers, 12x8: IF4's, white with a gold crescent on its screen. */
export const printer = as(printerNew, 'aa1s-printer');
/** The unpaid bill for the blank shirts, 7x9: CF1's walnut clipboard with an amber due mark. */
export const bill = as(cfBills, 'aa1s-bill');
/** Sriyan's loan paper, 5x6: IF4's teal-banded note. What Moon Tees owes him. */
export const note = as(ifNote, 'aa1s-note');
/** The shirt press of screen 10, 10x9: CF1's, a white shirt on its teal plate. */
export const press = as(cfPress, 'aa1s-press');

/*
 * The same things again under their own ids for the board (story beat 3), where they stand as the two lists.
 * One actor per id on stage, and a list item never shares an id with the thing on a counter.
 */
export const listCash = as(cash, 'aa1s-list-cash');
export const listShirts = as(shirts, 'aa1s-list-shirts');
export const listPrinter = as(printer, 'aa1s-list-printer');
export const listBill = as(bill, 'aa1s-list-bill');
export const listNote = as(note, 'aa1s-list-note');

/**
 * A month of sales on the counter, 10x7: three banded bundles of notes, the top one set a pixel left, lit on
 * top and deep green below, as CF1's bundle. Its ghost is what is left after the costs: one bundle, the bottom
 * one, drawn in the same box so the crossfade reads as the pile shrinking in place. One, not two (check
 * 2026-10-29): $200 is left of $900, and two of three bundles said most of it was still there.
 */
export const cashPile = aspr('aa1s-cash-pile', [
  'mmmwmmm...',
  'NNNwNNn...',
  'nnnxnnnmmm',
  '.mmmwmmmNn',
  '.NNNwNNnnn',
  'mmmmwmmm..',
  'nnnnxnnn..',
]);
export const cashLeft = aspr('aa1s-cash-left', [
  '..........',
  '..........',
  '..........',
  '..........',
  'mmmmwmmm..',
  'NNNNwNNn..',
  'nnnnxnnn..',
]);

/* ── the bars ──────────────────────────────────────────────────────────────────────────────────── */

/** Scene pixels per $100 on the board. aa1.ts sizes nothing itself: it reads the widths below. */
export const PX_PER_100 = 2;
export const BAR_H = 8;

type Ramp = { lit: string; body: string; deep: string; ink: string };
const GREEN: Ramp = { lit: 'm', body: 'N', deep: 'n', ink: 'n' };
const GOLD: Ramp = { lit: 'y', body: 'G', deep: 'g', ink: 'g' };
const ORCHID: Ramp = { lit: 'q', body: 'P', deep: 'p', ink: 'E' };
const AMBER: Ramp = { lit: '5', body: '4', deep: '3', ink: '1' };
const PAPER: Ramp = { lit: 'W', body: 'w', deep: 'x', ink: 'X' };

/**
 * One bar segment, `w` x 8, lit from the left: a lit top row and left column, the body, a deep right column and
 * bottom row, and its name lettered in the deep step across rows 2 to 6, centred. A segment too narrow for its
 * word gets none (the cash and bill slabs, 2 or 4 pixels wide).
 */
function bar(id: string, w: number, ramp: Ramp, word?: string): PixelSprite {
  const g = grid(w, BAR_H, ramp.body);
  box(g, 0, 0, w, 1, ramp.lit);
  box(g, 0, 0, 1, BAR_H, ramp.lit);
  box(g, w - 1, 1, 1, BAR_H - 1, ramp.deep);
  box(g, 0, BAR_H - 1, w, 1, ramp.deep);
  if (w >= 2) put(g, 0, BAR_H - 1, ramp.deep);
  if (word) {
    const t = aa1Text(`${id}-word`, word, ramp.ink).rows;
    const x0 = Math.floor((w - t[0].length) / 2);
    stampRows(g, t, x0, 2);
  }
  return aspr(id, rowsOf(g));
}

/** The widths, from the lesson's Example amounts (aa1.ts states the same table in dollars). */
export const BAR_W = {
  owns: 56, // $2,800 of printers and shirts
  cash: 4, // $200 of cash
  owners: 32, // $1,600
  owes: 24, // $1,200: Sriyan's loan
  bill: 4, // $200: the shirt bill
  more: 2, // $100: screen 5's extra shirts, and the bill for them
  profit: 4, // $200: screen 7's month
} as const;

export const barOwns = bar('aa1s-bar-owns', BAR_W.owns, GREEN, 'OWNS');
export const barCash = bar('aa1s-bar-cash', BAR_W.cash, GOLD);
export const barOwners = bar('aa1s-bar-owners', BAR_W.owners, ORCHID, 'OWNERS');
export const barOwes = bar('aa1s-bar-owes', BAR_W.owes, AMBER, 'OWES');
export const barBill = bar('aa1s-bar-bill', BAR_W.bill, PAPER);
export const barShirtsMore = bar('aa1s-bar-shirts-more', BAR_W.more, GREEN);
export const barBillMore = bar('aa1s-bar-bill-more', BAR_W.more, PAPER);
export const barCashMore = bar('aa1s-bar-cash-more', BAR_W.profit, GOLD);
export const barOwnersMore = bar('aa1s-bar-owners-more', BAR_W.profit, ORCHID);

/** A bar dimmed to its outline in chalk, for the stills that light one part and not the others. */
function chalkOutline(id: string, w: number): PixelSprite {
  const g = grid(w, BAR_H);
  for (let x = 0; x < w; x++) {
    if (x % 2 === 0) put(g, x, 0, 'x');
    if (x % 2 === 0) put(g, x, BAR_H - 1, 'X');
  }
  for (let y = 0; y < BAR_H; y += 2) {
    put(g, 0, y, 'x');
    put(g, w - 1, y, 'X');
  }
  return aspr(id, rowsOf(g));
}
export const ghostCash = chalkOutline('aa1s-ghost-cash', BAR_W.cash);
export const ghostBill = chalkOutline('aa1s-ghost-bill', BAR_W.bill);

/** A dimmed bar: the same segment drawn in the board's slate steps, its word still faintly there. */
function dimBar(id: string, w: number, word?: string): PixelSprite {
  return bar(id, w, { lit: 'L', body: 'V', deep: 'v', ink: 'L' }, word);
}
export const dimOwns = dimBar('aa1s-dim-owns', BAR_W.owns, 'OWNS');
export const dimCash = dimBar('aa1s-dim-cash', BAR_W.cash);
export const dimOwes = dimBar('aa1s-dim-owes', BAR_W.owes, 'OWES');
export const dimBill = dimBar('aa1s-dim-bill', BAR_W.bill);

/* ── the course kit's things, on the story palette ─────────────────────────────────────────────── */

/** The kit's brass balance scale (18x16) and its coins dropping into both pans at once: every entry, two sides. */
export const scale = aaPiece(aaScale, 'aa1s-scale');
export const coinDrop = aaPiece(aaCoinDrop, 'aa1s-coin-drop');
/** The kit's banker's lamp (13x14). */
export const bankersLamp = aaPiece(aaBankersLamp, 'aa1s-bankers-lamp');
/** The kit's framed charter, inked 1494: the year the first book on bookkeeping came out (screen 5). */
export const charter = aaPiece(aaCharter('aa1s-charter-src', '1494'), 'aa1s-charter');

/** Chalk for the board's tray, and the felt eraser, 1 to 6 wide. */
export const chalkStub = aspr('aa1s-chalk', ['wwx']);
export const eraser = aspr('aa1s-eraser', ['CCCCCh', 'DDDDDD']);

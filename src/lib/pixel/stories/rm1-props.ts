/**
 * The props of RM1's story ("Two Saturdays"), the first Risk Management story: Moon Tees sells from a tent
 * on the pier, one Saturday a storm wrecks the day and the next a ferry crowd makes it, and Sriyan's
 * notebook measures how bad a normal bad day gets. Drawn in the shared story style (light from the left,
 * outlines in the deep steps, never K on the dark canvas) and in the Risk Management kit's sea colors
 * (scenes/rm-kit.ts: the navy sea ramp, storm greys, the lighthouse), so the story reads as this course
 * while Sid, Sriyan and Deon look exactly as they do in every other one.
 *
 * ONE PALETTE, RM1_PALETTE. The kit's RM_PALETTE gives v, V, u and U sea colours that STORY_PALETTE (the
 * cast's) already uses for other things, which ifCompose refuses (one key, two colours). So the kit's four
 * sea steps and its cast shadow get symbol keys of their own here, with the kit's exact values, and kit
 * sprites are retinted onto them (rm1-places.ts). None of these keys is one Corporate Finance's CF1_PALETTE
 * uses, so a still can stamp these props into CF1's shop. The paper keys are GE1's own values (Sriyan's
 * list page there), so his notebook is the same paper in both courses.
 *
 * REUSED, ON PURPOSE, so a learner who met them elsewhere sees the same things: Sriyan's teal notebook
 * (bs1-props), the club's coach in his gold cap (bs1-props), Sid's bike (pf1-props), the Moon Tees coin
 * (if4-props), the glint (if1-props).
 *
 * WHAT EACH PROP SAYS, so the story can be followed with the captions off:
 *   hunch / -pop     Sid's thought cloud of gold coins (a great day), then the same cloud gone grey and
 *                    raining (the storm turned his hunch).
 *   stack-l / -r     folded Moon Tees shirts on the tent table; `stack-gone` is the dashed outline: sold out.
 *   bolt             a lightning bolt that fires twice: an EFFECT (empty still), gone at rest.
 *   crate / tag-up   a crate of blank shirts and a red arrow pointing up over it: prices moved.
 *   box / bill       the club's box of shirts, and the bill for them; `bill-unpaid` is the bill under a bold
 *                    red X.
 *   jam / smoke      the printer's screen blinking red, and a puff of smoke: it has jammed.
 *   rent / tag-down  the rent bill (red header), and a red arrow pointing down: a quick sale for less.
 *   bars-* / bar-*   Sriyan's 20 Saturdays as bars on a pencil axis (up made money, down lost money);
 *                    `bar-storm-lit` the storm day in bright red, `*-dim` every other group washed pale.
 *   line-l / line-r  the gold Value at Risk line, in two pieces either side of the storm bar it breaks.
 * NUMBERS ON ART: none. Every amount is a crisp label or a caption, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { coach as bs1Coach, coachWalk as bs1CoachWalk, notebook as bs1Notebook } from './bs1-props';
import { glint as if1Glint, STORY_PALETTE } from './if1-props';
import { coinA } from './if4-props';
import { bike as pf1Bike } from './pf1-props';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/** STORY_PALETTE plus the RM kit's sea, its cast shadow, and GE1's paper, on keys STORY_PALETTE and CF1 leave free. */
export const RM1_PALETTE: Record<string, string> = {
  ...STORY_PALETTE,
  '<': '#141B36', // night sea, the deepest water (RM v)
  '>': '#1E2A50', // sea body (RM V)
  '^': '#2C3F72', // wave face (RM u)
  '*': '#4462A0', // lit wave crest (RM U)
  ':': '#110E17', // cast shadow (RM Z)
  '!': '#231B38', // the haze low over the sea at dusk
  '%': '#E6D3AE', // paper cream (GE1's)
  '&': '#BFA57A', // paper cream, shade (GE1's)
  '"': '#D6C29C', // a faint ruled line on the paper
};

export const rspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'rm', 'story'],
  palette: RM1_PALETTE,
  rows,
  ...extra,
});

/** A sprite under another id (one actor per id on stage). */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id });
/** A carried prop's walk twin: the same rows twice, so it takes the walker's clock and arrival bob. */
const walkTwin = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id, frames: [sprite.rows, sprite.rows], frameMs: 150 });

/* ── reused ───────────────────────────────────────────────────────────────────────────────────── */

/** Sriyan's notebook, 5x5 (bs1): teal covers, a page of notes. He writes things down. */
export const notebook = bs1Notebook;
export const notebookWalk = walkTwin(bs1Notebook, 'rm1s-notebook-walk');
/** The club's coach in his gold cap (bs1), facing left, and his walk. */
export const coach = bs1Coach;
export const coachWalk = bs1CoachWalk;
/** Sid's bike (pf1), 16x10. */
export const bike = pf1Bike;
/** The Moon Tees gold coin (if4), 6x6: Sriyan's loan to Sid in a question. */
export const coin = as(coinA, 'rm1s-coin');
export const glint = if1Glint;

/* ── Sid's hunch ──────────────────────────────────────────────────────────────────────────────── */

/**
 * Sid's hunch, 12x13: a thought cloud (white, lit on its upper left, lilac shade on the right and under)
 * holding two round gold coins: a great day. Two puffs trail down from its middle to the top of his
 * head, so it reads as HIS thought. 12 wide, not 13: at (59, 8) it keeps a clear column between the
 * tent's canopy (to x 56) on its left and the lighthouse (from x 72) on its right.
 */
const HUNCH_ROWS = [
  '...wWw.ww...',
  '.wwWWwwwwwx.',
  'wWwOOwwwOOwx',
  'wwOyGOwOyGOx',
  'wwOGgOwOGgOx',
  'wwwOOwwwOOwx',
  '.wwwwwwwwwx.',
  '..xxwwwwxx..',
  '............',
  '....wx......',
  '....xx......',
  '............',
  '.....x......',
];
export const hunch = rspr('rm1s-hunch', HUNCH_ROWS);
/**
 * The hunch after the storm: the same cloud turned to a grey rain cloud, its coins gone and rain falling
 * from it. The `ghost` twin of `hunch` (same size), so the change is one crossfade: his bright idea of a
 * great day goes gloomy, the turning point told in his own thought, not only in the sky.
 */
export const hunchPop = rspr('rm1s-hunch-pop', [
  '...xXx.xx...',
  '.xxXXxxxxxD.',
  'xXxxxxxxxxxD',
  'xxxxxxxxxxxD',
  'xxxXxxxxxxxD',
  'xxxxxxxxxXxD',
  '.xxxxxxxxxD.',
  '..DDxxxxDD..',
  '..B..B...B..',
  '.B..BX..B...',
  '....XX.B....',
  '..B.........',
  '.....X......',
]);

/* ── the tent table ───────────────────────────────────────────────────────────────────────────── */

/** Folded Moon Tees shirts, 6x7: white with the gold crescent on top, then teal, then orchid, lit left. */
const STACK = ['wwwwwx', 'wwyGwx', 'xxxxxX', 'TTTTTt', 'tttttD', 'qqqqqP', 'PPPPPE'];
export const stackL = rspr('rm1s-stack-l', STACK);
export const stackR = rspr('rm1s-stack-r', STACK);
/** Sold out: a dashed outline where the stack stood. */
export const stackGone = rspr('rm1s-stack-gone', ['XX.XXX', 'X....D', '......', 'X....D', '......', 'X....D', 'DD.DDD']);

/**
 * A lightning bolt, 8x10: an EFFECT. The still is empty, so once it has fired nothing is left (and Reduce
 * Motion shows the storm frame's own flashes). Bright, gone, bright, then a fading afterglow. Ten rows,
 * so it strikes in the open sky above the canopy (rows 0..9) and never flashes in front of the tent.
 */
const BOLT = [
  '.....WWQ',
  '....WWQ.',
  '...WWQ..',
  '..WWWWWQ',
  '....WWQ.',
  '...WWQ..',
  '..WWQ...',
  '..WQ....',
  '.WQ.....',
  'WQ......',
];
const EMPTY_BOLT = BOLT.map((r) => r.replace(/./g, '.'));
const DIM_BOLT = BOLT.map((r) => r.replace(/W/g, 'Q').replace(/Q(?=.)/g, 'Q'));
export const bolt = rspr('rm1s-bolt', EMPTY_BOLT, { frames: [BOLT, EMPTY_BOLT, BOLT, DIM_BOLT, EMPTY_BOLT], frameMs: 110 });

/* ── prices move: the crate and its arrow ──────────────────────────────────────────────────────── */

/**
 * A crate of blank shirts, 7x4: plain white shirts peeking over a cardboard box lit on its left. Four rows,
 * so it and its arrow fit under the shop's wall sconce (cf1's, rows 18..23) with a clear row between.
 */
export const crate = rspr('rm1s-crate', ['.wwxwwx', 'hhhhhhA', 'hAAhAAa', 'Aaaaaaa']);
/**
 * The price arrow, 7x7: a red block arrow pointing UP, on its own (no card): the price went up. A 1-3-5-7
 * head four rows deep on a 3px stem, lit on the left. The check of 2026-10-29 rendered the tags at 8x: a
 * red arrow on a rounded white card read as a red cross on a gravestone, with a 2-4-6 head and with IF1's
 * 1-3-5 head alike, because the card's square edge makes the head's widest row a crossbar. Without the card
 * the arrow's own outline is the shape, and a head two pixels wider than the stem each side is a triangle.
 * Bright reds, for the dark shop wall and night sea; `inkArrowUp` is its twin for Sriyan's cream paper.
 */
const ARROW_UP = ['...R...', '..sR2..', '.sRRR2.', 'sRRRRR2', '..sR2..', '..sR2..', '..sR2..'];
export const tagUp = rspr('rm1s-tag-up', ARROW_UP);
/** The same arrow pointing DOWN: a price cut for a quick sale. */
const ARROW_DOWN = [...ARROW_UP].reverse();
export const tagDown = rspr('rm1s-tag-down', ARROW_DOWN);
/** The arrows in deep reds, for the cream list page (salmon on cream is too faint to read). */
const deep = (rows: string[]) => rows.map((r) => r.replace(/2/g, '1').replace(/R/g, '2').replace(/s/g, 'R'));
export const inkArrowUp = rspr('rm1s-ink-arrow-up', deep(ARROW_UP));
export const inkArrowDown = rspr('rm1s-ink-arrow-down', deep(ARROW_DOWN));

/* ── a buyer may not pay: the box and the bill ────────────────────────────────────────────────── */

/** The club's box of 10 shirts, 6x6: cardboard, a Moon Tees crescent sticker. */
export const box = rspr('rm1s-box', ['hhhhhA', 'hAAAAa', 'hAyGAa', 'hAyAAa', 'hAAAAa', 'Aaaaaa']);
/** The bill, 7x9: white paper lit on its left, three lines of writing, a gold amount line, a shaded fold. */
const BILL_ROWS = ['Wwwwwwx', 'wDDDDwx', 'wwwwwwx', 'wDDDwwx', 'wwwwwwx', 'wDDwwwx', 'wwwwwwx', 'wwwGGwx', 'xxxxxxX'];
export const bill = rspr('rm1s-bill', BILL_ROWS);
/**
 * The same bill with a bold red X across it, two pixels thick (a lit stroke and its deep step): unpaid.
 * The `ghost` twin of `bill`, so the change is one crossfade. The first draft crossed a 6x7 bill with
 * one-pixel strokes, which read as a pink check pattern at 4x, not as "crossed out".
 */
export const billUnpaid = rspr(
  'rm1s-bill-unpaid',
  BILL_ROWS.map((row, y) => {
    const cells = [...row];
    const a = Math.round((y * 5) / 8);
    for (const x of [a, 5 - a]) {
      cells[x] = 'R';
      cells[x + 1] = 'r';
    }
    return cells.join('');
  }),
);

/* ── something breaks: the jammed printer ─────────────────────────────────────────────────────── */

/** The printer's screen, 5x3, blinking red: jammed. Laid over the workroom printer's dark screen. */
const JAM_ON = ['RRRRR', 'RsRsR', 'RRRRR'];
const JAM_OFF = ['rrrrr', 'r1r1r', 'rrrrr'];
export const jam = rspr('rm1s-jam', JAM_ON, { frames: [JAM_ON, JAM_OFF, JAM_ON, JAM_OFF], frameMs: 260 });
/**
 * Smoke from the jammed printer, 8x9: an EFFECT (empty still), a puff that swells grey and white as it
 * rises and thins away. Bigger and paler than IF4's, so it reads against the wine wallpaper behind it.
 */
const PUFF = [
  ['........', '........', '........', '........', '........', '........', '...xx...', '..xwwx..', '...XX...'],
  ['........', '........', '........', '...xx...', '..xwwx..', '.xwwwwx.', '..xwwX..', '...XX...', '........'],
  ['........', '..xx.x..', '.xwwxwx.', 'xwwwwwwx', '.xwwwwX.', '..XXXX..', '........', '........', '........'],
  ['..x..x..', '.xX.xXx.', 'x.X..X.x', '.X....X.', '........', '........', '........', '........', '........'],
];
export const smoke = rspr('rm1s-smoke', PUFF[0].map((r) => r.replace(/./g, '.')), { frames: PUFF, frameMs: 170 });
/** One puff of the smoke, still: the term card's picture of the jam (a still cannot play the effect). */
export const smokePuff = rspr('rm1s-smoke-puff', PUFF[2]);

/* ── cash, fast: the rent bill ────────────────────────────────────────────────────────────────── */

/** The rent bill, 5x6: a red header over white paper. Held just outside Sriyan's hand. */
export const rent = rspr('rm1s-rent', ['RRRRr', 'wwwwx', 'wDDwx', 'wwwwx', 'wDDDx', 'xxxxx']);

/* ── Sriyan's 20 Saturdays ────────────────────────────────────────────────────────────────────── */

/**
 * THE CHART (made up, every screen that shows it says Example): what the tent made (+) or lost (-) on each
 * of 20 Saturdays, in dollars. $5 a pixel, bars 2 wide and 1 apart, x = BAR_X0 + 3i, on the notebook's
 * pencil axis at row AXIS_Y. Index 12 is the storm Saturday and 13 the ferry Saturday of the story. On 19
 * of the 20 the tent lost no more than $30 (index 5 is that $30 day); the storm day lost $90.
 */
export const SATURDAYS = [25, 40, -10, 15, 30, -30, 20, 45, -5, 10, 35, -20, -90, 80, 25, -15, 30, 5, 40, -25] as const;
export const STORM_DAY = 12;
export const FERRY_DAY = 13;
export const DOLLARS_PER_PX = 5;
export const BAR_X0 = 10;
export const AXIS_Y = 24;
/** The Value at Risk line's row: just under the $30 bar (index 5), so 19 bars stop on or above it. */
export const LINE_Y = AXIS_Y + 1 + 30 / DOLLARS_PER_PX;
export const LINE_X0 = 8;
export const LINE_X1 = 71;
const barX = (i: number) => BAR_X0 + 3 * i;
const px = (v: number) => Math.abs(v) / DOLLARS_PER_PX;
/** The top row a bar reaches (up bars) and the bottom row (down bars). */
const top = (v: number) => (v > 0 ? AXIS_Y - px(v) : AXIS_Y + 1);
const bottom = (v: number) => (v > 0 ? AXIS_Y - 1 : AXIS_Y + px(v));

/**
 * How a bar is inked: `plain` the chart as written (green up, brick red down); `lit` the storm day picked
 * out in the bright reds; `dim` every other bar washed pale, so when the storm day lights up the eye goes
 * to it alone (the first draft lit it a paler pink and left the rest as they were, which read as the bar
 * fading, not as the one that matters).
 */
type Ink = 'plain' | 'lit' | 'dim';
const INK: Record<Ink, { up: readonly [string, string]; down: readonly [string, string]; upEnd: readonly [string, string]; downEnd: readonly [string, string] }> = {
  plain: { up: ['N', 'n'], down: ['r', '1'], upEnd: ['N', 'n'], downEnd: ['r', '1'] },
  lit: { up: ['N', 'n'], down: ['R', '2'], upEnd: ['N', 'n'], downEnd: ['W', '2'] },
  dim: { up: ['m', '"'], down: ['s', '&'], upEnd: ['m', '"'], downEnd: ['s', '&'] },
};

/** Bars `from`..`to` (inclusive) as one sprite and the scene point it is laid at. Lit on the left. */
function bars(id: string, from: number, to: number, ink: Ink = 'plain'): { sprite: PixelSprite; at: { x: number; y: number } } {
  const vs = SATURDAYS.slice(from, to + 1);
  const y0 = Math.min(...vs.map(top));
  const y1 = Math.max(...vs.map(bottom));
  const w = 3 * (to - from) + 2;
  const g = Array.from({ length: y1 - y0 + 1 }, () => new Array<string>(w).fill('.'));
  const k0 = INK[ink];
  vs.forEach((v, k) => {
    const [l, r] = v > 0 ? k0.up : k0.down;
    for (let y = top(v); y <= bottom(v); y++) {
      g[y - y0][3 * k] = l;
      g[y - y0][3 * k + 1] = r;
    }
    // The bar's far end in its deep step, so a bar reads as a bar and not a stripe; a lit bar's tip is white.
    const end = v > 0 ? top(v) : bottom(v);
    if (px(v) > 2) [g[end - y0][3 * k], g[end - y0][3 * k + 1]] = v > 0 ? k0.upEnd : k0.downEnd;
  });
  return { sprite: rspr(id, g.map((r) => r.join(''))), at: { x: barX(from), y: y0 } };
}

/** The six groups the chart arrives in, left to right; the storm and ferry days are actors of their own. */
export const BARS = {
  'bars-a': bars('rm1s-bars-a', 0, 4),
  'bars-b': bars('rm1s-bars-b', 5, 9),
  'bars-c': bars('rm1s-bars-c', 10, 11),
  'bar-storm': bars('rm1s-bar-storm', STORM_DAY, STORM_DAY),
  'bar-ferry': bars('rm1s-bar-ferry', FERRY_DAY, FERRY_DAY),
  'bars-d': bars('rm1s-bars-d', 14, 19),
} as const;
/** The storm bar lit up: its `ghost` twin, the same size, in the bright reds with a white tip. */
export const barStormLit = bars('rm1s-bar-storm-lit', STORM_DAY, STORM_DAY, 'lit').sprite;
/** Every other group washed pale: each group's `ghost` twin, the same size, `${id}-dim`. */
export const BARS_DIM: Record<string, PixelSprite> = {
  'bars-a-dim': bars('rm1s-bars-a-dim', 0, 4, 'dim').sprite,
  'bars-b-dim': bars('rm1s-bars-b-dim', 5, 9, 'dim').sprite,
  'bars-c-dim': bars('rm1s-bars-c-dim', 10, 11, 'dim').sprite,
  'bar-ferry-dim': bars('rm1s-bar-ferry-dim', FERRY_DAY, FERRY_DAY, 'dim').sprite,
  'bars-d-dim': bars('rm1s-bars-d-dim', 14, 19, 'dim').sprite,
};

/** A dashed gold line `w` wide: long dashes with one-pixel gaps, lit gold over deep gold. */
const dashed = (id: string, w: number) => rspr(id, [Array.from({ length: w }, (_, x) => (x % 4 === 3 ? '.' : 'y')).join(''), Array.from({ length: w }, (_, x) => (x % 4 === 3 ? '.' : 'O')).join('')]);
/** The line, in two pieces either side of the storm bar (x 46..47), which breaks through it. */
const stormX = barX(STORM_DAY);
export const lineL = dashed('rm1s-line-l', stormX - 1 - LINE_X0);
export const lineR = dashed('rm1s-line-r', LINE_X1 - (stormX + 3) + 1);
export const LINE_AT = { l: { x: LINE_X0, y: LINE_Y }, r: { x: stormX + 3, y: LINE_Y } } as const;

/* ── Sriyan's list: the four kinds ────────────────────────────────────────────────────────────── */

/**
 * The course's four signal flags (scenes/rm-kit.ts rmRiskFlags), one pennant each, 5x5: market red, credit
 * orchid, operational gold, liquidity blue, the colours the lesson's opener strings across the watch room.
 */
const pennant = (id: string, [l, m, d]: readonly [string, string, string]) => rspr(id, [`D${l}${l}${m}${d}`, `D${l}${m}${d}.`, `D${m}${d}..`, 'D....', 'D....']);
export const PENNANTS = [
  pennant('rm1s-pennant-market', ['s', 'R', 'r']),
  pennant('rm1s-pennant-credit', ['q', 'P', 'p']),
  pennant('rm1s-pennant-operational', ['y', 'G', 'g']),
  pennant('rm1s-pennant-liquidity', ['B', 'b', 'u']),
] as const;

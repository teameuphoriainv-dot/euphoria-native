/**
 * The props of IF10's story ("Sriyan's first paycheck"), drawn in IF1 and IF4's story style: the same
 * palette keys (STORY_PALETTE), light from the left, outlines in the deep steps (never K on the dark
 * canvas; K and k are interior only: a coin slot, a window's dark pane). if10-places.ts draws the one
 * new place (the town hall) and if10-story.ts composes both, with IF4's driveway and bench, into frames
 * and stills.
 *
 * AN ACCOUNT IS A GLASS CASE (lesson-spec.md section 3.3): a low display case with a coin slot in its
 * lid, its frame in the owner's colour (teal Sriyan, gold Deon, orchid Sid: their IF4 colours), dark
 * blue glass catching the moon in one diagonal glint. The `-full` twin shows a fund standing behind the
 * glass, drawn as IF6's fund card (an edge in the owner's colour round the four company stripes), so
 * "the box is not the investment" is in the pixels: the case is the box, the striped card is what grows.
 *
 * SID'S FUND IS IF6'S CARD. In lesson 6 Sid held a piece of a fund, the orchid-edged striped card
 * (if6-props.ts fpSid, 5x6); he holds the same card here, so a learner who met it recognises it.
 *
 * WHERE TAX GOES is always the same little building: the town hall of screen 2, in miniature. Sriyan's
 * job is a small office block under a teal sign. Money is IF4's coin (6x6), the kit's coin (4x4) and
 * IF1's tiny coin (3x3); sizes are ORDINAL and stand for no amount, except screen 9's stacks.
 *
 * SIZES ARE THE LESSON DATA'S (lesson-spec.md section 3.3): every coordinate and the motion pin assume
 * them, so a redraw keeps each sprite's width and height and keeps its ink touching all four sides.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card; a stack's height is the label's total
 * divided by $21.61 a row (STACK_ROW), and grows only by a crossfade (AGENTS.md data geometry).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { ifCoin } from '../scenes/if-kit';
import { calendar as if1Calendar, coinTiny, spr } from './if1-props';
import { coinA, glint as if4Glint, upL, upS } from './if4-props';
import { tee as if4Tee } from './if4-places';
import { fpSid } from './if6-props';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

const paint = (rows: readonly string[], swap: Readonly<Record<string, string>>): string[] =>
  rows.map((row) => [...row].map((ch) => swap[ch] ?? ch).join(''));
/** A sprite's twin that rides a walking character's clock (IF1's bill-walk trick): two identical frames. */
const walkTwin = (id: string, rows: string[]): PixelSprite => spr(id, rows, { frames: [rows, rows], frameMs: 150 });

/* ── the accounts: glass cases, 10x9 ───────────────────────────────────────────────────────────── */

/*
 * Drawn in teal, recoloured for gold and orchid. Keys: `m` the lit edge, `T` the frame, `t` its shade,
 * `n` the deepest step (the plinth's foot). The glass is `u` (deep blue) with a diagonal glint (B then
 * b) at its top left and a fainter one at its bottom right, so the case reads as a box of glass on the
 * dark plank wall instead of a hole in it; `k` is the slot's dark inside.
 *
 *   row 0     the lid's top edge, rounded
 *   row 1     the lid, its coin slot (kk) in the middle
 *   row 2     the lid's front lip, in shade
 *   rows 3-6  the glass, framed by posts lit on the left
 *   row 7     the base rail
 *   row 8     the plinth, rounded
 */
const CASE = [
  '.mTTTTTTt.',
  'mTTTkkTTTt',
  'Tttttttttn',
  'muBuuuuuut',
  'mbuuuuuuut',
  'muuuuuuubt',
  'muuuuuubut',
  'mTTTTTTTTt',
  '.ttttttnn.',
];
/*
 * The fund behind the glass: IF6's card, 5 wide, its edge in the owner's colour (`1` lit, `2` deep)
 * round its company stripes, standing on the base rail. Four glass rows leave room for the card's top
 * edge and three of its four stripes (gold, green, blue): still the card a learner met in lesson 6. The
 * glint stays on the glass to its left, so the card reads as behind it.
 */
const CASE_FULL = [
  '.mTTTTTTt.',
  'mTTTkkTTTt',
  'Tttttttttn',
  'muB12221ut',
  'mbu1yGg2ut',
  'muu1NNn2bt',
  'muu1BBb2ut',
  'mTTTTTTTTt',
  '.ttttttnn.',
];
const TEAL_CASE = { '1': 'm', '2': 't' };
const GOLD_CASE = { m: 'y', T: 'G', t: 'g', n: 'O', '1': 'w', '2': 'x' };
const ORCHID_CASE = { m: 'q', T: 'P', t: 'p', n: 'E', '1': 'q', '2': 'p' };
export const caseTeal = spr('if10s-case-teal', CASE);
export const caseTealFull = spr('if10s-case-teal-full', paint(CASE_FULL, TEAL_CASE));
export const caseGold = spr('if10s-case-gold', paint(CASE, GOLD_CASE));
export const caseGoldFull = spr('if10s-case-gold-full', paint(CASE_FULL, GOLD_CASE));
export const caseOrchid = spr('if10s-case-orchid', paint(CASE, ORCHID_CASE));
export const caseOrchidFull = spr('if10s-case-orchid-full', paint(CASE_FULL, ORCHID_CASE));

/* ── paper ─────────────────────────────────────────────────────────────────────────────────────── */

/**
 * Sriyan's paycheck in his hand, 6x4: white paper under a mint band (a check's tinted strip), a line of
 * writing and a small green paid stamp, the right and bottom edges in shade.
 */
const PAYCHECK = ['mmmmmn', 'wDDDwx', 'wwwNnx', 'xxxxxx'];
export const paycheck = spr('if10s-paycheck', PAYCHECK);
/** The paycheck riding Sriyan's walk clock in story beat 1 (`paycheck-walk`). */
export const paycheckWalk = walkTwin('if10s-paycheck-walk', PAYCHECK);
/** The same paycheck standing on the bench, 10x7: the mint band, two lines of writing, the stamp, a signature. */
export const paycheckBig = spr('if10s-paycheck-big', [
  'mmmmmmmmmn',
  'wwwwwwwwwx',
  'wDDDDwwwwx',
  'wwwwwwwNnx',
  'wDDDwwwnnx',
  'wwwwwXXXwx',
  'xxxxxxxxxx',
]);

/**
 * The pay that is missing (story beat 1), 6x6: IF4's coin shape as an empty hole, its rim four short
 * white dashes round a disc of night wall (j), so it reads as the place where a coin should be.
 * It rests over the garage's lit corner, the door frame and the shirt shelf (lesson data puts it at
 * (22, 26)): a bare white ring was lost in that detail and a grey one vanished on the siding, so the
 * dark disc is what separates it from everything behind.
 */
export const coinGone = spr('if10s-coin-gone', ['.jwwj.', 'jjjjjj', 'wjjjjw', 'wjjjjw', 'jjjjjj', '.jwwj.']);

/** Sid's fund: IF6's orchid-edged fund card, at its own 5x6 (he held it in lesson 6). */
export const fund: PixelSprite = { ...fpSid, id: 'if10s-fund', name: 'if10s-fund' };

/* ── the two little buildings on the bench, 10x12 ──────────────────────────────────────────────── */

/**
 * The town hall in miniature, 10x12, where tax goes every time: the same building as screen 2's, drawn
 * small. The city flag (teal over a gold band) on its pole, the dome lit on the left on a moulded
 * ring, four columns against the dark wall either side of the warm lit door, and two steps. Its right
 * edge is mid grey, not the deep step: at this size a dark outline ate the dome's right side and the
 * little hall read as leaning.
 */
export const hallMini = spr('if10s-hall-mini', [
  '....xTTt..',
  '....xyyG..',
  '..xwxxxX..',
  '.xwxxxxxX.',
  '.xxxxxxXX.',
  'wwwxxxxxXX',
  '.wDwyyxDx.',
  '.wDwyoxDx.',
  '.wDwooxDx.',
  '.wDwooxDx.',
  'wwwwxxxxXX',
  'xXXXXXXXXD',
]);

/**
 * Sriyan's job in miniature, 10x12: a flat-roofed office block under a teal sign (his colour), its left
 * edge catching the moon, four floors of windows in a grid (most lit warm, a few dark blue glass), and
 * a teal glass door at its foot.
 */
export const officeMini = spr('if10s-office-mini', [
  '..mTTTTt..',
  'xXXXXXXXXD',
  'xyoXyoXuuD',
  'xXXXXXXXXD',
  'xuuXyoXyoD',
  'xXXXXXXXXD',
  'xyoXuuXyoD',
  'xXXXXXXXXD',
  'xyoXyoXuuD',
  'xXXXXXXXXD',
  'xXXXmTXXXD',
  'DDDDTtDDDD',
]);

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** One sum of money, 6x6: IF4's coin (one coin is one sum, never a count). */
const coin = (id: string): PixelSprite => ({ ...coinA, id, name: id });
/** A smaller sum, 4x4: the kit's coin (a dividend, the match, earnings). */
const coinS = (id: string): PixelSprite => ({ ...ifCoin, id, name: id, palette: coinA.palette });
/** The smallest, 3x3: IF1's tiny coin (the part that goes to tax). */
const coinT = (id: string): PixelSprite => ({ ...coinTiny, id, name: id });

export const coinHis = coin('if10s-coin-his');
export const coinHis2 = coin('if10s-coin-his2');
export const coinIn = coin('if10s-coin-in');
export const coinOut = coin('if10s-coin-out');
export const coinPay = coinS('if10s-coin-pay');
export const coinEarn = coinS('if10s-coin-earn');
export const coinDiv = coinS('if10s-coin-div');
export const coinMatch = coinS('if10s-coin-match');
export const coinA1 = coinS('if10s-coin-a1');
export const coinA2 = coinS('if10s-coin-a2');
export const coinOver = coinS('if10s-coin-over');
export const coinD1 = coinS('if10s-coin-d1');
export const coinD2 = coinS('if10s-coin-d2');
export const coinTax = coinT('if10s-coin-tax');
export const coinTax2 = coinT('if10s-coin-tax2');
export const coinTax3 = coinT('if10s-coin-tax3');
export const coinJob = coinT('if10s-coin-job');
/** A small coin gone grey, 4x4: "not counted" or "over the limit". The kit coin's silhouette, muted. */
export const coinSGhost = spr('if10s-coin-s-ghost', ['.XX.', 'XxDX', 'XDDX', '.XX.']);
/**
 * The job's match before it is his, 4x4: the kit coin as a gold outline ring only, lit on its top left,
 * the wall showing through. Gold, not grey: it is money, just not his yet; grey (coin-s-ghost) means
 * money that does not count at all.
 */
export const coinSDash = spr('if10s-coin-s-dash', ['.Gg.', 'G..g', 'g..O', '.gO.']);

/*
 * Screen 9's coin stacks, 6 wide on a 6x20 canvas, bottom-aligned so one actor can `ghost` from one
 * height to the next without moving. Coins seen edge-on, IF4 and IF6's look: a lit rim with rounded
 * ends over a dark edge, in turn, from the top down. A row is $21.61 (432.19 / 20, the Roth IRA's
 * year 30 total) and a height is its total over that, rounded: year 1 $105.00 and $104.00 are 5 and 5
 * rows, year 10 $162.89 and $148.02 are 8 and 7, year 30 $432.19 and $324.34 are 20 and 15.
 */
export const STACK_ROW = 432.19 / 20;
export const STACK_H = { r1: 5, r10: 8, r30: 20, g1: 5, g10: 7, g30: 15 } as const;
const STACK_TALL = 20;
const RIM = '.yyGg.';
const EDGE = 'OGggOO';
/** Rim on top, then edge and rim in turn; every stack is 5 rows or more, so its ink spans all six columns. */
const stackRows = (h: number): string[] => [
  ...Array.from({ length: STACK_TALL - h }, () => '......'),
  ...Array.from({ length: h }, (_, i) => (i % 2 === 0 ? RIM : EDGE)),
];
export const stackR = spr('if10s-stack-r', stackRows(STACK_H.r1));
export const stackR10 = spr('if10s-stack-r10', stackRows(STACK_H.r10));
export const stackR30 = spr('if10s-stack-r30', stackRows(STACK_H.r30));
export const stackG = spr('if10s-stack-g', stackRows(STACK_H.g1));
export const stackG10 = spr('if10s-stack-g10', stackRows(STACK_H.g10));
export const stackG30 = spr('if10s-stack-g30', stackRows(STACK_H.g30));

/* ── marks and reused props ────────────────────────────────────────────────────────────────────── */

/** The fund is worth more: IF4's large up arrow (green, a head on a 3px stem, shaded right), 5x6. */
export const arrowUp: PixelSprite = { ...upL, id: 'if10s-arrow-up', name: 'if10s-arrow-up' };
/**
 * Small arrows beside the fund in the case (still `inside`), 5x3: up in green, down in amber (never
 * red). IF10's own pair: IF4's small size has no down arrow, because there it is the insured bank.
 */
export const upSmall: PixelSprite = { ...upS, id: 'if10s-up-s', name: 'if10s-up-s' };
export const downSmall = spr('if10s-down-s', ['4444g', '.44g.', '..g..']);
/** Sid helping at Moon Tees (screen 12): IF4's shirt. */
export const tee: PixelSprite = { ...if4Tee, id: 'if10s-tee', name: 'if10s-tee' };
/** Money that waits for years (still `later`): lesson 1's wall calendar, its page still. */
export const calendar: PixelSprite = { ...if1Calendar, id: 'if10s-calendar', name: 'if10s-calendar' };
/** A one-shot glint (an effect: its still is empty). */
export const glint: PixelSprite = { ...if4Glint, id: 'if10s-glint', name: 'if10s-glint' };

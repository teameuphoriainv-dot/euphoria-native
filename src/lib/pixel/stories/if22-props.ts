/**
 * The props and the one new face of IF22's story ("The Glow Boards pitch"), drawn in IF1 and IF4's
 * story style: STORY_PALETTE keys, light from the left, outlines in the deep steps (never K on the dark
 * canvas; K is a pupil or a dark fill inside a shape). if22-places.ts draws the places and
 * if22-story.ts composes both into frames and stills.
 *
 * COLOUR ROLES HOLD ACROSS THE COURSE (lesson-spec.md section 3.3): teal is a loan, orchid is a piece
 * you own, gold is money, green is kept, amber is short or a warning (never red). Glow Boards' own
 * colour is BLUE (its awning, the seller's cap and tee, its numbers sheet and its yearly report), a hue
 * no role uses, so nothing about the company reads as good or bad.
 *
 * GEOMETRY THE LESSON DATA RELIES ON (story-motion-pin plays it; every new prop's ink fills its box):
 *   seller        14x15, Deon's front-facing body: hands on columns 0..1 and 12..13, rows 12..14.
 *                 Drawn INTO the skatepark frame at SELLER_AT (if22-places.ts), a FIGURE, not an actor.
 *   note-maybe    5x6 and piece-maybe 5x6: the same boxes as IF4's note and piece.
 *   sheet 9x8, loans 8x8: stand on the counter top (row 37) in front of the seller.
 *   cards and pages 10x12: stand on the bench top (row 36) at the three spots.
 *   coins 6x2 (in, out, kept, short): stack two rows apiece, coin k at y = 36 - 2k.
 *   level 37x1, flag 4x7, phone 3x5, tick 5x4, report 22x12.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixels; lettering on the
 * sheet, cards, pages and report is unreadable on purpose.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';

/* ── the Glow Boards seller (frame art) ───────────────────────────────────────────────────────────── */

/**
 * The company's face at its stall, 14x15, front-facing like Deon so every stage rule that holds for
 * Deon holds for him: a blue cap with a white dot on the crown and its brim's shadow on his brow, the
 * kit's light skin tone, brown hair at the temples, a blue tee with a white wheel on the chest (the
 * Glow Boards mark), forearms down to both hands on the counter. A stranger: no name, a plain face,
 * nothing about him is good or bad.
 */
export const seller: PixelSprite = spr('if22s-seller', [
  '....ubBBBbu...',
  '...ubBBwBbbu..',
  '..uBBBBBBBbbu.',
  '...HMMMMMMMH..',
  '..MSKSSSSKSM..',
  '...SSSSSSSMM..',
  '....SSMMSSM...',
  '..ubBBSSMbbu..',
  '.ubBBBBBBbbbu.',
  '.uBBBBwwBbbbu.',
  '.SBBBwbbwbbbS.',
  '.SuBBBwwbbbuS.',
  '.S.uBBBBbbu.M.',
  'SS.uBBBBbbu.SM',
  'MS.ubBBbbbu.MM',
]);

/* ── what each friend could do: the dashed papers ─────────────────────────────────────────────────── */

/**
 * A loan Sriyan COULD make, 5x6: IF4's loan paper drawn as its teal band over a dashed teal outline,
 * the face left empty. The band says "a loan", the dashes say "not yet".
 */
export const noteMaybe = spr('if22s-note-maybe', ['TTTTt', 'T...t', '.....', 'T...t', '.....', 'tt.tt']);
/** A piece Sid COULD buy, 5x6: IF4's orchid piece card as its top edge over a dashed orchid outline. */
export const pieceMaybe = spr('if22s-piece-maybe', ['qqqqP', 'q...P', '.....', 'q...P', '.....', 'PP.PE']);

/* ── Glow Boards' numbers (story beat 4) ──────────────────────────────────────────────────────────── */

/**
 * The sheet the seller lays on the counter, 9x8, on a clipboard propped up so the friends can read it: a
 * clip on top, a wooden board lit on its left, cream paper under a Glow Boards blue header, then three
 * lines, each a coloured dot and some writing: gold for money in, dark gold for money out, teal for what
 * it owes. The same three things the three checks ask about. The board's brown edge keeps it reading as
 * a thing on the counter, not as part of the seller's shirt (a bare sheet did).
 */
export const sheet = spr('if22s-sheet', [
  '...DXD...',
  'hhhhhhhhA',
  'hBBBBBbwA',
  'hywDDDDwA',
  'hGwDDDwwA',
  'hTwDDDDwA',
  'hwwwwwwwA',
  'AAAAAAAAa',
]);

/* ── the three checks, as cards (story beat 5, still `checks`) ────────────────────────────────────── */

/** A blank card, 10x12: cream, lit on its upper left, shaded on the right and bottom, three lines of writing. */
const CARD = [
  'Wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wDDDDDDwwx',
  'wwwwwwwwwx',
  'wDDDDwwwwx',
  'wwwwwwwwwx',
  'xxxxxxxxxx',
];
/** Lays an icon's rows onto a card's rows (transparent icon pixels keep the card). */
const onCard = (card: readonly string[], icon: readonly string[], x: number, y: number): string[] =>
  card.map((row, j) => {
    const line = icon[j - y];
    if (line === undefined) return row;
    return [...row].map((c, i) => {
      const k = line[i - x];
      return k === undefined || k === '.' ? c : k;
    }).join('');
  });

/**
 * What does it sell? The light-up board on the stall's wall, side on and tilted: a pink deck rising to a
 * kicked nose on the right, two grey trucks, two glowing blue wheels. Tilted on purpose: drawn level,
 * the kicks over two wheel pairs read as brows over eyes, a face, over the card's lines of writing.
 */
const ICON_BOARD = ['......FF', '....FFfI', 'FFFFfII.', 'IIX..X..', '.BB.BB..'];
/** Does it make a profit? Two coin piles: money in (bright, taller) and money out (darker). */
const ICON_PILES = ['.yG.....', '.Gg.....', '.yG..GG.', '.Gg..gO.', '.yG..GG.', '.Gg..gO.'];
/** What does it owe? A small loan paper: a teal band over two lines. */
const ICON_LOAN = ['tTTTTt', 'xwwwwx', 'xDDwwx', 'xxxxxx'];

export const cardSell = spr('if22s-card-sell', onCard(CARD, ICON_BOARD, 1, 2));
export const cardEarn = spr('if22s-card-earn', onCard(CARD, ICON_PILES, 1, 1));
export const cardOwe = spr('if22s-card-owe', onCard(CARD, ICON_LOAN, 2, 2));

/* ── sales and costs as coin piles (screen 3) ─────────────────────────────────────────────────────── */

/**
 * One $100 of sales, a coin seen edge-on, 6x2: IF4's payment coin (a lit rim with rounded ends over a
 * dark edge), so a pile's coins can be counted. Bright gold: money coming in.
 */
const IN = ['.yyGg.', 'OGggOO'];
/** One $100 of costs, 6x2: the same coin one step darker, money going out. */
const OUT = ['.GGgg.', 'OggOOO'];
export const coinsIn: PixelSprite[] = Array.from({ length: 9 }, (_, k) => spr(`if22s-in-${String(k + 1)}`, IN));
export const coinsOut: PixelSprite[] = Array.from({ length: 9 }, (_, k) => spr(`if22s-out-${String(k + 1)}`, OUT));
/** A sales coin above the costs pile's top, kept: its rim turns green (the profit). A ghost sprite. */
export const coinKept = spr('if22s-coin-kept', ['.mNNn.', 'nNnnnn']);
/** A costs coin above the sales pile's top, uncovered: an amber outline (the loss). A ghost sprite. */
export const coinShort = spr('if22s-coin-short', ['.4444.', '4....4']);
/** The dotted line along the shorter pile's top, 37x1, ending on a dot. */
export const level = spr('if22s-level', ['x.'.repeat(18) + 'x']);

/* ── what it owes (screen 5) ──────────────────────────────────────────────────────────────────────── */

/**
 * Glow Boards' loans, 8x8: four of IF4's teal loan papers in a pile on the counter, overlapping, each
 * with its teal band and two lines of writing. A first draft stacked them as level stripes, which read
 * as the seller's striped shirt; overlapped notes read as papers.
 */
export const loans = spr('if22s-loans', [
  'TTTTt...',
  'wwwwxTTt',
  'wDDwxwwx',
  'wwwwxDDx',
  'TTTTtwwx',
  'wwwwxDDx',
  'wDDDxwwx',
  'xxxxxxxx',
]);

/* ── the yearly report and its three parts (screen 6) ─────────────────────────────────────────────── */

/** A report page, 10x12: a Glow Boards blue band across the top, an icon, lines of writing. */
const PAGE = [
  'bbbbbbbbbu',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wwwwwwwwwx',
  'wDDDDDDDwx',
  'wwwwwwwwwx',
  'wDDDDDwwwx',
  'wwwwwwwwwx',
  'xxxxxxxxxx',
];
/** An amber warning sign with a dark mark: what could go wrong. */
const ICON_WARN = ['...4....', '..4K4...', '.44K44..', '4444443.'];
/** Coin piles beside a loan paper: what it made and spent, and what it owns and owes. */
const ICON_MONEY = ['.yG..tTt', '.Gg..xwx', '.yG.Gxxx', '.GgGg...'];
const PAGE_BUSINESS = onCard(PAGE, ICON_BOARD, 1, 2);
const PAGE_MONEY = onCard(PAGE, ICON_MONEY, 1, 2);
const PAGE_RISKS = onCard(PAGE, ICON_WARN, 1, 2);
/**
 * Not lit yet: the same silhouette in muted greys (IF4's dim twin, the toggle's `ghost`). Paper goes
 * to light grey, colour to mid grey, writing and dark marks stay deep.
 */
const dim = (rows: readonly string[]): string[] =>
  rows.map((row) => row.replace(/[wW]/g, 'x').replace(/[BbTtyGgNn4P3Ff]/g, 'X').replace(/[uOKI]/g, 'D'));
export const pageBusiness = spr('if22s-page-business', PAGE_BUSINESS);
export const pageMoney = spr('if22s-page-money', PAGE_MONEY);
export const pageRisks = spr('if22s-page-risks', PAGE_RISKS);
export const pageBusinessDim = spr('if22s-page-business-dim', dim(PAGE_BUSINESS));
export const pageMoneyDim = spr('if22s-page-money-dim', dim(PAGE_MONEY));
export const pageRisksDim = spr('if22s-page-risks-dim', dim(PAGE_RISKS));

/**
 * The yearly report, closed, 22x12, lying on the bench seen a little from above: a Glow Boards blue
 * cover with a white title plate and a lit front edge, then the thick block of page edges under it
 * (stripes of cream and grey), so it reads as a heavy book, not a sheet.
 */
export const report = spr('if22s-report', [
  '..BBBBBBBBBBBBBBBBBBb.',
  '.Bbbbbbbbbbbbbbbbbbbbu',
  'Bbbbwwwwwwwwwbbbbbbbbu',
  'BbbbwDDDDDDDxbbbbbbbbu',
  'BbbbwwwwwwwwxbbbbbbbBu',
  'BbbbbbbbbbbbbbbbbbbbBu',
  'uuuuuuuuuuuuuuuuuuuuuu',
  'wwwwwwwwwwwwwwwwwwwwwx',
  'xxxxxxxxxxxxxxxxxxxxxX',
  'wwwwwwwwwwwwwwwwwwwwwx',
  'xxxxxxxxxxxxxxxxxxxxxX',
  'uuuuuuuuuuuuuuuuuuuuuu',
]);

/** The outside accountant's check, 5x4: a pen tick in white, its stroke shaded on the lower right. */
export const tick = spr('if22s-tick', ['....w', '...wx', 'w.wx.', '.wx..']);

/* ── warning signs (screen 8) ─────────────────────────────────────────────────────────────────────── */

/** A small amber flag on a grey pole, 4x7, lit on the left; the pole's foot is in shadow. */
const FLAG = ['x44.', 'x443', 'x43.', 'x3..', 'X...', 'X...', 'D...'];
export const flags: PixelSprite[] = [1, 2, 3].map((k) => spr(`if22s-flag-${String(k)}`, FLAG));

/** Sid's phone, 3x5: a dark case round a glowing screen with a post on it. */
export const phone = spr('if22s-phone', ['DXD', 'BwB', 'BBB', 'BwB', 'DDD']);

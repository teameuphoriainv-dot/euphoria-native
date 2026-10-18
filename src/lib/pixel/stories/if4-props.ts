/**
 * The cast and props of IF4's story ("Moon Tees needs a printer"), drawn in IF1's story style: the
 * same palette keys (STORY_PALETTE), the IF kit investor's 14x21 body, light from the left, outlines
 * in the deep steps (never K on the dark canvas; K is a pupil or an eye, inside a face).
 * if4-places.ts draws the places and if4-story.ts composes both into frames and stills.
 *
 * THE CAST, told apart at a glance by head shape, colour and side of the stage:
 *   Sriyan  the LENDER, always on the left, facing right. Short neat hair with a lit crown, thin dark
 *           glasses with a lens glint, a teal hoodie (teal is the kit's bond colour) with a white
 *           drawstring, dark trousers, brown shoes. The kit's medium skin tone.
 *   Sid     the OWNER, always on the right, facing LEFT (drawn that way and lit from the left, not a
 *           mirrored copy). A big round puff of curls, the tallest head; an orchid hoodie (the owned
 *           piece's colour in IF1), grey trousers, white sneakers. The kit's light skin tone.
 *   Deon    the COMPANY. Front-facing, drawn INTO the garage and driveway frames like IF1's keeper, so
 *           he is exported here as a figure, not an actor. Short hair, a white tee and a denim apron
 *           with the Moon Tees gold crescent, hands planted on the table's two ends. The deep tone.
 *   Atlas   the app's mascot in pixels: a lavender cluster of round lobes (the mark's rings, at 12 px a
 *           pinwheel seam) with two big googly eyes. Only on the story card and the screen 7 toggle,
 *           which hide the floating Atlas, so there is one mascot per screen.
 *
 * Skin tones are the kit's three (C U, S M, J z); no likeness of anyone is drawn or claimed.
 *
 * GEOMETRY THE LESSON DATA RELIES ON (lesson-spec.md section 4; story-motion-pin plays it):
 *   sriyan  14x21, ink columns 2..13, hand column 13 on rows 11 and 12 (a held thing rests at +14).
 *   sid     14x21, ink columns 0..11, hand column 0 on rows 11 and 12 (a 5-wide thing rests at -5).
 *   atlas   12x12, row 0 empty so the hop frame can rise a pixel.
 *   The walk cycles keep the body and swap two leg poses, so the walk frames differ (the pin's test
 *   for a character) and the hand never moves.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { ifCoin } from '../scenes/if-kit';
import { glint as if1Glint, spr } from './if1-props';

/* ── the cast: drawn for this story, shared by every later one (./cast) ────────────────────────── */

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** A friend's money as one big coin, 6x6: IF1's coin-100 shape (one coin is one sum, never a count). */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
export const coinA = spr('if4s-coin-a', COIN);
export const coinB = spr('if4s-coin-b', COIN);
export const coinC = spr('if4s-coin-c', COIN);
/*
 * The coin carried in a walking hand (story beats 3 and 4). StoryStage shows `${actor}-walk` frames
 * while a walking cue runs, so the coin gets the walk clock, easing and 1px arrival bob of the hand
 * that carries it; its two frames are the coin itself (IF1's bill-walk trick).
 */
export const coinAWalk = spr('if4s-coin-a-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });
export const coinBWalk = spr('if4s-coin-b-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });

/**
 * One interest payment, a small coin seen edge-on, 6x2: a lit rim with rounded ends over a dark edge,
 * so four of them stack into a pile whose coins can be counted (the notches part them).
 */
const PAY = ['.yyGg.', 'OGggOO'];
export const pay1 = spr('if4s-pay-1', PAY);
export const pay2 = spr('if4s-pay-2', PAY);
export const pay3 = spr('if4s-pay-3', PAY);
export const pay4 = spr('if4s-pay-4', PAY);

/** The dividend: the kit's small coin, 4x4. */
export const coinDiv: PixelSprite = { ...ifCoin, id: 'if4s-coin-div', name: 'if4s-coin-div' };

/* ── the two papers: what each friend holds ───────────────────────────────────────────────────── */

/**
 * The loan paper, 5x6: cream paper under a teal band (teal is lending, throughout), two lines of
 * writing, the right and bottom edges in shade.
 */
export const note = spr('if4s-note', ['TTTTt', 'wwwwx', 'wDDwx', 'wwwwx', 'wDDDx', 'xxxxx']);
/**
 * The piece of Moon Tees, 5x6: an orchid card stamped with the company's gold crescent, so the thing
 * Sid owns is visibly a piece of Deon's company. Lit on its upper left, deep orchid edge.
 */
export const piece = spr('if4s-piece', ['qqqqP', 'qQyGP', 'qyPPP', 'qQyGP', 'qqPPp', 'PPppE']);
/** The piece when it is worth nothing: only its four corners, in grey. */
export const pieceGhost = spr('if4s-piece-ghost', ['XX.XX', 'X...X', '.....', '.....', 'X...X', 'XX.XX']);

/* ── the printer ───────────────────────────────────────────────────────────────────────────────── */

/**
 * The broken shirt printer, 12x8: a dull grey box with a dented top corner, a dark screen and an
 * amber error light (never red: CONSTITUTION 5 colours), a shirt stuck half out of its slot.
 */
export const printerOld = spr('if4s-printer-old', [
  '.DDDDDDDD...',
  'DXXXXXXXXDD.',
  'DXkkkkkXX4XD',
  'DXkkkkkXXXXD',
  'DxxxxxxxxxxD',
  'DXDDwwwDDDXD',
  'DXXXwwwXXXXD',
  '.DD......DD.',
]);
/** The printer Deon needs: the same box as a dashed grey outline. */
export const printerGhost = spr('if4s-printer-ghost', [
  '.X.X.X.X.X..',
  'X..........X',
  '............',
  'X..........X',
  '............',
  'X..........X',
  '............',
  '.X.X.X.X.X..',
]);
/** The new printer, 12x8: clean white, a gold crescent on its screen, a teal ready light. */
export const printerNew = spr('if4s-printer-new', [
  '.XXXXXXXXXX.',
  'XwwwwwwwwwwX',
  'XwkkkkkwwTwX',
  'XwkyGkkwwwwX',
  'XwkkkkkwwwwX',
  'XxxxxxxxxxxX',
  'XxXDDDDDDXxX',
  '.XX......XX.',
]);

/** Smoke from the broken printer: an EFFECT. Its still is empty, so nothing is left once it has puffed. */
export const smoke = spr('if4s-smoke', ['.....', '.....', '.....', '.....', '.....', '.....'], {
  frames: [
    ['.....', '.....', '.....', '..x..', '.xXx.', '..X..'],
    ['.....', '.xx..', 'xXXx.', '.XXx.', '..D..', '.....'],
    ['.x.x.', 'xXDx.', '.DD..', '.....', '.....', '.....'],
  ],
  frameMs: 150,
});

/** Orders piling up, 9x7: three cardboard boxes with white address labels. */
export const orders = spr('if4s-orders', [
  '..ooooh..',
  '..hhwwA..',
  '.ooooooh.',
  '.hwwhhhA.',
  'ooooooooh',
  'hhhhhwwhA',
  'AAAAAAAAa',
]);

/** A one-shot glint (IF1's: an empty still, so it leaves nothing behind). */
export const glint: PixelSprite = { ...if1Glint, id: 'if4s-glint', name: 'if4s-glint' };

/* ── screen 7: three places for money ─────────────────────────────────────────────────────────── */

/** IF1's stone bank in miniature, 10x12: a pediment, two lit columns, a gold vault dot, two steps. */
export const bankMini = spr('if4s-bank-mini', [
  '....wx....',
  '..wwxxxX..',
  'wwxxxxxxXX',
  'wwwwwwwwww',
  'xXXXXXXXXX',
  '.wXDDDDwX.',
  '.wXDyGDwX.',
  '.wXDGgDwX.',
  '.wXDDDDwX.',
  '.wXDDDDwX.',
  'wwwwwwwwwx',
  'xxxxxxxxxX',
]);

/** The loan paper, big, 10x12: the teal band, a teal seal and lines of writing. */
const NOTE_BIG = [
  'TTTTTTTTTt',
  'TTTTTTTTTt',
  'wwwwwwwwwx',
  'wDDDDDDwwx',
  'wwwwwwwwwx',
  'wDDDDDwwwx',
  'wwwwwwwwwx',
  'wDDDDDDDwx',
  'wwwwwwwwwx',
  'wwwwwwtTwx',
  'wwwwwwTtwx',
  'xxxxxxxxxx',
];
/** The piece card, big, 10x12: orchid, lit on its upper left, the gold crescent in the middle. */
const PIECE_BIG = [
  'qqqqqqqqqP',
  'qQQqqqqqPP',
  'qQqqyyGqPP',
  'qqqyGqqqPP',
  'qqyGqqqqPP',
  'qqyGqqqqPP',
  'qqyGqqqqPP',
  'qqqyGqqqPP',
  'qqqqyyGqPP',
  'qqqqqqqqPP',
  'qqqPPPPPPp',
  'PPPPPPPppE',
];
/** Not described yet: the same silhouette in muted greys (the toggle's `ghost` twin). */
const dim = (rows: string[]): string[] => rows.map((row) => row.replace(/[wQq]/g, 'x').replace(/[TtPyGD]/g, 'X').replace(/[Epg]/g, 'D'));
export const noteBig = spr('if4s-note-big', NOTE_BIG);
export const noteBigDim = spr('if4s-note-big-dim', dim(NOTE_BIG));
export const pieceBig = spr('if4s-piece-big', PIECE_BIG);
export const pieceBigDim = spr('if4s-piece-big-dim', dim(PIECE_BIG));

/*
 * Up in green, down in amber (never red, CONSTITUTION 5 colours), in three sizes. The sizes are
 * ORDINAL (least, middle, most) and stand for no amount: no figure is drawn and nothing grows like a
 * price (AGENTS.md). The large pair is IF1's block arrow, a head on a 3px stem. The small size has
 * NO down arrow: it is the insured bank, and lessons 1 and 2 taught that insured savings don't drop.
 */
export const upS = spr('if4s-up-s', ['..N..', '.NNN.', 'NNNNn']);
export const upM = spr('if4s-up-m', ['..N..', '.NNN.', 'NNNNn', '.NNn.']);
export const downM = spr('if4s-down-m', ['.44g.', '4444g', '.44g.', '..g..']);
export const upL = spr('if4s-up-l', ['..N..', '.NNN.', 'NNNNn', '.NNn.', '.NNn.', '.NNn.']);
export const downL = spr('if4s-down-l', ['.44g.', '.44g.', '.44g.', '4444g', '.44g.', '..g..']);

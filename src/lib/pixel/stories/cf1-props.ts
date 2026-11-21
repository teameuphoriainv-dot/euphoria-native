/**
 * The props of CF1's story ("Moon Tees grows up"), the first Corporate Finance story: Deon's T-shirt
 * shop on Elm Street makes the three money decisions every company makes. Drawn in the IF4 story style
 * (the shared cast, light from the left, outlines in the deep steps, never K on the dark canvas) but in
 * the Corporate Finance kit's colours: wine wallpaper, walnut wood and brass (scenes/cf-kit.ts), so the
 * story reads as part of this course while the people stay the people of every other story.
 *
 * ONE PALETTE, CF1_PALETTE. The cast is drawn on STORY_PALETTE, and the cf kit's own CF_PALETTE gives
 * different colours to six of its keys (h, A, a, V, v, c), which ifCompose refuses (two stamps, one key,
 * two colours). So the kit's wine, walnut shadow, cast shadow and glass tones get keys of their own here,
 * with the same hex values as the kit, and the kit's walnut panel (#4A2E1F) is drawn with STORY_PALETTE's
 * `a` (#4A2C19), one step away. Every sprite here carries CF1_PALETTE, a superset of STORY_PALETTE, so it
 * stamps beside the cast without a clash.
 *
 * REUSED FROM IF4, ON PURPOSE: the Moon Tees printer, its dashed outline, the order boxes, the teal loan
 * paper and the orchid piece card with the gold crescent. A learner who met them in Investing
 * Fundamentals sees the same shop's same things; one who did not loses nothing.
 * The decisions' three signs are the cf kit's own (green sprout, blue bank, gold coin and arrow), the
 * pictures on the three doors of this lesson's opener, so the board in the story is the opener's idea.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { cfSignFinance, cfSignInvest, cfSignReturn } from '../scenes/cf-kit';
import { ifCoin } from '../scenes/if-kit';
import { box, grid, put, rowsOf, stampRows, STORY_PALETTE } from './if1-props';
import { note, orders, piece, printerGhost, printerNew } from './if4-props';

/*
 * The cf kit's tones under keys STORY_PALETTE does not use. Values are the kit's (CF_PALETTE) except the
 * three glow steps, which are the wine wall lit by a lamp: each a step lighter and warmer, so a pool of
 * light on the wallpaper reads as light, not as a stain, and the cast's dark hair keeps an edge on it.
 */
export const CF1_PALETTE: Record<string, string> = {
  ...STORY_PALETTE,
  '6': '#3B1C2A', // wine wall (CF V)
  '7': '#2A1420', // wine stripe (CF v)
  '8': '#4F2538', // wine, lamplit
  '#': '#66304A', // wine, close to the lamp
  '9': '#2B1C17', // walnut shadow (CF a)
  '0': '#110E17', // cast shadow (CF Z)
  Y: '#1C2645', // glass (CF c)
  Z: '#2A3A66', // glass sheen (CF C)
  '+': '#41598F', // glass catching a street lamp
};

export const cspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'cf', 'story'],
  palette: CF1_PALETTE,
  rows,
  ...extra,
});

/** A sprite with another id (one actor per id on stage, so a second coin is its own sprite). */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id });

/* ── the cast: the shared friends and pixel Atlas (./cast) ─────────────────────────────────────── */

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── Moon Tees' things, from IF4 ───────────────────────────────────────────────────────────────── */

/** The printer (12x8): white, a gold crescent on its screen, a teal ready light. Printer 2 in the story. */
export const printer2 = as(printerNew, 'cf1s-printer-2');
/** The same printer on the board's ledge, for the Invest plaque. */
export const printerBoard = as(printerNew, 'cf1s-printer-board');
/** The printer Moon Tees could buy: a dashed grey outline. */
export const printerShade = as(printerGhost, 'cf1s-printer-ghost');
export const orderBoxes = as(orders, 'cf1s-orders');
/** Sriyan's loan paper (5x6, teal band) and Sid's piece of Moon Tees (5x6, orchid, gold crescent). */
export const loanNote = as(note, 'cf1s-note');
export const pieceCard = as(piece, 'cf1s-piece');
export const noteBoard = as(note, 'cf1s-note-board');
export const pieceBoard = as(piece, 'cf1s-piece-board');

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** A friend's money as one big coin, 6x6: IF4's coin (one coin is one sum, never a count). */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
export const coinA = cspr('cf1s-coin-a', COIN);
export const coinB = cspr('cf1s-coin-b', COIN);
/*
 * The coin carried in a walking hand (story beat 3). StoryStage shows `${actor}-walk` frames while a
 * walking cue runs, so the coin keeps the walk clock and arrival bob of the hand carrying it.
 */
export const coinAWalk = cspr('cf1s-coin-a-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });
export const coinBWalk = cspr('cf1s-coin-b-walk', COIN, { frames: [COIN, COIN], frameMs: 150 });
/** The cash paid to Sid, an owner: the kit's small coin, 4x4. */
export const coinOwn: PixelSprite = { ...ifCoin, id: 'cf1s-coin-own', name: 'cf1s-coin-own' };
/** The coin on the board's ledge, under the Return plaque: the big coin. */
export const coinBoard = cspr('cf1s-coin-board', COIN);

/**
 * Extra cash kept on the counter, 8x6: two banded bundles of notes, the cf kit's bundle (cfCashBundle),
 * the top one set a pixel right so the pile has depth; lit on top, deep green below.
 */
export const cash = cspr('cf1s-cash', ['.mmmwmmm', '.NNNwNNn', '.nnnxnnn', 'mmmwmmm.', 'NNNwNNn.', 'nnnxnnn.']);

/**
 * The bills (7x9): a walnut clipboard with a steel clip, a lined page and an amber due mark at its foot
 * (amber, never red: CONSTITUTION 5 colours). Rent and ink, waiting to be paid. Lit on its left edge.
 */
export const bills = cspr('cf1s-bills', ['..XxX..', 'hAXXXAa', 'hwwwwxa', 'hwDDDxa', 'hwwwwxa', 'hwDDwxa', 'hwwww4a', 'hwwwwxa', 'aaaaaaa']);

/* ── the three signs, from the cf kit (the opener's three doors) ───────────────────────────────── */

export const signInvest = as(cfSignInvest, 'cf1s-sign-invest');
export const signRaise = as(cfSignFinance, 'cf1s-sign-raise');
export const signReturn = as(cfSignReturn, 'cf1s-sign-return');

/* ── practice props ───────────────────────────────────────────────────────────────────────────── */

/**
 * The delivery bike Moon Tees buys with a bank loan (screen 8), 21x12, facing right: two spoked wheels with
 * lit rims, a teal frame, a walnut seat, black bars, and a crate on the front rack stamped with the Moon
 * Tees crescent. It is the thing bought, so it is that screen's tempting wrong answer.
 */
export const bike = cspr('cf1s-bike', (() => {
  const g = grid(21, 12);
  const line = (x0: number, y0: number, x1: number, y1: number, c: string) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= n; i++) put(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  };
  for (const cx of [4, 16]) {
    for (let y = 0; y < 12; y++) for (let x = cx - 4; x <= cx + 4; x++) {
      const d = Math.hypot(x - cx, y - 7.5);
      if (d > 2.9 && d < 4.1) put(g, x, y, x - cx + (y - 7.5) < 0 ? 'x' : 'X');
    }
    line(cx - 2, 8, cx + 2, 8, 'D');
    line(cx, 6, cx, 10, 'D');
    put(g, cx, 8, 'X');
  }
  line(4, 8, 9, 9, 't');
  line(9, 9, 7, 3, 'T');
  line(7, 4, 13, 4, 'T');
  line(13, 5, 10, 8, 't');
  line(7, 4, 4, 8, 't');
  line(13, 3, 16, 8, 'D');
  box(g, 5, 2, 4, 1, 'A');
  put(g, 8, 2, 'a');
  box(g, 12, 2, 2, 1, 'D');
  // The crate on the front rack, lit on its top and left, the gold crescent on its side.
  box(g, 14, 0, 6, 5, 'A');
  box(g, 14, 0, 6, 1, 'h');
  box(g, 14, 0, 1, 5, 'h');
  box(g, 19, 1, 1, 4, 'a');
  box(g, 15, 4, 4, 1, 'a');
  stampRows(g, ['.y', 'yG', '.y'], 16, 1);
  put(g, 9, 9, 'D');
  put(g, 10, 10, 'X');
  return rowsOf(g);
})());

/**
 * A shirt press (a heat press, 10x9), the thing Moon Tees might borrow for on screen 9: a grey top plate on a
 * hinge arm, a white shirt on the teal bottom plate, a post and a foot.
 */
export const press = cspr('cf1s-press', ['.xxxxxxxX.', 'xXXXXXXXXD', '.DDDDDDDXD', '........XD', 'wwwwwwwwXD', 'TTTTTTTTtD', '....XD....', '....XD....', '..xXXXXD..']);

/**
 * A stack of folded Moon Tees shirts, 9x7: a white one on top showing its collar and the gold crescent, then a
 * teal and an orchid one, each lit on top and shaded on its right edge.
 */
export const shirts = cspr('cf1s-shirts', ['.wwwDwwx.', 'wwwyGwwwx', 'xxxxxxxxX', 'TTTTTTTTt', 'ttttttttt', 'qqqqqqqqP', 'PPPPPPPPp']);

/* ── effects: empty stills, so nothing is left once they play ──────────────────────────────────── */

/** IF4's glint (5 frames, 650ms): light on a thing that just arrived. */
export { glint } from './if4-props';

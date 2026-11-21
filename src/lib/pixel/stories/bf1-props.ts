/**
 * The props of BF1's story ("Only 2 left!"), the first Behavioral Finance story: one evening at Moon Tees, a
 * sale sign, a fast choice, a slow one, and a $10 bill found and then lost. Drawn in the IF4 story style (the
 * shared cast, light from the left, outlines in the deep steps, never K on the dark canvas) in the Behavioral
 * Finance kit's colours: its pink and gold for fast thinking, its lettering (bfText) and its heart.
 *
 * ONE PALETTE, BF1_PALETTE. Moon Tees is CF1's shop (cf1-places.ts), drawn on CF1_PALETTE, so every sprite
 * here carries CF1_PALETTE plus four keys of its own: the notebook's paper and ruling, and the BF fairground's
 * two night tones under new keys, because the kit's own `V` and `J` already mean the shop's glass and Deon's
 * skin here, and ifCompose refuses a key with two colours.
 *
 * REUSED ON PURPOSE: Sriyan's notebook is BS1's (the notebook he writes his notes in), the coin is IF4's one
 * big coin, the glint IF4's, the heart the BF kit's own like. A learner who met them before sees the same
 * things; one who did not loses nothing.
 *
 * NUMBERS ON ART: one. "Only 2 left!", "$10" and every other figure is a crisp label on the card. The only
 * letters drawn are BUY and the countdown's "5:00" on the phone (the kit's 3x5 hand; the same time the
 * lesson's words give) and the sale card's "!".
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { bfHeart } from '../scenes/bf-kit-c';
import { CF1_PALETTE } from './cf1-props';
import { notebook as bs1Notebook } from './bs1-props';
import { coinA, glint as if4Glint } from './if4-props';

export const BF1_PALETTE: Record<string, string> = {
  ...CF1_PALETTE,
  '=': '#D9D0C1', // notebook paper, lamplit
  '-': '#B9AE9C', // paper in shade, the ruled lines
  '%': '#16132B', // the BF fairground's night (its V)
  '&': '#1D1834', // the glow behind the midway (its J)
};

export const bspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'bf', 'story'],
  palette: BF1_PALETTE,
  rows,
  ...extra,
});

/** A sprite with another id (one actor per id on stage, so a second tee is its own sprite). */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id, palette: BF1_PALETTE });

/* ── the cast (shared, ./cast) ──────────────────────────────────────────────────────────────────── */

export { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── the sale: two glow tees and a red card ─────────────────────────────────────────────────────── */

/**
 * A Moon Tees glow tee, 8x8, hung on the wall beside Deon by a small brass hanger tab: mint, lit on its left, a
 * deep green hem and right edge so the shape holds on the wine wall, a small white and gold moon on the chest.
 * Without the tab the first render read as two tees floating on the wall (2026-10-28); Sid takes it, tab and all.
 */
const TEE_GLOW = ['...yO...', 'mm.nn.Nn', 'mmmNNNNn', '.mWyNNn.', '.mWNNNn.', '.mNNNNn.', '.mNNNNn.', '.nnnnnn.'];
export const teeL = bspr('bf1s-tee-l', TEE_GLOW);
export const teeR = bspr('bf1s-tee-r', TEE_GLOW);

/**
 * The sale card taped to the counter's front, 10x6: red, lit on its top and left, a white "!" (a two-row bar
 * and its dot). Its words are the label under it, "Only 2 left!", never pixels.
 */
export const sale = bspr('bf1s-sale', ['yysssssyyr', 'sRRRWWRRRr', 'sRRRWWRRRr', 'sRRRRRRRRr', 'sRRRWWRRRr', 'rrrrrrrrrr']);

/** Sriyan's notebook: BS1's, the one he writes his notes in. */
export const notebook = as(bs1Notebook, 'bf1s-notebook');

/** Sid's money for the tee: IF4's one big coin (one coin is one payment, never a count). */
export const coin = as(coinA, 'bf1s-coin');

/** IF4's one-shot glint: an empty still, so it leaves nothing behind. */
export const glint = as(if4Glint, 'bf1s-glint');

/* ── fast and slow ──────────────────────────────────────────────────────────────────────────────── */

/**
 * Fast thinking: a hot pink lightning bolt, 7x9, lit on the left of each stroke. Pink is the BF kit's colour
 * for the fast, impulsive side (its mind room's hot pink hemisphere), and it holds over the shelves of the
 * glass case behind Sid's head, where the kit's gold bolt sank into the gold shirts (render, 2026-10-28).
 */
const BOLT = ['....FFf', '...FFf.', '..FFf..', '.WFFFFf', '....Ff.', '...Ff..', '..Ff...', '.Ff....', '.f.....'];
export const boltSid = bspr('bf1s-bolt-sid', BOLT);
export const boltSri = bspr('bf1s-bolt-sri', BOLT);

/** The bolt flashing once over Sid's head as he buys: big, small, gone. An empty still, so it is an effect. */
const BOLT_DIM = BOLT.map((r) => r.replace(/f/g, 'I').replace(/[FW]/g, 'f'));
export const zap = bspr('bf1s-zap', BOLT.map(() => '.......'), {
  frames: [BOLT, BOLT, BOLT_DIM, BOLT, BOLT_DIM, BOLT.map(() => '.......')],
  frameMs: 110,
});

/**
 * Slow thinking: "he'll sleep on it", a thought bubble, 13x10, white with a lavender rim, a gold crescent
 * moon and a small Z inside, two trailing dots down to the left, toward his head.
 */
export const dream = bspr('bf1s-dream', [
  '...xxwwwxx...',
  '..xwwwwwwwwx.',
  '.xwwyywwKKKwx',
  '.xwyGwwwwwKwx',
  '.xwyGwwwwKwwx',
  '.xwwyywwKKKwx',
  '..xwwwwwwwwx.',
  '...xxxxxxxx..',
  '.xw..........',
  'xx...........',
]);

/* ── found and lost ─────────────────────────────────────────────────────────────────────────────── */

/** Deon's forgotten bill, 9x5: a mint note with a deep green rim and an oval in the middle. No digits. */
export const bill = bspr('bf1s-bill', ['nnnnnnnnn', 'nmmmNmmmn', 'nmmNnNmmn', 'nmmmNmmmn', 'nnnnnnnnn']);
/** The same bill gone: a dashed grey outline where it lay. */
export const billGhost = bspr('bf1s-bill-ghost', ['X.X.X.X.X', '.........', 'X.......X', '.........', 'X.X.X.X.X']);

/**
 * The gust that takes the bill, 18x5: three streaks of wind, bright at their front (W) and fading to a tail (x),
 * that sweep left to right once over the counter and are gone. An empty still, so it is an effect (light on a
 * thing) and leaves nothing behind. Without it the bill only faded, and the turning point's cause was easy to
 * miss (review, 2026-10-29); a first gust of 3 to 4 pixel grey dashes was lost on the wine wall (render pass 2).
 */
const GUST_W = 18;
const GUST_EMPTY = Array.from({ length: 5 }, () => '.'.repeat(GUST_W));
/** One streak, `len` long from `x0`: a pale tail, a white body, its leading pixel brightest (the wind's front). */
const streak = (x0: number, len: number) =>
  Array.from({ length: GUST_W }, (_, x) => {
    if (x < x0 || x >= x0 + len) return '.';
    if (x === x0 + len - 1) return 'W';
    return x - x0 < 2 ? 'x' : 'w';
  }).join('');
const GUST_FRAMES = [0, 3, 6, 9, 12].map((dx) => [streak(dx, 6), GUST_EMPTY[1] ?? '', streak(dx, 5), GUST_EMPTY[3] ?? '', streak(dx + 1, 4)]);
export const gust = bspr('bf1s-gust', GUST_EMPTY, { frames: [...GUST_FRAMES, GUST_EMPTY], frameMs: 90 });

/** Finding it: the BF kit's heart, small on purpose. */
export const heart: PixelSprite = { ...bfHeart, id: 'bf1s-heart', name: 'bf1s-heart' };

/**
 * Losing it: a storm cloud over Deon, 20x14, far bigger than the heart (7x6). A grey cloud lit on its upper
 * left lobes, a dark belly, three rows of rain under it that fall in three frames.
 *
 * It rolls in IN FRONT OF the shop's round moon sign and hides it whole, chains and all (check, 2026-10-29:
 * the 18x9 cloud covered all but the sign's top row and its two chains, so it read as a cloud-shaped sign
 * hanging on chains). Placed at the lesson's CLOUD (29, 5), its body covers the sign (x 33..42, rows 7..15)
 * and both chains (x 35 and 40, rows 5..6): every pixel over them is opaque. The rain falls on columns 33 to
 * 44, clear of both brass lamps, and stops three rows above Deon's hair (row 22).
 */
const CLOUD = [
  '.....DDDD..DDDD.....',
  '....DxxxxDDxxxxD....',
  '..DDxxXXXxxxXXXxDD..',
  '.DxxXXXXXXXXXXXXXxD.',
  'DxXXXXXXXXXXXXXXXXXD',
  'DxXXXXXXXXXXXXXXXXXD',
  'DXXXXXXXXXXXXXXXXXXD',
  'DXXXXXXXXXXXXXXXXXXD',
  'DkXXXXXXXXXXXXXXXXkD',
  '.DkkkkkkkkkkkkkkkkD.',
  '..DDDDDDDDDDDDDDDD..',
];
const CLOUD_W = 20;
const rain = (shift: number) =>
  Array.from({ length: 3 }, (_, y) => Array.from({ length: CLOUD_W }, (__, x) => ((x + 2 * ((y + shift) % 3)) % 4 === 1 && x > 3 && x < 16 ? (y === 2 ? 'b' : 'B') : '.')).join(''));
export const cloud = bspr('bf1s-cloud', [...CLOUD, ...rain(0)], {
  frames: [[...CLOUD, ...rain(0)], [...CLOUD, ...rain(1)], [...CLOUD, ...rain(2)]],
  frameMs: 160,
});

/* ── the counter close-up (screen 5) ────────────────────────────────────────────────────────────── */

/**
 * A glow tee up close on its hanger, 13x14: the hook curls over the gold rail (row 2 is the hanger's bar, on
 * the rail), then the wall tee's shape and colours at about twice the size, symmetric, lit on its left half.
 */
const BIG_TEE = [
  '......OO.....',
  '.......O.....',
  '...OOOOOOO...',
  '..mmmm.NNNn..',
  '.mmmmmmNNNNn.',
  'mmmmmmNNNNNNn',
  'mmmmmNNNNNNNn',
  '.nmmmNNNNNNn.',
  '..mWyNNNNNn..',
  '..mWyNNNNNn..',
  '..mWNNNNNNn..',
  '..mNNNNNNNn..',
  '..mNNNNNNNn..',
  '..nnnnnnnnn..',
];
export const bigTeeA = bspr('bf1s-big-tee-a', BIG_TEE);
export const bigTeeB = bspr('bf1s-big-tee-b', BIG_TEE);

/**
 * The sale card up close, 15x17, on a little walnut stand: red, lit top and left, gold tape at its corners, a
 * big white "!" (a 3-wide bar, a gap, its dot).
 */
export const bigSale = bspr('bf1s-big-sale', [
  'yy...........yy',
  'yyssssssssssyyr',
  'sRRRRRRRRRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRRWRRRRRRr',
  'sRRRRRRRRRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRWWWRRRRRr',
  'sRRRRRRRRRRRRRr',
  'rrrrrrrrrrrrrrr',
  '.....hAAAa.....',
  '......hAa......',
  '.....hAAAa.....',
  '....aaaaaaa....',
]);

/* ── the notebook close-up (screens 4 and 6) ────────────────────────────────────────────────────── */

/**
 * The puzzle's bat, sketched in pencil, 16x16, on a diagonal: a round knob at the lower left, a thin handle,
 * a barrel that swells to a rounded end at the upper right. Pencil outline (D), grey fill (x), a lit stroke
 * along the barrel's upper left (w), shade on its lower right (X). The first draft (a 3-wide line of even
 * width, 2026-10-28) read as a quill at 3x; the swelling barrel and the knob are what say "bat".
 */
const BAT_N = 16;
const batRows: string[] = (() => {
  // The bat's spine runs from the knob (1.6, 14.4) to the barrel's end (13.6, 2.4); its radius grows along it.
  const [ax, ay, bx, by] = [2.2, 13.8, 13.0, 3.0];
  const radius = (t: number) => (t < 0.12 ? 1.25 : 0.75 + 1.65 * Math.max(0, (t - 0.35) / 0.65) ** 1.3);
  const inside = (x: number, y: number) => {
    const [dx, dy] = [bx - ax, by - ay];
    const len2 = dx * dx + dy * dy;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len2));
    const [px, py] = [ax + t * dx, ay + t * dy];
    return Math.hypot(x - px, y - py) <= radius(t);
  };
  const fill = Array.from({ length: BAT_N }, (_, y) => Array.from({ length: BAT_N }, (__, x) => inside(x + 0.5, y + 0.5)));
  const at = (x: number, y: number) => fill[y]?.[x] ?? false;
  return fill.map((row, y) =>
    row
      .map((on, x) => {
        if (on) {
          // Lit where the pixel above-left is empty (light from the upper left), shaded where below-right is.
          if (!at(x - 1, y - 1) && (at(x + 1, y + 1) || at(x, y + 1))) return 'w';
          if (!at(x + 1, y + 1)) return 'X';
          return 'x';
        }
        // The pencil outline: any empty pixel touching the bat on a side.
        return at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1) ? 'D' : '.';
      })
      .join(''),
  );
})();
export const batSketch = bspr('bf1s-bat', batRows);
/** The puzzle written out on the left page: four lines of pencil scribble and a question mark (the kit's hand). */
export const scribble = bspr('bf1s-scribble', [
  'XX.XXX.XX.XXXX.XXX.',
  '...................',
  '...................',
  '...................',
  'XXX.XX.XXXX.XX.XXX.',
  '...................',
  '...................',
  '...................',
  'XX.XXXX.XXX.XXX....',
  '...................',
  '...................',
  '................DD.',
  'XXXX.XX.XXX.......D',
  '.................D.',
  '...................',
  '.................D.',
]);
/**
 * The puzzle's ball, 9x9 (6x6 was too small to read at 3x): white, lit on its upper left, shaded on its lower
 * right, with a baseball's two red seams bowing toward each other, ")(".
 */
export const ballSketch = bspr('bf1s-ball', [
  '...DDD...',
  '.DDwwwDD.',
  'DWrwwwrxD',
  'DwwrwrwxD',
  'DwwrwrwxD',
  'DwwrwrwxD',
  'DwrwwwrxD',
  '.DDxxxDD.',
  '...DDD...',
]);

/**
 * How big each feeling was, drawn on the page from the notebook's spine: a bar and a face at its end. Green
 * and short for finding (10 px), red and twice as long for losing (20 px): "about twice", Kahneman's factor of
 * about 2 to 2.5, rounded down, never past what the words say. They fade in and never grow (AGENTS.md).
 */
const SMILE = ['..yyy..', '.yyyyy.', 'yyKyKyy', 'yyyyyyy', 'yKyyyKy', '.yKKKy.', '..GGG..'];
const FROWN = ['..xxx..', '.xxxxx.', 'xxKxKxx', 'xxxxxxx', 'xxKKKxx', '.KxxxK.', '..XXX..'];
const bar = (len: number, lit: string, mid: string, deep: string, face: string[]) =>
  face.map((faceRow, y) => {
    const fill = y === 0 || y === 6 ? '.'.repeat(len) : y === 1 ? lit.repeat(len - 1) + deep : y === 5 ? deep.repeat(len) : mid.repeat(len - 1) + deep;
    return `${fill}.${faceRow}`;
  });
export const barFound = bspr('bf1s-bar-found', bar(10, 'm', 'N', 'n', SMILE));
export const barLost = bspr('bf1s-bar-lost', bar(20, 's', 'R', 'r', FROWN));

/** A coin sketched on the left page for the coin flip, 7x7, gold, lit upper left. */
export const coinSketch = bspr('bf1s-coin-sketch', ['..OOO..', '.OyyGO.', 'OyyGGgO', 'OyGGGgO', 'OGGGggO', '.OGggO.', '..OOO..']);

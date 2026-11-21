/**
 * The props of WM1's story ("Is Sid rich?"), drawn in the shared story style: light from the upper left,
 * outlines in the deep steps (never a K outline on the dark canvas; K and k are fills only), keys from
 * WM1_PALETTE. wm1-places.ts draws the places and wm1-story.ts composes both into frames and stills.
 *
 * ONE PALETTE, WM1_PALETTE: CF1_PALETTE (a superset of STORY_PALETTE, so the shared cast stamps beside
 * everything here, and so is the imported Moon Tees shop) plus the Wealth Management kit's night
 * foliage under keys of its own (the kit's `h` and `H` mean wood in STORY_PALETTE, which ifCompose
 * refuses), and the notebook's paper in BF1's two tones, so Sriyan's notebook pages look the same in
 * every pathway that opens them.
 *
 * REUSED ON PURPOSE, so a learner who met them elsewhere sees the same things: the cast (./cast), Sid's
 * blue bike and headphones (PF1), Sriyan's teal notebook (BS1), the friends' gold coin and its small
 * edge-on twin (IF4). A learner who never met them loses nothing.
 *
 * GEOMETRY THE LESSON DATA RELIES ON (wm1.ts plays it; story-motion-pin checks it):
 *   sriyan, sid  the shared cast's: Sriyan's held thing rests at (x + 14, y + 10), Sid's 6-wide at (x - 6, y + 10).
 *   bike         16x10, its tires on its bottom row: at y 34 it stands on the floor line (row 44).
 *   page icons   each sits on one of the notebook's ruled lines (wm1-places.ts PAGE slots).
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card or words in the caption.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { CF1_PALETTE } from './cf1-props';
import { notebook as bs1Notebook } from './bs1-props';
import { glint as if1Glint } from './if1-props';
import { bike as pf1Bike, headphones as pf1Phones } from './pf1-props';

export { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';

export const WM1_PALETTE: Record<string, string> = {
  ...CF1_PALETTE,
  '<': '#16261F', // the WM kit's night foliage (its h)
  '>': '#24493B', // foliage catching the lamp (its H)
  '=': '#D9D0C1', // notebook paper, lamplit (BF1's)
  '-': '#B9AE9C', // paper in shade, the ruled lines (BF1's)
  '^': '#ECE6DA', // paper nearest the lamp
  ':': '#0B3A36', // the notebook's teal cover in shadow
  ';': '#3A2346', // dusk sky, high
  '!': '#5C2F52', // dusk sky, low
  '?': '#8A3F4E', // dusk sky at the rooftops
  '*': '#A9564C', // the last of the sunset, behind the rooftops
};

export const wspr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'wm', 'story'],
  palette: WM1_PALETTE,
  rows,
  ...extra,
});

/** A sprite under another id (one actor per id on stage), on this palette. */
const as = (sprite: PixelSprite, id: string): PixelSprite => ({ ...sprite, id, name: id, palette: WM1_PALETTE });

/** The WM kit's own inks moved to WM1_PALETTE's keys (h, H, z), so its oak and hedges stamp with the cast. */
const KIT_INK: Readonly<Record<string, string>> = { h: '<', H: '>', z: '0' };
export function wmInk(sprite: PixelSprite, id: string): PixelSprite {
  const paint = (rows: string[]) => rows.map((row) => [...row].map((ch) => KIT_INK[ch] ?? ch).join(''));
  return { ...sprite, id, name: id, palette: WM1_PALETTE, rows: paint(sprite.rows), ...(sprite.frames ? { frames: sprite.frames.map(paint) } : {}) };
}

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** One sum of money as one big coin, 6x6: IF4's coin, the one the friends hand each other. */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
/** Sid's pay in the shop; his cash on the page; each friend's pay in the park; the insurer's payout. */
export const coinPay = wspr('wm1s-coin-pay', COIN);
export const cash = wspr('wm1s-cash', COIN);
export const coinSri = wspr('wm1s-coin-sri', COIN);
export const coinSid = wspr('wm1s-coin-sid', COIN);
export const payout = wspr('wm1s-payout', COIN);
/** A month's premium, 4x4: a small coin, smaller than the payout, so the two sizes say "a little in, more back". */
export const premium = wspr('wm1s-premium', ['.OO.', 'OyGO', 'OGgO', '.OO.']);

/** A week's savings in the jar: IF4's small coin seen edge on, 6x2, so four stack into a pile you can count. */
const EDGE = ['.yyGg.', 'OGggOO'];
export const save1 = wspr('wm1s-save-1', EDGE);
export const save2 = wspr('wm1s-save-2', EDGE);
export const save3 = wspr('wm1s-save-3', EDGE);
export const save4 = wspr('wm1s-save-4', EDGE);

/**
 * What invested money can do: a green arrow up and an amber one down (never red), 7x9 each, the same
 * shape flipped, so neither looks likelier. PF1's carets are the same idea at 5x4, too small to read at
 * 4x beside a jar (review, 2026-10-29), so these add a shaft and a lit left edge, outlined in the deep step.
 */
const ARROW_UP = ['...n...', '..nmn..', '.nmNNn.', 'nmNNNNn', 'nnmNnnn', '..mNn..', '..mNn..', '..mNn..', '..nnn..'];
const AMBER: Readonly<Record<string, string>> = { n: 'g', m: '5', N: '4' };
export const arrowUp = wspr('wm1s-arrow-up', ARROW_UP);
export const arrowDown = wspr('wm1s-arrow-down', [...ARROW_UP].reverse().map((row) => [...row].map((ch) => AMBER[ch] ?? ch).join('')));

/* ── Sid's things, and Sriyan's notebook ───────────────────────────────────────────────────────── */

/** Sid's blue bike, 16x10, PF1's: the same bike wherever Sid is. */
export const bike = as(pf1Bike, 'wm1s-bike');
/**
 * The bike once it is gone: the same bike's pixels, every other one, in grey, so the spot reads as "a bike
 * was here" (wheels, frame, bars) on the cream page. Same 16x10 box: one bike
 * crossfading into its ghost, never two bikes.
 */
const ghostOf = (ink: string) => pf1Bike.rows.map((row, y) => [...row].map((ch, x) => (ch !== '.' && (x + y) % 2 === 0 ? ink : '.')).join(''));
export const bikeGone = wspr('wm1s-bike-gone', ghostOf('X'));
/**
 * The same outline in near-white, for the park gate at night: grey dashes vanished into the gate's grey
 * stone wall (review, 2026-10-29), white ones read on the stone and on the dark hedge alike.
 */
export const bikeGoneNight = wspr('wm1s-bike-gone-night', ghostOf('w'));
/**
 * Sid's headphones, PF1's shape and blue cups, with the band in grey: drawn on the notebook's cream page,
 * PF1's white band would vanish into the paper.
 */
export const phones = wspr('wm1s-phones', pf1Phones.rows.map((row, y) => (y < 3 ? row.replace(/w/g, 'X').replace(/x/g, 'D') : row)));
/** Sriyan's notebook, BS1's teal one: the notebook he writes everything down in. */
export const notebook = as(bs1Notebook, 'wm1s-notebook');

/**
 * What Sid owes, as a note on the page, 9x11: a teal sticky slip (teal is lending, as in IF4: the money
 * is Sriyan's), lit on its top and left, two lines of writing and a small coin drawn on it.
 */
export const debt = wspr('wm1s-debt', [
  'TTTTTTTTt',
  'TmmmmmmTt',
  'TTTTTTTTt',
  'TwwwwwTTt',
  'TTTTTTTTt',
  'TwwwTTTTt',
  'TTTTTTTTt',
  'TTTTTyGTt',
  'TTTTTGgTt',
  'TTTTTTTTt',
  'ttttttttt',
]);

/* ── where Sriyan's savings sit (the spread out page) ──────────────────────────────────────────── */

/** A bank, 9x9: a pediment, three columns lit on the left, a gold door, a step. */
export const placeBank = wspr('wm1s-place-bank', [
  '....X....',
  '..XxwxX..',
  'XxwwwwwxX',
  'DDDDDDDDD',
  '.wD.w.wD.',
  '.wD.yD.D.',
  '.wD.GD.D.',
  'XXXXXXXXX',
  'DDDDDDDDD',
]);
/** A piece of a company, 7x9: an orchid card stamped with a gold star (not Moon Tees' crescent). */
export const placeCard = wspr('wm1s-place-card', [
  'qqqqqqP',
  'qQQqqPP',
  'qqqyqPP',
  'qqyGgPP',
  'qyGGGgP',
  'qqgGgPP',
  'qqqgqPP',
  'qqPPPPp',
  'PPPPppE',
]);
/**
 * The same card when it has dropped to nothing: its outline dashed in grey, the shape of the card with
 * nothing in it. Corners alone read as a stray mark on the cream page (review, 2026-10-29).
 */
export const placeCardGone = wspr('wm1s-place-card-gone', [
  'XX.X.XX',
  'X.....X',
  '.......',
  'X.....X',
  '.......',
  'X.....X',
  '.......',
  'X.....X',
  'XX.X.XX',
]);
/** A loan to someone, 7x9: a cream paper under a teal band with lines of writing. */
export const placeNote = wspr('wm1s-place-note', [
  'TTTTTTt',
  'TTTTTTt',
  'wwwwwwx',
  'wDDDDwx',
  'wwwwwwx',
  'wDDDwwx',
  'wwwwwwx',
  'wDDDDwx',
  'xxxxxxx',
]);

/* ── Lena's page (practice) ────────────────────────────────────────────────────────────────────── */

/** A phone, 6x9: a dark screen with a sheen, lit on its left edge, a home bar. */
export const phone = wspr('wm1s-phone', [
  '.xxxX.',
  'xkkkkX',
  'xkBkkX',
  'xkkBkX',
  'xkkkkX',
  'xkkkkX',
  'xkkkkX',
  'xXwXXX',
  '.XXXX.',
]);

/* ── the insurer ───────────────────────────────────────────────────────────────────────────────── */

/**
 * The insurer, as a seal, 9x10: the WM kit's protect shield (the frieze mark) drawn larger, gold with a
 * centre rib, lit from the upper left, on a deep-gold edge. The caption and a label say what it is.
 */
export const seal = wspr('wm1s-seal', [
  'OyyyGGGgO',
  'OyGGOGGgO',
  'OyGGOGggO',
  'OyGGOGggO',
  '.OGGOGgO.',
  '.OGGOggO.',
  '..OGOgO..',
  '..OGOgO..',
  '...OgO...',
  '....O....',
]);

/* ── the five jobs: the frieze medallions, lit ─────────────────────────────────────────────────── */

/*
 * A medallion, 12x12: a gold ring (deep gold rim, lit on its upper left, shaded lower right) round a dark
 * face, and the job's mark in bright gold: the WM kit's five frieze marks (coin, jar, rising arrow, shield,
 * key) redrawn at about twice their 7x5, so each reads at 3x. The frame draws the same five unlit
 * (MEDALLION_DIM), so a lit one lands exactly on its own place and the change is light, not a new thing.
 */
export const MEDALLIONS = {
  earn: [
    '...OOOOOO...',
    '..OyyGGGgO..',
    '.OyOkkkkOgO.',
    'OyOkyyGGkOgO',
    'OGkyGGGGgkgO',
    'OGkGGOOGgkgO',
    'OGkGGOOGgkgO',
    'OGkgGGGggkgO',
    'OgOkggggkOgO',
    '.OgOkkkkOgO.',
    '..OggggggO..',
    '...OOOOOO...',
  ],
  save: [
    '...OOOOOO...',
    '..OyyGGGgO..',
    '.OyOkkkkOgO.',
    'OyOkOOOOkOgO',
    'OGkkkyGkkkgO',
    'OGkkyGGGgkgO',
    'OGkkGGGggkgO',
    'OGkkGGgggkgO',
    'OgOkggggkOgO',
    '.OgOkkkkOgO.',
    '..OggggggO..',
    '...OOOOOO...',
  ],
  invest: [
    '...OOOOOO...',
    '..OyyGGGgO..',
    '.OyOkkkkOgO.',
    'OyOkkyGGGOgO',
    'OGkkkkkGGkgO',
    'OGkkkkGGgkgO',
    'OGkkkGGkgkgO',
    'OGkkGGkkkkgO',
    'OgOyGkkkkOgO',
    '.OgOkkkkOgO.',
    '..OggggggO..',
    '...OOOOOO...',
  ],
  protect: [
    '...OOOOOO...',
    '..OyyGGGgO..',
    '.OyOkkkkOgO.',
    'OyOyyGGggOgO',
    'OGkyGGOGgkgO',
    'OGkyGGOGgkgO',
    'OGkkGGOggkgO',
    'OGkkkGOgkkgO',
    'OgOkkkgkkOgO',
    '.OgOkkkkOgO.',
    '..OggggggO..',
    '...OOOOOO...',
  ],
  transfer: [
    '...OOOOOO...',
    '..OyyGGGgO..',
    '.OyOkkkkOgO.',
    'OyOkkkkkkOgO',
    'OGkyGgkkkkgO',
    'OGkGkGGGGGgO',
    'OGkyGgkGkGgO',
    'OGkkkkkgkkgO',
    'OgOkkkkkkOgO',
    '.OgOkkkkOgO.',
    '..OggggggO..',
    '...OOOOOO...',
  ],
} as const;
/** The same medallion unlit, in the frame: the gold steps cooled to the marble's greys. */
export const MEDALLION_DIM = (rows: readonly string[]): string[] =>
  rows.map((row) => row.replace(/y/g, 'x').replace(/G/g, 'X').replace(/[gO]/g, 'D'));
export const medEarn = wspr('wm1s-med-earn', [...MEDALLIONS.earn]);
export const medSave = wspr('wm1s-med-save', [...MEDALLIONS.save]);
export const medInvest = wspr('wm1s-med-invest', [...MEDALLIONS.invest]);
export const medProtect = wspr('wm1s-med-protect', [...MEDALLIONS.protect]);
export const medTransfer = wspr('wm1s-med-transfer', [...MEDALLIONS.transfer]);

/* ── effects (empty stills: light on a thing, never left behind) ───────────────────────────────── */

/** A one-shot glint, IF1's. */
export const glint: PixelSprite = { ...if1Glint, id: 'wm1s-glint', name: 'wm1s-glint' };
/*
 * A puff the size of what vanishes, 16x10 (the bike's own box): a small cloud that opens into a ring, then
 * wisps at the edges, then gone. The 7x5 puff it replaces was half the bike's width and the turning point of
 * the story played too quietly to notice (review, 2026-10-29). Two inks: grey on the cream page, where white
 * would vanish, and white at the gate at night, where grey would.
 */
const POOF_FRAMES = [
  ['................', '................', '.......xx.......', '......xwwx......', '.....xwwwwx.....', '.....xwwwwx.....', '......xwwx......', '.......xx.......', '................', '................'],
  ['................', '......x..x......', '....x.wwww.x....', '...xwwxwwxwwx...', '..xww......wwx..', '..xww......wwx..', '...xwwxwwxwwx...', '....x.wwww.x....', '......x..x......', '................'],
  ['..x....xx....x..', '.x..w......w..x.', 'x..w........w..x', '.w............w.', 'w..............w', 'w..............w', '.w............w.', 'x..w........w..x', '.x..w......w..x.', '..x....xx....x..'],
  ['x..............x', '................', '.x............x.', '................', '................', '................', '................', '.x............x.', '................', 'x..............x'],
];
const EMPTY_16x10 = Array.from({ length: 10 }, () => '................');
const poofIn = (id: string, ink: Readonly<Record<string, string>>): PixelSprite =>
  wspr(id, EMPTY_16x10, { frames: POOF_FRAMES.map((f) => f.map((row) => [...row].map((ch) => ink[ch] ?? ch).join(''))), frameMs: 120 });
/** A small puff, 7x5, for a small thing (a card on the page): four wisps opening outward, then gone, in grey. */
export const puff = wspr('wm1s-puff', ['.......', '.......', '.......', '.......', '.......'], {
  frames: [
    ['.......', '..D.D..', '...X...', '..D.D..', '.......'],
    ['.D...D.', '..D.D..', '.......', '..D.D..', '.D...D.'],
    ['D.....D', '.X...X.', '.......', '.X...X.', 'D.....D'],
    ['X.....X', '.......', '.......', '.......', 'X.....X'],
  ],
  frameMs: 120,
});
/** On the page: the cloud in the neutral's deep and mid steps. */
export const poof = poofIn('wm1s-poof', { w: 'X', x: 'D' });
/** At the gate at night: the cloud in white and pale grey. */
export const poofNight = poofIn('wm1s-poof-night', {});

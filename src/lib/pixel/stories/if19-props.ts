/**
 * The props of IF19's story ("Deon's hot stock"), drawn in the IF4 story style: STORY_PALETTE keys,
 * light from the left, outlines in the deep steps (O gold, E orchid, D neutral), never K on the dark
 * canvas (K is interior detail only). if19-places.ts draws the places and if19-story.ts composes both
 * into frames and stills.
 *
 * THE CAST is the shared one (./cast): Sriyan left, Sid right, Deon drawn INTO the driveway frames,
 * pixel Atlas in the sky. Nothing here redraws them.
 *
 * WHAT EACH PROP SAYS, so a learner can follow the story with the captions off:
 *   coin-20     Deon's Friday $20, IF8's coin (one coin is one sum, never a count).
 *   pile-100    his extra $100, five of IF4's edge-on coins; pile-60, what he sells for, three. The
 *               HEIGHTS are honest: 10 rows to 6 rows is 100 to 60.
 *   skyhop      a piece of Skyhop: IF4's orchid piece card (orchid has meant an owned piece since IF1)
 *               carrying Skyhop's white chevron, the same chevron that lights the shop's sign.
 *   phone       Sid's phone; its frames flash the screen when it buzzes.
 *   brag-*      chat bubbles holding a green arrow slanting up (people bragging about a rise). Their
 *               tails point down and right, toward Sid's phone and toward the climbing chalk line.
 *   fear-*      the same bubble holding an amber arrow slanting down (fear about a drop), tail down
 *               and left, toward the falling chalk line.
 *   think       Sriyan's thought bubble with a question mark: his question.
 *   arrow-down  the big amber sky arrow: the price drop (amber, never red: CONSTITUTION 5 colours).
 *   flip-coin   the coin in the coin flip, heads up with a raised star; its play spins it.
 *   feel-up     how a win FEELS, a small green arrow; feel-down, how a loss feels, twice as tall (the
 *               source's own "about twice"). Feelings, stamped in, never grown like a price.
 *   dot-buy     a gold chalk dot where Deon bought; dot-sell, an amber one where he sold.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label or a caption, never pixels.
 *
 * INK BOXES ARE LOAD-BEARING. story-motion-pin tests contact on each actor's opaque bounding box, and
 * the lesson data (factory/if19 spec, section 3.3) places every prop by these sizes, so a redraw keeps
 * each sprite's size and fills its box the same way: a phone that grew a pixel would touch Sid's hand.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { glint as if1Glint, spr } from './if1-props';

/* ── money ─────────────────────────────────────────────────────────────────────────────────────── */

/** Deon's Friday $20, 6x6: IF8's coin, which is IF4's and IF1's coin (one coin is one sum). */
export const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
export const coin20 = spr('if19s-coin-20', COIN);

/**
 * IF4's edge-on coin (its interest payments), 6x2: a lit rim with rounded ends over a dark edge. The
 * notches at each end part one coin from the next, so a pile's coins can be counted. Every other coin
 * sits a hair to the left (its rim's dark end moves), which keeps a pile from reading as a ruler.
 */
const EDGE_A = ['.yyGg.', 'OGggOO'];
const EDGE_B = ['.yGGg.', 'OGgggO'];
/** Deon's extra $100: five coins, 6x10, standing on the table top. */
export const pile100 = spr('if19s-pile-100', [...EDGE_A, ...EDGE_B, ...EDGE_A, ...EDGE_B, ...EDGE_A]);
/** What he gets back when he sells, $60: three of the same coins, 6x6, on the same table top. */
export const pile60 = spr('if19s-pile-60', [...EDGE_A, ...EDGE_B, ...EDGE_A]);

/* ── Skyhop ────────────────────────────────────────────────────────────────────────────────────── */

/**
 * A piece of Skyhop, 5x6: IF4's orchid piece card, lit on its upper left with a deep orchid corner,
 * carrying Skyhop's mark, a white chevron pointing up (a hop) in place of Moon Tees' gold crescent.
 */
export const skyhop = spr('if19s-skyhop', ['qQqqP', 'QqwqP', 'qwPwP', 'qqqqP', 'qqqPp', 'PPppE']);

/* ── Sid's phone ───────────────────────────────────────────────────────────────────────────────── */

/** 4x6: a dark case with rounded ends, a teal screen lit on its upper left, two white lines of chat. */
const PHONE = ['.DD.', 'DmTD', 'DwwD', 'DTTD', 'DwTD', '.DD.'];
/** The buzz: the whole screen flashes pale mint, then white, twice (140ms a frame). */
const PHONE_FLASH = ['.DD.', 'DwmD', 'DmmD', 'DmwD', 'DmmD', '.DD.'];
const PHONE_WHITE = ['.DD.', 'DwwD', 'DwwD', 'DwwD', 'DwmD', '.DD.'];
export const phone = spr('if19s-phone', PHONE, { frames: [PHONE_FLASH, PHONE_WHITE, PHONE_FLASH, PHONE], frameMs: 140 });
/**
 * The phone in Sid's hand while he walks in (story beat 2). StoryStage shows `${actor}-walk` frames
 * while a walking cue runs, so the phone rides the same walk clock, easing and arrival bob as Sid;
 * its two frames are the phone itself (IF1's bill-walk trick).
 */
export const phoneWalk = spr('if19s-phone-walk', PHONE, { frames: [PHONE, PHONE], frameMs: 150 });

/* ── bubbles ───────────────────────────────────────────────────────────────────────────────────── */

/**
 * A chat bubble bragging about a rise, 9x7: white, rounded corners, shaded grey on its right and
 * bottom, holding a green arrow pointing up and to the right (a price going up), its shaft two pixels
 * thick and lit on its left. The tail leaves the bottom edge and points down and right.
 *
 * WHY A SLANTED ARROW: the bubble has four rows inside, too few for a straight arrow with a head and a
 * stem. Tried at phone scale (2026-10-17): a one-pixel stem read as a dagger, a three-pixel stem as a
 * diamond, a short head as a tree; the slanted arrow read as "going up" at once.
 */
const BRAG = [
  '.wwwwwww.',
  'wwwwmNNwx',
  'wwwwwNNwx',
  'wwwmNwNwx',
  'wwmNwwwwx',
  '.xxxxwwx.',
  '......wx.',
];
/** The same bubble, its tail one pixel further along: three posts, not one post three times. */
const BRAG_B = [...BRAG.slice(0, 5), '.xxxwwxx.', '.....wx..'];
export const bragA = spr('if19s-brag-a', BRAG);
export const bragB = spr('if19s-brag-b', BRAG_B);
export const bragC = spr('if19s-brag-c', BRAG);

/**
 * A chat bubble afraid of a drop, 9x7: the brag arrow turned over, amber (never red) with a pale core,
 * pointing down and to the right. The tail goes down and left.
 */
const FEAR = [
  '.wwwwwww.',
  'ww54wwwwx',
  'www54wgwx',
  'wwwww4gwx',
  'wwww44gwx',
  '.wwxxxxx.',
  'wx.......',
];
const FEAR_B = [...FEAR.slice(0, 5), '.xwwxxxx.', '.wx......'];
export const fearA = spr('if19s-fear-a', FEAR);
export const fearB = spr('if19s-fear-b', FEAR_B);

/**
 * Sriyan's thought bubble, 7x8: a round white cloud with a dark question mark (a hook and a dot), and
 * two puffs that trail down to the left, toward his head.
 */
export const think = spr('if19s-think', [
  '.wwwww.',
  'wwDDDwx',
  'wwwwDwx',
  'wwwDDwx',
  'wwwwwwx',
  '.wwDwx.',
  '.wx....',
  'x......',
]);

/* ── arrows ────────────────────────────────────────────────────────────────────────────────────── */

/**
 * The big sky arrow, 7x8: the price dropping. A two-pixel shaft shaded on its right, a wide head, lit
 * on its upper left with the fire ramp's pale core. IF4's down arrows in the same amber and shade.
 */
export const arrowDown = spr('if19s-arrow-down', [
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '55444gg',
  '.544gg.',
  '..4gg..',
  '...g...',
]);

/**
 * How a win feels, 7x6: a green arrow up, lit on its left, its head the sky arrow's head turned over.
 * feel-down is the same arrow in amber with its stem made longer, twice as tall in all: the heads
 * match, so the only difference a learner sees is the size. Tried at phone scale (2026-10-17): a
 * 5-wide head on a 3-wide stem read as a cross beside a sword; the matched pair read as arrows.
 */
export const feelUp = spr('if19s-feel-up', [
  '...m...',
  '..mNn..',
  '.mNNNn.',
  'mNNNNnn',
  '..mNn..',
  '..mNn..',
]);
/** How a loss feels, 7x12: the sky arrow's shape in amber, an eight-row stem under its four-row head. */
export const feelDown = spr('if19s-feel-down', [
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '..54g..',
  '55444gg',
  '.544gg.',
  '..4gg..',
  '...g...',
]);

/* ── the coin flip ─────────────────────────────────────────────────────────────────────────────── */

/** Heads, 8x8: a gold coin face lit on its upper left, a raised white star in the middle. */
const HEADS = [
  '..OOOO..',
  '.OyyyGO.',
  'OyyGwGgO',
  'OyGwwwgO',
  'OyGGwGgO',
  'OGGwGwgO',
  '.OGgggO.',
  '..OOOO..',
];
/** Turned a quarter: a narrow oval, lit on its left. */
const NARROW = [
  '...OO...',
  '..OyGO..',
  '..OyGO..',
  '..OyGO..',
  '..OGgO..',
  '..OGgO..',
  '..OggO..',
  '...OO...',
];
/** Edge on: a thin gold rim. */
const EDGEON = [
  '........',
  '...yO...',
  '...GO...',
  '...GO...',
  '...GO...',
  '...gO...',
  '...gO...',
  '........',
];
/** One play is a spin: heads, a quarter, edge on, a quarter (90ms each), landing back on heads. */
export const flipCoin = spr('if19s-flip-coin', HEADS, { frames: [HEADS, NARROW, EDGEON, NARROW], frameMs: 90 });

/* ── the chalkboard markers ────────────────────────────────────────────────────────────────────── */

/** 3x3 chalk dots on the price line: gold where Deon bought, amber where he sold (never red). */
export const dotBuy = spr('if19s-dot-buy', ['.y.', 'yGg', '.g.']);
export const dotSell = spr('if19s-dot-sell', ['.5.', '543', '.3.']);

/** A one-shot glint (IF1's: an empty still, so it leaves nothing behind once it has flashed). */
export const glint: PixelSprite = { ...if1Glint, id: 'if19s-glint', name: 'if19s-glint' };

/* ── frame art and still-only sprites ──────────────────────────────────────────────────────────── */

/**
 * A drone flying out of Skyhop's door with a parcel, 9x5: two rotors spinning (pale blurs over each
 * mast, the blur moving between two frames), a grey body with a blue light, a cord and a small wooden
 * parcel, lit on its left. Skyhop's product, so the shop reads as a drone shop.
 */
const DRONE_A = ['xww...wwx', '..D...D..', '.XXXBXXD.', '....D....', '...hAa...'];
const DRONE_B = ['wwx...xww', '..D...D..', '.XXXBXXD.', '....D....', '...hAa...'];
export const drone = spr('if19s-drone', DRONE_A, { frames: [DRONE_A, DRONE_B], frameMs: 160 });
/** A second drone, the blur a frame later, so the two never spin in step. */
export const droneLate = spr('if19s-drone-late', DRONE_B, { frames: [DRONE_B, DRONE_A], frameMs: 190 });

/**
 * Skyhop's drone on show in the window, 14x4, front on: two wide rotor blades on masts, arms down to
 * a body with a blue light, two legs. Dark against the warm window, so it reads as a silhouette; one
 * big drone reads as a drone at 4x where two small ones read as a row of crowns.
 */
export const DRONE_SHOW = [
  'DDDDD....DDDDD',
  '..D........D..',
  '..DDDDXBXDDDD.',
  '.....D..D.....',
];
/** The same drone unsold in the dark window: no light, in greys that just catch the moon. */
export const DRONE_SHOW_DARK = [
  'XXXXD....XXXXD',
  '..X........D..',
  '..XXXXDDDDDDD.',
  '.....X..D.....',
];

/**
 * The survey still's young people, 5x12, front-facing: five heads, each its own hair and skin tone (the
 * kit's three tones), two dark eyes, a hoodie, trousers and shoes. LIT wears orchid; DIM is the same
 * five head shapes in another order, in moonlit greys.
 */
const HEADS_5 = [
  ['.HHH.', 'HHHCH', 'HKCKU', '.CCU.'], // short dark hair, medium skin
  ['oooo.', 'ooooo', 'oKSKo', '.SSM.'], // a puff of fair curls, light skin
  ['.HH..', 'HHHH.', '.KJKz', '.JJz.'], // a bun, deep skin
  ['.ccc.', 'cCCCc', 'cKCKc', 'cCCUc'], // long brown hair, medium skin
  ['.bbb.', 'bbbbB', '.KSK.', '.SSM.'], // a blue cap, light skin
];
const BODY = ['qqPPp', 'qPPPp', 'qPPPp', 'qPPPp', '.D.D.', '.D.D.', '.D.D.', '.X.X.'];
const person = (k: number): string[] => [...(HEADS_5[k % 5] ?? []), ...BODY].slice(0, 12);
/** Moonlit greys: hair and trousers dark, skin and hoodie mid grey, the eyes still dark. */
const DIM: Record<string, string> = { H: 'D', o: 'D', c: 'D', b: 'D', B: 'D', C: 'x', U: 'X', S: 'x', M: 'X', J: 'X', z: 'D', q: 'X', P: 'X', p: 'D', X: 'D', K: 'k' };
const dimRows = (rows: string[]) => rows.map((r) => [...r].map((ch) => DIM[ch] ?? ch).join(''));
export const fansLit = [0, 1, 2, 3, 4].map((k) => spr(`if19s-fan-lit-${String(k)}`, person(k)));
/** The other half: the five head shapes in another order, so no one stands opposite their twin. */
export const fansDim = [3, 0, 4, 2, 1].map((k) => spr(`if19s-fan-dim-${String(k)}`, dimRows(person(k))));

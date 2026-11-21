/**
 * The props of GE1's story ("The harbor fair"), drawn in the IF story style: light from the left,
 * outlines in the deep steps (O gold, E orchid, D neutral), never K on the dark canvas. ge1-places.ts
 * draws the places and ge1-story.ts composes both into frames and stills.
 *
 * THE PALETTE is the Investing Fundamentals story palette (STORY_PALETTE, so the shared cast stamps into
 * a still with no clash) plus the Global Economics course's own dusk harbor colours (GE_PALETTE in
 * scenes/ge-kit.ts: dusk indigo and violet, the meadow, the cast shadow, the night haze, the sea and the
 * signboard cream) on keys STORY_PALETTE leaves free. Same colours as the course's opener, so the story
 * looks like this pathway while Sid, Sriyan and Deon look exactly as they do in every other one.
 *
 * WHAT EACH PROP SAYS, so a learner can follow with the captions off:
 *   ink / ink-empty    a glass jar of printing ink, full, then empty: Deon's one batch, used up.
 *   tee-* / hood-*     a white Moon Tees tee and a navy Moon Tees hoodie (gold crescent on each), hung on
 *                      the stall's two rails; their dashed outlines are the shirts not printed.
 *   coin / pay         a friend's money as one gold coin (a sum, never a count).
 *   ticket / -ghost    a pink ride ticket; its grey outline is the rides given up.
 *   wants / plans      thought bubbles: Sid's three wants (ride, tacos, hoodie) and Sriyan's three
 *                      things to do (help pack up, ride the wheel, watch the boats).
 *   item-* / check     the same three things on Sriyan's list, bigger, and his tick.
 *   box                a box of folded hoodies being packed up: helping Deon.
 *   can                a can of food for the fair's food drive.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label or a caption, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { glint as if1Glint, STORY_PALETTE, ticket as if1Ticket, ticketGhost as if1TicketGhost } from './if1-props';
import { TEE } from './if4-places';

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/*
 * STORY_PALETTE plus the GE course's harbor colours on keys it does not use (ifCompose throws if one key
 * means two colours). The values are GE_PALETTE's own, named the way the GE kit names them.
 */
export const GE1_PALETTE: Record<string, string> = {
  ...STORY_PALETTE,
  '0': '#24183F', // dusk indigo
  '6': '#3A1E5C', // dusk violet
  '7': '#112A22', // meadow
  '8': '#1A3D30', // meadow, lit
  '9': '#0B1D18', // meadow, shade
  Z: '#110E17', // cast shadow
  Y: '#2A2340', // night haze
  _: '#0B1828', // deep water
  '=': '#132B47', // water
  '~': '#1F4568', // ripple
  '+': '#1A2D4C', // night blue
  '%': '#E6D3AE', // paper cream (the GE signboard cream)
  '&': '#BFA57A', // paper cream, shade
};

export const spr = (id: string, rows: string[], extra: Partial<PixelSprite> = {}): PixelSprite => ({
  id,
  name: id,
  tags: ['scene', 'ge', 'story'],
  palette: GE1_PALETTE,
  rows,
  ...extra,
});

/**
 * A grey outline of a sprite's silhouette: its whole edge, the inside open. Unbroken, because at 8x8 a dashed
 * edge (every third pixel left out, the first version) lost the sleeves and the hood and read as dotted boxes.
 */
export function outlineOf(rows: readonly string[]): string[] {
  const at = (x: number, y: number) => rows[y]?.[x] ?? '.';
  return rows.map((row, y) => [...row].map((c, x) => {
    if (c === '.') return '.';
    const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => at(x + dx, y + dy) === '.');
    return edge ? 'X' : '.';
  }).join(''));
}

/* ── Deon's ink ────────────────────────────────────────────────────────────────────────────────── */

/** A squat glass jar of printing ink, 6x6: a grey lid lit on the left, blue ink lit on the left. */
export const ink = spr('ge1s-ink', ['.XxxX.', 'DDDDDD', 'DBbbuD', 'DBbbuD', 'DbbuuD', '.DDDD.']);
/** The same jar used up: dark glass with one lit streak, the lid still on. */
export const inkEmpty = spr('ge1s-ink-empty', ['.XxxX.', 'DDDDDD', 'DxkkkD', 'DxkkkD', 'DxkkkD', '.DDDD.']);

/* ── the shirts on the rails ───────────────────────────────────────────────────────────────────── */

/** The navy Moon Tees hoodie, 8x8: a hood with a dark opening, long sleeves, the gold crescent. */
const HOOD = [
  '..uBBu..',
  '.uBkkBu.',
  'BBBkkbbu',
  'BbBbbbbu',
  'BbByGbbu',
  'BbBybbbu',
  'BbBbbbbu',
  '.uuuuuu.',
];
export const teeL = spr('ge1s-tee-l', TEE);
export const teeR = spr('ge1s-tee-r', TEE);
export const hoodL = spr('ge1s-hood-l', HOOD);
export const hoodR = spr('ge1s-hood-r', HOOD);
export const teeGhost = spr('ge1s-tee-ghost', outlineOf(TEE));
export const hoodGhost = spr('ge1s-hood-ghost', outlineOf(HOOD));
/** The outlines as actors of their own (story beat 2): a rail waiting for a shirt. */
export const teeOut = spr('ge1s-tee-out', outlineOf(TEE));
export const hoodOut = spr('ge1s-hood-out', outlineOf(HOOD));

/* ── money and tickets ─────────────────────────────────────────────────────────────────────────── */

/** A friend's money as one big coin, 6x6 (IF4's coin): one coin is one sum, never a count. */
const COIN = ['.OOOO.', 'OyyGGO', 'OyGGgO', 'OGGggO', 'OGgggO', '.OOOO.'];
export const coin = spr('ge1s-coin', COIN);
export const pay = spr('ge1s-pay', COIN);

/** A ride ticket, 7x4 (IF1's ticket shape), and its grey outline when the rides are given up. */
export const ticket: PixelSprite = { ...if1Ticket, id: 'ge1s-ticket', name: 'ge1s-ticket', palette: GE1_PALETTE };
export const ticketGhost: PixelSprite = { ...if1TicketGhost, id: 'ge1s-ticket-ghost', name: 'ge1s-ticket-ghost', palette: GE1_PALETTE };

/* ── small icons, for the thought bubbles ──────────────────────────────────────────────────────── */

const ICON_TICKET = ['......', 'FFFFFf', 'FwFFwf', 'FFFFFf', 'ffffff', '......'];
const ICON_TACO = ['.NRNR.', 'GNNRNG', 'yGGGGg', '.yGGg.', '..gg..', '......'];
/** Sleeves apart from the body, so at 6x6 it reads as a hoodie and not a blue jar. */
const ICON_HOOD = ['.uBBu.', 'BBkkBu', 'BbbbbB', 'BbyGbB', 'B.bb.u', 'u.uu.u'];
const ICON_BOX = ['.hhhh.', 'hhwwhA', 'hhwwhA', 'hhhhhA', 'hhhhhA', 'AAAAAa'];
const ICON_WHEEL = ['.yXy..', 'yxXxy.', 'XXDXX.', 'yxXxy.', '.yDy..', '.D.D..'];
/** A teal sail on a dark mast: a white sail vanished into the white bubble and left only a blue dish. */
const ICON_BOAT = ['..D...', '..DT..', '..DTt.', '..DTTt', 'BBBBBb', '.bbbb.'];

/**
 * A thought bubble, 26x16: a white cloud (shade along its bottom, a deep neutral rim) holding three 6x6
 * icons, and a tail of three shrinking puffs that runs down toward the thinker's head on `tail` side.
 */
function bubble(id: string, icons: readonly (readonly string[])[], tail: 'left' | 'right'): PixelSprite {
  const W = 26;
  const H = 16;
  const g = Array.from({ length: H }, () => new Array<string>(W).fill('.'));
  // The cloud: a rounded box with bumps on top, rows 0..10.
  const inCloud = (x: number, y: number) => {
    if (y < 1 || y > 10 || x < 0 || x >= W) return false;
    if (y === 1) return [3, 4, 5, 6, 10, 11, 12, 13, 14, 18, 19, 20, 21, 22].includes(x);
    if (y === 2) return x >= 2 && x <= 23;
    if (y === 10) return x >= 3 && x <= 22;
    if (y === 9) return x >= 1 && x <= 24;
    return x >= 1 && x <= 24;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (inCloud(x, y)) g[y][x] = y >= 9 ? 'x' : 'w';
  }
  // The rim: any empty cell beside the cloud becomes deep neutral.
  const rim: [number, number][] = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (g[y][x] !== '.') continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inCloud(x + dx, y + dy))) rim.push([x, y]);
  }
  for (const [x, y] of rim) g[y][x] = 'D';
  // Three icons in a row inside.
  icons.forEach((icon, k) => icon.forEach((row, j) => [...row].forEach((c, i) => {
    if (c !== '.') g[3 + j][3 + k * 7 + i] = c;
  })));
  // The tail: three puffs stepping down and outward.
  const puffs = tail === 'left' ? [[7, 12, 2], [5, 14, 1]] : [[17, 12, 2], [20, 14, 1]];
  for (const [px, py, s] of puffs) {
    for (let y = py - 1; y <= py + s; y++) for (let x = px - 1; x <= px + s; x++) {
      const inside = y >= py && y < py + s && x >= px && x < px + s;
      if (y >= 0 && y < H && x >= 0 && x < W) g[y][x] = inside ? 'w' : 'D';
    }
  }
  return spr(id, g.map((r) => r.join('')));
}

/** Sid's wants (story beat 3): a wheel ride, tacos, a Moon Tees hoodie. Its tail points down right, to him. */
export const wants = bubble('ge1s-wants', [ICON_TICKET, ICON_TACO, ICON_HOOD], 'right');
/** Sriyan's three things to do (story beat 4): help pack up, ride the wheel, watch the boats. Tail down left. */
export const plans = bubble('ge1s-plans', [ICON_BOX, ICON_WHEEL, ICON_BOAT], 'left');

/* ── Sriyan's list, close up ───────────────────────────────────────────────────────────────────── */

/** Help Deon pack up, 9x9: a cardboard box of folded navy hoodies, flaps open, lit on the left. */
export const itemHelp = spr('ge1s-item-help', [
  '.uBBuBBu.',
  '.BbbBbbu.',
  'hAhhhhhAa',
  'hhhhhhhhA',
  'hhhwwwhhA',
  'hhhwwwhhA',
  'hhhhhhhhA',
  'hhhhhhhhA',
  'aAAAAAAAa',
]);
/** Ride the wheel, 9x9: a little Ferris wheel, bulbs on its rim, on an A-frame stand. */
export const itemWheel = spr('ge1s-item-wheel', [
  '..yXXXy..',
  '.X..x..X.',
  'y.x.x.x.y',
  'X..xXx..X',
  'XxxXDXxxX',
  'X..xXx..X',
  'y.x.x.x.y',
  '.XD.x.DX.',
  '.D.DXD.D.',
]);
/** Watch the boats, 9x9: a sailboat with a white sail on a blue hull, a ripple under it. */
const BOAT = [
  '....w....',
  '....ww...',
  '....wwx..',
  '....wwwx.',
  '....wwwx.',
  '....X....',
  'BBBBBBBBb',
  '.bBBBBBb.',
  '..~~.~~..',
];
export const itemBoats = spr('ge1s-item-boats', BOAT);
/** The boats crossed off the plan: the same boat in muted greys (the toggle's `ghost` twin). */
export const itemBoatsDim = spr('ge1s-item-boats-dim', BOAT.map((r) => r.replace(/[wB~]/g, 'X').replace(/[xbX]/g, 'D')));
/** The wheel when it is what he gave up: lit gold all round (the toggle's `ghost` twin, a highlight). */
export const itemWheelLit = spr('ge1s-item-wheel-lit', [
  '..yGGGy..',
  '.G..y..G.',
  'y.y.y.y.y',
  'G..yGy..G',
  'GyyGOGyyG',
  'G..yGy..G',
  'y.y.y.y.y',
  '.GO.y.OG.',
  '.O.OGO.O.',
]);

/** His tick, 7x6, in the course's emerald: a check mark lit on its upper edge. */
export const check = spr('ge1s-check', [
  '......N',
  '.....Nn',
  'N...Nn.',
  'nN.Nn..',
  '.nNn...',
  '..n....',
]);

/* ── helping, and the food drive ───────────────────────────────────────────────────────────────── */

/** A box of folded hoodies being packed up, 6x6 (held at Sriyan's hand). */
export const box = spr('ge1s-box', ['.uBBu.', 'hAhhAa', 'hhwwhA', 'hhwwhA', 'hhhhhA', 'aAAAAa']);

/** A can of food for the food drive, 4x5: a lit lid, a teal label with a gold band. */
export const can = spr('ge1s-can', ['xXXD', 'TTTt', 'yGGg', 'TTTt', 'XXXD']);

/** A one-shot glint (IF1's: an empty still, so it leaves nothing behind). */
export const glint: PixelSprite = { ...if1Glint, id: 'ge1s-glint', name: 'ge1s-glint', palette: GE1_PALETTE };

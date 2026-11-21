/**
 * PF1's story art ("Payday at Moon Tees"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw. Three friends, one made-up payday, in the Personal Finance
 * kit's sunset world (pf-kit.ts), so the story feels like this course while the cast stays the shared one.
 *
 *   shop    inside Moon Tees: the dusk window, a shelf of shirts, Deon at the counter. Story beats 1 and 2,
 *           the "Money in" toggle state, practice 2's scene.
 *   street  Elm Street at sunset outside Moon Tees. Story beats 3 to 5, "Money out", the flat-tire toggle,
 *           checks 1 and 3, practice 1.
 *   table   a table under the pendant lamp with the pay envelope, wallet, piggy bank and pot: the four jobs
 *           money can do. The "Where Sriyan's $100 goes" toggle, check 2 and practice 3.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and the last
 * question's scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on the
 * left at (7, 23), Sid always on the right at (59, 23), Deon drawn into the shop at DEON_AT. A held thing
 * rests just outside a hand, never on a body: Sriyan's at (21, 33), Sid's 6-wide at (53, 33), the 8-wide
 * headphones at (51, 33). The bike stands at (30, 34), under the display window and clear of the dark door.
 *
 * COMPOSED from the PF kit (scenes/pf-kit.ts) and the shared cast, read-only; nothing in scenes/** or the IF
 * stories changes. Every frame keeps moving layers, framed layers stay inside 32 x 32 and rest costs stay
 * under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { pfLampGlow, pfPaydayRing, pfSmoke } from '../scenes/pf-kit';
import { spr } from './if1-props';
import {
  CALENDAR,
  DISPLAY,
  HANGING_TEE,
  lamp,
  MUSIC_WINDOWS,
  PIGGY,
  POT,
  SHOP_FRONT,
  SHOP_LAMP,
  SHOP_WINDOW,
  shopRoom,
  streetFront,
  SUN,
  TABLE_LAMP,
  tableRoom,
  tee,
} from './pf1-places';
import {
  arrowDown,
  arrowUp,
  atlas,
  bike,
  bikeFix,
  bikeFlat,
  coinFix,
  coinInvest,
  coinLeft,
  coinLoan,
  coinLoanWalk,
  coinNeed,
  coinPay,
  coinSave,
  coinSid,
  coinSpend,
  coinSri,
  glint,
  headphones,
  pop,
  sid,
  sidWalk,
  sprout,
  sriyan,
  sriyanWalk,
} from './pf1-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

const scene = (id: string, label: string, stamps: readonly IfStamp[], layers: SceneLayer[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, stamps),
  layers,
});

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[], extra: SceneLayer[] = []): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], [...frame.layers, ...extra]);

const twinkle = (periodMs: number, phase: number, min = 0.3) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });
const sway = (amp: number, periodMs: number, phase: number) => ({ kind: 'drift' as const, amp, periodMs, phase });

/**
 * A far bird flapping against the sunset: the PF kit's bird redrawn in l, the darkest night purple, because the
 * kit's is drawn in K, which story-cards-pin reads as a K outline on the dark canvas.
 */
const bird = spr('pf1s-bird', ['l.l', '.l.'], { frames: [['l.l', '.l.'], ['...', 'lll']], frameMs: 420 });
/** Dust in lamp light, a warm pixel that drifts up and goes out. */
const mote = spr('pf1s-mote', ['y']);
/** The lamp's glow under its shade. */
const glow: SceneLayer = { sprite: pfLampGlow, x: 0, y: 0 };

/* ── the shop ──────────────────────────────────────────────────────────────────────────────────── */

const shop = scene(
  'pf1s-shop',
  'Inside Moon Tees at sunset: Deon behind the counter under a green lamp, shelves of folded shirts, a window onto the rooftops.',
  [{ sprite: shopRoom, x: 0, y: 0 }, { sprite: lamp, x: SHOP_LAMP.x, y: SHOP_LAMP.y }],
  [
    { ...glow, x: SHOP_LAMP.x + 1, y: SHOP_LAMP.y + 9, motion: twinkle(3000, 0, 0.55) },
    { sprite: bird, x: SHOP_WINDOW.x + 12, y: SHOP_WINDOW.y + 5, motion: sway(3, 5200, 0.2) },
    { sprite: pfSmoke, x: SHOP_WINDOW.x + 4, y: SHOP_WINDOW.y + 5, motion: rise(2, 2600, 0.4) },
    { sprite: tee, x: HANGING_TEE.x, y: HANGING_TEE.y, motion: sway(1, 2800, 0.3) },
    // Between the lamp's glow (rows 9..10) and the shirts on the shelf (from row 16): they rise, never onto a fold.
    { sprite: mote, x: 39, y: 13, motion: rise(3, 3100, 0.1) },
    { sprite: mote, x: 43, y: 14, motion: rise(3, 3700, 0.6) },
  ],
);

/* ── Elm Street ────────────────────────────────────────────────────────────────────────────────── */

/** The sun's rim, shimmering over the low sun. */
const sunRim = spr('pf1s-sun-rim', ['..yyyy..', '.y....y.']);
/** A lit upstairs pane, warming and cooling on its own clock. */
const pane = spr('pf1s-pane', ['GG', 'Gg', 'gg']);
/** The display window's lamp, a warm bar along its top that brightens and dims. */
const shopGlow = spr('pf1s-shop-glow', ['yyyyyyyyyyyyyyy']);
/** Bulbs under Moon Tees' parapet, one every fourth pixel: two strings out of step read as chasing lights. */
const bulbString = (id: string, offset: number) =>
  spr(id, [Array.from({ length: SHOP_FRONT.w }, (_, x) => ((x + offset) % 4 === 0 ? 'y' : '.')).join('')]);
/** A thin pink cloud lit from below by the low sun. */
const cloud = spr('pf1s-cloud', ['..qqQQq..', 'qqQQQQQqq']);
const streetLayers: SceneLayer[] = [
  { sprite: bulbString('pf1s-bulbs-a', 0), x: SHOP_FRONT.x, y: 15, motion: twinkle(1100, 0, 0.3) },
  { sprite: bulbString('pf1s-bulbs-b', 2), x: SHOP_FRONT.x, y: 15, motion: twinkle(1100, 0.5, 0.3) },
  { sprite: cloud, x: 52, y: 4, motion: sway(3, 9000, 0.2) },
  { sprite: cloud, x: 12, y: 6, motion: sway(2, 11000, 0.7) },
  { sprite: sunRim, x: SUN.x, y: SUN.y - 1, motion: twinkle(2400, 0.2, 0.25) },
  { sprite: bird, x: 8, y: 3, motion: sway(3, 6100, 0.1) },
  { sprite: bird, x: 44, y: 5, motion: sway(2, 4800, 0.6) },
  { sprite: pfSmoke, x: 18, y: 0, motion: rise(2, 2800, 0.3) },
  { sprite: pane, x: MUSIC_WINDOWS[1].x + 1, y: MUSIC_WINDOWS[1].y + 1, motion: twinkle(5200, 0.4, 0.4) },
  { sprite: shopGlow, x: DISPLAY.x + 1, y: DISPLAY.y, motion: twinkle(3600, 0.7, 0.5) },
];
const street = scene(
  'pf1s-street',
  'Elm Street at sunset: the music shop under a striped awning, Moon Tees with shirts in its lit window, a slate house, the sidewalk.',
  [{ sprite: streetFront, x: 0, y: 0 }],
  streetLayers,
);

/* ── the table ─────────────────────────────────────────────────────────────────────────────────── */

const table = scene(
  'pf1s-table',
  'A table at sunset under a green lamp: a pay envelope, a purple wallet, a pink piggy bank and a pot with a sprout. A payday calendar hangs on the wall.',
  [{ sprite: tableRoom, x: 0, y: 0 }, { sprite: lamp, x: TABLE_LAMP.x, y: TABLE_LAMP.y }],
  [
    { ...glow, x: TABLE_LAMP.x + 1, y: TABLE_LAMP.y + 9, motion: twinkle(3000, 0.3, 0.55) },
    { sprite: pfPaydayRing, x: CALENDAR.x + 3, y: CALENDAR.y + 8, motion: twinkle(1400, 0, 0.15) },
    { sprite: sprout, x: POT.x + 4, y: POT.y - 6 },
    { sprite: mote, x: 47, y: 14, motion: rise(4, 3300, 0.2) },
    { sprite: mote, x: 52, y: 17, motion: rise(4, 2900, 0.7) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 53, y: 33 } as const;
/** A 4-wide coin in Sid's hand: edge to edge with his hand column (x 59), centred on its rows (34..35). */
const SID_HOLDS_SMALL = { x: 55, y: 33 } as const;
/** Where the lesson's BIKE stands, so a still and the toggle before it show the bike in one place. */
const BIKE_AT = { x: 30, y: 34 } as const;

const stills: Record<string, SceneArt> = {
  paid: still(
    'pf1s-paid',
    'Payday inside Moon Tees: Sriyan and Sid each hold a gold coin, their pay, on either side of Deon at the counter.',
    shop,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: coinSri, ...SRIYAN_HOLDS }, { sprite: sid, ...SID_AT }, { sprite: coinSid, ...SID_HOLDS }],
  ),
  bought: still(
    'pf1s-bought',
    'On Elm Street at sunset, Sid holds his new blue headphones. His coin is gone.',
    street,
    [{ sprite: sid, ...SID_AT }, { sprite: headphones, x: SID_HOLDS.x - 2, y: SID_HOLDS.y }],
  ),
  'save-invest': still(
    'pf1s-save-invest',
    "The piggy bank with a coin going in, and beside the pot's sprout a green arrow pointing up over an amber arrow pointing down.",
    table,
    [
      { sprite: coinSave, x: PIGGY.x + 6, y: PIGGY.y - 4 },
      // Left of the sprout and above the pot's rim, stacked: up, then down, clear of the piggy bank's tail.
      { sprite: arrowUp, x: POT.x - 1, y: POT.y - 13 },
      { sprite: arrowDown, x: POT.x - 1, y: POT.y - 7 },
    ],
  ),
  four: still(
    'pf1s-four',
    'Sriyan stands at the table with his pay envelope, a wallet, a piggy bank and a sprouting pot: earn, spend, save and invest.',
    table,
    [{ sprite: sriyan, ...SRIYAN_AT }],
  ),
  // The "Money saved" state's end: he paid for the fix with his own money, the tire is full, and the small coin
  // he has left is still in his hand (a full coin beside a fixed bike read as paid AND still all there).
  cushion: still(
    'pf1s-cushion',
    "On Elm Street, Sid's bike has full tires again, and Sid holds a small coin: what he has left after paying for the fix himself.",
    street,
    [{ sprite: bike, ...BIKE_AT }, { sprite: sid, ...SID_AT }, { sprite: coinLeft, ...SID_HOLDS_SMALL }],
  ),
  // The "surprise $400 bill" card: the lesson's own surprise cost, Sid's bike with its flat front tire, alone on
  // the street (the card is about everyone the survey asked, not about Sid).
  flat: still(
    'pf1s-flat',
    "Sid's blue bike stands alone on Elm Street at sunset, its front tire flat: a surprise cost.",
    street,
    [{ sprite: bikeFlat, ...BIKE_AT }],
  ),
  friends: still(
    'pf1s-friends',
    'Sriyan and Sid stand on either side of Deon at the Moon Tees counter, under the green lamp at sunset.',
    shop,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: sid, ...SID_AT }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'pf1',
  width: 80,
  height: 60,
  frames: { shop, street, table },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'coin-sri': coinSri,
    'coin-sid': coinSid,
    'coin-pay': coinPay,
    'coin-fix': coinFix,
    'coin-loan': coinLoan,
    'coin-loan-walk': coinLoanWalk,
    'coin-need': coinNeed,
    'coin-spend': coinSpend,
    'coin-save': coinSave,
    'coin-invest': coinInvest,
    'coin-left': coinLeft,
    headphones,
    bike,
    'bike-flat': bikeFlat,
    'bike-fix': bikeFix,
    pop,
    glint,
  },
  // Back to front. The bike stands behind the people's hands; coins are light things over it; the pop, a
  // glint and Atlas are air and light over everything.
  order: [
    'bike',
    'bike-fix',
    'sriyan',
    'sid',
    'headphones',
    'coin-need',
    'coin-sri',
    'coin-sid',
    'coin-pay',
    'coin-fix',
    'coin-loan',
    'coin-spend',
    'coin-save',
    'coin-invest',
    'coin-left',
    'pop',
    'glint',
    'atlas',
  ],
};

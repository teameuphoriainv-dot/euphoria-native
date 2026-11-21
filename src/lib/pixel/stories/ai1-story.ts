/**
 * AI1's story art ("Sid's rare tee"): every picture the native lesson's story, toggle, term, idea and takeaway
 * cards and its question scenes draw. Sid buys a rare old tee at a night flea market, hoping it gains value, and a
 * week later learns how hard it is to sell fast; Atlas's gallery shows the other things people buy.
 *
 *   shop         Moon Tees on Elm Street: Corporate Finance's shop frame, IMPORTED UNCHANGED (cf1-story.ts frames.shop,
 *                drawn by cf1-places.ts shopRoom and streetView), so the shop is the same in both pathways. Story
 *                beats 1 and 3, screen 12's question scene, the takeaway still.
 *   market       the night flea market: the seller's striped stall, the seller behind his table, a rack of old
 *                tees, string lights. Story beat 2.
 *   market-rain  the same a week later in the rain, fewer lights lit. Story beat 4, screen 2's question.
 *   gallery      the pathway's vault gallery with four lit niches. Story beat 5, the screen 3 toggle.
 *   gallery-3    the same wall with three niches spread out. Screen 9's question only (three options).
 *   shelf        the gallery wall with one long shelf and three lit spots. The screen 4 toggle, screen 5.
 *   ledge        the gallery wall with two marble plinths. The screen 6 toggle and its two stills.
 *   ledge-night  the same plinths after closing, the room dark, two pools of light. Screen 11's question only, so
 *                it has a picture of its own (screens 5 and 9 are the lit shelf and niches).
 *   vault        the bank's vault: locked deposit boxes, one open, a steel tray. The screen 7 toggle, screen 10.
 *
 * Stills are frames with their actors stamped in, for the Idea, Term and Takeaway cards. A still never draws pixel
 * Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left at (7, 23),
 * Sid on the right at (59, 23), Deon drawn into the shop at cf1's DEON_AT, the seller drawn into the market at
 * SELLER_AT. A held thing rests just outside a hand, never on a body: Sid's tee at (51, 33), a 6-wide coin at (53, 33).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). The kit's sprites and the other lessons' art are imported read-only.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { aiLensGlare, aiMoteGold, aiMoteTeal } from '../scenes/ai-kit';
import { ifCompose, ifStar, type IfStamp } from '../scenes/if-kit';
import {
  aiKit,
  aspr,
  atlas,
  bond,
  card,
  cash,
  coffee,
  coinOffer,
  coinSid,
  coinSidWalk,
  comic,
  crypto,
  fee,
  glint,
  goldBars,
  goldCoin,
  goldDownBig,
  goldDownSmall,
  goldUpSmall,
  house,
  oilDrop,
  painting,
  sellerBlink,
  share,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  stockDownBig,
  stockDownSmall,
  stockUpBig,
  taxBill,
  tee,
  tee2,
  teeWalk,
  barrel,
  hammer,
  wheat,
} from './ai1-props';
import {
  bulbSpots,
  gallery3Base,
  galleryBase,
  LEDGE_ARROW_X,
  LEDGE_ITEMS,
  ledgeBase,
  ledgeNightBase,
  marketBase,
  PLINTHS,
  NICHES,
  NICHES_3,
  nicheItem,
  SELLER_EYE,
  SELLER_GLARE,
  SHELF_SPOTS,
  shelfBase,
  VAULT_LAMP,
  vaultBase,
} from './ai1-places';
import { story as cf1Story } from './cf1-story';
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

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });
const at = (x: number, y: number) => ({ x, y });

/* ── Moon Tees, imported ───────────────────────────────────────────────────────────────────────── */

/** Corporate Finance's shop frame, unchanged: the same Moon Tees a learner meets in that pathway. */
const shop: SceneArt = cf1Story.frames.shop;

/* ── the flea market ───────────────────────────────────────────────────────────────────────────── */

/** The string lights: each wire's bulbs as two sprites, alternate bulbs, twinkling out of step so they chase. */
function bulbLayers(id: string, lit: string, min: number, periodMs: number, every = 1): SceneLayer[] {
  const spots = bulbSpots().filter((_, i) => i % every === 0);
  const x0 = Math.min(...spots.map((s) => s.x));
  const y0 = Math.min(...spots.map((s) => s.y));
  const x1 = Math.max(...spots.map((s) => s.x));
  const y1 = Math.max(...spots.map((s) => s.y));
  return [0, 1].map((k) => {
    const rows = Array.from({ length: y1 - y0 + 1 }, (_, y) =>
      Array.from({ length: x1 - x0 + 1 }, (__, x) => (spots.some((s, i) => i % 2 === k && s.x - x0 === x && s.y - y0 === y) ? lit : '.')).join(''),
    );
    return { sprite: aspr(`${id}-${String(k)}`, rows), x: x0, y: y0, motion: twinkle(periodMs, k / 2, min) };
  });
}

/**
 * Rain: short streaks, a bright head over a grey tail, in panels (framed layers stay within 32x32) that keep to the
 * open sky and the sides. None falls over the stall's inside, so the seller's face and the table stay clear.
 */
const dropAt = (x: number, y: number, h: number) => (x * 7 + (((y % h) + h) % h) * 5) % 29 === 0;
const rainFrame = (w: number, h: number, shift: number): string[] =>
  Array.from({ length: h }, (_, y) => Array.from({ length: w }, (__, x) => (dropAt(x, y - shift, h) ? 'B' : dropAt(x, y + 1 - shift, h) ? 'x' : '.')).join(''));
const rainSprite = (id: string, w: number, h: number, shifts: readonly number[]) =>
  aspr(id, rainFrame(w, h, shifts[0]), { frames: shifts.map((k) => rainFrame(w, h, k)), frameMs: 150 });
const rainPanels: SceneLayer[] = [
  { sprite: rainSprite('ai1s-rain-l', 21, 20, [0, 4, 8, 12, 16]), x: 0, y: 0 },
  { sprite: rainSprite('ai1s-rain-m', 30, 8, [1, 3, 5, 7]), x: 24, y: 0 },
  { sprite: rainSprite('ai1s-rain-r', 21, 21, [2, 6, 10, 14, 18]), x: 59, y: 0 },
];

const blink: SceneLayer = { sprite: sellerBlink, x: SELLER_EYE.x, y: SELLER_EYE.y };
const glare: SceneLayer = { sprite: aiKit(aiLensGlare, 'ai1s-glare'), x: SELLER_GLARE.x, y: SELLER_GLARE.y, motion: twinkle(1500, 0.3, 0.3) };
const stars: SceneLayer[] = [
  { sprite: ifStar, x: 30, y: 3, motion: twinkle(2300, 0.1) },
  { sprite: ifStar, x: 47, y: 2, motion: twinkle(1900, 0.6, 0.3) },
  { sprite: ifStar, x: 70, y: 9, motion: twinkle(2700, 0.4) },
];

const market = scene(
  'ai1s-market',
  "A flea market at night under string lights: a seller in a blue coat with a magnifier behind a table at a striped stall, a rack of old tees beside it.",
  [{ sprite: marketBase('clear'), x: 0, y: 0 }],
  [...bulbLayers('ai1s-bulbs', 'y', 0.35, 1300), ...stars, blink, glare, { sprite: aiKit(aiMoteGold, 'ai1s-mote-a'), x: 60, y: 20, motion: rise(5, 3100, 0.2) }],
);

const marketRain = scene(
  'ai1s-market-rain',
  'The same flea market a week later in the rain: wet pavers, low clouds and fewer lights, the seller still behind his table.',
  [{ sprite: marketBase('rain'), x: 0, y: 0 }],
  [...rainPanels, ...bulbLayers('ai1s-bulbs-dim', '3', 0.25, 1900, 2), blink, glare],
);

/* ── the gallery, the shelf and the ledge ──────────────────────────────────────────────────────── */

/** Each picture light's glow: its lit lower edge, twinkling a little, out of step with its neighbours. */
const glow = aspr('ai1s-glow', ['yyyy']);
const motes = (xs: readonly number[]): SceneLayer[] =>
  xs.map((x, i) => ({ sprite: aiKit(i % 2 ? aiMoteTeal : aiMoteGold, `ai1s-mote-${String(x)}`), x, y: 30 + (i % 3) * 3, motion: rise(6, 2700 + i * 400, i * 0.3) }));

const gallery = scene(
  'ai1s-gallery',
  "Atlas's gallery: a teal wall under a gold cornice, four empty lit niches in a row, each under a brass picture light.",
  [{ sprite: galleryBase, x: 0, y: 0 }],
  [...NICHES.map((n, i): SceneLayer => ({ sprite: glow, x: n.x + 5, y: n.y - 1, motion: twinkle(2100 + i * 300, i * 0.25, 0.6) })), ...motes([20, 38, 56, 74])],
);

/** Three niches spread across the wall, for screen 9's three options (gallery-3 in the frame list above). */
const gallery3 = scene(
  'ai1s-gallery-3',
  "Atlas's gallery with three lit niches spread across the teal wall, each under a brass picture light.",
  [{ sprite: gallery3Base, x: 0, y: 0 }],
  [...NICHES_3.map((n, i): SceneLayer => ({ sprite: glow, x: n.x + 5, y: n.y - 1, motion: twinkle(2200 + i * 300, i * 0.3, 0.6) })), ...motes([7, 29, 51, 72])],
);

const shelf = scene(
  'ai1s-shelf',
  'The gallery wall with one long display shelf and three softly lit spots on it, waiting for three things.',
  [{ sprite: shelfBase, x: 0, y: 0 }],
  motes([3, 22, 50, 77]),
);

const ledge = scene(
  'ai1s-ledge',
  'The gallery wall with two marble plinths side by side, each under a soft light, waiting for something to stand on it.',
  [{ sprite: ledgeBase, x: 0, y: 0 }],
  motes([4, 38, 40, 74]),
);

/** After closing: only the two picture lights glow (their lit lower edge, out of step), and dust drifts in each pool. */
const ledgeNight = scene(
  'ai1s-ledge-night',
  'The gallery after closing: the room dark, two marble plinths each in a round pool from its picture light.',
  [{ sprite: ledgeNightBase, x: 0, y: 0 }],
  [
    ...PLINTHS.map((p, i): SceneLayer => ({ sprite: glow, x: p.x + 10, y: 19, motion: twinkle(2300 + i * 500, i * 0.4, 0.55) })),
    { sprite: aiKit(aiMoteGold, 'ai1s-night-mote-a'), x: 34, y: 30, motion: rise(6, 3400, 0.1) },
    { sprite: aiKit(aiMoteTeal, 'ai1s-night-mote-b'), x: 72, y: 31, motion: rise(5, 2900, 0.6) },
  ],
);

/* ── the vault ─────────────────────────────────────────────────────────────────────────────────── */

const lampShade = aspr('ai1s-vault-shade', ['.DXXD.', 'DXxxXD']);
const lampBulb = aspr('ai1s-vault-bulb', ['y4y']);
const vault = scene(
  'ai1s-vault',
  "Inside a bank's vault: a wall of locked deposit boxes with gold knobs, one box swung open, a steel tray on the left.",
  [{ sprite: vaultBase, x: 0, y: 0 }, { sprite: lampShade, x: VAULT_LAMP.x, y: VAULT_LAMP.y }],
  [
    { sprite: lampBulb, x: VAULT_LAMP.x + 1, y: VAULT_LAMP.y + 2, motion: twinkle(1700, 0.2, 0.7) },
    // Two box knobs catching the lamp, one pixel each, out of step.
    { sprite: aspr('ai1s-knob-a', ['y']), x: 65, y: 10, motion: twinkle(2300, 0.1, 0.3) },
    { sprite: aspr('ai1s-knob-b', ['y']), x: 35, y: 28, motion: twinkle(2900, 0.6, 0.3) },
    { sprite: aiKit(aiMoteGold, 'ai1s-vault-mote'), x: 33, y: 30, motion: rise(6, 3300, 0.5) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SID_AT = at(59, 23);
const SRI_AT = at(7, 23);
const SID_TEE = at(51, 33);

const stills: Record<string, SceneArt> = {
  // Screen 3's first card: a stock, a bond and cash, the three this lesson goes beyond.
  basics: still('ai1s-basics', 'A share paper with a gold seal, a bond paper under a teal band, and cash, side by side on a lit shelf.', shelf, [
    { sprite: share, ...SHELF_SPOTS[0] },
    { sprite: bond, ...SHELF_SPOTS[1] },
    { sprite: cash, ...SHELF_SPOTS[2] },
  ]),
  // The term Alternative investment: all four niches lit, as story beat 5 left them.
  four: still('ai1s-four', "Atlas's gallery with all four niches lit: Sid's rare tee, gold bars, a house and a crypto coin.", gallery, [
    { sprite: tee2, ...nicheItem(0) },
    { sprite: goldBars, ...nicheItem(1) },
    { sprite: house, ...nicheItem(2) },
    { sprite: crypto, ...nicheItem(3) },
  ]),
  // The term Commodity: gold, oil and grain, FINRA's own examples. The drop stands on the shelf right of the drum
  // (its bottom on row 34, as every piece's), so the barrel reads as oil, not just a barrel.
  commodities: still('ai1s-commodities', 'Three basic goods on a lit shelf: stacked gold bars, a barrel of oil with a black drop beside it, and a sheaf of wheat.', shelf, [
    { sprite: goldBars, ...SHELF_SPOTS[0] },
    { sprite: barrel, x: SHELF_SPOTS[1].x - 1, y: SHELF_SPOTS[1].y },
    { sprite: oilDrop, x: SHELF_SPOTS[1].x + 11, y: SHELF_SPOTS[1].y + 5 },
    { sprite: wheat, ...SHELF_SPOTS[2] },
  ]),
  // The term Liquidity: screen 4's three, in its order.
  liquid: still('ai1s-liquid', "A share paper, Sid's rare tee and a house side by side on the shelf, from quickest to sell to slowest.", shelf, [
    { sprite: share, ...SHELF_SPOTS[0] },
    { sprite: tee2, ...SHELF_SPOTS[1] },
    { sprite: house, ...SHELF_SPOTS[2] },
  ]),
  // The term Correlation: 2013, stocks up and gold down, the year they went opposite ways.
  apart: still('ai1s-apart', 'A share paper with a big green up arrow on one plinth, gold bars with a big amber down arrow on the other.', ledge, [
    { sprite: share, ...LEDGE_ITEMS[0] },
    { sprite: stockUpBig, x: LEDGE_ARROW_X[0], y: 24 },
    { sprite: goldBars, ...LEDGE_ITEMS[1] },
    { sprite: goldDownBig, x: LEDGE_ARROW_X[1], y: 24 },
  ]),
  // The idea Why it matters: 2008, stocks down a lot while gold went up a little.
  mix: still('ai1s-mix', 'A share paper with a big amber down arrow on one plinth, and gold bars with a small green up arrow on the other.', ledge, [
    { sprite: share, ...LEDGE_ITEMS[0] },
    { sprite: stockDownBig, x: LEDGE_ARROW_X[0], y: 24 },
    { sprite: goldBars, ...LEDGE_ITEMS[1] },
    { sprite: goldUpSmall, x: LEDGE_ARROW_X[1], y: 27 },
  ]),
  // The idea Costs to keep: a house between its tax bill and a hammer, gold bars beside it.
  costs: still('ai1s-costs', 'On the shelf: gold bars, then a house with a tax bill on one side and a hammer for repairs on the other.', shelf, [
    { sprite: goldBars, ...SHELF_SPOTS[0] },
    { sprite: taxBill, x: SHELF_SPOTS[1].x + 2, y: 27 },
    { sprite: house, x: SHELF_SPOTS[1].x + 14, y: SHELF_SPOTS[1].y },
    { sprite: hammer, x: SHELF_SPOTS[1].x + 29, y: 27 },
  ]),
  // The takeaway: back at Moon Tees, the friends and the tee, where the story began.
  friends: still('ai1s-friends', 'Back at Moon Tees: Sriyan on the left, Deon behind the counter, and Sid on the right holding his rare orange tee.', shop, [
    { sprite: sriyan, ...SRI_AT },
    { sprite: sid, ...SID_AT },
    { sprite: tee, ...SID_TEE },
  ]),
};

/* ── the art ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'ai1',
  width: 80,
  height: 60,
  frames: { shop, market, 'market-rain': marketRain, gallery, 'gallery-3': gallery3, shelf, ledge, 'ledge-night': ledgeNight, vault },
  stills,
  actors: {
    atlas,
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    tee,
    'tee-walk': teeWalk,
    'coin-sid': coinSid,
    'coin-sid-walk': coinSidWalk,
    'coin-offer': coinOffer,
    glint,
    // The gallery's things, 12x12. Each niche or spot has its own id, so nothing swaps sprites in place.
    'tee-big': tee2,
    'gold-bars': goldBars,
    house,
    crypto,
    share,
    comic,
    coffee,
    card,
    painting,
    // Screen 6's arrows.
    'stock-up-big': stockUpBig,
    'stock-down-big': stockDownBig,
    'stock-down-small': stockDownSmall,
    'gold-up-small': goldUpSmall,
    'gold-down-small': goldDownSmall,
    'gold-down-big': goldDownBig,
    // Screen 7's gold coin and the yearly fees.
    'gold-coin': goldCoin,
    fee,
  },
};

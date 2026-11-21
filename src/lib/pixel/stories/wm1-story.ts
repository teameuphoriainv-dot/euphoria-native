/**
 * WM1's story art ("Is Sid rich?"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw.
 *
 *   shop       Moon Tees on Elm Street: CF1's shop frame, IMPORTED UNCHANGED (cf1-story.ts). Of the shops
 *              the pathways draw (IF4's garage, PF1's, CF1's, BS1's front, FA1's), CF1's is the one the
 *              others most resemble: the window and moon on the left, the round crescent sign over
 *              Deon, shirts on the right, the wood counter with the gold crescent. Story beats 1 and 2.
 *   shop-rain  the same shop on a rainy night (CF1's shop-slow, unchanged), for screen 10's question.
 *   page       Sriyan's notebook open on a park table: what Sid owns on the left page, what he owes on
 *              the right. Story beats 3 to 5, the screen 3 toggle, screen 6's last state, screen 9.
 *   park       Elm Street's park at dusk: the WM kit's oak and lamp, a bench with Sriyan's jar. Screen 4.
 *   gate       the park gate at night: the low stone wall Sid's bike leans on, the lamp, the moon. Screens 6, 11.
 *   pillars    the course's house of five pillars, its five medallions unlit. Screen 7.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and screen 12's
 * question scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left at
 * (7, 23), Sid on the right at (59, 23), Deon drawn into the shop at (33, 22) by CF1's art. A held thing
 * rests just outside a hand, never on a body: Sriyan's at (21, 33), Sid's 6-wide at (53, 33).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { wmFirefly, wmLampFlame, wmLeaf, wmStar, wmStarDot } from '../scenes/wm-kit';
import { wmMoon } from '../scenes/wm-kit-c';
import { story as cf1Story } from './cf1-story';
import { GATE_LAMP, JAR_COINS, MEDALLION_AT, PARK_LAMP, pageTable, parkDusk, parkGate, pillars } from './wm1-places';
import {
  arrowDown,
  arrowUp,
  atlas,
  bike,
  bikeGone,
  bikeGoneNight,
  cash,
  coinPay,
  coinSid,
  coinSri,
  debt,
  glint,
  medEarn,
  medInvest,
  medProtect,
  medSave,
  medTransfer,
  notebook,
  payout,
  phone,
  phones,
  placeBank,
  placeCard,
  placeCardGone,
  placeNote,
  poof,
  poofNight,
  premium,
  puff,
  save1,
  save2,
  save3,
  save4,
  seal,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  wspr,
} from './wm1-props';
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
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt =>
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], [...frame.layers]);

const twinkle = (periodMs: number, phase: number, min = 0.25) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });
const sway = (amp: number, periodMs: number, phase: number) => ({ kind: 'drift' as const, amp, periodMs, phase });

/* ── Moon Tees, CF1's drawing ──────────────────────────────────────────────────────────────────── */

const shop = cf1Story.frames.shop;
const shopRain = cf1Story.frames['shop-slow'];

/* ── the notebook on the table ─────────────────────────────────────────────────────────────────── */

/** A moth at the lamp's edge, two wing beats. */
const moth = wspr('wm1s-moth', ['x.x', '.X.'], { frames: [['x.x', '.X.'], ['.x.', 'xXx']], frameMs: 180 });
/** The lamp's warm light on the table's corner, breathing. */
const lampWarm = wspr('wm1s-lamp-warm', ['cc.', 'c..']);
const page = scene(
  'wm1s-page',
  "Sriyan's notebook lies open on a wooden table at night, lamplight falling across its two cream pages, a pencil at the foot of the right page.",
  [{ sprite: pageTable, x: 0, y: 0 }],
  [
    { sprite: moth, x: 1, y: 2, motion: sway(2, 2300, 0.2) },
    { sprite: lampWarm, x: 0, y: 0, motion: twinkle(2900, 0.4, 0.6) },
    { sprite: wmFirefly, x: 76, y: 47, motion: rise(5, 3600, 0.3) },
  ],
);

/* ── the park at dusk ──────────────────────────────────────────────────────────────────────────── */

const lampFlame = (at: { x: number; y: number }): SceneLayer => ({ sprite: wmLampFlame, x: at.x + 1, y: at.y + 3 });
const park = scene(
  'wm1s-park',
  "Elm Street's park at dusk: a big oak on the left, a wooden bench with a glass jar on it, an iron lamp on the right, rooftops against a sunset.",
  [{ sprite: parkDusk, x: 0, y: 0 }],
  [
    lampFlame(PARK_LAMP),
    { sprite: wmStar, x: 47, y: 3, motion: twinkle(2600, 0.2, 0.3) },
    { sprite: wmStarDot, x: 61, y: 6, motion: twinkle(1900, 0.7, 0.2) },
    { sprite: wmLeaf, x: 14, y: 22, motion: sway(2, 2700, 0.1) },
    { sprite: wmFirefly, x: 4, y: 39, motion: rise(5, 3300, 0.5) },
    { sprite: wmFirefly, x: 52, y: 40, motion: rise(4, 2900, 0.15) },
  ],
);

/* ── the park gate at night ────────────────────────────────────────────────────────────────────── */

const gate = scene(
  'wm1s-gate',
  "The park's iron gate on Elm Street at night: a low stone wall under a glowing lamp, the fence and hedge behind it, the moon above.",
  [{ sprite: parkGate, x: 0, y: 0 }, { sprite: wmMoon, x: 64, y: 4 }],
  [
    lampFlame(GATE_LAMP),
    { sprite: moth, x: 69, y: 19, motion: sway(2, 2100, 0.6) },
    { sprite: wmStar, x: 56, y: 9, motion: twinkle(2400, 0.3, 0.3) },
    { sprite: wmStarDot, x: 22, y: 4, motion: twinkle(1700, 0.1, 0.2) },
    { sprite: wmStarDot, x: 33, y: 13, motion: twinkle(2200, 0.6, 0.2) },
    { sprite: wmFirefly, x: 20, y: 38, motion: rise(5, 3500, 0.4) },
  ],
);

/* ── the house of five pillars ─────────────────────────────────────────────────────────────────── */

/** Lamplight in the four doorways, breathing. */
const doorGlow = wspr('wm1s-door-glow', Array.from({ length: 13 }, () => 'G.............G.............G.............G'));
const pillarsFrame = scene(
  'wm1s-pillars',
  'A marble house of five pillars at night. On its frieze, five round medallions: a coin, a jar, a rising arrow, a shield and a key.',
  [{ sprite: pillars, x: 0, y: 0 }],
  [
    { sprite: doorGlow, x: 18, y: 29, motion: twinkle(3400, 0, 0.3) },
    { sprite: wmStarDot, x: 8, y: 3, motion: twinkle(2100, 0.2, 0.2) },
    { sprite: wmStarDot, x: 71, y: 2, motion: twinkle(2600, 0.6, 0.2) },
    { sprite: wmFirefly, x: 6, y: 52, motion: rise(5, 3200, 0.3) },
    { sprite: wmFirefly, x: 73, y: 53, motion: rise(4, 2800, 0.7) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
/** Sid's bike leaning on the gate's low wall (wm1.ts RACK_BIKE). */
const RACK_BIKE = { x: 34, y: 34 } as const;
const SID_HOLDS = { x: 53, y: 33 } as const;
/** The page's item slots (wm1.ts uses the same spots). */
const SLOT = { bike: { x: 9, y: 20 }, phones: { x: 11, y: 31 }, cash: { x: 12, y: 40 }, debt: { x: 51, y: 20 } } as const;
const MEDS = [medEarn, medSave, medInvest, medProtect, medTransfer];

const stills: Record<string, SceneArt> = {
  net: still(
    'wm1s-net',
    "Sriyan's notebook page: Sid's bike, headphones and a gold coin on the left, a teal note of what he owes on the right.",
    page,
    [
      { sprite: bike, ...SLOT.bike },
      { sprite: phones, ...SLOT.phones },
      { sprite: cash, ...SLOT.cash },
      { sprite: debt, ...SLOT.debt },
    ],
  ),
  below: still(
    'wm1s-below',
    'A notebook page with one small coin on the own side, and three teal notes of money owed piled on the other.',
    page,
    [
      { sprite: cash, ...SLOT.cash },
      { sprite: debt, x: 47, y: 18 },
      { sprite: debt, x: 52, y: 24 },
      { sprite: debt, x: 57, y: 30 },
    ],
  ),
  kept: still(
    'wm1s-kept',
    'In the park at dusk, Sriyan stands by his jar of four saved coins. Sid stands on the other side with empty hands.',
    park,
    [
      { sprite: sriyan, ...SRIYAN_AT },
      ...[save1, save2, save3, save4].map((sprite, k) => ({ sprite, ...JAR_COINS[k] })),
      { sprite: sid, ...SID_AT },
    ],
  ),
  insured: still(
    'wm1s-insured',
    "At the park gate at night, a white dashed outline where Sid's bike leaned on the wall. A gold seal floats above, and a gold coin rests by Sid's hand.",
    gate,
    [
      { sprite: bikeGoneNight, ...RACK_BIKE },
      { sprite: seal, x: 44, y: 6 },
      { sprite: sid, ...SID_AT },
      { sprite: payout, ...SID_HOLDS },
    ],
  ),
  five: still(
    'wm1s-five',
    'The house of five pillars at night with all five medallions lit gold: a coin, a jar, a rising arrow, a shield and a key.',
    pillarsFrame,
    MEDS.map((sprite, i) => ({ sprite, ...MEDALLION_AT[i] })),
  ),
  friends: still(
    'wm1s-friends',
    'Sriyan with his notebook and Sid stand on either side of Deon at the Moon Tees counter, under the round moon sign.',
    shop,
    [
      { sprite: sriyan, ...SRIYAN_AT },
      { sprite: notebook, ...SRIYAN_HOLDS },
      { sprite: sid, ...SID_AT },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'wm1',
  width: 80,
  height: 60,
  frames: { shop, 'shop-rain': shopRain, page, park, gate, pillars: pillarsFrame },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'coin-pay': coinPay,
    notebook,
    cash,
    bike,
    'bike-gone': bikeGone,
    'bike-gone-night': bikeGoneNight,
    phones,
    debt,
    'coin-sri': coinSri,
    'coin-sid': coinSid,
    'save-1': save1,
    'save-2': save2,
    'save-3': save3,
    'save-4': save4,
    'arrow-up': arrowUp,
    'arrow-down': arrowDown,
    seal,
    payout,
    'place-bank': placeBank,
    'place-card': placeCard,
    'place-card-gone': placeCardGone,
    'place-note': placeNote,
    phone,
    'med-earn': medEarn,
    'med-save': medSave,
    'med-invest': medInvest,
    'med-protect': medProtect,
    'med-transfer': medTransfer,
    glint,
    poof,
    'poof-night': poofNight,
    puff,
    premium,
  },
  // Back to front: the cast, then what lies on a page or in a hand, then money, then light and Atlas.
  order: [
    'sriyan',
    'sid',
    'bike',
    'phones',
    'debt',
    'place-bank',
    'place-card',
    'place-note',
    'phone',
    'notebook',
    'cash',
    'coin-pay',
    'coin-sri',
    'coin-sid',
    'save-1',
    'save-2',
    'save-3',
    'save-4',
    'arrow-up',
    'arrow-down',
    'seal',
    'premium',
    'payout',
    'med-earn',
    'med-save',
    'med-invest',
    'med-protect',
    'med-transfer',
    'poof',
    'poof-night',
    'puff',
    'glint',
    'atlas',
  ],
};

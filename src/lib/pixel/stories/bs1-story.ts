/**
 * BS1's story art ("The shop next door"): every picture the native lesson's story, toggle, term and
 * takeaway cards and its question scenes draw. One made-up shop, Moon Tees, on Elm Street at night, in
 * the Business Strategy kit's colours (stone greys lit gold, the house in orchid and gold, a red rival).
 *
 *   shop        Moon Tees from the street: Deon at his counter, a rail of plain white tees. Beat 1.
 *   next-door   the big new shop next door, its window piled with plain tees, a plain tee in Moon Tees'
 *               corner. Beat 2.
 *   next-door-team  the same after the plan, a team shirt in Moon Tees' corner: the "Cost less" and
 *               "It copies" toggle states, a practice scene.
 *   back-room   Moon Tees' back room: the planning board, the work table, Deon. Beats 3 and 4, the
 *               trade-off toggle, a check scene.
 *   shop-team   Moon Tees after the plan: custom team shirts and a team pennant. Beat 5, the "Be
 *               different" and "Hard to copy" states, the takeaway.
 *   board       the planning board close up, the crescent pinned in the middle: the five forces.
 *
 * Stills are frames with their actors stamped in, for the Term and Takeaway cards and the true/false
 * scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (bs1.ts's coordinates; story-motion-pin plays them): Sriyan on the left at (7, 23),
 * Sid on the right at (59, 23), Deon drawn into the shop and the back room at DEON_AT. Pixel Atlas floats
 * right of Moon Tees at (63, 5) (open sky in beat 1, the big shop's upper wall in beat 5), or on the bare
 * wall left of the board at (7, 5).
 *
 * COMPOSED FROM bs1-places and bs1-props, the shared cast, and the Business Strategy kit's lantern and
 * castle (scenes/bs-kit*.ts), all read-only. Every frame keeps a moving layer, framed layers stay inside
 * 32x32 and rest costs stay under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { bsMoatKeep } from '../scenes/bs-kit';
import { bsLantern } from '../scenes/bs-kit-c';
import { ifCompose, ifGoldMote, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { grid, rowsOf, spr } from './if1-props';
import {
  arrowDownLeft,
  arrowDownRight,
  arrowLeft,
  arrowRight,
  arrowUpRight,
  atlas,
  binders,
  cardBuyers,
  cardCut,
  cardCutX,
  cardNew,
  cardRival,
  cardSub,
  cardSupplier,
  cardTeam,
  coach,
  coachWalk,
  glint,
  notebook,
  pileGhost,
  pilePlain,
  pileTeam,
  shopperA,
  shopperAWalk,
  shopperB,
  shopperBWalk,
  sid,
  sidWalk,
  signCustom,
  sriyan,
  sriyanWalk,
  teeTeam,
} from './bs1-props';
import { backRoom, BIG_SIGN, boardClose, nextDoor, paper, ROOM_LANTERN, SHOP_BULB, SHOP_SIGN, shopFront, STREET_LANTERN } from './bs1-places';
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
  scene(id, label, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps], frame.layers);

const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── Moon Tees on Elm Street ───────────────────────────────────────────────────────────────────── */

const bulbGlow = spr('bs1s-bulb', ['4y4']);
const sconce = spr('bs1s-sconce', ['y']);
const streetSky: SceneLayer[] = [
  { sprite: ifStarBig, x: 26, y: 2, motion: twinkle(2300, 0.1, 0.3) },
  { sprite: ifStar, x: 54, y: 3, motion: twinkle(1800, 0.4) },
  { sprite: ifStar, x: 76, y: 9, motion: twinkle(2600, 0.7) },
  { sprite: ifStar, x: 18, y: 7, motion: twinkle(2100, 0.25) },
];
const shopLights: SceneLayer[] = [
  { sprite: bulbGlow, x: SHOP_BULB.x, y: SHOP_BULB.y, motion: twinkle(1700, 0.2, 0.75) },
  { sprite: bsLantern, x: STREET_LANTERN.x, y: STREET_LANTERN.y },
  { sprite: sconce, x: 31, y: 11, motion: twinkle(1500, 0.1, 0.5) },
  { sprite: sconce, x: 50, y: 11, motion: twinkle(1500, 0.6, 0.5) },
  { sprite: spr('bs1s-sign-glint', ['y']), x: SHOP_SIGN.x + 3, y: SHOP_SIGN.y + 2, motion: twinkle(2900, 0.5, 0.4) },
];
const shopLayers: SceneLayer[] = [...shopLights, ...streetSky];
/** After the plan the big shop's wall fills the right of the sky, so no star twinkles on it. */
const shopTeamLayers: SceneLayer[] = [...shopLights, ...streetSky.filter((l) => l.x < 60)];

const shop = scene(
  'bs1s-shop',
  'Moon Tees on Elm Street at night: an orchid and gold awning under a gold crescent sign, Deon at his counter, a rail of plain white tees.',
  [{ sprite: shopFront('plain'), x: 0, y: 0 }],
  shopLayers,
);

const shopTeam = scene(
  'bs1s-shop-team',
  "Moon Tees after its plan: custom team shirts in orchid and gold on the rail and the shelf, a team pennant, Deon at his counter. The big shop's red and white awning and bright window are next door on the right.",
  [{ sprite: shopFront('team'), x: 0, y: 0 }],
  shopTeamLayers,
);

/* ── the big shop next door ────────────────────────────────────────────────────────────────────── */

/** Bulbs along the big sign's lower edge, two strings out of step, so they chase. */
const signBulbs = (k: number) => spr(`bs1s-sign-bulbs-${String(k)}`, [Array.from({ length: BIG_SIGN.x1 - BIG_SIGN.x0 + 1 }, (_, x) => ((x + k) % 4 === 0 ? 'y' : '.')).join('')]);
const nextDoorLayers: SceneLayer[] = [
  ...[0, 2].map((k) => ({ sprite: signBulbs(k), x: BIG_SIGN.x0, y: 14, motion: twinkle(1100, k / 4, 0.3) })),
  { sprite: ifStar, x: 6, y: 2, motion: twinkle(2300, 0.3) },
  { sprite: ifStar, x: 13, y: 4, motion: twinkle(1900, 0.8) },
  { sprite: bulbGlow, x: 6, y: 21, motion: twinkle(1700, 0.5, 0.75) },
];
/** Beat 2: Moon Tees still sells plain tees, so a white one hangs in its corner. */
const nextDoorFrame = scene(
  'bs1s-next-door',
  "The big new shop next door to Moon Tees: a red sign, a red and white awning, a long bright window piled high with plain white tees, a glass door.",
  [{ sprite: nextDoor('plain'), x: 0, y: 0 }],
  nextDoorLayers,
);
/** After the plan (the toggles, a practice scene): Moon Tees' corner shows a team shirt instead. */
const nextDoorTeamFrame = scene(
  'bs1s-next-door-team',
  "The big shop next door to Moon Tees: a red sign, a red and white awning, a long bright window piled high with plain white tees. Moon Tees' corner shows a team shirt.",
  [{ sprite: nextDoor('team'), x: 0, y: 0 }],
  nextDoorLayers,
);

/* ── the back room and its board ───────────────────────────────────────────────────────────────── */

const roomLayers: SceneLayer[] = [
  { sprite: bsLantern, x: ROOM_LANTERN.x, y: ROOM_LANTERN.y },
  { sprite: ifGoldMote, x: 67, y: 16, motion: drift(5, 3100, 0.2) },
  { sprite: ifGoldMote, x: 59, y: 12, motion: drift(4, 2700, 0.7) },
];
const backRoomFrame = scene(
  'bs1s-back-room',
  "Moon Tees' back room: a cork planning board with Sriyan's notes pinned on it, a work table with Deon behind it, a hanging lantern, shelves of folded shirts.",
  [{ sprite: backRoom(), x: 0, y: 0 }],
  roomLayers,
);

const board = scene(
  'bs1s-board',
  "The planning board close up: Moon Tees' gold crescent pinned on a sheet in the middle of the cork.",
  [{ sprite: boardClose(), x: 0, y: 0 }],
  [
    { sprite: ifGoldMote, x: 30, y: 44, motion: drift(5, 3300, 0.1) },
    { sprite: ifGoldMote, x: 52, y: 47, motion: drift(4, 2900, 0.6) },
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const FRIENDS: IfStamp[] = [
  { sprite: sriyan, ...SRIYAN_AT },
  { sprite: sid, ...SID_AT },
];
/** The forces' cards and arrows on the close-up board (bs1.ts places the same at the same spots). */
export const FORCES = {
  new: { card: { x: 8, y: 7 }, arrow: { x: 23, y: 15 } },
  rival: { card: { x: 7, y: 23 }, arrow: { x: 22, y: 27 } },
  buyers: { card: { x: 8, y: 43 }, arrow: { x: 23, y: 37 } },
  supplier: { card: { x: 60, y: 23 }, arrow: { x: 51, y: 27 } },
  sub: { card: { x: 59, y: 7 }, arrow: { x: 51, y: 15 } },
} as const;

/** A big sheet of the kit's parchment for the moat still, with Sriyan's castle drawn on it. */
const moatSheet = (() => {
  const g = grid(31, 22);
  paper(g, 0, 0, 30, 21);
  return spr('bs1s-moat-sheet', rowsOf(g));
})();

const stills: Record<string, SceneArt> = {
  advantage: still(
    'bs1s-advantage',
    'Moon Tees with its custom team shirts: a new orchid and gold team shirt lies on the counter, Sriyan and Sid on either side of Deon.',
    shopTeam,
    [...FRIENDS, { sprite: teeTeam, x: 24, y: 30 }],
  ),
  'trade-off': still(
    'bs1s-trade-off',
    "In the back room, a stack of team shirts sits on Deon's table. Where the plain tees were, only a grey outline is left.",
    backRoomFrame,
    [...FRIENDS, { sprite: pileGhost, x: 23, y: 31 }, { sprite: pileTeam, x: 48, y: 31 }],
  ),
  plan: still(
    'bs1s-plan',
    "The plan on the back room board: Sriyan's notes and a card with a team shirt. Sriyan, Deon and Sid stand round the table.",
    backRoomFrame,
    [...FRIENDS, { sprite: cardTeam, x: 40, y: 6 }],
  ),
  moat: still(
    'bs1s-moat',
    "On the planning board, a sheet with a castle drawn on it, ringed by a moat of blue water.",
    board,
    [{ sprite: moatSheet, x: 25, y: 18 }, { sprite: bsMoatKeep, x: 28, y: 20 }],
  ),
  five: still(
    'bs1s-five',
    "The planning board with five cards round Moon Tees' crescent, each with a chalk arrow pointing in: the rival, new shops, buyers, the supplier and a cap.",
    board,
    [
      { sprite: cardNew, ...FORCES.new.card },
      { sprite: arrowDownRight, ...FORCES.new.arrow },
      { sprite: cardRival, ...FORCES.rival.card },
      { sprite: arrowRight, ...FORCES.rival.arrow },
      { sprite: cardBuyers, ...FORCES.buyers.card },
      { sprite: arrowUpRight, ...FORCES.buyers.arrow },
      { sprite: cardSupplier, ...FORCES.supplier.card },
      { sprite: arrowLeft, ...FORCES.supplier.arrow },
      { sprite: cardSub, ...FORCES.sub.card },
      { sprite: arrowDownLeft, ...FORCES.sub.arrow },
    ],
  ),
  three: still(
    'bs1s-three',
    'Sriyan and Sid on either side of Deon at the Moon Tees counter, the custom team shirts behind him, under the crescent sign.',
    shopTeam,
    FRIENDS,
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'bs1',
  width: 80,
  height: 60,
  frames: {
    shop,
    'shop-team': shopTeam,
    'next-door': nextDoorFrame,
    'next-door-team': nextDoorTeamFrame,
    'back-room': backRoomFrame,
    board,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'shopper-a': shopperA,
    'shopper-a-walk': shopperAWalk,
    'shopper-b': shopperB,
    'shopper-b-walk': shopperBWalk,
    coach,
    'coach-walk': coachWalk,
    notebook,
    'tee-team': teeTeam,
    'pile-plain': pilePlain,
    'pile-ghost': pileGhost,
    'pile-team': pileTeam,
    binders,
    'sign-custom': signCustom,
    'card-cut': cardCut,
    'card-cut-x': cardCutX,
    'card-rival': cardRival,
    'card-new': cardNew,
    'card-buyers': cardBuyers,
    'card-supplier': cardSupplier,
    'card-sub': cardSub,
    'arrow-r': arrowRight,
    'arrow-l': arrowLeft,
    'arrow-dr': arrowDownRight,
    'arrow-dl': arrowDownLeft,
    'arrow-ur': arrowUpRight,
    glint,
  },
  // Back to front: people, then what lies on the table and the board, then light and Atlas.
  order: [
    'shopper-b',
    'shopper-a',
    'coach',
    'sriyan',
    'sid',
    'pile-plain',
    'pile-team',
    'tee-team',
    'binders',
    'sign-custom',
    'card-cut',
    'card-rival',
    'card-new',
    'card-buyers',
    'card-supplier',
    'card-sub',
    'arrow-r',
    'arrow-l',
    'arrow-dr',
    'arrow-dl',
    'arrow-ur',
    'notebook',
    'glint',
    'atlas',
  ],
};

/**
 * IF19's story art ("Deon's hot stock", behavioral investing pitfalls): every picture the native
 * lesson's story, toggle, term, idea and takeaway cards and its question scenes draw. Moon Tees from
 * lesson 4, the Friday fund box from lesson 8, on the IF opener's moonlit night.
 *
 *   friday-busy   IF8's busy Friday (IF4's busy driveway with the fund box), imported as it is. Beat 1.
 *   friday        IF8's Friday driveway with the fund box, imported as it is. Beats 2 to 5, screen 8,
 *                 screen 2's question scene, and five stills.
 *   board-rise    Skyhop's price in chalk on a board on the garage wall under a hanging lamp: calm
 *                 swings, then the fast climb to the top. Screens 3 and 7.
 *   board-turn    the same, the line turning at the top. Screen 3.
 *   board-drop    the same, the line crashing down. Screens 3, 7, 10 and 11.
 *   board-maybe   the same, two dashed maybes from the low: a climb back, or a fall to $0. Screen 7.
 *   bench         IF4's workbench close up, imported as it is. Screen 4's coin flip.
 *   skyhop-open   Skyhop's drone shop at night, lit and busy, drones flying out. Screens 5 and 6.
 *   skyhop-shut   the same shop gone dark: sign off, unsold drones, shutter down. Screen 5.
 *
 * FIGURES DRAWN INTO THE ART: Deon (cast.ts) at IF4's DEON_AT (33, 22) in friday and friday-busy (they
 * are IF8's frames) and in the stills made from friday. story-motion-pin finds him on its own
 * (findFigures); no person or label may touch him, props may (his things stand on the table in front of
 * him). No other person is drawn into any frame; the survey still's ten small people are a still only.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left
 * at (7, 23), Sid on the right at (61, 23) (IF8's spot), his phone at (57, 31), Atlas in the sky at
 * (62, 5). Every figure, prop at rest and label spot is at least five pixels inside each edge, and no
 * frame puts anything meaningful in that feather.
 *
 * COMPOSED FROM the kit, IF1's lamp, IF4's moon and bench, IF8's Friday frames and fund crate, all
 * imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs
 * stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFirefly, ifFlame, ifGoldMote, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { lanternHead, spr } from './if1-props';
import { BEACON, BOARD, BOARD_LAMP, boardWall, shopFront, type BoardStage } from './if19-places';
import {
  arrowDown,
  bragA,
  bragB,
  bragC,
  coin20,
  dotBuy,
  dotSell,
  drone,
  droneLate,
  fansDim,
  fansLit,
  fearA,
  fearB,
  feelDown,
  feelUp,
  flipCoin,
  glint,
  phone,
  phoneWalk,
  pile100,
  pile60,
  skyhop,
  think,
} from './if19-props';
import { smallMoon } from './if4-places';
import { story as if4 } from './if4-story';
import { CRATE, fundCrate } from './if8-places';
import { fallTrail } from './if8-props';
import { story as if8 } from './if8-story';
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
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });
const hover = (periodMs: number, phase: number) => ({ kind: 'bob' as const, amp: 1, periodMs, phase });

/* ── Friday at Moon Tees: IF8's own frames, imported as they are ───────────────────────────────── */

const friday = if8.frames.friday;
const fridayBusy = if8.frames['friday-busy'];
const if4Bench = if4.frames.bench;
if (!friday || !fridayBusy || !if4Bench) throw new Error('if19: IF8 friday frames or IF4 bench missing');

/**
 * IF4's workbench for screen 4's coin flip, with one addition: the coin's soft shadow on the bench top,
 * cast right of where it lands at (36, 27). The coin's foot is a pixel above the bench (its rest spot is
 * the lesson data's), and without a shadow under it the coin read as floating at 4x.
 */
const coinShadow = spr('if19s-coin-shadow', ['AAAAAA']);
const bench = still(
  'if19s-bench',
  'The workbench close up under a lamp, a bare wooden top with room for a coin flip.',
  if4Bench,
  [{ sprite: coinShadow, x: 38, y: 36 }],
);

/* ── the chalkboard ────────────────────────────────────────────────────────────────────────────── */

const BOARD_LABELS: Record<BoardStage, string> = {
  rise: "A chalkboard on Moon Tees' garage wall under a hanging lamp, with Skyhop's price drawn in chalk: small swings, then a fast climb to a peak.",
  turn: "The chalkboard under the lamp: Skyhop's price climbs fast, then turns at the peak and starts to slide down.",
  drop: "The chalkboard under the lamp: Skyhop's price climbs fast, turns at the peak, then plunges.",
  maybe: "The chalkboard under the lamp: after Skyhop's price plunges, two dashed chalk paths split from the low point, one climbing back and one falling to the bottom.",
};
const board = (stage: BoardStage): SceneArt =>
  scene(`if19s-board-${stage}`, BOARD_LABELS[stage], [{ sprite: boardWall(stage), x: 0, y: 0 }, { sprite: lanternHead, x: BOARD_LAMP.x, y: BOARD_LAMP.y }], [
    { sprite: ifFlame, x: BOARD_LAMP.x + 1, y: BOARD_LAMP.y + 3 },
    // The lamp catching the frame's top rail, and chalk dust drifting up off the tray.
    { sprite: spr(`if19s-rail-glint-${stage}`, ['y']), x: BOARD.x + 26, y: BOARD.y, motion: twinkle(2600, 0.3, 0.3) },
    { sprite: { ...ifGoldMote, id: `if19s-mote-${stage}` }, x: 49, y: 5, motion: drift(3, 3300, 0.2) },
    { sprite: spr(`if19s-dust-${stage}`, ['x']), x: 66, y: 46, motion: drift(4, 3900, 0.6) },
  ]);

/* ── Skyhop's shop ─────────────────────────────────────────────────────────────────────────────── */

const shopStage = (open: boolean): IfStamp[] => [
  { sprite: ifStage, x: 0, y: 0 },
  { sprite: smallMoon, x: 0, y: 0 },
  { sprite: shopFront(open), x: 0, y: 0 },
];
const sky: SceneLayer[] = [
  { sprite: ifStar, x: 47, y: 10, motion: twinkle(2300, 0.2) },
  { sprite: ifStarBig, x: 70, y: 15, motion: twinkle(2700, 0.7, 0.3) },
];
const shopOpen = scene(
  'if19s-skyhop-open',
  "Skyhop's drone shop at night: its sign glowing with a white chevron, its window warm and full of drones, its door open with light spilling out. Two drones carry parcels out of the door.",
  shopStage(true),
  [
    { sprite: spr('if19s-beacon', ['B']), x: BEACON.x + 1, y: BEACON.y, motion: twinkle(1400, 0, 0.15) },
    { sprite: spr('if19s-neon', ['b']), x: 13, y: 21, motion: twinkle(3100, 0.4, 0.6) },
    { sprite: drone, x: 41, y: 35, motion: hover(1300, 0.1) },
    { sprite: droneLate, x: 49, y: 31, motion: drift(4, 2600, 0.55) },
    ...sky,
  ],
);
const shopShut = scene(
  'if19s-skyhop-shut',
  "Skyhop's shop at night gone dark: its sign unlit, unsold drones on both shelves of a dark window, and a shutter pulled down over the door.",
  shopStage(false),
  [...sky, { sprite: ifFirefly, x: 64, y: 40, motion: drift(5, 3900, 0.4) }],
);

/* ── stills (term, idea and takeaway cards, and two question scenes; never pixel Atlas) ─────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 61, y: 23 } as const;
const PHONE_AT = { x: 57, y: 31 } as const;
const FRIENDS: IfStamp[] = [
  { sprite: sriyan, ...SRIYAN_AT },
  { sprite: sid, ...SID_AT },
  { sprite: phone, ...PHONE_AT },
];
const BRAGS: IfStamp[] = [
  { sprite: bragA, x: 24, y: 7 },
  { sprite: bragB, x: 36, y: 5 },
  { sprite: bragC, x: 48, y: 8 },
];
const SKY_ARROW: IfStamp = { sprite: arrowDown, x: 37, y: 6 };

/** IF8's fund crate (lesson 8's story beat 2) cut to its box and the shadow it throws: 30x20 from (17, 18). */
const crate = spr(
  'if19s-fund-crate',
  fundCrate().rows.slice(CRATE.y, CRATE.y + 20).map((r) => r.slice(CRATE.x, CRATE.x + CRATE.w + 5)),
);

/** The moonlit field with nothing on it but two stars and a firefly, for the survey still. */
const field = scene('if19s-field', 'The moonlit field at night.', [{ sprite: ifStage, x: 0, y: 0 }], [
  { sprite: ifStar, x: 40, y: 7, motion: twinkle(2300, 0.2) },
  { sprite: ifStarBig, x: 62, y: 10, motion: twinkle(2700, 0.6, 0.3) },
  { sprite: ifFirefly, x: 72, y: 30, motion: drift(5, 3600, 0.3) },
]);
/**
 * Ten young people in a row on the field, feet on row 46, each over a soft shadow cast to the right.
 * The lit five stand in a soft pool of their own orchid light, so the row splits into halves at a glance.
 */
const fanShadow = spr('if19s-fan-shadow', ['.vvvvv']);
const litPool = spr('if19s-lit-pool', [
  '....E.E.E.E.E.E.E.E.E.E.E.E....',
  '..E.EEEEEEEEEEEEEEEEEEEEEEE.E..',
  'E.EEEEEEEEEEEEEEEEEEEEEEEEEEE.E',
  '..E.EEEEEEEEEEEEEEEEEEEEEEE.E..',
  '....E.E.E.E.E.E.E.E.E.E.E.E....',
]);
const FANS: IfStamp[] = [{ sprite: litPool, x: 9, y: 44 }, ...Array.from({ length: 10 }, (_, k) => [
  { sprite: fanShadow, x: 10 + k * 6, y: 47 },
  { sprite: (k < 5 ? fansLit[k] : fansDim[k - 5]) ?? fanShadow, x: 11 + k * 6, y: 35 },
]).flat()];

const stills: Record<string, SceneArt> = {
  'left-out': still(
    'if19s-left-out',
    'Deon at his table with a pile of gold coins while chat bubbles with green up arrows float over Moon Tees. Sriyan stands on the left; Sid holds up his glowing phone on the right.',
    friday,
    [...FRIENDS, ...BRAGS, { sprite: pile100, x: 40, y: 27 }],
  ),
  half: still(
    'if19s-half',
    'Ten young people stand in a row under the moon. The five on the left wear purple and are lit up; the other five are in grey.',
    field,
    FANS,
  ),
  crowd: still(
    'if19s-crowd',
    "On the chalkboard, Skyhop's price line shoots up while chat bubbles with green up arrows crowd beside the climb.",
    board('rise'),
    [{ sprite: bragA, x: 12, y: 20 }, { sprite: bragB, x: 22, y: 15 }, { sprite: bragC, x: 32, y: 10 }],
  ),
  'coin-arrows': still(
    'if19s-coin-arrows',
    'A gold coin on the workbench, a small green up arrow on its left and an amber down arrow twice as tall on its right.',
    bench,
    [{ sprite: flipCoin, x: 36, y: 27 }, { sprite: feelUp, x: 18, y: 30 }, { sprite: feelDown, x: 53, y: 24 }],
  ),
  drop: still(
    'if19s-drop',
    'A big amber down arrow over Moon Tees. Deon has his purple Skyhop card on his table; Sriyan stands on the left and Sid holds his phone on the right.',
    friday,
    [...FRIENDS, SKY_ARROW, { sprite: skyhop, x: 40, y: 31 }],
  ),
  sold: still(
    'if19s-sold',
    'Under a big amber down arrow, a smaller pile of gold coins sits on the table where Deon had his Skyhop card. Sriyan and Sid stand on either side.',
    friday,
    [...FRIENDS, SKY_ARROW, { sprite: pile60, x: 40, y: 31 }],
  ),
  'two-funds': still(
    'if19s-two-funds',
    'Two identical fund crates side by side on the workbench under a lamp, each full of small pieces of four companies.',
    if4Bench,
    [{ sprite: crate, x: 9, y: 18 }, { sprite: crate, x: 41, y: 18 }],
  ),
  plan: still(
    'if19s-plan',
    'A Friday at Moon Tees: a gold coin drops into the fund box beside Deon, with Sriyan and Sid on either side.',
    friday,
    [...FRIENDS, { sprite: fallTrail, x: 49, y: 20 }, { sprite: coin20, x: 48, y: 24 }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if19',
  width: 80,
  height: 60,
  frames: {
    friday,
    'friday-busy': fridayBusy,
    'board-rise': board('rise'),
    'board-turn': board('turn'),
    'board-drop': board('drop'),
    'board-maybe': board('maybe'),
    bench,
    'skyhop-open': shopOpen,
    'skyhop-shut': shopShut,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    'coin-20': coin20,
    'pile-100': pile100,
    'pile-60': pile60,
    skyhop,
    phone,
    'phone-walk': phoneWalk,
    'brag-a': bragA,
    'brag-b': bragB,
    'brag-c': bragC,
    'fear-a': fearA,
    'fear-b': fearB,
    think,
    'arrow-down': arrowDown,
    'flip-coin': flipCoin,
    'feel-up': feelUp,
    'feel-down': feelDown,
    'dot-buy': dotBuy,
    'dot-sell': dotSell,
    glint,
  },
  // Back to front. The phone lies over Sid's hand; the piles and the card stand on the table over Deon
  // (he is frame art); the coin over them; bubbles, arrows, a glint and Atlas are light and air.
  order: [
    'sriyan',
    'sid',
    'phone',
    'pile-100',
    'pile-60',
    'skyhop',
    'coin-20',
    'flip-coin',
    'feel-up',
    'feel-down',
    'dot-buy',
    'dot-sell',
    'arrow-down',
    'brag-a',
    'brag-b',
    'brag-c',
    'fear-a',
    'fear-b',
    'think',
    'glint',
    'atlas',
  ],
};

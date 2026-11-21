/**
 * GE1's story art ("The harbor fair"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw. One evening at the harbor fair, in the Global Economics
 * pathway's own world (a harbor at dusk), with the shared cast: Sid, Sriyan and Deon of Moon Tees.
 *
 *   fair       the Moon Tees stall on the boardwalk at dusk: a striped awning, Deon behind his table,
 *              two empty shirt rails, the Ferris wheel turning behind, the sun going down over the
 *              water. Story beats 1 to 3, the screen 3 and screen 8 toggles, most question scenes.
 *   fair-late  the same an hour before closing: night sky, the wheel's bulbs and the boardwalk's light
 *              strings lit. Story beats 4 and 5, the screen 6 toggle.
 *   list       Sriyan's notebook open on the table: his three choices, best first (screen 4).
 *   town       the whole harbor town from the hill: the fair, the port, the houses (screen 8).
 *   country    the whole country from high above: coast, fields, mountains, cities and roads (screen 8).
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and the true or
 * false scene. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on the
 * left at (7, 23), Sid always on the right at (59, 23), Deon drawn into the fair frames at DEON_AT. A held
 * thing rests just outside a hand, never on a body: Sriyan's at (21, 33), Sid's 6-wide coin at (53, 33),
 * his 7-wide ticket at (52, 33).
 *
 * Every frame keeps moving layers, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). The GE kit's small moving bits (stars, gulls, the low-sun shimmer, smoke, beacons)
 * are used as layers as they are: a layer keeps its own palette, so nothing is re-coloured.
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { geGull, geLater, geShimmer, geSmoke, geStar, geStarBig } from '../scenes/ge-kit';
import {
  atlas,
  box,
  can,
  check,
  coin,
  glint,
  hoodGhost,
  hoodL,
  hoodOut,
  hoodR,
  ink,
  inkEmpty,
  itemBoats,
  itemBoatsDim,
  itemHelp,
  itemWheel,
  itemWheelLit,
  pay,
  plans,
  sid,
  sidWalk,
  spr,
  sriyan,
  sriyanWalk,
  teeGhost,
  teeL,
  teeOut,
  teeR,
  ticket,
  ticketGhost,
  wants,
} from './ge1-props';
import {
  bulbString,
  CITIES,
  countryBase,
  fairBase,
  ICON_X,
  LAMP_POSTS,
  LIGHTHOUSE,
  LAMP_TOP,
  LIST_ROWS,
  lightString,
  listPage,
  RAIL_L,
  RAIL_R,
  STALL,
  SUN,
  TOWN_CHIMNEY,
  TOWN_CRANES,
  TOWN_WHEEL,
  townBase,
  wheelSprite,
} from './ge1-places';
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
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'drift' as const, amp, periodMs, phase });
const rise = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── the fair ──────────────────────────────────────────────────────────────────────────────────── */

const gullLate = geLater(geGull, 'ge1s-gull-later', 1, 560);
/** The far coast's lights: a warm window, not a star. */
const coastLight = spr('ge1s-coast-light', ['G']);
const farShip = spr('ge1s-far-ship', ['..D.......', '.DXD......', 'DDDDDDDDDD', '.DkkkkkkD.']);

const duskSky: SceneLayer[] = [
  { sprite: geStarBig, x: 24, y: 2, motion: twinkle(2400, 0.3, 0.3) },
  { sprite: geStar, x: 52, y: 3, motion: twinkle(1900, 0.5) },
  { sprite: geStar, x: 70, y: 6, motion: twinkle(2600, 0.1) },
  { sprite: geStar, x: 20, y: 9, motion: twinkle(2200, 0.8) },
];
const nightSky: SceneLayer[] = [
  { sprite: geStarBig, x: 24, y: 2, motion: twinkle(2400, 0.3, 0.3) },
  { sprite: geStarBig, x: 66, y: 9, motion: twinkle(2900, 0.6, 0.3) },
  { sprite: geStar, x: 52, y: 3, motion: twinkle(1900, 0.5) },
  { sprite: geStar, x: 72, y: 3, motion: twinkle(2600, 0.1) },
  { sprite: geStar, x: 20, y: 11, motion: twinkle(2200, 0.8) },
  { sprite: geStar, x: 57, y: 13, motion: twinkle(2000, 0.35) },
  { sprite: geStar, x: 5, y: 14, motion: twinkle(1700, 0.65) },
];
const harbor = (mode: 'dusk' | 'night'): SceneLayer[] => [
  { sprite: farShip, x: 3, y: 17, motion: drift(2, 9000, 0.2) },
  { sprite: coastLight, x: 9, y: 18, motion: twinkle(3100, 0.1, 0.35) },
  { sprite: coastLight, x: 16, y: 18, motion: twinkle(2700, 0.6, 0.35) },
  ...(mode === 'dusk'
    ? [{ sprite: geShimmer, x: SUN.x - 3, y: 21 }, { sprite: geGull, x: 58, y: 9, motion: drift(3, 7000, 0) }]
    : [{ sprite: gullLate, x: 61, y: 15, motion: drift(2, 8200, 0.5) }]),
];
const stallLights = (mode: 'dusk' | 'night'): SceneLayer[] => [0, 1].map((k) => ({
  sprite: bulbString(`ge1s-awning-bulbs-${mode}-${String(k)}`, STALL.x1 - STALL.x0 - 3, k, mode === 'night' ? 'y' : 'G'),
  x: STALL.x0 + 2,
  y: STALL.awningTop - 1,
  motion: twinkle(1100, k / 2, mode === 'night' ? 0.45 : 0.25),
}));
/** Light strings from each lamp post to the awning's corners, two out of step on each side. */
const strings = (mode: 'dusk' | 'night'): SceneLayer[] => {
  const lit = mode === 'night' ? 'y' : 'G';
  const min = mode === 'night' ? 0.45 : 0.3;
  const w = STALL.x0 - LAMP_POSTS[0];
  return [0, 1].flatMap((k) => [
    { sprite: lightString(`ge1s-string-l-${mode}-${String(k)}`, w, 1, 0, 2, k, lit), x: LAMP_POSTS[0] + 1, y: LAMP_TOP - 1, motion: twinkle(1300, k / 2, min) },
    { sprite: lightString(`ge1s-string-r-${mode}-${String(k)}`, w, 0, 1, 2, k, lit), x: STALL.x1, y: LAMP_TOP - 1, motion: twinkle(1300, 0.25 + k / 2, min) },
  ]);
};
/** The lanterns on the two posts, flickering. */
const lanterns: SceneLayer[] = LAMP_POSTS.map((px, k) => ({ sprite: spr(`ge1s-lantern-${String(k)}`, ['y4', '4y']), x: px, y: LAMP_TOP, motion: twinkle(1700 + k * 400, k / 3, 0.55) }));

const fairFrame = (mode: 'dusk' | 'night', id: string, label: string): SceneArt => scene(id, label, [{ sprite: fairBase(mode), x: 0, y: 0 }], [
  { sprite: wheelSprite(`ge1s-wheel-${mode}`, mode), x: 32, y: 1 },
  ...(mode === 'dusk' ? duskSky : nightSky),
  ...harbor(mode),
  ...stallLights(mode),
  ...strings(mode),
  ...lanterns,
]);

const fair = fairFrame(
  'dusk',
  'ge1s-fair',
  'The harbor fair at sunset: the Moon Tees stall on the boardwalk with a striped awning and two empty shirt rails, Deon behind his table, a Ferris wheel turning behind it, the sun going down over the water.',
);
const fairLate = fairFrame(
  'night',
  'ge1s-fair-late',
  'The harbor fair an hour before closing: a night sky full of stars, the Ferris wheel lit gold behind the Moon Tees stall, string lights along the boardwalk, Deon at his table.',
);

/* ── Sriyan's list ─────────────────────────────────────────────────────────────────────────────── */

const bokeh = spr('ge1s-bokeh', ['.y.', 'yGy', '.y.']);
const list = scene(
  'ge1s-list',
  "Sriyan's notebook open on the Moon Tees table at night: a cream page with ruled lines, a teal cover, a pencil beside it on the wood.",
  [{ sprite: listPage, x: 0, y: 0 }],
  [
    { sprite: bokeh, x: 2, y: 8, motion: twinkle(2300, 0.1, 0.25) },
    { sprite: bokeh, x: 74, y: 44, motion: twinkle(2700, 0.6, 0.25) },
    { sprite: spr('ge1s-mote', ['y']), x: 4, y: 40, motion: rise(6, 3600, 0.2) },
    { sprite: spr('ge1s-mote-b', ['G']), x: 76, y: 20, motion: rise(5, 4100, 0.7) },
  ],
);

/* ── the town and the country ──────────────────────────────────────────────────────────────────── */

const townWheel = spr('ge1s-town-wheel', ['..yXy..', '.X.x.X.', 'y.xXx.y', 'XxXDXxX', 'y.xXx.y', '.X.x.X.', '..yXy..'], {
  frames: [
    ['..yXy..', '.X.x.X.', 'y.xXx.y', 'XxXDXxX', 'y.xXx.y', '.X.x.X.', '..yXy..'],
    ['..XyX..', '.y...y.', 'X.x.x.X', 'X..D..X', 'X.x.x.X', '.y...y.', '..XyX..'],
  ],
  frameMs: 600,
});
/** A crane's warning light: red, then dark red (never K, which vanishes on the canvas). */
const beacon = spr('ge1s-beacon', ['r'], { frames: [['r'], ['1']], frameMs: 900 });
const town = scene(
  'ge1s-town',
  'The whole harbor town at dusk from the hill above it: the fair and its little Ferris wheel on the waterfront, the port with two cranes and a container ship, rows of houses with lit windows.',
  [{ sprite: townBase, x: 0, y: 0 }],
  [
    { sprite: townWheel, x: TOWN_WHEEL.x, y: TOWN_WHEEL.y },
    { sprite: geSmoke, x: TOWN_CHIMNEY.x - 1, y: TOWN_CHIMNEY.y - 4, motion: rise(5, 3000, 0) },
    ...TOWN_CRANES.map((c, k) => ({ sprite: beacon, x: c.x + 2, y: c.y - 1, motion: twinkle(1800, k / 2, 0.3) })),
    { sprite: geStarBig, x: 30, y: 3, motion: twinkle(2400, 0.3, 0.3) },
    { sprite: geStar, x: 64, y: 5, motion: twinkle(1900, 0.5) },
    { sprite: geStar, x: 12, y: 8, motion: twinkle(2600, 0.1) },
    { sprite: geGull, x: 22, y: 12, motion: drift(3, 7400, 0.3) },
    { sprite: spr('ge1s-window-a', ['y']), x: 13, y: 38, motion: twinkle(2900, 0.2, 0.3) },
    { sprite: spr('ge1s-window-b', ['y']), x: 39, y: 44, motion: twinkle(3300, 0.7, 0.3) },
  ],
);

const cloud = spr('ge1s-cloud', ['...YYYY.....', '.YYYYYYYYY..', 'YYYYYYYYYYYY', '..YYYYYYY...']);
const country = scene(
  'ge1s-country',
  'The whole country at night from high above: the sea and the coast on the left, green land and fields, snowy mountains, a river, and cities of gold lights joined by roads, the capital with a white dome.',
  [{ sprite: countryBase, x: 0, y: 0 }],
  [
    { sprite: cloud, x: 30, y: 36, motion: drift(4, 9000, 0.1) },
    { sprite: cloud, x: 56, y: 2, motion: drift(3, 10400, 0.6) },
    { sprite: spr('ge1s-lighthouse-lamp', ['y']), x: LIGHTHOUSE.x + 1, y: LIGHTHOUSE.y, motion: twinkle(1400, 0.3, 0.2) },
    { sprite: spr('ge1s-ship-light', ['y']), x: 5, y: 50, motion: drift(3, 6000, 0.3) },
    ...CITIES.map((c, k) => ({ sprite: spr(`ge1s-city-glow-${String(k)}`, ['4']), x: c.x, y: c.y, motion: twinkle(1600 + k * 300, k / 5, 0.4) })),
  ],
);

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_FEET = { x: 52, y: 47 } as const;
const SID_TICKET = { x: 52, y: 33 } as const;

/** The list's three icons, in order, at their rows. */
const itemAt = (k: number) => ({ x: ICON_X, y: LIST_ROWS[k] });

const stills: Record<string, SceneArt> = {
  mix: still(
    'ge1s-mix',
    "Deon at the Moon Tees stall with one white tee on the left rail and one navy hoodie on the right rail, his ink jar empty on the table.",
    fair,
    [{ sprite: teeL, ...RAIL_L }, { sprite: hoodR, ...RAIL_R }, { sprite: inkEmpty, x: 26, y: 31 }],
  ),
  'list-cost': still(
    'ge1s-list-cost',
    "Sriyan's list: a box of hoodies ticked first, the Ferris wheel lit gold second, the sailboat greyed out third.",
    list,
    [
      { sprite: itemHelp, ...itemAt(0) },
      { sprite: itemWheelLit, ...itemAt(1) },
      { sprite: itemBoatsDim, ...itemAt(2) },
      { sprite: check, x: 61, y: LIST_ROWS[0] + 1 },
    ],
  ),
  helping: still(
    'ge1s-helping',
    'At night Sriyan carries a box of hoodies at the Moon Tees stall while the Ferris wheel turns, lit, behind it.',
    fairLate,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: box, ...SRIYAN_HOLDS }, { sprite: hoodL, ...RAIL_L }, { sprite: hoodR, ...RAIL_R }],
  ),
  paid: still(
    'ge1s-paid',
    "Sid at the stall at night holding only the grey outline of a ride ticket, a gold coin on the boardwalk in front of him.",
    fairLate,
    [{ sprite: sid, ...SID_AT }, { sprite: ticketGhost, ...SID_TICKET }, { sprite: pay, ...SID_FEET }],
  ),
  zoom: still('ge1s-zoom', 'The whole harbor town at dusk from the hill: the fair, the port and the houses.', town, []),
  together: still(
    'ge1s-together',
    'Sriyan and Sid on either side of Deon at the Moon Tees stall at night, hoodies on both rails, the Ferris wheel lit behind.',
    fairLate,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: sid, ...SID_AT }, { sprite: hoodL, ...RAIL_L }, { sprite: hoodR, ...RAIL_R }],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'ge1',
  width: 80,
  height: 60,
  frames: { fair, 'fair-late': fairLate, list, town, country },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    ink,
    'ink-empty': inkEmpty,
    'tee-l': teeL,
    'tee-r': teeR,
    'hood-l': hoodL,
    'hood-r': hoodR,
    'tee-ghost': teeGhost,
    'hood-ghost': hoodGhost,
    'tee-out': teeOut,
    'hood-out': hoodOut,
    coin,
    pay,
    ticket,
    'ticket-ghost': ticketGhost,
    wants,
    plans,
    'item-help': itemHelp,
    'item-wheel': itemWheel,
    'item-wheel-lit': itemWheelLit,
    'item-boats': itemBoats,
    'item-boats-dim': itemBoatsDim,
    check,
    box,
    can,
    glint,
  },
  // Back to front: shirts hang behind what is set on the table; money and tickets lie over the hand that
  // holds them; bubbles, the glint and Atlas are air over everything.
  order: [
    'tee-out',
    'hood-out',
    'tee-l',
    'tee-r',
    'hood-l',
    'hood-r',
    'ink',
    'sriyan',
    'sid',
    'item-help',
    'item-wheel',
    'item-boats',
    'check',
    'box',
    'can',
    'ticket',
    'coin',
    'pay',
    'wants',
    'plans',
    'glint',
    'atlas',
  ],
};

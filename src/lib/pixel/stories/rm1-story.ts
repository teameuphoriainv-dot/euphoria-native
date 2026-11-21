/**
 * RM1's story art ("Two Saturdays"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw. One made-up company, Moon Tees, on Elm Street and at its tent
 * on the harbor pier, in the Risk Management course's navy-sea-and-storm colors.
 *
 *   shop        Moon Tees on Elm Street: the SAME picture Corporate Finance draws (cf1-story's `shop`
 *               frame, imported as is). Last night's checkers found the shop drawn differently in every
 *               lesson; cf1's is the one the others most resemble (pf1's and fa1's interiors share its
 *               window on the left, its hanging round crescent sign and its counter, bs1 its folded-shirt
 *               shelves and crescent counter front), so RM1 reuses it instead of drawing a sixth shop.
 *               Story beat 1, the screen 3 toggle, question scenes and stills.
 *   shop-slow   the same shop on a slow, rainy night (cf1-story's `shop-slow`): screen 10's question.
 *   workroom    Moon Tees' print bench, rebuilt from cf1-places' own pieces (sky, room, lamp, clock) but
 *               without cf1's two printer lights, so printer 1 can jam (the screen 5 toggle); the second
 *               printer cf1's story buys stands at PRINTER_2.
 *   pier        the Moon Tees tent on the pier on a calm evening: Deon at his table, a dark lighthouse on
 *               the headland, the sea behind. Story beat 2.
 *   pier-storm  the same in a storm: cloud banks, rain on sky and deck, spray over the rail, puddles,
 *               lightning. Beat 3 (the turning point), screen 11's question.
 *   pier-ferry  a clear night, the ferry docked on the right, its windows lit, and a crowd of shoppers
 *               packed in front of the table. Beat 4, screen 2's question.
 *   pier-night  late and quiet: the moon, the lit lighthouse and its beam, the tent's lanterns. Beat 5, the
 *               screen 5 toggle's second state.
 *   pier-end    the far end of the pier at dawn, no tent: the sun coming up out of the sea, a small far
 *               lighthouse. Screen 6's question (Sid and his bike), a time and place no other screen uses.
 *   notebook    Sriyan's notebook open on the table, its pencil axis ready for 20 Saturdays (screen 7).
 * Every question strip has its own place, time or framing (last night's checkers found strips that all
 * looked alike; the check of 2026-10-29 found screens 9, 10 and 11 all Deon alone behind a counter, so
 * screen 9 moved from the workroom clock to the chart's bars, the `days` still).
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and the question
 * scenes of screens 9 (`days`) and 12 (`watch`); `four` is Sriyan's list page from Global Economics
 * (ge1-places listPage, the same notebook) with the four kinds on it. A still never draws pixel Atlas:
 * those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan always on the
 * left at (7, 23), Sid always on the right at (59, 23), Deon drawn into the middle at DEON_AT. A held thing
 * rests just outside a hand, never on a body: Sriyan's at (21, 33).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). Kit and other lessons' sprites are imported read-only; nothing outside rm1-* changes.
 */
import type { PixelSprite } from '../types';
import type { SceneArt, SceneLayer } from '../scenes/types';
import { cfClock } from '../scenes/cf-kit';
import { ifCompose, ifFlame, ifGoldMote, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { rmGull, rmLightning, rmRain, rmSwell } from '../scenes/rm-kit';
import { rmBeam } from '../scenes/rm-kit-b';
import { rmMoth } from '../scenes/rm-kit-c';
import { story as cf1 } from './cf1-story';
import { PRINTER_1, PRINTER_2, WORK_CLOCK, WORK_LAMP, WORK_WINDOW, workroomRoom, workroomSky } from './cf1-places';
import { listPage } from './ge1-places';
import { bulbs, lanternHead } from './if1-props';
import { printerNew } from './if4-props';
import {
  atlas,
  BARS,
  BARS_DIM,
  barStormLit,
  bike,
  bill,
  billUnpaid,
  bolt,
  box,
  coach,
  coachWalk,
  coin,
  crate,
  glint,
  hunch,
  hunchPop,
  inkArrowDown,
  inkArrowUp,
  jam,
  LINE_AT,
  lineL,
  lineR,
  notebook,
  notebookWalk,
  PENNANTS,
  rent,
  RM1_PALETTE,
  rspr,
  sid,
  sidWalk,
  smoke,
  smokePuff,
  sriyan,
  sriyanWalk,
  stackGone,
  stackL,
  stackR,
  tagDown,
  tagUp,
} from './rm1-props';
import { BULB_ROW, FAR_LAMP, FERRY_WINDOWS, LANTERN, MOON_AT, notebookBase, pierBase, SIGN_AT, SUN_AT, TABLE_Y, TENT, type PierMode } from './rm1-places';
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
const sway = (amp: number, periodMs: number, phase: number) => ({ kind: 'drift' as const, amp, periodMs, phase });

/** A kit sprite moved onto RM1_PALETTE's keys (the kit's own sea keys clash with the cast's). */
function onRm1(sprite: PixelSprite, id: string, swap: Record<string, string>): PixelSprite {
  const tint = (rows: string[]) => rows.map((row) => [...row].map((ch) => swap[ch] ?? ch).join(''));
  return { ...sprite, id, name: id, palette: RM1_PALETTE, rows: tint(sprite.rows), ...(sprite.frames ? { frames: sprite.frames.map(tint) } : {}) };
}

/* ── the shop and the workroom, Corporate Finance's own ───────────────────────────────────────── */

const shop = cf1.frames.shop as SceneArt;
const shopSlow = cf1.frames['shop-slow'] as SceneArt;

/** cf1's wall clock, its face dimmed to grey and its hand in brass, exactly as cf1-story draws it. */
const dimFace = (r: string) => r.replace(/r/g, 'G').replace(/w/g, 'x');
const clock: PixelSprite = { ...cfClock, id: 'rm1s-clock', name: 'rm1s-clock', rows: cfClock.rows.map(dimFace), frames: (cfClock.frames ?? []).map((f) => f.map(dimFace)) };
const workroom = scene(
  'rm1s-workroom',
  "Moon Tees' workroom at night: Deon behind his long walnut bench between two printers, a cork board of orders, a lamp over him, a wall clock and a window onto the roofs.",
  [
    { sprite: workroomSky, x: 0, y: 0 },
    { sprite: workroomRoom, x: 0, y: 0 },
    // Corporate Finance's story ends with Moon Tees owning two printers, so its workroom here has both: the
    // second stands where cf1 sets it down (PRINTER_2), and the left one (PRINTER_1) is the one that jams.
    { sprite: printerNew, x: PRINTER_2.x, y: PRINTER_2.y },
    { sprite: lanternHead, x: WORK_LAMP.x, y: WORK_LAMP.y },
  ],
  [
    { sprite: ifFlame, x: WORK_LAMP.x + 1, y: WORK_LAMP.y + 3 },
    { sprite: clock, x: WORK_CLOCK.x, y: WORK_CLOCK.y },
    { sprite: ifStar, x: WORK_WINDOW.x + 10, y: WORK_WINDOW.y + 2, motion: twinkle(2300, 0.1) },
    { sprite: ifStarBig, x: WORK_WINDOW.x + 5, y: WORK_WINDOW.y + 4, motion: twinkle(2900, 0.6, 0.3) },
  ],
);

/* ── the pier ──────────────────────────────────────────────────────────────────────────────────── */

/** The kit's swell, calm (lit crests on the wave face) and rough (white foam on blue). */
const swellCalm = onRm1(rmSwell, 'rm1s-swell-calm', { w: '*', B: '^', u: '>' });
const swellRough = onRm1(rmSwell, 'rm1s-swell-rough', { u: '^' });
/** The lighthouse beam, swung out to the left across the sky toward the tent; it twinkles as the lamp turns. */
const beam = rmBeam('rm1s-beam', 14, 0.05);
const lamp = rspr('rm1s-lamp', ['y']);
const bulbA = bulbs('rm1s-bulbs-a', TENT.x1 - TENT.x0 - 5, 0);
const bulbB = bulbs('rm1s-bulbs-b', TENT.x1 - TENT.x0 - 5, 1);
const windows = rspr('rm1s-ferry-windows', [Array.from({ length: W - FERRY_WINDOWS.x }, (_, x) => (x % 3 === 2 ? '.' : 'y')).join('')]);
const moonGlint = rspr('rm1s-moon-glint', ['*.*']);

/**
 * The kit's rain with every drop that would land under the tent's canopy taken out (the sign's top row down
 * to the table, canopy end to canopy end). The check of 2026-10-29 found the rain drawn across Deon's face on
 * the turning-point beat and screen 11's strip: he stands dry under the canopy, so drops in front of him
 * muddied the one face in the middle of the picture, while Sid and Sriyan, out in the open, stood in front
 * of the rain.
 */
const UNDER_CANOPY = { x0: TENT.x0, x1: TENT.x1, y0: SIGN_AT.y, y1: TABLE_Y - 1 } as const;
function rainAt(x: number, y: number): SceneLayer {
  const dry = (rows: string[]) =>
    rows.map((row, j) =>
      [...row]
        .map((ch, i) => (x + i >= UNDER_CANOPY.x0 && x + i <= UNDER_CANOPY.x1 && y + j >= UNDER_CANOPY.y0 && y + j <= UNDER_CANOPY.y1 ? '.' : ch))
        .join(''),
    );
  const id = `rm1s-rain-${String(x)}-${String(y)}`;
  return { sprite: { ...rmRain, id, name: id, rows: dry(rmRain.rows), ...(rmRain.frames ? { frames: rmRain.frames.map(dry) } : {}) }, x, y };
}

const stars = (spots: readonly (readonly [number, number])[]): SceneLayer[] =>
  spots.map(([x, y], i): SceneLayer => ({ sprite: i % 3 === 0 ? ifStarBig : ifStar, x, y, motion: twinkle(1900 + i * 370, (i * 0.27) % 1, 0.25) }));
const swells = (rough: boolean): SceneLayer[] => [
  { sprite: rough ? swellRough : swellCalm, x: 3, y: 24, motion: sway(rough ? 3 : 2, rough ? 1700 : 3400, 0) },
  { sprite: rough ? swellRough : swellCalm, x: 42, y: 27, motion: sway(rough ? 3 : 2, rough ? 1500 : 3000, 0.5) },
];
const tentBulbs: SceneLayer[] = [
  { sprite: bulbA, x: TENT.x0 + 3, y: BULB_ROW, motion: twinkle(1700, 0, 0.55) },
  { sprite: bulbB, x: TENT.x0 + 3, y: BULB_ROW, motion: twinkle(1700, 0.5, 0.55) },
];
/**
 * The sun's path shimmering: pale-core pixels laid exactly on the path's amber dashes (rm1-places SUN_AT),
 * twinkling, so the water under the sun moves without any new shape on it. And a gull in the pale sky.
 */
const sunShimmer = rspr('rm1s-sun-shimmer', ['.5..5..5', '........', '..5..5..', '........', '...5....', '........', '..5..5..']);
const gull = onRm1(rmGull, 'rm1s-gull', {});

const PIER_LABELS: Record<PierMode, string> = {
  evening: 'The Moon Tees tent on the pier on a calm evening: Deon at his table under an orchid and gold canopy, the sea behind, a dark lighthouse on the far headland.',
  storm: 'The Moon Tees tent on the pier in a storm: dark clouds, pouring rain, waves breaking on the pier, puddles on the deck and lightning in the sky.',
  ferry: 'The Moon Tees tent on a clear night, a big ferry with lit windows docked on the right, and a crowd of shoppers packed in front of the table.',
  night: 'The Moon Tees tent late at night, the pier quiet, the moon on the water and the lighthouse beam sweeping over the canopy.',
  dawn: 'The far end of the pier at dawn: an empty deck and rail, the sun coming up out of the sea, a small lighthouse far off on the left.',
};
/*
 * Every frame keeps something moving (story-cards-pin). The lighthouse is lit only on the quiet night: on
 * the evening it is a dark shape, so nothing but Sid's thought cloud shines at that corner of the sky.
 */
const pierLayers: Record<PierMode, SceneLayer[]> = {
  evening: [...stars([[30, 5], [52, 7], [62, 12], [12, 2], [24, 3]]), ...swells(false), ...tentBulbs],
  storm: [
    rainAt(0, 0),
    rainAt(40, 3),
    rainAt(18, 14),
    // Rain falling on the open deck in front, too: the whole picture is wet, not only the sky.
    rainAt(2, 36),
    rainAt(38, 34),
    { sprite: rmLightning, x: 26, y: 0 },
    { sprite: lamp, x: LANTERN.x, y: LANTERN.y, motion: twinkle(900, 0.2, 0.3) },
    ...swells(true),
  ],
  ferry: [
    ...stars([[28, 4], [55, 7], [58, 2], [11, 3], [34, 2], [52, 1]]),
    { sprite: windows, x: FERRY_WINDOWS.x, y: FERRY_WINDOWS.y, motion: twinkle(2100, 0.2, 0.6) },
    ...swells(false),
    ...tentBulbs,
  ],
  night: [
    ...stars([[30, 5], [52, 7], [12, 2], [24, 3], [64, 13], [8, 17]]),
    { sprite: lamp, x: LANTERN.x, y: LANTERN.y, motion: twinkle(1600, 0.1, 0.4) },
    { sprite: beam, x: LANTERN.x - 14, y: LANTERN.y - 4, motion: twinkle(3200, 0.3, 0.05) },
    ...swells(false),
    { sprite: moonGlint, x: MOON_AT.x + 1, y: 23, motion: twinkle(2600, 0.4, 0.3) },
    { sprite: ifFlame, x: TENT.posts[0] - 1, y: TENT.top + 7 },
    { sprite: ifFlame, x: TENT.posts[1] - 1, y: TENT.top + 7 },
  ],
  dawn: [
    ...stars([[62, 2], [70, 6]]),
    { sprite: lamp, x: FAR_LAMP.x, y: FAR_LAMP.y - 1, motion: twinkle(1500, 0.3, 0.3) },
    { sprite: sunShimmer, x: SUN_AT.x + 1, y: 21, motion: twinkle(1900, 0.1, 0.2) },
    { sprite: gull, x: 52, y: 8, motion: sway(3, 2600, 0.2) },
    ...swells(false),
  ],
};
const pier = (mode: PierMode, id: string) => scene(id, PIER_LABELS[mode], [{ sprite: pierBase(mode), x: 0, y: 0 }], pierLayers[mode]);
const pierEvening = pier('evening', 'rm1s-pier');
const pierStorm = pier('storm', 'rm1s-pier-storm');
const pierFerry = pier('ferry', 'rm1s-pier-ferry');
const pierNight = pier('night', 'rm1s-pier-night');
const pierEnd = pier('dawn', 'rm1s-pier-end');

/* ── the notebook ──────────────────────────────────────────────────────────────────────────────── */

const notebookFrame = scene(
  'rm1s-notebook-frame',
  "Sriyan's notebook open on the tent table, sideways, a pencil line across its page ready for a chart.",
  [{ sprite: notebookBase, x: 0, y: 0 }],
  [
    { sprite: ifGoldMote, x: 2, y: 12, motion: rise(4, 2900, 0.1) },
    { sprite: ifGoldMote, x: 77, y: 30, motion: rise(5, 3300, 0.6) },
    { sprite: rmMoth, x: 76, y: 6, motion: sway(1, 1300, 0.2) },
  ],
);

/* ── where the lesson puts things (the stills use the same spots) ──────────────────────────────── */

export const SPOTS = {
  sriyan: { x: 7, y: 23 },
  sid: { x: 59, y: 23 },
  sriyanHolds: { x: 21, y: 33 },
  stackL: { x: 26, y: 30 },
  stackR: { x: 48, y: 30 },
  tagOnStack: { x: 47, y: 22 },
  // The crate on the counter and its arrow over it, the arrow's tip a row below the shop's left sconce (rows 18..23).
  crate: { x: 26, y: 33 },
  tagOnCrate: { x: 26, y: 25 },
  bill: { x: 47, y: 28 },
  jam: { x: PRINTER_1.x + 2, y: PRINTER_1.y + 2 },
  // Over the printer's middle, clear of the jar shelf's end (x 22): it used to sit on the shelf.
  smoke: { x: PRINTER_1.x + 6, y: PRINTER_1.y - 7 },
  bike: { x: 5, y: 34 },
} as const;

const at = (sprite: PixelSprite, p: { x: number; y: number }): IfStamp => ({ sprite, x: p.x, y: p.y });
/** The chart's bars as stamps: as written, or (`lit`) the storm day lit and every other bar washed pale, as screen 7's last state ends. */
const allBars = (lit: boolean): IfStamp[] =>
  Object.entries(BARS).map(([id, b]) => at(!lit ? b.sprite : id === 'bar-storm' ? barStormLit : (BARS_DIM[`${id}-dim`] ?? b.sprite), b.at));

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const stills: Record<string, SceneArt> = {
  market: still(
    'rm1s-market',
    'At the Moon Tees counter, a crate of blank shirts under a red arrow pointing up. Sriyan and Sid stand on either side.',
    shop,
    [at(sriyan, SPOTS.sriyan), at(notebook, SPOTS.sriyanHolds), at(sid, SPOTS.sid), at(crate, SPOTS.crate), at(tagUp, SPOTS.tagOnCrate)],
  ),
  credit: still(
    'rm1s-credit',
    "The club's coach stands at the Moon Tees counter. On the counter lies his club's bill, crossed out in red: unpaid.",
    shop,
    [at(sriyan, SPOTS.sriyan), at(notebook, SPOTS.sriyanHolds), at(coach, SPOTS.sid), at(billUnpaid, SPOTS.bill)],
  ),
  operational: still(
    'rm1s-operational',
    "In Moon Tees' workroom, smoke puffs from the left printer on Deon's bench and its screen glows red: jammed.",
    workroom,
    [at(jam, SPOTS.jam), at(smokePuff, SPOTS.smoke)],
  ),
  liquidity: still(
    'rm1s-liquidity',
    'Late at the pier tent, Sriyan holds the rent bill, and a red arrow points down at a stack of shirts.',
    pierNight,
    [at(sriyan, SPOTS.sriyan), at(rent, SPOTS.sriyanHolds), at(stackL, SPOTS.stackL), at(stackR, SPOTS.stackR), at(tagDown, SPOTS.tagOnStack)],
  ),
  four: still(
    'rm1s-four',
    "Sriyan's list, four rows, each with a little flag: shirts with an arrow up, an unpaid bill, a smoking printer, and shirts with an arrow down.",
    scene('rm1s-list', "Sriyan's notebook open on the table at night.", [{ sprite: listPage, x: 0, y: 0 }], []),
    [
      ...PENNANTS.map((p, i) => at(p, { x: 21, y: 9 + i * 11 })),
      at(crate, { x: 29, y: 10 }),
      at(inkArrowUp, { x: 37, y: 9 }),
      at(box, { x: 29, y: 20 }),
      at(billUnpaid, { x: 37, y: 19 }),
      at(printerNew, { x: 29, y: 30 }),
      at(jam, { x: 31, y: 32 }),
      at(smokePuff, { x: 42, y: 29 }),
      at(stackL, { x: 29, y: 41 }),
      at(inkArrowDown, { x: 37, y: 41 }),
    ],
    [
      { sprite: ifGoldMote, x: 72, y: 40, motion: rise(4, 3000, 0.3) },
      { sprite: ifGoldMote, x: 8, y: 20, motion: rise(4, 2600, 0.7) },
    ],
  ),
  // Screen 9's question: the 20 Saturdays with no line, so the strip shows a record of days without drawing
  // the 1-in-20 the question asks the learner to work out (check of 2026-10-29).
  days: still('rm1s-days', "Sriyan's notebook: 20 bars for 20 Saturdays, up for money made and down for money lost.", notebookFrame, allBars(false)),
  line: still(
    'rm1s-line',
    "Sriyan's notebook: 20 bars for 20 Saturdays, up for money made and down for money lost, and a gold line that only one bar goes past.",
    notebookFrame,
    [...allBars(false), at(lineL, LINE_AT.l), at(lineR, LINE_AT.r)],
  ),
  tail: still(
    'rm1s-tail',
    "Sriyan's chart of 20 Saturdays with the gold line, and the storm day's bar lit red, reaching far below the line.",
    notebookFrame,
    [...allBars(true), at(lineL, LINE_AT.l), at(lineR, LINE_AT.r)],
  ),
  watch: still(
    'rm1s-watch',
    'Late on the pier, Sriyan with his notebook and Sid stand by the Moon Tees tent while the lighthouse beam sweeps the sea.',
    pierNight,
    [at(sriyan, SPOTS.sriyan), at(notebook, SPOTS.sriyanHolds), at(sid, SPOTS.sid)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

const barActors = Object.fromEntries(Object.entries(BARS).map(([id, b]) => [id, b.sprite])) as Record<keyof typeof BARS, PixelSprite>;

export const story: StoryArt = {
  id: 'rm1',
  width: 80,
  height: 60,
  frames: {
    shop,
    'shop-slow': shopSlow,
    workroom,
    pier: pierEvening,
    'pier-storm': pierStorm,
    'pier-ferry': pierFerry,
    'pier-night': pierNight,
    'pier-end': pierEnd,
    notebook: notebookFrame,
  },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    coach,
    'coach-walk': coachWalk,
    atlas,
    notebook,
    'notebook-walk': notebookWalk,
    hunch,
    'hunch-pop': hunchPop,
    'stack-l': stackL,
    'stack-r': stackR,
    'stack-gone': stackGone,
    bolt,
    glint,
    crate,
    'tag-up': tagUp,
    'tag-down': tagDown,
    box,
    bill,
    'bill-unpaid': billUnpaid,
    jam,
    smoke,
    puff: smokePuff,
    rent,
    coin,
    bike,
    ...barActors,
    'bar-storm-lit': barStormLit,
    ...BARS_DIM,
    'line-l': lineL,
    'line-r': lineR,
  },
  // Props that sit ON something draw after it: the arrow over its crate or stack, the jam light over the printer.
  order: ['bars-a', 'bars-b', 'bars-c', 'bar-storm', 'bar-ferry', 'bars-d', 'line-l', 'line-r', 'crate', 'stack-l', 'stack-r', 'tag-up', 'tag-down', 'bill', 'box'],
};

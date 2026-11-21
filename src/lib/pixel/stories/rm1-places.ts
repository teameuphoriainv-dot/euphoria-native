/**
 * The places of RM1's story ("Two Saturdays"), drawn as shapes: the Moon Tees tent on the pier (on a calm
 * evening, in a storm, the night the ferry docks with a crowd at the table, and late and quiet), the far
 * end of the pier at dawn, and Sriyan's notebook open on the tent table, where he charts 20 Saturdays.
 * rm1-story.ts composes them, with Corporate Finance's Moon Tees shop and workroom (imported, see there),
 * into frames and stills.
 *
 * THE COURSE'S WORLD. Risk Management is a lighthouse watch over a stormy harbor (scenes/rm-kit.ts): the
 * navy sea ramp, storm greys, a banded lighthouse. The tent stands on that harbor's pier, the lighthouse on
 * the headland behind it, so the story opens in the picture the pathway's opener and backdrop paint. It is
 * the same waterfront Global Economics' harbor fair stands on (ge1-places). The tent is Moon Tees' own: its
 * canopy is the house orchid and gold of the Elm Street awning (bs1-places) and it carries the same round
 * crescent sign (bs1-places SIGN), so it reads as the same shop, out for the day.
 *
 * Same rules as the other stories: light from the left (lit left edges and tops, shade right and under),
 * outlines in the deep steps, keys from RM1_PALETTE. Every place keeps its outer five pixels to sky, sea,
 * wood or paper only, because StoryVignette fades them into the lesson background (STORY_FEATHER_PX); the
 * ferry night's crowd is the one exception, and only its shoulders reach the fade, the way a crowd in the
 * front of a picture runs off its bottom edge.
 *
 * THE STAGE GRID every pier frame keeps (IF4's, so the shared cast stands where it always stands):
 *   rows 5..16   the sky band: pixel Atlas at x 5..16, the canopy x 22..56 with its sign, the moon, Sid's
 *                thought cloud over his head (x 59..70), the lighthouse on the far headland (x 72..74).
 *   rows 22..43  people: Sriyan's ink at x 9..20, Deon at DEON_AT (x 33..46, rows 22..36), Sid's ink at x
 *                59..70. The tent table top is row 37; the posts at x 24 and 54 stand clear of both friends.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the label lane: plain deck planks (on the ferry night, the crowd stands here, and that
 *                beat carries no label).
 * Behind the friends' heads is the sea, so dark hair, warm skin and the teal and orchid hoodies all read.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { SIGN } from './bs1-places';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { AXIS_Y, deon, LINE_X0, LINE_X1, rspr } from './rm1-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the pier frames (story-motion-pin finds him there as a cast figure). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The tent table's top row: Deon's hands rest on the row above it. */
export const TABLE_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;
export const HORIZON_Y = 20;
/**
 * The tent: canopy rows 10..15 from x 22 to 56, posts at x 24 and 54, the table from x 25 to 53. Two
 * pixels narrower each side than the first draft, whose canopy end touched Sid's thought cloud.
 */
export const TENT = { x0: 22, x1: 56, top: 10, posts: [24, 54] } as const;
export const TABLE = { x0: 25, x1: 53 } as const;
/** The Moon Tees sign on the canopy front. */
export const SIGN_AT = { x: 35, y: 7 } as const;
/** The lighthouse on the far headland right of the tent: its lantern (a layer glows there), and the bulbs under the canopy. */
export const LANTERN = { x: 73, y: 6 } as const;
export const BULB_ROW = 16;
export const MOON_AT = { x: 46, y: 4 } as const;
/** The ferry's lit windows (a twinkling layer) in the ferry frame. */
export const FERRY_WINDOWS = { x: 65, y: 11 } as const;
/** The dawn frame: the low sun on the horizon, and the small far lighthouse on the left. */
export const SUN_AT = { x: 36, y: 15 } as const;
export const FAR_LAMP = { x: 13, y: 12 } as const;

/** 'dawn' is the far end of the pier, past the tent: no tent, no Deon, the sun coming up. */
export type PierMode = 'evening' | 'storm' | 'ferry' | 'night' | 'dawn';

/* ── sky, sea, headland ────────────────────────────────────────────────────────────────────────── */

/** A soft step between two bands, a few long runs per row (never a checker: each run is one rect). */
const edge = (x: number, y: number, seed: number) => ((x * 7 + y * 3 + seed) % 11 < 4 ? 1 : 0);

/**
 * The dawn sky's bands, top to bottom: night still overhead, then violet, rose and ember at the sea. Hard
 * steps, not the dithered edge the night skies use: five dithered rows read as noise behind a small strip.
 */
const DAWN = [['K', 5], ['!', 9], ['j', 12], ['E', 15], ['I', 17], ['1', 20]] as const;

function sky(g: Grid, mode: PierMode): void {
  for (let y = 0; y < HORIZON_Y; y++) {
    for (let x = 0; x < W; x++) {
      let c = 'K';
      if (mode === 'evening') c = y < 6 ? 'K' : y + edge(x, y, 1) < 14 ? 'k' : '!';
      else if (mode === 'ferry') c = y + edge(x, y, 2) < 9 ? 'K' : 'k';
      else if (mode === 'night') c = y + edge(x, y, 4) < 12 ? 'K' : 'k';
      else if (mode === 'dawn') c = (DAWN.find(([, until]) => y < until) ?? DAWN[DAWN.length - 1])[0];
      put(g, x, y, c);
    }
  }
  if (mode === 'storm') {
    // Storm cloud banks rolling in off the sea: lumpy D masses, lit X tops on the left, k gaps under them.
    const banks: [number, number, number, number][] = [[-6, 1, 30, 9], [18, 0, 34, 8], [46, 2, 40, 10], [2, 9, 26, 6], [30, 8, 30, 7], [58, 10, 26, 6]];
    for (const [bx, by, bw, bh] of banks) {
      for (let y = by; y < by + bh && y < HORIZON_Y; y++) {
        const inset = Math.abs(y - (by + bh / 2)) * 1.6;
        for (let x = Math.ceil(bx + inset); x < bx + bw - inset; x++) {
          const lit = y < by + 2 && x < bx + bw / 2;
          put(g, x, y, lit ? 'X' : y > by + bh - 3 ? 'k' : 'D');
        }
      }
    }
  }
  if (mode === 'dawn') {
    // The sun's top half on the horizon, pale core, amber rim, an orange glow either side on the haze.
    stampRows(g, ['...4444...', '..455554..', '.45555554.', '4555555554', '3444444443'], SUN_AT.x, SUN_AT.y);
    box(g, SUN_AT.x - 6, HORIZON_Y - 1, 22, 1, '3');
  }
}

function sea(g: Grid, mode: PierMode): void {
  for (let y = HORIZON_Y; y <= 36; y++) {
    for (let x = 0; x < W; x++) {
      let c = y < 23 ? '^' : y < 27 ? '>' : '<';
      if (mode === 'storm') c = y < 22 ? '>' : '<';
      put(g, x, y, c);
    }
  }
  // Crest flecks: a few short lit runs, more of them and foam-white in the storm.
  const flecks = mode === 'storm'
    ? [[4, 23, 4], [17, 25, 3], [30, 22, 5], [44, 26, 4], [58, 23, 4], [70, 27, 4], [9, 29, 3], [38, 29, 4], [63, 30, 3], [24, 31, 4]]
    : [[6, 24, 3], [27, 22, 4], [47, 25, 3], [66, 23, 4], [14, 28, 3], [58, 29, 3]];
  for (const [fx, fy, fw] of flecks) {
    box(g, fx, fy, fw, 1, mode === 'storm' ? 'w' : '*');
    if (mode === 'storm') box(g, fx + 1, fy + 1, fw, 1, '*');
  }
  // The moon's light on the water under it on the clear nights; at dawn, the sun's path in amber.
  // Each dash is centred under the sun and shorter than the one above it, so the path narrows toward us
  // (the first draft offset alternate dashes, which drew a squiggle that read as a glyph).
  if (mode === 'dawn') {
    ([[21, 8, '4'], [23, 6, '4'], [25, 4, '3'], [27, 4, '3'], [29, 2, '3']] as const).forEach(([y, w, c]) => box(g, SUN_AT.x + 5 - w / 2, y, w, 1, c));
  }
  else if (mode !== 'storm') for (let y = 21; y < 31; y += 2) box(g, MOON_AT.x + 1 + (y % 4 === 1 ? 1 : 0), y, y < 25 ? 3 : 2, 1, '*');
}

/**
 * The far headland and its banded lighthouse, right of the tent behind Sid: a distant silhouette whose
 * rock rises from the horizon to the frame's edge. The ferry, when it docks, is drawn after it (nearer).
 * On the evening and in the storm it is unlit and dim, a dark shape against the sky, so Sid's bright
 * thought cloud beside it reads on its own; on the quiet night it is lit and throws its beam.
 */
function headland(g: Grid, mode: PierMode): void {
  for (let x = 61; x < W; x++) {
    const rise = Math.min(6, Math.max(0, Math.round((x - 61) / 2.2)));
    for (let y = HORIZON_Y - rise; y < HORIZON_Y; y++) put(g, x, y, y === HORIZON_Y - rise ? 'D' : 'K');
  }
  const { x, y } = LANTERN;
  stampRows(g, ['.D.', 'DDD', 'DkD', 'DDD'], x - 1, y - 2);
  const lit = mode === 'night';
  const dim: Record<string, string> = lit ? {} : { R: 'r', r: '1', w: 'X', x: 'D', X: 'D' };
  // The tower: red and white bands two rows deep, lit on the left, shaded right, down to the rock.
  for (let r = 0; r < 7; r++) {
    const red = Math.floor(r / 2) % 2 === 0;
    const [l, m, s] = red ? ['R', 'R', 'r'] : ['w', 'x', 'X'];
    put(g, x - 1, y + 2 + r, dim[l] ?? l);
    put(g, x, y + 2 + r, dim[m] ?? m);
    put(g, x + 1, y + 2 + r, dim[s] ?? s);
  }
}

/** The small far lighthouse at dawn, on a low point of land at the left of the horizon. */
function farLight(g: Grid): void {
  for (let x = 4; x < 24; x++) {
    const rise = Math.max(0, 3 - Math.round(Math.abs(x - 12) / 3));
    for (let y = HORIZON_Y - rise; y < HORIZON_Y; y++) put(g, x, y, y === HORIZON_Y - rise ? 'D' : 'K');
  }
  const { x, y } = FAR_LAMP;
  put(g, x, y - 1, 'D');
  box(g, x - 1, y, 3, 1, 'D');
  for (let r = 0; r < 5; r++) {
    put(g, x - 1, y + 1 + r, r % 2 === 0 ? 'r' : 'X');
    put(g, x, y + 1 + r, r % 2 === 0 ? 'r' : 'X');
    put(g, x + 1, y + 1 + r, r % 2 === 0 ? '1' : 'D');
  }
}

/** A crescent moon, 5x5, lit on its left. */
const MOON = ['.ww..', 'wQ...', 'wQ...', 'wQ...', '.ww..'];

/** The ferry docked on the right: white hull, a navy stripe, a cabin of lit windows, a red funnel. */
function ferry(g: Grid): void {
  // Hull: rows 15..19, the bow rounding off on the left, the waterline dark.
  for (let y = 15; y <= 19; y++) {
    const from = 58 + Math.max(0, y - 16);
    box(g, from, y, W - from, 1, y === 17 ? '>' : y === 19 ? 'x' : 'w');
    put(g, from, y, y === 17 ? '>' : 'x');
  }
  box(g, 61, 20, W - 61, 1, 'D');
  // The deck rail and the cabin with its windows.
  box(g, 59, 14, W - 59, 1, 'x');
  box(g, 64, 9, W - 64, 5, 'x');
  box(g, 64, 9, W - 64, 1, 'w');
  box(g, 64, 9, 1, 5, 'w');
  for (let wx = 66; wx < W - 1; wx += 3) box(g, wx, 11, 2, 2, 'g');
  box(g, 63, 8, W - 63, 1, 'D');
  // The funnel, red with a dark rim, forward of the lighthouse it hides.
  box(g, 67, 4, 3, 4, 'R');
  box(g, 69, 4, 1, 4, 'r');
  box(g, 67, 4, 3, 1, 'D');
  // Passengers still on the foredeck, coming off: small heads and coats.
  for (const [px, coat] of [[60, 'B'], [62, 'G'], [64, 'N']] as const) {
    put(g, px, 12, px === 62 ? 'J' : 'C');
    put(g, px, 13, coat);
  }
}

/* ── the pier ──────────────────────────────────────────────────────────────────────────────────── */

/** The pier rail behind the people: a lit top rail, posts every 8 pixels, a mid rail. */
function rail(g: Grid, mode: PierMode): void {
  box(g, 0, 31, W, 1, 'h');
  box(g, 0, 32, W, 1, 'A');
  for (let x = 2; x < W; x += 8) {
    box(g, x, 33, 1, 4, 'h');
    box(g, x + 1, 33, 1, 4, 'A');
  }
  box(g, 0, 35, W, 1, 'a');
  // In the storm, waves break against the pier: white spray thrown up over the top rail.
  if (mode === 'storm') {
    for (const [sx, sw] of [[3, 3], [14, 2], [27, 3], [44, 2], [57, 3], [71, 3]] as const) {
      box(g, sx, 30, sw, 1, 'w');
      box(g, sx + 1, 29, Math.max(1, sw - 2), 1, 'x');
    }
  }
}

/**
 * The deck, rows 37..59: planks three rows deep, a lit top row on each, a dark seam under it, and a joint
 * every 13 to 17 pixels staggered plank by plank. The label lane (rows 46..53) gets no joints, so pills sit
 * on quiet wood. The deck darkens toward the viewer, into the fade. In the storm, puddles shine on it.
 */
function deck(g: Grid, mode: PierMode): void {
  box(g, 0, 37, W, 1, 'h');
  // At dawn the low sun lights the planks a step warmer, so Sid's dark bike tyres read against them.
  const [litStep, body, seam] = mode === 'dawn' ? ['h', 'A', 'a'] : ['A', 'a', 'd'];
  for (let y = 38; y < H; y++) {
    const plank = Math.floor((y - 38) / 3);
    const k = (y - 38) % 3;
    const near = y >= 54;
    for (let x = 0; x < W; x++) {
      const joint = (y < 46 || y > 53) && (x + plank * 7) % 15 === 0;
      put(g, x, y, k === 2 || joint ? seam : k === 0 && !near ? litStep : body);
    }
  }
  if (mode === 'storm') {
    // Puddles: flat pools of storm light, lit on their far edge, in the open deck either side of the tent.
    for (const [px, py, pw] of [[6, 47, 9], [62, 49, 10], [30, 54, 12], [10, 55, 7], [55, 56, 9]] as const) {
      box(g, px, py, pw, 1, '>');
      box(g, px + 1, py, Math.max(1, pw - 4), 1, '^');
      box(g, px + 2, py - 1, Math.max(1, pw - 5), 1, '<');
    }
  }
}

function tent(g: Grid, mode: PierMode): void {
  const { x0, x1, top, posts } = TENT;
  // Posts down to the deck, lit grey on the left.
  for (const px of posts) {
    box(g, px, top + 1, 1, FLOOR_Y - top - 1, 'X');
    put(g, px, FLOOR_Y - 1, 'D');
  }
  // The canopy: a deep orchid top edge, orchid and gold stripes four wide, scalloped along the bottom.
  const wet = mode === 'storm';
  box(g, x0 + 1, top, x1 - x0 - 1, 1, 'E');
  for (let x: number = x0; x <= x1; x++) {
    const gold = Math.floor((x - x0) / 4) % 2 === 1;
    const [lit, body, deep] = gold ? (wet ? ['G', 'g', 'O'] : ['y', 'G', 'g']) : wet ? ['P', 'p', 'E'] : ['q', 'P', 'p'];
    put(g, x, top + 1, lit);
    for (let y = top + 2; y <= top + 4; y++) put(g, x, y, x === x1 ? deep : body);
    if ((x - x0) % 4 === 1 || (x - x0) % 4 === 2) put(g, x, top + 5, deep);
  }
  put(g, x0, top + 1, 'E');
  put(g, x1, top + 1, 'E');
  stampRows(g, SIGN, SIGN_AT.x, SIGN_AT.y);
  // A shadow strip under the canopy on the sea behind, so the canopy sits in front of the water.
  box(g, x0 + 2, top + 6, x1 - x0 - 3, 1, ':');
}

/** The folding table: a lit wooden top, an orchid cloth with the gold crescent, its hem in deep orchid. */
function table(g: Grid): void {
  const { x0, x1 } = TABLE;
  box(g, x0, TABLE_Y, x1 - x0 + 1, 1, 'h');
  put(g, x1, TABLE_Y, 'A');
  box(g, x0, TABLE_Y + 1, x1 - x0 + 1, 5, 'P');
  box(g, x0, TABLE_Y + 1, 1, 5, 'q');
  box(g, x1, TABLE_Y + 1, 1, 5, 'p');
  box(g, x0, TABLE_Y + 6, x1 - x0 + 1, 1, 'E');
  stampRows(g, ['.yy.', 'yG..', 'yG..', '.yG.'], 38, TABLE_Y + 1);
  box(g, x0 + 1, FLOOR_Y, x1 - x0, 1, ':');
}

/*
 * THE FERRY CROWD: shoppers seen from behind, in the front of the picture, packed up to the table between
 * Sriyan and Sid. Each is a hat or hair, the back of a head, a neck and broad shoulders, 9 wide, lit on the
 * left; they overlap a little, so they read as one crowd, not a row of icons. Hats and coats take colours
 * the cast never wears (green, blue, red, gold, grey: no teal, no orchid, no white tee), so no one in the
 * crowd can be mistaken for Sriyan, Sid or Deon. Frame art, never actors: nothing walks through them.
 */
type Shopper = { x: number; y: number; hat: readonly [string, string, string] | null; hair: readonly [string, string]; skin: string; coat: readonly [string, string, string] };
const SHOPPERS: readonly Shopper[] = [
  { x: 22, y: 47, hat: ['B', 'b', 'u'], hair: ['c', 'H'], skin: 'S', coat: ['N', 'n', 'v'] },
  { x: 29, y: 45, hat: null, hair: ['o', 'g'], skin: 'S', coat: ['b', 'u', 'u'] },
  { x: 36, y: 48, hat: ['R', 'r', '1'], hair: ['H', 'H'], skin: 'J', coat: ['G', 'g', 'O'] },
  { x: 43, y: 45, hat: null, hair: ['c', 'H'], skin: 'C', coat: ['x', 'X', 'D'] },
  { x: 50, y: 47, hat: ['G', 'g', 'O'], hair: ['H', 'H'], skin: 'M', coat: ['R', 'r', '1'] },
];
function shopper(g: Grid, s: Shopper): void {
  const [hl, hd] = s.hair;
  const [cl, cm, cd] = s.coat;
  const head = s.hat
    ? [`..${s.hat[0]}${s.hat[0]}${s.hat[1]}${s.hat[1]}...`, `.${s.hat[0]}${s.hat[1]}${s.hat[1]}${s.hat[1]}${s.hat[1]}${s.hat[2]}..`, `.${s.hat[2]}${s.hat[2]}${s.hat[2]}${s.hat[2]}${s.hat[2]}${s.hat[2]}..`]
    : [`..${hl}${hl}${hd}${hd}...`, `.${hl}${hl}${hd}${hd}${hd}${hd}..`, `.${hl}${hd}${hd}${hd}${hd}${hd}..`];
  const rows = [
    ...head,
    `.${hl}${hd}${hd}${hd}${hd}${hd}..`,
    `..${hd}${hd}${hd}${hd}${hd}...`,
    `...${s.skin}${s.skin}${s.skin}...`,
    `.${cl}${cm}${cm}${cm}${cm}${cm}${cd}.`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cm}${cm}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cm}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cm}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cd}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cd}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cm}${cd}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cd}${cd}${cd}${cd}`,
    `${cl}${cm}${cm}${cm}${cm}${cd}${cd}${cd}${cd}`,
  ];
  stampRows(g, rows, s.x, s.y);
}

/** One pier frame's still base: the tent with Deon stamped in behind his table, or the bare pier end at dawn. */
export function pierBase(mode: PierMode): PixelSprite {
  const g = grid(W, H);
  sky(g, mode);
  if (mode !== 'storm' && mode !== 'dawn') stampRows(g, MOON, MOON_AT.x, MOON_AT.y);
  sea(g, mode);
  // The ferry docks in front of the headland and hides it, lighthouse and all.
  if (mode === 'ferry') ferry(g);
  else if (mode === 'dawn') farLight(g);
  else headland(g, mode);
  rail(g, mode);
  deck(g, mode);
  if (mode !== 'dawn') {
    tent(g, mode);
    stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
    table(g);
  }
  // Back row first, so the nearer shoppers overlap the ones behind them.
  if (mode === 'ferry') for (const s of [...SHOPPERS].sort((a, b) => a.y - b.y)) shopper(g, s);
  return rspr(`rm1s-pier-${mode}`, rowsOf(g));
}

/* ── Sriyan's notebook, close up ──────────────────────────────────────────────────────────────── */

/** The page, and where the chart's labels may go: under the line on the left, beside the storm bar. */
export const PAGE = { x0: 5, y0: 4, x1: 74, y1: 55 } as const;

/**
 * Sriyan's notebook open on the tent table, sideways for a chart: his teal cover (ge1's list page: teal is
 * his colour), wire coils down the left, cream paper with faint ruled lines, and the pencil axis the bars
 * stand on (row AXIS_Y), a tiny pencil "+" above it and "-" below it on the left so up and down read.
 */
export const notebookBase: PixelSprite = (() => {
  const g = grid(W, H);
  // The table under it: long boards, the tent's bulbs lighting the top left.
  for (let y = 0; y < H; y++) {
    const board = Math.floor(y / 6);
    for (let x = 0; x < W; x++) {
      const seam = y % 6 === 5;
      const joint = (x + board * 23) % 37 === 0;
      put(g, x, y, seam || joint ? 'd' : x < 6 && y % 6 === 0 ? 'c' : 'e');
    }
  }
  const { x0, y0, x1, y1 } = PAGE;
  box(g, x0 - 2, y0 + 1, x1 - x0 + 4, y1 - y0 + 2, 't');
  box(g, x0 - 2, y0 + 1, 1, y1 - y0 + 2, 'T');
  box(g, x0 + 1, y1 + 3, x1 - x0 + 3, 1, ':');
  box(g, x0, y0, x1 - x0 + 1, y1 - y0 + 1, '%');
  box(g, x1, y0, 1, y1 - y0 + 1, '&');
  box(g, x0, y1, x1 - x0 + 1, 1, '&');
  // Faint ruled lines every 6 rows, skipping the axis and the line's rows.
  for (let y = y0 + 5; y < y1 - 1; y += 6) if (Math.abs(y - AXIS_Y) > 1) box(g, x0 + 3, y, x1 - x0 - 4, 1, '"');
  // The wire coils down the left edge.
  for (let y = y0 + 2; y < y1 - 1; y += 4) {
    put(g, x0 - 1, y, 'x');
    put(g, x0, y, 'X');
    put(g, x0 + 1, y, 'D');
  }
  // The pencil axis, and its + and - marks.
  box(g, LINE_X0, AXIS_Y, LINE_X1 - LINE_X0 + 1, 1, 'X');
  stampRows(g, ['.X.', 'XXX', '.X.'], LINE_X0 - 2 + 1, AXIS_Y - 6);
  stampRows(g, ['XXX'], LINE_X0 - 2 + 1, AXIS_Y + 5);
  return rspr('rm1s-notebook', rowsOf(g));
})();

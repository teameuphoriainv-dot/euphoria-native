/**
 * IF9's story art ("One fund or three?", the short lesson right after lesson 8's "Deon's Friday plan"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw.
 * Back at Moon Tees, on the IF opener's moonlit night.
 *
 *   friday      IF8's frame, the same object: the driveway, Deon at his folding table with his small fund
 *               box. Story beats 1 and 2 (his Friday $20, Sriyan remembering lesson 5).
 *   funds       IF4's bench close-up under its lamp with THREE funds standing on it: Deon's US stock fund,
 *               a fund of companies in other countries (the globe) and a bond fund of small teal-topped
 *               papers. Story beats 3 and 4, the "How much in stocks?" toggle, practice 4, two stills.
 *   board-bare  IF8's frame, the same object: Deon's cork board, cleared. The "Back to plan" toggle and
 *               practice 5, with his mix as rows of $10 chips (orchid stock funds, teal bond fund).
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, in `friday`, at IF4's DEON_AT. The
 * bench and the board have no one in them.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): on the bench the funds stand at FUND_X (6, 30, 54),
 * rows 22 to 35, on the bench top (row 36); the mix bar hangs on the wall at BAR (8, 14), 30x5. On the
 * board the stock row starts at (30, 15) and the bond row at (30, 26), a chip every 5 pixels. Nothing
 * rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene.
 * A still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF1's lamp, IF4's bench, IF8's frames and props, all imported
 * read-only, and this lesson's props. Every frame keeps a moving layer, framed layers stay inside 32x32
 * and rest costs stay under 900 rects (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, type IfStamp } from '../scenes/if-kit';
import { atlas, sriyan, sriyanWalk } from './cast';
import { lanternHead, spr } from './if1-props';
import { BENCH_LAMP, benchClose } from './if4-places';
import { coin20, downL, glint, glint2 } from './if8-props';
import { story as if8 } from './if8-story';
import { chipBond, chipSold, chipStock, fundBonds, fundUs, fundWorld, mixFar, mixNear } from './if9-props';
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
const twinkle = (periodMs: number, phase: number, min = 0.2) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/* ── frames: IF8's, the same objects (same ids, so the compile caches are shared) ──────────────── */

const friday = if8.frames.friday as SceneArt;
const boardBare = if8.frames['board-bare'] as SceneArt;

/* ── the bench with three funds ────────────────────────────────────────────────────────────────── */

/** The funds' left edges; each is 20 wide, rows 22 to 35, its foot on the bench top (row 36). */
export const FUND_X = [6, 30, 54] as const;
export const FUND_Y = 22;
/** The mix bar on the wall over the funds (the toggle's actor and the `mix` still): 30x5, rows 14 to 18. */
export const BAR = { x: 8, y: 14 } as const;

const FUNDS: IfStamp[] = [
  { sprite: benchClose, x: 0, y: 0 },
  { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y },
  { sprite: fundUs, x: FUND_X[0], y: FUND_Y },
  { sprite: fundWorld, x: FUND_X[1], y: FUND_Y },
  { sprite: fundBonds, x: FUND_X[2], y: FUND_Y },
];
/** The lamp's flame, two motes in the plain wall right of the bar, and the lamp catching the middle fund's rim. */
const fundsLayers = (tag: string): SceneLayer[] => [
  { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
  { sprite: { ...ifGoldMote, id: `if9s-mote-a-${tag}` }, x: 62, y: 13, motion: drift(4, 3100, 0.2) },
  { sprite: { ...ifGoldMote, id: `if9s-mote-b-${tag}` }, x: 73, y: 15, motion: drift(3, 2700, 0.7) },
  { sprite: spr(`if9s-rim-glint-${tag}`, ['W']), x: FUND_X[1] + 2, y: FUND_Y, motion: twinkle(2500, 0.4, 0.25) },
];
const funds = scene(
  'if9s-funds',
  'The workbench close up under a lamp with three wooden funds on it: pieces of US companies, pieces of companies from other countries with a globe, and teal-topped loan papers.',
  FUNDS,
  fundsLayers('frame'),
);

/* ── Deon's board: rows of $10 chips ───────────────────────────────────────────────────────────── */

/** Where each row starts, and the pitch of its chips (4 wide, a pixel apart). */
export const ROW_X = 30;
export const STOCK_Y = 15;
export const BOND_Y = 26;
export const PITCH = 5;
const chips = (sprite: typeof chipStock, n: number, y: number): IfStamp[] =>
  Array.from({ length: n }, (_, k) => ({ sprite, x: ROW_X + k * PITCH, y }));

/* ── stills (idea and takeaway cards, and a question scene; never pixel Atlas) ─────────────────── */

const stills: Record<string, SceneArt> = {
  // Screen 2's takeaway and practice 6's scene: the three funds with a mix bar over them, mostly stocks.
  mix: still(
    'if9s-mix',
    'The three funds on the workbench, and on the wall above them a bar in their three colours: mostly the two orchid stock stripes, a little teal for bonds.',
    funds,
    [{ sprite: mixFar, ...BAR }],
  ),
  // Screen 3's idea: more in stocks than planned, and a drop coming. The arrow's length is not an amount.
  tilted: still(
    'if9s-tilted',
    "Deon's board: a row of 7 orchid stock chips over a row of 5 teal bond chips, with an amber down arrow beside the stock row.",
    boardBare,
    [...chips(chipStock, 7, STOCK_Y), ...chips(chipBond, 5, BOND_Y), { sprite: downL, x: ROW_X + 7 * PITCH + 2, y: STOCK_Y - 1 }],
  ),
  // Screen 3's takeaway: back to plan, the two rows the same length.
  even: still(
    'if9s-even',
    "Deon's board: a row of 6 orchid stock chips over a row of 6 teal bond chips, the same length. Back to half and half.",
    boardBare,
    [...chips(chipStock, 6, STOCK_Y), ...chips(chipBond, 6, BOND_Y)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if9',
  width: 80,
  height: 60,
  frames: { friday, funds, 'board-bare': boardBare },
  stills,
  actors: {
    atlas,
    sriyan,
    'sriyan-walk': sriyanWalk,
    'coin-20': coin20,
    'coin-new': coin20,
    'down-a': downL,
    'down-b': downL,
    'down-mix': downL,
    mix: mixFar,
    'mix-n': mixNear,
    'stock-chips': chipStock,
    'bond-chips': chipBond,
    'chip-s6': chipStock,
    'chip-s7': chipStock,
    'chip-sold': chipSold,
    'chip-b6': chipBond,
    'chip-b7': chipBond,
    glint,
    'glint-2': glint2,
  },
  // Back to front. The bar and the chips lie on the wall and the cork; Sriyan stands; the coins pass
  // over everything they meet; arrows, glints and Atlas are air and light.
  order: [
    'mix',
    'mix-n',
    'stock-chips',
    'bond-chips',
    'chip-s6',
    'chip-s7',
    'chip-b6',
    'chip-b7',
    'sriyan',
    'coin-20',
    'coin-new',
    'down-a',
    'down-b',
    'down-mix',
    'glint',
    'glint-2',
    'atlas',
  ],
};

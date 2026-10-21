/**
 * IF15's story art ("International Investing", the short lesson after IF14): every picture the native
 * lesson's story, toggle, idea and takeaway cards and its question scenes draw. Back at Moon Tees, on the IF
 * opener's moonlit night.
 *
 *   garage     IF13's (IF4's) garage, the same object: Deon behind his bench. Story beat 1: the dashed outline
 *              of the second printer (IF13 beat 3, IF14 beat 1) becomes a real printer.
 *   driveway   IF13's (IF4's) ordinary night. Story beat 2: Sriyan and Sid walk up.
 *   funds      IF9's bench with Deon's three funds (US, other countries with the globe, bonds). Story beat 3.
 *   board      NEW (if15-places.ts): one wide felt board under IF13's hanging lamp. Screen 2's toggle draws a
 *              real price line on it: Japan 1980 to 2024, or US stocks 2000 to 2009 (if15-props.ts).
 *   boards     IF13's two felt boards, the same object and the same split: the LEFT board is the price (here
 *              in yen coins), the RIGHT board what it is worth to Sid (in dollar coins). Screen 3, practice 1.
 *   two-funds  NEW: IF4's bench with a fund of one country (the flag) and IF9's fund of many (the globe).
 *              Practice 2.
 *
 * FIGURES DRAWN INTO THE FRAMES (no actor or label may touch them): Deon, at IF4's DEON_AT (33, 22), in
 * garage and driveway. The other frames draw no one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan at (7, 23) holding at (21, 33); Sid at (59, 23)
 * holding at (54, 33); pixel Atlas indoors at (21, 6), outdoors at (62, 5), on the funds' wall at (47, 4).
 * In the garage the first printer stands at (35, 29) and the second at (61, 36). On the board each line rests
 * at its own corner (if15-props.ts *_AT). On the boards the yen coins start at (11, 9) and the dollar coins at
 * (49, 9), IF13's grids. Nothing rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF1's lamp, IF4's, IF9's, IF13's and IF14's art and this lesson's
 * props, all imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest
 * costs stay under 900 rects (story-cards-pin).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import type { PixelSprite } from '../types';
import { ifCompose, ifFlame, ifGoldMote, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { lanternHead, spr } from './if1-props';
import { BENCH_LAMP } from './if4-places';
import { note, piece, printerGhost, printerNew } from './if4-props';
import { downShort } from './if5-props';
import { glint } from './if8-props';
import { story as if9 } from './if9-story';
import { LAMP } from './if13-places';
import { coinSGhost, noteWalk, pieceWalk } from './if13-props';
import { story as if13 } from './if13-story';
import { upShort } from './if14-props';
import { BOARD, twoFundsWall, wideBoardWall } from './if15-places';
import { JAPAN_AT, japanChart, SLOT_6, SLOT_10, usChart, usd, usd4, usd5, yen, yen10 } from './if15-props';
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
const twinkle = (periodMs: number, phase: number, min: number) => ({ kind: 'twinkle' as const, periodMs, phase, min });
const drift = (amp: number, periodMs: number, phase: number) => ({ kind: 'rise' as const, amp, periodMs, phase });

/** One frame of another lesson's art, by its id there. A missing one is an authoring error, so it fails loudly. */
function frameOf(art: StoryArt, id: string): SceneArt {
  const frame = art.frames[id];
  if (!frame) throw new Error(`if15 story: ${art.id} has no frame "${id}"`);
  return frame;
}

/* ── frames: IF13's and IF9's, the same objects (same ids, so the compile caches are shared) ───── */

const garage = frameOf(if13, 'garage');
const driveway = frameOf(if13, 'driveway');
const boards = frameOf(if13, 'boards');
const funds = frameOf(if9, 'funds');

/* ── the wide board ────────────────────────────────────────────────────────────────────────────── */

/** The lamp catching the brass corners: a white point that comes and goes (IF13's brass glint). */
const brassGlint = spr('if15s-brass-glint', ['w']);
/**
 * The hanging lamp's flame, two gold motes rising in the plain wall either side of the lamp (above the board,
 * never over the felt where the line is), and the two top brass corners catching the light.
 */
const board = scene(
  'if15s-board',
  'The Moon Tees garage wall over the workbench, lit by a hanging lamp: one wide dark green felt board in a wooden frame with brass corners.',
  [{ sprite: wideBoardWall, x: 0, y: 0 }, { sprite: lanternHead, x: LAMP.x, y: LAMP.y }],
  [
    { sprite: ifFlame, x: LAMP.x + 1, y: LAMP.y + 3 },
    { sprite: { ...ifGoldMote, id: 'if15s-mote-a' }, x: 27, y: 7, motion: drift(3, 3100, 0.2) },
    { sprite: { ...ifGoldMote, id: 'if15s-mote-b' }, x: 52, y: 8, motion: drift(3, 2700, 0.7) },
    { sprite: brassGlint, x: BOARD.x, y: BOARD.y, motion: twinkle(2300, 0.15, 0) },
    { sprite: brassGlint, x: BOARD.x + BOARD.w - 1, y: BOARD.y, motion: twinkle(2900, 0.6, 0) },
  ],
);

/* ── the bench with two funds ──────────────────────────────────────────────────────────────────── */

/** IF9's bench: the corner lamp's flame and two motes in the plain wall left of the lamp. */
const twoFunds = scene(
  'if15s-two-funds',
  'The workbench close up under a lamp with two wooden funds on it: one with a small flag on its front, one with a globe.',
  [{ sprite: twoFundsWall, x: 0, y: 0 }, { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y }],
  [
    { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
    { sprite: { ...ifGoldMote, id: 'if15s-mote-c' }, x: 40, y: 12, motion: drift(4, 3100, 0.2) },
    { sprite: { ...ifGoldMote, id: 'if15s-mote-d' }, x: 58, y: 14, motion: drift(3, 2700, 0.7) },
  ],
);

/* ── stills (idea and takeaway cards, and a question scene; never pixel Atlas) ─────────────────── */

/** IF13's grids on the boards: the yen from (11, 9), the dollars from (49, 9). */
const YEN_AT = { x: 11, y: 9 } as const;
const USD_AT = { x: 49, y: 9 } as const;
const ROW_2 = { x: USD_AT.x + SLOT_6.x, y: USD_AT.y + SLOT_6.y } as const;
const TENTH = { x: USD_AT.x + SLOT_10.x, y: USD_AT.y + SLOT_10.y } as const;
/** Ten dollar coins: a row of five, a row of four and the tenth. */
const tenUsd: IfStamp[] = [
  { sprite: usd5, ...USD_AT },
  { sprite: usd4, ...ROW_2 },
  { sprite: usd, ...TENTH },
];

const stills: Record<string, SceneArt> = {
  // Screen 2's idea and the true/false scene: Japan's real line and its dashed 1989 high.
  'long-wait': still(
    'if15s-long-wait',
    'On the felt board, a white line climbs steeply to a dashed gold line, drops far below it, and only at the far right reaches it again.',
    board,
    [{ sprite: japanChart, ...JAPAN_AT }],
  ),
  // Screen 2's takeaway: Deon's three funds, US companies beside companies from many countries.
  spread: still(
    'if15s-spread',
    "Deon's three wooden funds on the workbench: US companies, companies from many other countries with a globe, and bonds.",
    funds,
    [],
  ),
  // Screen 3's idea: the yen price up (a green arrow under the yen coins), the dollars down (an amber one).
  'yen-down': still(
    'if15s-yen-down',
    'Ten silver yen coins on the left board with a green up arrow below them. Ten gold dollar coins on the right board with an amber down arrow.',
    boards,
    [
      { sprite: yen10, ...YEN_AT },
      { sprite: upShort, x: 17, y: 22 },
      ...tenUsd,
      { sprite: downShort, x: 55, y: 22 },
    ],
  ),
  // Screen 3's takeaway: the same coins, a green up and an amber down arrow side by side under the dollars.
  swing: still(
    'if15s-swing',
    'Ten silver yen coins on the left board. Ten gold dollar coins on the right, with a green up arrow and an amber down arrow side by side below them.',
    boards,
    [
      { sprite: yen10, ...YEN_AT },
      ...tenUsd,
      { sprite: upShort, x: 50, y: 22 },
      { sprite: downShort, x: 60, y: 22 },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

const ring: PixelSprite = coinSGhost;

export const story: StoryArt = {
  id: 'if15',
  width: W,
  height: H,
  frames: { garage, driveway, funds, board, boards, 'two-funds': twoFunds },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    note,
    'note-walk': noteWalk,
    piece,
    'piece-walk': pieceWalk,
    'printer-new': printerNew,
    'printer-ghost': printerGhost,
    'printer-2': printerNew,
    glint,
    'japan-chart': japanChart,
    'us-chart': usChart,
    yen,
    usd,
    'yen-10': yen10,
    'usd-5': usd5,
    'usd-4': usd4,
    'usd-10th': usd,
    'usd-11th': usd,
    'usd-gone': ring,
  },
  // Back to front. The printers behind the friends; the friends behind what they hold; the charts and the coins
  // on the felt; light and Atlas over everything.
  order: [
    'printer-new',
    'printer-ghost',
    'printer-2',
    'sriyan',
    'sid',
    'note',
    'piece',
    'japan-chart',
    'us-chart',
    'yen',
    'usd',
    'yen-10',
    'usd-5',
    'usd-4',
    'usd-10th',
    'usd-11th',
    'usd-gone',
    'glint',
    'atlas',
  ],
};

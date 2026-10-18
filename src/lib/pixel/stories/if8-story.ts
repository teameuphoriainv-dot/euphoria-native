/**
 * IF8's story art ("Deon's Friday plan", Dollar Cost Averaging): every picture the native lesson's
 * story, toggle, term, idea and takeaway cards and its question scenes draw. Moon Tees from lesson 4,
 * the fund from lesson 6, on the IF opener's moonlit night.
 *
 *   friday-busy  IF4's busy driveway (string lights, a full rail, shirts on the table) with the small
 *                fund box on the table's right end. Story beat 1: "Moon Tees is busy every week".
 *   friday       IF4's driveway with the same fund box. Story beats 3 to 5, three question scenes, stills.
 *   fund-close   IF4's workbench close-up with the fund drawn big: lesson 6's wooden box seen a little
 *                from above, four compartments each packed with one company's pieces. Story beat 2:
 *                "One piece of a fund is also called a share". Without pixel Atlas, the `auto` still.
 *   board        Deon's cork board on the garage wall, resting on the workbench: three Friday rows, each
 *                a coin socket and a shelf. Toggles on screens 2, 4 and 6, and six stills.
 *   board-bare   the same board cleared, brass tacks over each column and Atlas's peg shelf. Screen 7.
 *   garage       IF4's garage, as it is. Screen 12's question scene.
 *
 * FIGURES DRAWN INTO THE ART: Deon (cast.ts, at IF4's DEON_AT (33, 22)) in friday, friday-busy and
 * garage, and in the stills made from them. story-motion-pin finds him on its own (findFigures); no
 * actor or label may touch him. No other person is drawn into any frame.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left
 * at (7, 23), Sid on the right at (61, 23), two pixels right of IF4's spot so his jar (56, 33) clears
 * the fund box; Sriyan's held coin at (21, 33). Every figure, prop at rest and label spot is at least
 * five pixels inside each edge.
 *
 * COMPOSED FROM the kit, IF1's lamp and IF4's places, props and finished frames, all read-only. Every
 * frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin).
 */
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifGoldMote, type IfStamp } from '../scenes/if-kit';
import { lanternHead, spr } from './if1-props';
import { BENCH_LAMP, benchClose } from './if4-places';
import { story as if4 } from './if4-story';
import { BOARD_LAMP, boardWall, calendar, COIN_X, CRATE, FUND_AT, fundBox, fundCrate, NAILS, ROW_Y, SHARES_X } from './if8-places';
import {
  atlas,
  coin20,
  coinBit,
  coinS,
  coinW,
  coinX,
  downL,
  fallTrail,
  feeChip,
  glint,
  glint2,
  glint3,
  jar,
  jarWalk,
  row10,
  row5,
  row5Dim,
  share,
  shareBig,
  sid,
  sidWalk,
  sriyan,
  sriyanWalk,
  upL,
} from './if8-props';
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

/* ── the driveway, with the fund box on Deon's table ───────────────────────────────────────────── */

/** The box's brass lip catching the bulb inside the garage: a slow glint on its top-left corner. */
const boxGlint: SceneLayer = { sprite: spr('if8s-box-glint', ['y']), x: FUND_AT.x, y: FUND_AT.y + 2, motion: twinkle(2900, 0.35, 0.25) };
const withBox = (id: string, label: string, from: SceneArt): SceneArt =>
  scene(id, label, [{ sprite: from.base, x: 0, y: 0 }, { sprite: fundBox, ...FUND_AT }], [...from.layers, boxGlint]);
const fridayBusy = withBox(
  'if8s-friday-busy',
  'Moon Tees on a busy Friday night: string lights along the roof, a full rail of shirts, Deon at his table with a small wooden fund box on its right end.',
  if4.frames['driveway-busy'],
);
const friday = withBox(
  'if8s-friday',
  'Moon Tees from the driveway on a Friday night: the garage open and lit, Deon at his folding table, a small wooden fund box on its right end.',
  if4.frames.driveway,
);

/* ── the fund up close (story beat 2) ──────────────────────────────────────────────────────────── */

/** IF4's bench close-up under its lamp with the fund on it: the base the frame and the `auto` still share. */
const FUND_ROOM: IfStamp[] = [
  { sprite: benchClose, x: 0, y: 0 },
  { sprite: lanternHead, x: BENCH_LAMP.x, y: BENCH_LAMP.y },
  { sprite: fundCrate(), x: 0, y: 0 },
];
const fundRoomLayers = (tag: string): SceneLayer[] => [
  { sprite: ifFlame, x: BENCH_LAMP.x + 1, y: BENCH_LAMP.y + 3 },
  { sprite: { ...ifGoldMote, id: `if8s-fund-mote-a-${tag}` }, x: 64, y: 13, motion: drift(5, 3100, 0.2) },
  { sprite: { ...ifGoldMote, id: `if8s-fund-mote-b-${tag}` }, x: 74, y: 17, motion: drift(4, 2700, 0.7) },
  // The lamp catching the far rim of the box, top left: a slow glint.
  { sprite: spr(`if8s-crate-glint-${tag}`, ['W']), x: CRATE.x + 1, y: CRATE.y + 1, motion: twinkle(2300, 0.5, 0.2) },
];
/** Atlas hovers over the bench at (58, 23): its shadow darkens the bench's lit lip under it. */
const hoverShadow = spr('if8s-hover-shadow', ['.AAAAAA.']);
const fundClose = scene(
  'if8s-fund-close',
  'The fund up close on the workbench under a lamp: a wooden box with four compartments, each packed with small pieces of one company.',
  [...FUND_ROOM, { sprite: hoverShadow, x: 60, y: 36 }],
  fundRoomLayers('frame'),
);

/* ── the board ─────────────────────────────────────────────────────────────────────────────────── */

const lamp: IfStamp = { sprite: lanternHead, x: BOARD_LAMP.x, y: BOARD_LAMP.y };
const boardLayers = (tag: string): SceneLayer[] => [
  { sprite: ifFlame, x: BOARD_LAMP.x + 1, y: BOARD_LAMP.y + 3 },
  { sprite: { ...ifGoldMote, id: `if8s-mote-${tag}` }, x: 61, y: 6, motion: drift(4, 3300, 0.15) },
  // The two brass nails catching the lamp, out of step.
  ...NAILS.map((n, k) => ({ sprite: spr(`if8s-nail-glint-${tag}-${String(k)}`, ['y']), x: n.x, y: n.y, motion: twinkle(2600 + k * 700, 0.2 + k * 0.45, 0.3) })),
];
const board = scene(
  'if8s-board',
  "Deon's cork board on the garage wall under a lamp: three rows, one for each Friday, each with an empty coin socket and a shelf for what that money buys.",
  [{ sprite: boardWall(true), x: 0, y: 0 }, lamp],
  boardLayers('rows'),
);
const boardBare = scene(
  'if8s-board-bare',
  "Deon's cork board on the garage wall under a lamp, cleared for two columns of share cards, with a small peg shelf on the right.",
  [{ sprite: boardWall(false), x: 0, y: 0 }, lamp],
  boardLayers('bare'),
);

/* ── stills (term, idea and takeaway cards, and two question scenes; never pixel Atlas) ─────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 61, y: 23 } as const;
const JAR_HELD = { x: 56, y: 33 } as const;
const COINS: IfStamp[] = coinW.map((sprite, k) => ({ sprite, x: COIN_X, y: ROW_Y[k] ?? 0 }));
const ROWS = (dimPricey = false): IfStamp[] => [
  { sprite: dimPricey ? row5Dim : row5, x: SHARES_X, y: (ROW_Y[0] ?? 0) + 1 },
  { sprite: row10, x: SHARES_X, y: (ROW_Y[1] ?? 0) + 1 },
  { sprite: dimPricey ? row5Dim : row5, x: SHARES_X, y: (ROW_Y[2] ?? 0) + 1 },
];
const [rowA, rowB] = ROWS();
const [coinA, coinB] = COINS;
const bench = if4.frames.bench;
/** On the bench close-up, money stands on the bench top (row 36): a coin's top row is 30. */
const ON_BENCH = 30;
/** The fund close-up without Atlas (and so without his hover shadow), for the `auto` still. */
const fundRoom = scene('if8s-fund-room', 'The fund up close on the workbench under a lamp.', FUND_ROOM, fundRoomLayers('room'));

const stills: Record<string, SceneArt> = {
  'board-two': still('if8s-board-two', "Deon's board with two rows filled: a gold coin and 5 share cards, then the same coin and 10 share cards. The third row's coin socket is empty.", board, [coinA, rowA, coinB, rowB].filter((s): s is IfStamp => !!s)),
  'board-all': still('if8s-board-all', "Deon's board, all three rows filled: the same gold coin in every row, with 5, 10 and 5 share cards.", board, [...COINS, ...ROWS()]),
  'board-cheap': still('if8s-board-cheap', "Deon's board with the cheap Friday's 10 shares lit and the two pricey Fridays' 5 shares each dimmed.", board, [...COINS, ...ROWS(true)]),
  'board-down': still('if8s-board-down', "Deon's board with all 20 shares, and an amber down arrow beside them.", board, [...COINS, ...ROWS(), { sprite: downL, x: 68, y: 13 }]),
  'board-coins': still('if8s-board-coins', 'A cork board with the same gold coin pinned at the start of each of three rows, one for each time money went in.', board, COINS),
  'ups-downs': still('if8s-ups-downs', "Deon's board with a green up arrow and an amber down arrow beside it, and the same gold coin in every row.", board, [...COINS, ...ROWS(), { sprite: upL, x: 68, y: 13 }, { sprite: downL, x: 68, y: 26 }]),
  'sid-waits': still('if8s-sid-waits', "Sid on the driveway holding his jar of saved coins, waiting, beside Deon's table.", friday, [{ sprite: sid, ...SID_AT }, { sprite: jar, ...JAR_HELD }]),
  pile: still('if8s-pile', "On the workbench, Sid's jar with a heap of three gold coins beside it on the left, and three gold coins set out in a row on the right.", bench, [
    { sprite: jar, x: 9, y: 29 },
    { sprite: coinW[0] ?? coin20, x: 15, y: ON_BENCH },
    { sprite: coinW[1] ?? coin20, x: 21, y: ON_BENCH },
    { sprite: coinW[2] ?? coin20, x: 18, y: ON_BENCH - 5 },
    { sprite: coin20, x: 42, y: ON_BENCH },
    { sprite: coinS, x: 53, y: ON_BENCH },
    { sprite: coinX, x: 64, y: ON_BENCH },
  ]),
  auto: still('if8s-auto', 'The fund box on the workbench with a gold coin dropping into it, and a calendar on the wall with every Friday marked in gold.', fundRoom, [
    { sprite: calendar, x: 49, y: 10 },
    { sprite: fallTrail, x: 26, y: 6 },
    { sprite: coin20, x: 25, y: 10 },
  ]),
  fees: still('if8s-fees', 'Three gold coins in a row on the workbench, each with a corner broken off and the small amber chip lying beside it: a fee on every buy.', bench, [0, 1, 2].flatMap((k) => [
    { sprite: coinBit, x: 17 + 19 * k, y: ON_BENCH },
    { sprite: feeChip, x: 24 + 19 * k, y: ON_BENCH + 4 },
  ])),
  'three-friends': still('if8s-three-friends', 'Sriyan, Deon and Sid at the Moon Tees table under the moon. Sid holds his jar; five share cards lie on the driveway in front of the table.', friday, [
    { sprite: sriyan, ...SRIYAN_AT },
    { sprite: sid, ...SID_AT },
    { sprite: jar, ...JAR_HELD },
    { sprite: row5, x: 28, y: 46 },
  ]),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if8',
  width: 80,
  height: 60,
  frames: { 'friday-busy': fridayBusy, friday, 'fund-close': fundClose, board, 'board-bare': boardBare, garage: if4.frames.garage },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    jar,
    'jar-walk': jarWalk,
    'coin-20': coin20,
    'coin-s': coinS,
    'coin-w1': coinW[0] ?? coin20,
    'coin-w2': coinW[1] ?? coin20,
    'coin-w3': coinW[2] ?? coin20,
    'share-big': shareBig,
    'shares-f1': share,
    'shares-w1': share,
    'shares-w2': share,
    'shares-w3': share,
    'deon-20': share,
    'sid-30': share,
    'sid-15': share,
    'row-w1': row5,
    'row-w2': row10,
    'row-w3': row5,
    'row-5-dim': row5Dim,
    'up-l': upL,
    'down-l': downL,
    glint,
    'glint-2': glint2,
    'glint-3': glint3,
  },
  // Back to front. The rising share starts low over the crate; the jar sits behind Sid's hand; rows
  // and counted cards lie on the cork; coins over them; arrows, glints and Atlas are light and air.
  order: [
    'share-big',
    'jar',
    'sriyan',
    'sid',
    'row-w1',
    'row-w2',
    'row-w3',
    'shares-f1',
    'shares-w1',
    'shares-w2',
    'shares-w3',
    'deon-20',
    'sid-30',
    'sid-15',
    'coin-w1',
    'coin-w2',
    'coin-w3',
    'coin-s',
    'coin-20',
    'up-l',
    'down-l',
    'glint',
    'glint-2',
    'glint-3',
    'atlas',
  ],
};

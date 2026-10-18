/**
 * IF22's story art ("The Glow Boards pitch"): every picture the native lesson's story, toggle, term,
 * idea and takeaway cards and its question scenes draw. A new made-up company, Glow Boards (light-up
 * skateboards), pitches at its stall in a night skatepark; Sriyan and Sid ask Deon at Moon Tees, then
 * check the numbers on his bench.
 *
 *   skatepark  the Glow Boards stall at night: its loud three-board poster with chasing bulbs, the
 *              seller behind the counter, two dark quarter pipes behind where the friends stand.
 *              Story beats 1, 2 and 4, the screen 5 and screen 8 toggles, screen 4's question.
 *   garage     IF4's Moon Tees garage, Deon at his bench, reused as it is. Beat 3, screen 5.
 *   bench      IF4's workbench close up under the lamp, reused as it is. Beat 5, screens 3 and 6.
 *   market     a bakery and a bike shop side by side, equally kept: screen 12's question only.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards and three
 * question scenes. A still never draws pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (lesson-spec.md section 3.2; story-motion-pin plays it): Sriyan always on the
 * left at (7, 23), Sid always on the right at (59, 23), the seller drawn into the stall at SELLER_AT
 * and Deon into the garage at DEON_AT, both FIGURES (no character or label may touch them; props on
 * the counter or bench may). A held thing rests just outside a hand: Sriyan's at (21, 33), Sid's at
 * (54, 33), Sid's phone at (56, 33).
 *
 * FIGURES DRAWN INTO THESE FRAMES (story-motion-pin's FIGURES.if22, listed by the lead):
 *   { name: 'Deon', sprite: deon (./cast), at: DEON_AT (./if4-places) }                  garage
 *   { name: 'the Glow Boards seller', sprite: seller (./if22-props), at: SELLER_AT (./if22-places) }  skatepark
 * Each counts only where at least half its pixels survive, so Deon in the garage and its stills, the
 * seller in the skatepark and its stills.
 *
 * COMPOSED FROM THE KIT (if-kit*.ts), the shared cast (./cast) and IF1's and IF4's story art, all
 * imported read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs
 * stay under 900 rects (story-cards-pin).
 */
import type { PixelSprite } from '../types';
import type { SceneArt, SceneLayer } from '../scenes/types';
import { ifCompose, ifFlame, ifStage, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan, sriyanWalk } from './cast';
import { customerA, customerAWalk, lanternHead, spr } from './if1-props';
import { glint, note, piece, printerNew } from './if4-props';
import { story as if4 } from './if4-story';
import {
  cardEarn,
  cardOwe,
  cardSell,
  coinKept,
  coinShort,
  coinsIn,
  coinsOut,
  flags,
  level,
  loans,
  noteMaybe,
  pageBusiness,
  pageBusinessDim,
  pageMoney,
  pageMoneyDim,
  pageRisks,
  pageRisksDim,
  phone,
  pieceMaybe,
  report,
  sheet,
  tick,
} from './if22-props';
import { BOARDS, boardBulbs, DECK_WHEELS, DISPLAY, skatepark as skateparkPlace, STALL_LAMP, STREET_LAMP, street, WINDOWS } from './if22-places';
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

/* ── the skatepark ─────────────────────────────────────────────────────────────────────────────── */

/** The three boards' bulbs in one sprite per phase, spanning the poster (x 5..63, rows 5..21). */
const POSTER = { x: BOARDS.left.x, y: BOARDS.top.y, w: BOARDS.right.x + BOARDS.right.w - BOARDS.left.x, h: BOARDS.left.y + BOARDS.left.h - BOARDS.top.y };
function posterBulbs(phase: number): PixelSprite {
  const rows = Array.from({ length: POSTER.h }, () => new Array<string>(POSTER.w).fill('.'));
  for (const [key, b] of Object.entries(BOARDS)) {
    boardBulbs(`if22s-bulbs-${key}-${String(phase)}`, b, phase).rows.forEach((row, j) => [...row].forEach((c, i) => {
      if (c !== '.') rows[b.y - POSTER.y + j][b.x - POSTER.x + i] = c;
    }));
  }
  return spr(`if22s-bulbs-${String(phase)}`, rows.map((r) => r.join('')));
}
const bulbLayers: SceneLayer[] = [0, 1, 2].map((k) => ({ sprite: posterBulbs(k), x: POSTER.x, y: POSTER.y, motion: twinkle(900, k / 3, 0.25) }));

/** The light-up board's four wheels on the stall's back wall, and the logo's wheels on the counter. */
const wheelLights = spr('if22s-wheel-lights', Array.from({ length: DECK_WHEELS.rows[1] - DECK_WHEELS.rows[0] + 1 }, (_, j) =>
  (j === 0 || j === DECK_WHEELS.rows[1] - DECK_WHEELS.rows[0] ? 'B....B' : '......')));
const logoLights = spr('if22s-logo-lights', ['W.....W']);

const skatepark = scene(
  'if22s-skatepark',
  'A skatepark at night: the Glow Boards stall under a huge poster of three flashing boards, the seller behind the counter, dark ramps on either side.',
  [
    { sprite: ifStage, x: 0, y: 0 },
    { sprite: skateparkPlace, x: 0, y: 0 },
    { sprite: lanternHead, x: STALL_LAMP.x, y: STALL_LAMP.y },
  ],
  [
    ...bulbLayers,
    { sprite: ifFlame, x: STALL_LAMP.x + 1, y: STALL_LAMP.y + 3 },
    { sprite: wheelLights, x: DISPLAY.x, y: DISPLAY.y + DECK_WHEELS.rows[0], motion: twinkle(1500, 0.2, 0.4) },
    { sprite: logoLights, x: 37, y: 41, motion: twinkle(1700, 0.6, 0.35) },
    // The big star sits off to the right of the top board: beside the crescent, a plus-shaped star read
    // as the letters "C+".
    { sprite: ifStarBig, x: 55, y: 6, motion: twinkle(2300, 0.1, 0.3) },
    { sprite: ifStar, x: 16, y: 10, motion: twinkle(1900, 0.5) },
    { sprite: ifStar, x: 71, y: 22, motion: twinkle(2600, 0.8) },
  ],
);

/* ── the street (screen 12's question scene) ───────────────────────────────────────────────────── */

/** A soft flicker along the top of each lit window: the lights inside. */
const windowGlow = (id: string, w: number) => spr(id, ['5'.repeat(w)]);
const market = scene(
  'if22s-market',
  'Two small shops side by side on a street at night, a bakery and a bike shop, both lit and open, a lamp between them.',
  [
    { sprite: ifStage, x: 0, y: 0 },
    { sprite: street, x: 0, y: 0 },
  ],
  [
    { sprite: windowGlow('if22s-glow-a', WINDOWS.a.w), x: WINDOWS.a.x, y: WINDOWS.a.y, motion: twinkle(2100, 0.1, 0.45) },
    { sprite: windowGlow('if22s-glow-b', WINDOWS.b.w), x: WINDOWS.b.x, y: WINDOWS.b.y, motion: twinkle(2100, 0.55, 0.45) },
    { sprite: ifFlame, x: STREET_LAMP.x + 1, y: STREET_LAMP.y + 3 },
    { sprite: ifStar, x: 30, y: 6, motion: twinkle(2300, 0.3) },
    { sprite: ifStarBig, x: 60, y: 4, motion: twinkle(2700, 0.7, 0.3) },
  ],
);

/* ── IF4's garage and bench, as they are ───────────────────────────────────────────────────────── */

const garage = if4.frames.garage;
const bench = if4.frames.bench;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_AT = { x: 7, y: 23 } as const;
const SID_AT = { x: 59, y: 23 } as const;
const SRIYAN_HOLDS = { x: 21, y: 33 } as const;
const SID_HOLDS = { x: 54, y: 33 } as const;
const ON_COUNTER = { x: 35, y: 29 } as const;
const SPOT = [{ x: 6, y: 24 }, { x: 30, y: 24 }, { x: 54, y: 24 }] as const;
const FLAG_AT = [{ x: 30, y: 45 }, { x: 38, y: 45 }, { x: 46, y: 45 }] as const;
/** Coin k (1 at the bottom) of a pile standing on the bench top, row 36. */
const pile = (sprites: readonly PixelSprite[], x: number, n: number, top: (k: number) => PixelSprite | null = () => null): IfStamp[] =>
  Array.from({ length: n }, (_, i) => ({ sprite: top(i + 1) ?? sprites[i], x, y: 36 - 2 * (i + 1) }));

const stills: Record<string, SceneArt> = {
  checks: still(
    'if22s-checks',
    "Three cards stand on Deon's bench under the lamp: a skateboard, two coin piles and a loan paper. The three checks.",
    bench,
    [{ sprite: cardSell, ...SPOT[0] }, { sprite: cardEarn, ...SPOT[1] }, { sprite: cardOwe, ...SPOT[2] }],
  ),
  stall: still(
    'if22s-stall',
    'A skater in a gold cap buys a board at the Glow Boards stall at night, the seller behind the counter.',
    skatepark,
    [{ sprite: customerA, ...SID_AT }],
  ),
  'piles-loss': still(
    'if22s-piles-loss',
    "Two coin piles on Deon's bench: sales, seven coins, and costs, nine. The costs pile's top two coins are amber outlines above a dotted line.",
    bench,
    [
      ...pile(coinsIn, 12, 7),
      ...pile(coinsOut, 56, 9, (k) => (k > 7 ? coinShort : null)),
      { sprite: level, x: 19, y: 22 },
    ],
  ),
  'two-years': still(
    'if22s-two-years',
    "Two pairs of coin piles on Deon's bench. Last year, sales are one coin taller, and its top coin is green. This year, costs are taller, its top two coins amber.",
    bench,
    [
      ...pile(coinsIn, 14, 5, (k) => (k === 5 ? coinKept : null)),
      ...pile(coinsOut, 22, 4),
      ...pile(coinsIn, 52, 7),
      ...pile(coinsOut, 60, 9, (k) => (k > 7 ? coinShort : null)),
    ],
  ),
  'printer-loan': still(
    'if22s-printer-loan',
    "In the Moon Tees garage, the printer Sriyan's loan paid for sits on Deon's bench. Sriyan holds his teal loan paper.",
    garage,
    [{ sprite: printerNew, ...ON_COUNTER }, { sprite: sriyan, ...SRIYAN_AT }, { sprite: note, ...SRIYAN_HOLDS }],
  ),
  behind: still(
    'if22s-behind',
    'A fat stack of teal loan papers sits on the Glow Boards counter. Sid stands beside the stall holding a dashed purple piece card.',
    skatepark,
    [{ sprite: loans, ...ON_COUNTER }, { sprite: sid, ...SID_AT }, { sprite: pieceMaybe, ...SID_HOLDS }],
  ),
  report: still(
    'if22s-report',
    "A thick yearly report with a blue cover lies closed on Deon's bench under the lamp.",
    bench,
    [{ sprite: report, x: 29, y: 24 }],
  ),
  pages: still(
    'if22s-pages',
    "Three report pages stand lit on Deon's bench: a skateboard, coin piles with a loan paper, and an amber warning sign.",
    bench,
    [{ sprite: pageBusiness, ...SPOT[0] }, { sprite: pageMoney, ...SPOT[1] }, { sprite: pageRisks, ...SPOT[2] }],
  ),
  audited: still(
    'if22s-audited',
    "The three report pages on Deon's bench, with a white check mark beside the money page: an outside accountant checked the money page.",
    bench,
    [{ sprite: pageBusiness, ...SPOT[0] }, { sprite: pageMoney, ...SPOT[1] }, { sprite: pageRisks, ...SPOT[2] }, { sprite: tick, x: 41, y: 24 }],
  ),
  flags: still(
    'if22s-flags',
    'Sriyan and Sid stand on either side of the Glow Boards stall. Three small amber flags stand on the ground in front of it.',
    skatepark,
    [{ sprite: sriyan, ...SRIYAN_AT }, { sprite: sid, ...SID_AT }, ...flags.map((sprite, k) => ({ sprite, ...FLAG_AT[k] }))],
  ),
  post: still(
    'if22s-post',
    'Sid stands by the Glow Boards stall at night, reading a post on his glowing phone.',
    skatepark,
    [{ sprite: sid, ...SID_AT }, { sprite: phone, x: 56, y: 33 }],
  ),
  friends: still(
    'if22s-friends',
    'Sriyan and Sid in the Moon Tees garage with Deon, still holding their dashed loan paper and piece card.',
    garage,
    [
      { sprite: printerNew, ...ON_COUNTER },
      { sprite: sriyan, ...SRIYAN_AT },
      { sprite: noteMaybe, ...SRIYAN_HOLDS },
      { sprite: sid, ...SID_AT },
      { sprite: pieceMaybe, ...SID_HOLDS },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

const coinActors: Record<string, PixelSprite> = Object.fromEntries([
  ...coinsIn.map((s, k) => [`in-${String(k + 1)}`, s] as const),
  ...coinsOut.map((s, k) => [`out-${String(k + 1)}`, s] as const),
]);
const flagActors: Record<string, PixelSprite> = Object.fromEntries(flags.map((s, k) => [`flag-${String(k + 1)}`, s] as const));

export const story: StoryArt = {
  id: 'if22',
  width: 80,
  height: 60,
  frames: { skatepark, garage, bench, market },
  stills,
  actors: {
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    customer: customerA,
    'customer-walk': customerAWalk,
    note,
    piece,
    'printer-new': printerNew,
    glint,
    'note-maybe': noteMaybe,
    'piece-maybe': pieceMaybe,
    sheet,
    loans,
    'card-sell': cardSell,
    'card-earn': cardEarn,
    'card-owe': cardOwe,
    'page-business': pageBusiness,
    'page-money': pageMoney,
    'page-risks': pageRisks,
    'page-business-dim': pageBusinessDim,
    'page-money-dim': pageMoneyDim,
    'page-risks-dim': pageRisksDim,
    ...coinActors,
    'coin-kept': coinKept,
    'coin-short': coinShort,
    level,
    ...flagActors,
    phone,
    tick,
    report,
  },
  // Back to front (lesson-spec.md section 3.3). What stands on the counter or bench is furthest back,
  // then the people, then what they hold and the cards and pages, then the coins and the line, then
  // the flags, a tick, a glint and Atlas, which are light and air over everything.
  order: [
    'printer-new',
    'loans',
    'sheet',
    'report',
    'sriyan',
    'sid',
    'customer',
    'card-sell',
    'card-earn',
    'card-owe',
    'page-business',
    'page-money',
    'page-risks',
    'note',
    'note-maybe',
    'piece',
    'piece-maybe',
    'phone',
    ...coinsIn.map((_, k) => `in-${String(k + 1)}`),
    ...coinsOut.map((_, k) => `out-${String(k + 1)}`),
    'level',
    ...flags.map((_, k) => `flag-${String(k + 1)}`),
    'tick',
    'glint',
    'atlas',
  ],
};

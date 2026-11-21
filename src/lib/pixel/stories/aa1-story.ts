/**
 * AA1's story art ("Deon's messy notebook"): every picture the native lesson's story, toggle, term, idea and
 * takeaway cards and its question scenes draw. One made-up company, Moon Tees on Elm Street, its back office in
 * the Applied Accounting course's colours, and the ledger board where Sriyan draws what it owns and owes.
 *
 *   shop        CF1's Moon Tees shop, imported UNCHANGED (cf1-story.ts): the night window and street lamp on the
 *               left (Sriyan's spot), the round moon sign over Deon, two brass sconces, the walnut counter with the
 *               gold crescent, the glass case of shirts on the right (Sid's spot). Story beats 1 and 2, screen 7.
 *   shop-slow   CF1's same shop on a slow, rainy night. Screen 11's question.
 *   workroom    CF1's Moon Tees workroom, imported unchanged: the print bench, printer 1, the corkboard and clock.
 *               Screen 10's question, the shirt press bought beside the printers.
 *   street      IF16's Elm Street (the bakery and Moon Tees, unchanged) with BS1's big shop next door on the right,
 *               where IF16's bike shop stood (the street's own comment says why). Screen 9's question.
 *   office      Moon Tees' back office (aa1-places.ts): Deon at a green-leather desk under a banker's lamp.
 *   board       the ledger board on the office wall, where the bars stand (screens 5 and 7, a question).
 *   board-lists the board with a chalk T headed OWNS | OWES (story beat 3).
 *   board-gap   the board with a dashed chalk box where the owners' part goes (story beats 4 and 5).
 *
 * WHY THE SHOP IS IMPORTED (owner brief, 2026-10-28: Moon Tees must look the same everywhere). Last night's five
 * shops were compared side by side (if4, pf1, cf1, bs1 and fa1 rendered at 4x): the motifs most of them share
 * are a night window with a crescent moon on the left, the round dark Moon Tees sign with its gold crescent
 * over Deon, Deon behind a wooden counter that wears the crescent, and shirts on show on the right. CF1's shop
 * is the one drawing that has all four, and the others each have two or three, so it is the shared drawing:
 * this lesson uses CF1's own frames object for object, not a copy. Only the course's own rooms (the office and
 * the board) are new, and they keep the shop's layout. Recheck 2026-10-29: the five shops rendered side by side
 * again (if4 garage, pf1, cf1, bs1 shop-front, fa1); the verdict holds, CF1's is the only one with all four.
 *
 * Stills are frames with their actors stamped in, for the Term, Idea and Takeaway cards. A still never draws
 * pixel Atlas: those cards show the floating one.
 *
 * WHERE THINGS STAND (the lesson data's coordinates; story-motion-pin plays them): Sriyan on the left at (7, 23),
 * Sid on the right at (59, 23), Deon drawn into the middle at DEON_AT. A held thing rests just outside a hand,
 * never on a body: Sriyan's at (21, 33). The bars at rows 24..31 and 34..41 from x 10 (SPOTS.bars).
 *
 * Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under 900 rects
 * (story-cards-pin). The kit's sprites and the other lessons' art are imported read-only.
 */
import type { PixelSprite } from '../types';
import type { SceneArt, SceneLayer } from '../scenes/types';
import { aaMote } from '../scenes/aa-kit';
import { ifCompose, ifStar, ifStarBig, type IfStamp } from '../scenes/if-kit';
import { story as bs1 } from './bs1-story';
import { story as cf1 } from './cf1-story';
import { story as if16 } from './if16-story';
import {
  aspr,
  atlas,
  BAR_W,
  barBill,
  barBillMore,
  barCash,
  barCashMore,
  barOwes,
  barOwners,
  barOwnersMore,
  barOwns,
  barShirtsMore,
  bill,
  cash,
  cashLeft,
  cashPile,
  dimBill,
  dimCash,
  dimOwes,
  dimOwns,
  ghostBill,
  ghostCash,
  glint,
  glintB,
  ledgerTidy,
  listBill,
  listCash,
  listNote,
  listPrinter,
  listShirts,
  note,
  notebookMessy,
  press,
  printer,
  shirts,
  sid,
  sidWalk,
  slips,
  sriyan,
  sriyanWalk,
} from './aa1-props';
import { BOARD_LAMP, boardRoom, CABINET, OFFICE_LAMP, OFFICE_WINDOW, officeRoom, PENDANT_BULB } from './aa1-places';
import type { StoryArt } from './types';

const W = 80;
const H = 60;
/** The street's pavement line: IF16's floor row, where both shop-fronts end. */
const FLOOR_ROW = 44;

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

/* ── the shop and the street: other lessons' frames, unchanged ─────────────────────────────────── */

const pick = (art: StoryArt, id: string): SceneArt => {
  const f = art.frames[id];
  if (!f) throw new Error(`aa1 story: ${art.id} has no frame "${id}" to reuse`);
  return f;
};
const shop = pick(cf1, 'shop');
const shopSlow = pick(cf1, 'shop-slow');
const workroom = pick(cf1, 'workroom');

/*
 * ELM STREET, as the two lessons that drew it agree. IF16 draws the bakery left of Moon Tees and a bike shop on
 * its right, a shop IF16's own story boards up; BS1 then has a big new shop open "next door on the right"
 * (bs1-story.ts). Drawn with IF16's bike shop, this lesson would contradict BS1's rival; drawn with BS1's
 * shop-front, it would not match IF16's Moon Tees. So the street is IF16's busy night (the bakery and Moon Tees
 * object for object) with the big shop's left end, BS1's own pixels from its 'shop-team' frame, standing where the
 * bike shop stood. BS1's sky is another key than IF16's, so only its rows from the big shop's roof (row 4) down
 * are taken, and a one-pixel alley line separates the two shops, as BS1 draws it. IF16's layers over the bike
 * shop are left out with it.
 */
/** The alley line's column: IF16's Moon Tees ends at x 57 and its bike shop began at x 58. */
const ALLEY_X = 58;
/** The big shop's roof row: above it, IF16's night sky (the bike shop's sign top on row 3 is painted over). */
const BIG_SHOP_TOP = 4;
/** BS1's big shop starts at x 61 of its frame and stands from x 59 here, its last columns repeated into the feather. */
const BS1_SHOP_X = 61;
const bigShopEnd: PixelSprite = (() => {
  const src = pick(bs1, 'shop-team').base;
  const w = W - ALLEY_X;
  const rows = src.rows.slice(0, FLOOR_ROW).map((r, y) => {
    if (y < BIG_SHOP_TOP - 1) return '.'.repeat(w);
    if (y < BIG_SHOP_TOP) return `.${'k'.repeat(w - 1)}`;
    const shopCols = r.slice(BS1_SHOP_X);
    return `K${shopCols}${shopCols.slice(-3)}`.slice(0, w);
  });
  return { id: 'aa1s-big-shop-end', name: 'aa1s-big-shop-end', tags: ['scene', 'aa', 'story'], palette: src.palette, rows };
})();
const busy = pick(if16, 'street-busy');
const street: SceneArt = scene(
  'aa1s-street',
  "Elm Street at night: the bakery's window full of bread, Moon Tees with Deon at its counter under warm bulbs, and next door the big shop's red and white awning.",
  [{ sprite: busy.base, x: 0, y: 0 }, { sprite: bigShopEnd, x: ALLEY_X, y: 0 }],
  busy.layers.filter((l) => l.x < ALLEY_X),
);

/* ── the back office ───────────────────────────────────────────────────────────────────────────── */

/** The pendant's bulb under its shade, breathing: the kit's lamp glow. */
const bulb = aspr('aa1s-bulb', ['.45554.', '..454..']);
const glassGlint = aspr('aa1s-glass-glint', ['B', 'w']);

const office = scene(
  'aa1s-office',
  "Moon Tees' back office at night: Deon at a green-leather desk under a green banker's lamp, a night window on the left and a glass cabinet of ledgers on the right.",
  [{ sprite: officeRoom, x: 0, y: 0 }],
  [
    { sprite: bulb, x: OFFICE_LAMP.x + PENDANT_BULB.x + 1, y: OFFICE_LAMP.y + PENDANT_BULB.y + 1, motion: twinkle(3400, 0.1, 0.45) },
    { sprite: aaMote, x: 31, y: 16, motion: drift(5, 2900, 0.2) },
    { sprite: aaMote, x: 49, y: 13, motion: drift(4, 3300, 0.65) },
    { sprite: ifStar, x: OFFICE_WINDOW.x + 13, y: OFFICE_WINDOW.y + 3, motion: twinkle(2300, 0.4) },
    { sprite: ifStarBig, x: OFFICE_WINDOW.x + 10, y: OFFICE_WINDOW.y + 6, motion: twinkle(2900, 0.75, 0.3) },
    { sprite: glassGlint, x: CABINET.x + 4, y: CABINET.y + 6, motion: twinkle(2600, 0.3, 0.25) },
  ],
);

/* ── the ledger board ──────────────────────────────────────────────────────────────────────────── */

const chalkDust = aspr('aa1s-chalk-dust', ['x']);
/*
 * The lamp's dust rises in the gap between the two chalk headings (OWNS x 15..32 and OWES x 48..64; DEBIT x 15..33
 * and CREDIT x 45..67), either side of the T's divider at x 40, clear of every letter column, and only 2 rows up
 * (rows 11 to 9), so it stays on the slate, below the brass bead and clear of the bulb (x 38..42). Check 2026-10-29: at
 * (29, 11) the gold speck sat in the gap between N and S, one row over the word, and the heading read "OWN'S"; at
 * (52, 12) it sat on the W's corner.
 */
const boardLayers: SceneLayer[] = [
  { sprite: bulb, x: BOARD_LAMP.x + PENDANT_BULB.x + 1, y: BOARD_LAMP.y + PENDANT_BULB.y + 1, motion: twinkle(3400, 0.1, 0.45) },
  { sprite: aaMote, x: 36, y: 11, motion: drift(2, 3100, 0.15) },
  { sprite: aaMote, x: 43, y: 11, motion: drift(2, 2700, 0.6) },
  { sprite: chalkDust, x: 16, y: 48, motion: drift(3, 3700, 0.4) },
];
const boardScene = (kind: 'plain' | 'lists' | 'gap', label: string) => scene(`aa1s-board-${kind}`, label, [{ sprite: boardRoom(kind), x: 0, y: 0 }], boardLayers);

const board = boardScene('plain', 'A green chalkboard in a walnut and brass frame on the back office wall, lit from above by a green banker\'s lamp.');
const boardLists = boardScene('lists', 'The chalkboard with a big chalk T on it: OWNS written over the left side and OWES over the right.');
const boardGap = boardScene('gap', 'The chalkboard with a dashed chalk box on its lower left, an empty space waiting to be filled.');
const boardTee = scene('aa1s-board-tee', 'A chalk T on the board: DEBIT written over the left side and CREDIT over the right.', [{ sprite: boardRoom('tee'), x: 0, y: 0 }], boardLayers);

/* ── where the lesson puts things (the stills use the same spots) ──────────────────────────────── */

const BAR_TOP = 24;
const BAR_LOW = 34;
const x0 = 10;
export const SPOTS = {
  sriyan: { x: 7, y: 23 },
  sid: { x: 59, y: 23 },
  sriyanHolds: { x: 21, y: 33 },
  /** The bars: OWNS then the cash slab on top; OWNERS, OWES, then the bill slab below. Right ends meet at x 70. */
  bars: {
    owns: { x: x0, y: BAR_TOP },
    cash: { x: x0 + BAR_W.owns, y: BAR_TOP },
    owners: { x: x0, y: BAR_LOW },
    owes: { x: x0 + BAR_W.owners, y: BAR_LOW },
    bill: { x: x0 + BAR_W.owners + BAR_W.owes, y: BAR_LOW },
  },
  /** On the desk or counter top (row 37): things stand with their foot on row 36. */
  desk: { cashL: { x: 14, y: 31 }, shirtsL: { x: 23, y: 30 }, printerR: { x: 50, y: 29 }, billR: { x: 52, y: 28 }, pressR: { x: 50, y: 28 }, ledger: { x: 22, y: 30 } },
  /** The sales cash on the counter's left end and the bills right of Deon, each clear of him (aa1.ts PILE). */
  counter: { notebook: { x: 22, y: 30 }, pile: { x: 22, y: 30 }, bills: { x: 48, y: 28 } },
} as const;

const at = (sprite: IfStamp['sprite'], p: { x: number; y: number }): IfStamp => ({ sprite, x: p.x, y: p.y });
const B = SPOTS.bars;
const balanced: IfStamp[] = [at(barOwns, B.owns), at(barCash, B.cash), at(barOwners, B.owners), at(barOwes, B.owes), at(barBill, B.bill)];

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

const stills: Record<string, SceneArt> = {
  asset: still(
    'aa1s-asset',
    "On the back office desk, Moon Tees' cash, a stack of blank shirts and one of its printers, with Deon behind them.",
    office,
    [at(cash, SPOTS.desk.cashL), at(shirts, SPOTS.desk.shirtsL), at(printer, SPOTS.desk.printerR)],
  ),
  liability: still(
    'aa1s-liability',
    'Sriyan holds his teal loan paper at the back office desk, and the unpaid bill for blank shirts sits on the desk by Deon.',
    office,
    [at(sriyan, SPOTS.sriyan), at(note, SPOTS.sriyanHolds), at(bill, SPOTS.desk.billR)],
  ),
  share: still(
    'aa1s-share',
    'On the chalkboard, the purple OWNERS bar is lit and the rest are dim: what is left once everything owed is paid.',
    board,
    [at(dimOwns, B.owns), at(dimCash, B.cash), at(barOwners, B.owners), at(dimOwes, B.owes), at(dimBill, B.bill)],
  ),
  equation: still(
    'aa1s-equation',
    'On the chalkboard, the green OWNS bar on top is exactly as long as the purple OWNERS and amber OWES bars below it.',
    board,
    balanced,
  ),
  double: still(
    'aa1s-double',
    'On the chalkboard, the gold cash piece and the white bill piece are gone together, two dashed outlines left where they were.',
    board,
    [at(barOwns, B.owns), at(ghostCash, B.cash), at(barOwners, B.owners), at(barOwes, B.owes), at(ghostBill, B.bill)],
  ),
  tee: still(
    'aa1s-tee',
    'A chalk T on the board headed DEBIT and CREDIT, with one gold bar of the same length on each side.',
    boardTee,
    [at(barCashMore, { x: 18, y: 28 }), at(barCash, { x: 22, y: 28 }), at(barCashMore, { x: 50, y: 28 }), at(barCash, { x: 54, y: 28 })],
  ),
  revenue: still(
    'aa1s-revenue',
    'A pile of green banded cash, a month of sales, sits on the Moon Tees counter beside Deon.',
    shop,
    [at(cashPile, SPOTS.counter.pile)],
  ),
  expense: still(
    'aa1s-expense',
    'On the Moon Tees counter, a clipboard of bills for rent and ink, and the one bundle of cash left after paying them.',
    shop,
    [at(bill, SPOTS.counter.bills), at(cashLeft, SPOTS.counter.pile)],
  ),
  team: still(
    'aa1s-team',
    "Sriyan and Sid on either side of Deon at the back office desk, Sriyan's tidy green ledger open between them.",
    office,
    [at(sriyan, SPOTS.sriyan), at(sid, SPOTS.sid), at(ledgerTidy, SPOTS.desk.ledger)],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'aa1',
  width: 80,
  height: 60,
  frames: { shop, 'shop-slow': shopSlow, workroom, street, office, board, 'board-lists': boardLists, 'board-gap': boardGap },
  stills,
  actors: {
    'glint-b': glintB,
    'ghost-cash': ghostCash,
    'ghost-bill': ghostBill,
    sriyan,
    'sriyan-walk': sriyanWalk,
    sid,
    'sid-walk': sidWalk,
    atlas,
    notebook: notebookMessy,
    ledger: ledgerTidy,
    slips,
    glint,
    cash,
    shirts,
    printer,
    bill,
    note,
    press,
    'list-cash': listCash,
    'list-shirts': listShirts,
    'list-printer': listPrinter,
    'list-bill': listBill,
    'list-note': listNote,
    'cash-pile': cashPile,
    'cash-left': cashLeft,
    'bar-owns': barOwns,
    'bar-cash': barCash,
    'bar-owners': barOwners,
    'bar-owes': barOwes,
    'bar-bill': barBill,
    'bar-shirts-more': barShirtsMore,
    'bar-bill-more': barBillMore,
    'bar-cash-more': barCashMore,
    'bar-owners-more': barOwnersMore,
  },
  // Back to front: the room's things, then people, then what they hold, the bars, then light and Atlas.
  order: [
    'printer',
    'shirts',
    'press',
    'bill',
    'cash',
    'cash-pile',
    'cash-left',
    'notebook',
    'ledger',
    'list-printer',
    'list-shirts',
    'list-cash',
    'list-bill',
    'list-note',
    'bar-owns',
    'bar-cash',
    'bar-cash-more',
    'bar-shirts-more',
    'bar-owners',
    'bar-owners-more',
    'bar-owes',
    'bar-bill',
    'bar-bill-more',
    'sriyan',
    'sid',
    'note',
    'slips',
    'glint',
    'glint-b',
    'atlas',
  ],
};

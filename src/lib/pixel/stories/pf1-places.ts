/**
 * The places of PF1's story, drawn in the Personal Finance kit's world (pf-kit.ts): payday at sunset, warm
 * gold wood, an orchid-curtained window onto the rooftops, the green enamel pendant lamp, the pink piggy
 * bank and the sprouting pot. pf1-story.ts composes them into frames and stills.
 *
 *   shopRoom     inside Moon Tees on Elm Street: the dusk window, shelves of folded shirts behind Deon,
 *                Deon at the counter (drawn in), a wainscot and a warm board floor.
 *   streetFront  Elm Street at sunset outside Moon Tees: the music shop with its striped awning, the Moon
 *                Tees front with its lit display window and crescent sign, a slate house, the sidewalk.
 *   tableRoom    a table at sunset under the pendant lamp: the pay envelope (earn), the wallet (spend), the
 *                piggy bank (save) and the pot (invest), the payday calendar on the wall.
 *
 * Same rules as the IF stories: light from the upper left, outlines in the deep steps, keys from
 * STORY_PALETTE plus the shared palette (the PF kit sprites carry no palette of their own, so they stamp
 * beside the cast with no clash). The outer five pixels of every place are wall, sky or floor only, because
 * StoryVignette fades them (STORY_FEATHER_PX).
 *
 * THE STAGE GRID every frame keeps (lesson spec section 4):
 *   rows 5..21   the sky band: pixel Atlas, or sky label pills (rows 13..20).
 *   rows 23..43  people: Sriyan's ink at x 9..20, Deon at DEON_AT (shop only), Sid's ink at x 59..70.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the floor band: floor label pills.
 * Walls behind the friends' heads are mid-dark and cool (k, D), so dark hair, warm skin and the teal and
 * orchid hoodies all read against them.
 */
import type { PixelSprite } from '../types';
import { pfCalendar, pfCurtain, pfPayEnvelope, pfPendantLamp, pfPiggyBank, pfTable, pfWallet, pfWindowDusk } from '../scenes/pf-kit';
import { deon } from './cast';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { investPot } from './pf1-props';

const W = 80;
const H = 60;

/** Where Deon is stamped into the shop (story-motion-pin finds him there as a figure). */
export const DEON_AT = { x: 33, y: 22 } as const;
/** The counter's top row: Deon's hands (rows 34..36) rest on it. */
export const COUNTER_Y = 37;
/** The floor line every foot stands on. */
export const FLOOR_Y = 44;

/* ── shared pieces ─────────────────────────────────────────────────────────────────────────────── */

/** A folded shirt seen from the front, 5x2: a lit top fold over the body, shaded on its right. */
const FOLD: Record<string, string[]> = {
  white: ['wwwwx', 'xwwxX'],
  teal: ['TTTTt', 'tTTtt'],
  orchid: ['qqqqP', 'PqqPp'],
  gold: ['yGGGg', 'GGGgg'],
};
/** The same folds 4 wide, for the shop's shelf (three stacks fit between the curtain and the sky pills). */
const SHELF_FOLD: Record<string, string[]> = {
  white: ['wwwx', 'xwxX'],
  teal: ['TTTt', 'tTtt'],
  orchid: ['qqqP', 'PqPp'],
  gold: ['yGGg', 'GGgg'],
};
/** A Moon Tees shirt on a hanger, 8x7: teal, shaded right, the gold crescent on the chest. */
export const TEE_ROWS = ['..DXD...', 'TT.tt.Tt', 'TTTTTTTt', '.TTyGTt.', '.TyTTTt.', '.TTTTTt.', '.ttttttt'];
export const tee = spr('pf1s-tee', TEE_ROWS);

/** The wall: k, a sparse diamond dot in j every 6 pixels, a lit chair rail, and a board wainscot in i. */
function wall(g: Grid, x0: number, x1: number, y0: number, rail: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (y < rail) put(g, x, y, (x + (Math.floor(y / 3) % 2) * 3) % 6 === 0 && y % 3 === 1 ? 'j' : 'k');
    else if (y === rail) put(g, x, y, 'D');
    else if (y === rail + 1) put(g, x, y, 'l');
    else put(g, x, y, x % 5 === 0 ? 'l' : x % 5 === 1 ? 'j' : 'i');
  }
}

/** Warm boards: a lit edge on the floor line, then a, with a dark seam every third row and staggered joints. */
function boards(g: Grid, y0: number): void {
  for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y - y0;
    const band = Math.floor((k - 1) / 3);
    const joint = (x + band * 13) % 19 === 0;
    put(g, x, y, k === 0 ? 'A' : (k - 1) % 3 === 2 || joint ? 'd' : 'a');
  }
}

/** The gold crescent of Moon Tees on a dark round badge, 7x6, lit on its left rim. */
const BADGE = ['.DDDDD.', 'Dkyykkd', 'DkyGkkd', 'DkyGkkd', 'Dkkyykd', '.ddddd.'];

/* ── the shop, inside ──────────────────────────────────────────────────────────────────────────── */

export const SHOP_WINDOW = { x: 3, y: 2 } as const;
export const SHOP_LAMP = { x: 36, y: 0 } as const;
export const COUNTER = { x: 28, w: 24 } as const;
export const HANGING_TEE = { x: 51, y: 22 } as const;

/** Inside Moon Tees: wall, window, shelves, Deon at the counter, the floor. The lamp is stamped by the story. */
export const shopRoom: PixelSprite = (() => {
  const g = grid(W, H);
  wall(g, 0, W - 1, 0, 29, FLOOR_Y - 1);
  // The ceiling in shadow.
  box(g, 0, 0, W, 1, 'l');
  // The dusk window onto Elm Street's rooftops, with the kit's orchid curtains over its frame.
  stampRows(g, pfWindowDusk.rows, SHOP_WINDOW.x, SHOP_WINDOW.y);
  stampRows(g, pfCurtain.rows, SHOP_WINDOW.x - 1, SHOP_WINDOW.y - 1);
  stampRows(g, pfCurtain.rows, SHOP_WINDOW.x + 23, SHOP_WINDOW.y - 1);
  // One shelf of folded shirts behind the counter, over Deon's head with a row of wall between (row 21), so
  // the shelf never sits on his hair; it starts right of the curtain (x 26..29) and ends left of the sky pill
  // band (x 46), so neither touches it. A lit top, two brackets, three stacks of 4-wide folds.
  box(g, 31, 20, 15, 1, 'h');
  put(g, 32, 21, 'a');
  put(g, 44, 21, 'a');
  const stacks: [number, string[]][] = [
    [31, ['white', 'teal']],
    [36, ['orchid', 'gold']],
    [41, ['teal', 'white']],
  ];
  for (const [sx, kinds] of stacks) kinds.forEach((k, i) => stampRows(g, SHELF_FOLD[k], sx, 16 + i * 2));
  // The shop's round sign on the right wall, hung on a cord.
  put(g, 57, 1, 'D');
  put(g, 57, 2, 'D');
  stampRows(g, ['..DDDDD..', '.DkkkkkD.', 'DkkyykkkD', 'DkyGkkkkD', 'DkyGkkkkD', 'DkkyGkkkD', '.DkkkkkD.', '..DDDDD..'], 53, 3);
  put(g, 53, 5, 'X');
  put(g, 53, 6, 'X');
  // A hook for the hanging shirt (the shirt itself is a swaying layer).
  put(g, HANGING_TEE.x + 3, HANGING_TEE.y - 1, 'X');
  // Deon behind the counter.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The counter: the PF kit's gold top lit along its lip, a dark wood front of panels, the crescent badge.
  const { x: cx, w: cw } = COUNTER;
  box(g, cx - 1, COUNTER_Y, cw + 2, 1, 'G');
  box(g, cx - 1, COUNTER_Y + 1, cw + 2, 1, 'g');
  box(g, cx - 1, COUNTER_Y + 2, cw + 2, 1, 'O');
  box(g, cx, COUNTER_Y + 3, cw, FLOOR_Y - COUNTER_Y - 3, 'a');
  for (const px of [cx + 1, cx + 16]) {
    box(g, px, COUNTER_Y + 3, 7, 1, 'A');
    box(g, px, COUNTER_Y + 3, 1, FLOOR_Y - COUNTER_Y - 3, 'A');
  }
  box(g, cx, COUNTER_Y + 3, 1, FLOOR_Y - COUNTER_Y - 3, 'h');
  stampRows(g, BADGE, cx + 9, COUNTER_Y + 3);
  // The floor, and a deep orchid rug in front of the counter: a border, a quiet inside, one stripe.
  boards(g, FLOOR_Y);
  for (let y = 48; y <= 54; y++) for (let x = 18; x <= 61; x++) {
    const edge = y === 48 || y === 54 || x === 18 || x === 61;
    put(g, x, y, edge ? 'E' : y === 51 ? 'p' : 'l');
  }
  return spr('pf1s-shop-room', rowsOf(g));
})();

/* ── Elm Street, outside ───────────────────────────────────────────────────────────────────────── */

export const SUN = { x: 31, y: 7 } as const;
export const MUSIC_WINDOWS = [{ x: 4, y: 13 }, { x: 13, y: 13 }] as const;
export const SHOP_FRONT = { x: 24, w: 32 } as const;
export const DISPLAY = { x: 27, y: 25, w: 17, h: 12 } as const;

/**
 * The sunset sky, the PF window's own bands: deep orchid at the top to amber at the roofline. Hard band edges,
 * as the kit draws them (a checker between bands cost 160 rects and read as noise at 4x).
 */
function sky(g: Grid): void {
  const bands = ['E', 'E', 'E', 'p', 'p', 'p', 'f', 'f', 'f', '3', '3', '4', '4', '4', '4', '4', '4'];
  bands.forEach((ch, y) => box(g, 0, y, W, 1, ch));
  // The low sun behind Moon Tees' parapet: a pale core in an amber rim.
  stampRows(g, ['..4444..', '.455554.', '45555554', '45555554'], SUN.x, SUN.y);
}

/** Elm Street at sunset: the music shop, Moon Tees, a slate house, the sidewalk and the road. */
export const streetFront: PixelSprite = (() => {
  const g = grid(W, H);
  sky(g);
  // ── The music shop (left), two floors: dark brick, a cornice, two upstairs windows, a striped awning.
  for (let y = 9; y < FLOOR_Y; y++) for (let x = 0; x < 24; x++) {
    const upper = y < 21;
    if (upper) put(g, x, y, (y - 9) % 3 === 2 ? 'a' : (x + (Math.floor((y - 9) / 3) % 2) * 2) % 4 === 0 ? 'a' : '1');
    else put(g, x, y, (y - 21) % 3 === 0 ? 'X' : 'D');
  }
  box(g, 0, 9, 24, 1, 'X');
  box(g, 0, 10, 24, 1, 'D');
  put(g, 23, 9, 'D');
  for (const { x, y } of MUSIC_WINDOWS) {
    box(g, x - 1, y - 1, 8, 7, 'a');
    box(g, x, y, 6, 5, 'u');
    box(g, x + 3, y, 1, 5, 'a');
    box(g, x - 1, y + 5, 8, 1, 'X');
  }
  // A flower box under the upstairs windows.
  box(g, 2, 19, 20, 1, 'a');
  for (let x = 3; x < 21; x += 2) put(g, x, 18, x % 4 === 1 ? 'F' : 'N');
  // A chimney on the roof (its smoke is a layer).
  box(g, 18, 6, 3, 3, '1');
  box(g, 17, 5, 5, 1, 'D');
  // The awning: teal and white stripes over a scalloped hem, a dark rail above.
  box(g, 0, 20, 24, 1, 'D');
  for (let y = 21; y <= 23; y++) for (let x = 0; x < 24; x++) {
    const stripe = Math.floor(x / 2) % 2 === 0;
    if (y === 23 && x % 2 === 1) continue;
    put(g, x, y, stripe ? (y === 21 ? 'T' : 't') : y === 21 ? 'w' : 'x');
  }
  // The music shop's window, low on the left, warm inside, with a gold note.
  box(g, 0, 27, 7, 11, 'a');
  box(g, 0, 28, 6, 9, 'o');
  stampRows(g, ['..gG', '..g.', '..g.', 'Gg..', 'gg..'], 1, 30);
  // ── Moon Tees (centre): a parapet, the sign board, wood siding, the display window and the door.
  const { x: fx, w: fw } = SHOP_FRONT;
  box(g, fx, 12, fw, 1, 'h');
  box(g, fx, 13, fw, 2, 'A');
  for (let y = 15; y < FLOOR_Y; y++) for (let x = fx; x < fx + fw; x++) put(g, x, y, (y - 15) % 3 === 0 ? 'h' : 'A');
  box(g, fx, 15, 1, FLOOR_Y - 15, 'h');
  box(g, fx + fw - 1, 15, 1, FLOOR_Y - 15, 'a');
  // The sign board: dark, framed, the crescent and three shirts.
  box(g, fx + 3, 16, fw - 6, 7, 'D');
  box(g, fx + 4, 17, fw - 8, 5, 'k');
  stampRows(g, ['.yy', 'yG.', 'yG.', '.yG'], fx + 6, 17);
  for (const [k, sx] of [['teal', fx + 12], ['white', fx + 18], ['orchid', fx + 24]] as [string, number][]) {
    stampRows(g, [FOLD[k][0].slice(0, 4), FOLD[k][1].slice(0, 4)], sx, 18);
  }
  // The display window: a dark frame, the lit inside, a rail with two shirts.
  const { x: dx, y: dy, w: dw, h: dh } = DISPLAY;
  box(g, dx - 1, dy - 1, dw + 2, dh + 2, 'a');
  for (let y = dy; y < dy + dh; y++) for (let x = dx; x < dx + dw; x++) put(g, x, y, y < dy + 3 ? 'h' : (x + y) % 7 === 0 ? 'h' : 'o');
  box(g, dx + 1, dy + 2, dw - 2, 1, 'X');
  stampRows(g, TEE_ROWS, dx + 1, dy + 3);
  stampRows(g, TEE_ROWS.map((r) => r.replace(/T/g, 'q').replace(/t/g, 'P')), dx + 9, dy + 3);
  box(g, dx - 1, dy + dh, dw + 2, 1, 'h');
  // The door, a glass panel and a gold knob.
  box(g, 46, 24, 8, FLOOR_Y - 24, 'a');
  box(g, 47, 25, 6, FLOOR_Y - 25, 'e');
  box(g, 48, 26, 4, 6, 'o');
  put(g, 48, 26, 'h');
  put(g, 52, 35, 'G');
  // ── The slate house (right): a low roof line and plain siding, mid-dark and cool behind Sid's head, with
  // open sky above it for Atlas (no window there: Atlas read as perched on it). The roof line is row 17, two
  // rows under Atlas's lowest row (15 at ATLAS_STREET), so he floats in sky and never sits on the roof.
  const roof = 17;
  for (let y = roof; y < FLOOR_Y; y++) for (let x = 56; x < W; x++) put(g, x, y, y < roof + 3 ? (y === roof ? 'X' : 'D') : (y - roof - 3) % 3 === 0 ? 'X' : 'D');
  box(g, 56, roof + 3, 1, FLOOR_Y - roof - 3, 'x');
  for (let y = roof + 1; y < roof + 3; y++) for (let x = 57; x < W; x += 3) put(g, x, y, 'k');
  // A downpipe at the house's corner, lit on its left.
  box(g, 57, roof + 1, 1, FLOOR_Y - roof - 1, 'X');
  box(g, 58, roof + 1, 1, FLOOR_Y - roof - 1, 'k');
  // ── The sidewalk, the kerb and the road.
  for (let y = FLOOR_Y; y < 50; y++) for (let x = 0; x < W; x++) put(g, x, y, y === FLOOR_Y ? 'x' : x % 11 === 0 ? 'k' : 'D');
  for (let x = DISPLAY.x; x < DISPLAY.x + DISPLAY.w; x++) put(g, x, FLOOR_Y + 1, 'X');
  box(g, 0, 50, W, 1, 'x');
  box(g, 0, 51, W, 1, 'X');
  for (let y = 52; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, y === 56 && x % 8 < 4 ? 'D' : 'l');
  return spr('pf1s-street-front', rowsOf(g));
})();

/* ── the table ─────────────────────────────────────────────────────────────────────────────────── */

export const CALENDAR = { x: 8, y: 6 } as const;
export const TABLE_LAMP = { x: 44, y: 0 } as const;
export const TABLE = { x: 23, y: 36, w: 54 } as const;
/** Where each job's thing stands on the table top (its bottom row on row 37). */
export const ENVELOPE = { x: 24, y: 30 } as const;
export const WALLET = { x: 37, y: 30 } as const;
export const PIGGY = { x: 49, y: 28 } as const;
export const POT = { x: 65, y: 31 } as const;

/** The table room: wall and wainscot, the payday calendar, the PF table with the four jobs' things, the floor. */
export const tableRoom: PixelSprite = (() => {
  const g = grid(W, H);
  wall(g, 0, W - 1, 0, 31, FLOOR_Y - 1);
  box(g, 0, 0, W, 1, 'l');
  stampRows(g, pfCalendar.rows, CALENDAR.x, CALENDAR.y);
  // A small framed Moon Tees shirt, left of the band Atlas glides along.
  box(g, 23, 4, 11, 10, 'O');
  box(g, 24, 5, 9, 8, 'k');
  stampRows(g, TEE_ROWS.slice(1), 24, 6);
  boards(g, FLOOR_Y);
  // The PF table and what stands on it: earn, spend, save, invest, left to right.
  stampRows(g, pfTable(TABLE.w, 8).rows, TABLE.x, TABLE.y);
  stampRows(g, pfPayEnvelope.rows, ENVELOPE.x, ENVELOPE.y);
  stampRows(g, pfWallet.rows, WALLET.x, WALLET.y);
  stampRows(g, pfPiggyBank.rows, PIGGY.x, PIGGY.y);
  stampRows(g, investPot.rows, POT.x, POT.y);
  return spr('pf1s-table-room', rowsOf(g));
})();

/** The kit's pendant lamp, re-exported so the story stamps it over the shop and the table. */
export const lamp: PixelSprite = { ...pfPendantLamp, id: 'pf1s-lamp', name: 'pf1s-lamp' };

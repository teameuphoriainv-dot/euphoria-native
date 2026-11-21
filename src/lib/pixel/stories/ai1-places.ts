/**
 * The places of AI1's story ("Sid's rare tee"), drawn as shapes in the Alternative Investments kit's colours
 * (AI1_PALETTE, ai1-props.ts). ai1-story.ts composes them into frames and stills.
 *
 *   market   the night flea market: the seller's striped stall, the seller (the kit's collector, in a blue coat)
 *            behind a cloth-covered table, a rack of old tees and a crate of records on the left, string lights,
 *            far stalls glowing, pavers. `rain` is the same a week later: clouds, wet pavers, fewer lights.
 *   gallery  the pathway's vault gallery (the opener's room): teal wall under a gold cornice, four lit niches.
 *   shelf    the same wall with one long display shelf and three lit spots, for things set side by side.
 *   ledge    the same wall with two marble plinths, for two things and their arrows.
 *   vault    inside the bank's vault: the kit's wall of deposit boxes, one box swung open, a steel tray.
 * Moon Tees itself is NOT drawn here: the story uses Corporate Finance's shop frame unchanged (cf1-places.ts
 * shopRoom and streetView, through cf1-story.ts), so Moon Tees looks the same in both pathways.
 *
 * THE STAGE GRID every people frame keeps (spec.md section 4; story-motion-pin plays the lesson on it):
 *   rows 0..4    the faded margin: sky, ceiling or cornice only.
 *   rows 5..20   the sky or wall band: pixel Atlas, string lights, sky label pills (rows 13..19).
 *   rows 23..43  people: Sid's ink x 59..70; the seller drawn in at SELLER_AT (x 30..49, rows 16..43).
 *   row 37       the table top: the seller's hands rest above it, a coin handed over lands on it.
 *   row 44       the floor line every foot stands on.
 *   rows 46..53  the label lane: plain pavers or floor.
 * Light comes from the upper left; outlines are the deep steps; K is only a niche's dark inside or the vault's
 * ceiling, never an outline (story-cards-pin measures it).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { aiNiche, aiPictureLight } from '../scenes/ai-kit';
import { aiVaultRoom } from '../scenes/ai-kit-b';
import { box, grid, put, rowsOf, stampRows, type Grid } from './if1-props';
import { aiKit, aspr, seller } from './ai1-props';

const W = 80;
const H = 60;

/** The floor line every foot stands on, and the table top at the market. */
export const FLOOR_Y = 44;
export const TABLE_Y = 37;
/** Where the seller is drawn into the market frames (the collector is 20x28: rows 16..43). */
export const SELLER_AT = { x: 30, y: 16 } as const;
/** His eyes, the kit's AI_COLLECTOR_EYE offset (9, 7), for the blink layer. */
export const SELLER_EYE = { x: SELLER_AT.x + 9, y: SELLER_AT.y + 7 } as const;
/** The glint on his magnifier, the kit's AI_COLLECTOR_GLARE offset (15, 5). */
export const SELLER_GLARE = { x: SELLER_AT.x + 15, y: SELLER_AT.y + 5 } as const;
/** The stall: awning rows 9..15, its two posts. */
export const STALL = { x0: 22, x1: 57, top: 9 } as const;
/** The lantern hung on the stall's right post. */
export const STALL_LAMP = { x: 57, y: 16 } as const;

/* ── the flea market at night ─────────────────────────────────────────────────────────────────── */

export type MarketMode = 'clear' | 'rain';

/** The sky in hard bands (a checker between bands reads as noise at 4x): deep at the top, lighter at the roofs. */
function sky(g: Grid, mode: MarketMode): void {
  const bands = mode === 'clear' ? ['%', '%', '%', '%', '%', '%', '&', '&', '&', '&', '&', '=', '=', '=', '=', '=', '*', '*', '*', '*'] : ['&', '&', '&', '&', '=', '=', '=', '=', '=', '=', '*', '*', '*', '*', '*', '*', '*', '*', '*', '*'];
  bands.forEach((ch, y) => box(g, 0, y, W, 1, ch));
  if (mode === 'rain') {
    // Low clouds: rounded banks of puffs in the deep neutral, their tops lit, their undersides a step darker.
    const puffs: [number, number, number][] = [[3, 4, 4], [10, 3, 5], [18, 5, 4], [55, 6, 4], [63, 4, 5], [72, 5, 5], [79, 6, 3]];
    const inside = (x: number, y: number) => puffs.some(([cx, cy, r]) => (x - cx) ** 2 + ((y - cy) * 1.4) ** 2 <= r * r);
    for (let y = 0; y < 12; y++) for (let x = 0; x < W; x++) {
      if (!inside(x, y)) continue;
      put(g, x, y, !inside(x, y - 1) ? 'X' : !inside(x, y + 1) ? 'k' : 'D');
    }
  }
}

/**
 * The far stalls along the back: small peaked tents, dark teal and deep red in turn, each glowing a little inside with
 * one lamp. Dim and low (rows 14..23), behind everyone's heads, so the market reads as busy without pulling the eye.
 */
function farStalls(g: Grid, mode: MarketMode): void {
  const base = 23;
  for (let k = 0; k * 13 - 3 < W; k++) {
    const x0 = k * 13 - 3;
    const roofCol = k % 2 ? '1' : '7';
    const lit = mode === 'clear' ? 'O' : 'e';
    for (let x = x0; x < x0 + 12; x++) {
      const d = Math.min(x - x0, x0 + 11 - x);
      const peak = base - 5 - Math.min(4, d);
      for (let y = peak; y <= base; y++) {
        if (y < base - 5) put(g, x, y, y === peak ? (x - x0 < 6 ? 'D' : roofCol) : roofCol);
        else put(g, x, y, x === x0 || x === x0 + 11 ? '0' : y === base - 5 ? roofCol : lit);
      }
    }
    put(g, x0 + 5, base - 3, mode === 'clear' ? '4' : '3');
  }
}

/** The pavers: rows of three, staggered joints; on a wet night some stones catch the lights. */
function pavers(g: Grid, mode: MarketMode): void {
  box(g, 0, FLOOR_Y, W, 1, 'X');
  for (let y = FLOOR_Y + 1; y < H; y++) {
    const course = Math.floor((y - FLOOR_Y - 1) / 3);
    const k = (y - FLOOR_Y - 1) % 3;
    for (let x = 0; x < W; x++) {
      const joint = (x + course * 5) % 10 === 0;
      let c = k === 2 || joint ? '=' : '*';
      if (mode === 'rain' && !joint && k === 0 && (x * 3 + course * 7) % 17 < 3) c = '~';
      put(g, x, y, c);
    }
  }
}

/** The seller's striped stall: teal and cream awning under a lit edge, a scalloped hem, two wooden posts, a dark back cloth. */
function stall(g: Grid): void {
  const { x0, x1, top } = STALL;
  // The back cloth behind the seller, dark teal with soft vertical folds.
  for (let y = top + 6; y < TABLE_Y; y++) for (let x = x0 + 1; x < x1; x++) put(g, x, y, (x - x0) % 6 === 0 ? '6' : '7');
  // The awning: a lit top edge, then stripes three wide, teal and cream, shaded on the right of each stripe.
  box(g, x0 - 1, top, x1 - x0 + 3, 1, 'D');
  for (let y = top + 1; y <= top + 5; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
    const s = Math.floor((x - x0 + 1) / 3) % 2 === 0;
    const edge = (x - x0 + 1) % 3 === 2;
    put(g, x, y, s ? (y === top + 1 ? 'T' : edge ? 't' : 'T') : y === top + 1 ? 'w' : edge ? 'x' : 'w');
  }
  // The hem: a scallop under every stripe.
  for (let x = x0 - 1; x <= x1 + 1; x++) {
    const s = Math.floor((x - x0 + 1) / 3) % 2 === 0;
    if ((x - x0 + 1) % 3 !== 2) put(g, x, top + 6, s ? 't' : 'x');
  }
  // The posts, lit on their left.
  for (const px of [x0, x1]) {
    box(g, px, top + 6, 1, FLOOR_Y - top - 6, 'h');
    box(g, px + 1, top + 6, 1, FLOOR_Y - top - 6, 'a');
  }
}

/** The table: a lit wooden lip, a gold trim and a deep red cloth with pleats; two stacks of folded old tees on top. */
function table(g: Grid): void {
  const x0 = 24;
  const x1 = 55;
  box(g, x0, TABLE_Y, x1 - x0 + 1, 1, 'h');
  box(g, x0, TABLE_Y + 1, x1 - x0 + 1, 1, 'O');
  for (let y = TABLE_Y + 2; y < FLOOR_Y; y++) for (let x = x0; x <= x1; x++) put(g, x, y, (x - x0) % 5 === 0 ? '2' : y === FLOOR_Y - 1 ? 'I' : '1');
  box(g, x0, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, '2');
  // Folded old tees on the table's left end, faded colours, a lit top fold over a shaded body.
  const fold = (x: number, y: number, lit: string, deep: string) => {
    box(g, x, y, 6, 1, lit);
    box(g, x, y + 1, 6, 1, deep);
    put(g, x + 5, y, deep);
  };
  fold(25, 35, 'N', 'n');
  fold(25, 33, 'B', 'b');
  fold(25, 31, 'G', 'g');
}

/** The rack of old tees on the left: a steel rail on two posts, three shirts on hangers; a crate of records below. */
function rack(g: Grid): void {
  // Posts and rail.
  box(g, 4, 22, 1, FLOOR_Y - 22, 'X');
  box(g, 21, 22, 1, FLOOR_Y - 22, 'D');
  box(g, 4, 22, 18, 1, 'x');
  // Three shirts, 5x6, each on a hook: muted vintage colours, lit on the left.
  const shirt = (x: number, lit: string, mid: string, deep: string) => {
    put(g, x + 2, 23, 'X');
    stampRows(g, [`${lit}${mid}.${mid}${deep}`, `${lit}${mid}${mid}${mid}${deep}`, `.${mid}${mid}${deep}.`, `.${mid}${mid}${deep}.`, `.${deep}${deep}${deep}.`], x, 24);
  };
  shirt(5, 'm', 'N', 'n');
  shirt(10, 'y', 'G', 'g');
  shirt(15, 's', 'R', 'r');
  // A crate of records: a wooden box with the records' dark edges and one lit sleeve.
  box(g, 5, 37, 14, 1, 'h');
  box(g, 5, 38, 14, FLOOR_Y - 38, 'A');
  for (let x = 6; x < 18; x += 2) box(g, x, 34, 1, 3, x === 10 ? 'q' : 'k');
  box(g, 5, 38, 1, FLOOR_Y - 38, 'h');
  box(g, 18, 38, 1, FLOOR_Y - 38, 'a');
  box(g, 5, 40, 14, 1, 'a');
}

/** The night flea market. Atlas floats in the open sky above the rack; Sid stands right of the stall. */
export function marketBase(mode: MarketMode): PixelSprite {
  const g = grid(W, H);
  sky(g, mode);
  farStalls(g, mode);
  stall(g);
  stampRows(g, seller.rows, SELLER_AT.x, SELLER_AT.y);
  table(g);
  rack(g);
  pavers(g, mode);
  // The string lights' wires (their bulbs are layers): from the left edge down to the stall, and up to the right.
  const wire = (xa: number, ya: number, xb: number, yb: number, sag: number) => {
    for (let x = xa; x <= xb; x++) {
      const t = (x - xa) / Math.max(1, xb - xa);
      put(g, x, Math.round(ya + (yb - ya) * t + sag * 4 * t * (1 - t)), 'D');
    }
  };
  wire(0, 3, STALL.x0 - 1, STALL.top - 1, 2);
  wire(STALL.x1 + 1, STALL.top - 1, W - 1, 3, 2);
  // The lantern's hook on the right post.
  put(g, STALL_LAMP.x + 1, STALL_LAMP.y - 1, 'D');
  return aspr(`ai1s-market-${mode}`, rowsOf(g));
}

/** Where the string lights' bulbs sit (layers), on the two wires: every fourth pixel. */
export function bulbSpots(): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  const along = (xa: number, ya: number, xb: number, yb: number, sag: number, from: number) => {
    for (let x = xa + from; x <= xb; x += 4) {
      const t = (x - xa) / Math.max(1, xb - xa);
      out.push({ x, y: Math.round(ya + (yb - ya) * t + sag * 4 * t * (1 - t)) + 1 });
    }
  };
  along(0, 3, STALL.x0 - 1, STALL.top - 1, 2, 2);
  along(STALL.x1 + 1, STALL.top - 1, W - 1, 3, 2, 2);
  return out;
}

/* ── the gallery: the pathway's vault gallery ──────────────────────────────────────────────────── */

/** The gallery room: dark ceiling, gold cornice, teal wall, a brass rail and panelled wainscot, a dark floor. */
function galleryRoom(g: Grid): void {
  box(g, 0, 0, W, 4, 'K');
  box(g, 0, 4, W, 1, 'g');
  box(g, 0, 5, W, 1, 'O');
  box(g, 0, 6, W, 1, '7');
  box(g, 0, 7, W, 31, '6');
  box(g, 0, 38, W, 1, 'O');
  box(g, 0, 39, W, 1, 'g');
  for (let y = 40; y < FLOOR_Y; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 16 === 0 || y === FLOOR_Y - 1 ? '7' : x % 16 === 1 ? '8' : '6');
  box(g, 0, FLOOR_Y, W, 1, 'O');
  box(g, 0, FLOOR_Y + 1, W, 2, 'k');
  box(g, 0, FLOOR_Y + 3, W, H - FLOOR_Y - 3, 'K');
}

/** A soft wash of lamp light on the teal wall under a picture light: a cone two shades wide. */
function wash(g: Grid, cx: number, y0: number, y1: number): void {
  for (let y = y0; y <= y1; y++) {
    const half = 3 + Math.floor((y - y0) / 3);
    for (let x = cx - half; x <= cx + half; x++) if (g[y]?.[x] === '6') put(g, x, y, '8');
  }
}

/** Four niches in a row (14x16 each), every one under its picture light. Emblems stand at (+1, +3). */
export const NICHES = [{ x: 5, y: 20 }, { x: 23, y: 20 }, { x: 41, y: 20 }, { x: 59, y: 20 }] as const;
export const nicheItem = (k: number) => ({ x: NICHES[k].x + 1, y: NICHES[k].y + 3 });
const niche = aiKit(aiNiche, 'ai1s-niche');
const pictureLight = aiKit(aiPictureLight, 'ai1s-picture-light');

/** The gallery wall with a niche, under its picture light, at each of `niches`. */
function nicheWall(id: string, niches: readonly { x: number; y: number }[]): PixelSprite {
  const g = grid(W, H);
  galleryRoom(g);
  for (const n of niches) wash(g, n.x + 7, n.y - 2, n.y + 1);
  for (const n of niches) {
    stampRows(g, niche.rows, n.x, n.y);
    stampRows(g, pictureLight.rows, n.x + 4, n.y - 3);
  }
  return aspr(id, rowsOf(g));
}

export const galleryBase: PixelSprite = nicheWall('ai1s-gallery', NICHES);

/**
 * THREE niches, spread across the wall, for screen 9's question only (three options, three things). The check
 * round found the four-niche wall left its last niche empty there, which reads as a missing fourth answer, and
 * made that strip a near twin of screen 5's shelf. Emblems stand at (+1, +3), as on the four-niche wall.
 */
export const NICHES_3 = [{ x: 11, y: 20 }, { x: 33, y: 20 }, { x: 55, y: 20 }] as const;
export const niche3Item = (k: number) => ({ x: NICHES_3[k].x + 1, y: NICHES_3[k].y + 3 });
export const gallery3Base: PixelSprite = nicheWall('ai1s-gallery-3', NICHES_3);

/* ── the shelf: three things side by side ──────────────────────────────────────────────────────── */

/** Where each thing stands on the shelf (12x12, its bottom row on row 34, the shelf's top on 35). */
export const SHELF_SPOTS = [{ x: 6, y: 23 }, { x: 34, y: 23 }, { x: 62, y: 23 }] as const;

export const shelfBase: PixelSprite = (() => {
  const g = grid(W, H);
  galleryRoom(g);
  // A brass picture light over each spot (the gallery's own fitting), then the shelf: a lit top, a dark front with
  // a brass lip, a shadow below. (Cones of light painted on the wall read as pine trees at 4x: cut.)
  for (const s of SHELF_SPOTS) stampRows(g, pictureLight.rows, s.x + 3, 17);
  box(g, 2, 35, W - 4, 1, 'x');
  box(g, 2, 36, W - 4, 1, 'X');
  box(g, 2, 37, W - 4, 1, 'D');
  for (const s of SHELF_SPOTS) box(g, s.x + 2, 36, 8, 1, 'g');
  return aspr('ai1s-shelf', rowsOf(g));
})();

/* ── the ledge: two plinths ────────────────────────────────────────────────────────────────────── */

/** The two plinths; each holds a thing (12x12) at ITEM and its arrow (7 wide) at ARROW. */
export const PLINTHS = [{ x: 8, w: 25 }, { x: 44, w: 25 }] as const;
export const LEDGE_ITEMS = [{ x: 10, y: 24 }, { x: 46, y: 24 }] as const;
export const LEDGE_ARROW_X = [24, 60] as const;

/** The two plinths and their picture lights, on a room already drawn. */
function plinths(g: Grid): void {
  for (const p of PLINTHS) stampRows(g, pictureLight.rows, p.x + 9, 17);
  for (const p of PLINTHS) {
    // A marble plinth: a lit top, a pale face shaded to the right, a dark foot on the floor line.
    box(g, p.x, 36, p.w, 1, 'w');
    box(g, p.x, 37, p.w, 1, 'x');
    for (let y = 38; y < FLOOR_Y; y++) for (let x = p.x + 1; x < p.x + p.w - 1; x++) put(g, x, y, x > p.x + p.w - 5 ? 'X' : (x + y) % 9 === 0 ? 'X' : 'x');
    box(g, p.x + 1, FLOOR_Y - 1, p.w - 2, 1, 'D');
  }
}

export const ledgeBase: PixelSprite = (() => {
  const g = grid(W, H);
  galleryRoom(g);
  plinths(g);
  return aspr('ai1s-ledge', rowsOf(g));
})();

/** The tall window between the two plinths after closing: gold trim, a mullion cross, the night sky and a moon. */
export const NIGHT_WINDOW = { x0: 33, x1: 43, top: 9, bottom: 33 } as const;

/**
 * The same two plinths AFTER CLOSING, for screen 11's question only, so that question has a picture of its own
 * instead of a third look at the lit gallery (screens 5 and 9 are the lit shelf and niches): the room lights off,
 * the wall down to its recess tone, only the two picture lights on, and a tall window between the plinths showing
 * the night sky and a full moon (round and white, never Moon Tees' gold crescent). The first try lit the dark wall
 * with a round pool behind each plinth, and at 4x the pools read as two dark bushes; cones read as pine trees.
 * The wainscot keeps its panels, so the room is still the gallery.
 */
export const ledgeNightBase: PixelSprite = (() => {
  const g = grid(W, H);
  galleryRoom(g);
  for (let y = 7; y < 38; y++) for (let x = 0; x < W; x++) if (g[y]?.[x] === '6') put(g, x, y, '7');
  const { x0, x1, top, bottom } = NIGHT_WINDOW;
  // The sky in two hard bands, lighter toward the sill, then the far rooftops in the deep neutral.
  for (let y = top; y <= bottom; y++) box(g, x0, y, x1 - x0 + 1, 1, y < top + 13 ? '%' : '&');
  const roofs = [3, 3, 2, 2, 2, 4, 4, 4, 1, 1, 3];
  roofs.forEach((h, i) => box(g, x0 + i, bottom - h + 1, 1, h, '='));
  // A full moon, upper left (the light comes from the left), and two stars.
  stampRows(g, ['.ww.', 'wwWx', 'wwxx', '.xx.'], x0 + 2, top + 3);
  put(g, x1 - 2, top + 2, 'x');
  put(g, x1 - 1, top + 10, 'X');
  // Gold trim like the cornice, lit on the left, and the mullion cross.
  box(g, x0 - 1, top - 1, x1 - x0 + 3, 1, 'O');
  box(g, x0 - 1, top, 1, bottom - top + 1, 'O');
  box(g, x1 + 1, top, 1, bottom - top + 1, 'g');
  box(g, x0 - 1, bottom + 1, x1 - x0 + 3, 1, 'g');
  box(g, x0 + 5, top, 1, bottom - top + 1, 'g');
  box(g, x0, top + 12, x1 - x0 + 1, 1, 'g');
  plinths(g);
  return aspr('ai1s-ledge-night', rowsOf(g));
})();

/* ── the vault ─────────────────────────────────────────────────────────────────────────────────── */

/** The open box Sid's coin goes into, and the steel tray where the yearly fees land. */
export const BOX = { x: 15, y: 20, w: 10, h: 10 } as const;
export const BOX_SPOT = { x: 17, y: 22 } as const;
export const TRAY = { x: 4, y: 37, w: 20 } as const;
export const FEE_SPOT = { x: 6, y: 33 } as const;
/** The vault's ceiling lamp. */
export const VAULT_LAMP = { x: 38, y: 4 } as const;

export const vaultBase: PixelSprite = (() => {
  const g = grid(W, H);
  // The kit's wall of boxes, ceiling and skirting, its floor line moved to row 44 so the friends stand on it.
  aiVaultRoom.rows.slice(0, FLOOR_Y + 3).forEach((row, y) => [...row].forEach((c, x) => put(g, x, y, c)));
  box(g, 0, FLOOR_Y + 3, W, H - FLOOR_Y - 3, 'K');
  box(g, 0, FLOOR_Y + 5, W, 1, 'k');
  // One box swung open: its door folded back to the left, the dark inside, a lit sill.
  const { x, y, w, h } = BOX;
  box(g, x - 1, y - 1, w + 2, h + 2, 'k');
  box(g, x, y, w, h, 'K');
  box(g, x, y + h - 1, w, 1, 'D');
  box(g, x + 1, y, 1, h - 1, '0');
  box(g, x - 4, y - 1, 3, h + 2, 'X');
  box(g, x - 4, y - 1, 1, h + 2, 'x');
  put(g, x - 3, y + Math.floor(h / 2), 'G');
  // The steel tray on two legs.
  box(g, TRAY.x, TRAY.y, TRAY.w, 1, 'x');
  box(g, TRAY.x, TRAY.y + 1, TRAY.w, 1, 'X');
  box(g, TRAY.x + 1, TRAY.y + 2, 1, FLOOR_Y - TRAY.y - 2, 'X');
  box(g, TRAY.x + TRAY.w - 2, TRAY.y + 2, 1, FLOOR_Y - TRAY.y - 2, 'D');
  // The lamp's cord.
  box(g, VAULT_LAMP.x + 2, 0, 1, VAULT_LAMP.y, 'D');
  return aspr('ai1s-vault', rowsOf(g));
})();

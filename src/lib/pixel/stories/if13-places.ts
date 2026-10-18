/**
 * IF13's one new place: two felt boards on the Moon Tees garage wall, over Deon's workbench, under a
 * hanging lamp. if13-story.ts composes it into the `boards` frame and four stills. Every other place
 * in the story is IF4's (the garage and the driveway), reused as it is.
 *
 * WHAT THE BOARDS ARE FOR. The left board is always "what Sid owns" (his share cards) or "the price"
 * (a share's price in dollar coins); the right board is always "the cash paid". That split never
 * changes, which is what lets screens 4, 5 and 7 read as one picture that keeps changing.
 *
 * Same rules as the kit, IF1 and IF4: light from the upper left (frames lit on top and left, a cast
 * shadow on the wall below), outlines in the deep steps, keys from STORY_PALETTE. The hanging lamp
 * warms the planks around it, puts a hot spot on the two frame tops nearest it and a warm rim on the
 * frame edges that face it, so the wall reads as lit by something in the room, not as a flat
 * backdrop. The felt stays flat: the counted cards and coins are the picture, and any pattern or
 * sheen on the felt read as noise round them. Its outer five pixels are wall and bench only, because
 * StoryVignette fades them (STORY_FEATHER_PX).
 *
 * THE GRID THE LESSON DATA RELIES ON (lesson-spec.md section 3.2):
 *   left board   x 7..34, rows 6..34; felt x 9..32, rows 8..32. Share or price grid from (11, 9).
 *   right board  x 45..72, rows 6..34; felt x 47..70, rows 8..32. Coin grid from (49, 9); the coin
 *                Sid's dividend is paid as rests at (56, 17); the percent pill sits at (54, 8).
 *   a 3x4 sprite counted 5 to a row with gap 1 fills x +0..+18 and rows +0..+23 for 25 copies, so
 *   every copy of every grid lands on felt, clear of the frame.
 *   the gap     x 35..44 between the boards: the lamp, its light, two drifting gold motes. Nothing that
 *               means anything rests there; the dividend coin crosses it on rows 29..34.
 *   the bench   top on rows 36 and 37, front below: the floor band (rows 46..53) where labels sit.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, put, rowsOf, spr, type Grid } from './if1-props';
import { BENCH_LAMP, benchClose } from './if4-places';

const W = 80;

export interface Board {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** The two felt boards (frame included). */
export const BOARD_L: Board = { x: 7, y: 6, w: 28, h: 29 };
export const BOARD_R: Board = { x: 45, y: 6, w: 28, h: 29 };
/** The hanging lamp (IF1's lantern head, 5x7) in the gap between the boards; its flame is a layer. */
export const LAMP = { x: 37, y: 3 } as const;
/** Where the lamp's light is centred: the flame. */
const GLOW = { x: LAMP.x + 2, y: LAMP.y + 4 } as const;
/** The last wall row: the bench top starts on row 36 (benchClose). */
const WALL_BOTTOM = 35;

/** Count grids on the boards (StoryStage `count` origins). */
export const SHARES_AT = { x: 11, y: 9 } as const;
export const COINS_AT = { x: 49, y: 9 } as const;

/* ── the wall, lit by the lamp ─────────────────────────────────────────────────────────────────── */

/**
 * The lamp's light on the planks, in two zones that follow the wood instead of a dithered ring (a checker
 * ring read as a dotted halo at 6x, scratch review 2026-10-16). Each zone WARMS the plank's hue and keeps
 * its value, step for step, so the planks stay planks under the light:
 *   near   lip j (0.027) to e (0.040), body i (0.018) to H (0.022), seam l (0.011) to d (0.010).
 *   far    only the lips, j to H, so the warmth gives out plank by plank.
 * The first cut raised each step two or three values (j to c, l to a) and read as a square wooden
 * plaque behind the lamp at 12x; a third, brighter core zone read as a bracket (scratch review
 * 2026-10-17). Wider than tall, because the planks run sideways and carry the light along them, and
 * measured per PLANK (IF4's 4-row bands, from the band's middle), so each plank is lit across one span
 * and the light steps down plank by plank; measured per row, the edge cut through planks in a stair.
 */
const NEAR: Readonly<Record<string, string>> = { j: 'e', i: 'H', l: 'd' };
const FAR: Readonly<Record<string, string>> = { j: 'H' };
/** IF4's plank bands (if4-places.ts `boards`): 4 rows each, lip, body, body, seam. */
const PLANK = 4;
/** Light distance, in plank-adjusted pixels: across a plank counts 1.4 times less than up the wall. */
const lampDistance = (x: number, y: number): number => Math.hypot((x - GLOW.x) / 1.4, y - GLOW.y);
/** The middle of the plank band a row belongs to. */
const plankMiddle = (y: number): number => Math.floor(y / PLANK) * PLANK + (PLANK - 1) / 2;

function lampLight(g: Grid): void {
  for (let y = 0; y <= WALL_BOTTOM; y++) {
    for (let x = 0; x < W; x++) {
      const d = lampDistance(x, plankMiddle(y));
      const map = d < 6.5 ? NEAR : d < 11 ? FAR : null;
      const was = g[y]?.[x];
      const warm = map && was !== undefined ? map[was] : undefined;
      if (warm) put(g, x, y, warm);
    }
  }
}

/* ── a felt board ──────────────────────────────────────────────────────────────────────────────── */

/**
 * One board: a two-step wooden frame (lit outer lip on the top and left, shade on the right and bottom;
 * the inner step the other way round, so the frame reads as a bevel), brass corners, and flat green felt
 * with a shadow under the frame's top and left lips. `lampSide` is the edge that faces the lamp: the
 * frame's outer lip there catches a warm rim near the top that fades down the frame.
 */
function feltBoard(g: Grid, { x, y, w, h }: Board, lampSide: 'left' | 'right'): void {
  const right = x + w - 1;
  const bottom = y + h - 1;
  // The outer lip.
  box(g, x, y, w, h, 'a');
  box(g, x, y, w, 1, 'h');
  box(g, x, y, 1, h, 'h');
  // The inner step: shade on its top and left, lit on its right and bottom.
  box(g, x + 1, y + 1, w - 2, h - 2, 'A');
  box(g, x + 1, y + 1, w - 2, 1, 'a');
  box(g, x + 1, y + 1, 1, h - 2, 'a');
  // The felt.
  const fx = x + 2;
  const fy = y + 2;
  const fw = w - 4;
  const fh = h - 4;
  box(g, fx, fy, fw, fh, 'V');
  // Flat felt. No weave (a regular fleck read as a pegboard and left specks round the counted copies,
  // scratch review 2026-10-16) and no sheen: a checker-rimmed pool in the lamp-side corner read as a
  // stain on the empty boards of screens 5, 6 and 11 (scratch review 2026-10-17).
  // The frame's shadow along the felt's top and left.
  box(g, fx, fy, fw, 1, 'v');
  box(g, fx, fy, 1, fh, 'v');
  // The lamp's warm rim on the edge that faces it: lit for six rows, a half step for four more, then the
  // frame's own shade. Solid steps, because an alternating fade read as a chipped frame at 12x. Only the
  // left board shows it: the right board's lamp side is its left lip, which the room's light already lit.
  const rimX = lampSide === 'right' ? right : x;
  for (let j = y; j < y + 6; j++) put(g, rimX, j, 'h');
  for (let j = y + 6; j < y + 10; j++) if (g[j]?.[rimX] === 'a') put(g, rimX, j, 'A');
  // Brass corners: a lit L on each corner, the light on the upper left.
  put(g, x, y, 'y');
  put(g, x + 1, y, 'G');
  put(g, x, y + 1, 'G');
  put(g, right, y, 'G');
  put(g, right - 1, y, 'G');
  put(g, right, y + 1, 'g');
  put(g, x, bottom, 'G');
  put(g, x + 1, bottom, 'g');
  put(g, x, bottom - 1, 'G');
  put(g, right, bottom, 'O');
  put(g, right - 1, bottom, 'g');
  put(g, right, bottom - 1, 'g');
}

/**
 * The lamp's hot spot on the two frame tops nearest it: the lit lip (h) a step brighter (C) for the 4
 * lip pixels next to each inner brass corner, so the frames read as lit by the lamp between them as well
 * as by the room. Counted from the corners rather than by distance, because the lamp hangs half a pixel
 * off the gap's middle and a distance cut lit 2 pixels on one board and 1 on the other. Only lip pixels
 * change; the brass corners keep their own colours.
 */
const HOT_SPOT = 4;
function lampOnFrames(g: Grid): void {
  const lip = (b: Board, xs: number[]) => {
    for (const x of xs.filter((i) => g[b.y]?.[i] === 'h').slice(0, HOT_SPOT)) put(g, x, b.y, 'C');
  };
  // From each inner corner outward: the left board's right end, the right board's left end.
  lip(BOARD_L, Array.from({ length: BOARD_L.w }, (_, k) => BOARD_L.x + BOARD_L.w - 1 - k));
  lip(BOARD_R, Array.from({ length: BOARD_R.w }, (_, k) => BOARD_R.x + k));
}

/** A board's shadow on the planks: one pixel below it and one on its side away from the lamp. */
function castShadow(g: Grid, { x, y, w, h }: Board, away: 'left' | 'right'): void {
  const sx = away === 'left' ? x - 1 : x + w;
  for (let j = y + 1; j <= y + h; j++) put(g, sx, j, 'l');
  for (let i = x + 1; i < x + w + (away === 'right' ? 1 : 0); i++) put(g, i, y + h, 'l');
}

/**
 * The wall with both boards on it, over IF4's bench close-up: the bench and the planks are IF4's, the
 * corner lamp's cord (IF4 hangs its lamp at BENCH_LAMP) is planked over, the lamp's light is laid on
 * the planks, then the boards and their shadows go up and the lamp catches the frame tops nearest it.
 */
export const boardsWall: PixelSprite = (() => {
  const g: Grid = benchClose.rows.map((row) => [...row]);
  // IF4's lamp cord: the ceiling shadow (rows 0..1) and a plank seam (row 2, a joint in IF4's pattern).
  box(g, BENCH_LAMP.x + 2, 0, 1, BENCH_LAMP.y, 'l');
  lampLight(g);
  castShadow(g, BOARD_L, 'left');
  castShadow(g, BOARD_R, 'right');
  feltBoard(g, BOARD_L, 'right');
  feltBoard(g, BOARD_R, 'left');
  lampOnFrames(g);
  // This wall's lamp hangs from the ceiling on a cord in the middle of the gap.
  box(g, LAMP.x + 2, 0, 1, LAMP.y, 'D');
  return spr('if13s-boards-wall', rowsOf(g));
})();

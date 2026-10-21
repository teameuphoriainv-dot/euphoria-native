/**
 * IF15's places ("International Investing", the short lesson after IF14): two new walls over Deon's
 * workbench. if15-story.ts composes them into frames; every other place is IF13's or IF9's, reused as is.
 *
 *   wideBoardWall  ONE wide felt board on the Moon Tees garage wall, under IF13's hanging lamp. IF13 hung two
 *                  boards there (price on the left, cash on the right); a real price line over 44 years needs
 *                  the whole width, so the same felt, frame and brass corners span the wall in one board.
 *   twoFundsWall   IF4's bench close-up under its corner lamp with two of IF9's wooden funds on it: one fund of
 *                  companies in a single country (a small flag on its front) and IF9's fund of many countries
 *                  (the globe). Practice 2's picture.
 *
 * THE GRID THE LESSON DATA RELIES ON:
 *   board        x 6..73, rows 11..35; felt x 8..71, rows 13..33. The plot (if15-props.ts) runs x 10..69 and
 *                rows 15..32, row 32 standing for zero, so no line ever rests on the frame.
 *   the lamp     IF13's LAMP (37, 3), its cord on x 39 rows 0..2; the board top (row 11) clears its glass.
 *   the bench    top on rows 36 and 37, front below: the floor band (rows 46..53) where labels sit.
 *   two funds    20x14 each at FUND_ONE (14, 22) and FUND_MANY (46, 22), feet on the bench top (row 36).
 *
 * Same rules as the kit, IF1, IF4 and IF13: light from the upper left (frames lit on top and left, a cast
 * shadow on the wall below), outlines in the deep steps, keys from STORY_PALETTE. The felt stays flat, as on
 * IF13's boards: the line is the picture. The outer five pixels are wall and bench only (STORY_FEATHER_PX).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { ifCompose } from '../scenes/if-kit';
import { box, put, rowsOf, spr, type Grid } from './if1-props';
import { BENCH_LAMP, benchClose } from './if4-places';
import { LAMP } from './if13-places';
import { fundWorld } from './if9-props';
import { fundOne } from './if15-props';

const W = 80;

interface Board {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** The one wide board (frame included). */
export const BOARD: Board = { x: 6, y: 11, w: 68, h: 25 };
/** The last wall row: the bench top starts on row 36 (benchClose). */
const WALL_BOTTOM = 35;
/** Where the lamp's light is centred: its flame. */
const GLOW = { x: LAMP.x + 2, y: LAMP.y + 4 } as const;

/*
 * The lamp's light on the planks, as IF13 lays it (if13-places.ts lampLight): each zone warms the plank's hue
 * and keeps its value, measured per plank band from the band's middle, wider than tall.
 */
const NEAR: Readonly<Record<string, string>> = { j: 'e', i: 'H', l: 'd' };
const FAR: Readonly<Record<string, string>> = { j: 'H' };
const PLANK = 4;
const lampDistance = (x: number, y: number): number => Math.hypot((x - GLOW.x) / 1.4, y - GLOW.y);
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

/**
 * IF13's felt board (if13-places.ts feltBoard), one wide: a two-step wooden frame lit on its top and left,
 * brass corners, flat green felt with the frame's shadow along its top and left. The lamp hangs over the
 * middle of the top lip, so the lip pixels under it catch a hot spot instead of a side rim.
 */
function feltBoard(g: Grid, { x, y, w, h }: Board): void {
  const right = x + w - 1;
  const bottom = y + h - 1;
  box(g, x, y, w, h, 'a');
  box(g, x, y, w, 1, 'h');
  box(g, x, y, 1, h, 'h');
  box(g, x + 1, y + 1, w - 2, h - 2, 'A');
  box(g, x + 1, y + 1, w - 2, 1, 'a');
  box(g, x + 1, y + 1, 1, h - 2, 'a');
  const fx = x + 2;
  const fy = y + 2;
  const fw = w - 4;
  const fh = h - 4;
  box(g, fx, fy, fw, fh, 'V');
  box(g, fx, fy, fw, 1, 'v');
  box(g, fx, fy, 1, fh, 'v');
  // The lamp's hot spot on the top lip, right under its glass (IF13's lampOnFrames, centred).
  for (let i = GLOW.x - 3; i <= GLOW.x + 3; i++) if (g[y]?.[i] === 'h') put(g, i, y, 'C');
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

/** The board's shadow on the planks: one pixel below it and one down its right side (the light is upper left). */
function castShadow(g: Grid, { x, y, w, h }: Board): void {
  for (let j = y + 1; j <= y + h; j++) put(g, x + w, j, 'l');
  for (let i = x + 1; i <= x + w; i++) put(g, i, y + h, 'l');
}

/**
 * The wall with the wide board on it, over IF4's bench close-up: IF4's corner lamp cord planked over (as IF13
 * does), the hanging lamp's light laid on the planks, the board and its shadow, then the lamp's own cord.
 */
export const wideBoardWall: PixelSprite = (() => {
  const g: Grid = benchClose.rows.map((row) => [...row]);
  box(g, BENCH_LAMP.x + 2, 0, 1, BENCH_LAMP.y, 'l');
  lampLight(g);
  castShadow(g, BOARD);
  feltBoard(g, BOARD);
  box(g, LAMP.x + 2, 0, 1, LAMP.y, 'D');
  return spr('if15s-wide-board-wall', rowsOf(g));
})();

/** The two funds on the bench (practice 2): one country's on the left, many countries' on the right. */
export const FUND_ONE = { x: 14, y: 22 } as const;
export const FUND_MANY = { x: 46, y: 22 } as const;

/** IF4's bench close-up with the two funds standing on it. The corner lamp is stamped by the frame. */
export const twoFundsWall: PixelSprite = ifCompose('if15s-two-funds-wall', W, 60, [
  { sprite: benchClose, x: 0, y: 0 },
  { sprite: fundOne, ...FUND_ONE },
  { sprite: fundWorld, ...FUND_MANY },
]);

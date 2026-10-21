/**
 * The one new place in IF2's pictures: Maya's bedroom wall (IF1's `room`, the same wallpaper, skirting and
 * plank floor) with a big slate board where she works out what money has done since 1928. The window and
 * desk are left out so the board has the wall; the shelf keeps IF1's lamp and potted sprout, so it is
 * still her room. if2-story.ts composes it into the `board` frame; the bars and squares are actors.
 *
 * Same rules as IF1's places: light from the left, outlines in the deep steps, keys from STORY_PALETTE.
 * The slate is K, a dark FILL inside a wooden frame (story-cards-pin measures K on edges, not fills).
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr } from './if1-props';

const W = 80;
const H = 60;

/** The board: a wooden frame 2 pixels deep round a slate. Bars and squares rest inside the slate. */
export const BOARD = { x: 22, y: 3, w: 53, h: 40 } as const;
/** The shelf on the left wall, over Maya's head: the lamp and the sprout stand on it. */
export const SHELF = { x: 3, y: 17, w: 16 } as const;
/** The lamp's top-left (IF1's lantern head, 7 rows), standing on the shelf. */
export const LAMP = { x: 4, y: 10 } as const;

export const boardWall: PixelSprite = (() => {
  const g = grid(W, H);
  // IF1's wallpaper: a seam every 8 pixels, a dark band at the ceiling.
  for (let y = 0; y < 45; y++) for (let x = 0; x < W; x++) put(g, x, y, x % 8 === 3 ? 'j' : 'i');
  box(g, 0, 0, W, 2, 'l');
  // IF1's skirting board and plank floor, seams staggered row by row.
  box(g, 0, 45, W, 1, 'A');
  box(g, 0, 46, W, 1, 'a');
  for (let y = 47; y < H; y++) {
    const band = Math.floor((y - 47) / 4);
    const k = (y - 47) % 4;
    for (let x = 0; x < W; x++) {
      const seam = (x + band * 7) % 18 === 0;
      put(g, x, y, k === 0 ? 'c' : k === 3 || seam ? 'd' : 'e');
    }
  }
  // The shelf, lit on its top edge, with two brackets.
  box(g, SHELF.x, SHELF.y, SHELF.w, 1, 'h');
  box(g, SHELF.x, SHELF.y + 1, SHELF.w, 1, 'a');
  put(g, SHELF.x + 1, SHELF.y + 2, 'a');
  put(g, SHELF.x + SHELF.w - 2, SHELF.y + 2, 'a');
  // The board: wood lit on the top and left edges, shaded on the right and bottom, round a dark slate.
  const { x, y, w, h } = BOARD;
  box(g, x, y, w, h, 'A');
  box(g, x, y, w, 1, 'h');
  box(g, x, y, 1, h, 'h');
  box(g, x + w - 1, y, 1, h, 'a');
  box(g, x, y + h - 1, w, 1, 'a');
  box(g, x + 2, y + 2, w - 4, h - 4, 'K');
  // A chalk tray along the bottom, with a stub of chalk on it.
  box(g, x + 4, y + h, w - 8, 1, 'h');
  box(g, x + 4, y + h + 1, w - 8, 1, 'a');
  box(g, x + 8, y + h - 1, 3, 1, 'w');
  return spr('if2s-board-wall', rowsOf(g));
})();

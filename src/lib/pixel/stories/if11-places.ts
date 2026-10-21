/**
 * The one new place of IF11's pictures ("Sid's fund chart", the short lesson after lesson 10's story): a
 * close-up of Sid's phone in his hands, out on the Moon Tees driveway at night. if11-story.ts lays the
 * candles (if11-props.ts) on its screen.
 *
 * WHY A CLOSE-UP. Lesson 10 left Sid's fund pieces in his regular account; here he opens that account on
 * his phone. Beat 1 shows him on IF4's driveway with the phone in his hand (too small to read a chart),
 * and the camera then moves in over his hands, the way a person looks at a phone. The driveway is still
 * behind it, out of focus: the night, the dusk band and the hedge, and the string lights as soft gold
 * dots that twinkle (the frame's moving layers, if11-story.ts).
 *
 * THE PHONE, portrait and cropped by the bottom edge (a close-up shows only its top): a body at x 6..55
 * from row 4 down, lit on its left edge (light from the left), deep on its right; a speaker slit in the
 * top bezel; the screen at x 9..52 from row 8, near black, with the fund's header (lesson 6's striped
 * orchid card, Sid's, and two pale name bars) and faint dotted grid lines a chart sits on. No digits
 * and no prices on the art: every price is a label pill on the card (CONSTITUTION 3.1, IF5's rule).
 *
 * THE SCREEN'S GRID, which the lesson data and if11-props.ts share: the header on rows 9..14; anything a
 * card draws sits on rows 18..53; a label pill starts at x 25 or right of it and ends by x 52.
 * Pixel Atlas floats right of the phone (x 62..73, rows 8..19), on plain sky.
 *
 * Sid's hands hold it: his left thumb over the left bezel (rows 40..48), two fingertips of his right
 * hand round the right edge (rows 41..46), each hand from an orchid sleeve that leaves through a bottom
 * corner. Both stay off the screen, so no hand covers a candle or a label.
 *
 * Same rules as IF4's places: light from the left, outlines in the deep steps (never K at an edge; K is
 * the screen, an interior fill), keys from STORY_PALETTE, nothing meaningful in the outer five pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows } from './if1-props';
import { fpSid } from './if6-props';

const W = 80;
const H = 60;

/** The phone body and its screen, in scene pixels (the lesson data reads these through if11-props.ts). */
export const PHONE = { x: 6, y: 4, w: 50 } as const;
export const SCREEN = { x: 9, y: 8, w: 44 } as const;
/** The fund's header on the screen: lesson 6's orchid fund card and two name bars. */
const HEADER = { x: 11, y: 9 } as const;

/** The out-of-focus driveway: sky, a dusk band, the hedge, with soft blotches so it is not flat. */
function nightBehind(g: string[][]): void {
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const k = y < 29 ? 'l' : y < 38 ? 'j' : 'v';
      put(g, x, y, k);
    }
  }
  // The dusk band's lower edge, soft: a dither row so the band does not end on a hard line.
  for (let x = 0; x < W; x++) if (x % 2 === 0) put(g, x, 38, 'j');
  for (let x = 1; x < W; x++) if (x % 2 === 1) put(g, x, 28, 'j');
  // Hedge shapes, out of focus: a few rounded darker-green blotches.
  const blob = (cx: number, cy: number, r: number) => {
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) put(g, x, y, 'V');
    }
  };
  blob(66, 49, 4);
  blob(75, 44, 3);
  blob(2, 47, 3);
}

/** The phone's body, bezel and screen, cropped at the bottom of the frame. */
function phone(g: string[][]): void {
  const { x: px, y: py, w } = PHONE;
  const right = px + w - 1;
  // Body: deep outline, a lit left edge and top, the bezel inside.
  for (let y = py; y < H; y++) {
    for (let x = px; x <= right; x++) {
      const top = y === py;
      const edgeL = x === px;
      const edgeR = x === right;
      put(g, x, y, edgeL ? 'X' : edgeR ? 'D' : top ? 'X' : 'k');
    }
  }
  // Rounded top corners, two pixels.
  put(g, px, py, '.');
  put(g, px + 1, py, '.');
  put(g, px, py + 1, '.');
  put(g, right, py, '.');
  put(g, right - 1, py, '.');
  put(g, right, py + 1, '.');
  put(g, px + 1, py + 1, 'X');
  put(g, right - 1, py + 1, 'D');
  // A lit lip just inside the left edge, the light catching the glass.
  for (let y = py + 2; y < H; y++) put(g, px + 1, y, 'D');
  // The speaker slit, centred in the top bezel.
  box(g, px + 21, py + 2, 8, 1, 'D');
  // The screen: near black, a dotted grid every seventh row from row 18.
  box(g, SCREEN.x, SCREEN.y, SCREEN.w, H - SCREEN.y, 'K');
  for (const gy of [18, 25, 32, 39, 46, 53]) for (let x = SCREEN.x + 1; x < SCREEN.x + SCREEN.w - 1; x += 2) put(g, x, gy, 'k');
  // The header: Sid's fund card (lesson 6) and two pale name bars, then a rule under them.
  stampRows(g, fpSid.rows, HEADER.x, HEADER.y);
  box(g, HEADER.x + 7, HEADER.y + 1, 12, 1, 'x');
  box(g, HEADER.x + 7, HEADER.y + 3, 7, 1, 'X');
  for (let x = SCREEN.x; x < SCREEN.x + SCREEN.w; x++) put(g, x, HEADER.y + 7, 'k');
}

/** Sid's hands: a thumb over the left bezel and fingertips round the right edge, each from an orchid sleeve. */
function hands(g: string[][]): void {
  // Left: the thumb angles up from his palm (left of the phone) to rest on the bezel, never the screen
  // (x 8 at most), lit on its upper left; the sleeve leaves through the bottom-left corner.
  const left = [
    '.....SS..',
    '....SSSM.',
    '...SSSSMM',
    '..SSSSSM.',
    '.SSSSSMM.',
    'SSSSSMM..',
    'SSSSMM...',
    'MSSMM....',
    'MMMM.....',
  ];
  stampRows(g, left, 0, 40);
  for (let y = 49; y < H; y++) for (let x = 0; x <= 5 - Math.floor((y - 49) / 5); x++) put(g, x, y, x === 0 ? 'q' : x >= 4 ? 'p' : 'P');
  // Right: two fingertips curl round the right edge onto the bezel (x 53 at most), the hand behind them
  // outside the phone, the sleeve leaving through the bottom-right corner.
  const right = [
    '.SSM....',
    'SSSMMM..',
    '.MMMMM..',
    '.SSM.MM.',
    'SSSMMMM.',
    '.MMMMMM.',
    '...MMMMM',
    '...MMMMM',
    '....pPPq',
  ];
  stampRows(g, right, 53, 41);
  for (let y = 50; y < H; y++) for (let x = 57 - Math.floor((y - 50) / 4); x < 62; x++) put(g, x, y, x === 61 ? 'p' : x < 58 ? 'q' : 'P');
}

/** The close-up's base: the night behind, then the phone, then Sid's hands on it. */
export const phoneClose: PixelSprite = (() => {
  const g = grid(W, H, '.');
  nightBehind(g);
  phone(g);
  hands(g);
  return spr('if11s-phone-close', rowsOf(g));
})();

/**
 * A string light out of focus: a soft gold dot, 3x3, a pale centre on a gold ring with its corners open. The frame's moving layers twinkle these (if11-story.ts).
 */
export const bokeh = spr('if11s-bokeh', ['.o.', 'oyo', '.o.']);
/** A smaller one, 2x2, for the far lights. */
export const bokehSmall = spr('if11s-bokeh-s', ['yo', 'oO']);

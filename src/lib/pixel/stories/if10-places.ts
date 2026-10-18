/**
 * The one new place of IF10's story: Main Street at night, the town hall on its stone square with the
 * street along the bottom of the picture (screen 2, "where his pay went"). Everything else the story stands on is IF4's: the Moon Tees driveway with Deon
 * at his table, and the workbench close up (if4-story.ts), because the story returns there.
 *
 * Same rules as the kit, IF1 and IF4: light from the left (the moon is top left), outlines in the deep
 * steps, keys from STORY_PALETTE, a night scene whose outer five pixels are sky, lawn or street only
 * (StoryVignette fades them, STORY_FEATHER_PX). The hall is moonlit stone (w on the edges that catch the
 * moon, x lit, X mid, D in shade), so it sits in the night instead of glowing over the cast; its door,
 * windows and the lantern on the dome are the warm lights.
 *
 * THE STAGE GRID (lesson-spec.md section 3.2):
 *   rows 5..21   sky: the moon top left, the flag, the lantern and the dome in the middle. No label here.
 *   rows 22..43  people: Sriyan's ink at x 9..20 on the left, Sid's at x 59..70 on the right.
 *   row 43       feet rest here, on the stone square in front of the hall (row 44 is the floor line).
 *   rows 46..53  floor label pills ("Tax", "No tax yet") over the square and the kerb (row 50).
 *   The hall stays inside x 25..54 (the bottom step), its steps on rows 36..43. The tax coin rests on
 *   them at (37, 40), in front of the door; Sid's case stands on the square at the foot of the right
 *   steps (47, 39), so the square runs down to row 49 and the street is only its kerb and a strip.
 * No person is drawn into this frame.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows } from './if1-props';

const W = 80;
const H = 60;

/** The floor line: every foot rests on row 43, on the square's stone. */
export const FLOOR_Y = 44;
/** The kerb at the front of the square; the street runs below it, mostly in the bottom feather. */
const KERB_Y = 50;
/** The hall's wall (the cornice and the steps reach further). */
export const HALL = { x: 29, w: 22 } as const;
/** The lit doorway under the portico: its light (between the two open leaves at x 37 and 42) starts here. */
export const HALL_DOOR = { x: 38, y: 28, w: 4 } as const;
/** The two tall windows either side of the door, between the columns: their glass's top-left. */
export const HALL_WINDOWS = [{ x: 31, y: 26 }, { x: 46, y: 26 }] as const;
/** The flag's top-left, beside its pole (a waving layer, if10-story.ts). */
export const HALL_FLAG = { x: 40, y: 5 } as const;
/** The lantern window on the dome's crown (its light is a layer). */
export const HALL_LANTERN = { x: 39, y: 9 } as const;

const COLUMNS = [29, 34, 44, 49] as const;

/**
 * The town hall, its lawns, its stone square and the street over the IF stage (if10-story.ts lays ifStage and IF4's
 * small moon under it). Rows 0..3 stay transparent, so only sky shows in the top feather.
 */
export const townHall: PixelSprite = (() => {
  const g = grid(W, H);

  // The stage's thin cloud at rows 16..17 ran out from behind the dome like a tail: paint it out with
  // night sky, and lay a softer wisp high on the right, clear of the flag and the stars.
  box(g, 30, 16, 32, 2, 'k');
  box(g, 50, 11, 8, 1, 'E');
  box(g, 53, 10, 4, 1, 'E');
  box(g, 18, 13, 6, 1, 'E');

  // The flagpole with a gold finial; the flag itself waves (a layer).
  put(g, 39, 4, 'y');
  box(g, 39, 5, 1, 3, 'x');

  // The lantern on the dome's crown: a little roof, a lit window (its light is a layer), a base.
  stampRows(g, ['wxXD', 'xooD', 'xXXD'], 38, 8);

  // The dome, shaded for the moon at the top left: a lit rim on the upper left, the far side in shade
  // and outlined against the sky, a moulded ring at its foot.
  stampRows(g, ['xwwxxxxXXD'], 35, 11);
  stampRows(g, ['xwwxxxxxxxXXXD'], 33, 12);
  stampRows(g, ['xwxxxxxxxxXXXXDD', 'xwxxxxxxxxXXXXDD', 'xxxxxxxxxXXXXXDD'], 32, 13);
  stampRows(g, ['wwwwxxxxxxxxXXXXDD'], 31, 16);

  // The pediment: a raking cornice catching the moon on both slopes, its face in shadow.
  stampRows(g, ['wwxX'], 38, 17);
  stampRows(g, ['wwDDDDDDxX'], 35, 18);
  stampRows(g, ['wwDDDDDDDDDDDDxX'], 32, 19);
  stampRows(g, ['wwxDDDDDDDDDDDDDDDDxXX'], 29, 20);

  // The cornice, the frieze with its dentils, and the architrave in shadow under it.
  box(g, 27, 21, 26, 1, 'x');
  box(g, 27, 21, 3, 1, 'w');
  box(g, 49, 21, 4, 1, 'X');
  put(g, 52, 21, 'D');
  for (let x = 28; x <= 51; x++) put(g, x, 22, x % 2 === 0 ? 'X' : 'D');
  put(g, 28, 22, 'x');

  // The wall in the portico's shadow: deepest under the architrave, stone below.
  box(g, HALL.x, 23, HALL.w, 13, 'D');
  box(g, HALL.x, 23, HALL.w, 1, 'k');

  // Two tall windows lit warm from inside, a dark transom across, a lintel over and a sill under.
  for (const { x, y } of HALL_WINDOWS) {
    box(g, x, y - 1, 3, 1, 'X');
    stampRows(g, ['ooo', 'ooo', 'ooo', 'aaa', 'ooo', 'ooo', 'ooc'], x, y);
    box(g, x, y + 7, 3, 1, 'x');
  }

  // The door: open and lit under a dark arched frame, the two leaves folded back in brown.
  const { x: dx, y: dy } = HALL_DOOR;
  stampRows(g, ['..aaaa..', '.aooooa.', ...Array.from({ length: 7 }, () => 'acooooca')], dx - 2, dy - 1);

  // Four columns: a capital, a shaft lit down its left edge, a base.
  for (const px of COLUMNS) {
    box(g, px - 1, 23, 4, 1, 'x');
    put(g, px - 1, 23, 'w');
    put(g, px + 2, 23, 'X');
    box(g, px, 24, 1, 11, 'w');
    box(g, px + 1, 24, 1, 11, 'x');
    put(g, px + 1, 24, 'X');
    box(g, px - 1, 35, 4, 1, 'X');
    put(g, px - 1, 35, 'x');
    put(g, px + 2, 35, 'D');
  }

  // The steps, widening toward the street: a moonlit tread over a shaded riser.
  for (let k = 0; k < 4; k++) {
    const y = 36 + k * 2;
    const x0 = 28 - k;
    const w = 24 + 2 * k;
    box(g, x0, y, w, 1, 'x');
    put(g, x0, y, 'w');
    put(g, x0 + w - 1, y, 'X');
    box(g, x0, y + 1, w, 1, 'X');
    put(g, x0, y + 1, 'x');
    put(g, x0 + w - 1, y + 1, 'D');
  }

  // Lawns either side of the steps, a moonlit lip along their back edge, sparse lit blades.
  const stepLeft = (y: number) => 28 - Math.floor((y - 36) / 2);
  const lawn = (x: number, y: number) => (y === 36 ? ((x + 1) % 4 === 0 ? 'V' : 'L') : (x * 3 + y * 5) % 17 === 0 ? 'L' : 'V');
  for (let y = 36; y < 42; y++) {
    const left = stepLeft(y);
    const right = 79 - left;
    for (let x = 0; x < left; x++) put(g, x, y, lawn(x, y));
    for (let x = right + 1; x < W; x++) put(g, x, y, lawn(x, y));
  }
  // The square in front of the hall, where the friends stand and Sid's case rests: three courses of
  // stone slabs in a running bond, dark joints, the moon catching each slab's far left corner.
  const COURSES: readonly (readonly [number, number])[] = [[42, 2], [45, 2], [48, 2]];
  for (const [y0, h] of COURSES) {
    const offset = y0 === 45 ? 5 : 0;
    for (let y = y0; y < y0 + h; y++) {
      const left = y < 44 ? stepLeft(y) : W;
      const right = y < 44 ? 79 - left : -1;
      for (let x = 0; x < W; x++) {
        if (x >= left && x <= right) continue;
        const along = (x + offset) % 10;
        put(g, x, y, along === 0 ? 'k' : y === y0 && along <= 2 ? 'X' : 'D');
      }
    }
    if (y0 + h < KERB_Y) box(g, 0, y0 + h, W, 1, 'k');
  }

  // The street's edge low in the frame: a kerb catching the moon (mid grey: a pale line the whole
  // width drew the eye away from the hall), its shaded face, then night asphalt with grit.
  box(g, 0, KERB_Y, W, 1, 'X');
  box(g, 0, KERB_Y + 1, W, 1, 'D');
  for (let y = KERB_Y + 2; y < H; y++) for (let x = 0; x < W; x++) put(g, x, y, (x * 7 + y * 13) % 29 === 0 ? 'D' : 'k');
  for (let x = 2; x < W; x += 8) box(g, x, 57, 4, 1, 'D');
  return spr('if10s-town-hall', rowsOf(g));
})();

/** The city flag (IF4's school flag: teal with a gold band), 4x3, in two waving poses. */
const FLAG_A = ['TTTt', 'yyyG', 'TTtt'];
const FLAG_B = ['TTt.', 'yyGG', 'TTTt'];
export const flag = spr('if10s-flag', FLAG_A, { frames: [FLAG_A, FLAG_B], frameMs: 520 });
/**
 * The warm light that breathes in the doorway, the windows and the lantern: a layer each, over glass
 * drawn in straw (o), so the twinkle swells it to gold and back, out of step.
 */
export const doorGlow = spr('if10s-door-glow', Array.from({ length: 8 }, () => 'yyyy'));
export const windowGlow = spr('if10s-window-glow', ['yyy', 'yyy', 'yyy', '...', 'yyy', 'yyy', 'yy.']);
export const lanternGlow = spr('if10s-lantern-glow', ['yy']);

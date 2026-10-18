/**
 * The places of IF6's story that IF4 did not already draw. IF6 goes back to Moon Tees on purpose: a
 * learner who met Sid, Sriyan and Deon there in lesson 4 recognises the garage, the bench and the
 * driveway, so the story builds on that one instead of starting a new world.
 *
 *   workshop     IF4's garage interior with DEON LEFT OUT, so the bench is clear for the fund box and
 *                the wall above it is free for the long list. Everything else is IF4's own pixels.
 *   clock face   a round wall clock for the bench close up (screen 6, "through the day"), hung on a
 *                nail, with a small pendulum case under it whose pendulum swings as a framed layer.
 *                Its hands are an actor (if6-props.ts `hands`), so only a chip change moves them.
 *
 * Same rules as IF4's places: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE, and the outer five pixels of every frame are wall, sky or floor only (StoryVignette
 * feathers them into the lesson background).
 */
import type { PixelSprite } from '../types';
import { grid, put, rowsOf, spr, type Grid } from './if1-props';
import { deon } from './if4-props';
import { DEON_AT, garageRoom } from './if4-places';

/* ── the workshop: the garage, Deon gone home ──────────────────────────────────────────────────── */

/**
 * IF4's board formula (if4-places.ts `boards`, drawn from row 0): a seam of l every fourth row, a
 * lit lip of j on the row after it, staggered joints. Repainting with it leaves no patch to see.
 */
function wallBoard(x: number, y: number): string {
  const band = Math.floor(y / 4);
  const k = y % 4;
  const joint = (x + band * 11) % 23 === 0;
  return k === 3 ? 'l' : joint ? 'l' : k === 0 ? 'j' : 'i';
}

/**
 * The garage room with every pixel Deon covered repainted as wall: IF4 stamps him at DEON_AT, behind
 * the bench, and nothing else is drawn under him (the bench top starts the row below his last).
 */
export const workshopRoom: PixelSprite = (() => {
  const g: Grid = garageRoom.rows.map((row) => [...row]);
  deon.rows.forEach((row, j) => [...row].forEach((c, i) => {
    if (c !== '.') put(g, DEON_AT.x + i, DEON_AT.y + j, wallBoard(DEON_AT.x + i, DEON_AT.y + j));
  }));
  return spr('if6s-workshop-room', rowsOf(g));
})();

/* ── the wall clock (bench-clock) ──────────────────────────────────────────────────────────────── */

/** Where the clock hangs on the bench close up: its 11x11 face, top-left corner. */
export const CLOCK = { x: 8, y: 7 } as const;

/**
 * A round wall clock, an 11x11 face in a 12x12 sprite (its shadow on the boards takes the extra row and
 * column): a wooden rim lit on its upper left and shadowed on its lower right, a
 * pale face shaded inside its lower right, four tick marks (12, 3, 6, 9) and a centre pin. No hands:
 * the `hands` actor draws them over the pin at CLOCK + (1, 1).
 */
export const clockFace: PixelSprite = (() => {
  const g = grid(12, 12);
  const ring = [
    '...#####...',
    '.##.....##.',
    '.#.......#.',
    '#.........#',
    '#.........#',
    '#.........#',
    '#.........#',
    '#.........#',
    '.#.......#.',
    '.##.....##.',
    '...#####...',
  ];
  const inside = (x: number, y: number) => {
    const row = ring[y] ?? '';
    const left = row.indexOf('#');
    const right = row.lastIndexOf('#');
    return x > left && x < right && row[x] !== '#' && y > 0 && y < 10;
  };
  ring.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '#') {
      // Lit where the rim faces the upper left, shadowed where it faces the lower right.
      const d = (x - 5) + (y - 5);
      put(g, x, y, d < -2 ? 'h' : d > 5 ? 'a' : 'A');
    } else if (inside(x, y)) {
      // The face, with a crescent of shade inside the lower-right rim.
      const nearRim = !inside(x + 1, y + 1) || !inside(x + 1, y) || !inside(x, y + 1);
      put(g, x, y, nearRim && x + y > 9 ? 'x' : 'w');
    }
  }));
  for (const [x, y] of [[5, 1], [9, 5], [5, 9], [1, 5]] as const) put(g, x, y, 'D');
  put(g, 5, 5, 'K');
  // Its shadow on the boards, a pixel down and right of the rim (light from the upper left).
  ring.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '#' && (g[y + 1]?.[x + 1] ?? 'X') === '.') put(g, x + 1, y + 1, 'l');
  }));
  return spr('if6s-clock-face', rowsOf(g));
})();

/** The nail the clock hangs from, two rows above its rim, and the wire's two legs down to the rim. */
export const CLOCK_NAIL = { x: CLOCK.x + 4, y: CLOCK.y - 2 } as const;
export const clockNail = spr('if6s-clock-nail', ['.x.', 'D.D']);

/**
 * The pendulum case under the face, 8x10 with its shadow: a small wooden box with a dark glass
 * window, lit on its left rail, a pale glint in the glass's top corner. The pendulum that swings in
 * the window is a framed layer (`pendulum`), so the clock is alive on every chip without its hands
 * ever moving on their own: only a chip change moves the hands.
 */
export const CLOCK_CASE = { x: CLOCK.x + 2, y: CLOCK.y + 11 } as const;
export const clockCase = spr('if6s-clock-case', [
  'hAAAAAa.',
  'hDllllal',
  'hlllllal',
  'hlllllal',
  'hlllllal',
  'hlllllal',
  'hlllllal',
  'hAAAAAal',
  '.aaaaadl',
  '..llll..',
]);

/** The pendulum's window, inside the case's rails: where the `pendulum` layer is laid. */
export const PENDULUM_AT = { x: CLOCK_CASE.x + 1, y: CLOCK_CASE.y + 1 } as const;
const SWING_C = ['..g..', '..g..', '..g..', '..y..', '.yGg.', '..g..'];
const SWING_L = ['..g..', '..g..', '.g...', '.y...', 'yGg..', '.g...'];
const SWING_R = ['..g..', '..g..', '...g.', '...y.', '..yGg', '...g.'];
/** A brass rod and a round bob, 5x6: centre, right, centre, left, one swing every 1.2 seconds. */
export const pendulum = spr('if6s-pendulum', SWING_C, { frames: [SWING_C, SWING_R, SWING_C, SWING_L], frameMs: 300 });

/**
 * The new places of IF25's story ("Day 30 at Moon Tees"), all inside IF4's Moon Tees garage at night:
 *   journalSpread  Deon's practice journal lying open on the workbench, one pencil line a week.
 *   planWall       one tall page pinned to the garage wall: Sriyan's one-page plan, six lines in pencil.
 *   boardRoom      the garage with a cork strip across the top holding three blank plan pages, Deon
 *                  behind his bench below them.
 *   benchWall      the bench close-up's wall: the moon sign on the left, a clothes rail under the lamp
 *                  (hangingTee rides it as a swaying layer).
 * if25-story.ts composes them (with IF4's garage and bench, imported read-only) into frames and stills.
 *
 * Same rules as the kit, IF1 and IF4: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE, and the outer five pixels of every picture are wall, ceiling or floor only, because
 * StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * THE SPOTS THE LESSON DATA USES (lesson-spec.md section 3.2) are kept plain, so a label pill or a
 * stamped prop never sits on drawn detail:
 *   journal    the marks' line x 27..37 rows 24..28; the right page x 43..62 rows 20..31; the wall
 *              x 39..74 rows 5..13 (sky pills, 3x included); the bench front (a floor pill).
 *   plan wall  x 32..74 rows 5..54 (the six line labels, 3x included); the icon slots x 8..12.
 *   board      the bench front x 29..53 rows 37..46 (Deon's pill); each page's mix slot rows 12..14.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { deon } from './cast';
import { BENCH, DEON_AT, FLOOR_Y, TABLE_Y, TEE } from './if4-places';

const W = 80;
const H = 60;

/* ── shared pieces (IF4's garage materials, redrawn here so the frames need not import IF4's story) ── */

/** Horizontal wall boards, as IF4's garage draws them: i, a seam of l every fourth row, staggered joints. */
function boards(g: Grid, x0: number, y0: number, w: number, h: number): void {
  for (let y = y0; y < y0 + h; y++) {
    const band = Math.floor((y - y0) / 4);
    const k = (y - y0) % 4;
    for (let x = x0; x < x0 + w; x++) {
      const joint = (x + band * 11) % 23 === 0;
      put(g, x, y, k === 3 ? 'l' : joint ? 'l' : k === 0 ? 'j' : 'i');
    }
  }
}

/** Night concrete: a lit edge, then k with sparse grey specks (IF4's). */
function concrete(g: Grid, x0: number, x1: number, y0: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, (x * 7 + y * 13) % 29 === 0 ? 'D' : 'k');
}

/** A small pushpin, 2x2, in one colour ramp: a lit top-left, a shaded bottom-right. */
function pin(g: Grid, x: number, y: number, lit: string, mid: string, shade: string): void {
  put(g, x, y, lit);
  put(g, x + 1, y, mid);
  put(g, x, y + 1, mid);
  put(g, x + 1, y + 1, shade);
}

/* ── the journal, open on the workbench ────────────────────────────────────────────────────────── */

/** The spread, cover to cover: its foot rests on the bench top (benchClose's row 36). */
export const SPREAD = { x0: 12, x1: 67, y0: 14, y1: 35 } as const;
/** The spine's two columns. */
const SPINE = 39;
/** Week lines on the left page, one a week; the third is the line the marks land on (row 26). */
export const WEEK_ROWS = [18, 22, 26, 30] as const;
/** The journal frame's lamp, hung over the left page (benchClose's own lamp sits where the sky pills go). */
export const JOURNAL_LAMP = { x: 22, y: 3 } as const;

/** Pencil handwriting along one row: word-length dashes with one-pixel gaps, from x0 for `len` px. */
function scribble(g: Grid, x0: number, y: number, len: number, seed: number, ink = 'X'): void {
  let x = x0;
  let word = 0;
  while (x < x0 + len) {
    const wl = 2 + ((seed + word * 5) % 4);
    for (let i = 0; i < wl && x < x0 + len; i++, x++) put(g, x, y, ink);
    x += 1;
    word += 1;
  }
}

/**
 * Deon's journal open on the bench, on a transparent 80x60 sheet laid over IF4's bench close-up: the
 * grey cover showing round white pages, the pages dipping into a shaded spine, the page block's edge
 * along the bottom, and a pencil lying beside it. Left page: four week lines, each a small pencil day
 * box and a line of writing. Right page: a heading for next time, then blank (the rule lands there).
 */
export const journalSpread: PixelSprite = (() => {
  const g = grid(W, H);
  const { x0, x1, y0, y1 } = SPREAD;
  // The cover: deep grey, one pixel showing round the pages on the sides and below, lit on the left.
  box(g, x0, y0 + 2, x1 - x0 + 1, y1 - y0 - 1, 'X');
  box(g, x0, y0 + 2, 1, y1 - y0 - 1, 'x');
  box(g, x0, y1, x1 - x0 + 1, 1, 'D');
  box(g, x1, y0 + 2, 1, y1 - y0 - 1, 'D');
  // The pages: their tops dip a pixel, then two, into the spine; the block's edge runs along the foot.
  for (let x = x0 + 1; x < x1; x++) {
    const d = Math.abs(x + 0.5 - (SPINE + 1));
    const top = d < 2.5 ? y0 + 2 : d < 7 ? y0 + 1 : y0;
    const foot = d < 2.5 ? y1 - 1 : y1 - 2;
    for (let y = top; y <= foot; y++) put(g, x, y, 'w');
    put(g, x, foot, 'x');
    if (foot < y1 - 1) put(g, x, foot + 1, 'X');
  }
  // The spine, two columns wide at the spread's centre, with the pages curving down into it on both
  // sides; above the dip, the spine's own cloth.
  box(g, SPINE - 1, y0, 4, 2, '.');
  put(g, SPINE - 1, y0 + 1, 'X');
  put(g, SPINE, y0 + 1, 'D');
  put(g, SPINE + 1, y0 + 1, 'D');
  put(g, SPINE + 2, y0 + 1, 'X');
  for (let y = y0 + 2; y < y1 - 1; y++) {
    put(g, SPINE - 2, y, 'x');
    put(g, SPINE - 1, y, 'X');
    put(g, SPINE, y, 'D');
    put(g, SPINE + 1, y, 'D');
    put(g, SPINE + 2, y, 'X');
    put(g, SPINE + 3, y, 'x');
  }
  // The right page's outer edge falls into shade.
  for (let y = y0; y < y1 - 1; y++) put(g, x1 - 1, y, 'x');
  // Left page: one line a week, a pencil day box and a line of writing. Week 3 stops short of x 27,
  // where the three marks are counted in.
  WEEK_ROWS.forEach((wy, k) => {
    box(g, 15, wy - 1, 3, 3, 'x');
    put(g, 16, wy, 'w');
    scribble(g, 19, wy, k === 2 ? 7 : [14, 11, 0, 13][k], k * 3 + 1);
  });
  // Right page: a short heading, then the page waits.
  scribble(g, 44, 17, 9, 2, 'D');
  scribble(g, 44, 32, 15, 4);
  // A gold ribbon bookmark (Moon Tees gold) falls from the spine over the bench's edge.
  stampRows(g, ['yG', 'yG', 'Gg', 'Gg', 'G.'], SPINE, y1 - 1);
  // A pencil on the bench beside the book: pink eraser, straw body, a sharpened tip.
  stampRows(g, ['Fooooh.', 'fggggaD'], 68, 34);
  return spr('if25s-journal-spread', rowsOf(g));
})();

/*
 * The bench close-up's wall: the shop's round moon sign hung on the left, a short clothes rail under
 * the lamp on the right with one finished Moon Tees shirt on a hanger (a layer, so it sways along the
 * rail like the garage's shirt on its line). Both are Moon Tees white, gold and grey, never a friend's
 * colour, and both stay on the wall: screen 11 compares two practice journals standing on this bench,
 * and nothing near them may hint at an answer or look like a third journal. (The first build put a
 * stack of folded white shirts on the bench top, which read as a pile of paper beside the two
 * notebooks in the question strip; render, 2026-10-17.)
 *
 * KEPT PLAIN for the stills and scenes on this frame: the calendar's spot x 36..43 rows 14..22
 * (`years`), the bench top x 20..58 rows 29..35 (the journals), every spot inside the feather.
 */
/** IF4's round Moon Tees sign (garageRoom draws the same board under its lamp), and where it hangs. */
const MOON_SIGN = ['..DDDDD..', '.DkkkkkD.', 'DkkyykkkD', 'DkyGkkkkD', 'DkyGkkkkD', 'DkkyGkkkD', '.DkkkkkD.', '..DDDDD..'];
const SIGN_AT = { x: 9, y: 21 } as const;
/** The clothes rail: its rod's first and last columns and its row; the hanger rides it. */
const RAIL = { x0: 57, x1: 73, y: 21 } as const;
/** Where the hanging shirt's layer sits (its hook's top is one row above the rod). */
export const HANGER_AT = { x: 62, y: RAIL.y - 1 } as const;

export const benchWall: PixelSprite = (() => {
  const g = grid(W, H);
  // The sign on a cord from one nail, its rim lit on the upper left (as IF4's).
  stampRows(g, MOON_SIGN, SIGN_AT.x, SIGN_AT.y);
  put(g, SIGN_AT.x, SIGN_AT.y + 2, 'X');
  put(g, SIGN_AT.x, SIGN_AT.y + 3, 'X');
  put(g, SIGN_AT.x + 1, SIGN_AT.y + 1, 'X');
  put(g, SIGN_AT.x + 4, SIGN_AT.y - 2, 'D');
  put(g, SIGN_AT.x + 3, SIGN_AT.y - 1, 'D');
  put(g, SIGN_AT.x + 5, SIGN_AT.y - 1, 'D');
  // The rail: a metal rod lit along its top, on two wall brackets.
  box(g, RAIL.x0, RAIL.y, RAIL.x1 - RAIL.x0 + 1, 1, 'x');
  box(g, RAIL.x0, RAIL.y + 1, RAIL.x1 - RAIL.x0 + 1, 1, 'X');
  box(g, RAIL.x0, RAIL.y - 1, 1, 3, 'D');
  box(g, RAIL.x1, RAIL.y - 1, 1, 3, 'D');
  return spr('if25s-bench-wall', rowsOf(g));
})();

/** A finished Moon Tees shirt (IF4's TEE) on a wire hanger whose hook curls over the rail's rod. */
export const hangingTee = spr('if25s-hanging-tee', ['....x...', '...X.X..', '..xXXXx.', ...TEE]);

/** benchClose hangs its lamp at the top right, under the sky pills; this paints its cord back into wall. */
export const benchCordPatch = spr('if25s-bench-cord-patch', ['l', 'l', 'l']);

/** The journal's lamp cord, from the ceiling to the lamp. */
export const journalCord = spr('if25s-journal-cord', ['D', 'D', 'D']);

/**
 * The right page's bottom corner, lifted now and then by the lamp's warm air: a framed layer laid
 * exactly over the base at CORNER. Its first frame IS the base there (so at rest, and under Reduce
 * Motion, nothing shows), then the corner curls a pixel, two, and settles.
 */
export const CORNER = { x: 63, y: 30 } as const;
const CORNER_FLAT = ['wwwx', 'wwwx', 'wwwx', 'xxxx'];
const CORNER_UP = ['wwwx', 'wwwx', 'wwxX', 'xxX.'];
const CORNER_HIGH = ['wwwx', 'wwxW', 'wxXx', 'xX..'];
export const pageCorner = spr('if25s-page-corner', CORNER_FLAT, {
  frames: [CORNER_FLAT, CORNER_FLAT, CORNER_FLAT, CORNER_FLAT, CORNER_FLAT, CORNER_UP, CORNER_HIGH, CORNER_HIGH, CORNER_UP],
  frameMs: 240,
});

/* ── the plan, pinned to the wall ──────────────────────────────────────────────────────────────── */

/** The page, edge to edge. */
export const PLAN = { x0: 6, x1: 30, y0: 5, y1: 53 } as const;
/** Line k's icon slot is at (PLAN_ICON_X, planLineY(k)), 5x4; lines 1..6 are rows 7, 15, 23, 31, 39, 47. */
export const PLAN_ICON_X = 8;
export const planLineY = (k: number): number => 7 + 8 * k;
/** The plan wall's lamp, hung at the top right, clear of every label even at 3x. */
export const PLAN_LAMP = { x: 70, y: 3 } as const;

/**
 * The garage wall close up with one tall page pinned to it by two teal pushpins (Sriyan's colour): six
 * lines already written in pencil, each with an empty slot where its icon lands, a drop shadow to the
 * right and below (the light is on the left), the bottom corner curling off the wall.
 */
export const planWall: PixelSprite = (() => {
  const g = grid(W, H);
  boards(g, 0, 0, W, 56);
  box(g, 0, 0, W, 2, 'l');
  box(g, 0, 2, W, 1, 'k');
  // The skirting board and a strip of floor, both in the bottom fade.
  box(g, 0, 56, W, 1, 'A');
  box(g, 0, 57, W, 1, 'a');
  concrete(g, 0, W - 1, 58, H - 1);
  // The lamp's cord.
  box(g, PLAN_LAMP.x + 2, 0, 1, PLAN_LAMP.y, 'D');
  const { x0, x1, y0, y1 } = PLAN;
  // The shadow the page throws on the wall, one pixel right and below.
  box(g, x1 + 1, y0 + 1, 1, y1 - y0 + 1, 'l');
  box(g, x0 + 1, y1 + 1, x1 - x0 + 1, 1, 'l');
  // The page: white, its right edge and foot in shade, outlined in grey.
  box(g, x0, y0, x1 - x0 + 1, y1 - y0 + 1, 'w');
  box(g, x1 - 1, y0 + 1, 1, y1 - y0 - 1, 'x');
  box(g, x0 + 1, y1 - 1, x1 - x0 - 1, 1, 'x');
  for (let x = x0; x <= x1; x++) { put(g, x, y0, 'X'); put(g, x, y1, 'X'); }
  for (let y = y0; y <= y1; y++) { put(g, x0, y, 'X'); put(g, x1, y, 'X'); }
  // The bottom right corner curls off the wall: its fold in shade, the wall showing behind it.
  stampRows(g, ['..wX', '.wxX', 'wxXl', 'XXl.'], x1 - 3, y1 - 3);
  put(g, x1, y1, 'i');
  put(g, x1 - 1, y1, 'l');
  // Six lines in pencil, each with a faint empty slot for its icon.
  for (let k = 0; k < 6; k++) {
    const y = planLineY(k);
    // A pencil box, drawn faint: every other pixel of its edge.
    for (let dx = 0; dx < 5; dx++) for (let dy = 0; dy < 4; dy++) {
      const edge = dx === 0 || dx === 4 || dy === 0 || dy === 3;
      if (edge && (dx + dy) % 2 === 0) put(g, PLAN_ICON_X + dx, y + dy, 'x');
    }
    scribble(g, 14, y + 1, 14, k * 2 + 1, 'x');
    scribble(g, 14, y + 3, 10 - (k % 3), k * 3 + 2, 'x');
  }
  // Two teal pushpins along the top edge.
  pin(g, 15, y0, 'm', 'T', 't');
  pin(g, 25, y0, 'm', 'T', 't');
  return spr('if25s-plan-wall', rowsOf(g));
})();

/* ── the garage with three plans on a cork strip ───────────────────────────────────────────────── */

/** The cork strip across the top of the garage wall, frame included. */
export const CORK = { x0: 6, x1: 74, y0: 4, y1: 21 } as const;
/** The three pinned pages, 14x14, over Sriyan, Deon and Sid. */
export const PAGE_XS = [9, 33, 58] as const;
export const PAGE_Y = 6;
/** Each page's empty mix slot, rows 12..14, from x+2 to x+11 (the 10x3 mix bars stamp exactly there). */
export const MIX_SLOT = { dx: 2, y: 12, w: 10, h: 3 } as const;
/** The lantern hung in the gap between Deon's page and Sid's. */
export const BOARD_LAMP = { x: 50, y: 3 } as const;

/**
 * The garage again, with the window, sign and clothesline taken down and a cork strip put up in their
 * place: three white pages pinned to it, one over each friend, each pushpin in that friend's colour
 * (teal Sriyan, gold Deon, orchid Sid), each page a pencil title, an empty dashed slot for its mix and
 * two lines of notes. The cork warms where the lantern hangs. Deon stands behind his bench exactly as
 * in IF4's garage (story-motion-pin finds him by his pixels), with a stack of folded Moon Tees beside
 * him; the bench front under him stays plain for his label.
 */
export const boardRoom: PixelSprite = (() => {
  const g = grid(W, H);
  boards(g, 0, 0, W, FLOOR_Y);
  box(g, 0, 0, W, 2, 'l');
  box(g, 0, 2, W, 1, 'k');
  // The lantern's cord.
  box(g, BOARD_LAMP.x + 2, 0, 1, BOARD_LAMP.y, 'D');
  // The cork: a wooden frame lit on its top and left, the cork speckled, warmer near the lantern.
  const { x0, x1, y0, y1 } = CORK;
  for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) {
    const d = Math.hypot((x - (BOARD_LAMP.x + 2)) / 1.4, y - (BOARD_LAMP.y + 5)) + ((x + y) % 2 === 0 ? 0.6 : -0.6);
    const speck = (x * 5 + y * 11) % 13;
    const warm = d < 7;
    put(g, x, y, speck === 0 ? (warm ? 'h' : 'A') : speck === 6 ? 'e' : warm ? 'A' : 'c');
  }
  box(g, x0, y0, x1 - x0 + 1, 1, 'h');
  box(g, x0, y0, 1, y1 - y0 + 1, 'h');
  box(g, x0, y1, x1 - x0 + 1, 1, 'a');
  box(g, x1, y0, 1, y1 - y0 + 1, 'a');
  // The three pages, each throwing a shadow on the cork.
  const pins = [['m', 'T', 't'], ['y', 'G', 'g'], ['Q', 'q', 'P']] as const;
  PAGE_XS.forEach((px, i) => {
    box(g, px + 1, PAGE_Y + 14, 14, 1, 'e');
    box(g, px + 14, PAGE_Y + 1, 1, 14, 'e');
    box(g, px, PAGE_Y, 14, 14, 'w');
    box(g, px + 13, PAGE_Y + 1, 1, 12, 'x');
    box(g, px + 1, PAGE_Y + 13, 13, 1, 'x');
    for (let x = px; x < px + 14; x++) { put(g, x, PAGE_Y, 'X'); put(g, x, PAGE_Y + 13, 'X'); }
    for (let y = PAGE_Y; y < PAGE_Y + 14; y++) { put(g, px, y, 'X'); put(g, px + 13, y, 'X'); }
    // A pencil title, the dashed slot the mix bar stamps into, two lines of notes.
    scribble(g, px + 3, PAGE_Y + 3, 8, i * 3, 'X');
    const sx = px + MIX_SLOT.dx;
    for (let x = sx; x < sx + MIX_SLOT.w; x += 2) { put(g, x, MIX_SLOT.y, 'x'); put(g, x + 1, MIX_SLOT.y + MIX_SLOT.h - 1, 'x'); }
    put(g, sx, MIX_SLOT.y + 1, 'x');
    put(g, sx + MIX_SLOT.w - 1, MIX_SLOT.y + 1, 'x');
    scribble(g, px + 2, MIX_SLOT.y + MIX_SLOT.h + 1, 7 + i, i * 2 + 1, 'x');
    const [lit, mid, shade] = pins[i];
    pin(g, px + 6, PAGE_Y - 1, lit, mid, shade);
  });
  // Deon behind the bench, as IF4's garage stamps him.
  stampRows(g, deon.rows, DEON_AT.x, DEON_AT.y);
  // The workbench, as IF4's garage draws it.
  box(g, BENCH.x - 1, TABLE_Y, BENCH.w + 2, 1, 'h');
  box(g, BENCH.x - 1, TABLE_Y + 1, BENCH.w + 2, 1, 'A');
  box(g, BENCH.x, TABLE_Y + 2, BENCH.w, FLOOR_Y - TABLE_Y - 2, 'a');
  for (let bx = BENCH.x + 5; bx < BENCH.x + BENCH.w - 2; bx += 8) box(g, bx, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'd');
  box(g, BENCH.x, TABLE_Y + 2, 1, FLOOR_Y - TABLE_Y - 2, 'A');
  box(g, 0, FLOOR_Y, W, 1, 'D');
  concrete(g, 0, W - 1, FLOOR_Y + 1, H - 1);
  return spr('if25s-board-room', rowsOf(g));
})();

/**
 * The places of IF24's pictures ("A month of practice", the short lesson between lesson 23 and lesson 25's
 * "Day 30 at Moon Tees"), drawn as shapes. if24-story.ts lays them under IF1's lamp to make the frames and
 * stills.
 *
 *   practiceSpread  Sriyan's practice journal on day 1, open on the Moon Tees workbench: IF25's journal
 *                   (if25-places.ts journalSpread, same size and spot, so the two lessons show one object)
 *                   in his teal cover. The left page holds the month's three rules, each line with an empty
 *                   icon slot the toggle stamps into; the right page has four week lines, still blank.
 *   daysBoard       REAL DATA on lesson 23's garage chalkboard (if23-places.ts fundBoard, Sid's fund mark
 *                   kept): one tick per day of May 2025 and one card per year from 2017 to 2025, green up,
 *                   amber down (FRED SP500, below). Ticks and cards are all one height: direction, never size.
 *
 * Same rules as the kit, IF1, IF4 and IF25: light from the left, outlines in the deep steps, keys from
 * STORY_PALETTE, no digits or words in pixels, and the outer five pixels of every picture are wall, ceiling,
 * bench or floor only, because StoryVignette fades them into the lesson background (STORY_FEATHER_PX).
 *
 * THE SPOTS THE LESSON DATA USES (if24.ts):
 *   journal  rule slot k at (RULE_SLOT_X, ruleSlotY(k)), 5x4, k = 0..2 (the icons); week line 1's spot right
 *            of its day box, x 49..53 rows 17..20 (practice 1's drop arrow); the wall x 39..74 rows 4..13.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { box, grid, put, rowsOf, spr, stampRows, type Grid } from './if1-props';
import { fundBoard } from './if23-places';

const W = 80;
const H = 60;

/* ── Sriyan's practice journal, day 1 ──────────────────────────────────────────────────────────── */

/** The spread, cover to cover, exactly IF25's (its foot rests on the bench top, benchClose's row 36). */
export const SPREAD = { x0: 12, x1: 67, y0: 14, y1: 35 } as const;
const SPINE = 39;
/** The left page's three rule lines: each an icon slot at RULE_SLOT_X, rows ruleSlotY(k) .. +3. */
export const RULE_SLOT_X = 15;
export const ruleSlotY = (k: number): number => 18 + 5 * k;
/** The right page's week lines, IF25's rows, each with an empty day box at x 45..47. */
export const WEEK_ROWS = [18, 22, 26, 30] as const;
/** The journal frame's lamp, hung over the left page (IF25's JOURNAL_LAMP). */
export const JOURNAL_LAMP = { x: 22, y: 3 } as const;

/** Pencil handwriting along one row: word-length dashes with one-pixel gaps (IF25's scribble). */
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
 * The journal open on the bench, on a transparent 80x60 sheet laid over IF4's bench close-up. IF25's
 * spread, page for page, in Sriyan's teal: the cover shows a pixel round the white pages, lit on the left
 * (m), teal along the sides (T) and deep teal at the foot and the right (t), with a teal ribbon from the
 * spine. Left page: a pencil heading, then three rule lines, each a faint dotted slot and two lines of
 * writing. Right page: a short heading and four week lines, each an empty day box with nothing written
 * yet: it is day 1. A pencil lies on the bench beside it.
 */
export const practiceSpread: PixelSprite = (() => {
  const g = grid(W, H);
  const { x0, x1, y0, y1 } = SPREAD;
  box(g, x0, y0 + 2, x1 - x0 + 1, y1 - y0 - 1, 'T');
  box(g, x0, y0 + 2, 1, y1 - y0 - 1, 'm');
  box(g, x0, y1, x1 - x0 + 1, 1, 't');
  box(g, x1, y0 + 2, 1, y1 - y0 - 1, 't');
  for (let x = x0 + 1; x < x1; x++) {
    const d = Math.abs(x + 0.5 - (SPINE + 1));
    const top = d < 2.5 ? y0 + 2 : d < 7 ? y0 + 1 : y0;
    const foot = d < 2.5 ? y1 - 1 : y1 - 2;
    for (let y = top; y <= foot; y++) put(g, x, y, 'w');
    put(g, x, foot, 'x');
    if (foot < y1 - 1) put(g, x, foot + 1, 'X');
  }
  box(g, SPINE - 1, y0, 4, 2, '.');
  put(g, SPINE - 1, y0 + 1, 't');
  put(g, SPINE, y0 + 1, 'T');
  put(g, SPINE + 1, y0 + 1, 'T');
  put(g, SPINE + 2, y0 + 1, 't');
  for (let y = y0 + 2; y < y1 - 1; y++) {
    put(g, SPINE - 2, y, 'x');
    put(g, SPINE - 1, y, 'X');
    put(g, SPINE, y, 'D');
    put(g, SPINE + 1, y, 'D');
    put(g, SPINE + 2, y, 'X');
    put(g, SPINE + 3, y, 'x');
  }
  for (let y = y0; y < y1 - 1; y++) put(g, x1 - 1, y, 'x');
  // Left page: a heading, then the three rule lines.
  scribble(g, 16, 16, 10, 1, 'D');
  for (let k = 0; k < 3; k++) {
    const y = ruleSlotY(k);
    for (let dx = 0; dx < 5; dx++) for (let dy = 0; dy < 4; dy++) {
      const edge = dx === 0 || dx === 4 || dy === 0 || dy === 3;
      if (edge && (dx + dy) % 2 === 0) put(g, RULE_SLOT_X + dx, y + dy, 'x');
    }
    scribble(g, 21, y + 1, 13 - k, k * 2 + 1);
    scribble(g, 21, y + 3, 9 + (k % 2) * 2, k * 3 + 2);
  }
  // Right page: a heading, then four blank week lines, each an empty pencil day box.
  scribble(g, 44, 15, 8, 2, 'D');
  WEEK_ROWS.forEach((wy) => {
    box(g, 45, wy - 1, 3, 3, 'x');
    put(g, 46, wy, 'w');
  });
  // A teal ribbon bookmark falls from the spine over the bench's edge.
  stampRows(g, ['mT', 'mT', 'Tt', 'Tt', 'T.'], SPINE, y1 - 1);
  // A pencil on the bench beside the book (IF25's).
  stampRows(g, ['Fooooh.', 'fggggaD'], 68, 34);
  return spr('if24s-practice-spread', rowsOf(g));
})();

/* ── days and years, on lesson 23's chalkboard ─────────────────────────────────────────────────── */

/*
 * REAL DATA: FRED SP500 (Federal Reserve Bank of St. Louis), daily closes, a price index; fetched 2026-10-21
 * (2,512 closes, 2016-10-21 to 2026-10-20). One day's change is its close over the day before's; one year's
 * is its last close over the last close of the year before.
 *   MAY_2025  the 21 trading days of May 2025 in order, + up and - down: 9 fell, though the month rose 6.15%.
 *   YEARS     2017 to 2025: the S&P 500 fell only in 2018 (-6.24%) and 2022 (-19.44%).
 * Across those 9 years it fell on 1,016 of 2,262 days (44.9%), the figure the idea card states.
 */
export const MAY_2025 = '++--++-++++++----+-+-';
export const FIRST_YEAR = 2017;
export const DOWN_YEARS: readonly number[] = [2018, 2022];
export const N_YEARS = 9;

/** The days row: a chalk line on row DAYS_Y, a 2x4 tick every 3 px from x 9, up above it, down below. */
export const DAYS_Y = 21;
const TICK_X = 9;
const UP_TICK = ['mN', 'mN', 'NN', 'Nn'];
const DOWN_TICK = ['54', '54', '44', '43'];
/** The years row: a chalk line on row YEARS_Y, a 4x6 card every 7 px from x 10, up above, down below. */
export const YEARS_Y = 37;
const CARD_X = 10;
const UP_CARD = ['mmmN', 'mNNN', 'mNNN', 'mNNN', 'mNNN', 'NNnn'];
const DOWN_CARD = ['5554', '5444', '5444', '5444', '5444', '4433'];

/**
 * Lesson 23's board (its `long` stage) with the slate wiped below Sid's fund mark, then the two rows: May
 * 2025's days, thin and many, over 2017 to 2025's years, wide and few. The wipe repaints the slate's own
 * colour, so the frame, the tray, the lamp's glow and the fund mark are lesson 23's pixels.
 */
export const daysBoard: PixelSprite = (() => {
  const g: Grid = fundBoard('long').rows.map((r) => [...r]);
  box(g, 9, 15, 62, 30, 'v');
  box(g, 9, 12, 5, 3, 'v');
  box(g, 21, 12, 50, 3, 'v');
  box(g, TICK_X, DAYS_Y, MAY_2025.length * 3 - 1, 1, 'X');
  [...MAY_2025].forEach((d, k) => stampRows(g, d === '+' ? UP_TICK : DOWN_TICK, TICK_X + 3 * k, d === '+' ? DAYS_Y - 4 : DAYS_Y + 1));
  box(g, CARD_X - 1, YEARS_Y, N_YEARS * 7 - 1, 1, 'X');
  for (let k = 0; k < N_YEARS; k++) {
    const down = DOWN_YEARS.includes(FIRST_YEAR + k);
    stampRows(g, down ? DOWN_CARD : UP_CARD, CARD_X + 7 * k, down ? YEARS_Y + 1 : YEARS_Y - 6);
  }
  return spr('if24s-days-board', rowsOf(g));
})();

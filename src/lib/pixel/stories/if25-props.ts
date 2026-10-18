/**
 * The props of IF25's story ("Day 30 at Moon Tees"), drawn in the IF4 story's style: STORY_PALETTE
 * keys, light from the left, outlines in the deep steps (never K on the dark canvas). if25-places.ts
 * draws the places and if25-story.ts composes both into frames and stills.
 *
 * WHAT EACH THING MEANS, kept the way IF4 set the colours:
 *   orchid   owning (stocks), and Sid's colour. teal: lending (bonds), and Sriyan's colour.
 *   gold     money and Moon Tees. amber: a drop or a warning, never red (CONSTITUTION 5 colours).
 *   The three practice journals carry their owner's colour (teal Sriyan, orchid Sid, Moon Tees white
 *   with the gold crescent for Deon). Ana's and Ben's (screen 11) are neutral greys, so the picture
 *   never hints who kept a plan.
 *
 * GEOMETRY THE LESSON DATA RELIES ON (lesson-spec.md section 3.3; story-motion-pin plays it). Every
 * prop's ink box is the spec's size or smaller, so the overlap checks run on the stand-in still hold:
 *   journal-sri/-sid/-a/-b, page, down-dash  5x6      phone 4x6     check, cross 5x5     mark 3x5
 *   journal-deon(-open)  12x7 canvas (closed ink in columns 3..8)    rule-card 12x8
 *   ico-*  5x4, opaque on the plan's white paper       mix-*  10x3     page-drop (actor `down-m`) 5x4
 * A held thing rests just outside a hand: Sriyan's hand is on its LEFT, so his journal's spine is on
 * the left; Sid's is mirrored, spine by his hand on the right. Every notebook is a closed rectangle
 * with its page block along the foot: nothing pokes out of it that could read as a handle.
 *
 * NUMBERS ON ART: none. Every figure is a crisp label on the card, never pixels. The mix bars are
 * SHAPES (mostly orchid, mostly teal), not data geometry: they stamp in and never grow (AGENTS.md).
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';

/* ── the friends' practice journals ────────────────────────────────────────────────────────────── */

/**
 * Sriyan's journal, 5x6: a closed teal notebook seen from the front, a clean rectangle. The spine is
 * the deep band on the left (by his hand), a white label sits on the cover, and the white page block
 * shows between the front cover and the back cover along its foot, the way a book icon shows it.
 * The first draft showed the page edges down the right side with open corners above and below; at
 * 4x that column read as a mug's handle (render, 2026-10-17), so nothing sticks out of the rectangle.
 */
const JOURNAL_SRI = [
  'tmTTt',
  'tTwwt',
  'tTTTt',
  'tTTTt',
  'twwwx',
  'ttttt',
];
export const journalSri = spr('if25s-journal-sri', JOURNAL_SRI);
/*
 * Carried while he walks in (story beat 1). StoryStage shows `${actor}-walk` frames while a walking cue
 * runs, so the journal rides the same walk clock and 1px arrival bob as the hand holding it; its two
 * frames are the journal itself (IF1's bill-walk, IF4's coin-a-walk).
 */
export const journalSriWalk = spr('if25s-journal-sri-walk', JOURNAL_SRI, { frames: [JOURNAL_SRI, JOURNAL_SRI], frameMs: 150 });

/**
 * Sid's journal, 5x6: the same notebook in orchid, mirrored so its deep spine is on the right, by his
 * hand; lit on its left edge, the page block along its foot.
 */
const JOURNAL_SID = [
  'QqqPE',
  'qwwPE',
  'qqqPE',
  'qqPPE',
  'wwwxE',
  'PPPEE',
];
export const journalSid = spr('if25s-journal-sid', JOURNAL_SID);
export const journalSidWalk = spr('if25s-journal-sid-walk', JOURNAL_SID, { frames: [JOURNAL_SID, JOURNAL_SID], frameMs: 150 });

/**
 * Deon's journal, closed, standing on the bench in front of his apron: a 12x7 canvas with the book in
 * columns 3..8. Moon Tees white with the shop's gold crescent, outlined in grey so it parts from his
 * white tee, the right edge in the deep step. Under the cover's shaded foot, its white page block, so
 * it reads as a book and not as a second crescent badge on his apron (render, 2026-10-17).
 */
export const journalDeon = spr('if25s-journal-deon', [
  '...XXXXXD...',
  '...XwwwwD...',
  '...XwyGwD...',
  '...XyGwwD...',
  '...XwyGwD...',
  '...XxxxxD...',
  '...DwwwxD...',
]);
/**
 * The same journal open across the whole canvas: pencil lines on both pages, a grey spine at column
 * 6, and on the left page three amber tally marks side by side (the 3 times he wanted to sell). Deon's
 * right hand (cast.ts, rows 12..14 of his figure) is drawn over the right page's corner exactly where
 * the figure's hand already is, so he reads as holding his journal open.
 */
export const journalDeonOpen = spr('if25s-journal-deon-open', [
  'XXXXXX.XXXXX',
  'XDDDwxDxDDwX',
  'X4w4w4DxwwwX',
  'XgwgwgDxDDwX',
  'XwwwwxDxwwJX',
  'XDDwwxDxDDJJ',
  'DDDDDDDDDDJz',
]);

/* ── the practice journals in screen 11 (Ana's and Ben's) ──────────────────────────────────────── */

/**
 * A pale grey notebook, 5x6, the friends' notebook shape (label, page block along the foot): no
 * friend's colour, so it says nothing about who kept a plan.
 */
export const journalA = spr('if25s-journal-a', [
  'XxxxX',
  'XxwwX',
  'XxxxX',
  'XxxxX',
  'XwwwX',
  'XXXXD',
]);
/** A mid grey notebook, 5x6, the same shape. */
export const journalB = spr('if25s-journal-b', [
  'DXXXD',
  'DXwwD',
  'DXXXD',
  'DXXXD',
  'DwwwD',
  'DDDDD',
]);

/* ── what the friends hold or see ──────────────────────────────────────────────────────────────── */

/**
 * A phone, 4x6: a deep grey rim, a pale lit screen with two short lines of text. No arrow on it: it
 * means "a friend's post" on screen 1 and "checking all day" on screen 5.
 */
export const phone = spr('if25s-phone', [
  'XDDD',
  'DwQD',
  'DxQD',
  'DQQD',
  'DxQD',
  'DDDD',
]);

/**
 * Kept the plan: a bold teal tick, 5x5, lit on its upper edges. A round badge with a white tick drew a
 * 3x3 tick that read as a gem at 4x (render, 2026-10-16), so the tick itself is the sign.
 */
export const check = spr('if25s-check', [
  '....m',
  '...mT',
  'm.mTt',
  'TmTt.',
  '.tt..',
]);
/** Broke the plan: a bold amber cross, 5x5, shaded on its lower right (never red). */
export const cross = spr('if25s-cross', [
  '44.4g',
  '.44g.',
  '..4..',
  '.4gg.',
  '4g.gg',
]);

/**
 * What the same choice COULD have done: IF4's big down arrow (down-l) as a dashed amber outline, the
 * course's sign for "could become" (IF1's coin ghost, IF4's printer ghost). Never a real price. The
 * outline is unbroken and its pixels alternate amber and deep amber, so it reads as dashed while the
 * arrow keeps its shape. Renders, 2026-10-17: gaps in the outline read as a dotted diamond (every
 * other pixel) or as a little face (two shaft dashes over a V) at 4x.
 */
export const downDash = spr('if25s-down-dash', [
  '.4.g.',
  '.g.4.',
  '.4.g.',
  'g...4',
  '.4.g.',
  '..g..',
]);

/**
 * "Prices fell", drawn for paper (screen 5 stamps it on Deon's open page, 5x4, the size of IF4's
 * down-m that it stands in for): a narrow shaft over a V, so it reads as a down arrow on white.
 * IF4's down-m has a shaft as wide as its head and read as an amber diamond on the page.
 */
export const pageDrop = spr('if25s-page-drop', [
  '..4..',
  '4.4.g',
  '.44g.',
  '..g..',
]);

/** One time he wanted to sell, 3x5: an amber "!" (counted three times on screen 5). */
export const mark = spr('if25s-mark', [
  '44g',
  '44g',
  '.4.',
  '...',
  '.g.',
]);

/**
 * A rule written down, 12x8: a white card with a teal header strip and three lines of pencil, edged
 * in grey (lit left, shaded right and below) so it shows on the white journal page and on the wall.
 */
export const ruleCard = spr('if25s-rule-card', [
  'TTTTTTTTTTTt',
  'xwwwwwwwwwwX',
  'xwDD.DDDwwwX',
  'xwwwwwwwwwwX',
  'xwDDD.DDDwwX',
  'xwwwwwwwwwwX',
  'xwDD.DDwwwwX',
  'XXXXXXXXXXXX',
].map((r) => r.replace(/\./g, 'w')));

/** Sriyan's finished plan in his hand, 5x6: a white sheet, a teal pushpin, lines of pencil. */
export const page = spr('if25s-page', [
  'wwTwx',
  'wXXwx',
  'wwwwx',
  'wXXXx',
  'wXwwx',
  'xxxxX',
]);

/* ── screen 7: the six lines of the plan (5x4 each, opaque on the plan's white paper) ─────────── */

/** Line 1, what the money is for and when: a gold flag on a short pole. */
export const icoGoal = spr('if25s-ico-goal', [
  'DyyGw',
  'DGGgw',
  'Dwwww',
  'XDwww',
]);
/** Line 2, how big a drop he can live through: an amber down arrow, the shape of `pageDrop`. */
export const icoDrop = spr('if25s-ico-drop', [
  'ww4ww',
  '4w4wg',
  'w44gw',
  'wwgww',
]);
/** Line 3, the 3-fund mix: two stock stripes (orchid, fig) and a narrow bond stripe (teal). */
export const icoMix = spr('if25s-ico-mix', [
  'QqpPT',
  'qqpPT',
  'qqpPT',
  'PPEEt',
]);
/** Line 4, the same amount every month: a gold coin with a small teal plus. */
export const icoAdd = spr('if25s-ico-add', [
  'wOOTw',
  'OyTTT',
  'OGgTw',
  'wOOww',
]);
/** Line 5, check in and reset on schedule: a small calendar page, two rings, a teal top, a gold tick. */
export const icoCheck = spr('if25s-ico-check', [
  'wDwDw',
  'TTTTt',
  'xwwGX',
  'xGGwX',
]);
/** Line 6, the if-then rules: a tiny rule card, teal header, two pencil lines. */
export const icoRule = spr('if25s-ico-rule', [
  'TTTTt',
  'xDDwX',
  'xDDDX',
  'XXXXX',
]);

/* ── screen 9: each plan's mix line (10x3, shapes, not data) ───────────────────────────────────── */

/** Mostly stocks: nine orchid cells and one teal at the right end, lit along the top. */
const MIX_LONG = ['QqqqqqqqqT', 'qqqqqqqqqT', 'PPPPPPPPPt'];
export const mixLong = spr('if25s-mix-long', MIX_LONG);
/** Sid's page has its own copy, so the two can stamp in one after the other. */
export const mixLongB = spr('if25s-mix-long-b', MIX_LONG);
/** Less in stocks: two orchid cells, then eight teal. */
export const mixNear = spr('if25s-mix-near', ['QqmTTTTTTT', 'qqTTTTTTTT', 'PPtttttttt']);

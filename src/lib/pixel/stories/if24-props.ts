/**
 * The props of IF24's pictures ("A month of practice"), drawn in the stories' style: STORY_PALETTE keys,
 * light from the left, outlines in the deep steps (never K on the dark canvas). if24-story.ts composes
 * them with IF25's journals and calendar icon, IF23's grey piece of Sid's fund and this lesson's places.
 *
 *   coinPretend  pretend money, 6x6: a gold coin drawn as an unbroken outline of alternating gold and deep
 *                gold round an empty face, the course's dashed sign for "not real" (IF1's coin ghost, IF22's
 *                dashed papers, IF25's dashed arrow). Never a real amount.
 *   icoWhy       rule 1, a reason written first, 5x4: a pencil writing a line, opaque on the journal's page.
 *   icoFelt      rule 3, how it felt, 5x4: a small pink heart, opaque on the page.
 * Rule 2's icon is IF25's own (icoCheck, the calendar of its plan's line 5, "check weekly"), so the two
 * lessons draw the same habit the same way.
 *
 * NUMBERS ON ART: none. Every figure is a crisp label or a line of text on the card.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import { spr } from './if1-props';

/** Pretend money: a hollow gold coin, its rim alternating gold and deep gold, the face left empty. */
export const coinPretend = spr('if24s-coin-pretend', [
  '.yGyG.',
  'g....y',
  'G....g',
  'y....G',
  'g....y',
  '.gGgG.',
]);

/** A reason written first: a pencil (pink eraser, straw body, grey tip) writing a line on white. */
export const icoWhy = spr('if24s-ico-why', [
  'wwwoF',
  'wwoow',
  'wDoww',
  'XwXXw',
]);

/** How it felt: a small pink heart on white, lit on its upper left. */
export const icoFelt = spr('if24s-ico-felt', [
  'wFwFw',
  'FFFFf',
  'wFFfw',
  'wwfww',
]);

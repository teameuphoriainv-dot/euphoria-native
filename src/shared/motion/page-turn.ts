/**
 * PAGE TURN: one screen of a lesson hands over to the next.
 *
 * Measured from Brilliant's step change (research2 brilliant-lessons.md M7): the old one drifts 8pt left
 * and fades in 100ms, the screen is empty for 100ms, then the new one fades in over 200ms. A screen that
 * vanishes in one frame and is faded over reads as a flash, not a turn of the page. Opacity and an 8pt
 * drift only: no scale, no spring. Callers pass `undefined` instead under Reduce Motion.
 */
import { Keyframe } from 'react-native-reanimated';

export const PAGE_EXIT_MS = 100;
export const PAGE_BLANK_MS = 100;
export const PAGE_IN_MS = 200;

export const pageExit = new Keyframe({
  0: { opacity: 1, transform: [{ translateX: 0 }] },
  100: { opacity: 0, transform: [{ translateX: -8 }] },
}).duration(PAGE_EXIT_MS);

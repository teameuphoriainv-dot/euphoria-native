/**
 * Room for the answers: the sums behind components/mobile-lesson/parts/answer-room.ts, kept pure so
 * check-bar-pin can run them on fixtures.
 */

/** Kept above an answer that is scrolled into view, so it never touches the top edge. */
const TOP_GAP = 12;
/** The strip at the bottom that the floating Atlas uses, counting his lift over the Check button. */
export const ATLAS_LANE = 150;

export type AnswerPlace = { top: number; bottom: number; scrollY: number; view: number; covered: number };

/** Where to scroll so this answer clears what covers the bottom, or null when it already does. */
export function scrollToClear({ top, bottom, scrollY, view, covered }: AnswerPlace): number | null {
  const floor = view - covered;
  if (bottom - scrollY <= floor) return null;
  // Never so far that the answer's own first line leaves the top.
  const to = Math.max(0, Math.min(bottom - floor, top - TOP_GAP));
  return to > scrollY ? to : null;
}

/** True when the last answer ends where the floating Atlas would stand on it. */
export const answersReachAtlas = (answersBottom: number, view: number): boolean => answersBottom > view - ATLAS_LANE;

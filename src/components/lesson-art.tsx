/**
 * LessonArt: the lesson's mark, as a pixel sprite.
 *
 * Which mark a lesson wears is written down in src/lib/lesson-marks.ts, one a lesson. This file holds
 * the forty drawings. Every one is a different sprite: when three courses once shared a drawing in
 * three tints, the picture stopped telling the learner which lesson they were on.
 *
 * 33 of the 40 come from the shared catalogue; the other seven had no equivalent and were drawn
 * (sprites-lesson.ts). A sprite carries its own palette, so the mark identifies the lesson and the
 * course accent identifies the course everywhere else it appears.
 */
import { memo } from 'react';

import { COURSE_MARKS, LESSON_MARKS } from '@/lib/lesson-marks';
import {
  anchor, arrowSplit, bank, barChart, bill, book, cart, certificate, chartUp, chat, coin,
  compass, crack, creditCard, crowd, dice, dividend, frame, funnel, globe, handshake, hourglass,
  house, inflation, ladder, lightbulb, lock, magnet, magnifier, network, pieSlice, piggyBank,
  pricetag, receipt, safetyNet, scales, stockTicker, target, umbrella, vault,
  PixelSpriteView, type PixelSprite,
} from '@/lib/pixel';

/** One sprite per mark, all forty distinct (scripts/lesson-art-pin.mjs). */
const ART = {
  snowball: chartUp,        // compounding: a mass gathering down a slope
  candles: stockTicker,
  scale: scales,
  basket: cart,
  balloon: inflation,       // a balloon IS the inflation mark
  certificate,
  receipt,
  hourglass,
  jars: piggyBank,
  card: creditCard,
  dividendtree: dividend,
  bucket: safetyNet,
  magnifier,
  mind: lightbulb,
  house,
  bank,
  vault,
  globe,
  pricetag,
  umbrella,
  pipes: arrowSplit,        // cash flowing and splitting
  dice,
  ledger: book,
  chess: compass,           // strategy: the catalogue has no board, and a compass is the idea
  lock,
  coins: coin,
  crowd,
  anchor,
  frame,
  magnet,
  story: chat,
  invoice: bill,
  boxes: pieSlice,          // allocation
  decay: crack,
  flag: target,             // a goal reached
  handshake,
  funnel,
  network,
  dashboard: barChart,
  stairs: ladder,
} satisfies Record<string, PixelSprite>;

export type MarkName = keyof typeof ART;

/** The mark of lesson `num` (from 1), or the course's own with no `num`. One nobody listed wears the coin. */
function LessonArtInner({ courseId, num, size = 48 }: { courseId: string; num?: number; size?: number }) {
  const mark = num === undefined ? COURSE_MARKS[courseId] : LESSON_MARKS[courseId]?.[num - 1];
  return <PixelSpriteView sprite={mark ? ART[mark] : coin} size={size} />;
}

/*
 * MEMOISED: profiling eight lesson steps once showed about 1,614 group renders to advance ONE step, for
 * art that is a pure function of its props. A compiled sprite is far cheaper, but the reasoning holds.
 */
export const LessonArt = memo(LessonArtInner);

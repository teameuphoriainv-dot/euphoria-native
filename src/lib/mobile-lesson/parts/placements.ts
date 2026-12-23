/**
 * Hand-placed parts: a build-up clip put over the chart of one exact slide, made from that slide's
 * own diagram.
 *
 * WHAT IS LEFT, AND WHY SO LITTLE. This table once named 24 steps and seven kinds of part (dials,
 * levers, scenes, stages, predictions, placing). They were made for slides that ran to 1,600
 * characters and graph steps the phone could not draw. On 2026-12-23 every lesson was rewritten and
 * every graph got the website's own recipe, and all but these two builders stopped finding the
 * figures they were written around. Those went; a new idea belongs in a graph recipe or a voxel piece,
 * where the website gets it too.
 *
 * THE RULE FOR A BUILDER. Every number it puts on screen is one the lesson authored. If what it looks
 * for is missing, as after a sync that rewrote the lesson, it returns null and the derived deck ships
 * untouched. That null is the staleness check, so the key needs only the position,
 * `course:lesson:stepIndex` (`lesson` is the lesson's number, `stepIndex` counts from the hook at 0).
 */
import { overrideFor } from '../overrides';
import type { LessonStep } from '@/lib/curriculum';
import { stepIdPosition } from '../stepId';
import { buildBuildup, textOf } from '../clickthrough/buildup';
import type { MobileCard, MobileDeck, MobileInteractive } from '../types';

export type Placement = {
  /** Which part this is, so the audit can count placements by kind. */
  kind: 'build';
  /**
   * Build the part from the step at this position and the lesson's other steps.
   * `text` is every authored sentence the part puts on screen, for the deck's repeat check.
   * Null means the authored figures are not there, and the derived deck is kept.
   */
  build(step: LessonStep, lessonSteps: LessonStep[]): { spec: MobileInteractive; text: string[] } | null;
};

const build = (step: LessonStep, lessonSteps: LessonStep[]) => {
  const spec = buildBuildup(step, lessonSteps);
  return spec ? { spec, text: textOf(spec) } : null;
};

/** Personal Finance 13, the order to borrow in; Corporate Finance 15, who gets paid first. */
export const PLACEMENTS: Record<string, Placement> = {
  'personal-finance:13:1': { kind: 'build', build },
  'corporate-finance:15:1': { kind: 'build', build },
};

/**
 * Put a placed part over the deck's chart, or hand the deck back exactly as it came.
 *
 * The SAME deck object comes back whenever nothing is placed, not a copy, so "no placement" is
 * provably identity and `scripts/deck-derive-polish-pin.mjs` checks it over every deck. `table` is a
 * parameter so that pin can try a builder that returns null without a test entry in the shipped table.
 */
export function applyPlacement(
  deck: MobileDeck,
  sourceId: string,
  lessonSteps: LessonStep[],
  table: Readonly<Record<string, Placement>> = PLACEMENTS,
): MobileDeck {
  const position = stepIdPosition(sourceId);
  const placement = table[position];
  // A hand-written deck wins: it is the whole deck as a person wrote it (overrides.ts).
  if (!placement || overrideFor(sourceId)) return deck;
  const step = lessonSteps[Number(position.split(':')[2])];
  const at = deck.cards.findIndex((c) => c.kind === 'chart');
  const built = step && at >= 0 ? placement.build(step, lessonSteps) : null;
  if (!built) return deck;
  const cards = deck.cards.slice();
  cards[at] = { kind: 'interactive', spec: built.spec };
  return { ...deck, cards: cards.map(withoutChartTalk) };
}

/*
 * THE CHART IS GONE, SO NOTHING MAY STILL TALK ABOUT IT. A scene's `explain` is the step's atlas
 * hint, written for the chart the author drew. corporate-finance:6:2's hint is "Press each bar ...
 * the last bar is whatever is left over", and after the dial took the chart's slot the idea card
 * still said it, pointing at bars that were no longer on screen (found in the 2026-09-22 gate).
 */
const CHART_TALK = /\b(?:bars?|slices?|press each|tap each|the chart|the graph)\b/i;

function withoutChartTalk(card: MobileCard): MobileCard {
  if (!('scene' in card) || !card.scene?.explain || !CHART_TALK.test(card.scene.explain)) return card;
  const { explain: _dropped, ...scene } = card.scene;
  return { ...card, scene } as MobileCard;
}

/**
 * A lesson graph as a phone card, drawn from the website's own recipe (src/lib/pathway/graph): real
 * sliders and real maths. Atlas works it first, then the learner has a target to reach.
 *
 * WHY IT REPLACED THE DERIVED CARDS. A desktop graph used to become a timeline, a reveal or a guess
 * made out of the paragraphs under it, because there was nothing to draw. Every graph now has a recipe
 * that says what its sliders do, so the phone shows the graph.
 */
import type { GraphModel } from '../../curriculum/types';

export interface GraphSpec {
  kind: 'graph';
  title: string;
  model: GraphModel;
  /**
   * The learner's own puzzle (a lab lesson's "do" screen): no tour, a goal that has to be reached, and
   * help one line at a time. Left out, Atlas shows the graph and the goal is a try-it.
   */
  puzzle?: { hints: string[]; solve: Record<string, number> };
}

/** Read by card-deck.tsx: Atlas runs this card, so the lesson's floating one steps aside. */
export const GRAPH_DRAWS_ATLAS = true;

/** Every sentence the card can put on screen, for the audits and so a takeaway never repeats one. */
export function textOf({ model, puzzle }: GraphSpec): string[] {
  return [model.prompt, ...model.tour.map((b) => b.say), ...(model.challenge ? [model.challenge.ask, model.challenge.done] : []), ...(puzzle?.hints ?? [])];
}

/**
 * Which lessons get a hands-on voxel card, and where. The app's side of the website's weave.ts and
 * lab lessons (euphoriaweb src/features/pathway/lab), chosen again for the phone's own lessons.
 *
 * A LESSON CAN LOAD TWO WAYS, and a row says where its card goes in each.
 *   `at`      the lesson's last teaching step, where the website puts the same screen: they have been told
 *             the idea, now they work it, then they are asked about it. The card joins that step's deck,
 *             after its graph, or in place of a card the deriver made up. The lesson keeps its length, because a learner's saved position counts steps
 *             against the website's (lesson-resume-corpus-regression.mjs).
 *   `native`  the step in the hand-written version (src/lib/native-lessons), which steps aside when
 *             its source changes. The card gets its own screen right after it: a deck holds one
 *             interactive, and there the interactive is one somebody made.
 * A row without one of them has no good place in that version. scripts/voxel-scene-pin.mjs checks every
 * row against the lesson a learner really gets.
 *
 * Types only from spec.ts: Home and Learn load this file through the curriculum, and must not pull in
 * the whole voxel library to show a lesson's title.
 */
import type { LessonStep } from '../curriculum/types';
import { DECK_MAX_CARDS, type MobileCard, type MobileDeck } from '../mobile-lesson/types';
import type { VoxelSpec } from './spec';

export type VoxelPlace = { at?: number; native?: number; spec: VoxelSpec };

const v = (piece: string, more: Omit<VoxelSpec, 'kind' | 'piece'> = {}): VoxelSpec => ({ kind: 'voxel', piece, ...more });

export const VOXEL_WEAVE: Record<string, VoxelPlace[]> = {
  'investing-fundamentals:2': [{ native: 1, spec: v('risk-ladder') }],
  'investing-fundamentals:3': [{ native: 1, spec: v('doubling', {
    ask: '72 divided by the yearly growth is about the years to double. Make it 12 years.', example: true,
    find: { start: 3, min: 6, max: 6, done: '72 ÷ 6 = 12 years. Each tower is 12 years after the last, so at 6% every one is twice the one before.' },
  }) }],
  'investing-fundamentals:4': [{ native: 6, spec: v('owner-or-lender') }],
  'investing-fundamentals:5': [{ native: 1, spec: v('egg-baskets') }],
  'investing-fundamentals:10': [{ native: 4, spec: v('employer-match') }],
  'investing-fundamentals:23': [{ native: 1, spec: v('stock-city', {
    ask: 'One day of the market is a mess. Zoom out until you can see 40 years.', example: true,
    find: { start: 0, min: 3, max: 3, done: 'The daily jumps are still in there. From 40 years away, you mostly see the climb.' },
  }) }],

  'personal-finance:1': [{ native: 5, spec: v('net-worth') }],
  // 2 to 10, 17, 19 and 20 are lab lessons (src/lib/lab-lessons): their pieces are screens of their own.
  'personal-finance:16': [{ at: 3, spec: v('employer-match') }],
  'personal-finance:18': [{ at: 3, spec: v('emergency-or-not') }],

  'global-economics:2': [{ at: 3, spec: v('supply-demand') }],
  'global-economics:5': [{ at: 3, spec: v('inflation-cart', {
    ask: 'Prices here rise 3% a year. 72 ÷ 3 is the years they take to double. Slide to that year.', example: true,
    find: { start: 0, min: 24, max: 24, done: '72 ÷ 3 = 24 years. The cart is the same, and it costs about twice as much.' },
  }) }],
  'corporate-finance:4': [{ at: 3, spec: v('owner-or-lender', { ask: 'The shop can sell a piece of itself (equity) or borrow (debt). Who gets what?' }) }],
  'business-strategy:12': [{ at: 3, spec: v('supply-demand') }],
  'financial-analytics:13': [{ at: 3, spec: v('credit-habits') }],
  'applied-accounting:4': [{ at: 3, spec: v('net-worth', { ask: 'People have balance sheets too. Does Maya own each thing, or owe it?' }) }],
  'applied-accounting:7': [{ at: 3, spec: v('fixed-vs-variable', { ask: 'Try the split on Maya’s bills first. Which stay the same every month?' }) }],
  'applied-accounting:15': [{ at: 4, spec: v('paycheck-deductions') }],
  'risk-management:1': [{ native: 6, spec: v('risk-ladder') }],
  'risk-management:15': [{ at: 3, spec: v('risk-pool', {
    ask: 'A crash costs $6,000. Add people until each one’s share is down to $300.', example: true,
    find: { start: 1, min: 20, max: 20, done: 'With 20 people sharing, it is $300 each. Moving a risk to a group like this is called risk transfer.' },
  }) }],
  'risk-management:16': [{ at: 3, spec: v('lock-it-down') }],
  'alternative-investments:1': [{ native: 6, spec: v('risk-ladder') }],
  'wealth-management:1': [{ native: 2, spec: v('net-worth') }],
  'wealth-management:5': [{ at: 3, spec: v('insurance-match') }],
};

const isDeck = (s: unknown): s is MobileDeck => (s as { type?: string } | undefined)?.type === 'mobileDeck';

/** The deck with the card in it, or null when that would cost something a person made. */
function joined(deck: MobileDeck, spec: VoxelSpec): MobileDeck | null {
  const cards: MobileCard[] = deck.cards.slice();
  const there = cards.find((c) => c.kind === 'interactive');
  const made = there?.kind === 'interactive' ? there.spec.kind : null;
  // a graph stays, and the learner works the voxels after it; anything else there was placed by hand
  if (made && made !== 'graph') return null;
  if (cards.length >= DECK_MAX_CARDS) return null;
  // after everything that teaches it, and the takeaway still has the last word
  const end = cards.findIndex((c) => c.kind === 'takeaway');
  cards.splice(end >= 0 ? end : cards.length, 0, { kind: 'interactive', spec });
  return { ...deck, cards };
}

/**
 * A lesson's steps with its voxel cards in place. A row whose step is no longer a deck with room is
 * left out: the learner gets the lesson without the card, never a broken one, and the pin fails the
 * build.
 */
export function withVoxels(steps: LessonStep[], courseId: string, num: number, isNative: boolean, weave = VOXEL_WEAVE): LessonStep[] {
  const places = weave[`${courseId}:${num}`];
  if (!places) return steps;
  if (!isNative) {
    return steps.map((step, i) => {
      const place = places.find((p) => p.at === i);
      return (place && isDeck(step) && (joined(step, place.spec) as unknown as LessonStep | null)) || step;
    });
  }
  return steps.flatMap((step, i) => {
    if (!isDeck(step)) return [step];
    const screens = places.filter((p) => p.native === i).map(({ spec }): MobileDeck => ({
      type: 'mobileDeck', sourceType: 'native', sourceId: `voxel:${courseId}:${num}:${spec.piece}`,
      label: 'Try it', title: 'Try it', cards: [{ kind: 'interactive', spec }],
    }));
    return [step, ...(screens as unknown as LessonStep[])];
  });
}

/**
 * Which component runs which kind of interactive card.
 *
 * NOTHING HERE INVENTS A NUMBER: every figure comes from the lesson, or is plain math on the control
 * the learner is moving.
 */
import { BuildupCard } from '@/components/mobile-lesson/clickthrough/buildup-card';
import { AnswerCard } from '@/components/mobile-lesson/answer-card';
import { GrowthLedgerCard } from '@/components/mobile-lesson/parts/growth-ledger-card';
import { StoryCard } from '@/components/mobile-lesson/parts/story-card';
import { ToggleSceneCard } from '@/components/mobile-lesson/parts/toggle-scene-card';
import { GraphCard } from '@/components/graph/graph-card';
import { VoxelCard } from '@/components/voxel/voxel-card';
import type { MobileInteractive } from '@/lib/mobile-lesson/types';

/**
 * `onWorked` fires the first time the learner actually does the thing.
 *
 * The deck uses it to unlock Continue, so a card with an interaction on it cannot be skipped past
 * before the interaction has happened. That is the same contract the teaching slide already has
 * with its dwell timer, kept so the pacing of a lesson does not change between step types.
 */
export function DeckInteractive({ spec, onWorked }: { spec: MobileInteractive; onWorked: () => void }) {
  if (spec.kind === 'build') return <BuildupCard spec={spec} onWorked={onWorked} />;
  /*
   * The native-lesson cards (src/lib/native-lessons), which only hand-written native lessons use.
   * Without these lines the card renders null and CardDeck keeps Got it locked forever, which is
   * why scripts/native-lesson-pin.mjs checks this file for one line per kind a native lesson uses.
   */
  if (spec.kind === 'story') return <StoryCard spec={spec} onWorked={onWorked} />;
  if (spec.kind === 'toggle') return <ToggleSceneCard spec={spec} onWorked={onWorked} />;
  if (spec.kind === 'ledger') return <GrowthLedgerCard spec={spec} onWorked={onWorked} />;
  // The voxel pieces, run by Atlas (lib/voxel-native/spec.ts).
  if (spec.kind === 'voxel') return <VoxelCard key={spec.piece} spec={spec} onWorked={onWorked} />;
  // The website's own graph, and a sum to work out.
  if (spec.kind === 'graph') return <GraphCard spec={spec} onWorked={onWorked} />;
  if (spec.kind === 'answer') return <AnswerCard spec={spec} onWorked={onWorked} />;
  /*
   * Unreachable while every member of MobileInteractive has a line above, and deliberately not a
   * throw. If a kind is added and someone forgets this switch, a learner should get a card that is
   * merely bare rather than a crashed lesson, and scripts/mobile-deck-audit.mjs reports the
   * interactive kind counts so the omission is visible before it ships.
   */
  return null;
}

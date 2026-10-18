/**
 * One plain lesson's app-only build-up fixes, in its own module (fixes/<prefix><num>.ts), so many
 * lessons can be fixed in parallel without two writers editing one table. fixes/index.ts lists them;
 * question-fixes.ts and overrides.ts read the merged tables.
 *
 * WHY (owner, 2026-10-15): the plain lessons between the story lessons must "build on each other, not
 * just throw concepts at them", fixed in the app only. A plain lesson that re-teaches an earlier idea
 * from scratch gets its deck rewritten to recall it in a line and go further (`decks`); a question that
 * tests something not taught yet, or matches a definition shown seconds earlier, gets rewritten
 * (`questions`, `challenge`). Every entry is keyed to the exact source text, so a web re-sync turns it
 * off instead of letting it describe a question or deck that moved (see question-fixes.ts, overrides.ts).
 *
 * Relative imports so the pins load it under plain node.
 */
import type { DeckOverride } from '../overrides';
import type { QuestionFix } from '../question-fixes';

export interface LessonFixes {
  /** `course:num`, e.g. 'investing-fundamentals:3'. */
  key: `${string}:${number}`;
  /** One line: what the audit found and what these fixes restore. */
  summary: string;
  /** Keyed `course:lesson:stepIndex` (raw authored index). */
  questions?: Record<string, QuestionFix>;
  /** Keyed `course:lesson:c<index>`. */
  challenge?: Record<string, QuestionFix>;
  /** Keyed by the deck's sourceId, `course:lesson:index:fingerprint` (stepId), as overrides.ts is. */
  decks?: Record<string, DeckOverride>;
}

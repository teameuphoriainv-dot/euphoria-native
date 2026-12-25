import type { AtlasLessonContext } from '@/lib/atlas-lesson-context';

export function lessonAtlasContextKey(context: AtlasLessonContext): string {
  return `${context.courseId}:${String(context.lessonNumber)}:${String(context.step.index)}`;
}

export function lessonAtlasModes(context: AtlasLessonContext): string[] {
  return [
    'Give me a hint',
    'Explain differently',
    ...(context.attempt.attempted && context.attempt.wasCorrect === false ? ['Why was I wrong?'] : []),
    'Go deeper',
  ];
}

/** Screens with nothing to answer. A hint makes no sense there, and the bubble sat on the deck's Back button. */
const READING = new Set(['mobileDeck', 'hookOpener', 'concept', 'keyTermsCards', 'teachingSlide']);

export function lessonAtlasProactivePrompt(context: AtlasLessonContext): string | null {
  if (context.attempt.attempted && context.attempt.wasCorrect === false) {
    return 'Want to know why that one was tricky?';
  }
  // On a card the space beside him is the Back button's, and the greeting sat on it for 7 seconds.
  if (context.step.index === 0) return context.step.type === 'mobileDeck' ? null : 'Stuck on anything? Tap me.';
  if (context.recentMistakes.length >= 2 && !READING.has(context.step.type)) return 'That was a tough run. Want a hint on this one?';
  return null;
}

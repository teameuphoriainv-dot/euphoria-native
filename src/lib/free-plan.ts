/**
 * ONE NEW LESSON A DAY, as plain functions. Its own file, with no imports, so a script can run the
 * rule itself (scripts/free-plan-regression.mjs): entitlement.ts pulls in the store and React.
 *
 * KEEP THIS FILE ERASABLE-SYNTAX-ONLY. Node strips the types rather than compiling them.
 */

/** What the rule below adds up to, for screens that have to say it. */
export const FREE_LESSONS_A_DAY = 1;

export type FreePlanState = {
  isPro: boolean;
  /** Local day key on which the day's free lesson was finished, or '' for never. */
  freeLessonDay: string;
  completedLessons: readonly string[];
  /** Lessons a teacher set and that are still to do. */
  classworkLessons: readonly string[];
};

/** `today` is the student's own day (lib/day-keys.ts), never a UTC one. */
export const freeLessonUsed = (s: Pick<FreePlanState, 'isPro' | 'freeLessonDay'>, today: string) =>
  !s.isPro && s.freeLessonDay === today;

/** May this lesson be opened now? Leave `lesson` out to ask about some new lesson. */
export function lessonOpen(s: FreePlanState, today: string, lesson?: string): boolean {
  if (!freeLessonUsed(s, today)) return true;
  return lesson !== undefined && (s.completedLessons.includes(lesson) || s.classworkLessons.includes(lesson));
}

/** What finishing a NEW lesson does to the day. Classwork is the teacher's pick, not the free one. */
export const freeLessonDayAfter = (
  s: Pick<FreePlanState, 'freeLessonDay' | 'classworkLessons'>,
  lesson: string,
  today: string,
) => (s.classworkLessons.includes(lesson) ? s.freeLessonDay : today);

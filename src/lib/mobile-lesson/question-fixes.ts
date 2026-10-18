/**
 * Hand-written fixes for synced questions, IN THE APP ONLY: a quiz, microCheck, trueFalse or
 * scenario step, or a mastery-challenge question, whose wording breaks the lesson's build-up.
 *
 * WHY THIS EXISTS (owner, 2026-10-15): "make sure that the questions that you're asking them make
 * sense and they actually build up knowledge throughout. It should be building on each other, not just
 * throwing concepts at them." He chose to fix the plain (non-story) lessons' questions in the app and
 * leave the website as it is for now, the same split as the native IF1 rewrite. A native lesson
 * replaces a whole lesson; most plain lessons need two or three questions changed, not a rewrite, so
 * this table patches single questions and leaves every other screen derived as before.
 *
 * WHAT A FIX MAY DO. Replace a question's own fields (prompt, options, correct index, explanations,
 * statements, vocab `ask` lines, sort items): a question that tests something not taught yet, that is
 * answered by matching the definition shown seconds earlier, that has two defensible answers, whose
 * right option is the only long one, or whose sort items print their own order. A fix may not add a
 * fact the course does not teach, and it is written for the phone, so the question shortener does
 * not run over it (it would cut what was just written).
 *
 * WHY THE FINGERPRINT. `src/lib/curriculum/**` is regenerated from the web repo, and stepId's own
 * fingerprint does not cover a quiz's text (it reads titles and paragraphs), so a re-synced question
 * would keep the same id. Each fix records questionFingerprint() of the RAW authored question at
 * review time; when the web question changes, the fix stops applying (the synced question shows) and
 * scripts/question-fixes-pin.mjs fails, printing the new value, so the fix is re-reviewed rather than
 * left answering a question that moved. The same degrade-to-synced rule as overrides.ts and
 * native-lessons.
 *
 * Relative imports so the pins load it under plain node.
 */
import type { ChallengeQuestion, LessonStep } from '../curriculum/types';
import { LESSON_FIXES } from './fixes/index';
import { fnv1a } from './stepId';

/**
 * The fields a fix replaces on the step, shallowly (a replaced array is replaced whole). The authored
 * field names of the step's own type: `question` / `options` / `correct` / `explanation` on a quiz,
 * `statements` on a trueFalse, `terms` (each may carry `ask`, the situation question VocabTerm reads)
 * on keyTermsCards, `items` on a dragSort, `pairs` on a match. `type` can never change.
 */
export type QuestionPatch = Record<string, unknown> & { type?: never };

export interface QuestionFix {
  /** questionFingerprint() of the RAW authored step (or challenge question) this fix was written against. */
  fingerprint: string;
  /** The audit finding in one line: what broke the build-up, and why this wording fixes it. */
  why: string;
  patch: QuestionPatch;
}

/**
 * The step types a fix may target: every kind the 2026-10-15 audit flagged. Teaching steps (decks)
 * go through `decks` in the lesson's fix module (overrides.ts) or a native lesson.
 */
export const FIXABLE_TYPES = new Set([
  'quiz', 'microCheck', 'trueFalse', 'scenario', 'keyTermsCards', 'dragSort', 'slider', 'match', 'matchingPairs',
  'buildIt', 'fillBlank', 'tapReveal',
  // The opener's fact and promise: IF10's contradicted IF8 for the same inputs ($1.2M vs $3.16M), and
  // a lesson that builds on an earlier one should say so on its first screen.
  'hookOpener',
]);

/** A hash of the authored JSON exactly as synced, so any edit the web makes to the question changes it. */
export function questionFingerprint(x: unknown): string {
  return fnv1a(JSON.stringify(x));
}

/**
 * Synced questions, keyed `course:lesson:stepIndex` (the index into the RAW authored steps, the same
 * position stepId counts in), merged from each lesson's own module in fixes/ (fixes/types.ts says why
 * they are split). Filled from the 2026-10-15 progression audit, one course at a time.
 */
export const QUESTION_FIXES: Readonly<Record<string, QuestionFix>> = Object.assign({}, ...LESSON_FIXES.map((f) => f.questions ?? {}));

/** Mastery-challenge questions, keyed `course:lesson:c<index>`. */
export const CHALLENGE_FIXES: Readonly<Record<string, QuestionFix>> = Object.assign({}, ...LESSON_FIXES.map((f) => f.challenge ?? {}));

export const stepFixKey = (courseId: string, lessonNum: number, index: number) => `${courseId}:${String(lessonNum)}:${String(index)}`;
export const challengeFixKey = (courseId: string, lessonNum: number, index: number) => `${courseId}:${String(lessonNum)}:c${String(index)}`;

/** The step with its fix applied, or null when no fix applies (no entry, a moved source, an unfixable type). */
export function fixedStep(courseId: string, lessonNum: number, index: number, step: LessonStep): LessonStep | null {
  const fix = QUESTION_FIXES[stepFixKey(courseId, lessonNum, index)];
  if (!fix) return null;
  const type = (step as { type?: string }).type ?? '';
  if (!FIXABLE_TYPES.has(type) || questionFingerprint(step) !== fix.fingerprint) return null;
  return { ...step, ...fix.patch } as LessonStep;
}

/** The challenge with every applicable fix in place; the same array when none applies. */
export function fixedChallenge(courseId: string, lessonNum: number, challenge: ChallengeQuestion[]): ChallengeQuestion[] {
  let changed = false;
  const out = challenge.map((q, i) => {
    const fix = CHALLENGE_FIXES[challengeFixKey(courseId, lessonNum, i)];
    if (!fix || questionFingerprint(q) !== fix.fingerprint) return q;
    changed = true;
    return { ...q, ...fix.patch } as ChallengeQuestion;
  });
  return changed ? out : challenge;
}

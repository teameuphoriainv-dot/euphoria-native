/**
 * Every plain lesson's fix module (fixes/types.ts). One line per lesson, added when that lesson's
 * fixes pass scripts/question-fixes-pin.mjs. Static imports: the fixes are a few kilobytes of text
 * and the wrapped loader needs them synchronously while it derives a lesson.
 */
import type { LessonFixes } from './types';

/*
 * Investing Fundamentals, the plain lessons between the story lessons (2026-10-15 build-up pass: each
 * recalls the earlier idea it builds on, stops re-teaching it, and asks only what was taught). IF5 left
 * this list on 2026-10-18: it is now a short native lesson (native-lessons/if5.ts) that replaces the
 * whole lesson (owner approved the short-lesson pilot 2026-10-18; its old fix module was deleted).
 * Lessons 7, 9, 11, 12, 14, 15, 17, 18, 20, 21, 23 and 24 left it on 2026-10-21 the same way (owner: "Yes, do
 * the other 12"), and lessons 2 and 3 followed the same day (owner: "Yes, rebuild them"). Every Investing
 * Fundamentals lesson is now native, so the list is empty. The machinery stays for the next course's plain
 * lessons: scripts/question-fixes-pin.mjs checks whatever is listed here, and an empty list is a clean pass.
 */
export const LESSON_FIXES: readonly LessonFixes[] = [];

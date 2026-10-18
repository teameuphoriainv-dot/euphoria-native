/**
 * Every plain lesson's fix module (fixes/types.ts). One line per lesson, added when that lesson's
 * fixes pass scripts/question-fixes-pin.mjs. Static imports: the fixes are a few kilobytes of text
 * and the wrapped loader needs them synchronously while it derives a lesson.
 */
import type { LessonFixes } from './types';
import { fixes as if2 } from './if2';
import { fixes as if3 } from './if3';
import { fixes as if7 } from './if7';
import { fixes as if9 } from './if9';
import { fixes as if11 } from './if11';
import { fixes as if12 } from './if12';
import { fixes as if14 } from './if14';
import { fixes as if15 } from './if15';
import { fixes as if17 } from './if17';
import { fixes as if18 } from './if18';
import { fixes as if20 } from './if20';
import { fixes as if21 } from './if21';
import { fixes as if23 } from './if23';
import { fixes as if24 } from './if24';

/*
 * Investing Fundamentals, the plain lessons between the story lessons (2026-10-15 build-up pass: each
 * recalls the earlier idea it builds on, stops re-teaching it, and asks only what was taught). IF5 left
 * this list on 2026-10-18: it is now a short native lesson (native-lessons/if5.ts) that replaces the
 * whole lesson (owner approved the short-lesson pilot 2026-10-18; its old fix module was deleted).
 */
export const LESSON_FIXES: readonly LessonFixes[] = [
  if2, if3, if7, if9, if11, if12, if14, if15, if17, if18, if20, if21, if23, if24,
];

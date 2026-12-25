/**
 * WHO MAY OPEN WHAT. One module, one rule, so no screen writes its own.
 *
 * ── THE FREE PLAN (owner, 2026-12-24: "remove the hard paywall, one free lesson a day, and adapt
 * the entire app to that") ──────────────────────────────────────────────────────────────────────
 * There used to be three days of everything and then a wall. Now nothing ever closes:
 *
 *   free  one NEW lesson every calendar day, for as long as they like. Guides, news, games and
 *         paper trading are open with no limit.
 *   pro   as many lessons as they want, unlimited Atlas questions, unlimited hearts.
 *
 * What never uses up the day's free lesson: replaying a finished lesson, finishing one that is
 * already open, and a lesson a teacher set as classwork (the website exempts those too, in
 * euphoriaweb src/features/pathway/dailyLimit.ts).
 *
 * TWO CAPS SURVIVE from before, and neither is new:
 *   - `atlas`    a real cost per message to us, so it is the one thing metered for good.
 *   - `options`  a DATA limit that binds Pro users equally: there is no options provider.
 *
 * A free trial can still exist, but only as Apple's own introductory offer on the subscription. The
 * paywall reads it from the store; nothing here counts days any more.
 */
import { useMemo } from 'react';

import { useDayKey } from '@/hooks/use-day-key';

import { dayKey } from './day-keys';
import { freeLessonUsed, lessonOpen } from './free-plan';
import { FREE_ATLAS_MESSAGES, PRO_DERIVATIVE_PREVIEW, useApp, type AppState } from './store';

export type Tier = 'free' | 'pro';

/** Everything a gate can still refuse. Guides, trading and prices left this list with the trial. */
export type Feature = 'lesson' | 'atlas' | 'options';

/**
 * Why a feature was refused. The gate sheet says something different for each, which is the point
 * of returning this instead of a boolean: "your next one opens tomorrow" and "you have used your
 * ten questions" are different facts, and "Upgrade to Pro" is neither.
 */
export type Refusal =
  | { ok: true }
  | { ok: false; reason: 'daily-lesson' }
  /** The student's own teacher closed it. Money does not open it, so nothing may offer Pro here. */
  | { ok: false; reason: 'closed-by-teacher' }
  | { ok: false; reason: 'count-limit'; feature: Feature; used: number; limit: number };

/** Exactly what the rule reads, so a screen can hand over primitives instead of the whole store. */
export type EntitlementState = Pick<
  AppState,
  'isPro' | 'freeLessonDay' | 'completedLessons' | 'classworkLessons' | 'closedLessons' | 'atlasAsked' | 'derivativeTrades'
>;

export const tier = (s: Pick<AppState, 'isPro'>): Tier => (s.isPro ? 'pro' : 'free');

export { freeLessonUsed };

/**
 * The one question. For a lesson, pass its `lessonKey`: a finished one and a classwork one are
 * always open. Without a key the answer is about "some new lesson", which is what a button that
 * starts the next lesson wants to know.
 */
export function entitled(s: EntitlementState, f: Feature, lesson?: string, today = dayKey()): Refusal {
  if (f === 'options') {
    return s.derivativeTrades < PRO_DERIVATIVE_PREVIEW
      ? { ok: true }
      : { ok: false, reason: 'count-limit', feature: f, used: s.derivativeTrades, limit: PRO_DERIVATIVE_PREVIEW };
  }
  if (f === 'lesson' && lesson !== undefined && s.closedLessons.includes(lesson)) return { ok: false, reason: 'closed-by-teacher' };
  if (s.isPro) return { ok: true };
  if (f === 'atlas') {
    return s.atlasAsked < FREE_ATLAS_MESSAGES
      ? { ok: true }
      : { ok: false, reason: 'count-limit', feature: f, used: s.atlasAsked, limit: FREE_ATLAS_MESSAGES };
  }
  return lessonOpen(s, today, lesson) ? { ok: true } : { ok: false, reason: 'daily-lesson' };
}

/**
 * Hook forms. Each selects PRIMITIVES (or arrays the store owns) and never `entitled()` itself: that
 * returns a new object every call, so zustand would see a change on every render and loop until
 * React throws "Maximum update depth exceeded". That shipped once and took down the Learn tab.
 *
 * For the answer at the moment of a tap, call `entitled(useApp.getState(), ...)` in the handler.
 */
export const useTier = () => useApp(tier);
export const useFreeLessonUsed = () => {
  const today = useDayKey();
  return useApp((s) => freeLessonUsed(s, today));
};

export const useEntitlement = (f: Feature, lesson?: string): Refusal => {
  const isPro = useApp((s) => s.isPro);
  const freeLessonDay = useApp((s) => s.freeLessonDay);
  const completedLessons = useApp((s) => s.completedLessons);
  const classworkLessons = useApp((s) => s.classworkLessons);
  const closedLessons = useApp((s) => s.closedLessons);
  const atlasAsked = useApp((s) => s.atlasAsked);
  const derivativeTrades = useApp((s) => s.derivativeTrades);
  const today = useDayKey();
  return useMemo(
    () => entitled({ isPro, freeLessonDay, completedLessons, classworkLessons, closedLessons, atlasAsked, derivativeTrades }, f, lesson, today),
    [isPro, freeLessonDay, completedLessons, classworkLessons, closedLessons, atlasAsked, derivativeTrades, f, lesson, today],
  );
};

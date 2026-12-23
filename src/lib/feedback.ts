/**
 * ONE VOCABULARY FOR LEARNING EVENTS. Each event always feels and sounds the same, on the same
 * beat, wherever it fires -- the consistency Duolingo's feel rests on. Heavy haptics are kept for
 * earned moments so they keep their meaning. Motion stays with the component (it owns layout and
 * its reduced-motion outcome); this owns haptic + sound. Both respect the Settings switches.
 */
import { fireCorrectBurst } from './celebrate';
import * as Haptics from './haptics';
import { playSfx, warmSfx, type Sfx } from './sfx';

type Haptic = 'success' | 'error' | 'warning' | 'light' | 'medium' | 'selection' | 'softBuzz';

const EVENTS = {
  /* A right answer (owner, 2026-09-28): the web app's confetti, the web app's chime, and a soft
     buzz rather than the Success notification's sharp double tap. */
  correct: { h: 'softBuzz', s: 'correct' },
  wrong: { h: 'error', s: 'wrong' },
  /* Any plain press that is not a <SpringPressable>, which buzzes by itself. */
  tap: { h: 'light' },
  retry: { h: 'selection' },
  reveal: { h: 'light', s: 'reveal' },
  partComplete: { h: 'light' },
  /* The finish: the sound starts here, each block of the trophy lands with a tap, and Success is kept for
     Atlas bursting out of it. */
  lessonComplete: { s: 'complete' },
  trophyLand: { h: 'light' },
  trophyPop: { h: 'success' },
  /* A piece put where it belongs, and a slider moving one step. */
  place: { h: 'light', s: 'place' },
  slide: { h: 'selection', s: 'tick' },
  combo: { h: 'medium', s: 'correct' },
  reward: { h: 'success', s: 'reveal' },
  purchase: { h: 'success', s: 'purchase' },
  lockedTap: { h: 'warning' },
} as const satisfies Record<string, { h?: Haptic; s?: Sfx }>;

export type FeedbackEvent = keyof typeof EVENTS;

function haptic(h: Haptic) {
  switch (h) {
    case 'success': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    case 'error': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    case 'warning': return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    case 'light': return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    case 'medium': return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    case 'selection': return Haptics.selectionAsync();
    // Two soft impacts 70ms apart read as one short, soft buzz; a single Soft impact is a thud.
    case 'softBuzz':
      setTimeout(() => void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => undefined), 70);
      return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft);
  }
}

/** Events that earn the confetti burst: every right answer, including the combo chime. */
const CONFETTI: ReadonlySet<FeedbackEvent> = new Set(['correct', 'combo']);

/** `rate` pitch-steps the sound (the combo chime climbs with the run). */
export function feedback(event: FeedbackEvent, opts?: { rate?: number }): void {
  const e: { h?: Haptic; s?: Sfx } = EVENTS[event];
  if (e.h) void haptic(e.h).catch(() => undefined);
  if (e.s) playSfx(e.s, opts);
  if (CONFETTI.has(event)) fireCorrectBurst();
}

/** Create the lesson's players up front so the first Check is not the one that loads audio. */
export const warmLesson = () => warmSfx(['correct', 'wrong', 'complete', 'place', 'tick']);

let slid = 0;
/** A slider step, at most 16 a second: any faster and the taps run together into a buzz. */
export function slideTick(): void {
  const now = Date.now();
  if (now - slid < 60) return;
  slid = now;
  feedback('slide');
}

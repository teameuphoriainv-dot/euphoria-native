/**
 * Clickthrough timing: the measured constants the build-up clip and the story cards share, and the
 * pure math on them. One file so they run at one tempo and read as one family.
 *
 * WHERE THE NUMBERS COME FROM (research2/design.md section 2.0, frames in research2/frames/). The
 * first tempo was measured off Brilliant: 280ms per element, 450ms gaps, 1.5s beats, 2.5s builds.
 * On device the diagrams were over in one to three seconds, before a teen had followed them, so
 * the owner ruled (2026-09-24) that the learn-part visuals run longer. Every diagram motion below
 * now runs at CLIP_TEMPO (2x) the measured value, keeping the measured ratios between them.
 * The check bar (BAR_IN, XP_AFTER) keeps the measured speed: feedback on a tap must feel instant
 * however slowly a diagram draws.
 *   DRAW 560: one element drawing in, `Duration.base` x CLIP_TEMPO.
 *   GAP 700: the pause after a beat's motion before autoplay moves on.
 *   BEAT_MAX 3500: the longest one beat's motion may run. Past that a stepper reads as a video
 *     the learner is waiting on rather than a picture they are driving.
 *   BAR_IN 180, XP_AFTER 450: the check bar slides up in 180ms and the XP chip lands 450ms later
 *     as its own beat (brilliant/hi/correct_01.jpg).
 *   BUILD_MAX 5000: the whole self-assembling diagram, Hilbert's budget at CLIP_TEMPO.
 *
 * WHY THE VALUES ARE LITERALS AND NOT IMPORTED FROM shared/motion/tokens.ts. That file imports
 * Reanimated's Easing, and the clip pins import this file under plain node
 * (scripts/ts-resolve-hooks.mjs), where Reanimated cannot load. pixel-stage.tsx, which can import
 * both, throws in development if DRAW_MS ever differs from Duration.base x CLIP_TEMPO.
 */
import { READ_MS_PER_CHAR } from '../parts/scene';
import type { AtlasReaction, ClipBeat } from './types';

/** One diagram cell. Every clip rect is a whole number of these, so pixel edges land on whole points. */
export const CELL_PT = 4;

/** How much slower than the measured Brilliant tempo a clip diagram draws. */
export const CLIP_TEMPO = 2;
export const DRAW_MS = 560;
export const GAP_MS = 700;
export const BEAT_MAX_MS = 3500;
export const BAR_IN_MS = 180;
export const XP_AFTER_MS = 450;

/** A tally's marks stamp in left to right this far apart. */
export const STAMP_STAGGER_MS = 90;

/** Build-up: a connector grows, then the node fills; piece k starts at k x BUILD_STEP_MS. */
export const BUILD_CONNECTOR_MS = 400;
export const BUILD_FILL_MS = DRAW_MS;
export const BUILD_STEP_MS = DRAW_MS + 340;
export const BUILD_MAX_PIECES = 5;
export const BUILD_MAX_MS = 5000;

/** When piece k of a build starts. Piece 0 has no connector to grow. */
export function buildStartMs(k: number): number {
  return k * BUILD_STEP_MS;
}

/**
 * How long a build of `n` pieces runs, end to end. The build-up pin (L3,
 * scripts/clickthrough-buildup-pin.mjs) is to assert this is at most BUILD_MAX_MS for
 * BUILD_MAX_PIECES; raising the cap to 7 makes it 6,360ms and that assertion fails,
 * which is the point of computing it here rather than in the card.
 */
export function buildTotalMs(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return BUILD_FILL_MS;
  return buildStartMs(n - 1) + BUILD_CONNECTOR_MS + BUILD_FILL_MS;
}

/** A beat's motion, clamped to BEAT_MAX_MS so one slow beat cannot turn a stepper into a video. */
export function beatMotionMs(beat: ClipBeat): number {
  return Math.max(0, Math.min(BEAT_MAX_MS, beat.motionMs));
}

/**
 * Reading pace for a caption after its motion lands: 230 words a minute, about 261ms a word.
 * scripts/story-motion-pin.mjs holds every story beat to the same rate.
 */
export const READ_MS_PER_WORD = Math.ceil(60000 / 230);

/**
 * How long autoplay holds a beat: its motion, THEN the time to read its caption (or the gap, if the
 * caption is shorter than that). Reading time is the longer of scene.ts's per-character rate (so a
 * scene and a clip never disagree about how fast a teen reads) and READ_MS_PER_WORD.
 *
 * MOTION FIRST, READING AFTER (2026-10-15). This used to be max(motion + gap, reading), which counted
 * reading from the beat's START, so a beat's own motion ate its reading time: IF1's third story beat
 * (2.4s of calendar pages) left its 13-word caption 0.7s on screen once the picture settled
 * (story-motion-pin). A learner watching a picture move is not reading the words under it.
 */
export function beatHoldMs(beat: ClipBeat): number {
  const words = beat.caption.split(/\s+/).filter(Boolean).length;
  const reading = Math.max(READ_MS_PER_CHAR * beat.caption.length, READ_MS_PER_WORD * words);
  return beatMotionMs(beat) + Math.max(GAP_MS, reading);
}

/** The Atlas reaction for beat `k` of `total`: the author's, or point, and celebrate on the last. */
export function reactionFor(beat: ClipBeat, k: number, total: number): AtlasReaction {
  if (beat.reaction) return beat.reaction;
  return k >= total - 1 ? 'celebrate' : 'point';
}

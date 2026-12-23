/**
 * The tempo of a story: how fast its props and captions move, how long a beat may run, and how much
 * a caption may say. Shared by the story, toggle and growth ledger cards and by the clip clock.
 *
 * The scene card these were measured for, and its scripts, went on 2026-12-23: every slide they
 * acted out was rewritten, so none of them could be built any more, and the lessons now carry their
 * own graphs and voxel pieces.
 */
export const MIN_BEATS = 3;
export const MAX_BEATS = 6;
/** One caption must fit three lines at 393pt, the same ceiling the research verifier used. */
export const CAPTION_MAX_CHARS = 125;
/**
 * Reading time per caption character during autoplay (the clip kit's timing.ts reads this too, so a
 * scene and a clip never disagree about how fast a teen reads).
 *
 * WHY THE HOLD IS NOT JUST THE MOTION. The captions run 26 to 122 characters. Held only for its
 * motion, a 122-character caption would be gone before a teen finished reading it, and autoplay
 * would be skimming the lesson for them. 50ms a character is roughly 240 words a minute.
 */
export const READ_MS_PER_CHAR = 50;

/*
 * MOTION. The first tempo was measured off the Brilliant recording (research2/brilliant-lessons.md
 * M2, M3, M7; frames in research2/frames/timing/): 280ms entrances, 400ms slides, beats capped at
 * 1.5s. On device that read as a flicker: most beats were over in one to three seconds and a teen
 * saw a prop arrive rather than watched it act. Owner ruling 2026-09-24: the learn-part visuals
 * run longer and animate more. So every value below is roughly twice the measured one. The ratios
 * between them are the measured ones, so the clip keeps Brilliant's rhythm at a calmer tempo. Literals, not imports
 * from shared/motion/tokens.ts, because the pins load this file under plain node where Reanimated
 * cannot.
 *   ACTOR_ENTER_MS 600  one element arriving, with room to rise and settle onto its mark.
 *   ACTOR_SLIDE_MS 1000 a move across the stage; the eye can follow it the whole way.
 *   ACTOR_EXIT_MS  260  leaving. Still the quickest motion on stage: an exit is not the news.
 *   CAPTION_OUT/GAP/IN  200 / 150 / 450: the words swap the way their screens do, exit, a beat of
 *                       empty, then fade in (M7, next.jpg f4-f8). Without the gap the old and new
 *                       sentence overlap for a frame and read as one garbled line.
 *   BEAT_MOTION_MAX_MS 3500  equal to the clip kit's BEAT_MAX_MS (story-motion-pin asserts it). Past
 *                       this a beat stops being a picture the learner drives and becomes a video
 *                       they wait on; Next is disabled for the whole of it.
 */
export const ACTOR_ENTER_MS = 600;
export const ACTOR_SLIDE_MS = 1000;
export const ACTOR_EXIT_MS = 260;
export const CAPTION_OUT_MS = 200;
export const CAPTION_GAP_MS = 150;
export const CAPTION_IN_MS = 450;
export const BEAT_MOTION_MAX_MS = 3500;
/**
 * After a beat's cues land, the props they moved give one small swell (up to ACCENT_SCALE and back
 * over ACCENT_MS) so the eye goes to what just changed. Each half is a monotonic timing, never a
 * spring: a prop is not a character, so it gets no overshoot (AGENTS.md).
 */
export const ACCENT_MS = 700;
export const ACCENT_SCALE = 1.08;

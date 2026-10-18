/**
 * Question scene: a still picture from the lesson's story world, drawn above a native lesson's
 * question (quiz, microCheck, trueFalse). The renderer is
 * components/mobile-lesson/parts/question-scene.tsx.
 *
 * WHY IT EXISTS (owner, 2026-10-15): "make sure all of the UI on Investing Fundamentals 1 is polished
 * into that story system". IF1's Learn screens lived in the story's world, then every check and
 * practice question dropped to text on black, so the lesson stopped being a story exactly where the
 * learner had to use it. A question scene shows the situation the question asks about (Leo's shoebox,
 * the stand on its best day), so the question reads as the next moment of the story, and a learner
 * who cannot picture "lends his city $200" sees it.
 *
 * A STILL, NOT A BEAT. The cast is drawn at rest (castRestAt), with no cue motion, so nothing on a
 * question screen competes with the question for attention and there is nothing to wait for before
 * answering. Only the frame's own ambient layers move, and they rest under Reduce Motion.
 *
 * A BAND OF ROWS, AT 3x. A whole 80 x 60 picture at 4x is 240pt tall. Even a 36-row band at 4x
 * (144pt) pushed IF1's screen 3, whose four options each take two lines, down under the lesson's
 * floating Atlas on an iPhone 17 (simulator, 2026-10-15). The people and props of every story frame
 * stand between rows 18 and 50, so that band at 3x (96pt) is the default; a scene may name its own.
 *
 * NEVER PIXEL ATLAS. The lesson's floating Atlas is visible on question screens, and one mascot per
 * screen is pinned (CONSTITUTION 5.6). scripts/native-lesson-pin.mjs refuses an Atlas actor here.
 *
 * Pure: no React Native imports, so the pins load it under node.
 */
import type { StoryCue, StoryLabel } from './story';

export interface QuestionScene {
  /** Key in STORY_ART_LOADERS ('if1'). */
  artKey: string;
  /**
   * Id in StoryArt.frames, or an id in StoryArt.stills (a finished picture with its actors stamped in,
   * the ones the term and takeaway cards draw); a still draws no `cast` or `labels`.
   */
  frame: string;
  /** Drawn at rest: each cue's end state, so `instant` is implied. Frames only. */
  cast?: StoryCue[];
  labels?: StoryLabel[];
  /** Scene rows shown, [top, bottom). Default QUESTION_BAND. */
  band?: readonly [number, number];
  /** At most 160: the picture in words, the VoiceOver label. */
  a11y: string;
}

/** Rows 18 to 50: where every story frame's people, props and floor line sit. */
export const QUESTION_BAND: readonly [number, number] = [18, 50];

/** Largest scale for a question scene: 3x, the size the term stills drew at before 2026-10-15 (see the band note). */
export const QUESTION_SCENE_MAX_SCALE = 3;

/** The band a scene draws, clamped to the canvas and never empty. */
export function bandOf(scene: Pick<QuestionScene, 'band'>, height = 60): [number, number] {
  const [a, b] = scene.band ?? QUESTION_BAND;
  const top = Math.max(0, Math.min(height - 1, Math.round(a)));
  const bottom = Math.max(top + 1, Math.min(height, Math.round(b)));
  return [top, bottom];
}

/** Every cue as already placed: a question scene never plays its cast's motion. */
export function restingCast(cast: readonly StoryCue[] | undefined): StoryCue[] {
  return (cast ?? []).map((c) => (c.instant ? c : { ...c, instant: true }));
}

/** What scene-fit measures on a question screen, in points. */
export interface SceneFitMeasure {
  /** The question ScrollView's own height. */
  view: number;
  /** Its content height, footer clearance included, with the still drawn at `sceneScale`. */
  content: number;
  /** The still's drawn height. */
  sceneH: number;
  sceneScale: number;
}

/**
 * The scale a question's still draws at on this screen. NEVER HIDDEN (owner, 2026-10-18: "rather keep
 * pics ... cut the dialogue"): the native lessons' words are cut so every question fits with its
 * picture at full scale on a 402pt-wide iPhone 17. On a shorter phone, where a question still runs
 * long, a still without labels drops to 2x to give the answers room; a labelled one keeps its scale
 * (pills are sized in points and story-motion-pin plays them at 3x only, so a smaller labelled picture
 * could overlap) and the question scrolls. Pure, so story-cards-pin checks it on fixtures.
 */
export function fitSceneScale(m: SceneFitMeasure, canShrink: boolean): number {
  if (m.content <= m.view + 1) return m.sceneScale;
  return canShrink && m.sceneScale > 2 ? 2 : m.sceneScale;
}

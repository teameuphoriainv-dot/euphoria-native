/**
 * The data an Atlas clip card renders. One kind is left, the build-up; its clock and controls
 * (clickthrough/pixel-stage.tsx) are shared with the story cards.
 *
 * THE RULE EVERY FIELD OBEYS (CONSTITUTION 3.1). Each string a learner reads is authored text, copied
 * by a builder that returns null when it cannot find it. `weight` only sizes a tier and is never
 * printed.
 *
 * Type-only on purpose: pins import builders under plain node (scripts/ts-resolve-hooks.mjs), so
 * nothing in this file may pull in React Native.
 */

/** The diagram assembles itself in authored order, then each piece explains itself on tap. */
export type BuildPiece = {
  label: string;
  tag?: string;
  caption: string;
  /** Stack tier height from the authored `percent`. Authored segment colours are dropped (CONSTITUTION 5.8). */
  weight?: number;
};
export type BuildSpec = {
  kind: 'build';
  title: string;
  mode: 'flow' | 'stack';
  /** 2 to 5 pieces; a longer visual returns null so the build stays inside BUILD_MAX_MS. */
  pieces: BuildPiece[];
  footer?: string;
};

/**
 * How the small Atlas beside a clip reacts on a beat. Mapped onto expressions and one-shot moves
 * the existing <Atlas> already has (pixel-stage.tsx AtlasCue); no new art.
 *   point: looks at the diagram while something new is drawn.
 *   nod: acknowledges a beat the learner moved on by hand.
 *   celebrate: the last beat, once.
 */
export type AtlasReaction = 'point' | 'nod' | 'celebrate';

/** One beat as the shared timeline sees it. Cards map their own items onto this. */
export type ClipBeat = {
  /** Read by VoiceOver on arrival and used for the autoplay reading hold. */
  caption: string;
  /** How long this beat's motion runs. Clamped to BEAT_MAX_MS by the timeline. */
  motionMs: number;
  /** Omitted: the timeline picks point for inner beats and celebrate for the last. */
  reaction?: AtlasReaction;
};

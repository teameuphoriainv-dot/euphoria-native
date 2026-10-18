/**
 * StoryVignette: feathers a story picture's four edges into the lesson background, so the scene reads
 * as a window into the lesson's world instead of a box laid on top of it.
 *
 * WHY IT EXISTS (owner, 2026-10-15): the stories should "blend better in the screen rather than just
 * like a square floating". Before this, every story picture (story card, toggle card, term and idea
 * stills) sat in a bordered, card-coloured rectangle. The night frames already fade to near black at
 * their sky and ground, so dissolving the outer few pixels into the background is enough to lose the
 * rectangle without losing any of the picture.
 *
 * A REAL ALPHA FADE, NOT A PAINTED ONE. The lesson background is not one flat colour (a starfield, the
 * course backdrop band, the warm glow at the top), so a gradient painted in LessonColors.background
 * would show as a dark smear wherever it crossed a star. Two MaskedViews multiply instead: the outer
 * fades the left and right edges, the inner fades the top and bottom, so a corner is the product of
 * both and never a hard notch where two painted bands overlap.
 *
 * WHAT MAY SIT IN THE FEATHER. Only atmosphere: sky, wall, ground. STORY_FEATHER_PX (parts/story.ts,
 * so the node pins read the same number) is the width of the fade in SCENE pixels;
 * scripts/story-motion-pin.mjs keeps every resting actor and label at least that far inside every
 * edge, because anything there is drawn at reduced opacity.
 *
 * STATIC. The mask never animates, so Reduce Motion needs nothing from it (CONSTITUTION 5.10).
 */
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { STORY_FEATHER_PX } from '@/lib/mobile-lesson/parts/story';

/*
 * The fade's shape, eased rather than linear: a linear ramp shows a visible "line" where it meets the
 * solid middle. Alphas are rgba strings, not hex: design-rules-pin counts hex literals (CONSTITUTION 5.8).
 */
const RAMP = ['rgba(0,0,0,0)', 'rgba(0,0,0,0.18)', 'rgba(0,0,0,0.55)', 'rgba(0,0,0,0.88)', 'rgba(0,0,0,1)'] as const;
const RAMP_AT = [0, 0.3, 0.6, 0.85, 1] as const;

/** Gradient stops for one axis: the ramp in over `f` (a 0..1 fraction of the axis), solid, the ramp out. */
function stops(f: number): { colors: [string, string, ...string[]]; locations: [number, number, ...number[]] } {
  const inC = [...RAMP];
  const outC = [...RAMP].reverse();
  const inL = RAMP_AT.map((t) => t * f);
  const outL = [...RAMP_AT].reverse().map((t) => 1 - t * f);
  const [c0, c1, ...cRest] = [...inC, ...outC];
  const [l0, l1, ...lRest] = [...inL, ...outL];
  return { colors: [c0, c1, ...cRest], locations: [l0, l1, ...lRest] };
}

export function StoryVignette({ width, height, scale, feather = STORY_FEATHER_PX, children }: {
  /** The picture's size in points. */
  width: number;
  height: number;
  /** Points per scene pixel, so the feather is the same number of art pixels at every size. */
  scale: number;
  /** Fade width in scene pixels: STORY_FEATHER_PX for the big pictures, QUESTION_FEATHER_PX for the small strips. */
  feather?: number;
  children: ReactNode;
}) {
  if (!width || !height) return <View style={{ width, height }}>{children}</View>;
  const fx = Math.min(0.2, (feather * scale) / width);
  const fy = Math.min(0.2, (feather * scale) / height);
  const h = stops(fx);
  const v = stops(fy);
  const box = { width, height };
  return (
    <MaskedView
      style={box}
      maskElement={<LinearGradient style={StyleSheet.absoluteFill} colors={h.colors} locations={h.locations} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} />}>
      <MaskedView
        style={box}
        maskElement={<LinearGradient style={StyleSheet.absoluteFill} colors={v.colors} locations={v.locations} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} />}>
        {children}
      </MaskedView>
    </MaskedView>
  );
}

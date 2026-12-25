/**
 * The opening scene of a page: one large object standing on a lit platform, with Atlas beside it
 * saying the one thing that matters right now. Home, Trade, Digest, Games and classwork share it.
 *
 * MECHANISM BORROWED (Brilliant's course page and lesson-complete screen, from the owner's
 * recording): one large object on a round platform inside a cone of light, lots of empty space, and
 * the mascot in the picture rather than beside it.
 *
 * ONE MOMENT, not ambient motion. When the page opens the object drops onto the platform, then Atlas
 * lands next to it, then he speaks. After that the scene is still, apart from Atlas's own idle.
 * Reduced Motion: everything is already in place on the first frame.
 */
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';

import { Atlas } from '@/components/atlas';
import type { AtlasExpression } from '@/components/atlas';
import { AtlasSpeech, BUBBLE_GROWTH } from '@/components/atlas-speech';
import { Pedestal } from '@/components/art/pedestal';
import { Spacing } from '@/constants/theme';
import { Duration, Spring } from '@/shared/motion/tokens';

export const SCENE_HEIGHT = 256;
/** Extra room above Atlas at the largest bubble text. The bubble grows upwards, so without it a long
 *  line covered the page title and the Back button (iPhone SE, very large text, 2026-12-24). */
const BUBBLE_ROOM = 64;
/** The object's size: draw the `object` you pass at this. */
export const SCENE_OBJECT = 148;
const FLOOR = 86;
const ATLAS = 84;
/** How far above its resting place each figure starts. */
const DROP = 56;

function useLanding(delay: number) {
  const reduced = useReducedMotion();
  const y = useSharedValue(reduced ? 0 : -DROP);
  const o = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) {
      y.set(0);
      o.set(1);
      return;
    }
    y.set(withDelay(delay, withSpring(0, Spring.bouncy)));
    o.set(withDelay(delay, withTiming(1, { duration: Duration.fast })));
  }, [reduced, delay, y, o]);
  return useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateY: y.get() }] }));
}

export function AtlasScene({
  id,
  accent,
  width,
  line,
  expression,
  object,
}: {
  /** Unique per scene on screen: the platform's gradients are looked up by name. */
  id: string;
  accent: string;
  width: number;
  line: string;
  expression: AtlasExpression;
  /** The thing on the platform, drawn at SCENE_OBJECT. */
  object: ReactNode;
}) {
  const landed = useLanding(40);
  const atlas = useLanding(220);
  const radius = Math.min(width * 0.4, 168);
  const grown = Math.min(Math.max(useWindowDimensions().fontScale, 1), BUBBLE_GROWTH) - 1;
  const height = SCENE_HEIGHT + Math.round((grown / (BUBBLE_GROWTH - 1)) * BUBBLE_ROOM);
  const mid = width / 2;
  const objectLeft = mid - 18;
  const atlasLeft = mid - radius * 0.62 - ATLAS / 2;

  return (
    <View style={{ width, height }}>
      <Pedestal id={id} accent={accent} width={width} height={height} radius={radius} floor={FLOOR}
        shadows={[{ x: objectLeft + SCENE_OBJECT / 2, y: 8, r: SCENE_OBJECT * 0.36 }, { x: atlasLeft + ATLAS / 2, y: 12, r: ATLAS * 0.34 }]} />
      <Animated.View style={[styles.figure, { left: objectLeft, bottom: FLOOR - 24 }, landed]}>{object}</Animated.View>
      <Animated.View style={[styles.figure, { left: atlasLeft, bottom: FLOOR - 16 }, atlas]}>
        <Atlas size={ATLAS} expression={expression} idle />
      </Animated.View>
      <View style={[styles.figure, { left: Spacing.three, bottom: FLOOR + ATLAS - 6 }]} pointerEvents="none">
        <AtlasSpeech key={line} text={line} delay={520} maxWidth={mid - Spacing.three - 4} maxGrowth={BUBBLE_GROWTH} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  figure: { position: 'absolute' },
});

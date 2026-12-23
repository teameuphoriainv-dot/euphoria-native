/**
 * The words under a story's picture and the line that times them, shared by the story, toggle and
 * growth ledger cards.
 *
 * Captions swap the way Brilliant's screens do: out with a small leftward drift, a beat of nothing,
 * then in (the durations are in lib/mobile-lesson/parts/scene.ts). Crossfading the two sentences
 * directly overlaps them for a frame and reads as one garbled line.
 *
 * REDUCE MOTION: captions swap in place and the progress line sits full.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { CAPTION_GAP_MS, CAPTION_IN_MS, CAPTION_OUT_MS } from '@/lib/mobile-lesson/parts/scene';
import { Ease } from '@/shared/motion/tokens';

/** The caption drifts this far left on its way out, the "few percent" of Brilliant's exit (M7). */
const CAPTION_DRIFT = 8;

/** What the stage is doing on this render: which beat, which change of it, and whether to animate. */
export type Change = { beat: number; seq: number; animate: boolean };

/**
 * The caption, swapped out / gap / in (CAPTION_OUT_MS, CAPTION_GAP_MS, CAPTION_IN_MS). A cut (Back,
 * Reduce Motion) swaps in place. `shown` only changes inside timers, so the text on screen during
 * the fade-out is still the old sentence and the new one never flashes in before its fade.
 */
export function SceneCaption({ text, change, reduced }: { text: string; change: Change; reduced: boolean }) {
  const [shown, setShown] = useState(text);
  // Guards itself as well as trusting its card, like StoryStage: the drift is motion, so a card that
  // forgets to pass `reduced` still gets a caption that swaps in place.
  const systemReduced = !!useReducedMotion();
  const animated = change.animate && !reduced && !systemReduced;
  // The clip clock mounts on beat 0 with animate true, so the first run is an arrival, not a swap.
  // Treated as a swap it showed the first caption, faded it out, and faded the same words back in.
  const arrived = useRef(false);
  const opacity = useSharedValue(animated ? 0 : 1);
  const drift = useSharedValue(0);

  useEffect(() => {
    if (!arrived.current) {
      arrived.current = true;
      if (animated) opacity.set(withTiming(1, { duration: CAPTION_IN_MS, easing: Ease.enter }));
      return;
    }
    if (!animated) {
      opacity.set(1);
      drift.set(0);
      // Keep `shown` in step for the next animated change; the render below already shows `text`.
      const sync = setTimeout(() => setShown(text), 0);
      return () => clearTimeout(sync);
    }
    opacity.set(withTiming(0, { duration: CAPTION_OUT_MS, easing: Ease.exitCurve }));
    drift.set(withTiming(-CAPTION_DRIFT, { duration: CAPTION_OUT_MS, easing: Ease.exitCurve }));
    const swap = setTimeout(() => {
      setShown(text);
      drift.set(0);
      opacity.set(withTiming(1, { duration: CAPTION_IN_MS, easing: Ease.enter }));
    }, CAPTION_OUT_MS + CAPTION_GAP_MS);
    return () => clearTimeout(swap);
    // Keyed on the change, not the text: a replay of beat 0 is a new change with the same words.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [change.seq]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.get(), transform: [{ translateX: drift.get() }] }));
  return (
    <Animated.View style={[styles.captionText, style]}>
      <ThemedText style={styles.caption}>{animated ? shown : text}</ThemedText>
    </Animated.View>
  );
}

/**
 * The per-beat progress line. While autoplay runs it fills over exactly the hold the clip clock
 * uses (beatHoldMs), linearly, because it is a timer and not data. Paused, it freezes where it is;
 * a beat reached by hand shows full; under Reduce Motion it is always full and never moves.
 */
export function ProgressLine({
  change,
  playing,
  holdMs,
  reduced,
  color,
}: {
  change: Change;
  playing: boolean;
  holdMs: number;
  reduced: boolean;
  color: string;
}) {
  const p = useSharedValue(1);
  const lastSeq = useRef(change.seq);
  useEffect(() => {
    const newBeat = lastSeq.current !== change.seq;
    lastSeq.current = change.seq;
    if (reduced) {
      p.set(1);
      return;
    }
    if (playing) {
      p.set(0);
      p.set(withTiming(1, { duration: holdMs, easing: Easing.linear }));
      return;
    }
    if (newBeat) p.set(1);
    else cancelAnimation(p);
  }, [change.seq, playing, holdMs, reduced, p]);
  const style = useAnimatedStyle(() => ({ width: `${p.get() * 100}%` }));
  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { backgroundColor: color }, style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 2, backgroundColor: LessonColors.backgroundSelected },
  fill: { height: 2 },
  captionText: { width: '100%' },
  caption: { ...LessonTypography.bodyMedium, color: LessonColors.text, textAlign: 'center' },
});

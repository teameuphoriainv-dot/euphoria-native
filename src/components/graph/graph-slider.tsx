/**
 * One slider of a lesson graph: its name and reading, a track to drag, and a minus and plus either
 * side for one exact step, so no goal ever depends on a steady finger.
 */
import { useMemo, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { ThemedText } from '@/components/themed-text';
import type { Hands } from '@/components/voxel/hands';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import type { GraphModel } from '@/lib/curriculum/types';
import { snap, stepOf } from '@/lib/graph-kit';
import { formatValue } from '@/lib/pathway/graph/compute';
import { SpringPressable } from '@/shared/motion/spring-pressable';

const KNOB = 22;
/** A tabular digit of the reading's type, a little over. */
const DIGIT = 9;

export function GraphSlider({ slider: s, index, value, hands, lit, onChange }: {
  slider: GraphModel['sliders'][number];
  index: number;
  value: number;
  hands: Hands;
  /** Atlas is pointing at this one. */
  lit: boolean;
  /** Must keep its identity, or a drag in progress loses its handlers. */
  onChange: (index: number, v: number) => void;
}) {
  const [width, setWidth] = useState(0);
  const by = (n: number) => onChange(index, snap(s, value + n * stepOf(s)));
  /*
   * A plain View with these handlers, never a Pressable: Pressable puts its own responder handlers over
   * any passed in, and the drag fell through to swipe-back and closed the lesson (interactive-graph.tsx).
   */
  const pan = useMemo(() => {
    const at = (x: number) => { if (width) onChange(index, snap(s, s.min + (Math.max(0, Math.min(width, x)) / width) * (s.max - s.min))); };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) >= 6 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderGrant: (e) => at(e.nativeEvent.locationX),
      onPanResponderMove: (e) => at(e.nativeEvent.locationX),
      onPanResponderTerminationRequest: () => false,
    });
  }, [s, index, width, onChange]);

  const reading = formatValue(value, s.unit);
  /** Room for the longest reading from the start, or the name beside it re-wraps as the number grows and the chart jumps. */
  const room = Math.max(...[s.min, s.max, s.max - stepOf(s)].map((v) => formatValue(v, s.unit).length)) * DIGIT;
  const at = `${((value - s.min) / Math.max(1e-9, s.max - s.min)) * 100}%` as const;
  const key = (n: 1 | -1, on: boolean) => (
    <SpringPressable disabled={!on} onPress={() => by(n)} accessibilityLabel={`${n > 0 ? 'More' : 'Less'}, ${s.label}`}>
      <View style={[styles.key, !on && styles.off]}>
        <View style={styles.bar} />
        {n > 0 ? <View style={[styles.bar, styles.upright]} /> : null}
      </View>
    </SpringPressable>
  );
  return (
    <View style={styles.row}>
      {key(-1, value > s.min)}
      <View
        style={styles.middle}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        {...pan.panHandlers}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={s.label}
        accessibilityValue={{ text: reading }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => by(e.nativeEvent.actionName === 'decrement' ? -1 : 1)}
      >
        <View pointerEvents="none" ref={lit ? hands.reg('focus') : undefined} collapsable={false} style={styles.words}>
          <ThemedText style={styles.name} maxFontSizeMultiplier={1.3}>{s.label}</ThemedText>
          <ThemedText style={[styles.reading, { minWidth: room }, lit && styles.lit]} maxFontSizeMultiplier={1.3}>{reading}</ThemedText>
        </View>
        <View pointerEvents="none" style={styles.track}>
          <View style={[styles.fill, { width: at }]} />
          <View ref={hands.reg(`knob:${s.key}`)} collapsable={false} style={[styles.knob, { left: at }]} />
        </View>
      </View>
      {key(1, value < s.max)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  middle: { flex: 1, minHeight: 44, justifyContent: 'center', gap: 9, paddingBottom: 7 },
  words: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 },
  name: { ...LessonTypography.small, fontSize: 13, lineHeight: 17, color: CLIP_MUTED, flexShrink: 1 },
  reading: { ...LessonTypography.smallBold, lineHeight: 18, color: LessonColors.text, textAlign: 'right', flexShrink: 0, fontVariant: ['tabular-nums'] },
  lit: { color: LessonColors.accent },
  track: { height: 6, borderRadius: Radius.track, backgroundColor: LessonColors.backgroundSelected },
  fill: { height: 6, borderRadius: Radius.track, backgroundColor: LessonColors.primary },
  knob: { position: 'absolute', top: (6 - KNOB) / 2, width: KNOB, height: KNOB, marginLeft: -KNOB / 2, borderRadius: KNOB / 2, borderWidth: 3, borderColor: LessonColors.accent, backgroundColor: LessonColors.text },
  key: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md, backgroundColor: LessonColors.backgroundSelected },
  off: { opacity: 0.4 },
  bar: { position: 'absolute', width: 14, height: 2.5, backgroundColor: LessonColors.text },
  upright: { transform: [{ rotate: '90deg' }] },
});

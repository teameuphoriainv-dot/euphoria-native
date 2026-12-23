/**
 * A lesson's bar chart: one number on each bar, its name under it. When the bars are measured against
 * one of them, a dashed outline shows how far up that one reached, so a saving is a gap you can see.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AXIS, GRID, PLAIN_BAR, STACK } from '@/components/graph/chart-parts';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { ThemedText } from '@/components/themed-text';
import type { Hands } from '@/components/voxel/hands';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import type { GraphUnit } from '@/lib/curriculum/types';
import { niceMax, tick } from '@/lib/graph-kit';
import { formatValue, type ComputedBars } from '@/lib/pathway/graph/compute';

const TOP = 24, LEFT = 46, RIGHT = 10;

export const stackColor = (j: number, count: number) => STACK[STACK.length - count + j] ?? PLAIN_BAR;

export function BarsChart({ c, yUnit, width, height, hands, focusBar, compareTo }: {
  c: ComputedBars; yUnit: GraphUnit; width: number; height: number; hands: Hands; focusBar?: number; compareTo?: number;
}) {
  const [names, setNames] = useState(34);
  const B = height - names;
  const yMax = niceMax(c.yMax);
  const tall = (v: number) => (Math.max(0, Math.min(v, yMax)) / yMax) * Math.max(0, B - TOP);
  const slot = (width - LEFT - RIGHT) / c.bars.length;
  const bw = Math.min(84, slot * 0.62);
  const other = compareTo === undefined ? undefined : c.bars[compareTo]?.total;
  return (
    <View
      ref={hands.reg('chart')} collapsable={false} style={{ width, height }}
      accessible accessibilityRole="image" accessibilityLabel={c.bars.map((b) => `${b.label}: ${formatValue(b.total, yUnit)}`).join('. ')}
    >
      {[0.5, 1].map((f) => (
        <View key={f} style={[styles.rule, { top: B - tall(yMax * f) }]}>
          <ThemedText style={styles.tick} maxFontSizeMultiplier={1}>{tick(yMax * f, yUnit)}</ThemedText>
          <View style={styles.grid} />
        </View>
      ))}
      {c.bars.map((b, i) => {
        const h = tall(b.total);
        const ghost = other !== undefined && i !== compareTo ? tall(other) : 0;
        const roomy = h > 32;
        return (
          <View key={i} pointerEvents="none" style={[styles.slot, { left: LEFT + slot * i, width: slot, height: B, opacity: focusBar !== undefined && focusBar !== i ? 0.35 : 1 }]}>
            {ghost - h > 2 ? <View style={[styles.ghost, { width: bw, height: ghost }]} /> : null}
            <View ref={focusBar === i ? hands.reg('focus') : undefined} collapsable={false} style={[styles.bar, { width: bw, height: Math.max(h, 1) }]}>
              {b.segments.map((s, j) => (
                <View key={j} style={{ height: tall(s.value), backgroundColor: b.segments.length > 1 ? stackColor(j, b.segments.length) : i === compareTo ? PLAIN_BAR : LessonColors.primary }} />
              ))}
            </View>
            <ThemedText style={[styles.value, { bottom: roomy ? h - 24 : h + 3 }]} maxFontSizeMultiplier={1}>{tick(b.total, yUnit)}</ThemedText>
          </View>
        );
      })}
      <View style={[styles.axis, { top: B }]} />
      <View style={styles.names} onLayout={(e) => setNames(Math.ceil(e.nativeEvent.layout.height))}>
        {c.bars.map((b, i) => <ThemedText key={i} style={[styles.name, focusBar === i && styles.on]} maxFontSizeMultiplier={1.2}>{b.label}</ThemedText>)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rule: { position: 'absolute', left: 0, right: RIGHT, flexDirection: 'row', alignItems: 'center', gap: 8, height: 16, marginTop: -8 },
  tick: { ...LessonTypography.small, fontSize: 11, lineHeight: 16, width: LEFT - 8, textAlign: 'right', color: CLIP_MUTED },
  grid: { flex: 1, height: 1, backgroundColor: GRID },
  slot: { position: 'absolute', top: 0, alignItems: 'center', justifyContent: 'flex-end' },
  ghost: { position: 'absolute', bottom: 0, borderWidth: 1.5, borderStyle: 'dashed', borderColor: CLIP_MUTED, borderRadius: 6 },
  // parts are listed from the axis up, so the column is turned over
  bar: { flexDirection: 'column-reverse', overflow: 'hidden', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  value: { ...LessonTypography.smallBold, lineHeight: 18, position: 'absolute', color: LessonColors.primaryForeground, textAlign: 'center' },
  axis: { position: 'absolute', left: LEFT, right: RIGHT, height: 1.5, backgroundColor: AXIS },
  names: { position: 'absolute', left: LEFT, right: RIGHT, bottom: 0, flexDirection: 'row', paddingTop: 6, paddingBottom: 6 },
  name: { ...LessonTypography.small, fontSize: 12, lineHeight: 15, flex: 1, paddingHorizontal: 3, textAlign: 'center', color: LessonColors.text },
  on: { color: LessonColors.accent },
});

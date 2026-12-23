/**
 * A lesson's line graph. Press anywhere on it: when the graph marks a slider's value, the mark jumps
 * there and follows the finger; otherwise a line shows what each curve is worth under it.
 *
 * Three numbers across and two up, no more: the figures that matter are under the chart.
 */
import { useMemo, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect, Text } from 'react-native-svg';

import { AXIS, GRID, SERIES, TICK, type Handle } from '@/components/graph/chart-parts';
import type { Hands } from '@/components/voxel/hands';
import { LessonColors } from '@/constants/lesson-design';
import { Fonts } from '@/constants/theme';
import type { GraphUnit } from '@/lib/curriculum/types';
import { niceMax, snap, tick, valueAt } from '@/lib/graph-kit';
import { formatValue, type ComputedLines } from '@/lib/pathway/graph/compute';

/** BOTTOM leaves the knob on the axis clear of the words under it. */
const TOP = 26, BOTTOM = 32, LEFT = 46, RIGHT = 18;
const CHAR = 6.4;

export function LinesChart({ c, x, yUnit, width, height, hands, focusX, note, handle, onTouch }: {
  c: ComputedLines;
  x: { label: string; unit: GraphUnit };
  yUnit: GraphUnit;
  width: number;
  height: number;
  hands: Hands;
  focusX?: number;
  note?: { x: number; text: string };
  handle?: Handle;
  onTouch: () => void;
}) {
  const [finger, setFinger] = useState<number | null>(null);
  const L = LEFT, R = width - RIGHT, T = TOP, B = height - BOTTOM;
  const yMax = niceMax(c.yMax);
  const span = c.xMax - c.xMin || 1;
  const sx = (v: number) => L + ((v - c.xMin) / span) * (R - L);
  const sy = (v: number) => B - (Math.max(0, Math.min(v, yMax)) / yMax) * (B - T);
  const inside = (v: number) => v >= c.xMin && v <= c.xMax;
  const paths = c.series.map((s) => s.points.map((q, k) => `${k ? 'L' : 'M'}${sx(q.x).toFixed(1)},${sy(q.y).toFixed(1)}`).join(''));

  // Only what stays put while a finger is down, so the drag keeps its handlers as the curves redraw.
  const { slider, index, onDrag } = handle ?? {};
  const { xMin } = c;
  const pan = useMemo(() => {
    const at = (px: number) => {
      const v = xMin + Math.max(0, Math.min(1, (px - L) / (R - L))) * span;
      setFinger(v);
      if (slider && onDrag && index !== undefined) onDrag(index, snap(slider, v));
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => { onTouch(); at(e.nativeEvent.locationX); },
      onPanResponderMove: (e) => at(e.nativeEvent.locationX),
      onPanResponderRelease: () => setFinger(null),
      onPanResponderTerminate: () => setFinger(null),
      onPanResponderTerminationRequest: () => false,
    });
  }, [xMin, span, L, R, slider, index, onDrag, onTouch]);

  const held = handle && inside(handle.value) ? handle.value : null;
  /** Where the curves are being read: at the mark, or under the finger. */
  const at = held ?? (handle ? null : finger);
  const focus = focusX !== undefined && inside(focusX) && c.series[0] ? { x: sx(focusX), y: sy(valueAt(c.series[0].points, focusX)) } : null;
  const reading = finger === null || at === null ? null : handle ? formatValue(at, x.unit) : c.series.map((s) => formatValue(valueAt(s.points, at), yUnit)).join('  ');
  const chip = (reading?.length ?? 0) * 7 + 18;
  const noteX = note && inside(note.x) ? sx(note.x) : null;
  const said = c.series.map((s) => `${s.label}: ${at === null ? `ends at ${formatValue(s.points.at(-1)?.y ?? 0, yUnit)}` : formatValue(valueAt(s.points, at), yUnit)}`).join('. ');

  return (
    <View
      ref={hands.reg('chart')}
      collapsable={false}
      style={{ width, height }}
      {...pan.panHandlers}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${at === null ? '' : `${x.label} ${formatValue(at, x.unit)}. `}${said}`}
    >
      <Svg width={width} height={height} pointerEvents="none">
        {[0.5, 1].map((f) => (
          <G key={f}>
            <Line x1={L} x2={R} y1={sy(yMax * f)} y2={sy(yMax * f)} stroke={GRID} strokeWidth={1} />
            <Text x={L - 8} y={sy(yMax * f) + 4} textAnchor="end" {...TICK}>{tick(yMax * f, yUnit)}</Text>
          </G>
        ))}
        <Line x1={L} x2={R} y1={B} y2={B} stroke={AXIS} strokeWidth={1.5} strokeLinecap="round" />
        <Text x={L} y={height - 6} textAnchor="start" {...TICK}>{tick(c.xMin, x.unit)}</Text>
        <Text x={(L + R) / 2} y={height - 6} textAnchor="middle" {...TICK}>{x.label}</Text>
        <Text x={R} y={height - 6} textAnchor="end" {...TICK}>{tick(c.xMax, x.unit)}</Text>

        {note && noteX !== null && !reading ? (
          <G>
            <Line x1={noteX} x2={noteX} y1={T - 4} y2={B} stroke={LessonColors.accent} strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" />
            <Text x={Math.min(Math.max(noteX + 6, 10), width - 10 - note.text.length * CHAR)} y={15} fontSize={11.5} fontFamily={Fonts.bold} fill={LessonColors.accent}>{note.text}</Text>
          </G>
        ) : null}

        {/* comparisons under, the main line on top */}
        {paths.map((d, i) => ({ d, i })).reverse().map(({ d, i }) => (
          <Path key={i} d={d} fill="none" stroke={SERIES[i % SERIES.length]} strokeWidth={i ? 2.5 : 3.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={c.series[i].dashed ? '8 7' : undefined} />
        ))}

        {at === null ? null : (
          <G>
            <Line x1={sx(at)} x2={sx(at)} y1={T - 4} y2={B} stroke={LessonColors.text} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="3 5" strokeLinecap="round" />
            {c.series.map((s, i) => <Circle key={i} cx={sx(at)} cy={sy(valueAt(s.points, at))} r={5} fill={LessonColors.card} stroke={SERIES[i % SERIES.length]} strokeWidth={3} />)}
          </G>
        )}
        {held === null ? null : (
          <G>
            <Circle cx={sx(held)} cy={B} r={11} fill={LessonColors.primary} stroke={LessonColors.text} strokeWidth={3} />
            <Path d={`M${sx(held) - 3},${B - 3.5} l-3,3.5 l3,3.5 M${sx(held) + 3},${B - 3.5} l3,3.5 l-3,3.5`} stroke={LessonColors.text} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        )}
        {focus ? <Circle cx={focus.x} cy={focus.y} r={11} fill="none" stroke={LessonColors.accent} strokeWidth={2.5} /> : null}
        {reading && at !== null ? (() => {
          const left = Math.min(Math.max(sx(at) - chip / 2, 6), width - 6 - chip);
          return (
            <G>
              <Rect x={left} y={1} width={chip} height={21} rx={10.5} fill={LessonColors.primary} />
              <Text x={left + chip / 2} y={16} textAnchor="middle" fontSize={12} fontFamily={Fonts.bold} fill={LessonColors.primaryForeground}>{reading}</Text>
            </G>
          );
        })() : null}
      </Svg>
      {/* what the cursor reaches for */}
      {held !== null && handle ? <View ref={hands.reg(`mark:${handle.slider.key}`)} collapsable={false} pointerEvents="none" style={[styles.spot, { left: sx(held) - 11, top: B - 11 }]} /> : null}
      {focus ? <View ref={hands.reg('focus')} collapsable={false} pointerEvents="none" style={[styles.spot, { left: focus.x - 11, top: focus.y - 11 }]} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({ spot: { position: 'absolute', width: 22, height: 22 } });

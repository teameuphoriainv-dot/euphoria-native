/**
 * Buckets that fill in order, drawn as glass jars of coins: income pours into the first jar, spills
 * into the next once it is full, and the stack in front of each is what it costs. Drag up on them to
 * pour more in and down to pour it back out. The website's VoxelJarsChart, on the app's stage.
 */
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { JAR_TAGS, type Handle } from '@/components/graph/chart-parts';
import { ThemedText } from '@/components/themed-text';
import type { Hands } from '@/components/voxel/hands';
import { VoxelStage } from '@/components/voxel/voxel-stage';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import type { GraphUnit } from '@/lib/curriculum/types';
import { pourInto, snap } from '@/lib/graph-kit';
import { formatValue, type ComputedBuckets } from '@/lib/pathway/graph/compute';
import { project, type Voxel, type VoxelCamera, type VoxelScene } from '@/lib/voxel/engine';
import { coinFill, coinHop, coinStack, glassJar, PALETTE, woodBase } from '@/lib/voxel/parts';

const SIZE: [number, number] = [320, 190];
const SPACING = 12, R = 4, LAYERS = 10, JAR_Y = 2, CZ = 6;
const jarX = (i: number) => 6 + i * SPACING;
/** How quickly the coins catch up with the slider: most of the way in a third of a second. */
const FLOW = 7;

export function JarsChart({ c, unit, width, height, hands, focusBar, handle }: { c: ComputedBuckets; unit: GraphUnit; width: number; height: number; hands: Hands; focusBar?: number; handle?: Handle }) {
  const reduced = useReducedMotion();
  const n = c.buckets.length;
  const across = n * SPACING + 2;
  const camera: VoxelCamera = useMemo(() => ({ yaw: -0.5, pitch: 0.55, unit: Math.min(5.6, 290 / (across + 8)), target: [across / 2 - 1, 8, CZ + 1] }), [across]);
  const total = c.buckets.reduce((a, b) => a + b.filled, 0);
  const state = useRef({ c, total, focusBar, reduced, now: handle?.value ?? 0 });
  useEffect(() => { state.current = { c, total, focusBar, reduced, now: handle?.value ?? 0 }; });
  const poured = useRef(total);
  const before = useRef(0);

  const scene: VoxelScene = useCallback((t) => {
    const s = state.current;
    const room = s.c.buckets.reduce((a, b) => a + b.size, 0);
    const dt = Math.min(0.1, Math.max(0, t - before.current));
    before.current = t;
    // closes on the slider without ever passing it: money that was not there is never drawn
    poured.current = s.reduced ? s.total : s.total + (poured.current - s.total) * Math.exp(-dt * FLOW);
    const flowing = s.total - poured.current > room * 0.0005;
    const full = pourInto(poured.current, s.c.buckets.map((b) => b.size));
    const filling = full.findIndex((f) => f < 0.9999);
    const now = filling < 0 ? full.length - 1 : full[filling] > 0 ? filling : Math.max(0, filling - 1);
    const most = Math.max(1, ...s.c.buckets.map((b) => b.size * b.rate).filter((_, i) => i <= now));
    const v: Voxel[] = [];
    woodBase(v, -1, -1, across + 2, 18);
    const tops = s.c.buckets.map((b, i) => {
      const dim = s.focusBar !== undefined && s.focusBar !== i ? 0.6 : 0;
      const jar = { cx: jarX(i), cz: CZ, y: JAR_Y, r: R, layers: LAYERS, tag: JAR_TAGS[i % JAR_TAGS.length], rim: i === now && full[i] > 0 ? LessonColors.accent : undefined, dim };
      const top = coinFill(v, jar, full[i]);
      glassJar(v, jar);
      const cost = full[i] * b.size * b.rate;
      coinStack(v, jarX(i), 2, CZ + R + 4, cost > 0 ? Math.max(1, Math.round((cost / most) * 6)) : 0, 2, dim);
      return top;
    });
    if (flowing) {
      const x = jarX(0);
      for (let y = 20; y <= 23; y++) for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) v.push([x + dx - 1, y, CZ + dz - 1, y === 20 ? PALETTE.wood : PALETTE.woodTop]);
      for (let k = 0; k < 4; k++) v.push([x - (k % 2), Math.round(19 - ((t * 2.2 + k / 4) % 1) * (19 - tops[0])), CZ - ((k >> 1) % 2), k % 2 ? PALETTE.goldLit : PALETTE.gold]);
      for (let i = 0; i < now; i++) if (full[i] >= 0.9999 && full[i + 1] > 0) coinHop(v, [jarX(i) + 2, JAR_Y + LAYERS + 1, CZ], [jarX(i + 1) - 1, tops[i + 1], CZ], t, 3, 5);
    }
    return { voxels: v, camera };
  }, [across, camera]);

  const { slider, index, onDrag } = handle ?? {};
  const pan = useMemo(() => {
    if (!slider || !onDrag || index === undefined) return undefined;
    let from = 0;
    // eslint-disable-next-line react-hooks/refs -- the value is read when a finger lands, never while drawing
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { from = state.current.now; },
      onPanResponderMove: (_e, g) => onDrag(index, snap(slider, from - (g.dy / height) * (slider.max - slider.min))),
      onPanResponderTerminationRequest: () => false,
    });
  }, [slider, index, onDrag, height]);

  const w = Math.min(width, (height * SIZE[0]) / SIZE[1]);
  const k = w / SIZE[0];
  const said = c.buckets.map((b) => `${Math.round(b.rate * 100)}% jar, ${b.label}: holds ${formatValue(b.filled, unit)}, tax ${formatValue(b.cost, unit)}`).join('. ');
  return (
    <View ref={hands.reg('chart')} collapsable={false} style={[styles.wrap, { width, height }]} {...pan?.panHandlers}>
      <View style={{ width: w, height: SIZE[1] * k }}>
        <VoxelStage scene={scene} size={SIZE} width={w} stamp={`${total}|${focusBar ?? ''}`} label={said} />
        {c.buckets.map((b, i) => {
          const [x, y] = project(camera, SIZE[0], SIZE[1], jarX(i) + 0.5, JAR_Y + 6, CZ + R + 2);
          return (
            <View key={i} pointerEvents="none" ref={focusBar === i ? hands.reg('focus') : undefined} collapsable={false} style={[styles.tag, { left: x * k - 20, top: y * k - 10, opacity: focusBar !== undefined && focusBar !== i ? 0.4 : 1 }]}>
              <ThemedText style={styles.rate} maxFontSizeMultiplier={1}>{Math.round(b.rate * 100)}%</ThemedText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  tag: { position: 'absolute', width: 40, height: 20, alignItems: 'center', justifyContent: 'center' },
  rate: { ...LessonTypography.smallBold, fontSize: 13, color: LessonColors.primaryForeground, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 1 },
});

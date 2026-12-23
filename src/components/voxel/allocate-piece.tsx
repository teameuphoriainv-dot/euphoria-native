/**
 * Allocate: each column of the picture holds an amount. Drag up inside a column to add and down to
 * take away, or use the minus and plus under it. A total, when there is one, stops a drag once
 * everything has been given out.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';

import { useLessonStepState } from '@/components/lesson-step-session';
import { columnAt, Figures, PieceStage, said, useEasedScene, usePlayer, useSlideTick, type PlayerProps } from '@/components/voxel/piece-kit';
import { StepRow } from '@/components/voxel/step-row';
import { money, type AllocateSpec, type Remark } from '@/lib/voxel/interactive/kit';

type Values = Record<string, number>;

export function AllocatePiece({ spec, ...player }: { spec: AllocateSpec } & PlayerProps) {
  const { hands, width } = player;
  const [values, setValues] = useLessonStepState<Values>(`voxel.${spec.id}.values`, () => Object.fromEntries(spec.buckets.map((b) => [b.id, b.start ?? 0])));
  const [touched, setTouched] = useLessonStepState<boolean>(`voxel.${spec.id}.touched`, false);
  useSlideTick(values);
  const [active, setActive] = useState<string | null>(null);
  /** The column under the finger, and what it held when the drag began. */
  const grab = useSharedValue<{ id: string; v: number } | null>(null);
  const solved = touched && spec.check(values);
  const scene = useEasedScene((t, ctx) => spec.scene(t, values, ctx), solved);
  const fmt = spec.format ?? money;

  /** `passing` is Atlas showing a move part way: it does not count as the learner touching anything. */
  const set = (id: string, raw: number, passing = false) => {
    const b = spec.buckets.find((x) => x.id === id);
    if (!b) return;
    setValues((prev) => {
      const others = Object.entries(prev).reduce((a, [k, v]) => a + (k === id ? 0 : v), 0);
      const cap = Math.min(b.max, spec.total === undefined ? b.max : spec.total - others);
      const v = Math.max(0, Math.min(cap, Math.round(raw / b.step) * b.step));
      return prev[id] === v ? prev : { ...prev, [id]: v };
    });
    if (!passing) setTouched(true);
  };
  const left = spec.total === undefined ? null : spec.total - Object.values(values).reduce((a, v) => a + v, 0);
  const hint = touched && !solved ? spec.hint?.(values) : null;
  const remark: Remark | null = solved ? { tone: 'good', text: spec.done(values), k: 'done' } : hint ? { tone: 'plain', text: hint, k: hint } : null;
  usePlayer(player, solved, remark, () => {
    // anything too high comes down first, so the total has room
    const off = spec.buckets.filter((b) => values[b.id] !== (spec.solve[b.id] ?? 0));
    const b = off.find((x) => values[x.id] > (spec.solve[x.id] ?? 0)) ?? off[0];
    if (!b) return null;
    const from = values[b.id], goal = spec.solve[b.id] ?? 0;
    return {
      from: `zone:${b.id}`, to: `zone:${b.id}`, at: [0.5, goal > from ? 0.3 : 0.72],
      spoils: true,
      carry: (k) => { setActive(b.id); set(b.id, from + (goal - from) * k, true); },
      drop: () => { set(b.id, goal); setActive(null); },
      cancel: () => { set(b.id, from, true); setActive(null); },
    };
  });

  const height = (width * spec.size[1]) / spec.size[0];
  const pan = Gesture.Pan().runOnJS(true).minDistance(2)
    .onStart((e) => {
      player.onTouch();
      const p = hands.local(e.absoluteX - e.translationX, e.absoluteY - e.translationY);
      const i = columnAt(hands, p, spec.buckets.length);
      if (i === null) return;
      const { id } = spec.buckets[i];
      grab.set({ id, v: values[id] });
      setActive(id);
    })
    .onUpdate((e) => {
      const g = grab.get();
      const b = spec.buckets.find((x) => x.id === g?.id);
      if (g && b) set(g.id, g.v - (e.translationY / (height * 0.75)) * b.max);
    })
    .onFinalize(() => { grab.set(null); setActive(null); });

  return (
    <View style={styles.wrap}>
      <GestureDetector gesture={pan}>
        <View collapsable={false}>
          <PieceStage
            id={spec.id} hands={hands} scene={scene} size={spec.size} width={width} room={player.room} stamp={JSON.stringify(values)} lit={active}
            label={`${said(spec.title)} ${spec.buckets.map((b) => `${b.label}, ${fmt(values[b.id])}`).join('. ')}.`}
            zones={spec.buckets.map((b) => ({ ...b, value: fmt(values[b.id]) }))}
          />
        </View>
      </GestureDetector>
      <View style={styles.keys}>
        {spec.buckets.map((b) => (
          <View key={b.id} style={styles.slot}>
            <StepRow
              tight name={b.label}
              less={values[b.id] > 0} more={values[b.id] < b.max && (left === null || left >= b.step)}
              onStep={(by) => { player.onTouch(); set(b.id, values[b.id] + by * b.step); }}
            />
          </View>
        ))}
      </View>
      <Figures rows={spec.summary?.(values)} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  keys: { flexDirection: 'row' },
  slot: { flex: 1, alignItems: 'center' },
});

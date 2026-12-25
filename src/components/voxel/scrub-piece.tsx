/**
 * Scrub: drag anywhere across the picture to move one value, left edge lowest, right edge highest.
 * The minus and plus under it move the same value a step at a time. Live figures are pinned onto the
 * picture, and finding the goal, when there is one, solves it.
 */
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import { useLessonStepState } from '@/components/lesson-step-session';
import { ThemedText } from '@/components/themed-text';
import { Figures, PieceStage, said, PinnedLabels, stillCtx, TONE, useEasedScene, usePlayer, useSlideTick, type PlayerProps } from '@/components/voxel/piece-kit';
import { StepRow } from '@/components/voxel/step-row';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import type { Remark, ScrubSpec } from '@/lib/voxel/interactive/kit';
import { solveScrub } from '@/lib/voxel/interactive/solve';
import { fitPicture } from '@/lib/voxel-native/crop';

export function ScrubPiece({ spec, ...player }: { spec: ScrubSpec } & PlayerProps) {
  const { hands, width } = player;
  const c = spec.control;
  const [value, setValue] = useLessonStepState<number>(`voxel.${spec.id}.value`, c.start);
  /** The value it was found at: once found it stays found, and its line keeps that value. */
  const [foundAt, setFoundAt] = useLessonStepState<number | null>(`voxel.${spec.id}.found`, null);
  useSlideTick(value);
  const found = foundAt !== null;
  const scene = useEasedScene((t, ctx) => spec.scene(t, value, ctx), found);
  const cam = useMemo(() => spec.scene(0, value, stillCtx).camera, [spec, value]);

  /** `passing` is Atlas on the way somewhere: values he slides past do not count as finding the goal. */
  const set = (raw: number, passing = false) => {
    const v = Math.max(c.min, Math.min(c.max, Math.round((raw - c.min) / c.step) * c.step + c.min));
    // never compared with `value`: Atlas's move holds the value from when it began, and skipping an
    // "unchanged" one left the slider wherever his showing had stopped instead of putting it back
    setValue(v);
    if (!passing && !found && v !== value && (spec.check ? spec.check(v) : true)) setFoundAt(v);
  };
  const frac = (value - c.min) / (c.max - c.min);
  const remark: Remark | null = found && spec.done ? { tone: 'good', text: spec.done(foundAt), k: 'done' } : null;
  usePlayer(player, found, remark, () => {
    const goal = found ? null : solveScrub(spec, value);
    if (goal === null) return null;
    return {
      from: 'knob', to: 'stage', at: [(goal - c.min) / (c.max - c.min), 0.93],
      spoils: true,
      carry: (k) => set(value + (goal - value) * k, true),
      drop: () => set(goal),
      cancel: () => set(value, true),
    };
  });

  const pan = Gesture.Pan().runOnJS(true).activeOffsetX([-3, 3])
    .onStart(() => player.onTouch())
    .onUpdate((e) => {
      const r = hands.rect('stage');
      if (r) set(c.min + ((hands.local(e.absoluteX, e.absoluteY).x - r.x) / r.w) * (c.max - c.min));
    });
  const reading = `${c.label} ${c.format(value)}`;

  const fit = fitPicture(spec.id, spec.size, width, 0, player.room);
  return (
    <View style={styles.wrap}>
      <GestureDetector gesture={pan}>
        <View collapsable={false}>
          <PieceStage id={spec.id} hands={hands} scene={scene} size={spec.size} width={width} room={player.room} stamp={String(value)} label={`${said(spec.title)} ${reading}.`}>
            <View style={[styles.pins, { left: fit.left, width: width * fit.scale }]} pointerEvents="none">
              <PinnedLabels
                cam={cam} size={spec.size} width={width * fit.scale} gap={4}
                labels={(spec.pins?.(value) ?? []).map((p, i) => ({
                  key: String(i),
                  at: p.at,
                  node: <View style={styles.pin}><ThemedText style={[styles.pinText, { color: TONE[p.tone ?? 'plain'] }]} maxFontSizeMultiplier={1.2}>{p.text}</ThemedText></View>,
                }))}
              />
            </View>
            <View style={styles.track} pointerEvents="none">
              <View style={[styles.fill, { width: `${frac * 100}%` }]} />
              <View ref={hands.reg('knob')} collapsable={false} style={[styles.knob, { left: `${frac * 100}%` }]} />
            </View>
          </PieceStage>
        </View>
      </GestureDetector>
      {/* Two lines, always. On one, 'People sharing the cost 7' ran the name into the number on a wider phone. */}
      <StepRow name={c.label} reading={`${c.label}\n${c.format(value)}`} less={value > c.min} more={value < c.max} onStep={(by) => { player.onTouch(); set(value + by * c.step); }} />
      <Figures rows={spec.summary?.(value)} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  pins: { position: 'absolute', top: 0, bottom: 0 },
  pin: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.sm, backgroundColor: `${LessonColors.background}E6` },
  pinText: { ...LessonTypography.smallBold, fontSize: 13, lineHeight: 17 },
  track: { position: 'absolute', left: 16, right: 16, bottom: 12, height: 6, borderRadius: Radius.track, backgroundColor: LessonColors.border },
  fill: { height: 6, borderRadius: Radius.track, backgroundColor: LessonColors.accent },
  // square, like everything else in the picture
  knob: { position: 'absolute', top: -7, width: 20, height: 20, marginLeft: -10, borderRadius: 4, borderWidth: 3, borderColor: LessonColors.text, backgroundColor: LessonColors.primary },
});

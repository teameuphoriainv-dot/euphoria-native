/**
 * Toggle: switch things on and off until it comes out right.
 *
 * The switches are under the picture, not pinned onto it as on the website: at a phone's size five
 * labels covered the pipes and Sid's face, which is where the answer shows. Tapping a thing in the
 * picture flips it too.
 */
import { useMemo } from 'react';
import { Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useLessonStepState } from '@/components/lesson-step-session';
import { ThemedText } from '@/components/themed-text';
import { Figures, PieceStage, said, stillCtx, useEasedScene, usePlayer, type PlayerProps } from '@/components/voxel/piece-kit';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import * as Haptics from '@/lib/haptics';
import { project } from '@/lib/voxel/engine';
import type { Remark, ToggleSpec } from '@/lib/voxel/interactive/kit';
import { solveToggle } from '@/lib/voxel/interactive/solve';
import { fitPicture } from '@/lib/voxel-native/crop';

/** How far from a thing's middle, in points, a tap on the picture still counts as tapping it. */
const REACH = 48;

export function TogglePiece({ spec, ...player }: { spec: ToggleSpec } & PlayerProps) {
  const { hands, width } = player;
  const [list, setList] = useLessonStepState<string[]>(`voxel.${spec.id}.on`, () => spec.start ?? []);
  const [touched, setTouched] = useLessonStepState<boolean>(`voxel.${spec.id}.touched`, false);
  const on = useMemo(() => new Set(list), [list]);
  const solved = touched && spec.check(on);
  const scene = useEasedScene((t, ctx) => spec.scene(t, on, ctx), solved);
  // the camera does not depend on time, so one still draw says where every label sits
  const cam = useMemo(() => spec.scene(0, on, stillCtx).camera, [spec, on]);

  const flip = (id: string) => {
    setTouched(true);
    setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  };
  const hint = touched && !solved ? spec.hint?.(on) : null;
  const remark: Remark | null = solved ? { tone: 'good', text: spec.done(on), k: 'done' } : hint ? { tone: 'plain', text: hint, k: hint } : null;
  usePlayer(player, solved, remark, () => {
    const id = solveToggle(spec, on)[0];
    return id ? { from: `toggle:${id}`, drop: () => flip(id) } : null;
  });

  const press = (id: string) => { Haptics.selectionAsync(); player.onTouch(); flip(id); };
  /** The thing nearest a tap on the picture, if one is near enough to have been meant. */
  const tapped = (e: GestureResponderEvent) => {
    const r = hands.rect('stage');
    if (!r) return;
    const p = hands.local(e.nativeEvent.pageX, e.nativeEvent.pageY);
    const { drop, left, scale } = fitPicture(spec.id, spec.size, width, 0, player.room);
    const k = (width * scale) / spec.size[0];
    const near = spec.items.map((item) => {
      const [x, y] = project(cam, spec.size[0], spec.size[1], ...spec.spot(item));
      return { id: item.id, far: Math.hypot(r.x + left + x * k - p.x, r.y + drop + y * k - p.y) };
    }).sort((a, b) => a.far - b.far)[0];
    if (near && near.far <= REACH) press(near.id);
  };

  return (
    <View style={styles.wrap}>
      {/* the switches below say and do the same, so VoiceOver gets the picture and them, not a third way */}
      <Pressable onPress={tapped} accessible={false}>
        <PieceStage id={spec.id} hands={hands} scene={scene} size={spec.size} width={width} room={player.room} stamp={list.join()} label={`${said(spec.title)} ${on.size} of ${spec.items.length} on.`} />
      </Pressable>
      <Figures rows={spec.summary?.(on)} />
      <View style={styles.keys}>
        {spec.items.map((item) => {
          const active = on.has(item.id);
          return (
            <Pressable
              key={item.id}
              ref={hands.reg(`toggle:${item.id}`)}
              onPress={() => press(item.id)}
              accessibilityRole="switch"
              accessibilityState={{ checked: active }}
              accessibilityLabel={item.label}
              style={[styles.key, active && styles.keyOn]}
            >
              <View style={[styles.box, active && styles.boxOn]}>
                {active ? <Svg width={12} height={12} viewBox="0 0 12 12"><Path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke={LessonColors.background} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></Svg> : null}
              </View>
              <ThemedText style={styles.keyText} maxFontSizeMultiplier={1.4}>{item.label}</ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  keys: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  // two even columns: sized to their words they stacked one to a row and ran under Continue on an iPhone SE
  key: {
    width: '48%',
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: LessonColors.mutedForeground,
    backgroundColor: LessonColors.card,
  },
  keyOn: { borderColor: LessonColors.accent, backgroundColor: LessonColors.backgroundSelected },
  box: { width: 16, height: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: LessonColors.mutedForeground },
  boxOn: { borderColor: LessonColors.accent, backgroundColor: LessonColors.accent },
  keyText: { ...LessonTypography.smallBold, fontSize: 13, lineHeight: 17, flexShrink: 1, color: LessonColors.text },
});

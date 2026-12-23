/**
 * Decide: one card at a time, swiped to the side it belongs on or sent there with that side's
 * button. A wrong side brings the card back with Atlas's reason; the right one lands it in the scene.
 *
 * The buttons are the whole piece for VoiceOver (CONSTITUTION 5.10); the swipe is the same choice
 * made with a thumb.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { useLessonStepState } from '@/components/lesson-step-session';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { ThemedText } from '@/components/themed-text';
import { Figures, PieceStage, said, useAges, useEasedScene, usePlayer, type PlayerProps } from '@/components/voxel/piece-kit';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { feedback } from '@/lib/feedback';
import type { DecideSpec, Placed, Remark, SortItem } from '@/lib/voxel/interactive/kit';
import { Spring } from '@/shared/motion/tokens';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/** How far a card has to travel, in points, before letting go chooses that side. */
const COMMIT = 70;

export function DecidePiece({ spec, ...player }: { spec: DecideSpec } & PlayerProps) {
  const { hands, width } = player;
  const reduced = useReducedMotion();
  const [index, setIndex] = useLessonStepState<number>(`voxel.${spec.id}.index`, 0);
  const [miss, setMiss] = useState<number | null>(null);
  const [lit, setLit] = useState<string | null>(null);
  const { mark, age } = useAges();
  const current = spec.items[index] ?? null;
  const done = !current;

  const decided: Record<string, SortItem[]> = Object.fromEntries(spec.choices.map((c) => [c.id, []]));
  for (const item of spec.items.slice(0, index)) decided[item.zone].push(item);
  const scene = useEasedScene((t, ctx) => {
    const aged: Record<string, Placed[]> = {};
    for (const [k, items] of Object.entries(decided)) aged[k] = items.map((item) => ({ item, age: age(item.id) }));
    return spec.scene(t, aged, current, ctx);
  }, done);

  const dx = useSharedValue(0);
  const card = useAnimatedStyle(() => ({ transform: [{ translateX: dx.get() }, { rotate: `${dx.get() / 24}deg` }] }));
  const home = () => { dx.set(reduced ? 0 : withSpring(0, Spring.snappy)); };

  const choose = (choice: string) => {
    if (!current) return;
    if (choice !== current.zone) { home(); setMiss(Date.now()); player.onMiss(); return; }
    mark(current.id);
    feedback('place');
    dx.set(0);
    setMiss(null);
    setIndex(index + 1);
  };

  const remark: Remark | null = miss && current ? { tone: 'bad', text: current.why, k: miss } : done && spec.done ? { tone: 'good', text: spec.done(decided), k: 'done' } : null;
  usePlayer(player, done, remark, () => (current ? { from: `choice:${current.zone}`, drop: () => choose(current.zone) } : null));

  const two = spec.choices.length === 2;
  const sideOf = (x: number) => (Math.abs(x) < COMMIT ? null : spec.choices[x < 0 ? 0 : 1].id);
  const pan = Gesture.Pan().runOnJS(true).activeOffsetX([-8, 8]).enabled(two && !done)
    .onStart(() => player.onTouch())
    .onUpdate((e) => { dx.set(e.translationX); setLit(sideOf(e.translationX)); })
    .onFinalize((e, landed) => {
      setLit(null);
      const side = landed ? sideOf(e.translationX) : null;
      if (side) choose(side); else home();
    });

  return (
    <View style={styles.wrap}>
      <PieceStage
        id={spec.id} hands={hands} scene={scene} size={spec.size} width={width} room={player.room} stamp={String(index)} zones={spec.choices} lit={lit}
        label={`${said(spec.title)} ${index} of ${spec.items.length} decided.`}
      />
      {/* the picture is the tally too, so a short phone keeps the answers on screen instead */}
      {player.tight ? null : <Figures rows={spec.summary?.(decided)} />}
      {current ? (
        <>
          <GestureDetector gesture={pan}>
            <Animated.View style={[styles.card, card]} accessible accessibilityRole="text" accessibilityLabel={current.detail ? `${current.label}, ${current.detail}` : current.label}>
              <ThemedText style={styles.cardText} maxFontSizeMultiplier={1.4}>{current.label}</ThemedText>
              {current.detail ? <ThemedText style={styles.cardDetail} maxFontSizeMultiplier={1.4}>{current.detail}</ThemedText> : null}
              <ThemedText style={styles.count} maxFontSizeMultiplier={1.4}>{index + 1} of {spec.items.length}</ThemedText>
            </Animated.View>
          </GestureDetector>
          <View style={styles.choices}>
            {spec.choices.map((c) => (
              <View key={c.id} ref={hands.reg(`choice:${c.id}`)} collapsable={false} style={styles.slot}>
                <SpringPressable onPress={() => { player.onTouch(); choose(c.id); }} accessibilityLabel={c.label}>
                  <View style={[styles.choice, lit === c.id && styles.choiceOn]}>
                    <ThemedText style={styles.choiceText} numberOfLines={3} maxFontSizeMultiplier={1.4}>{c.label}</ThemedText>
                  </View>
                </SpringPressable>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  card: {
    alignSelf: 'center',
    minWidth: 220,
    maxWidth: 320,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: LessonColors.accent,
    backgroundColor: LessonColors.backgroundSelected,
  },
  cardText: { ...LessonTypography.bodyMedium, lineHeight: 22, color: LessonColors.text, textAlign: 'center' },
  cardDetail: { ...LessonTypography.small, color: LessonColors.warning, textAlign: 'center' },
  count: { ...LessonTypography.small, fontSize: 13, lineHeight: 18, color: CLIP_MUTED },
  choices: { flexDirection: 'row', gap: 8 },
  slot: { flex: 1 },
  choice: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: LessonColors.border,
    backgroundColor: LessonColors.backgroundElement,
  },
  choiceOn: { borderWidth: 2, borderColor: LessonColors.accent },
  choiceText: { ...LessonTypography.smallBold, color: LessonColors.text, textAlign: 'center' },
});

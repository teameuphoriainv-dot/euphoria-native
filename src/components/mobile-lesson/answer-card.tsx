/**
 * Work it out: Atlas asks, the learner types a number on the card's own keys. Each wrong try earns the
 * next hint; after the last one he offers the worked answer. The sum is always shown at the end, line
 * by line, whether they got there or asked.
 */
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { Atlas } from '@/components/atlas';
import { useLessonStepState } from '@/components/lesson-step-session';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { useOverflowHint } from '@/components/mobile-lesson/parts/overflow-hint';
import { ThemedText } from '@/components/themed-text';
import { LessonColors, LessonTypography, SHORT_PHONE } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { feedback } from '@/lib/feedback';
import * as Haptics from '@/lib/haptics';
import { isRight, shown, typed, type AnswerSpec } from '@/lib/mobile-lesson/parts/answer';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration } from '@/shared/motion/tokens';

const KEYS = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['.', '0', 'back']];

export function AnswerCard({ spec, onWorked }: { spec: AnswerSpec; onWorked: () => void }) {
  const reduced = useReducedMotion();
  const [text, setText] = useLessonStepState<string>('answer.text', '');
  const [tries, setTries] = useLessonStepState<number>('answer.tries', 0);
  const [end, setEnd] = useLessonStepState<'' | 'right' | 'shown'>('answer.end', '');
  /** The answer on screen has been marked wrong; typing again clears that. */
  const [wrong, setWrong] = useState(false);
  const { ref, overflows, onLayout, onContentSizeChange } = useOverflowHint();
  /** A hint under a four-line question pushed Check behind the main button on an iPhone SE (personal-finance:7). */
  const short = useWindowDimensions().height < SHORT_PHONE;

  const press = (key: string) => {
    void Haptics.selectionAsync();
    // a wrong answer is replaced by the next key, not added to
    setText((t) => typed(wrong && key !== 'back' ? '' : t, key));
    setWrong(false);
  };
  const finish = (how: 'right' | 'shown') => { setEnd(how); onWorked(); };
  const check = () => {
    if (isRight(spec, text)) { feedback('correct'); finish('right'); return; }
    feedback('wrong');
    setWrong(true);
    setTries((n) => n + 1);
  };
  const hint = tries > 0 ? spec.hints[Math.min(tries, spec.hints.length) - 1] : null;
  const label = end === 'right' ? 'You got it' : end ? 'Here’s how' : wrong ? 'Not quite' : 'Your turn';

  return (
    <ScrollView ref={ref} style={styles.root} contentContainerStyle={[styles.wrap, short && styles.wrapShort]} scrollEnabled={overflows} showsVerticalScrollIndicator={overflows} indicatorStyle="white" onLayout={onLayout} onContentSizeChange={onContentSizeChange}>
      <View style={styles.says}>
        <Atlas size={52} expression={end === 'right' ? 'proud' : wrong ? 'oops' : 'default'} interactive={false} celebrate={end === 'right'} />
        <View style={styles.speech}>
          <View style={styles.head}>
            <ThemedText style={[styles.label, end === 'right' && styles.right, wrong && styles.wrong]} accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4}>{label}</ThemedText>
            {!end && tries >= spec.hints.length ? (
              <Pressable onPress={() => { feedback('tap'); finish('shown'); }} hitSlop={14} accessibilityRole="button"><ThemedText style={styles.link} maxFontSizeMultiplier={1.4}>Show me how</ThemedText></Pressable>
            ) : null}
          </View>
          <ThemedText style={styles.line} maxFontSizeMultiplier={1.4}>{spec.prompt}</ThemedText>
          {spec.note ? <ThemedText style={styles.note} maxFontSizeMultiplier={1.4}>{spec.note}</ThemedText> : null}
        </View>
      </View>

      {end ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(Duration.base)} style={styles.sum}>
          {spec.solution.map((l, i) => <ThemedText key={i} style={[styles.sumLine, i === spec.solution.length - 1 && styles.sumLast]}>{l}</ThemedText>)}
        </Animated.View>
      ) : (
        <>
          <View style={[styles.box, short && styles.boxShort, wrong && styles.boxWrong]} accessible accessibilityRole="text" accessibilityLabel={text ? `Your answer: ${shown(text, spec.unit)}` : 'No answer yet'}>
            <ThemedText style={[styles.answer, !text && styles.empty]} maxFontSizeMultiplier={1.2}>{shown(text || '0', spec.unit)}</ThemedText>
          </View>
          {hint ? <ThemedText style={styles.hint} accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4}>{hint}</ThemedText> : null}
          <View style={[styles.pad, short && styles.padShort]}>
            {KEYS.map((row, i) => (
              <View key={i} style={styles.row}>
                {row.map((k) => (
                  <SpringPressable key={k} style={styles.cell} onPress={() => press(k)} accessibilityLabel={k === 'back' ? 'Delete' : k === '.' ? 'Point' : k}>
                    <View style={styles.key}><ThemedText style={styles.keyText} maxFontSizeMultiplier={1.2}>{k === 'back' ? '⌫' : k}</ThemedText></View>
                  </SpringPressable>
                ))}
              </View>
            ))}
            <SpringPressable onPress={check} disabled={!text || wrong} accessibilityLabel="Check my answer">
              <View style={[styles.check, (!text || wrong) && styles.off]}><ThemedText style={styles.checkText} maxFontSizeMultiplier={1.2}>Check</ThemedText></View>
            </SpringPressable>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: '100%' },
  wrap: { flexGrow: 1, justifyContent: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 4 },
  wrapShort: { gap: 6, paddingVertical: 0 },
  says: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  speech: { flex: 1 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 24 },
  label: { ...LessonTypography.smallBold, color: LessonColors.accent },
  right: { color: LessonColors.success },
  wrong: { color: LessonColors.destructive },
  link: { ...LessonTypography.smallBold, color: LessonColors.text },
  line: { ...LessonTypography.bodyMedium, lineHeight: 22, color: LessonColors.text },
  note: { ...LessonTypography.small, marginTop: 4, color: CLIP_MUTED },
  box: { alignSelf: 'center', minWidth: 170, paddingHorizontal: 20, paddingVertical: 4, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: LessonColors.accent },
  boxShort: { paddingVertical: 0 },
  boxWrong: { borderBottomColor: LessonColors.destructive },
  answer: { ...LessonTypography.display, color: LessonColors.text, fontVariant: ['tabular-nums'] },
  empty: { color: LessonColors.mutedForeground },
  hint: { ...LessonTypography.small, textAlign: 'center', color: LessonColors.warning },
  pad: { alignSelf: 'center', width: '100%', maxWidth: 320, gap: 6 },
  padShort: { gap: 4 },
  row: { flexDirection: 'row', gap: 6 },
  cell: { flex: 1 },
  key: { height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md, backgroundColor: LessonColors.backgroundSelected },
  keyText: { ...LessonTypography.heading, color: LessonColors.text },
  check: { height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md, backgroundColor: LessonColors.primary },
  checkText: { ...LessonTypography.heading, color: LessonColors.primaryForeground },
  off: { opacity: 0.4 },
  sum: { gap: 8, padding: 18, borderRadius: Radius.lg, backgroundColor: LessonColors.card },
  sumLine: { ...LessonTypography.body, color: LessonColors.text },
  sumLast: { fontFamily: LessonTypography.bodyMedium.fontFamily },
});

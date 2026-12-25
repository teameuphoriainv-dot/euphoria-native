import { useEffect, useRef, useState, type RefObject } from 'react';
import { StyleSheet, View, type ScrollView } from 'react-native';
import Animated, { FadeIn, FadeOut, useReducedMotion } from 'react-native-reanimated';

import { Atlas } from '@/components/atlas';
import { useLessonStepState } from '@/components/lesson-step-session';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { FontSize, Fonts, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { feedback } from '@/lib/feedback';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration } from '@/shared/motion/tokens';

export type ProgressiveCalcQuiz = {
  prompt: string;
  options: string[];
  correct: number;
  explanation?: string;
};

export type ProgressiveCalcWalkthrough = {
  label: string;
  formula: string;
  result: string;
};

export type ProgressiveCalcSpec = {
  title: string;
  /** What to do, under the title. The website's buildIt screens have one; its sums do not. */
  instruction?: string;
  calcSteps: (ProgressiveCalcQuiz | ProgressiveCalcWalkthrough)[];
};

const isWalkthrough = (
  step: ProgressiveCalcQuiz | ProgressiveCalcWalkthrough | undefined,
): step is ProgressiveCalcWalkthrough => Boolean(step && 'label' in step);

/**
 * The production web progressive-calculation scene, kept as one authored lesson step.
 *
 * It also plays the website's buildIt screens: the same thing, one question at a time and then why.
 *
 * A right answer with nothing to add advances internally after 800ms. Working-out to read, or a miss
 * to look at, waits for the learner. Walkthrough calculations reveal one authored line at a time. The outer lesson progress advances only after the whole calculation
 * finishes, matching the website rather than turning one authored scene into 3–8 native screens.
 */
export function ProgressiveCalc({
  spec,
  scroller,
  onComplete,
}: {
  spec: ProgressiveCalcSpec;
  /** The page this sits on, so the reason is brought into view and the next question starts at the top. */
  scroller?: RefObject<ScrollView | null>;
  onComplete: (passed: boolean) => void;
}) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const [index, setIndex] = useLessonStepState('progressive.index', 0);
  const [score, setScore] = useLessonStepState('progressive.score', 0);
  const [selected, setSelected] = useLessonStepState<number | null>('progressive.selected', null);
  const [revealed, setRevealed] = useLessonStepState('progressive.revealed', 1);
  /* Per visit, never saved: Previous brings a finished sum back with its last answer showing, and its
     Continue has to work again. Saved, this left the learner on a dead button (23 Dec 2026). */
  const left = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [moving, setMoving] = useState(false);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const steps = spec.calcSteps;
  const current = steps[Math.min(index, Math.max(steps.length - 1, 0))];
  const walkthrough = isWalkthrough(steps[0]);

  const finish = (passed: boolean) => {
    if (left.current) return;
    left.current = true;
    onComplete(passed);
  };

  const advanceQuiz = (nextScore: number) => {
    if (index + 1 < steps.length) {
      setIndex(index + 1);
      setSelected(null);
      setMoving(false);
      scroller?.current?.scrollTo({ y: 0, animated: false });
      return;
    }
    finish(nextScore >= Math.ceil(steps.length / 2));
  };

  const pick = (optionIndex: number) => {
    if (selected !== null || !current || isWalkthrough(current)) return;
    const correct = optionIndex === current.correct;
    const nextScore = score + (correct ? 1 : 0);
    setSelected(optionIndex);
    if (correct) setScore(nextScore);
    feedback(correct ? 'correct' : 'wrong');
    if (current.explanation || !correct) return;
    setMoving(true);
    timer.current = setTimeout(() => advanceQuiz(nextScore), reduced ? 0 : 800);
  };

  if (!current || steps.length === 0) return null;

  if (walkthrough) {
    const walkthroughSteps = steps.filter(isWalkthrough);
    const allRevealed = revealed >= walkthroughSteps.length;
    return (
      <View style={styles.root}>
        <ThemedText type="heading" style={styles.center}>{spec.title}</ThemedText>
        <ThemedText type="small" themeColor="mutedForeground" style={styles.center}>
          Follow the calculation, step by step
        </ThemedText>

        <View style={styles.stack}>
          {walkthroughSteps.slice(0, revealed).map((step, stepIndex) => (
            <Animated.View
              key={`${stepIndex}-${step.label}`}
              entering={reduced ? undefined : FadeIn.duration(350)}
              style={[
                styles.walkthroughCard,
                {
                  borderColor: theme.border,
                  backgroundColor: stepIndex === walkthroughSteps.length - 1
                    ? theme.success + '1A'
                    : theme.card,
                },
              ]}>
              <View style={styles.walkthroughCopy}>
                <ThemedText type="smallBold">{step.label}</ThemedText>
                <ThemedText type="small" themeColor="mutedForeground">{step.formula}</ThemedText>
              </View>
              <ThemedText type="heading" style={{ color: theme.success }}>{step.result}</ThemedText>
            </Animated.View>
          ))}
        </View>

        <Button
          label={allRevealed ? 'Continue' : 'Reveal next step'}
          onPress={() => {
            if (allRevealed) finish(true);
            else setRevealed(Math.min(revealed + 1, walkthroughSteps.length));
          }}
          style={styles.action}
        />
      </View>
    );
  }

  const quiz = current as ProgressiveCalcQuiz;
  const selectedCorrect = selected === quiz.correct;
  // Two across only while every answer is short; words get a full row. The website's rule.
  const paired = quiz.options.every((option) => option.length <= 14);
  return (
    <View style={styles.root}>
      {/* Atlas asks, beside the title like on the matching board. The floating one stood on the fourth answer
          and his hint bubble covered it (personal-finance:13, 14 and 16, 2026-12-24). */}
      <View style={styles.asks}>
        <Atlas size={52} expression="default" interactive={false} />
        <View style={styles.speech}>
          <ThemedText type="heading" accessibilityRole="header">{spec.title}</ThemedText>
          {spec.instruction ? <ThemedText type="body">{spec.instruction}</ThemedText> : null}
          {steps.length > 1 ? (
            <ThemedText type="small" themeColor="mutedForeground">
              {spec.instruction ? `${index + 1} of ${steps.length}` : `Step ${index + 1} of ${steps.length}`}
            </ThemedText>
          ) : null}
        </View>
      </View>

      <Animated.View
        key={index}
        entering={reduced ? undefined : FadeIn.duration(Duration.base)}
        exiting={reduced ? undefined : FadeOut.duration(Duration.exit)}
        style={[styles.promptCard, { borderColor: theme.border, backgroundColor: theme.card }]}>
        <ThemedText type="body" style={styles.center}>{quiz.prompt}</ThemedText>
      </Animated.View>

      <View style={styles.options}>
        {quiz.options.map((option, optionIndex) => {
          const isSelected = selected === optionIndex;
          const showCorrect = selected !== null && optionIndex === quiz.correct;
          const showWrong = isSelected && !showCorrect;
          const mark = showCorrect ? theme.success : showWrong ? theme.destructive : null;
          return (
            <SpringPressable
              key={`${optionIndex}-${option}`}
              haptic={false}
              disabled={selected !== null}
              onPress={() => pick(optionIndex)}
              accessibilityRole="button"
              accessibilityLabel={showCorrect ? `${option}. Correct answer.` : showWrong ? `${option}. Incorrect.` : option}
              accessibilityState={{ disabled: selected !== null, selected: isSelected }}
              style={[
                styles.option,
                paired ? styles.optionPaired : styles.optionRow,
                { borderColor: mark ?? theme.border, backgroundColor: mark ? mark + '1A' : theme.card },
              ]}>
              <ThemedText type="smallBold" style={styles.optionText}>{option}</ThemedText>
            </SpringPressable>
          );
        })}
      </View>

      {selected !== null ? (
        <Animated.View
          entering={reduced ? undefined : FadeIn.duration(Duration.base)}
          onLayout={() => scroller?.current?.scrollToEnd({ animated: !reduced })}
          accessibilityLiveRegion="polite"
          style={[styles.explanation, { borderColor: theme.border, backgroundColor: theme.card }]}>
          <ThemedText type="smallBold" style={{ color: selectedCorrect ? theme.success : theme.destructive }}>
            {selectedCorrect ? 'Correct' : 'Not quite'}
          </ThemedText>
          {quiz.explanation ? <ThemedText type="body">{quiz.explanation}</ThemedText> : null}
          {moving ? null : <Button label="Continue" onPress={() => advanceQuiz(score)} />}
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    gap: Spacing.three,
  },
  center: { textAlign: 'center' },
  asks: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '100%' },
  speech: { flex: 1, gap: 4 },
  stack: { gap: 10 },
  walkthroughCard: {
    minHeight: 68,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  walkthroughCopy: { flex: 1, gap: 2 },
  action: { alignSelf: 'center', minWidth: 180 },
  promptCard: {
    width: '100%',
    minHeight: 92,
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    padding: 20,
  },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  optionPaired: { flexBasis: '45%', flexGrow: 1, maxWidth: '49%' },
  optionRow: { width: '100%' },
  option: {
    minHeight: 48,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    fontFamily: Fonts.bold,
    fontSize: FontSize.small,
    textAlign: 'center',
  },
  explanation: {
    width: '100%',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    padding: Spacing.three,
    gap: Spacing.two,
  },
});

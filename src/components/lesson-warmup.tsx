import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { SlabButton } from '@/components/ui/button';
import { Atlas } from '@/components/atlas';
import { PixelSceneView } from '@/components/pixel-scene-view';
import { AtlasSpeech } from '@/components/atlas-speech';
import { useOverflowHint } from '@/components/mobile-lesson/parts/overflow-hint';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { SHORT_PHONE } from '@/constants/lesson-design';
import { useTheme } from '@/hooks/use-theme';
import { quoted } from '@/lib/lesson-steps';
import { PixelSpriteView, flame as flameSprite } from '@/lib/pixel';
import type { SceneArt } from '@/lib/pixel/scenes';
import {
  buildRecallQuiz,
  completedLessonNumbers,
  type RecallQuestion,
} from '@/lib/lesson-warmup-recall';
import { PAGE_BLANK_MS, PAGE_EXIT_MS, PAGE_IN_MS, pageExit } from '@/shared/motion/page-turn';
import { SpringPressable } from '@/shared/motion/spring-pressable';

type LessonWarmupProps = {
  courseId: string;
  lessonNumber: number;
  /** The lesson's own opening scene, from the art lesson.tsx loaded with it; null keeps the flame. */
  opener: SceneArt | null;
  title: string;
  completedLessonIds: string[];
  onDone: () => void;
};

export function LessonWarmup({
  courseId,
  lessonNumber,
  opener,
  title,
  completedLessonIds,
  onDone,
}: LessonWarmupProps) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const { width, height } = useWindowDimensions();
  const { ref: scroller, overflows, onLayout, onContentSizeChange } = useOverflowHint();
  const short = height < SHORT_PHONE;
  /* THE LESSON'S OWN OPENING SCENE, where it has one (lib/pixel/scenes). Every lesson used to open
     on the same flame; a lesson with art opens on a picture of what it teaches. Whole-number scale
     only, so art pixels stay on whole points: 4 on every current iPhone, 3 if the 24pt gutters
     would not leave room for the scene's width. */
  const openerScale = opener && width - 48 >= opener.width * 4 ? 4 : 3;
  const [questions, setQuestions] = useState<RecallQuestion[] | null>(null);
  const [beat, setBeat] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    let live = true;
    const completed = completedLessonNumbers(courseId, completedLessonIds);
    buildRecallQuiz(courseId, lessonNumber, completed)
      .then((result) => { if (live) setQuestions(result); })
      .catch(() => { if (live) setQuestions([]); });
    return () => { live = false; };
  }, [completedLessonIds, courseId, lessonNumber]);

  const available = questions ?? [];
  const current = beat > 0 ? available[beat - 1] : undefined;
  const answered = picked !== null;
  const correct = answered && current ? picked === current.correct : false;
  /* The opening arrives; every question after it is a turn of the page, or the screen before it blinks out. */
  const enter = reduced ? undefined : beat === 0 ? FadeInDown.duration(350) : FadeIn.delay(PAGE_EXIT_MS + PAGE_BLANK_MS).duration(PAGE_IN_MS);
  const exit = reduced ? undefined : pageExit;

  const start = () => {
    if (!available.length) onDone();
    else setBeat(1);
  };

  const next = () => {
    setPicked(null);
    if (beat < available.length) setBeat((currentBeat) => currentBeat + 1);
    else onDone();
  };

  return (
    <View style={styles.root}>
      {beat === 0 ? (
        <Animated.View key="warmup-intro" entering={enter} exiting={exit} style={styles.intro}>
          {opener ? (
            <View style={styles.sceneStage}>
              <PixelSceneView art={opener} scale={openerScale} />
            </View>
          ) : (
            <View style={styles.flameStage}>
              <PixelSpriteView sprite={flameSprite} scale={9} play="loop" />
            </View>
          )}
          <ThemedText type="title" style={styles.title}>{title}</ThemedText>
          {questions !== null && available.length > 0 ? (
            <ThemedText type="small" themeColor="mutedForeground" style={styles.subtitle}>
              First, a quick check on what you have already covered.
            </ThemedText>
          ) : null}
          <SlabButton
            label={available.length ? 'Warm up' : 'Start lesson'}
            disabled={questions === null}
            onPress={start}
            style={styles.primaryButton}
          />
        </Animated.View>
      ) : current ? (
        /*
         * SCROLLS, like every other question. As a plain centred View a long question ran off both ends
         * on a 375pt phone: its first line sat under the header, the last answer and Next were below the
         * screen, and nothing could be scrolled to (corporate-finance:15, behavioral-finance:20, 2026-12-24).
         * Keyed per question, so the second one starts at its top and the first one turns away like a page.
         * The longest still run past the fold, so the scroll bar shows and flashes, and a short phone closes
         * the empty gaps and uses its full width.
         */
        <Animated.ScrollView
          key={`recall-${String(beat)}`}
          ref={scroller}
          entering={enter}
          exiting={exit}
          style={styles.recallScroll}
          contentContainerStyle={[styles.recallPage, short && styles.recallPageShort]}
          showsVerticalScrollIndicator={overflows}
          indicatorStyle="white"
          onLayout={onLayout}
          onContentSizeChange={onContentSizeChange}>
        <View style={styles.recall}>
          <View style={[styles.beats, short && styles.beatsShort]}>
            {available.map((_question, index) => (
              <View
                key={index}
                style={[
                  styles.beat,
                  {
                    width: index === beat - 1 ? 22 : 8,
                    backgroundColor: index < beat ? '#F0A72B' : 'rgba(255,255,255,0.15)',
                  },
                ]}
              />
            ))}
          </View>

          <ThemedText type="small" themeColor="mutedForeground" style={styles.source}>
            From lesson {current.fromLesson}: {current.fromTitle}
          </ThemedText>
          <ThemedText type="heading" style={[styles.question, short && styles.questionShort]}>{current.question}</ThemedText>

          <View style={[styles.options, short && styles.optionsShort]}>
            {current.options.map((option, index) => {
              const isCorrect = index === current.correct;
              const chosen = picked === index;
              const borderColor = !answered
                ? 'rgba(255,255,255,0.10)'
                : isCorrect
                  ? theme.success
                  : chosen
                    ? theme.destructive
                    : 'rgba(255,255,255,0.06)';
              const backgroundColor = !answered
                ? 'rgba(255,255,255,0.04)'
                : isCorrect
                  ? `${theme.success}1A`
                  : chosen
                    ? `${theme.destructive}1A`
                    : 'transparent';
              return (
                <SpringPressable
                  key={option}
                  scaleTo={0.97}
                  disabled={answered}
                  onPress={() => setPicked(index)}
                  style={[styles.option, short && styles.optionShort, { borderColor, backgroundColor }, answered && !isCorrect && !chosen && styles.mutedOption]}
                  accessibilityRole="button"
                  accessibilityLabel={option}
                  accessibilityState={{ selected: chosen, disabled: answered }}>
                  <ThemedText type="bodyMedium" style={styles.optionText}>{option}</ThemedText>
                  {answered && isCorrect ? <UIcon name="check" size={18} color={theme.success} /> : null}
                  {answered && chosen && !isCorrect ? <UIcon name="close" size={18} color={theme.destructive} /> : null}
                </SpringPressable>
              );
            })}
          </View>

          {answered ? (
            /* Next arrives below the answers, so it is brought into view; a question that fits does not move. */
            <View style={styles.feedback} onLayout={() => scroller.current?.scrollToEnd({ animated: !reduced })}>
              {!correct ? (
                <View style={styles.correction}>
                  <Atlas size={52} expression="oops" interactive={false} />
                  <AtlasSpeech text={`It was ${quoted(current.options[current.correct])}.`} maxWidth={300} />
                </View>
              ) : null}
              {/* The same slab as the intro beat's Start lesson. This was a bare pressable with
                  only a minWidth, which rendered as a flat purple rectangle (owner, 2026-09-30). */}
              <SlabButton
                label={beat < available.length ? 'Next' : 'Start lesson'}
                onPress={next}
                style={styles.primaryButton}
                accessibilityLabel={beat < available.length ? 'Next warmup question' : 'Start lesson'}
              />
            </View>
          ) : null}
        </View>
        </Animated.ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  intro: { width: '100%', maxWidth: 496, alignItems: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  flameStage: { alignItems: 'center', justifyContent: 'center', padding: 40, marginBottom: 16 },
  sceneStage: { alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { textAlign: 'center', lineHeight: 32 },
  subtitle: { textAlign: 'center', lineHeight: 20, marginTop: 12 },
  primaryButton: { marginTop: 32, alignSelf: 'center', minWidth: 200 },
  buttonText: { color: '#FFFFFF' },
  recallScroll: { alignSelf: 'stretch', flex: 1 },
  recallPage: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  recallPageShort: { paddingHorizontal: 16, paddingVertical: 8 },
  recall: { width: '100%', maxWidth: 576, alignItems: 'center' },
  beats: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 20 },
  beatsShort: { marginBottom: 10 },
  beat: { height: 6, borderRadius: 999 },
  source: { textAlign: 'center', marginBottom: 8 },
  question: { textAlign: 'center', fontSize: 20, lineHeight: 28, marginBottom: 24 },
  questionShort: { marginBottom: 14 },
  options: { width: '100%', gap: 10 },
  optionsShort: { gap: 8 },
  option: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 16, borderWidth: 1 },
  optionShort: { minHeight: 48, paddingHorizontal: 12, paddingVertical: 9 },
  optionText: { flex: 1, color: '#F1EFF5', fontSize: 15, lineHeight: 21 },
  mutedOption: { opacity: 0.5 },
  feedback: { width: '100%', alignItems: 'center', marginTop: 20 },
  correction: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
});

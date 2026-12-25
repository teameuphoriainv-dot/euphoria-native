/**
 * Up next: the beat after a finished lesson, the way a series player queues the next episode.
 *
 * Owner, 2026-09-30: "at the end of the lesson add a wanna-continue type of button, like Netflix
 * continuing shows". Before this a finished lesson (and its reward cards) dropped the learner back
 * on the tab they came from, with nothing pointing at the next thing. This screen names the next
 * lesson on the active path, counts down, and starts it unless the learner says not now.
 *
 * The countdown is the Netflix move and it is honest about itself: the button says what will
 * happen and in how many seconds, and "Not now" stops it. Reduce Motion never counts down; the
 * learner taps. No next lesson (course done, or it failed to load) sends them where the lesson
 * would have: the screen is never a dead end.
 *
 * ON THE FREE PLAN there is one new lesson a day (lib/entitlement.ts), so after it this screen does
 * not queue anything: it says well done, shows what opens tomorrow, and offers Pro. No countdown,
 * because there is nothing it could honestly start.
 *
 * CLASSWORK COMES FIRST. When a teacher's work is still to do, it is what is offered next, and it
 * never starts by itself: finishing one lesson of homework should not run into something else.
 *
 * Reached from lesson.tsx `leave()` directly, or from the reward screen's last card, with the
 * course and the lesson just finished as params.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useReducedMotion } from 'react-native-reanimated';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { CourseMark } from '@/components/art/course-mark';
import { DueLine, WorkArt } from '@/components/classwork/parts';
import { ThemedText } from '@/components/themed-text';
import { SlabButton } from '@/components/ui/button';
import { PremiumText } from '@/components/ui/premium';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useClasswork } from '@/lib/classwork';
import { courseAccent } from '@/lib/course-accents';
import { getCourseById, loadCourseLessons, type PathwayLesson } from '@/lib/curriculum';
import { useEntitlement } from '@/lib/entitlement';
import { lessonKey, useApp } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/** Seconds before the next lesson starts on its own. Long enough to read the card and say no. */
const COUNTDOWN_S = 10;

/** Where a finished lesson used to go: back to whatever opened it, else the Learn tab. */
function leaveToPath() {
  if (router.canGoBack()) router.back();
  else router.replace('/(tabs)/learn');
}

export default function UpNext() {
  const params = useLocalSearchParams<{ course?: string; num?: string }>();
  const activeCourseId = useApp((s) => s.activeCourseId);
  const completedLessons = useApp((s) => s.completedLessons);
  const courseId = params.course ?? activeCourseId;
  const finishedNum = Number(params.num) || 0;
  const reduced = useReducedMotion();

  // undefined = loading, null = nothing next
  const [next, setNext] = useState<PathwayLesson | null | undefined>(undefined);
  const [left, setLeft] = useState(COUNTDOWN_S);
  const stopped = useRef(false);
  const access = useEntitlement('lesson', next ? lessonKey(courseId, next.num) : undefined);
  const homework = useClasswork((s) => s.view?.todo.find((w) => w.a.kind !== 'quest'));
  const [now] = useState(() => new Date());
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const closed = !access.ok && access.reason === 'closed-by-teacher';
  const tomorrow = !access.ok && !closed;

  useEffect(() => {
    let cancelled = false;
    loadCourseLessons(courseId)
      .then((ls) => {
        if (cancelled) return;
        const after = ls.find((l) => l.num > finishedNum && !completedLessons.includes(lessonKey(courseId, l.num)));
        setNext(after ?? null);
      })
      .catch(() => {
        if (!cancelled) setNext(null);
      });
    return () => {
      cancelled = true;
    };
  }, [courseId, finishedNum, completedLessons]);

  const start = () => {
    stopped.current = true;
    if (!next) return;
    router.replace({ pathname: '/lesson', params: { course: courseId, num: String(next.num) } } as never);
  };
  const notNow = () => {
    stopped.current = true;
    leaveToPath();
  };

  // Nothing next, or a teacher closed it: this screen has no job, go where the lesson would have gone.
  const nothing = !homework && (next === null || (!!next && closed));
  useEffect(() => {
    if (nothing) leaveToPath();
  }, [nothing]);

  // The countdown. Timers, not an animation: this is a schedule the learner can read, not motion.
  useEffect(() => {
    if (!next || reduced || tomorrow || closed || homework) return;
    const t = setInterval(() => {
      if (stopped.current) return;
      setLeft((n) => {
        if (n <= 1) {
          clearInterval(t);
          start();
          return 0;
        }
        return n - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // `start` closes over `next`, which is this effect's own dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [next, reduced, tomorrow, closed, homework]);

  if (nothing || (!next && !homework)) return <SafeAreaView style={styles.safe}><AmbientBackground starCount={30} /></SafeAreaView>;

  const accent = homework?.a.course_id ? courseAccent(homework.a.course_id) : courseAccent(courseId);
  const line = homework ? 'Nice! Your class has one more for you.' : tomorrow ? 'See you tomorrow!' : 'Nice work! Keep going?';

  return (
    <SafeAreaView style={styles.safe}>
      <AmbientBackground starCount={40} />
      <View style={styles.content}>
        <AtlasScene
          id="up-next"
          accent={accent}
          width={width}
          line={line}
          expression={tomorrow || homework ? 'proud' : 'happy'}
          object={homework ? <WorkArt work={homework} size={SCENE_OBJECT} /> : <CourseMark id={courseId} size={SCENE_OBJECT} />}
        />
        <RiseIn delay={220} style={styles.words}>
          <ThemedText type="title" maxFontSizeMultiplier={2} style={styles.center}>{homework?.a.title ?? next?.title}</ThemedText>
          {homework ? <DueLine work={homework} now={now} center /> : (
            <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
              {tomorrow
                ? `Lesson ${String(next?.num)} opens tomorrow`
                : `${getCourseById(courseId)?.title ?? 'Your course'}, lesson ${String(next?.num)}`}
            </ThemedText>
          )}
        </RiseIn>
      </View>
      <View style={styles.footer}>
        <RiseIn delay={320}>
          {homework ? (
            <SlabButton label="Go to my class" tone="neutral" full onPress={() => { stopped.current = true; router.replace('/classwork'); }} />
          ) : tomorrow ? (
            <SlabButton label="Done for today" tone="neutral" full onPress={notNow} />
          ) : (
            <SlabButton
              label={reduced ? 'Next lesson' : `Next lesson in ${String(left)}`}
              tone="neutral"
              full
              onPress={start}
              accessibilityLabel={`Start lesson ${String(next?.num)}, ${next?.title ?? ''}`}
            />
          )}
          {tomorrow && !homework ? (
            <SpringPressable onPress={() => { router.replace('/onboarding?step=paywall' as never); }} style={styles.later} accessibilityRole="button">
              <PremiumText type="bodyMedium">Keep going with Pro</PremiumText>
            </SpringPressable>
          ) : (
            <SpringPressable onPress={notNow} style={styles.later} accessibilityRole="button">
              <ThemedText type="bodyMedium" themeColor="mutedForeground">Not now</ThemedText>
            </SpringPressable>
          )}
        </RiseIn>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', gap: Spacing.two },
  words: { paddingHorizontal: Spacing.four, gap: Spacing.one },
  center: { textAlign: 'center' },
  footer: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: Spacing.three, paddingBottom: Spacing.three },
  later: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: Spacing.one },
});

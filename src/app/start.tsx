/**
 * The guided first action.
 *
 * Onboarding used to end with `router.replace('/(tabs)/home')`, which dropped someone who had just
 * answered fourteen questions onto a screen showing a zero streak, zero XP, an empty week strip
 * and a portfolio that is not theirs. Nothing told them what to do next.
 *
 * Neither reference ends that way. Duolingo ends onboarding INSIDE your first lesson with Duo
 * coaching you through it; Brilliant ends in a real interactive problem. Neither ships a passive
 * feature carousel, because people swipe past those without reading them.
 *
 * WHY A GUIDE AND NOT A LESSON. lesson.tsx renders hardcoded STEPS demo content: every lesson in
 * every course opens "FOUNDATIONS - LESSON 9 - What is a stock?", verified on device. Handing a new
 * user that, seconds after promising a personalised path, would be the worst possible first
 * impression. Digest guides are real authored content, the reader works, and reaching the last
 * card awards XP which lights up the tier bar and puts them on the league board. It is currently
 * the only surface where a first action pays off correctly.
 *
 * ── UNIT 17f: THE WORKAROUND IS GONE (C109) ──────────────────────────────────────────────────
 * The instruction above has been carried out. `lesson.tsx` no longer contains the hardcoded STEPS
 * demo — verified, zero matches for `const STEPS` or `FOUNDATIONS` — and loads real curriculum by
 * `course`/`num`. So the first action is now the first LESSON of the path onboarding just built,
 * which is what Duolingo does and what this comment asked for.
 *
 * WHY IT MATTERS MORE THAN IT LOOKS: onboarding's whole promise is a personalised plan. Ending it
 * on a generic daily guide — the same guide every user gets — quietly contradicts that promise at
 * the exact moment it should be proved. Activation is decided here; a day-3 paywall is a formality
 * if the app has not visibly worked on day 1.
 *
 * The digest guide REMAINS as the fallback. If the course module fails to load or every lesson is
 * already complete, a working guide beats a dead screen — the same reason `later()` exists.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt } from '@/components/art/block-art';
import { COURSE_BLOCK } from '@/components/art/course-mark';
import { ThemedText } from '@/components/themed-text';
import { SlabButton } from '@/components/ui/button';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { Ev, track } from '@/lib/analytics';
import { courseAccent } from '@/lib/course-accents';
import { getCourseById, loadCourseLessons, type PathwayLesson } from '@/lib/curriculum';
import { DEFAULT_AVAILABLE_COURSE_ID } from '@/lib/curriculum/availability';
import { pickToday } from '@/lib/digest-pick';
import { lessonKey, useApp } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/** Module scope, so the impure Date.now() is not in render scope. The compiler lint cannot
 *  prove an arrow defined in a component body is only ever called from an event handler, so
 *  it flags the call site rather than the caller. Behaviour is identical. */
const nowMs = () => Date.now();

export default function Start() {
  const readPosts = useApp((s) => s.readPosts);
  const dailyPick = useApp((s) => s.dailyPick);
  const setProfile = useApp((s) => s.setProfile);
  const setDailyPick = useApp((s) => s.setDailyPick);
  const setActiveCourse = useApp((s) => s.setActiveCourse);
  /*
   * ALWAYS INVESTING FUNDAMENTALS (owner, 2026-10-17: "set the onboarding to route to lesson 1
   * investing fundamentals to begin with", keeping this screen). Its lesson 1 is the story that opens
   * the whole course (Maya's birthday money), and the story lessons after it build on it, so the first
   * action starts there whatever course is active. Begin also makes it the active course, so Home's
   * hero agrees a tap later.
   */
  const firstCourse = DEFAULT_AVAILABLE_COURSE_ID;
  const completedLessons = useApp((s) => s.completedLessons);

  const { day, post } = pickToday(readPosts, dailyPick);

  // Same resolution home.tsx uses for its hero, deliberately: two different answers to "what is
  // your next lesson" on two screens a tap apart is how a personalised path stops feeling like one.
  //
  // undefined = still loading, null = nothing to start (fallback guide). They were one value, so
  // for the length of the load the screen said the FALLBACK: Atlas began typing the guide line and
  // then restarted on the path line when the lesson arrived, the Digest card flashed before the
  // node, and a fast tap on the button in that window routed a new learner to the guide.
  const [lesson, setLesson] = useState<PathwayLesson | null | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    loadCourseLessons(firstCourse)
      .then((ls) => {
        if (cancelled) return;
        setLesson(ls.find((l) => !completedLessons.includes(lessonKey(firstCourse, l.num))) ?? null);
      })
      .catch(() => {
        if (!cancelled) setLesson(null);
      });
    return () => {
      cancelled = true;
    };
  }, [firstCourse, completedLessons]);

  const course = getCourseById(firstCourse);
  const accent = courseAccent(firstCourse);

  /** Both paths stamp. Skipping is a decision, not a deferral: without stamping here the screen
   *  would greet the user again on every single sign-in. */
  const done = () => setProfile({ firstRunDoneAt: nowMs() });

  const begin = () => {
    done();
    if (lesson) {
      setActiveCourse(firstCourse);
      track(Ev.firstActionStarted, { kind: 'lesson', course: firstCourse, lesson: lesson.num });
      router.replace({ pathname: '/lesson', params: { course: firstCourse, num: String(lesson.num) } } as never);
      return;
    }
    // Fallback only. Pin the pick so the Digest tab shows the same guide they were just handed.
    track(Ev.firstActionStarted, { kind: 'guide' });
    setDailyPick(day, post.slug);
    router.replace(`/digest/${post.slug}` as never);
  };

  const later = () => {
    done();
    // Tracked as its own outcome, not as an absence. "How many people skip the first action" is a
    // number the funnel needs; inferring it from a missing event cannot distinguish a skip from an
    // app that crashed on this screen.
    track(Ev.firstActionSkipped);
    router.replace('/(tabs)/home');
  };

  const guide = lesson === null;
  const { width: windowW } = useWindowDimensions();
  const width = Math.min(windowW, MaxContentWidth);

  return (
    <SafeAreaView style={styles.safe}>
      <AmbientBackground starCount={40} />
      <View style={styles.content}>
        {/*
         * REBUILT 2026-12-24 (owner: "make the onboarding and every single part of the app feel as
         * updated as the website"). The plan the learner just watched being built ends on their first
         * course's object, standing on the lit platform. This screen opens on that same object on the
         * same platform, so it reads as the next beat of the plan and not as a new page. The numbered
         * node, the pixel beam and the tinted card are gone; the lesson's own title is the headline.
         */}
        <AtlasScene
          id="start"
          accent={accent}
          width={width}
          expression="happy"
          // One line while the lesson loads and after it has: a new line would make him start talking again.
          line={guide ? "Let's start with today's guide." : 'Your path starts here!'}
          object={<BlockArt name={guide ? 'book' : COURSE_BLOCK[firstCourse]} size={SCENE_OBJECT} />}
        />
        <View style={styles.words}>
          {lesson ? (
            <RiseIn style={styles.stack}>
              <ThemedText type="smallBold" style={[styles.center, { color: accent }]}>
                {`Lesson ${String(lesson.num)} of ${course?.title ?? ''}`}
              </ThemedText>
              <ThemedText type="display" style={styles.center} accessibilityRole="header">{lesson.title}</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
                {`One idea at a time, and ${String(lesson.xp)} XP at the end.`}
              </ThemedText>
            </RiseIn>
          ) : guide ? (
            // Fallback only: the course failed to load, or every lesson is done.
            <RiseIn style={styles.stack}>
              <ThemedText type="smallBold" themeColor="mutedForeground" style={styles.center}>
                {`${post.category}, ${String(post.readMinutes)} min read`}
              </ThemedText>
              <ThemedText type="title" style={styles.center} accessibilityRole="header">{post.title}</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground" style={styles.center} numberOfLines={3}>{post.excerpt}</ThemedText>
            </RiseIn>
          ) : null}
        </View>
      </View>

      <View style={styles.footer}>
        <SlabButton label={guide ? "Read today's guide" : 'Start your first lesson'} loading={lesson === undefined} full onPress={begin} />
        <SpringPressable onPress={later} style={styles.later} accessibilityRole="button" accessibilityLabel="Maybe later">
          <ThemedText type="bodyMedium" themeColor="mutedForeground">Maybe later</ThemedText>
        </SpringPressable>
      </View>
    </SafeAreaView>
  );
}

/** Room for the lesson's words, held while they load so the scene above never jumps. */
const WORDS_H = 148;

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.two },
  words: { minHeight: WORDS_H, width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.four },
  stack: { gap: Spacing.two },
  center: { textAlign: 'center' },
  footer: { paddingHorizontal: Spacing.four, paddingBottom: Spacing.four, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  // 44pt target: 22 of line plus 11 each side.
  later: { alignItems: 'center', paddingVertical: 11, marginTop: Spacing.one },
});

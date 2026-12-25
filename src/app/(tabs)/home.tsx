/**
 * Home. Its whole job is getting you into the next lesson, so the first screenful is one scene, one
 * title and one button. Everything under it is status: streak, today's quests, this week's league.
 *
 * REDESIGNED 2026-12-24 (owner: "a full refresh ... take inspiration from Brilliant and make that
 * level of quality"). It was a column of outlined grey boxes of equal weight with small pixel icons
 * and no Atlas. Now the course's own block object stands on a lit platform with Atlas beside it,
 * and only things you act on get a surface. The parts live in components/home.
 */
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

import { AmbientBackground } from '@/components/ambient-background';
import type { AtlasExpression } from '@/components/atlas';
import { TourAnchor } from '@/components/atlas-tour';
import { CourseScene } from '@/components/home/course-scene';
import { QuestList } from '@/components/home/quest-list';
import { StreakSection } from '@/components/home/streak-section';
import { LeagueCard } from '@/components/league-card';
import { ProfileButton } from '@/components/profile-button';
import { SegmentRing } from '@/components/segment-ring';
import { ThemedText } from '@/components/themed-text';
import { TierUpSheet } from '@/components/tier-up-sheet';
import { SlabButton } from '@/components/ui/button';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { ATLAS_TOUR_ANCHOR_NEXT_LESSON } from '@/lib/atlas-tour';
import { courseAccent } from '@/lib/course-accents';
import { loadCourseLessons, type PathwayLesson } from '@/lib/curriculum';
import { getCourseById } from '@/lib/curriculum/courseIndex';
import { expandSteps } from '@/lib/lesson-steps';
import { readSegmentRecord, segmentsOf, type SegmentKind } from '@/lib/lesson-segments';
import { hasMasteryChallenge } from '@/lib/mastery-challenge-model';
import { PremiumText } from '@/components/ui/premium';
import { useEntitlement } from '@/lib/entitlement';
import { dayKey, lessonKey, useApp } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { Reveal, RevealScrollView } from '@/shared/motion/scroll-reveal';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/** The three parts of a lesson, in the words the learner sees. */
const PART_LABEL: Record<SegmentKind, string> = { learn: 'Learn', vocab: 'Vocab', practice: 'Practice' };

/** Unfilled arcs on the part ring. A constant, not a theme token: segment-surfaces-pin has the measurement. */
const HERO_RING_TRACK = 'rgba(255,255,255,0.25)';

/** The one thing Atlas says. Every line is true of the state it is shown in. */
function atlasLine(s: { lessons: number; today: number; streak: number; repairing: boolean; finished: boolean; waiting: boolean; closed: boolean }): { line: string; face: AtlasExpression } {
  if (s.finished) return { line: 'You finished the whole course!', face: 'proud' };
  if (s.lessons === 0) return { line: "Let's start here.", face: 'happy' };
  if (s.closed) return { line: 'Your teacher closed this one for now.', face: 'watching' };
  if (s.waiting) return { line: 'Nice work! Your next lesson opens tomorrow.', face: 'proud' };
  if (s.today > 0) return { line: 'Nice work today. One more?', face: 'happy' };
  if (s.repairing) return { line: "Let's win your streak back.", face: 'watching' };
  if (s.streak > 0) return { line: 'One lesson keeps your streak.', face: 'watching' };
  return { line: 'Ready for the next one?', face: 'default' };
}

export default function Home() {
  const { width } = useWindowDimensions();
  const sceneWidth = Math.min(width, MaxContentWidth);
  const name = useApp((s) => s.profile.name);
  // Pays out a finished league week on open, wherever the app was when it ended.
  const resolveLeagueWeek = useApp((s) => s.resolveLeagueWeek);
  // Raised by applyXp wherever the crossing happened (a lesson, a game, a guide) and shown here
  // rather than at the award site, so no single screen has to remember to celebrate.
  const pendingTierUp = useApp((s) => s.pendingTierUp);
  const claimTierUp = useApp((s) => s.claimTierUp);
  useEffect(() => {
    resolveLeagueWeek();
  }, [resolveLeagueWeek]);

  const { streak, repairLost } = useApp(useShallow((s) => s.streakNow()));
  const lessonsToday = useApp((s) => (s.lastActiveDay === dayKey() ? s.lessonsToday : 0));
  const completedLessons = useApp((s) => s.completedLessons);
  const activeCourseId = useApp((s) => s.activeCourseId);
  const course = getCourseById(activeCourseId);
  const accent = courseAccent(activeCourseId);

  // The next lesson's title lives inside the course module, a ~1 MB lazy import. Learn loads the
  // same module and dynamic imports are cached, so this is paid once per course per session.
  const [next, setNext] = useState<PathwayLesson | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadCourseLessons(activeCourseId)
      .then((ls) => {
        if (cancelled) return;
        setNext(ls.find((l) => !completedLessons.includes(lessonKey(activeCourseId, l.num))) ?? null);
      })
      .catch(() => {
        if (!cancelled) setNext(null);
      });
    return () => {
      cancelled = true;
    };
  }, [activeCourseId, completedLessons]);

  const doneInCourse = useMemo(
    () => completedLessons.filter((k) => k.startsWith(`${activeCourseId}:`)).length,
    [completedLessons, activeCourseId],
  );

  /* PART PROGRESS. A lesson is banked in up to three parts, so "Continue" must count finished
     parts as well as the single resume pointer: a learner who banked Learn and closed the app is
     mid-lesson even though the pointer is gone. */
  const resumeKey = useApp((s) => s.lessonResume?.key ?? null);
  const lessonSegmentRecords = useApp((s) => s.lessonSegments);
  const segmentsDone = useMemo(
    () => (next === null ? [] : readSegmentRecord(lessonSegmentRecords[lessonKey(activeCourseId, next.num)]).done),
    [next, lessonSegmentRecords, activeCourseId],
  );
  /* The SAME step list the lesson runner plays (expandSteps), or the part count here could
     disagree with the one inside the lesson. */
  const segmentKinds = useMemo<SegmentKind[]>(
    () => (next === null
      ? []
      : segmentsOf(
          expandSteps(next.steps).map((step) => step.type),
          hasMasteryChallenge(next.challenge),
        ).map((segment) => segment.kind)),
    [next],
  );
  const resuming = next !== null && (resumeKey === lessonKey(activeCourseId, next.num) || segmentsDone.length > 0);
  const heroVerb = doneInCourse === 0 && !resuming ? 'Start' : 'Continue';
  /* Counted from the kinds this lesson HAS, not from the raw done list: a synced record can hold a
     part the lesson no longer has, which would paint the ring full on an unfinished lesson. */
  const partsFilled = segmentKinds.filter((kind) => segmentsDone.includes(kind)).length;
  const nextPartIndex = segmentKinds.findIndex((kind) => !segmentsDone.includes(kind));
  const nextPart = partsFilled > 0 && nextPartIndex >= 0
    ? { index: nextPartIndex, count: segmentKinds.length, kind: segmentKinds[nextPartIndex] }
    : null;

  const finished = next === null && doneInCourse > 0;
  // Today's free lesson is done and the next one is not classwork: say so, and offer something open.
  const access = useEntitlement('lesson', next ? lessonKey(activeCourseId, next.num) : undefined);
  const closed = !access.ok && access.reason === 'closed-by-teacher';
  const waiting = !access.ok && !closed && next !== null;
  const { line, face } = atlasLine({
    lessons: completedLessons.length, today: lessonsToday, streak, repairing: !!repairLost, finished, waiting, closed,
  });

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground glow={false} starCount={45} />
      <RevealScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <SpringPressable
            scaleTo={0.98}
            onPress={() => router.push('/you')}
            accessibilityRole="button"
            accessibilityLabel="Your profile"
            style={styles.greeting}>
            {/* First name only: the full name ran into the avatar. */}
            <ThemedText type="title" maxFontSizeMultiplier={2} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>
              {name ? `Hey there, ${name.split(' ')[0]}` : 'Hey there'}
            </ThemedText>
          </SpringPressable>
          <ProfileButton />
        </View>

        <TourAnchor id={ATLAS_TOUR_ANCHOR_NEXT_LESSON}>
          <View style={styles.hero}>
            {/* Full bleed, so the light on the floor fades out instead of stopping at the gutter. */}
            <View style={styles.scene}>
              <CourseScene courseId={activeCourseId} accent={accent} width={sceneWidth} line={line} expression={face} />
            </View>
            <RiseIn delay={120} style={styles.heroWords}>
              <ThemedText type="title" maxFontSizeMultiplier={2} numberOfLines={3} style={styles.center}>
                {next?.title ?? (finished ? 'Course complete' : 'Loading your next lesson')}
              </ThemedText>
              <ThemedText type="bodyMedium" themeColor="mutedForeground" style={styles.center}>
                {next
                  ? `${course?.title ?? 'Your course'}, lesson ${String(next.num)} of ${String(course?.totalLessons ?? next.num)}`
                  : course?.title ?? ''}
              </ThemedText>
              {nextPart && (
                <View style={styles.partRow}>
                  <SegmentRing size={22} stroke={3} segments={segmentKinds.length} filled={partsFilled} accent={accent} track={HERO_RING_TRACK} />
                  <ThemedText type="bodyMedium" maxFontSizeMultiplier={1.6}>
                    {`Part ${String(nextPart.index + 1)} of ${String(nextPart.count)}, ${PART_LABEL[nextPart.kind]}`}
                  </ThemedText>
                </View>
              )}
            </RiseIn>
            {next && closed ? (
              <SlabButton label="See my class" tone="neutral" full onPress={() => router.push('/classwork')} />
            ) : next && waiting ? (
              <View style={styles.waiting}>
                <SlabButton label="Play a game" tone="neutral" full onPress={() => router.push('/(tabs)/games' as never)} />
                <SpringPressable onPress={() => router.push('/onboarding?step=paywall')} style={styles.waitingPro} accessibilityRole="button" accessibilityLabel="Keep learning today with Pro">
                  <PremiumText type="bodyMedium">Keep learning today with Pro</PremiumText>
                </SpringPressable>
              </View>
            ) : next ? (
              <SlabButton
                label={heroVerb}
                tone="neutral"
                full
                onPress={() => router.push({ pathname: '/lesson', params: { course: activeCourseId, num: String(next.num) } })}
                accessibilityLabel={`${heroVerb} ${next.title}. Lesson ${String(next.num)} of ${String(course?.totalLessons ?? 0)}.${nextPart ? ` Part ${String(nextPart.index + 1)} of ${String(nextPart.count)}, ${PART_LABEL[nextPart.kind]}.` : ''}`}
              />
            ) : finished ? (
              <SlabButton label="Pick a new course" tone="neutral" full onPress={() => router.push('/courses')} />
            ) : null}
          </View>
        </TourAnchor>

        <StreakSection />
        <Reveal>
          <QuestList />
        </Reveal>
        <Reveal>
          <LeagueCard />
        </Reveal>
      </RevealScrollView>

      {/* Crossing a tier is the rarest thing a learner does. Mounted last so it sits above Home. */}
      <TierUpSheet tier={pendingTierUp} onClaim={claimTierUp} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.five },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.two, marginBottom: -Spacing.four },
  greeting: { flex: 1, minHeight: 44, justifyContent: 'center' },
  hero: { gap: Spacing.three },
  scene: { marginHorizontal: -Spacing.three, marginBottom: -Spacing.two },
  heroWords: { gap: Spacing.one, alignItems: 'center' },
  center: { textAlign: 'center' },
  waiting: { gap: Spacing.one },
  waitingPro: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  partRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginTop: Spacing.one },
});

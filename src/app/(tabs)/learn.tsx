/**
 * Learn — the Duolingo-style pathway trail. A horizontal course rail picks one of the 12
 * real curriculum courses; below it the circular saga nodes (done / current / locked) render
 * that course's real lessons in the production web pathway language. Progress comes from
 * `completedLessons` in the store.
 */
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  FadeIn,
  FadeInUp,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { AmbientBackground } from '@/components/ambient-background';
import { AskAtlasButton, openAtlasChat } from '@/components/ask-atlas';
import { CleanIcon } from '@/components/art/block-art';
import { CourseMark } from '@/components/art/course-mark';
import { Pedestal } from '@/components/art/pedestal';
import { Atlas } from '@/components/atlas';
import { TrailBeam, TrailDisc, DISC_TILT, discDepth, discHeight, type DiscState } from '@/components/learn/trail-disc';
import { SlabButton } from '@/components/ui/button';
import { GateSheet } from '@/components/gate-sheet';
import { RetryNotice } from '@/components/retry-notice';
import { entitled, useEntitlement, type Refusal } from '@/lib/entitlement';
import { ThemedText } from '@/components/themed-text';
import { NODE_CHALLENGE_COLOR, NODE_CURRENT_COLOR, NODE_LOCKED_COLOR, NODE_UPCOMING_COLOR } from '@/components/path-node';
import { Radius, Spacing, FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { courseAccent, courseHeroFill, shade } from '@/lib/course-accents';
import { COURSES, getCourseById, isCourseAvailable, loadCourseLessons, type PathwayLesson } from '@/lib/curriculum';
import { LESSONS_PER_UNIT, unitNameFor } from '@/lib/course-units';
import { expandSteps } from '@/lib/lesson-steps';
import { hasMasteryChallenge } from '@/lib/mastery-challenge-model';
import { readSegmentRecord, segmentsOf, type SegmentKind } from '@/lib/lesson-segments';
import { SegmentRing } from '@/components/segment-ring';
import { lessonKey, useApp } from '@/lib/store';
import { takeLessonTrailCelebration, type LessonTrailCelebration } from '@/lib/lesson-trail-celebration';
import { ProgressFill } from '@/shared/motion/progress-fill';
import { RiseIn } from '@/shared/motion/rise-in';
import { SemanticMotion } from '@/shared/motion/semantic-motion';
import { Nudge } from '@/shared/motion/nudge';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration, Ease } from '@/shared/motion/tokens';
import { ProfileButton } from '@/components/profile-button';

/*
 * THE ROAD (2026-12-24 refresh). Each unit is a winding road; each lesson is a disc lying on it.
 * Titles sit BESIDE their disc, on the side the road is bending away from, so the road is one
 * unbroken line. They used to sit underneath, which meant masking the line out behind every title
 * and left only small ticks of it showing.
 */
const SAGA_NODE = 78;
const SAGA_CURRENT = 94;
const SAGA_PITCH = 108;
const SAGA_AMPLITUDE = 54;
const SAGA_ROAD = 12;
const SAGA_LABEL_GAP = 14;
/** Atlas stands on the current disc, so that stop needs his height clear above it. */
const SAGA_ATLAS = 66;
const SAGA_ATLAS_ROOM = 54;
/** The challenge and the last lesson carry an object instead of a tick. */
const SAGA_OBJECT_ROOM = 30;
const SAGA_BEAM_HEIGHT = 136;
/* Sourced from <PathNode>, not redeclared: Home's onboarding path uses the same two colours. */
const SAGA_CURRENT_COLOR = NODE_CURRENT_COLOR;
const SAGA_LOCKED_COLOR = NODE_LOCKED_COLOR;
const SAGA_UPCOMING_COLOR = NODE_UPCOMING_COLOR;
const SAGA_CHALLENGE_COLOR = NODE_CHALLENGE_COLOR;
const SAGA_CONNECTOR_DRAW = 180;
const AnimatedPath = Animated.createAnimatedComponent(Path);

/** Room between the current disc and its part ring. */
const SAGA_RING_CLEARANCE = 10;

/**
 * A stable empty shape for every node that is not the current one.
 *
 * A fresh `[]` per node per render would be a new identity in a list of 25, which is how a
 * `useMemo` or a memoised child downstream quietly stops memoising.
 */
/** Height of the course object's stage at the top of the road. */
const STAGE_HEIGHT = 190;
/** Unit header plus its gap, for scrolling to a stop inside the unit. */
const UNIT_HEADER = 84;

const NO_KINDS: SegmentKind[] = [];

function sagaSegment(from: { x: number; y: number }, to: { x: number; y: number }) {
  const bend = (to.y - from.y) / 2;
  return `M ${String(from.x)} ${String(from.y)} C ${String(from.x)} ${String(from.y + bend)}, ${String(to.x)} ${String(to.y - bend)}, ${String(to.x)} ${String(to.y)}`;
}

function EarnedConnector({ d, color }: { d: string; color: string }) {
  const reduced = useReducedMotion();
  const offset = useSharedValue(reduced ? 0 : SAGA_CONNECTOR_DRAW);

  useEffect(() => {
    offset.set(
      reduced
        ? 0
        : withTiming(0, {
            duration: Duration.screen,
            easing: Ease.enter,
          }),
    );
  }, [offset, reduced]);

  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: offset.get() }));
  return (
    <AnimatedPath
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={SAGA_ROAD}
      strokeLinecap="round"
      strokeDasharray={SAGA_CONNECTOR_DRAW}
      animatedProps={animatedProps}
    />
  );
}

function SagaConnector({
  d,
  color,
  accent,
  earned,
}: {
  d: string;
  color: string;
  accent: string;
  earned: boolean;
}) {
  return (
    <>
      <Path d={d} fill="none" stroke={color} strokeWidth={SAGA_ROAD} strokeLinecap="round" />
      {earned && <EarnedConnector d={d} color={accent} />}
    </>
  );
}

function SagaNodeMotion({ earned, children }: { earned: boolean; children: ReactNode }) {
  return <SemanticMotion event="node-unlock" enabled={earned}>{children}</SemanticMotion>;
}

/**
 * The header flame has one small physical beat: it lifts, leans and breathes by only two points. Keeping the wrapper here makes this a streak-specific motion cue,
 * rather than turning every flame in the app into an idle loop.
 */
function LivingStreakFlame() {
  const reduced = useReducedMotion();
  const phase = useSharedValue(0);

  useEffect(() => {
    if (reduced) {
      cancelAnimation(phase);
      phase.set(0);
      return;
    }

    phase.set(
      withRepeat(
        withTiming(1, { duration: 620, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(phase);
  }, [phase, reduced]);

  const motionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(phase.get(), [0, 1], [1, -2]) },
      { rotate: `${String(interpolate(phase.get(), [0, 1], [-3, 3]))}deg` },
      { scale: interpolate(phase.get(), [0, 1], [0.96, 1.06]) },
    ],
  }));

  return (
    <Animated.View style={[styles.streakFlame, motionStyle]} accessible={false}>
      <CleanIcon name="flame" size={20} />
    </Animated.View>
  );
}


export default function Learn() {
  const theme = useTheme();
  const params = useLocalSearchParams<{ qa?: string }>();
  const qa = __DEV__ ? params.qa : undefined;
  const { width } = useWindowDimensions();
  /* The trail's width, and with it the LEVEL card's edges. Spacing.three per side, the same gutter as
     the header, the trial card and the course chips, so every card on this screen shares one left
     and one right edge. It was Spacing.four, which inset the level card 8pt more than the trial
     card directly above it. */
  const sagaWidth = Math.min(width - Spacing.three * 2, 460);

  const activeCourseId = useApp((s) => s.activeCourseId);
  const setActiveCourse = useApp((s) => s.setActiveCourse);
  const completedLessons = useApp((s) => s.completedLessons);
  const streak = useApp((s) => s.streakNow().streak); // live, like Home: the stored value is stale after a break

  const course = getCourseById(activeCourseId);

  // loadCourseLessons is async (dynamic import). Keep the previous course's trail on screen
  // while the next one resolves so switching never flashes an empty path.
  // `loaded` holds whichever course is actually on screen, so "still loading" is derived rather
  // than a second state — no setState during the effect body.
  const [loaded, setLoaded] = useState<{ id: string; lessons: PathwayLesson[] } | null>(null);
  /** Course id whose chunk failed to load. Distinguishes a dropped import from an empty course. */
  const [failed, setFailed] = useState<string | null>(null);
  /** Bumped by the retry so the effect re-runs for the same course id. */
  const [attempt, setAttempt] = useState(0);
  const [celebrating, setCelebrating] = useState<LessonTrailCelebration | null>(null);

  useFocusEffect(
    useCallback(() => {
      const celebration = takeLessonTrailCelebration();
      if (!celebration) return;
      setCelebrating(celebration);
      const settle = setTimeout(() => setCelebrating(null), Duration.screen + 700);
      /*
       * CLEARED ON BLUR, NOT ONLY ON THE TIMER. Leaving the tab inside the settle window used to
       * clear the timeout and leave `celebrating` set, and the next focus takes a null handoff and
       * returns early, so the stale value survived: the node re-fired its "earned" bounce for a
       * lesson finished minutes ago. The part ring makes that worse, because its SemanticMotion
       * reads the same value and would replay an arc that was already filled when the tab opened.
       * A celebration is one animation for one visit; it does not outlive the visit.
       */
      return () => {
        clearTimeout(settle);
        setCelebrating(null);
      };
    }, []),
  );

  useEffect(() => {
    let cancelled = false;
    // Clears a stale error when the dependency changes, before the fetch that may set a new one.
    // React bails out via Object.is when the value is already null, so on the common path this
    // renders nothing -- it is not the cascading render the rule exists to catch. refs/TASK_QUEUE.md
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFailed(null);
    loadCourseLessons(activeCourseId)
      .then((lessons) => {
        if (!cancelled) setLoaded({ id: activeCourseId, lessons });
      })
      .catch(() => {
        /*
         * A FAILED LOAD IS NOT AN EMPTY COURSE. The previous version fell through to the empty
         * state so the tab would not blank, which is right about the tab and wrong about the
         * message: every course in the corpus has 25 lessons, so "No lessons available for this
         * course yet" is never true, and a user who hits a dropped chunk is told a course they
         * paid for has no content. Caught in the visual sweep, on personalFinance, which has 25.
         */
        if (!cancelled) {
          setFailed(activeCourseId);
          setLoaded({ id: activeCourseId, lessons: [] });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeCourseId, attempt]);

  const lessons = useMemo(() => (qa ? [] : loaded?.lessons ?? []), [loaded, qa]);
  const trailCourseId = loaded?.id ?? activeCourseId;
  // Keyed to the course actually ON SCREEN, not the one being switched to. During the async
  // loadCourseLessons swap `loaded.id` is still the outgoing course, so accenting by
  // `activeCourseId` painted the OLD course's rows and unit names in the NEW course's colour.
  const accent = courseAccent(trailCourseId);

  /*
   * WHY THIS COURSE IS IN YOUR PATH.
   *
   * Same source as Home's hero: `recommendPathDetailed` already carries the answer that earned
   * each slot. Keyed to `trailCourseId` and NOT `activeCourseId` on purpose — the trail below
   * lags the rail by one transition, and a reason that describes a different course than the
   * lessons under it is worse than no reason at all.
   *
   * Null for a hand-picked course, and null for the courses the recommendation never reached.
   * Both cases stay silent rather than inventing a justification.
   */
  const pending = qa === 'loading' || (!qa && loaded?.id !== activeCourseId);
  const shownFailed = qa === 'error' ? activeCourseId : failed;
  /** switching between two courses — dim the outgoing trail instead of flashing an empty path */
  const stale = pending && loaded !== null;

  const doneFlags = useMemo(
    () => lessons.map((l) => completedLessons.includes(lessonKey(trailCourseId, l.num))),
    [lessons, completedLessons, trailCourseId],
  );
  const doneCount = doneFlags.filter(Boolean).length;
  // the active node is the first unfinished lesson; -1 once the course is complete
  const current = doneFlags.indexOf(false);
  const total = lessons.length;

  /*
   * HOW MANY PARTS THE CURRENT LESSON HAS — AND ONLY THE CURRENT ONE.
   *
   * ONE LESSON, NOT TWENTY-FIVE. Reading `lesson.steps` is not a field read: `withMobileDecks`
   * (curriculum/index.ts) hides a getter behind it that runs `mobileSteps` on first touch, which
   * is the whole reason `scripts/lazy-deck-pin.mjs` exists ("loading a course must not derive the
   * decks of lessons nobody opened", 721 derivations and about 65ms of them corpus-wide). Looping
   * every lesson here put that cost straight back, on the render thread rather than the loader, so
   * lazy-deck-pin could not see it: MEASURED at 88.8 / 60.4 / 75.4ms for investing-fundamentals,
   * personal-finance and financial-analytics under `--no-opt --no-sparkplug --no-maglev`, the same
   * interpreter-only stand-in for Hermes that pin used, and paid again on every course switch.
   * Exactly one node ever draws a ring, so exactly one lesson's shape is derived. Re-measured the
   * same way for one lesson: 6.4 / 16.0 / 5.7ms.
   *
   * Derived from the steps rather than stored, because the store records finished parts by KIND
   * ('learn' | 'vocab' | 'practice') and deliberately never the count (design 2b): a curriculum
   * sync can add or remove a lesson's keyTermsCards screen, and a persisted count would then
   * describe a shape that no longer exists. `segmentsOf` is the same pure function the runner
   * splits the lesson with, fed the same deck-wrapped `expandSteps` list, so the ring cannot
   * disagree with the part card the learner just closed.
   */
  const currentLesson = current >= 0 ? lessons[current] ?? null : null;
  const currentKinds = useMemo<SegmentKind[]>(
    () => (currentLesson === null
      ? []
      : segmentsOf(
          expandSteps(currentLesson.steps).map((step) => step.type),
          hasMasteryChallenge(currentLesson.challenge),
        ).map((segment) => segment.kind)),
    [currentLesson],
  );

  /*
   * HOW MANY OF THEM ARE DONE.
   *
   * Subscribed to the `lessonSegments` record itself, not to the store's `segmentsDoneFor`
   * getter. Zustand compares a selector's RESULT with Object.is and the getter's identity never
   * changes, so selecting the getter alone would freeze this ring at whatever it showed on mount
   * and a part finished mid-session would never appear.
   *
   * `readSegmentRecord` and not a raw `.done`: a persisted record can carry an unknown kind or a
   * duplicate after a downgrade, and the validator is the one place that decides what a malformed
   * record means. The getter's extra branch (a completed lesson counts every kind) is not needed
   * here, because the only node that draws a ring is `current`, and `current` is by definition the
   * first lesson NOT in `completedLessons`.
   */
  const lessonSegmentRecords = useApp((s) => s.lessonSegments);
  const currentDone = useMemo(
    () => (currentLesson === null
      ? []
      : readSegmentRecord(lessonSegmentRecords[lessonKey(trailCourseId, currentLesson.num)]).done),
    [currentLesson, lessonSegmentRecords, trailCourseId],
  );
  /*
   * MATCHED BY KIND, NEVER COUNTED. `segmentEntry` (lesson-segments.ts) opens the lesson at the
   * first kind NOT in `done`, and this trail has to name the same part or the ring and the runner
   * disagree about the same tap. Counting instead is wrong in exactly the case the kind-keyed
   * record was chosen for (design 2b): a sync drops a lesson's keyTermsCards while `done` holds
   * ['learn','vocab'], and `done.length` then indexes a two-part shape as 2 of 2 — a FULL ring on
   * a lesson nobody finished, and an unclamped label reading "Part 3 of 2 next". Intersecting with
   * the live shape cannot exceed it, so the clamp is not needed either.
   */
  const currentFilled = useMemo(
    () => currentKinds.filter((kind) => currentDone.includes(kind)).length,
    [currentKinds, currentDone],
  );
  const currentNextPart = useMemo(() => {
    const j = currentKinds.findIndex((kind) => !currentDone.includes(kind));
    // Every kind done on an unfinished lesson is the malformed case `segmentEntry` also meets; it
    // answers the last segment, so this names the last part rather than inventing a fourth.
    return j < 0 ? currentKinds.length - 1 : j;
  }, [currentKinds, currentDone]);
  const units = useMemo(
    () => Array.from({ length: Math.ceil(total / LESSONS_PER_UNIT) }, (_, unitIndex) => ({
      index: unitIndex,
      start: unitIndex * LESSONS_PER_UNIT,
      lessons: lessons.slice(unitIndex * LESSONS_PER_UNIT, (unitIndex + 1) * LESSONS_PER_UNIT),
      title: unitNameFor(trailCourseId, unitIndex * LESSONS_PER_UNIT) ?? `Level ${String(unitIndex + 1)}`,
    })),
    [lessons, total, trailCourseId],
  );

  /*
   * The entitlement gate for lessons. Distinct from `locked` below, which is a PROGRESSION lock
   * (n.i > current) — money cannot unlock lesson 5 for someone who has not finished lesson 4, and
   * §20.4 forbids showing a paywall for something money cannot buy. So a sequence-locked node
   * states its own condition (Duolingo's "Finish 7 lessons to start competing" move) while an
   * unentitled one opens the sheet.
   */
  const [gate, setGate] = useState<Refusal | null>(null);
  // Today's free lesson is done and the current stop is not classwork: it opens tomorrow.
  const access = useEntitlement('lesson', currentLesson ? lessonKey(trailCourseId, currentLesson.num) : undefined);
  const closedByTeacher = !access.ok && access.reason === 'closed-by-teacher';
  const opensTomorrow = !access.ok && !closedByTeacher && !!currentLesson;
  const closedLessons = useApp((s) => s.closedLessons);
  // A tap on a locked node answers "not yet": shake + haptic, and its title briefly says why.
  const [nudge, setNudge] = useState<{ index: number; n: number } | null>(null);
  useEffect(() => {
    if (!nudge) return;
    const t = setTimeout(() => setNudge((cur) => (cur === nudge ? null : cur)), 1600);
    return () => clearTimeout(t);
  }, [nudge]);

  /*
   * Keep the selected chip in view when the course changes from elsewhere (e.g. /courses).
   *
   * The old card rail could compute this from RAIL_CARD_WIDTH because every card was 132pt. Chips
   * are as wide as their course title, so a computed offset would be a magic number that is wrong
   * for eleven of the twelve. Each chip reports its real x on layout instead, and the scroll uses
   * the measured value — the same reason §0.3 exists, applied to a layout constant.
   */
  const openLesson = (num: number) => {
    const refusal = entitled(useApp.getState(), 'lesson', lessonKey(trailCourseId, num));
    if (!refusal.ok && refusal.reason === 'closed-by-teacher') {
      const index = lessons.findIndex((l) => l.num === num);
      setNudge((cur) => ({ index, n: (cur?.n ?? 0) + 1 }));
      return;
    }
    if (!refusal.ok) {
      setGate(refusal);
      return;
    }
    router.push({ pathname: '/lesson', params: { course: trailCourseId, num: String(num) } });
  };

  /* OPEN AT YOUR LESSON. The trail is about 2,900pt tall and always opened at lesson 1, so lesson
     20 was nine swipes away. The first layout of the unit holding the current lesson places it a
     third of the way down; finishing a lesson then glides to the next one. */
  const reduced = useReducedMotion();
  const trail = useRef<ScrollView>(null);
  const settledAt = useRef<string | null>(null);
  const settleTrail = (unitY: number, nodeY: number) => {
    const key = `${trailCourseId}:${String(current)}`;
    if (settledAt.current === key) return;
    const glide = !reduced && settledAt.current?.startsWith(`${trailCourseId}:`) === true;
    settledAt.current = key;
    // Lesson 1 opens at the very top, so a new student meets the course object first.
    trail.current?.scrollTo({ y: current === 0 ? 0 : Math.max(0, unitY + nodeY - 250), animated: glide });
  };

  const rail = useRef<ScrollView>(null);
  const chipX = useRef<Record<string, number>>({});
  useEffect(() => {
    const x = chipX.current[activeCourseId];
    if (x === undefined) return;
    // Leave a chip's width of context to the left so the selected one does not sit flush against
    // the edge looking like the first item.
    rail.current?.scrollTo({ x: Math.max(0, x - Spacing.four), animated: true });
  }, [activeCourseId]);

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={45} />

      {/* Sticky header */}
      <RiseIn>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <SpringPressable onPress={() => router.push('/courses')} style={{ flex: 1 }}>
              {/*
                * AX5 REDUCED THIS HEADER TO "Be..." AND "0% co...". Captured on device before
                * changing anything. Two characters is not a graceful truncation — the learning
                * surface stopped saying which course you are in.
                *
                * Same shape as the home header and lesson card: a flex:1 column beside a fixed
                * progress pill, so a 22pt title at 3.12x wants far more width than the slot has
                * and `numberOfLines={1}` resolved it by discarding the word. Caps bound the
                * growth, and dropping the clamps lets both lines wrap instead of vanish.
                *
                * The cap is 1.6, not the 2 used on home. A first attempt at 2 still ellipsised
                * to "Behavio / ral Fin..." and broke mid-word, because at 44pt only ~7
                * characters fit a line here. 1.6 gives ~35pt, which puts "Behavioral" on one
                * line and "Finance" on the next: complete AND cleanly broken. Verified on
                * device both times rather than assumed.
                */}
              <ThemedText type="title" maxFontSizeMultiplier={1.6} style={{ fontSize: FontSize.titleSm }} numberOfLines={2}>{/* 'Learn', not the course title: the selected chip right below already names the course. */}Learn</ThemedText>
            </SpringPressable>
            {/*
              * THE STREAK FOLLOWS YOU ONTO THE LEARNING SURFACE. Audit finding (FINDINGS.md, LEARN):
              * 4/4 comparators show a streak counter here — Duolingo, Speak, Babbel and Learna all
              * put one in the top strip. This screen showed only `doneCount/total`, which is course
              * PROGRESS, not session commitment, and the streak lived on Home alone. A streak you
              * cannot see while doing the thing that extends it is a weaker commitment device.
              *
              * Hidden at 0 rather than rendered as "0": a zero streak is the one state where showing
              * the number argues against the behaviour it exists to encourage. Home has room for the
              * "X min to keep your streak" line that gives a 0 context; this header does not.
              *
              * Same flame + theme.streak treatment as home.tsx, deliberately — the point of the
              * finding is that persistent status looks the SAME everywhere it appears.
              */}
            {streak > 0 && (
              <View
                accessible
                accessibilityLabel={`${String(streak)} day streak`}
                style={[styles.countPill, styles.streakPill, { backgroundColor: theme.streak + '18', borderColor: theme.streak + '40' }]}>
                <LivingStreakFlame />
                <ThemedText type="smallBold" style={{ color: theme.streak }}>{streak}</ThemedText>
              </View>
            )}
            <AskAtlasButton topic={course?.title} />
            <ProfileButton />
          </View>
          {/* Appears after the first lesson: at 0 it was an empty bar stacked on the trial bar. */}
          {doneCount > 0 && (
            <View style={[styles.track, { backgroundColor: theme.muted }]}>
              <ProgressFill ratio={total ? doneCount / total : 0} color={accent} style={styles.fill} />
            </View>
          )}
        </View>
      </RiseIn>


      {/*
        * COMPACT COURSE CHIPS — 44pt, replacing a 150pt card rail.
        *
        * The rail was 150pt of the 874pt screen and it is why only five lesson nodes fitted. It kept
        * ONE function worth keeping — switching course without leaving the screen — and spent 150pt
        * on art, a progress ring and a count to do it. These chips keep the function at 44pt, which
        * is also the HIG touch minimum, so nothing was traded for the space.
        *
        * The richer presentation still exists: the header taps through to /courses, which is the
        * surface that can afford course art.
        */}
      <View>
      <ScrollView
        ref={rail}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipRow}>
        {COURSES.map((c) => {
          const on = c.id === activeCourseId;
          const available = isCourseAvailable(c.id);
          const cAccent = courseAccent(c.id);
          const done = completedLessons.filter((id) => id.startsWith(`${c.id}:`)).length;
          return (
            <SpringPressable
              key={c.id}
              scaleTo={0.95}
              onPress={() => setActiveCourse(c.id)}
              disabled={!available}
              accessibilityRole="button"
              accessibilityLabel={available
                ? `${c.title}, ${String(done)} of ${String(c.totalLessons)} complete`
                : `${c.title}, coming soon`}
              accessibilityState={{ selected: on, disabled: !available }}
              onLayout={(e) => {
                chipX.current[c.id] = e.nativeEvent.layout.x;
                // On open the effect above ran before any chip had a position, so the selected one
                // could sit cut off at the screen edge.
                if (on) rail.current?.scrollTo({ x: Math.max(0, e.nativeEvent.layout.x - Spacing.four), animated: false });
              }}>
              <View
                style={[
                  styles.chip,
                  !available && styles.comingSoonChip,
                  {
                    backgroundColor: on ? cAccent + '2E' : theme.card,
                    borderColor: on ? cAccent : theme.border,
                    borderWidth: on ? 1.5 : StyleSheet.hairlineWidth,
                  },
                ]}>
                <CourseMark id={c.id} size={20} muted={!on} />
                <ThemedText
                  type="smallBold"
                  numberOfLines={1}
                  style={{ color: on ? theme.text : theme.mutedForeground }}>
                  {c.title}
                </ThemedText>
              </View>
            </SpringPressable>
          );
        })}
      </ScrollView>
      {/* The last chip fades out instead of being cut by the screen edge: there is more this way. */}
      <LinearGradient pointerEvents="none" colors={[theme.background + '00', theme.background]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.railFade} />
      </View>

      <ScrollView ref={trail} style={styles.trailScroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {total === 0 ? (
          <View style={styles.empty}>
            {pending ? <ActivityIndicator color={accent} /> : null}
            {shownFailed === activeCourseId && !pending ? (
              /* RetryNotice already exists for exactly this: a true sentence plus a way out. */
              <RetryNotice
                message="This course did not finish loading."
                onRetry={() => setAttempt((n) => n + 1)}
              />
            ) : (
              <ThemedText type="small" themeColor="mutedForeground">
                {pending ? 'Loading lessons…' : 'No lessons available for this course yet.'}
              </ThemedText>
            )}
          </View>
        ) : (
          <TrailFade key={trailCourseId} stale={stale} style={[styles.sagaCourse, { width: sagaWidth }]}>
            <View style={styles.stage}>
              <Pedestal id={`learn-${trailCourseId}`} accent={accent} width={sagaWidth} height={STAGE_HEIGHT} radius={104} floor={58} depth={13} shadows={[{ x: sagaWidth / 2, y: 6, r: 46 }]} />
              <CourseMark id={trailCourseId} size={124} />
            </View>
            {units.map((unit) => {
              const centerX = sagaWidth / 2;
              let y = SAGA_CURRENT * DISC_TILT / 2 + Spacing.two;
              const nodes = unit.lessons.map((lesson, localIndex) => {
                const lessonIndex = unit.start + localIndex;
                const special = (lessonIndex + 1) % 10 === 0 || lessonIndex === lessons.length - 1;
                if (localIndex > 0) y += SAGA_PITCH;
                y += lessonIndex === current ? SAGA_ATLAS_ROOM : special ? SAGA_OBJECT_ROOM : 0;
                return {
                  lesson,
                  lessonIndex,
                  special,
                  x: centerX + Math.sin((lessonIndex / 2.5) * Math.PI) * SAGA_AMPLITUDE,
                  y,
                };
              });
              const sagaHeight = y + SAGA_CURRENT * DISC_TILT / 2 + discDepth(SAGA_CURRENT) + Spacing.two;
              const here = nodes.find((node) => node.lessonIndex === current);

              return (
                <View
                  key={unit.index}
                  style={styles.sagaUnit}
                  onLayout={here ? (e) => settleTrail(e.nativeEvent.layout.y + UNIT_HEADER, here.y) : undefined}>
                  {/* White on the course colour at hero depth: course-hero-contrast-pin measures it. */}
                  <View style={[styles.levelHeader, { backgroundColor: courseHeroFill(trailCourseId)[1], borderBottomColor: shade(accent, 0.72) }]}>
                    <View style={styles.levelWords}>
                      <ThemedText type="smallBold" style={styles.levelCount}>{`Unit ${String(unit.index + 1)}`}</ThemedText>
                      <ThemedText type="heading" numberOfLines={2} style={styles.onCourse}>{unit.title}</ThemedText>
                    </View>
                    <ThemedText type="heading" style={styles.onCourse} accessibilityLabel={`${String(nodes.filter((n) => doneFlags[n.lessonIndex]).length)} of ${String(nodes.length)} lessons done`}>
                      {`${String(nodes.filter((n) => doneFlags[n.lessonIndex]).length)}/${String(nodes.length)}`}
                    </ThemedText>
                  </View>

                  <View style={[styles.sagaTrail, { width: sagaWidth, height: sagaHeight }]}>
                    <Svg pointerEvents="none" style={StyleSheet.absoluteFill} width={sagaWidth} height={sagaHeight}>
                      {nodes.slice(0, -1).map((node, localIndex) => {
                        const next = nodes[localIndex + 1];
                        /* Drawn only when the LESSON finished. A celebration for one part of a
                           lesson leaves the next stop locked, so a line to it would be a lie. */
                        const earned = celebrating?.segment === undefined
                          && celebrating?.lessonId === lessonKey(trailCourseId, node.lesson.num);
                        return (
                          <SagaConnector
                            key={node.lessonIndex}
                            d={sagaSegment(node, next)}
                            color={doneFlags[node.lessonIndex] ? shade(accent, 0.5) : theme.muted}
                            accent={SAGA_CURRENT_COLOR}
                            earned={earned}
                          />
                        );
                      })}
                    </Svg>

                    {nodes.map((node) => {
                      const { lesson, lessonIndex } = node;
                      const done = doneFlags[lessonIndex];
                      const active = lessonIndex === current;
                      const locked = current >= 0 && lessonIndex > current;
                      const challenge = (lessonIndex + 1) % 10 === 0;
                      const capstone = lessonIndex === lessons.length - 1;
                      const nodeSize = active ? SAGA_CURRENT : SAGA_NODE;
                      const completedFace = challenge ? SAGA_CHALLENGE_COLOR : accent;
                      const nodeId = lessonKey(trailCourseId, lesson.num);
                      /* Same rule as the road above: the bounce means the whole lesson finished. */
                      const earned = celebrating?.segment === undefined && celebrating?.lessonId === nodeId;
                      const kinds = active ? currentKinds : NO_KINDS;
                      const ringFilled = active ? currentFilled : 0;
                      const showRing = active && kinds.length > 1;
                      const ringSize = nodeSize + SAGA_RING_CLEARANCE * 2;
                      const face = locked
                        ? SAGA_LOCKED_COLOR
                        : active
                          ? SAGA_CURRENT_COLOR
                          : done
                            ? completedFace
                            : SAGA_UPCOMING_COLOR;
                      const state: DiscState = locked ? 'locked' : active ? 'current' : done ? 'done' : 'open';
                      const faceTop = node.y - (nodeSize * DISC_TILT) / 2;
                      const labelLeft = node.x > centerX + 1;
                      const labelEdge = nodeSize / 2 + (showRing ? SAGA_RING_CLEARANCE : 0) + SAGA_LABEL_GAP;

                      return (
                        <View key={lessonIndex} pointerEvents="box-none" style={StyleSheet.absoluteFill}>
                          {active && (
                            <View pointerEvents="none" style={[styles.placed, { left: node.x - 70, top: node.y - SAGA_BEAM_HEIGHT + 25 }]}>
                              <TrailBeam id={`beam-${String(lessonIndex)}`} color={face} width={140} height={SAGA_BEAM_HEIGHT} />
                            </View>
                          )}
                          {/* The parts of this lesson as a ring lying on the ground round the disc. */}
                          {showRing && (
                            <View
                              pointerEvents="none"
                              style={[styles.placed, styles.groundRing, { left: node.x - ringSize / 2, top: node.y + discDepth(nodeSize) / 2 - ringSize / 2 }]}>
                              {/* Bank a part and the ring answers; the disc itself did not change state. */}
                              <SemanticMotion
                                key={String(ringFilled)}
                                event="mastery-increase"
                                enabled={celebrating?.segment !== undefined && celebrating.lessonId === nodeId}>
                                <SegmentRing size={ringSize} segments={kinds.length} filled={ringFilled} accent={accent} track={theme.border} />
                              </SemanticMotion>
                            </View>
                          )}
                          <View style={[styles.placed, { left: node.x - nodeSize / 2, top: faceTop, width: nodeSize, height: discHeight(nodeSize) }]}>
                            <SagaNodeMotion key={earned ? 'earned' : 'still'} earned={earned}>
                              <Nudge trigger={nudge?.index === lessonIndex ? nudge.n : 0}>
                                <SpringPressable
                                  haptic={!locked}
                                  scaleTo={1}
                                  sink={locked ? 2 : discDepth(nodeSize) / 2}
                                  onPress={() => {
                                    if (locked) {
                                      setNudge((cur) => ({ index: lessonIndex, n: (cur?.n ?? 0) + 1 }));
                                      return;
                                    }
                                    openLesson(lesson.num);
                                  }}
                                  accessibilityRole="button"
                                  accessibilityState={{ disabled: locked }}
                                  accessibilityLabel={
                                    locked
                                      ? `${lesson.title}. Finish the lesson before this one to unlock it.`
                                      : `${lesson.title}${
                                          done
                                            ? '. Complete'
                                            : active && showRing && ringFilled > 0
                                              ? `. Part ${String(currentNextPart + 1)} of ${String(kinds.length)} next`
                                              : active
                                                ? '. Start here'
                                                : ''
                                        }`
                                  }>
                                  <TrailDisc
                                    id={`disc-${String(lessonIndex)}`}
                                    width={nodeSize}
                                    face={face}
                                    state={state}
                                    standing={active ? undefined : capstone ? 'trophy' : challenge ? 'star' : undefined}
                                  />
                                </SpringPressable>
                              </Nudge>
                            </SagaNodeMotion>
                          </View>
                          {active && (
                            <Animated.View
                              entering={reduced ? undefined : FadeInUp.delay(160).duration(Duration.slow).springify().dampingRatio(0.7)}
                              style={[styles.placed, { left: node.x - SAGA_ATLAS / 2, top: node.y - SAGA_ATLAS - 15 }]}>
                              <Atlas
                                size={SAGA_ATLAS}
                                expression="happy"
                                idle
                                onPress={() => openAtlasChat(course?.title)}
                                accessibilityLabel="Ask Atlas"
                              />
                            </Animated.View>
                          )}
                          <View
                            pointerEvents="none"
                            style={[
                              styles.nodeLabel,
                              { top: node.y + discDepth(nodeSize) / 2 - 40 },
                              labelLeft
                                ? { left: 0, width: node.x - labelEdge }
                                : { left: node.x + labelEdge, width: sagaWidth - node.x - labelEdge },
                            ]}>
                            <ThemedText
                              type={active ? 'heading' : 'bodyMedium'}
                              numberOfLines={3}
                              maxFontSizeMultiplier={1.4}
                              style={[styles.nodeTitle, labelLeft && styles.nodeTitleLeft, { color: active ? theme.text : theme.mutedForeground }, locked && styles.lockedTitle]}>
                              {nudge?.index === lessonIndex ? (closedLessons.includes(nodeId) ? 'Your teacher closed this one for now' : 'Finish the lesson before this one') : lesson.title}
                            </ThemedText>
                            {active && opensTomorrow && (
                              <ThemedText type="smallBold" maxFontSizeMultiplier={1.4} style={[labelLeft && styles.nodeTitleLeft, { color: theme.iconLilac }]}>Opens tomorrow</ThemedText>
                            )}
                            {active && closedByTeacher && (
                              <ThemedText type="smallBold" maxFontSizeMultiplier={1.4} style={[labelLeft && styles.nodeTitleLeft, { color: theme.iconLilac }]}>Closed by your teacher</ThemedText>
                            )}
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>
              );
            })}
          </TrailFade>
        )}
      </ScrollView>

      {/* Always in reach, wherever the road is scrolled to. Not the title again: the lit stop has it. */}
      {currentLesson && !pending && (
        <View style={[styles.startBar, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
          {opensTomorrow ? (
            <View style={styles.tomorrowRow}>
              <View style={styles.flexOne}>
                <ThemedText type="bodyMedium">Done for today!</ThemedText>
                <ThemedText type="small" themeColor="mutedForeground">{`Lesson ${String(currentLesson.num)} opens tomorrow`}</ThemedText>
              </View>
              <SlabButton label="Go Pro" tone="premium" accessibilityLabel="Go Pro to keep learning today" onPress={() => router.push('/onboarding?step=paywall')} />
            </View>
          ) : closedByTeacher ? (
            <View style={styles.tomorrowRow}>
              <View style={styles.flexOne}>
                <ThemedText type="bodyMedium">{`Lesson ${String(currentLesson.num)} is closed for now`}</ThemedText>
                <ThemedText type="small" themeColor="mutedForeground">Your teacher will open it again</ThemedText>
              </View>
              <SlabButton label="My class" tone="neutral" onPress={() => router.push('/classwork')} />
            </View>
          ) : (
          <SlabButton
            label={`${currentDone.length > 0 || doneCount > 0 ? 'Continue' : 'Start'} lesson ${String(currentLesson.num)}`}
            tone="neutral"
            full
            onPress={() => openLesson(currentLesson.num)}
          />
          )}
        </View>
      )}

      {/*
        * Rendered INSIDE the screen, so the path stays mounted behind it. Verify on device: with the
        * sheet open, `sim.sh screen` must still list this screen's labels — if they vanish, someone
        * turned it back into a route.
        */}
      {gate && (
        <GateSheet
          feature="lesson"
          refusal={gate}
          visible
          onDismiss={() => setGate(null)}
          onSeePro={() => {
            setGate(null);
            router.push('/onboarding?step=paywall');
          }}
          onWhyNotFree={() => {
            setGate(null);
            router.push('/why-not-free');
          }}
        />
      )}
    </SafeAreaView>
  );
}


/**
 * The trail for one course. Keyed by course, so a switch mounts a fresh trail that settles in
 * (Duration.base, Ease.enter) instead of snapping; while the next course loads, the old trail dims
 * over Duration.fast rather than cutting to 35%.
 */
function TrailFade({ stale, style, children }: { stale: boolean; style: StyleProp<ViewStyle>; children: ReactNode }) {
  const reduced = useReducedMotion();
  const o = useSharedValue(stale ? 0.35 : 1);
  useEffect(() => {
    const to = stale ? 0.35 : 1;
    o.set(reduced ? to : withTiming(to, { duration: Duration.fast, easing: Ease.inOut }));
  }, [stale, reduced, o]);
  const dim = useAnimatedStyle(() => ({ opacity: o.get() }));
  return (
    <Animated.View entering={reduced ? undefined : FadeIn.duration(Duration.base).easing(Ease.enter)} style={[style, dim]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  /* Carried over verbatim from home.tsx with the strip itself. */
  /* The border owns the outer margins; the row owns the padding inside it. */
  trialStrip: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.three, paddingHorizontal: Spacing.three },
  /*
   * THE TRACK SPANS THE COLUMN. The three days were a fixed 26pt each, so they filled about a
   * fifth of the row and left the middle of the card visibly empty next to Atlas -- the card read
   * as unfinished rather than compact. `flex: 1` per day makes the three segments a progress track
   * the width of the text above them, which is also what makes the ramp legible: three stops
   * spread across 26pt are three dots, spread across the column they are a gradient you can read.
   */
  safe: { flex: 1 },
  /* paddingBottom separates the course progress track from whatever follows. With none, the track
     sat 4pt above the trial card's gradient border and the two read as one broken double line. */
  header: { paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.two + Spacing.one },
  /* CENTRED, not flex-start. At flex-start the title, the 32pt streak pill and the two 44pt round
     buttons each hung from the top edge at a different height, so the row had three different
     centres. The title can still wrap to two lines at large Dynamic Type; centring keeps the
     controls on its middle rather than its first line, which is how Home's header reads too. */
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  /* 40pt, the same height as the Atlas and profile circles beside it, so the three controls read as
     one set of equal-height capsules instead of a short pill next to two tall circles. */
  countPill: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.pill, borderWidth: 1 },
  streakPill: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  streakFlame: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  track: { height: 6, borderRadius: Radius.chip, overflow: 'hidden', marginTop: Spacing.two + Spacing.one },
  fill: { height: 6, borderRadius: Radius.chip },
  // fixed, unshrinkable — RN gives ScrollView flexShrink:1, and the trail below is ~1500pt of
  // content, so without this the chip row gets squeezed and clips.
  chipScroll: { flexGrow: 0, flexShrink: 0, height: 44 + Spacing.two + Spacing.two },
  railFade: { position: 'absolute', right: 0, top: 0, bottom: 0, width: Spacing.five },
  chipRow: { gap: Spacing.two, paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.two },
  // 44pt exactly: the HIG touch minimum, and the number the whole density fix is spending.
  chip: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingHorizontal: 14, borderRadius: Radius.pill },
  comingSoonChip: { opacity: 0.62 },
  /* Between the rail and the trail, so it describes the course whose lessons are on screen.
     Course accent rather than mutedForeground: grey subtext is the app-wide quality complaint
     this is meant to answer, not repeat. */
  trailScroll: { flex: 1 },
  content: { alignItems: 'center', paddingHorizontal: Spacing.three, paddingBottom: Spacing.five },
  empty: { paddingTop: Spacing.six, alignItems: 'center', gap: Spacing.two },

  sagaCourse: { marginTop: Spacing.two },
  stage: { height: STAGE_HEIGHT, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 44, marginBottom: Spacing.two },
  sagaUnit: { width: '100%', marginBottom: Spacing.four },
  levelHeader: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    borderRadius: Radius.lg,
    borderBottomWidth: 5,
  },
  levelWords: { flex: 1 },
  onCourse: { color: 'white' },
  levelCount: { color: 'rgba(255,255,255,0.86)' },
  sagaTrail: { position: 'relative', marginTop: Spacing.three },
  placed: { position: 'absolute' },
  groundRing: { transform: [{ scaleY: DISC_TILT }] },
  nodeLabel: { position: 'absolute', height: 80, justifyContent: 'center' },
  nodeTitle: { textAlign: 'left' },
  nodeTitleLeft: { textAlign: 'right' },
  lockedTitle: { opacity: 0.72 },
  tomorrowRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  flexOne: { flex: 1 },
  startBar: { paddingHorizontal: Spacing.three, paddingTop: Spacing.two + Spacing.one, paddingBottom: Spacing.two, borderTopWidth: StyleSheet.hairlineWidth },
});

/**
 * My class: what the teacher set, soonest first, and what is behind you.
 *
 * Owner, 2026-12-24: "somewhere in settings where students in a class can still do their classwork".
 * Assigned lessons open here whatever the free plan says and never use up the day's free lesson
 * (lib/free-plan.ts), because the teacher picked them, not the student.
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue } from 'react-native-reanimated';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt } from '@/components/art/block-art';
import type { AtlasExpression } from '@/components/atlas';
import { JoinForm } from '@/components/classwork/join-form';
import { DueLine, PageHeader, WorkArt } from '@/components/classwork/parts';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { SlabButton } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { claimOldLessons, syncClasswork, useClasswork, useOldLessons } from '@/lib/classwork';
import { dayWords, nextLesson, type Work } from '@/lib/classwork/model';
import { courseAccent } from '@/lib/course-accents';
import { RiseIn } from '@/shared/motion/rise-in';
import { RevealScrollView } from '@/shared/motion/scroll-reveal';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_GAP } from '@/shared/motion/tokens';

/** What Atlas says about the next thing due. Short: he stands next to the picture of it. */
function atlasSays(w: Work | undefined, now: Date): { line: string; mood: AtlasExpression } {
  if (!w) return { line: "All caught up. Nice work!", mood: 'proud' };
  if (!w.cell.due) return { line: 'No rush on this one. Want to start?', mood: 'happy' };
  if (new Date(w.cell.due) < now) return { line: "This one's late. Let's finish it!", mood: 'watching' };
  const day = dayWords(w.cell.due, now);
  return day === 'today' ? { line: "It's due today. You've got this!", mood: 'happy' } : { line: `It's due ${day}. Let's get ahead!`, mood: 'happy' };
}

function open(w: Work) {
  if (w.a.kind === 'course' && w.a.lesson_numbers.length === 1 && !w.a.instructions) {
    router.push({ pathname: '/lesson', params: { course: w.a.course_id ?? '', num: String(nextLesson(w)) } });
  } else {
    router.push({ pathname: '/classwork/[id]', params: { id: w.a.id } });
  }
}

function scoreWords(w: Work): string {
  if (w.cell.status === 'to_grade') return 'Your teacher is reading it';
  if (w.cell.status === 'excused') return 'Excused';
  if (w.cell.status === 'missing') return 'Closed, not handed in';
  if (w.cell.status === 'late') return 'Done late';
  return w.closed && w.cell.status !== 'done' ? 'Closed' : 'Done';
}

function WorkRow({ work, now, finished, last }: { work: Work; now: Date; finished?: boolean; last: boolean }) {
  const theme = useTheme();
  return (
    <SpringPressable
      scaleTo={0.98}
      onPress={() => { open(work); }}
      accessibilityRole="button"
      style={[styles.row, !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}>
      <WorkArt work={work} size={52} />
      <View style={styles.words}>
        <ThemedText type="bodyMedium">{work.a.title}</ThemedText>
        {finished
          ? <ThemedText type="small" themeColor="mutedForeground">{scoreWords(work)}</ThemedText>
          : <DueLine work={work} now={now} />}
        {finished && work.cell.feedback && <ThemedText type="small">{`Your teacher: ${work.cell.feedback}`}</ThemedText>}
      </View>
      {finished && work.cell.score !== null
        ? <ThemedText type="heading">{`${String(work.cell.score)}%`}</ThemedText>
        : <UIcon name="chevronRight" size={20} color={theme.mutedForeground} />}
    </SpringPressable>
  );
}

export default function MyClass() {
  const theme = useTheme();
  const scrollY = useSharedValue(0);
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const view = useClasswork((s) => s.view);
  const error = useClasswork((s) => s.error);
  const old = useOldLessons();
  const [joining, setJoining] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const userId = useClasswork((s) => s.userId);

  // Fresh every time the page is looked at: a teacher can add work while the app is open.
  useFocusEffect(useCallback(() => {
    setNow(new Date());
    void syncClasswork();
  }, []));

  const next = view?.todo.find((w) => w.a.kind !== 'quest') ?? view?.todo[0];
  const says = atlasSays(next, now);
  const inClass = !!view && view.classes.length > 0;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
      <AmbientBackground starCount={40} />
      <RevealScrollView scrollY={scrollY} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <PageHeader title="My class" />

        {userId === null ? (
          <>
            <View style={styles.scene}>
              <AtlasScene id="class-out" accent={theme.primary} width={width} expression="happy" line="Sign in and I'll find your classwork!" object={<BlockArt name="book" size={SCENE_OBJECT} />} />
            </View>
            <View style={styles.hero}>
              <ThemedText type="title" style={styles.center}>Sign in to see your class</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>Use the same login you use on the website, or the username your teacher gave you.</ThemedText>
            </View>
            <SlabButton label="Sign in" tone="neutral" full onPress={() => router.push({ pathname: '/auth', params: { mode: 'signin', next: 'classwork' } })} />
          </>
        ) : !view ? (
          error ? (
            <View style={styles.wait}>
              <ThemedText type="body" style={styles.center}>{error}</ThemedText>
              <SlabButton label="Try again" tone="neutral" full onPress={() => void syncClasswork()} />
            </View>
          ) : <View style={styles.wait}><ActivityIndicator color={theme.primary} accessibilityLabel="Getting your classwork" /></View>
        ) : !inClass ? (
          <>
            <View style={styles.scene}>
              <AtlasScene id="class-join" accent={theme.primary} width={width} expression="happy" line="Got a code from your teacher?" object={<BlockArt name="book" size={SCENE_OBJECT} />} />
            </View>
            <View style={styles.hero}>
              <ThemedText type="title" style={styles.center}>Join your class</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>Type the 6 letters and numbers your teacher gave you.</ThemedText>
            </View>
            <JoinForm />
          </>
        ) : (
          <>
            <View>
              <View style={styles.scene}>
                <AtlasScene id="class" accent={next?.a.course_id ? courseAccent(next.a.course_id) : theme.primary} width={width}
                  expression={says.mood} line={says.line} object={next ? <WorkArt work={next} size={SCENE_OBJECT} /> : <BlockArt name="trophy" size={SCENE_OBJECT} />} />
              </View>
              {next ? (
                <View style={styles.hero}>
                  <ThemedText type="title" style={styles.center}>{next.a.title}</ThemedText>
                  <DueLine work={next} now={now} center />
                  <SlabButton
                    label={next.a.kind === 'quest' ? 'See what to do' : next.cell.status === 'started' || next.cell.status === 'partial' ? 'Keep going' : next.a.kind === 'quiz' ? 'Start the quiz' : 'Start the lesson'}
                    tone="neutral" full style={styles.cta} onPress={() => { open(next); }} />
                </View>
              ) : (
                <View style={styles.hero}>
                  <ThemedText type="title" style={styles.center}>Nothing due</ThemedText>
                  <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>New work from your teacher shows up here.</ThemedText>
                </View>
              )}
            </View>

            {old.length > 0 && (
              <Panel style={styles.ask}>
                <ThemedText type="heading">{old.length === 1 ? 'Is this lesson yours?' : `Are these ${String(old.length)} lessons yours?`}</ThemedText>
                <ThemedText type="body" themeColor="mutedForeground">
                  {`${old.length === 1 ? 'It was' : 'They were'} finished on this phone before you joined. Say yes and your teacher gives you credit.`}
                </ThemedText>
                <View style={styles.pair}>
                  <SlabButton label="Yes, mine" tone="neutral" style={styles.half} onPress={() => { claimOldLessons(true); }} />
                  <SlabButton label="Not mine" tone="neutral" style={styles.half} onPress={() => { claimOldLessons(false); }} />
                </View>
              </Panel>
            )}

            {view.announcements.slice(0, 2).map((n) => (
              <View key={n.id} style={[styles.note, { borderLeftColor: theme.iconLilac }]}>
                <ThemedText type="smallBold" style={{ color: theme.iconLilac }}>{`${n.className}, ${dayWords(n.at, now)}`}</ThemedText>
                <ThemedText type="body">{n.body}</ThemedText>
              </View>
            ))}

            {view.todo.length > 1 && (
              <RiseIn delay={STAGGER_GAP}>
                <View style={styles.section}>
                  <ThemedText type="heading">Coming up</ThemedText>
                  <Panel>
                    {view.todo.filter((w) => w !== next).map((w, i, all) => <WorkRow key={w.a.id} work={w} now={now} last={i === all.length - 1} />)}
                  </Panel>
                </View>
              </RiseIn>
            )}

            {view.done.length > 0 && (
              <RiseIn delay={STAGGER_GAP * 2}>
                <View style={styles.section}>
                  <ThemedText type="heading">Finished</ThemedText>
                  <Panel>
                    {view.done.map((w, i) => <WorkRow key={w.a.id} work={w} now={now} finished last={i === view.done.length - 1} />)}
                  </Panel>
                </View>
              </RiseIn>
            )}

            <View style={styles.section}>
              <ThemedText type="heading">{view.classes.length === 1 ? 'Your class' : 'Your classes'}</ThemedText>
              <Panel>
                {view.classes.map(({ cls, average }, i) => (
                  <View key={cls.id} style={[styles.row, i < view.classes.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}>
                    <View style={styles.words}>
                      <ThemedText type="bodyMedium">{cls.name}</ThemedText>
                      <ThemedText type="small" themeColor="mutedForeground">{[cls.teacherName, cls.period].filter(Boolean).join(', ')}</ThemedText>
                    </View>
                    {average !== null && <ThemedText type="heading" accessibilityLabel={`Your average is ${String(average)} percent`}>{`${String(average)}%`}</ThemedText>}
                  </View>
                ))}
              </Panel>
              {joining
                ? <JoinForm onJoined={() => { setJoining(false); }} />
                : (
                  <SpringPressable onPress={() => { setJoining(true); }} accessibilityRole="button" style={styles.quiet}>
                    <ThemedText type="bodyMedium" themeColor="mutedForeground">Join another class</ThemedText>
                  </SpringPressable>
                )}
            </View>
            {error && <ThemedText type="small" themeColor="mutedForeground" style={styles.center}>{error}</ThemedText>}
          </>
        )}
      </RevealScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: Spacing.five, gap: Spacing.four },
  center: { textAlign: 'center' },
  scene: { marginHorizontal: -Spacing.three, marginTop: -Spacing.three, marginBottom: -Spacing.two },
  hero: { gap: Spacing.one },
  cta: { marginTop: Spacing.three },
  wait: { minHeight: 260, justifyContent: 'center', gap: Spacing.four },
  section: { gap: Spacing.two + Spacing.one },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.three },
  words: { flex: 1, gap: 2 },
  ask: { paddingVertical: Spacing.three, gap: Spacing.two },
  pair: { flexDirection: 'row', gap: Spacing.two + Spacing.one, marginTop: Spacing.two },
  half: { flex: 1 },
  note: { borderLeftWidth: 3, paddingLeft: Spacing.three, gap: Spacing.one },
  quiet: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});

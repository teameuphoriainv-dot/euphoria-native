/** One assignment: the lessons in it, or the quiz, or what the teacher wants done. */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { DueLine, PageHeader, WorkArt } from '@/components/classwork/parts';
import { Quiz } from '@/components/classwork/quiz';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { SlabButton } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { syncClasswork, useClasswork } from '@/lib/classwork';
import { nextLesson, type Work } from '@/lib/classwork/model';
import { courseAccent } from '@/lib/course-accents';
import { loadCourseLessons } from '@/lib/curriculum';
import { SpringPressable } from '@/shared/motion/spring-pressable';

const openLesson = (w: Work, num: number) =>
  router.push({ pathname: '/lesson', params: { course: w.a.course_id ?? '', num: String(num) } });

function Lessons({ work, now }: { work: Work; now: Date }) {
  const theme = useTheme();
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const { a, finished } = work;
  const [titles, setTitles] = useState<Record<number, string>>({});
  useEffect(() => {
    let on = true;
    if (a.course_id) void loadCourseLessons(a.course_id).then((all) => { if (on) setTitles(Object.fromEntries(all.map((l) => [l.num, l.title]))); });
    return () => { on = false; };
  }, [a.course_id]);

  const total = a.lesson_numbers.length;
  const left = total - finished.length;
  const next = nextLesson(work);
  const line = a.kind === 'quest' ? 'Read this one carefully!'
    : left === 0 ? 'You did all of it!' : finished.length === 0 ? "Let's knock this out!" : `${String(finished.length)} down, ${String(left)} to go!`;
  return (
    <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
      <PageHeader title={work.cls?.name ?? 'Classwork'} />
      <View style={styles.scene}>
        <AtlasScene id="work" accent={a.course_id ? courseAccent(a.course_id) : theme.primary} width={width} line={line}
          expression={left === 0 ? 'proud' : 'happy'} object={<WorkArt work={work} size={SCENE_OBJECT} />} />
      </View>
      <View style={styles.hero}>
        <ThemedText type="title" style={styles.center}>{a.title}</ThemedText>
        <DueLine work={work} now={now} center />
      </View>
      {a.instructions && <ThemedText type="body">{a.instructions}</ThemedText>}
      {a.kind === 'quest' ? (
        <ThemedText type="body" themeColor="mutedForeground">Your teacher marks this one when you finish it.</ThemedText>
      ) : (
        <>
          <SlabButton label={left === 0 ? 'Do one again' : finished.length ? `Start lesson ${String(next)}` : 'Start'} tone="neutral" full onPress={() => openLesson(work, next)} />
          <Panel>
            {a.lesson_numbers.map((n, i) => {
              const done = finished.includes(n);
              return (
                <SpringPressable key={n} scaleTo={0.98} onPress={() => openLesson(work, n)} accessibilityRole="button"
                  accessibilityLabel={`Lesson ${String(n)}. ${titles[n] ?? ''}. ${done ? 'Done' : 'Not done yet'}`}
                  style={[styles.row, i < total - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}>
                  <View style={[styles.tick, { borderColor: done ? theme.success : theme.mutedForeground, backgroundColor: done ? theme.success : 'transparent' }]}>
                    {done && <UIcon name="check" size={14} color={theme.primaryForeground} strokeWidth={3} />}
                  </View>
                  <View style={styles.words}>
                    <ThemedText type="bodyMedium">{titles[n] ?? `Lesson ${String(n)}`}</ThemedText>
                    <ThemedText type="small" themeColor="mutedForeground">{`Lesson ${String(n)}`}</ThemedText>
                  </View>
                  <UIcon name="chevronRight" size={20} color={theme.mutedForeground} />
                </SpringPressable>
              );
            })}
          </Panel>
        </>
      )}
    </ScrollView>
  );
}

export default function OneAssignment() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const view = useClasswork((s) => s.view);
  const loading = useClasswork((s) => s.loading);
  const error = useClasswork((s) => s.error);
  const [now] = useState(() => new Date());
  const work = view && [...view.todo, ...view.done].find((w) => w.a.id === id);

  useEffect(() => {
    if (!useClasswork.getState().view) void syncClasswork();
  }, []);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
      <AmbientBackground starCount={40} />
      {work ? (work.a.kind === 'quiz' ? <Quiz work={work} now={now} /> : <Lessons work={work} now={now} />) : (
        <View style={styles.page}>
          <PageHeader title="Classwork" />
          {loading ? <ActivityIndicator color={theme.primary} accessibilityLabel="Getting your classwork" />
            : <ThemedText type="body">{error ?? 'Your teacher has taken this work back.'}</ThemedText>}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  page: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: Spacing.five, gap: Spacing.four },
  center: { textAlign: 'center' },
  scene: { marginHorizontal: -Spacing.three, marginTop: -Spacing.three, marginBottom: -Spacing.two },
  hero: { gap: Spacing.one },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.three },
  words: { flex: 1, gap: 2 },
  tick: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});

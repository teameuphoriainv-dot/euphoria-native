/**
 * Courses: the course you are on, standing on the lit platform with Atlas, then all twelve grouped
 * by level. Opened from Learn and Home. Tapping a course makes it the active one and goes back.
 *
 * Every course is always on the page. The level chips jump to a group, they do not filter: a filter
 * left three rows above half a screen of nothing.
 */
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { CourseMark } from '@/components/art/course-mark';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { ProgressBar } from '@/components/ui/progress-bar';
import { SlabButton } from '@/components/ui/button';
import { BottomTabInset, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { courseAccent } from '@/lib/course-accents';
import { COURSES, isCourseAvailable, type TierLevel } from '@/lib/curriculum';
import { useApp } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_CAP } from '@/shared/motion/tokens';

const TIERS: { tier: TierLevel; label: string; sub: string }[] = [
  { tier: 'easy', label: 'Foundations', sub: 'Start here if money is new to you.' },
  { tier: 'intermediate', label: 'Intermediate', sub: 'How companies and markets work.' },
  { tier: 'advanced', label: 'Advanced', sub: 'The tools professionals use.' },
];

export default function Courses() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const [tier, setTier] = useState<TierLevel>('easy');
  const scrollRef = useRef<ScrollView>(null);
  const innerRef = useRef<View>(null);
  const sectionRefs = useRef<Record<string, View | null>>({});
  const activeId = useApp((s) => s.activeCourseId);
  const setActiveCourse = useApp((s) => s.setActiveCourse);
  const completedLessons = useApp((s) => s.completedLessons);

  /* Measured when tapped, not saved from onLayout: onLayout runs before the rows have finished
     arriving, and the saved position was 227pt off. */
  const jump = (t: TierLevel) => {
    setTier(t);
    const node = sectionRefs.current[t];
    const inner = innerRef.current;
    if (!node || !inner) return;
    node.measureLayout(
      inner as never,
      (_x: number, y: number) => scrollRef.current?.scrollTo({ y: Math.max(0, y - Spacing.two), animated: true }),
      () => {},
    );
  };

  const open = (id: string) => {
    if (!isCourseAvailable(id)) return;
    setActiveCourse(id);
    router.back();
  };

  const doneIn = (id: string) => completedLessons.filter((l) => l.startsWith(`${id}:`)).length;
  const active = COURSES.find((c) => c.id === activeId) ?? COURSES[0];
  const activeDone = Math.min(doneIn(active.id), active.totalLessons);
  const finished = activeDone >= active.totalLessons;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={45} />

      <View style={styles.header}>
        <SpringPressable scaleTo={0.85} onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header" style={styles.fill}>Courses</ThemedText>
      </View>

      {/* Three equal chips, so all of them always fit and none is cut off at the edge. */}
      <View style={styles.chips}>
        {TIERS.map((t) => {
          const on = t.tier === tier;
          return (
            <SpringPressable key={t.tier} scaleTo={0.94} onPress={() => { jump(t.tier); }} style={styles.fill}
              accessibilityRole="button" accessibilityLabel={`Go to ${t.label}`}>
              <View style={[styles.chip, { backgroundColor: on ? theme.primary + '33' : theme.card }]}>
                <ThemedText type="smallBold" numberOfLines={1} maxFontSizeMultiplier={1.4} themeColor={on ? 'text' : 'mutedForeground'}>{t.label}</ThemedText>
              </View>
            </SpringPressable>
          );
        })}
      </View>

      <ScrollView ref={scrollRef} style={styles.fill} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View ref={innerRef} style={styles.inner}>
          <AtlasScene
            id="courses"
            accent={courseAccent(active.id)}
            width={Math.min(width, MaxContentWidth)}
            line={finished ? 'You finished this one!' : activeDone > 0 ? 'Let’s finish this one!' : 'You picked a good one!'}
            expression={finished ? 'proud' : 'happy'}
            object={<CourseMark id={active.id} size={SCENE_OBJECT} />}
          />

          <View style={styles.column}>
            <RiseIn style={styles.now}>
              <ThemedText type="title" style={styles.center}>{active.title}</ThemedText>
              <View style={styles.nowBar}>
                <ProgressBar value={activeDone / active.totalLessons} height={10} tone={courseAccent(active.id)} />
                <ThemedText type="smallBold" themeColor="textSecondary" style={NUM}>{`${String(activeDone)} of ${String(active.totalLessons)}`}</ThemedText>
              </View>
              {!finished && (
                <SlabButton label={activeDone > 0 ? 'Keep going' : 'Start'} tone="neutral" full onPress={() => { open(active.id); }}
                  accessibilityLabel={`${activeDone > 0 ? 'Keep going with' : 'Start'} ${active.title}`} />
              )}
            </RiseIn>

            {TIERS.map((t, ti) => (
              <View key={t.tier} ref={(r) => { sectionRefs.current[t.tier] = r; }} collapsable={false}>
                <ThemedText type="heading">{t.label}</ThemedText>
                <ThemedText type="body" themeColor="mutedForeground">{t.sub}</ThemedText>
                <Panel style={styles.panel}>
                  {COURSES.filter((c) => c.tier === t.tier).map((c, i) => {
                    const available = isCourseAvailable(c.id);
                    const done = Math.min(doneIn(c.id), c.totalLessons);
                    const on = c.id === active.id;
                    const count = !available ? 'Coming soon' : done > 0 ? `${String(done)} of ${String(c.totalLessons)} lessons` : `${String(c.totalLessons)} lessons`;
                    return (
                      <RiseIn key={c.id} delay={Math.min((ti * 3 + i) * 40, STAGGER_CAP)}>
                        <SpringPressable
                          onPress={() => { open(c.id); }}
                          disabled={!available}
                          accessibilityRole="button"
                          accessibilityLabel={`${c.title}, ${count}`}
                          accessibilityState={{ disabled: !available, selected: on }}>
                          <View style={[styles.row, on && { backgroundColor: theme.primary + '26' }, !available && styles.soon]}>
                            <CourseMark id={c.id} size={68} />
                            <View style={styles.words}>
                              <ThemedText type="heading">{c.title}</ThemedText>
                              <ThemedText type="body" themeColor="mutedForeground" style={NUM}>{count}</ThemedText>
                              {available && done > 0 ? (
                                <View style={styles.rowBar}><ProgressBar value={done / c.totalLessons} height={6} tone={courseAccent(c.id)} /></View>
                              ) : null}
                            </View>
                            {available && <UIcon name="chevronRight" size={16} color={theme.mutedForeground} strokeWidth={2.4} />}
                          </View>
                        </SpringPressable>
                      </RiseIn>
                    );
                  })}
                </Panel>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const NUM = { fontVariant: ['tabular-nums' as const] };

const styles = StyleSheet.create({
  safe: { flex: 1 },
  fill: { flex: 1 },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.one },
  chips: { flexDirection: 'row', gap: Spacing.two, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  chip: { minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.two, borderRadius: Radius.pill },
  scroll: { alignItems: 'center', paddingBottom: BottomTabInset + Spacing.four },
  inner: { width: '100%', alignItems: 'center' },
  column: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.three, gap: Spacing.five },
  now: { alignItems: 'center', gap: Spacing.three },
  nowBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, alignSelf: 'stretch', paddingHorizontal: Spacing.four },
  panel: { marginTop: Spacing.three, paddingHorizontal: Spacing.two, paddingVertical: Spacing.two },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.two, paddingVertical: Spacing.two, borderRadius: Radius.lg },
  words: { flex: 1 },
  rowBar: { flexDirection: 'row', marginTop: Spacing.two },
  soon: { opacity: 0.62 },
});

/**
 * The achievements screen: a wall of objects.
 *
 * RESTAGED 2026-12-24: the badge you are CLOSEST to earning stands on the lit platform, and the other
 * 25 are a three-column wall under it, instead of 26 outlined rows. MECHANISM BORROWED (Duolingo's
 * achievements): the picture is the badge, and the words under it are small.
 *
 * SHOWS LOCKED ONES TOO, with their real progress. That is the whole design: a wall of grey badges
 * with "8/10 lessons" under one of them is an invitation, where a list of only what you have is a
 * receipt. Duolingo and Bloom both do this and the reason is the same — the locked half is what
 * makes the earned half mean something.
 *
 * EARNED ONES ARE TAPPABLE, and tapping wears that achievement's TITLE under your name. Locked ones
 * are not, and say what to do instead of what they are.
 */
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt } from '@/components/art/block-art';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { ProgressBar } from '@/components/ui/progress-bar';
import { BottomTabInset, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ACHIEVEMENTS, isEarned, type Achievement, type AchievementState } from '@/lib/achievements';
import { useApp } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_CAP } from '@/shared/motion/tokens';

const share = (a: Achievement, s: AchievementState) => { const p = a.progress(s); return p.of === 0 ? 1 : p.at / p.of; };

export default function Achievements() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const titleId = useApp((s) => s.titleId);
  const setTitleId = useApp((s) => s.setTitleId);

  /*
   * ONE selector returning a NARROW object, not eleven selectors and not `useApp(s => s)`. A
   * whole-store selector re-renders this screen on every unrelated write, and a fresh object from
   * a getter is the "Maximum update depth exceeded" trap documented at you.tsx and store.ts. These
   * are all reference-stable fields, so the shallow default comparison is correct.
   */
  const s: AchievementState = {
    xp: useApp((x) => x.xp),
    bestStreak: useApp((x) => x.bestStreak),
    completedLessons: useApp((x) => x.completedLessons),
    readPosts: useApp((x) => x.readPosts),
    inventory: useApp((x) => x.inventory),
    positions: useApp((x) => x.positions),
    derivativeTrades: useApp((x) => x.derivativeTrades),
    coins: useApp((x) => x.coins),
    following: useApp((x) => x.following),
    followers: useApp((x) => x.followers),
    watchlist: useApp((x) => x.watchlist),
  };

  const earned = ACHIEVEMENTS.filter((a) => isEarned(a, s));
  const locked = ACHIEVEMENTS.filter((a) => !isEarned(a, s));
  // The nearest one by share of the way there. A tie goes to the earlier badge, because the list is a path.
  const next = locked.reduce<Achievement | undefined>((best, a) => (!best || share(a, s) > share(best, s) ? a : best), undefined);
  const nextAt = next?.progress(s);

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={25} />

      <View style={styles.header}>
        <SpringPressable
          scaleTo={0.85}
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header" style={styles.title}>Achievements</ThemedText>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AtlasScene
          id="badges"
          accent={next ? theme.primary : theme.iconGold}
          width={Math.min(width, MaxContentWidth)}
          line={next ? (share(next, s) >= 0.5 ? 'So close!' : 'This one is next.') : 'You got them all!'}
          expression="happy"
          object={<BlockArt name={next ? next.art : 'trophy'} size={SCENE_OBJECT} />}
        />

        <View style={styles.column}>
          <RiseIn style={styles.next}>
            <ThemedText type="title" style={styles.center}>{next ? next.label : 'Every badge earned'}</ThemedText>
            {next && nextAt ? (
              <>
                <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>{next.hint}</ThemedText>
                <View style={styles.nextBar}>
                  <ProgressBar value={share(next, s)} height={10} />
                  <ThemedText type="smallBold" themeColor="textSecondary" style={NUM}>
                    {`${nextAt.at.toLocaleString()} of ${nextAt.of.toLocaleString()}`}
                  </ThemedText>
                </View>
              </>
            ) : null}
          </RiseIn>

          {earned.length ? (
            <View>
              <View style={styles.sectionTop}>
                <ThemedText type="heading">Earned</ThemedText>
                <ThemedText type="body" themeColor="mutedForeground" style={NUM}>{`${String(earned.length)} of ${String(ACHIEVEMENTS.length)}`}</ThemedText>
              </View>
              <ThemedText type="small" themeColor="mutedForeground" style={styles.sectionNote}>Tap one to wear its title under your name.</ThemedText>
              <Panel style={styles.wall}>
                {earned.map((a, i) => {
                  const worn = titleId === a.id;
                  return (
                    <RiseIn key={a.id} delay={Math.min(i * 16, STAGGER_CAP)} style={styles.cell}>
                      <SpringPressable
                        scaleTo={0.94}
                        onPress={() => { setTitleId(worn ? '' : a.id); }}
                        accessibilityRole="button"
                        accessibilityState={{ selected: worn }}
                        accessibilityLabel={`${a.label}, earned. ${worn ? 'Wearing the title' : 'Wear the title'} ${a.title}`}>
                        <View style={[styles.badge, worn && { backgroundColor: theme.primary + '26' }]}>
                          <BlockArt name={a.art} size={68} />
                          <ThemedText type="smallBold" numberOfLines={2} style={styles.center}>{a.label}</ThemedText>
                          {worn || a.title !== a.label ? (
                            <ThemedText type="small" numberOfLines={2} style={[styles.center, { color: worn ? theme.iconLilac : theme.mutedForeground }]}>
                              {worn ? 'Wearing it' : a.title}
                            </ThemedText>
                          ) : null}
                        </View>
                      </SpringPressable>
                    </RiseIn>
                  );
                })}
              </Panel>
            </View>
          ) : null}

          {locked.length ? (
            <View>
              <View style={styles.sectionTop}>
                <ThemedText type="heading">Still to earn</ThemedText>
              </View>
              <Panel style={styles.wall}>
                {locked.map((a, i) => {
                  const p = a.progress(s);
                  return (
                    <RiseIn key={a.id} delay={Math.min(i * 16, STAGGER_CAP)} style={styles.cell}>
                      <View accessible accessibilityLabel={`${a.label}, locked. ${a.hint}. ${String(p.at)} of ${String(p.of)}`} style={styles.badge}>
                        {/* Locked badges keep their HUE and lose their light. A grey silhouette hides
                            what the badge is, which is the one thing that makes you want it. */}
                        <BlockArt name={a.art} size={68} style={styles.dim} />
                        <ThemedText type="smallBold" themeColor="textSecondary" numberOfLines={2} style={styles.center}>{a.label}</ThemedText>
                        <ThemedText type="small" themeColor="mutedForeground" numberOfLines={3} style={styles.center}>{a.hint}</ThemedText>
                        {p.at > 0 ? <View style={styles.cellBar}><ProgressBar value={share(a, s)} height={5} /></View> : null}
                      </View>
                    </RiseIn>
                  );
                })}
              </Panel>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const NUM = { fontVariant: ['tabular-nums' as const] };

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.one },
  title: { flex: 1 },
  scroll: { alignItems: 'center', paddingBottom: BottomTabInset + Spacing.four },
  column: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.three, gap: Spacing.four },
  next: { alignItems: 'center', gap: Spacing.one },
  nextBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, marginTop: Spacing.two, alignSelf: 'stretch', paddingHorizontal: Spacing.four },
  sectionTop: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  sectionNote: { marginTop: 2 },
  wall: { flexDirection: 'row', flexWrap: 'wrap', marginTop: Spacing.two, paddingHorizontal: Spacing.one, paddingVertical: Spacing.two },
  cell: { width: '33.33%' },
  badge: { alignItems: 'center', gap: 2, paddingHorizontal: Spacing.one, paddingVertical: Spacing.two, borderRadius: Radius.lg },
  dim: { opacity: 0.34 },
  cellBar: { flexDirection: 'row', width: '70%', marginTop: Spacing.one },
});

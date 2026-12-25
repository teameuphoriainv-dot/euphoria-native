/**
 * League — the weekly leaderboard.
 *
 * TWO DIFFERENT NUMBERS, ON PURPOSE. The header tier comes from LIFETIME xp, because a tier is
 * earned and kept. The standings rank on WEEKLY xp, because a rank is defended and reset. Do not
 * "fix" one to match the other: making standings lifetime-based means whoever studied hardest a
 * year ago outranks everyone permanently and nobody can ever catch up, which is the opposite of
 * what a weekly league is for.
 *
 * The tier name and crest come from src/lib/league.ts so this screen and the You tab can never
 * disagree. They previously did: You said "Saver" while this said "Diamond League".
 *
 * RESTAGED 2026-12-24 on the shared platform scene (components/art/atlas-scene.tsx), your rank's object
 * standing on it. "Top 3 advance", the promotion line and the demotion line are GONE because none of
 * them was true: nothing moves a tier but lifetime XP, and nobody is ever moved down. What a week really
 * does is pay coins at two fixed XP targets (lib/league-week.ts), so that is what the page shows.
 *
 * The field comes from src/lib/people.ts, which is FABRICATED and shared with the friends
 * directory so the two features cannot invent contradictory populations. Nothing user-facing may
 * describe those people as real.
 */
import { useEffect, useMemo, useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { CleanIcon } from '@/components/art/block-art';
import { LeagueCrest } from '@/components/league-crest';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { BottomTabInset, Radius, Spacing, FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { tierProgress } from '@/lib/league';
import { PixelSpriteView, star } from '@/lib/pixel';
import { ITEM_ART } from '@/lib/item-art';
import { avatarFor } from '@/lib/avatars';
import { labelFor, targetFor, WEEK_TARGETS } from '@/lib/league-week';
import { daysLeft, standingFor } from '@/lib/league-standings';
import { PEOPLE } from '@/lib/people';
import { useApp } from '@/lib/store';
import { ProgressFill } from '@/shared/motion/progress-fill';
import { Spring, STAGGER_CAP } from '@/shared/motion/tokens';

/** The paying targets, lowest first, as marks along one bar that ends at the top one. */
const GOALS = [...WEEK_TARGETS].filter((g) => g.coins > 0).reverse();
const TOP_GOAL = GOALS[GOALS.length - 1].xp;

function commas(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 1st, 2nd, 3rd, 4th: the board has ten places, so the teens never come up. */
const place = (n: number) => `${String(n)}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

/** The League/Friends underline slides between tabs (Spring.smooth, no overshoot -- navigation). */
function TabIndicator({ index, width, color }: { index: number; width: number; color: string }) {
  const reduced = useReducedMotion();
  const x = useSharedValue(index * width);
  useEffect(() => {
    x.set(reduced ? index * width : withSpring(index * width, Spring.smooth));
  }, [index, width, reduced, x]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  if (!width) return null;
  return <Animated.View pointerEvents="none" style={[styles.tabIndicator, { width, backgroundColor: color }, style]} />;
}

export default function League() {
  const [tabsW, setTabsW] = useState(0);
  const theme = useTheme();
  const xp = useApp((s) => s.xp);
  const weekly = useApp((s) => s.weeklyXpNow());
  // Resolved on Home, shown here. Null until a week has actually finished — which is not the same
  // as never having played, so it must not render an empty "you finished #0" state.
  const lastWeek = useApp((s) => s.lastWeekOutcome);
  const { width } = useWindowDimensions();
  const { tier, next, xpToNext } = tierProgress(xp);
  const { rank } = standingFor(weekly);
  const cleared = targetFor(weekly);
  // Standings use WEEKLY xp; the header tier above uses lifetime. See the note at the top.
  const [tab, setTab] = useState<'league' | 'friends'>('league');
  // NOT useApp((s) => s.friendIds()): that getter builds a fresh array per call, so zustand sees a
  // new snapshot every render and loops until "Maximum update depth exceeded". Select the stored
  // arrays, which are reference-stable, and derive. Same trap documented at you.tsx and store.ts.
  const following = useApp((s) => s.following);
  const followers = useApp((s) => s.followers);
  const friendIds = useMemo(() => following.filter((id) => followers.includes(id)), [following, followers]);
  // Duolingo splits the same board into Leagues and Friends. Friends ranks only mutual follows.
  const field = tab === 'friends' ? PEOPLE.filter((p) => friendIds.includes(p.id)) : PEOPLE;
  /*
   * YOUR mark in the standings is the badge you EQUIPPED, which is the first place the shop shows
   * up outside the shop. Buying the whale and then seeing it beside your name in the league is the
   * whole point of a cosmetic; falling back to `star` keeps the row filled before you own one.
   */
  const chosen = avatarFor(useApp((st) => st.avatarId));
  const equippedBadge = useApp((st) => st.equipped.badge);
  // Your CHOSEN avatar first, then a badge you bought, then a default. Atlas is `null` here and
  // falls through to the badge, because the mascot at 22pt in a 36pt ring is unreadable.
  const myAvatar = chosen?.sprite ?? (equippedBadge ? ITEM_ART[equippedBadge] : undefined) ?? star;
  const players = [
    ...field.map((p) => ({ name: p.name, xp: p.weeklyXp, color: p.color, avatar: p.avatar, me: false })),
    { name: 'You', xp: weekly, color: '#A451E6', avatar: myAvatar, me: true },
  ].sort((a, b) => b.xp - a.xp);
  const medal = (i: number) =>
    i === 0 ? theme.iconGold : i === 1 ? theme.textSecondary : i === 2 ? theme.streak : theme.mutedForeground;

  return (
    <SafeAreaView style={styles.safe}>
      <AmbientBackground starCount={40} />

      <View style={styles.header}>
        <SpringPressable scaleTo={0.85} onPress={() => router.back()} style={styles.back} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AtlasScene
          id="league"
          accent={tier.color}
          width={width}
          line={weekly === 0 ? 'One lesson puts you on the board!' : rank === 1 ? "You're in first this week!" : `You're ${place(rank)} this week. Keep going!`}
          expression={weekly === 0 ? 'happy' : rank === 1 ? 'proud' : 'happy'}
          object={<LeagueCrest tier={tier} size={SCENE_OBJECT} />}
        />
        <RiseIn style={styles.rank}>
          {/* The tier list runs to "Portfolio Manager": capped growth and a second line keep it whole at AX5. */}
          <ThemedText type="title" maxFontSizeMultiplier={2} style={styles.rankName} numberOfLines={2} accessibilityRole="header">{tier.name}</ThemedText>
          <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
            {next ? `${commas(xpToNext)} XP to ${next.name}. Your rank never drops.` : 'The top rank. It never drops.'}
          </ThemedText>
        </RiseIn>

        {/* THE WEEK, AND WHAT IT PAYS. Fixed targets from league-week.ts, measured against you and not
            against the practice rivals below, which is why it sits above the board and not in it. */}
        <RiseIn delay={60} style={styles.inset}>
          <Panel style={styles.week}>
            <View style={styles.weekTop}>
              <ThemedText type="heading">This week</ThemedText>
              <ThemedText type="small" themeColor="mutedForeground">{daysLeft()}</ThemedText>
            </View>
            <View
              accessible
              accessibilityLabel={`${commas(weekly)} XP this week. ${GOALS.map((g) => `${String(g.coins)} coins at ${String(g.xp)} XP${weekly >= g.xp ? ', reached' : ''}`).join('. ')}.`}>
              <View style={styles.weekXp}>
                <ThemedText type="title" style={NUM}>{commas(weekly)}</ThemedText>
                <ThemedText type="bodyMedium" themeColor="mutedForeground">
                  {cleared.coins > 0 ? `XP, ${cleared.label.toLowerCase()}` : 'XP so far'}
                </ThemedText>
              </View>
              <View style={[styles.goalTrack, { backgroundColor: theme.muted }]}>
                <ProgressFill ratio={Math.min(1, weekly / TOP_GOAL)} color={theme.iconGold} style={styles.goalFill} fillOnMount />
              </View>
              <View style={styles.goals}>
                {GOALS.map((g) => (
                  <View key={g.key} style={[styles.goal, { width: `${(g.xp / TOP_GOAL) * 100}%` }]}>
                    <View style={[styles.goalTick, { backgroundColor: weekly >= g.xp ? theme.iconGold : theme.border }]} />
                    <View style={styles.goalPay}>
                      <CleanIcon name="coin" size={18} />
                      <ThemedText type="smallBold" style={{ color: theme.iconGold }}>{g.coins}</ThemedText>
                    </View>
                    <ThemedText type="small" themeColor="mutedForeground" style={NUM}>{`${String(g.xp)} XP`}</ThemedText>
                  </View>
                ))}
              </View>
            </View>
            {/* Null until a week has actually finished, which is not the same as never having played. */}
            {lastWeek && (
              <View style={[styles.lastWeek, { borderTopColor: theme.border }]}>
                <ThemedText type="small" themeColor="mutedForeground" style={styles.fill1}>
                  {`Last week: ${commas(lastWeek.xp)} XP, ${labelFor(lastWeek.result).toLowerCase()}`}
                </ThemedText>
                {lastWeek.coins > 0 && (
                  <View style={styles.goalPay}>
                    <CleanIcon name="coin" size={18} />
                    <ThemedText type="smallBold" style={{ color: theme.iconGold }}>{`+${String(lastWeek.coins)}`}</ThemedText>
                  </View>
                )}
              </View>
            )}
          </Panel>
        </RiseIn>

        <View style={styles.tabs} onLayout={(e) => setTabsW(e.nativeEvent.layout.width)}>
          <TabIndicator index={tab === 'league' ? 0 : 1} width={Math.max(0, tabsW - Spacing.three * 2) / 2} color={theme.primary} />
          {(['league', 'friends'] as const).map((k) => (
            <SpringPressable key={k} onPress={() => setTab(k)} style={styles.fill1} accessibilityRole="tab" accessibilityState={{ selected: tab === k }}>
              <View style={styles.tab}>
                <ThemedText type="bodyMedium" themeColor={tab === k ? 'text' : 'mutedForeground'}>
                  {k === 'league' ? 'League' : 'Friends'}
                </ThemedText>
              </View>
            </SpringPressable>
          ))}
        </View>
        {/* The names below are invented (lib/people.ts), and that file's header says nothing may present
            them as real people. The page says so where the names are. */}
        <ThemedText type="small" themeColor="mutedForeground" style={styles.note}>
          {tab === 'friends' && friendIds.length === 0
            ? 'No friends yet. Follow practice players to fill this board.'
            : 'These are practice players, not real people.'}
        </ThemedText>

        {/* Keyed by tab so a League/Friends switch re-cascades every row: a row present in both lists
            (you) used to stay put while the rest changed, so the switch read as nothing. */}
        <Panel key={tab} style={styles.board}>
          {players.map((p, i) => (
            <RiseIn key={p.name} delay={Math.min(i * 40, STAGGER_CAP)}>
              <View style={[styles.row, p.me && { backgroundColor: theme.primary + '2E' }]}>
                <ThemedText type="heading" style={[styles.place, NUM, { color: medal(i) }]}>{i + 1}</ThemedText>
                {/* The ring carries the person's color, so a row is identifiable twice over. */}
                <View style={[styles.avatar, { backgroundColor: theme.cardElevated, borderColor: p.color }]}>
                  <PixelSpriteView sprite={p.avatar} size={26} />
                </View>
                <ThemedText type="bodyMedium" numberOfLines={1} style={styles.fill1}>{p.name}</ThemedText>
                <ThemedText type="smallBold" style={[NUM, { color: p.me ? theme.text : theme.textSecondary }]}>{`${commas(p.xp)} XP`}</ThemedText>
              </View>
            </RiseIn>
          ))}
        </Panel>
      </ScrollView>
    </SafeAreaView>
  );
}

/** Fixed-width digits, or a column of numbers jitters sideways as it climbs. */
const NUM = { fontVariant: ['tabular-nums' as const] };

const styles = StyleSheet.create({
  // Starts inside `tabs`' horizontal padding, so it lines up under the tab labels.
  tabIndicator: { position: 'absolute', left: Spacing.three, bottom: 0, height: 3, borderRadius: Radius.hairline },
  safe: { flex: 1 },
  fill1: { flex: 1 },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.three, paddingTop: Spacing.one },
  back: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  content: { paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.three },
  inset: { paddingHorizontal: Spacing.three },
  rank: { alignItems: 'center', gap: Spacing.one, paddingHorizontal: Spacing.four, marginTop: -Spacing.two },
  rankName: { fontSize: FontSize.displayLg, lineHeight: 42, textAlign: 'center' },
  week: { paddingVertical: Spacing.three, gap: Spacing.two },
  weekTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  weekXp: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.one + 2, marginBottom: Spacing.two },
  goalTrack: { height: 12, borderRadius: Radius.chip, overflow: 'hidden' },
  goalFill: { height: 12, borderRadius: Radius.chip },
  // Each goal is as wide as its share of the bar, so its right edge IS its mark on the bar.
  goals: { height: 56 },
  goal: { position: 'absolute', left: 0, top: 0, alignItems: 'flex-end', paddingTop: Spacing.two },
  goalTick: { position: 'absolute', right: 0, top: 0, width: 2, height: 6 },
  goalPay: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  lastWeek: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, borderTopWidth: StyleSheet.hairlineWidth, paddingTop: Spacing.two },
  tabs: { flexDirection: 'row', paddingHorizontal: Spacing.three, marginTop: Spacing.two },
  tab: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  note: { textAlign: 'center', paddingHorizontal: Spacing.four },
  board: { marginHorizontal: Spacing.three, paddingHorizontal: 0, paddingVertical: Spacing.two },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two + 2 },
  place: { width: 24, textAlign: 'center' },
  avatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});

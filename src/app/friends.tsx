/**
 * Friends: pick who you race. Following is one-directional and needs no approval (Duolingo's "find,
 * follow, and block"), and everybody you follow is on the Friends board in League.
 *
 * ⚠️ Everyone listed here is fabricated - see src/lib/people.ts. Nothing on this screen may
 * describe them as real people, and nothing may promise a follow-back: no code writes `followers`.
 *
 * ONE LIST since 2026-12-24. It used to open with an empty "Your friends" box that could never fill
 * (it wanted a follow-back) and said real people were coming. A followed player now simply says so on
 * their own row, so nothing jumps to another part of the page under your finger either.
 */
import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { EmptyState } from '@/components/empty-state';
import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt } from '@/components/art/block-art';
import { LeagueCrest } from '@/components/league-crest';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { BottomTabInset, Fonts, FontSize, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { tierForXp } from '@/lib/league';
import { PEOPLE, type Person } from '@/lib/people';
import { relationshipOf, useApp, type Relationship } from '@/lib/store';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration, Ease, STAGGER_CAP, STAGGER_GAP } from '@/shared/motion/tokens';
import { PixelSpriteView } from '@/lib/pixel';

const LABEL: Record<Relationship, string> = {
  none: 'Follow',
  following: 'Following',
  'follows-you': 'Follow back',
  friends: 'Friends',
};

/** Matching the league's order, so the same player never sits in a different place on two screens. */
const BY_WEEK = [...PEOPLE].sort((a, b) => b.weeklyXp - a.weeklyXp);

function PersonRow({ person, rel, last, onToggle }: { person: Person; rel: Relationship; last: boolean; onToggle: () => void }) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  // A filled button is a call to action; an outlined one is a state you can undo. `none` and
  // `follows-you` are both invitations to act, so both are filled.
  const active = rel === 'none' || rel === 'follows-you';
  return (
    <View style={[styles.row, last ? null : { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}>
      {/* Same mark this player wears in the league standings, so following someone and then racing
          them is visibly the same player. A ring in their color, their sprite inside it. */}
      <View style={[styles.avatar, { backgroundColor: theme.cardElevated, borderColor: person.color }]}>
        <PixelSpriteView sprite={person.avatar} size={26} />
      </View>
      <View style={styles.fill}>
        <ThemedText type="bodyMedium" numberOfLines={1}>{person.name}</ThemedText>
        <View style={styles.meta}>
          <LeagueCrest tier={tierForXp(person.xp)} size={18} />
          <ThemedText type="small" themeColor="mutedForeground" numberOfLines={1} style={[styles.fill, styles.num]}>
            {`${person.weeklyXp.toLocaleString()} XP this week`}
          </ThemedText>
        </View>
      </View>
      <SpringPressable
        haptic={false}
        onPress={() => {
          // Following is the meaningful direction: a success tap. Unfollowing is quieter, a light tick.
          void (active
            ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
            : Haptics.selectionAsync());
          onToggle();
        }}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={active ? `${LABEL[rel]} ${person.name}` : `Stop following ${person.name}`}
      >
        <View style={[styles.btn, { backgroundColor: active ? theme.backgroundSelected : 'transparent', borderColor: active ? theme.backgroundSelected : theme.border }]}>
          {/* Keyed by state so Follow to Following crossfades instead of snapping. */}
          <Animated.View key={rel} style={styles.btnInner} entering={reduced ? undefined : FadeIn.duration(Duration.fast).easing(Ease.enter)}>
            {active ? null : <UIcon name="check" size={13} color={theme.mutedForeground} strokeWidth={2.6} />}
            <ThemedText type="smallBold" maxFontSizeMultiplier={1.4} themeColor={active ? 'text' : 'mutedForeground'}>{LABEL[rel]}</ThemedText>
          </Animated.View>
        </View>
      </SpringPressable>
    </View>
  );
}

export default function Friends() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const following = useApp((s) => s.following);
  const followers = useApp((s) => s.followers);
  const follow = useApp((s) => s.follow);
  const unfollow = useApp((s) => s.unfollow);
  const [query, setQuery] = useState('');

  const toggle = (id: string) => (following.includes(id) ? unfollow(id) : follow(id));
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BY_WEEK.filter((p) => !q || p.name.toLowerCase().includes(q) || p.handle.includes(q));
  }, [query]);

  const n = following.length;
  const sceneW = Math.min(width, MaxContentWidth) - Spacing.three * 2;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={30} />
      <View style={styles.header}>
        <SpringPressable scaleTo={0.85} onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header">Friends</ThemedText>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <View style={styles.column}>
          <AtlasScene id="friends" accent={theme.primary} width={sceneW} expression={n ? 'happy' : 'watching'}
            line={n ? 'Go catch them!' : 'Who will you race?'}
            object={<BlockArt name="friends" size={SCENE_OBJECT} />} />
          <View style={styles.intro}>
            <ThemedText type="heading" style={styles.center}>
              {n === 0 ? 'Follow players to race them' : n === 1 ? 'You follow 1 player' : `You follow ${String(n)} players`}
            </ThemedText>
            <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
              {n === 0 ? 'See them on your Friends board.' : 'Race them on your Friends board.'}
            </ThemedText>
            {n > 0 ? (
              <SpringPressable scaleTo={0.95} onPress={() => router.push('/league')} accessibilityRole="button" accessibilityLabel="Open League">
                <View style={styles.link}>
                  <ThemedText type="bodyMedium" style={{ color: theme.iconLilac }}>Open League</ThemedText>
                  <UIcon name="chevronRight" size={14} color={theme.iconLilac} strokeWidth={2.4} />
                </View>
              </SpringPressable>
            ) : null}
          </View>

          <View style={[styles.search, { backgroundColor: theme.card }]}>
            <UIcon name="search" size={18} color={theme.mutedForeground} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search players"
              accessibilityLabel="Search players"
              placeholderTextColor={theme.mutedForeground}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.input, { color: theme.text }]}
            />
          </View>

          {/* The names are invented (lib/people.ts), and the page says so where the names are. */}
          <ThemedText type="small" themeColor="mutedForeground">These are practice players, not real people.</ThemedText>
          {shown.length ? (
            <Panel>
              {shown.map((p, i) => (
                <RiseIn key={p.id} delay={Math.min(i * STAGGER_GAP, STAGGER_CAP)}>
                  <PersonRow person={p} rel={relationshipOf(p.id, following, followers)} last={i === shown.length - 1} onToggle={() => toggle(p.id)} />
                </RiseIn>
              ))}
            </Panel>
          ) : (
            <EmptyState title={`Nobody matches "${query.trim()}"`} />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  fill: { flex: 1 },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two },
  scroll: { alignItems: 'center', paddingBottom: BottomTabInset + Spacing.four },
  column: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.three, gap: Spacing.two },
  intro: { alignItems: 'center', gap: Spacing.one, marginBottom: Spacing.three },
  link: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, minHeight: 44, paddingHorizontal: Spacing.three },
  search: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, borderRadius: Radius.pill, paddingHorizontal: Spacing.three, marginBottom: Spacing.one },
  input: { flex: 1, minHeight: 48, fontSize: FontSize.body, fontFamily: Fonts.body },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.two + Spacing.half },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  num: { fontVariant: ['tabular-nums'] },
  btn: { minWidth: 100, minHeight: 40, borderRadius: Radius.pill, borderWidth: 1, paddingHorizontal: Spacing.three, alignItems: 'center', justifyContent: 'center' },
  btnInner: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
});

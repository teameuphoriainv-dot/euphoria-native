/**
 * Digest: one good guide a day, and a library behind it.
 *
 *  1. TODAY COMPLETES. Reading today's guide rests on a "done for today" state instead of swapping in
 *     the next unread one, so finishing feels like finishing. The state is DERIVED from `dailyPick`
 *     plus `readPosts`: no new persisted field.
 *  2. IT IS A LIBRARY, NOT A QUEUE. A topic is a place you open, with its own picture.
 *  3. THE PHOTO IS THE PAGE (2026-12-24, owner: "fix digest", "the amazing UI quality of the
 *     website"). Today's photo runs wide with Atlas standing on it; the old card put a 96pt thumbnail
 *     beside the title inside a grey box. Topics carry block art, guide rows have no boxes at all.
 */
import * as Haptics from '@/lib/haptics';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { AmbientBackground } from '@/components/ambient-background';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt, CleanIcon } from '@/components/art/block-art';
import { Atlas } from '@/components/atlas';
import { AtlasSpeech, BUBBLE_GROWTH } from '@/components/atlas-speech';
import { SlabButton } from '@/components/ui/button';
import { BottomTabInset, Fonts, FontSize, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import {
  ALL_DIGEST_CATEGORIES as DIGEST_CATEGORIES,
  ALL_DIGEST_POSTS as DIGEST_POSTS,
  type ExtraPost,
} from '@/lib/digest-extra';
import { digestBlock } from '@/lib/digest-art';
import { pickToday } from '@/lib/digest-pick';
import { heroTint } from '@/lib/hero-tint';
import { photoFor } from '@/lib/digest-photos';
import { dayKey, useApp } from '@/lib/store';
import { useTheme } from '@/hooks/use-theme';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration, Ease, STAGGER_CAP } from '@/shared/motion/tokens';
import { RewardPop } from '@/shared/motion/reward-pop';
import { ProfileButton } from '@/components/profile-button';
import Animated, { FadeIn, useSharedValue } from 'react-native-reanimated';
import { CompactTitle } from '@/shared/motion/compact-title';
import { RevealScrollView } from '@/shared/motion/scroll-reveal';

const ALL = 'All';
const PHOTO_H = 212;
const THUMB = 76;

/** The guide's own photo, or its topic's block picture for the guides written on iOS. Decorative:
 *  the title sits right beside it, and alt text between sixty titles would bury them. */
function Cover({ post, width, height, radius }: { post: ExtraPost; width: number; height: number; radius: number }) {
  const theme = useTheme();
  const photo = photoFor(post.slug);
  if (photo) {
    return <Image source={photo.source} resizeMode="cover" accessible={false} style={{ width, height, borderRadius: radius }} />;
  }
  const art = Math.min(width, height) * 0.78;
  return (
    <View style={[styles.blockCover, { width, height, borderRadius: radius, backgroundColor: (heroTint(post.category) ?? theme.primary) + '26' }]}>
      <BlockArt name={digestBlock(post.category)} size={art} />
    </View>
  );
}

/** Today's guide, before it has been read. */
function TodayGuide({ post, width }: { post: ExtraPost; width: number }) {
  return (
    <View style={styles.today}>
      <View>
        <Cover post={post} width={width - Spacing.three * 2} height={PHOTO_H} radius={Radius.xl} />
        {/* Atlas stands on the photo's bottom edge and says how long it takes. */}
        <View style={styles.todayAtlas}>
          <Atlas size={76} expression="happy" idle />
          <View style={styles.todayBubble} pointerEvents="none">
            <AtlasSpeech text={`Got ${String(post.readMinutes)} minutes? Read this one!`} delay={350} maxWidth={190} maxGrowth={BUBBLE_GROWTH} />
          </View>
        </View>
      </View>
      <View style={styles.todayWords}>
        <ThemedText type="title" maxFontSizeMultiplier={1.6}>{post.title}</ThemedText>
        <ThemedText type="body" themeColor="mutedForeground" numberOfLines={3}>{post.excerpt}</ThemedText>
      </View>
      <SlabButton label="Read today’s guide" tone="neutral" full onPress={() => router.push(`/digest/${post.slug}`)} />
    </View>
  );
}

/**
 * The day is closed: it says so, shows what the read bought and points at tomorrow. The library
 * below stays readable; this frames the habit, it does not gate the content.
 */
function DoneToday({ post, streak, width, fresh = false }: { post: ExtraPost; streak: number; width: number; fresh?: boolean }) {
  const theme = useTheme();
  const xp = (
    <View style={styles.stat}>
      <CleanIcon name="bolt" size={24} />
      <ThemedText type="bodyMedium">+25 XP</ThemedText>
    </View>
  );
  return (
    <View style={styles.today}>
      <View style={styles.scene}>
        <AtlasScene id="digest" accent={heroTint(post.category) ?? theme.primary} width={width} expression="proud"
          line="Nice read! I'll have a new one tomorrow." object={<BlockArt name={digestBlock(post.category)} size={SCENE_OBJECT} />} />
      </View>
      <ThemedText type="title" style={styles.center}>Done for today</ThemedText>
      <View style={styles.stats}>
        {fresh ? <RewardPop>{xp}</RewardPop> : xp}
        {/* A celebration that announces "0 day streak" is not a celebration. */}
        {streak > 0 ? (
          <View style={styles.stat}>
            <CleanIcon name="flame" size={24} />
            <ThemedText type="bodyMedium">{`${String(streak)} day streak`}</ThemedText>
          </View>
        ) : null}
      </View>
      <GuideRow post={post} read />
    </View>
  );
}

/** A guide in a list: its picture, its title and how long it takes. No box around it. */
function GuideRow({ post, read }: { post: ExtraPost; read: boolean }) {
  const theme = useTheme();
  return (
    <SpringPressable
      onPress={() => router.push(`/digest/${post.slug}`)}
      scaleTo={0.98}
      accessibilityRole="button"
      accessibilityLabel={`${post.title}. ${String(post.readMinutes)} minutes.${read ? ' Read.' : ''}`}
      style={styles.guide}>
      <Cover post={post} width={THUMB} height={THUMB} radius={Radius.lg} />
      <View style={styles.guideWords}>
        <ThemedText type="bodyMedium" themeColor={read ? 'mutedForeground' : undefined}>{post.title}</ThemedText>
        <ThemedText type="small" themeColor="mutedForeground">{`${String(post.readMinutes)} min`}</ThemedText>
      </View>
      {read && (
        <View style={[styles.tick, { backgroundColor: theme.success }]}>
          <UIcon name="check" size={14} color={theme.primaryForeground} strokeWidth={3} />
        </View>
      )}
    </SpringPressable>
  );
}

export default function Digest() {
  const scrollY = useSharedValue(0);
  const theme = useTheme();
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const readPosts = useApp((s) => s.readPosts);
  const dailyPick = useApp((s) => s.dailyPick);
  const setDailyPick = useApp((s) => s.setDailyPick);
  // a stored NUMBER is a safe selector; a getter that builds an array is not
  const streak = useApp((s) => s.streakNow().streak);

  const { day, post: today } = useMemo(() => pickToday(readPosts, dailyPick), [readPosts, dailyPick]);

  // pin the choice so the rest of the day keeps offering the same guide
  useEffect(() => {
    if (dailyPick?.day !== day || dailyPick.slug !== today.slug) setDailyPick(day, today.slug);
  }, [day, today.slug, dailyPick, setDailyPick]);

  // Today is done only when the guide pinned to TODAY has been read. Reading a catch-up guide is
  // not the ritual, and yesterday's pin must not close today.
  const doneToday = dailyPick?.day === dayKey() && readPosts.includes(dailyPick.slug);
  /* Today's read lands while the article is on top, so the payoff plays when you come BACK: on
     focus, a done state this tab has not shown yet swaps in once with the check popping and a
     success haptic. Already done at mount = no replay. */
  const shownDone = useRef(doneToday);
  const [freshDone, setFreshDone] = useState(false);
  useFocusEffect(
    useCallback(() => {
      if (doneToday && !shownDone.current) {
        shownDone.current = true;
        setFreshDone(true);
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }, [doneToday]),
  );

  const [filter, setFilter] = useState<string>(ALL);
  const [query, setQuery] = useState('');

  /* Counts are over the WHOLE library including today's pick, because the chip answers "how much
     Credit is there", not "how much Credit is left in the list below". */
  const counts = useMemo(() => {
    const m: Record<string, number> = { [ALL]: DIGEST_POSTS.length };
    for (const p of DIGEST_POSTS) m[p.category] = (m[p.category] ?? 0) + 1;
    return m;
  }, []);
  const readCounts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const p of DIGEST_POSTS) if (readPosts.includes(p.slug)) m[p.category] = (m[p.category] ?? 0) + 1;
    return m;
  }, [readPosts]);
  // On first paint the list staggers in behind the header and hero, so it starts late on purpose.
  // A filter TAP is a different event: the user acted and wants to see the list answer, so the
  // cascade starts immediately and only the per-item offset remains. Same animation, different
  // lead-in, because the two moments mean different things.
  const [touched, setTouched] = useState(false);
  /** Show the section index rather than a list: no category chosen and nothing searched. */
  const browsing = filter === ALL && query.trim() === '';
  const cascadeBase = touched ? 0 : 190;

  const q = query.trim().toLowerCase();
  const library = useMemo(
    () =>
      DIGEST_POSTS.filter((p) => {
        // Today's guide is on the page already, but only while the page shows it.
        if (browsing && p.slug === today.slug) return false;
        if (filter !== ALL && p.category !== filter) return false;
        if (!q) return true;
        // Title AND excerpt: the excerpt carries the surprise, so "compound" should find the
        // guide that explains compounding even when the word is absent from its title.
        return `${p.title} ${p.excerpt}`.toLowerCase().includes(q);
      })
        // unread first, so the list always leads with something to do
        .sort((a, b) => Number(readPosts.includes(a.slug)) - Number(readPosts.includes(b.slug))),
    [browsing, today.slug, readPosts, filter, q],
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={40} />
      <RevealScrollView scrollY={scrollY} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header and today's guide paint on the first frame (no RiseIn): an entrance fade here
            left the tab blank while it mounted. The topics below still stagger in. */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>Digest</ThemedText>
          <ProfileButton />
        </View>

        {!browsing ? null : doneToday ? (
          freshDone ? (
            <Animated.View entering={FadeIn.duration(Duration.base).easing(Ease.enter)}>
              <DoneToday post={today} streak={streak} width={width} fresh />
            </Animated.View>
          ) : (
            <DoneToday post={today} streak={streak} width={width} />
          )
        ) : (
          <TodayGuide post={today} width={width} />
        )}

        <RiseIn delay={130}>
          <View style={[styles.search, { backgroundColor: theme.card }]}>
            <UIcon name="search" size={17} color={theme.mutedForeground} />
            <TextInput
              value={query}
              onChangeText={(t) => {
                setQuery(t);
                setTouched(true);
              }}
              placeholder="Search guides"
              placeholderTextColor={theme.mutedForeground}
              style={[styles.searchInput, { color: theme.text }]}
              autoCorrect={false}
              returnKeyType="search"
              clearButtonMode="while-editing"
              accessibilityLabel="Search guides"
            />
          </View>
        </RiseIn>

        {browsing ? (
          <>
            <RiseIn delay={145}>
              <View style={styles.sectionHead}>
                <ThemedText type="heading">Pick a topic</ThemedText>
                {readPosts.length > 0 ? (
                  <ThemedText type="small" themeColor="mutedForeground">{`${String(readPosts.length)} of ${String(DIGEST_POSTS.length)} read`}</ThemedText>
                ) : null}
              </View>
            </RiseIn>
            {/*
             * A TOPIC IS A PLACE YOU OPEN, not a chip that filters the list you are looking at (owner,
             * 2026-08-22). The picture is what you scan for, so it is the big thing on the tile. Search
             * bypasses topics entirely: a query is a search across everything.
             */}
            <View style={styles.topics}>
              {DIGEST_CATEGORIES.map((c, i) => (
                <RiseIn key={c} delay={160 + Math.min(i * 40, STAGGER_CAP)} style={styles.topicCell}>
                  <SpringPressable
                    scaleTo={0.96}
                    onPress={() => {
                      setFilter(c);
                      setTouched(true);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={`${c}, ${String(readCounts[c] ?? 0)} of ${String(counts[c] ?? 0)} read`}
                    style={[styles.topic, { backgroundColor: theme.card }]}>
                    <BlockArt name={digestBlock(c)} size={84} />
                    <View style={styles.topicWords}>
                      <ThemedText type="bodyMedium" maxFontSizeMultiplier={1.6} style={styles.center}>{c}</ThemedText>
                      <ThemedText type="small" themeColor="mutedForeground" style={styles.center}>
                        {readCounts[c] ? `${String(readCounts[c])} of ${String(counts[c] ?? 0)} read` : `${String(counts[c] ?? 0)} ${counts[c] === 1 ? 'guide' : 'guides'}`}
                      </ThemedText>
                    </View>
                  </SpringPressable>
                </RiseIn>
              ))}
            </View>
          </>
        ) : filter !== ALL ? (
          /* Inside a topic: its picture, its name, and a way back out. Without the way back the only
             exit is the tab bar, which loses your place in the library. */
          <RiseIn delay={60}>
            <SpringPressable onPress={() => setFilter(ALL)} accessibilityRole="button" accessibilityLabel="Back to all topics" style={styles.backRow}>
              <UIcon name="chevronLeft" size={20} color={theme.iconLilac} />
              <ThemedText type="bodyMedium" style={{ color: theme.iconLilac }}>All topics</ThemedText>
            </SpringPressable>
            <View style={styles.topicHead}>
              <BlockArt name={digestBlock(filter)} size={96} />
              <View style={styles.guideWords}>
                <ThemedText type="title">{filter}</ThemedText>
                <ThemedText type="body" themeColor="mutedForeground">{`${String(readCounts[filter] ?? 0)} of ${String(counts[filter] ?? 0)} read`}</ThemedText>
              </View>
            </View>
          </RiseIn>
        ) : null}

        {/* keyed by filter so EVERY card remounts and the whole list cascades on a chip tap.
            Without this key, cards surviving the filter keep their React key, never remount, and
            never replay RiseIn — so the list changed instantly with no feedback at all and only
            newly-matching cards animated. Half a list animating is worse than none. */}
        {browsing ? null : (
        <View key={filter} style={styles.list}>
          {library.map((p, i) => (
            <RiseIn key={p.slug} delay={cascadeBase + Math.min(i * 30, STAGGER_CAP)}>
              <GuideRow post={p} read={readPosts.includes(p.slug)} />
            </RiseIn>
          ))}
          {library.length === 0 ? (
            <EmptyState title={q ? `No guides match “${query.trim()}”` : `Nothing in ${filter} yet`} />
          ) : null}
        </View>
        )}
      </RevealScrollView>
      <CompactTitle title="Digest" scrollY={scrollY} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: BottomTabInset + Spacing.four },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  headerTitle: { flex: 1, fontSize: FontSize.titleSm },

  today: { marginTop: Spacing.three, gap: Spacing.three },
  blockCover: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  // Standing on the photo's bottom edge, feet just over it, so he belongs to the page and not the picture.
  todayAtlas: { position: 'absolute', left: Spacing.three, bottom: -Spacing.three },
  todayBubble: { position: 'absolute', left: Spacing.five, bottom: 82, width: 220 },
  todayWords: { gap: Spacing.two, marginTop: Spacing.two },
  scene: { marginHorizontal: -Spacing.three, marginBottom: -Spacing.three },
  stats: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: Spacing.four, rowGap: Spacing.one },
  stat: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    height: 48,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.pill,
    marginTop: Spacing.four,
  },
  searchInput: { flex: 1, fontSize: FontSize.body, padding: 0, fontFamily: Fonts.body },

  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two, marginTop: Spacing.four },
  topics: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: Spacing.two + Spacing.one, marginTop: Spacing.three },
  /** Just under half, so two fit per row with the gap between them and the wrap is not fragile. */
  topicCell: { width: '48.4%' },
  // A shared minimum, so a two-line name does not make its tile taller than the one beside it.
  topic: { alignItems: 'center', justifyContent: 'center', gap: Spacing.two, minHeight: 168, borderRadius: Radius.xl, padding: Spacing.three },
  topicWords: { gap: 2 },
  topicHead: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, marginTop: Spacing.two },
  backRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: Spacing.one, marginTop: Spacing.three, minHeight: 44 },

  list: { marginTop: Spacing.three, gap: Spacing.one },
  guide: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.two },
  guideWords: { flex: 1, gap: 2 },
  tick: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});

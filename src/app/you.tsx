/**
 * You — the profile hub, built around the league tier you hold.
 *
 * RESTAGED 2026-12-24: you stand on the lit platform (the picture you chose, wearing what you equipped),
 * on the banner you chose, with the rank's own object next to you. Everything under it is one quiet
 * Panel per topic instead of eleven outlined boxes. MECHANISM BORROWED (Duolingo's profile): your
 * character stands on its own colored stage at the top, and the name, plan and level sit under it.
 *
 * Rewritten to lead with the league because a named tier you are climbing is the retention loop
 * both reference apps are built on, and because the previous version was a settings screen with
 * an avatar on top.
 *
 * IT ALSO USED TO LIE. `84 + lessons` inflated the lesson count by 84 lessons the user had never
 * done, `Rank: '#3'` was hardcoded, and so was the name. Every number on this page now traces to
 * real store state: xp, streak, completedLessons, level() and levelProgress(). If you add a stat
 * here and cannot point at the field behind it, it does not belong on the page.
 */
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ITEM_ART } from '@/lib/item-art';
import { achievementById, isEarned, type AchievementState } from '@/lib/achievements';
import { useClasswork } from '@/lib/classwork';
import { useApp } from '@/lib/store';

import { SlabButton } from '@/components/ui/button';
import { AmbientBackground } from '@/components/ambient-background';
import { ProfileBanner } from '@/components/profile-banner';
import { ProfileAvatar } from '@/components/profile-avatar';
import { PixelSpriteView } from '@/lib/pixel';
import { CleanIcon, type CleanIconName } from '@/components/art/block-art';
import { Pedestal } from '@/components/art/pedestal';
import { StatMark, type StatMarkName } from '@/components/art/stat-mark';
import { LeagueCrest } from '@/components/league-crest';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { ProgressBar } from '@/components/ui/progress-bar';
import { BottomTabInset, Radius, Spacing, FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useFreeLessonUsed, useTier } from '@/lib/entitlement';
import { bannerById } from '@/lib/banners';
import { TIERS, tierProgress } from '@/lib/league';
import { money } from '@/lib/stocks';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';

/**
 * ONE PICTURE PER IDEA, from the clean icon set the tab bar uses. `sparkle` once stood for twelve
 * different things on this screen, and an icon that means everything means nothing.
 *
 * Rows carry an EXPLICIT route. They used to derive one from the label via
 * `label.toLowerCase().split(' ')[0]`, which turned "Euphoria Pro" into `euphoria` - not a key in
 * settings/[section].tsx's TITLES - so the app's only upsell dead-ended on a screen reading
 * "Settings settings are coming soon". Deriving navigation from display copy means renaming a
 * label silently moves where it goes.
 *
 * `?step=paywall` is matched by NAME in onboarding.tsx, not by index, and is the one step param
 * that works outside dev.
 */
type Row = { icon: CleanIconName; label: string; accent?: boolean; route: string };

/**
 * TWO GROUPS, NOT ONE LIST.
 *
 * Reported 2026-08-22 (N11): "Tab is scope-confused: right now it reads like Settings (account,
 * notifications, plan status, preferences, log out) but also holds Friends and Games, which are
 * gamified/social features and feel out of place here."
 *
 * He is describing a real thing: this was ONE undifferentiated list of seven, so Friends sat in the
 * same visual container as Notifications and the eye had no way to tell a place-you-go from a
 * setting-you-change. Splitting them costs nothing and says what the tab is: your stuff first, then
 * the machinery.
 *
 * The web app resolves the same tension by promoting Games and Shop to top-level tabs and having no
 * You tab at all. The owner chose to fix these individually rather than restructure navigation, so
 * this groups rather than moves — and N12 is answered on Home instead, where there is now room.
 */
const PLAY_ROWS: Row[] = [
  /*
   * "I do not see a profile pathway anywhere."
   *
   * The editor was reachable ONLY by tapping the avatar image at the top of this screen — no
   * chevron, no label, nothing that reads as a control. Combined with Home's greeting tap, that
   * made the whole chain two invisible hops: invisible greeting -> /you, invisible avatar ->
   * /avatar. The avatar tap stays as a shortcut; this row is the part you can actually find.
   */
  { icon: 'star', label: 'Avatar & banner', route: '/avatar' },
  { icon: 'medal', label: 'Achievements', route: '/achievements' },
  { icon: 'person', label: 'Friends', route: '/friends' },
];

const SETTINGS_ROWS: Row[] = [
  { icon: 'backpack', label: 'My class', route: '/classwork' },
  { icon: 'lock', label: 'Account', route: '/settings/account' },
  { icon: 'bell', label: 'Notifications', route: '/settings/notifications' },
  { icon: 'gem', label: 'Euphoria Pro', accent: true, route: '/onboarding?step=paywall' },
  { icon: 'gear', label: 'Preferences', route: '/settings/preferences' },
];

/** Counters that change need fixed-width digits, or the number jitters sideways as it climbs. */
/** Profile theme tints, keyed by item id. Values are the theme's own name on web. */
const THEME_TINT: Record<string, string> = {
  theme_neon: '#22D3EE',
  theme_midnight: '#3B82F6',
  theme_gold: '#F0A72B',
};

const NUM = { fontVariant: ['tabular-nums' as const] };

/** The band's height and half the platform's width. */
const STAGE = 196;
const PLATFORM = 104;

export default function You() {
  const theme = useTheme();
  const { fontScale, width } = useWindowDimensions();
  const usesLargePlanLayout = fontScale >= 1.8;
  const router = useRouter();
  const classworkDue = useClasswork((s) => s.view?.todo.length ?? 0);
  const xp = useApp((s) => s.xp);
  const streak = useApp((s) => s.streakNow().streak);
  const bestStreak = useApp((s) => s.bestStreak ?? 0);
  const level = useApp((s) => s.level());
  /* Equipped cosmetics (N21). Read here rather than inside the card so the card stays presentational. */
  const equipped = useApp((s) => s.equipped);
  const bannerId = useApp((s) => s.bannerId);
  const profileBanner = bannerById(bannerId);
  /* The title only renders while it is still EARNED. Reading the predicate rather than trusting
   * the stored id means a reset, or a threshold that moves, cannot leave a stale claim on screen. */
  const titleId = useApp((s) => s.titleId);
  const titleAch = achievementById(titleId);
  const titleState: AchievementState = {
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
  const wornTitle = titleAch && isEarned(titleAch, titleState) ? titleAch.title : null;
  /* Was a ternary enumerating exactly two badges, so any badge added later equipped to an
   * invisible profile. Shared map now — see src/lib/item-art.ts. */
  const badgeSprite = equipped.badge ? ITEM_ART[equipped.badge] : undefined;
  const cardTint = equipped.theme ? (THEME_TINT[equipped.theme] ?? undefined) : undefined;
  const lessons = useApp((s) => s.completedLessons.length);
  const guides = useApp((s) => s.readPosts.length);
  // Was in the store and invisible on every screen until now.
  const rewardsEarned = useApp((s) => s.rewardsEarned);
  // Plan status. 5/5 of the reference set puts account state in this surface, so it leads the page.
  const planTier = useTier();
  const lessonUsed = useFreeLessonUsed();
  const atlasLeft = useApp((st) => st.atlasLeft());
  /*
   * Safe to show again: §22 C26 resolved the split. store.derivativesLeft() and
   * entitled('options') now agree, because the three-contract cap was reframed as a DATA limit
   * that binds Pro equally rather than a trial restriction. options.tsx gates on access, so a
   * trial user genuinely has these.
   */
  const optionsLeft = useApp((st) => st.derivativesLeft());
  const name = useApp((s) => s.profile.name);
  const handle = useApp((s) => s.profile.handle);

  const { tier, next, progress, xpToNext } = tierProgress(xp);
  const fresh = xp === 0 && lessons === 0 && streak === 0;

  /** Six numbers, each with a DESTINATION: a stat you cannot act on is a dead end. The best streak has
   *  its own place because it is the one number that survives a broken streak. */
  const STATS: { icon: StatMarkName; label: string; value: string; route: string }[] = [
    { icon: 'streak', label: 'Day streak', value: String(streak), route: '/(tabs)/learn' },
    { icon: 'best', label: 'Best streak', value: String(Math.max(bestStreak, streak)), route: '/achievements' },
    { icon: 'xp', label: 'Total XP', value: xp.toLocaleString(), route: '/league' },
    { icon: 'lessons', label: 'Lessons', value: String(lessons), route: '/(tabs)/learn' },
    { icon: 'guides', label: 'Guides read', value: String(guides), route: '/(tabs)/digest' },
    { icon: 'earned', label: 'Earned', value: money(rewardsEarned), route: '/(tabs)/trade' },
  ];
  const stageW = width - Spacing.three * 2;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={45} />

      {/*
        * A WAY OUT. Reported by the owner: "after I click my profile I can't get out of it."
        *
        * This screen had NO router.back() anywhere. The Stack runs headerShown:false, so the only
        * exits were the iOS edge-swipe — undiscoverable, and unreliable when a ScrollView is under
        * the finger — or the Log out button, which is not a way back, it is a way out of the
        * account. A dead end.
        *
        * It was survivable while /you was reachable from one easily-missed greeting tap. Putting a
        * profile button on all five tabs turned a rarely-visited dead end into a ONE-TAP TRAP, so
        * this is a defect my own navigation change promoted, not one I merely found.
        *
        * I hit it myself while testing and worked around it with an edge-swipe instead of
        * recognising it. Working around your own product is the signal, not the fix.
        *
        * Matches avatar.tsx: chevron, top-left, 22pt with hitSlop 10 for a ~52pt target.
        */}
      <View style={styles.backRow}>
        <SpringPressable
          scaleTo={0.85}
          onPress={() => { router.back(); }}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/*
          * IDENTITY LEADS THE PAGE: Duolingo `112804`, TradingView `185370`, Elevate `111769` and
          * Quizlet `147612` all open with WHO YOU ARE. Name and handle come from sign-up; both fall back
          * rather than inventing anything.
          */}
        <RiseIn>
          {/* An equipped profile theme tints the band's edge. THEME_TINT is keyed by the item's own id. */}
          <ProfileBanner
            bannerId={bannerId}
            name={name ?? 'Your profile'}
            title={wornTitle ?? undefined}
            height={STAGE}
            customContent
            style={[styles.band, { borderColor: cardTint ?? profileBanner.ink + '33' }]}
          >
            <View style={[styles.stage, { width: stageW, marginLeft: -Spacing.four }]}>
              {/* The platform takes the color of the banner you chose. The plain default banner has none, so it is purple. */}
              <Pedestal id="you" accent={bannerId === profileBanner.id && profileBanner.requires ? profileBanner.ink : theme.primary} width={stageW} height={STAGE} radius={PLATFORM} floor={62} depth={13}
                shadows={[{ x: stageW / 2, y: 6, r: 40 }]} />
              {/* Tapping your own face is where every game puts this, so it is where it goes. */}
              <SpringPressable
                scaleTo={0.93}
                onPress={() => router.push('/avatar')}
                style={styles.you}
                accessibilityRole="button"
                accessibilityLabel="Change your avatar">
                <ProfileAvatar size={112} />
              </SpringPressable>
            </View>
          </ProfileBanner>
        </RiseIn>
        <RiseIn delay={40} style={styles.who}>
          <View style={styles.identityTop}>
            {/* Both sides are capped and the name may take two lines: at AX5 the uncapped chip once
                clipped the name to "Y..". */}
            <ThemedText type="title" maxFontSizeMultiplier={1.6} numberOfLines={2} style={styles.name} accessibilityRole="header">
              {name ?? 'Your profile'}
            </ThemedText>
            {/* An equipped badge sits with the plan chip: both are status, both are compact. */}
            {badgeSprite ? <PixelSpriteView sprite={badgeSprite} size={22} /> : null}
            <View style={[styles.planChip, { backgroundColor: planTier === 'pro' ? theme.iconGold + '2E' : theme.cardElevated }]}>
              <ThemedText type="smallBold" maxFontSizeMultiplier={1.4} style={{ fontSize: FontSize.tiny, color: planTier === 'pro' ? theme.iconGold : theme.textSecondary }}>
                {planTier === 'pro' ? 'PRO' : 'FREE'}
              </ThemedText>
            </View>
          </View>
          {/* Rendered from the achievement rather than from stored copy, so a title you no longer
              qualify for simply stops appearing instead of persisting a claim. */}
          {wornTitle ? <ThemedText type="bodyMedium" style={{ color: theme.iconLilac }}>{wornTitle}</ThemedText> : null}
          <ThemedText type="body" themeColor="mutedForeground" style={NUM}>
            {handle ? `@${handle}, level ${String(level)}` : `Level ${String(level)}`}
          </ThemedText>
        </RiseIn>

        {/*
          * PLAN STATUS. Leads the page because account state is 5/5 convergence across
          * Elevate / Praktika / Meetup / Kling / Loora, and because nothing on this screen used
          * to say what the user had or what was left.
          *
          * `trialDayNumber` NOT `trialDaysLeft` — on the third active day daysLeft is 0 while the
          * trial is still live, and "0 days left" on a usable day reads as already expired.
          */}
        <RiseIn delay={60}>
          <Panel style={styles.plan}>
            <View style={styles.planTop}>
              <CleanIcon name={planTier === 'pro' ? 'gem' : 'seedling'} size={26} />
              <ThemedText type="heading">
                {planTier === 'pro' ? 'Euphoria Pro' : 'Free plan'}
              </ThemedText>
              <View style={{ flex: 1 }} />
              {planTier === 'free' && (
                <ThemedText type="smallBold" style={{ color: theme.iconLilac }}>One lesson a day</ThemedText>
              )}
            </View>

            {(
              /*
               * WHY THIS IS THREE COLUMNS AND NOT ONE SENTENCE.
               *
               * It read `Every lesson open · ${atlasLeft} Atlas · ${optionsLeft} options contracts
               * left` — three different KINDS of fact (a boolean, a remaining count, a remaining
               * count) middot-joined as though they were one list, so the eye could not tell where
               * a value ended and the next label began.
               *
               * Counted across Duolingo `112804`, Elevate `111769`, TradingView `185370` and
               * Quizlet `147612`: **4/4 render every stat as its own labelled unit — value on top,
               * small grey caption beneath — and 0/4 join stats with middots.** Duolingo's
               * "Overview" cards are the exact shape. This screen's own stat grid below already
               * speaks that language, so the plan card was the only thing on the page that did not.
               *
               * Options keeps a number for BOTH tiers on purpose: C26 established the 3-contract
               * cap is a DATA limit that binds Pro equally, not a trial restriction, so printing
               * "unlimited" there would be false.
               */
              <View style={[styles.grants, usesLargePlanLayout && styles.grantsLargeText]}>
                {(planTier === 'pro'
                  ? ([
                      { label: 'Lessons', value: 'Unlimited' },
                      { label: 'Atlas', value: 'Unlimited' },
                      { label: 'Options', value: `${optionsLeft} left` },
                    ] as const)
                  : ([
                      { label: 'New lesson', value: lessonUsed ? 'Tomorrow' : 'Ready now' },
                      { label: 'Atlas questions', value: `${atlasLeft} left` },
                      { label: 'Paper trading', value: 'Included' },
                    ] as const)
                ).map((g, i, arr) => (
                  // The last cell right-aligns so its text ends ON the card's right padding rather
                  // than starting there and trailing off.
                  <View
                    key={g.label}
                    style={[styles.grant, i === arr.length - 1 && !usesLargePlanLayout && styles.grantLast]}>
                    <ThemedText type="bodyMedium" style={NUM}>{g.value}</ThemedText>
                    <ThemedText type="label" themeColor="mutedForeground">{g.label}</ThemedText>
                  </View>
                ))}
              </View>
            )}
            {planTier !== 'pro' && (
              /* Unit 4 replaces this route with the contextual gate sheet. Until then it goes
                 where every other upsell in the app already goes, rather than nowhere. */
              <SlabButton label="See Euphoria Pro" tone="premium" full onPress={() => router.push('/onboarding?step=paywall')} />
            )}
          </Panel>
        </RiseIn>

        {/* YOUR RANK, and the ladder it is a rung of, in one panel. The tier name and object come from
            lib/league.ts, the same source the League screen reads, so the two cannot disagree. */}
        <RiseIn delay={100}>
          <SpringPressable
            scaleTo={1}
            sink={3}
            onPress={() => router.push('/league')}
            accessibilityRole="button"
            accessibilityLabel={`Your rank, ${tier.name}. ${next ? `${xpToNext.toLocaleString()} XP to ${next.name}` : 'Top rank reached'}.`}>
            <Panel style={styles.rank}>
              <View style={styles.rankTop}>
                <LeagueCrest tier={tier} size={76} />
                <View style={styles.rankText}>
                  <ThemedText type="heading" style={{ fontSize: FontSize.titleSm, lineHeight: 28 }}>{tier.name}</ThemedText>
                  <ThemedText type="body" themeColor="mutedForeground" style={NUM}>
                    {next ? `${xpToNext.toLocaleString()} XP to ${next.name}` : 'Top rank reached'}
                  </ThemedText>
                  <ProgressBar value={progress} height={10} />
                </View>
              </View>
              {/* Each rung STATES ITS THRESHOLD: a locked object that does not say what unlocks it is decoration. */}
              <View style={styles.ladder}>
                {TIERS.map((t) => {
                  const held = xp >= t.minXp;
                  return (
                    <View key={t.name} style={styles.rung}>
                      <LeagueCrest tier={t} size={38} locked={!held} />
                      <ThemedText type="label" themeColor={held ? 'textSecondary' : 'mutedForeground'} numberOfLines={1} maxFontSizeMultiplier={1.4} style={NUM}>
                        {t.minXp === 0 ? 'Start' : t.minXp >= 1000 ? `${String(t.minXp / 1000)}k` : String(t.minXp)}
                      </ThemedText>
                    </View>
                  );
                })}
              </View>
            </Panel>
          </SpringPressable>
        </RiseIn>

        {/* Stats. Real values only. */}
        <RiseIn delay={140}>
          <Panel style={styles.grid}>
            {STATS.map((s) => (
              <SpringPressable
                key={s.label}
                scaleTo={0.94}
                style={styles.stat}
                onPress={() => router.push(s.route as Parameters<typeof router.push>[0])}
                accessibilityRole="button"
                accessibilityLabel={`${s.label}, ${s.value}`}>
                <StatMark name={s.icon} size={36} />
                <ThemedText type="heading" numberOfLines={1} adjustsFontSizeToFit style={[{ fontSize: FontSize.headingLg }, NUM]}>{s.value}</ThemedText>
                <ThemedText type="small" themeColor="mutedForeground" numberOfLines={2} style={styles.center}>{s.label}</ThemedText>
              </SpringPressable>
            ))}
          </Panel>
        </RiseIn>

        {fresh && (
          <RiseIn delay={260}>
            <ThemedText type="bodyMedium" style={styles.emptyNote}>
              Finish your first lesson to start climbing.
            </ThemedText>
          </RiseIn>
        )}

        {/* Profile/social destinations, then the machinery. Games is already a tab and Atlas is
            persistent lesson/header chrome, so neither is repeated here. */}
        <RiseIn delay={380}>
          <ThemedText type="heading" style={styles.sectionLabel}>You and friends</ThemedText>
          <Panel>
            {PLAY_ROWS.map((s, i) => (
              <SpringPressable key={s.label} scaleTo={0.98} onPress={() => router.push(s.route as never)} accessibilityRole="button">
                <View style={[styles.settingRow, i < PLAY_ROWS.length - 1 && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                  <CleanIcon name={s.icon} size={28} />
                  <ThemedText type="bodyMedium" style={{ flex: 1, color: s.accent ? theme.iconLilac : theme.text }}>{s.label}</ThemedText>
                </View>
              </SpringPressable>
            ))}
          </Panel>
        </RiseIn>

        <RiseIn delay={420}>
          <ThemedText type="heading" style={styles.sectionLabel}>Settings</ThemedText>
          <Panel>
            {SETTINGS_ROWS.map((s, i) => (
              <SpringPressable key={s.label} scaleTo={0.98} onPress={() => router.push(s.route as never)} accessibilityRole="button">
                <View style={[styles.settingRow, i < SETTINGS_ROWS.length - 1 && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                  <CleanIcon name={s.icon} size={28} />
                  <ThemedText type="bodyMedium" style={{ flex: 1, color: s.accent ? theme.iconLilac : theme.text }}>{s.label}</ThemedText>
                  {s.route === '/classwork' && classworkDue > 0 && <ThemedText type="small" themeColor="mutedForeground">{`${String(classworkDue)} to do`}</ThemedText>}
                </View>
              </SpringPressable>
            ))}
          </Panel>
        </RiseIn>

        <SpringPressable onPress={() => { void useApp.getState().signOut().finally(() => router.replace('/auth' as never)); }} style={styles.logout}>
          <ThemedText type="bodyMedium" style={{ color: theme.destructive }}>Log out</ThemedText>
        </SpringPressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { textAlign: 'center' },
  backRow: { paddingHorizontal: Spacing.four, paddingTop: Spacing.two, paddingBottom: Spacing.one },
  // One vertical rhythm for the column, from `gap`, so a section added later cannot sit flush against
  // the one above it. Reported 2026-08-22: "Top half is too compressed".
  content: { padding: Spacing.three, paddingTop: Spacing.two, paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.three },
  band: { borderWidth: 1, borderRadius: Radius.xl },
  // marginLeft undoes ProfileBanner's own gutter, so the platform is centered on the band itself.
  stage: { height: STAGE, alignItems: 'center' },
  you: { position: 'absolute', bottom: 50 },
  who: { alignItems: 'center', gap: 2 },
  identityTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.two },
  name: { flexShrink: 1, textAlign: 'center' },
  planChip: { paddingHorizontal: Spacing.two, paddingVertical: 3, borderRadius: Radius.pill },
  plan: { paddingVertical: Spacing.three, gap: Spacing.three },
  planTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  // SPACE-BETWEEN, not three equal columns: the row above spans edge to edge, so this one does too, with
  // the first fact under "Free plan" and the last under "One lesson a day".
  grants: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two },
  grantsLargeText: { flexDirection: 'column', alignItems: 'stretch' },
  grant: { gap: 1 },
  grantLast: { alignItems: 'flex-end' },
  rank: { paddingVertical: Spacing.three, gap: Spacing.three },
  rankTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  rankText: { flex: 1, gap: Spacing.one + 2 },
  // Seven rungs have to fit 375pt without sideways scrolling: shares of the row, not a fixed width.
  ladder: { flexDirection: 'row' },
  rung: { flex: 1, alignItems: 'center', gap: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.one, paddingVertical: Spacing.two },
  stat: { width: '33.33%', alignItems: 'center', gap: 2, paddingVertical: Spacing.two + 2, paddingHorizontal: Spacing.one },
  emptyNote: { textAlign: 'center' },
  sectionLabel: { marginTop: Spacing.two, marginBottom: Spacing.two },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, minHeight: 56, paddingVertical: Spacing.two },
  logout: { alignItems: 'center', paddingVertical: Spacing.three },
});

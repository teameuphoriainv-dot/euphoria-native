/**
 * Games: play one now, and see what is coming.
 *
 * One featured game a day stands on the lit platform with Atlas pitching it (the same opening scene
 * as Home), the other playable ones are rows with their picture and your best score, and everything
 * still being built is one quiet shelf at the bottom. Owner, 2026-12-24: "the amazing UI quality of
 * the website". Before this the tab was a grid of thirteen bordered boxes, nine of them locked.
 */
import { router, type Href } from 'expo-router';
import { Alert, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue } from 'react-native-reanimated';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt, type BlockName } from '@/components/art/block-art';
import { ProfileButton } from '@/components/profile-button';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { SlabButton } from '@/components/ui/button';
import { BottomTabInset, FontSize, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useDayKey } from '@/hooks/use-day-key';
import { useTheme } from '@/hooks/use-theme';
import { courseAccent } from '@/lib/course-accents';
import { useApp } from '@/lib/store';
import { CompactTitle } from '@/shared/motion/compact-title';
import { RiseIn } from '@/shared/motion/rise-in';
import { RevealScrollView } from '@/shared/motion/scroll-reveal';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_GAP } from '@/shared/motion/tokens';

type Game = {
  name: string;
  /** Required, so a game with no picture does not compile. The picture reads the game, not its
   *  category: Budget Balancer is a balance, Credit Climb climbs, Black Swan is a roll of the dice. */
  art: BlockName;
  /** The key a best score is saved under. Term Match keeps none, so it has no id. */
  id?: string;
  route?: Href;
  hook?: string;
  /** What Atlas says when this is today's game. */
  pitch?: string;
  /** Whose accent lights the platform. */
  accentOf?: string;
  pro?: boolean;
  comingSoon?: boolean;
};

const GAMES: Game[] = [
  { name: 'Term Match', art: 'bulb', route: '/games/term-match', hook: 'Match money words to what they mean', pitch: 'Bet you know more money words than you think!', accentOf: 'business-strategy' },
  { name: 'Trend Master', art: 'chart', id: 'trend-master', route: '/games/trend-master', hook: 'Call the next move on the chart', pitch: 'Up or down? You make the call!', accentOf: 'investing-fundamentals' },
  { name: 'Money 2048', art: 'coins', id: 'money-2048', route: '/games/money-2048', hook: 'Merge coins into bigger savings', pitch: 'Small coins add up. Show me how big!', accentOf: 'wealth-management' },
  { name: 'Budget Balancer', art: 'scales', id: 'budget-balancer', route: '/games/budget-balancer', hook: 'Make a month of money add up', pitch: 'Rent, food, fun. Keep it all balanced!', accentOf: 'personal-finance' },
  { name: 'Credit Climb', art: 'ladder', comingSoon: true },
  { name: 'Market Reaction', art: 'bolt', comingSoon: true },
  { name: 'Bias Busted', art: 'magnifier', pro: true },
  { name: 'Black Swan', art: 'dice', pro: true },
  { name: 'Trade War', art: 'globe', pro: true },
  { name: 'Invest Life', art: 'rocket', pro: true },
  { name: 'Startup Sim', art: 'tower', pro: true },
  { name: 'AI Rival', art: 'crown', pro: true },
  { name: 'Candlesticks', art: 'flame', pro: true },
];

const PLAYABLE = GAMES.filter((g) => g.route);
const SOON = GAMES.filter((g) => !g.route);

export default function Games() {
  const scrollY = useSharedValue(0);
  const theme = useTheme();
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const best = useApp((s) => s.gameBest);
  // Today's game turns over at the student's own midnight, like every other daily thing here.
  const day = useDayKey();
  const today = PLAYABLE[[...day].reduce((n, c) => n * 31 + c.charCodeAt(0), 7) % PLAYABLE.length];
  const bestOf = (g: Game) => (g.id && best[g.id] ? `Best ${best[g.id].toLocaleString('en-US')}` : null);

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={40} />
      <RevealScrollView scrollY={scrollY} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>Games</ThemedText>
          <ProfileButton />
        </View>

        <View style={styles.hero}>
          <View style={styles.scene}>
            <AtlasScene id="games" accent={courseAccent(today.accentOf ?? '')} width={width} expression="happy"
              line={today.pitch ?? ''} object={<BlockArt name={today.art} size={SCENE_OBJECT} />} />
          </View>
          <View style={styles.heroWords}>
            <ThemedText type="title" style={styles.center}>{today.name}</ThemedText>
            <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>{bestOf(today) ?? today.hook}</ThemedText>
          </View>
          <SlabButton label="Play" tone="neutral" full onPress={() => today.route && router.push(today.route)} accessibilityLabel={`Play ${today.name}`} />
        </View>

        <View style={styles.section}>
          <ThemedText type="heading">More games</ThemedText>
          {PLAYABLE.filter((g) => g !== today).map((g, i) => (
            <RiseIn key={g.name} delay={(i + 1) * STAGGER_GAP}>
              <SpringPressable
                scaleTo={0.98}
                onPress={() => g.route && router.push(g.route)}
                accessibilityRole="button"
                accessibilityLabel={`${g.name}. ${g.hook ?? ''}.${bestOf(g) ? ` ${bestOf(g) ?? ''}.` : ''}`}
                style={[styles.row, { backgroundColor: theme.card }]}>
                <BlockArt name={g.art} size={72} />
                <View style={styles.rowWords}>
                  <ThemedText type="heading">{g.name}</ThemedText>
                  <ThemedText type="small" themeColor="mutedForeground">{g.hook}</ThemedText>
                  {bestOf(g) && <ThemedText type="smallBold" style={{ color: theme.streak }}>{bestOf(g)}</ThemedText>}
                </View>
                <UIcon name="chevronRight" size={20} color={theme.mutedForeground} />
              </SpringPressable>
            </RiseIn>
          ))}
        </View>

        <View style={styles.section}>
          <ThemedText type="heading">Coming soon</ThemedText>
          <View style={styles.shelf}>
            {SOON.map((g) => (
              <SpringPressable
                key={g.name}
                scaleTo={0.96}
                /* Still a control: a disabled tile swallowed the tap and felt like a broken button, so
                   it answers with the truth instead. */
                onPress={() => Alert.alert(g.name, g.pro ? 'We are still building this one. It will be part of Euphoria Pro.' : 'We are still building this one.')}
                accessibilityRole="button"
                accessibilityLabel={`${g.name}, ${g.comingSoon ? 'Soon' : 'Soon, with Pro'}, not playable yet`}
                style={styles.soon}>
                <BlockArt name={g.art} size={60} style={styles.dim} />
                <ThemedText type="small" themeColor="mutedForeground" style={styles.center}>{g.name}</ThemedText>
              </SpringPressable>
            ))}
          </View>
        </View>
      </RevealScrollView>
      <CompactTitle title="Games" scrollY={scrollY} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.five },
  center: { textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: -Spacing.four },
  headerTitle: { fontSize: FontSize.titleSm },
  hero: { gap: Spacing.three },
  scene: { marginHorizontal: -Spacing.three, marginBottom: -Spacing.two },
  heroWords: { gap: Spacing.one },
  section: { gap: Spacing.two + Spacing.one },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, borderRadius: Radius.xl, padding: Spacing.three },
  rowWords: { flex: 1, gap: 2 },
  shelf: { flexDirection: 'row', flexWrap: 'wrap', rowGap: Spacing.three },
  soon: { width: '33.33%', alignItems: 'center', gap: Spacing.one, minHeight: 88, paddingHorizontal: Spacing.one },
  dim: { opacity: 0.55 },
});

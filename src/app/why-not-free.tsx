/**
 * "Why one lesson a day?": the honest answer, reachable from the gate sheet. Until 2026-12-24 it
 * was "Why isn't Euphoria free?"; the free plan made that question wrong, and the reasons stayed.
 *
 * Copied in MECHANISM from Astra AI 323575, which carries a "Why isn't Astra AI free?" pill beside
 * its Buy button. It answers the resentment instead of ignoring it, and for a finance app aimed at
 * 18-25s that honesty is a differentiator rather than a weakness.
 *
 * Every claim here is TRUE of this codebase, which is the only reason it can be said (§0.4):
 *   - market data really is metered per call — see api/market+api.ts and its rate limits
 *   - Atlas really does cost per message — api/chat+api.ts proxies a paid model
 *   - there really are no ads and no data sale — there is no ad SDK in the tree, and nothing here
 *     is sold or shared
 *   - "None of that identifies you personally" is TRUE OF THE CONFIGURATION, not a hope: see
 *     lib/analytics.ts, where session replay and autocapture are both off and the identity sent is
 *     `installId`, never name, handle or email
 * If any of those stops being true, this screen has to change with it. That is not a style note —
 * this app once shipped a card claiming "no analytics" while Unit 17b added a tracking SDK, and
 * the copy was only caught because the claim was written down next to the code that broke it.
 *
 * COPY STATUS, corrected 2026-08-13. This header said "COPY IS UNAPPROVED (§20.2)" outright, and
 * that was already wrong when it was written: §22 C103 records three drafts going to the user and
 * the THIRD REASON's body being chosen VERBATIM — it is quoted in the log. The blanket marker made
 * approved copy look unapproved, which is the direction that gets working words rewritten.
 *
 * Approved: the third reason's body ("No ads, and we never sell your data…"), per C103.
 * Still unapproved: the title, the lead, the first two reasons, and the closing line.
 */
import { feedback } from '@/lib/feedback';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt, CleanIcon, type CleanIconName } from '@/components/art/block-art';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { RiseIn } from '@/shared/motion/rise-in';
import { STAGGER_CAP, STAGGER_GAP } from '@/shared/motion/tokens';

const REASONS: { icon: CleanIconName; title: string; body: string }[] = [
  {
    icon: 'chartUp',
    title: 'Prices cost us money every time you look',
    body: 'We pay for every quote and chart, and we keep all of them open on the free plan. The same goes for the guides, the games and paper trading.',
  },
  {
    icon: 'chat',
    title: 'Atlas costs money every time you ask',
    body: 'Every question goes to an AI we pay for. So the free plan comes with ten questions, and Pro has no limit.',
  },
  {
    icon: 'shield',
    title: 'We do not run ads and we do not sell what you do here',
    body: 'No ads, and we never sell your data. We do measure how the app gets used so we can make it better. None of that identifies you personally. Those are the two usual ways a free finance app makes money, and we have given both up.',
  },
];

export default function WhyNotFree() {
  const theme = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const sceneW = Math.min(width, MaxContentWidth) - Spacing.four * 2;
  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: theme.background }]}>
      <AmbientBackground starCount={24} glow={false} />
      <View style={styles.header}>
        <Pressable
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={() => { feedback('tap'); router.back(); }}>
          <UIcon name="close" size={22} color={theme.mutedForeground} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AtlasScene id="why" accent={theme.primary} width={sceneW} expression="happy" line="Fair question!"
          object={<BlockArt name="coins" size={SCENE_OBJECT} />} />
        <ThemedText type="title" accessibilityRole="header" style={styles.title}>Why one lesson a day?</ThemedText>
        <ThemedText type="body" themeColor="textSecondary" style={styles.lead}>
          Because it keeps Euphoria free for you every day, for as long as you like. Here is what it pays for.
        </ThemedText>
        <View style={styles.list}>
          {/*
            * Reasons STAGGER IN. This was one of four screens in the app with no entrance
            * animation at all, against 15 that use RiseIn. It matters more here than on a list
            * screen: this page exists to answer "why isn't this free?", and arguments land
            * better arriving one at a time than as a wall of text that was already there.
            */}
          {REASONS.map((r, i) => (
            <RiseIn key={r.title} delay={Math.min(i * STAGGER_GAP, STAGGER_CAP)}>
              <View style={styles.item}>
                <CleanIcon name={r.icon} size={40} />
                <View style={styles.words}>
                  <ThemedText type="bodyMedium">{r.title}</ThemedText>
                  <ThemedText type="small" themeColor="mutedForeground">{r.body}</ThemedText>
                </View>
              </View>
            </RiseIn>
          ))}
        </View>
        <ThemedText type="small" themeColor="textSecondary" style={styles.close2}>
          Students on Pro pay for the rest. That is the whole reason.
        </ThemedText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', paddingHorizontal: Spacing.three, paddingTop: Spacing.two },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: Spacing.four, paddingBottom: Spacing.six },
  title: { textAlign: 'center', marginBottom: Spacing.two },
  lead: { textAlign: 'center', marginBottom: Spacing.five },
  list: { gap: Spacing.four },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.three },
  words: { flex: 1, gap: Spacing.one },
  close2: { textAlign: 'center', marginTop: Spacing.five },
});

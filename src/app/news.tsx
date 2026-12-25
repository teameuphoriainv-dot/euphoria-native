/**
 * Market news.
 *
 * Shape from Bloomberg (app 1580, $750k/mo), whose feed rows are consistently: category label,
 * bold headline, byline/source, time-ago — and a large hero for the lead story. Investing.com does
 * the same thing scoped to your holdings ("Related News" under the portfolio), which is the more
 * useful version for us: news about what you actually own beats a general wire.
 *
 * So this screen has two modes:
 *   /news            -> the market wire
 *   /news?sym=AAPL   -> that ticker only, reached from its stock page
 *
 * Backed by Polygon `/v2/reference/news` via `api/market+api.ts`. With no key it says so plainly
 * rather than rendering placeholder headlines — a fake headline is worse than an empty screen
 * because it looks like it is working.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Image, Linking, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { BlockArt } from '@/components/art/block-art';
import { ago, SentimentBadge } from '@/components/sentiment-badge';
import { RetryNotice } from '@/components/retry-notice';
import { SkeletonRows } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Panel } from '@/components/ui/panel';
import { BottomTabInset, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getNews, type Article } from '@/lib/market';
import { STOCKS } from '@/lib/stocks';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_CAP } from '@/shared/motion/tokens';

function Story({ article: a, at, last }: { article: Article; at: number; last: boolean }) {
  const theme = useTheme();
  // A picture is optional on live data (lib/market.ts), so a missing or broken one leaves a text row.
  const [broken, setBroken] = useState(false);
  const picture = a.image && !broken ? a.image : null;
  return (
    <SpringPressable
      scaleTo={0.98}
      onPress={() => void Linking.openURL(a.url).catch(() => undefined)}
      accessibilityRole="link"
      accessibilityLabel={`${a.title}. ${a.publisher}. Opens in your browser.`}>
      <View style={[styles.row, last ? null : { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.border }]}>
        <View style={styles.words}>
          <ThemedText type="bodyMedium">{a.title}</ThemedText>
          <View style={styles.meta}>
            <ThemedText type="small" themeColor="mutedForeground" numberOfLines={1} style={styles.source}>{a.publisher}</ThemedText>
            {a.published ? <ThemedText type="small" themeColor="mutedForeground">{ago(a.published, at)}</ThemedText> : null}
            <SentimentBadge score={a.sentiment} label={a.sentimentLabel} />
          </View>
        </View>
        {picture ? (
          <Image source={{ uri: picture }} onError={() => setBroken(true)} style={[styles.thumb, { backgroundColor: theme.cardElevated }]} accessible={false} />
        ) : null}
      </View>
    </SpringPressable>
  );
}

export default function News() {
  const theme = useTheme();
  const params = useLocalSearchParams<{ sym?: string; qa?: string }>();
  const sym = params.sym;
  const qa = __DEV__ ? params.qa : undefined;
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [loaded, setLoaded] = useState(false);
  /*
   * getNews().then() had no .catch(), so a rejection left `loaded` false and the skeleton
   * running forever — the third screen with this exact shape.
   *
   * The tempting shortcut is to setLoaded(true) in the catch and let the existing empty state
   * handle it. That would be a LIE: this screen already says "no news for this symbol" when
   * articles is empty, and a failed request is not an empty result. Telling a user there is no
   * news when the truth is that we could not load it is worse than telling them nothing —
   * they would stop looking.
   */
  const [err, setErr] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const retry = useCallback(() => {
    setErr(null);
    setNonce((n) => n + 1);
  }, []);
  // Captured once when the list lands, so every row measures against the same instant and no
  // `Date.now()` runs during render.
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (qa) return;
    let cancelled = false;
    // Clears a stale error when the dependency changes, before the fetch that may set a new one.
    // React bails out via Object.is when the value is already null, so on the common path this
    // renders nothing -- it is not the cascading render the rule exists to catch. refs/TASK_QUEUE.md
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setErr(null);
    getNews(sym)
      .then((a) => {
        if (cancelled) return;
        setArticles(a);
        setAt(Date.now());
        setLoaded(true);
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        // Deliberately NOT setLoaded(true) — see above. An error is not an empty result.
        setErr(e instanceof Error ? e.message : 'upstream');
      });
    return () => {
      cancelled = true;
    };
  }, [sym, nonce, qa]);

  const shownError = qa === 'error' ? 'upstream' : err;
  const shownLoaded = qa === 'empty' ? true : qa === 'loading' || qa === 'error' ? false : loaded;
  const shownArticles = qa === 'empty' ? [] : qa ? null : articles;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={24} glow={false} />
      <View style={styles.header}>
        <SpringPressable scaleTo={0.85} onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header" style={styles.fill}>{sym ? `News about ${STOCKS[sym]?.name ?? sym}` : 'Market news'}</ThemedText>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedText type="small" themeColor="mutedForeground">
          Third-party headlines for learning, not recommendations.
        </ThemedText>

        {/* UNIT 13 item 3: the shape of the article rows that are coming, not a bare spinner. */}
        {shownError ? <RetryNotice code={shownError} onRetry={retry} /> : !shownLoaded && <SkeletonRows count={4} height={92} />}

        {shownLoaded && (shownArticles?.length ?? 0) === 0 && (
          <RiseIn delay={60}>
            {/* This branch is now ONLY a genuinely quiet feed. A missing key and an upstream
                failure both refuse at the API and land in RetryNotice above, so this copy no
                longer has to carry two meanings, and must not, or it would claim news is
                switched off on a day it simply had nothing to report. */}
            <View style={styles.empty}>
              <BlockArt name="news" size={132} />
              <ThemedText type="heading" style={styles.center}>No new stories yet</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
                {sym ? 'Nobody has written about this one lately.' : 'It is a quiet day. Check back later.'}
              </ThemedText>
            </View>
          </RiseIn>
        )}

        {shownArticles?.length ? (
          <Panel>
            {shownArticles.map((a, i) => (
              <RiseIn key={a.id ?? i} delay={60 + Math.min(i * 25, STAGGER_CAP)}>
                <Story article={a} at={at} last={i === shownArticles.length - 1} />
              </RiseIn>
            ))}
          </Panel>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.three },
  center: { textAlign: 'center' },
  empty: { alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.five },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.three },
  words: { flex: 1, gap: Spacing.one },
  meta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: Spacing.two, rowGap: Spacing.one },
  source: { flexShrink: 1 },
  thumb: { width: 72, height: 72, borderRadius: Radius.md },
});

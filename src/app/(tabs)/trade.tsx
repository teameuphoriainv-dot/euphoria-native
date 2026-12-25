/**
 * Trade — paper trading, backed by real state.
 *
 * WHAT THIS SCREEN USED TO BE: a $104,237.55 portfolio card, a "+$1,284 (1.24%) today" delta, and
 * a hand-drawn bezier posing as a chart — none of it connected to anything. Home's own docblock
 * records that the very same $104,237.55 card was deleted from Home for being "entirely invented";
 * it simply survived here. Two of the three segments were "coming soon".
 *
 * Every number below now derives from `cash` + `positions` in the store, which only `buy()` and
 * `sell()` can change. If the user has done nothing, it says so instead of inventing a balance.
 *
 * THE LAYOUT (2026-12-24, owner: "the amazing UI quality of the website"). The total and its line
 * are the page itself, edge to edge on the dark sky, instead of a number inside a grey card; lists
 * sit on one soft panel each; and Atlas speaks the first idea instead of a third card listing them.
 * A new account has no line to draw, so the page opens on the same lit platform Home uses.
 *
 * NOT here: "Daily P/L". We price from daily closes, so a return against what you paid is the honest
 * figure and is exactly as useful for teaching.
 */
import { useEffect, useState, useRef } from 'react';
import { router } from 'expo-router';
import { AppState, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt, CleanIcon, type CleanIconName } from '@/components/art/block-art';
import { Atlas } from '@/components/atlas';
import { AtlasSpeech } from '@/components/atlas-speech';
import { Movers } from '@/components/movers';
import { PortfolioChart } from '@/components/portfolio-chart';
import { ThemedText } from '@/components/themed-text';
import { TickerLogo } from '@/components/ticker-logo';
import { NewsGallery } from '@/components/news-gallery';
import { UIcon } from '@/components/ui-icon';
import { SlabButton } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { BottomTabInset, MaxContentWidth, Radius, Spacing, FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ALL_SYMS, money, priceOf, shares, STOCKS } from '@/lib/stocks';
import { useApp } from '@/lib/store';
import { IDEAS_DISCLAIMER, ideaCourseTitle, tradeIdeaRoute, tradeIdeas, type TradeIdea } from '@/lib/trade-ideas';
import { CompactTitle } from '@/shared/motion/compact-title';
import { RiseIn } from '@/shared/motion/rise-in';
import { RevealScrollView } from '@/shared/motion/scroll-reveal';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { getMarks } from '@/lib/market';
import { changeOf } from '@/lib/marks';
import { ProfileButton } from '@/components/profile-button';

const TALK_ATLAS = 72;

/** Kept as a name so the row markup reads the same; the mark itself is now a real logo with the
 *  lettered tile as its floor. */
const Ticker = ({ sym }: { sym: string }) => <TickerLogo sym={sym} size={44} />;

function Change({ v }: { v: number }) {
  const theme = useTheme();
  const up = v >= 0;
  return (
    <ThemedText type="smallBold" style={{ color: up ? theme.success : theme.destructive }}>
      {up ? '+' : ''}{v.toFixed(1)}%
    </ThemedText>
  );
}

/*
 * `change` IS PASSED IN, never derived from STOCKS here. This row serves two lists that mean
 * different things by a percentage, and it used to render `STOCKS[sym].chg` for both:
 *
 *   watchlist  -> the STOCK moved 3.1%          correct
 *   positions  -> "you are up 3.1%"             FALSE, and identical for every user
 *
 * NVDA showed +3.1% to somebody who had just bought it at the price it still trades at, whose real
 * return was 0.0%. Same class as §22 C100 — a number the user reads as theirs, computed from
 * something else. `null` renders no percentage at all, which is what a position with no recorded
 * cost basis honestly has.
 */
function Row({ sym, right, sub, last, change }: { sym: string; right: string; sub: string; last: boolean; change: number | null }) {
  const theme = useTheme();
  const stock = STOCKS[sym];
  return (
    <SpringPressable
      onPress={() => router.push(`/stock/${sym}`)}
      accessibilityRole="button"
      /* The row collapses to ONE a11y element, so its label has to carry everything the row shows.
         It used to read "NVIDIA, $3,552.80" — no holding size, no cost basis, no performance, which
         is most of the row. Same class as the bare "3" the streak pills announced. */
      accessibilityLabel={`${stock.name}, ${sub}, ${right}${change === null ? '' : `, ${change >= 0 ? 'up' : 'down'} ${Math.abs(change).toFixed(1)} percent`}`}
    >
      <View style={[styles.row, !last && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
        <Ticker sym={sym} />
        <View style={styles.rowWords}>
          <ThemedText type="bodyMedium">{stock.name}</ThemedText>
          <ThemedText type="small" themeColor="mutedForeground">{sub}</ThemedText>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText type="bodyMedium">{right}</ThemedText>
          {change !== null && <Change v={change} />}
        </View>
      </View>
    </SpringPressable>
  );
}

const SHORTCUTS: { icon: CleanIconName; label: string; sub: string; to: '/news' | '/options' }[] = [
  { icon: 'newspaper', label: 'News', sub: 'What moved and why', to: '/news' },
  { icon: 'certificate', label: 'Options', sub: 'Practice contracts', to: '/options' },
];

/**
 * Atlas says ONE thing he noticed about your own portfolio, and the button opens the lesson that
 * teaches it. The rest wait behind "Another tip": three observations at once is a report, not a
 * remark. The disclaimer is part of the section, not a footnote elsewhere (see lib/trade-ideas.ts).
 */
function IdeaTalk({ ideas, width }: { ideas: TradeIdea[]; width: number }) {
  const [at, setAt] = useState(0);
  const idea = ideas[at % ideas.length];
  return (
    <View style={styles.talk}>
      <View style={styles.talkRow}>
        <View style={styles.talkBubble}>
          <AtlasSpeech key={idea.id} text={idea.detail} tail="right" delay={at === 0 ? 350 : 0} maxWidth={width - TALK_ATLAS - Spacing.three * 3} />
        </View>
        <Atlas size={TALK_ATLAS} expression="happy" idle />
      </View>
      <SlabButton
        label={`Learn about ${idea.concept.toLowerCase()}`}
        tone="neutral"
        full
        onPress={() => router.push(tradeIdeaRoute(idea))}
        accessibilityLabel={`Learn about ${idea.concept.toLowerCase()}. Opens ${ideaCourseTitle(idea.courseId)}, lesson ${String(idea.lessonNumber)}.`}
      />
      {ideas.length > 1 && (
        <SpringPressable onPress={() => setAt((n) => n + 1)} accessibilityRole="button" accessibilityLabel="Another tip from Atlas" style={styles.another}>
          <ThemedText type="bodyMedium" themeColor="mutedForeground">Another tip</ThemedText>
        </SpringPressable>
      )}
      <ThemedText type="small" themeColor="mutedForeground" style={styles.disclaimer}>{IDEAS_DISCLAIMER}</ThemedText>
    </View>
  );
}

export default function Trade() {
  const theme = useTheme();
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const scrollY = useSharedValue(0);
  const cash = useApp((s) => s.cash);
  const positions = useApp((s) => s.positions);
  const costBasis = useApp((s) => s.costBasis);
  const derivatives = useApp((s) => s.derivatives);
  const total = useApp((s) => s.portfolioValue());
  const watchlist = useApp((s) => s.watchlist);
  const history = useApp((s) => s.valueHistory.length);

  const held = Object.keys(positions).filter((s) => (positions[s] ?? 0) > 0);
  // Derived, never stored — same contract as quests. Recomputes whenever cash, positions or the
  // watchlist move, which is exactly when an observation about them could stop being true.
  // 'first-position' only restated the empty portfolio above it, so it is not shown.
  const ideas = tradeIdeas({ cash, positions, watchlist, total }).filter((i) => i.id !== 'first-position');
  // Followed tickers the user does not already hold. NOT "everything minus your positions" —
  // that was a list nobody chose, labelled as though they had.
  const watch = watchlist.filter((s) => !held.includes(s) && STOCKS[s]);

  /*
   * PRICE THE SCREEN. Without this the Trade tab fetched nothing at all, so `priceOf` fell
   * through markOr() to the hardcoded table in stocks.ts for every holding, watch row and the
   * portfolio total on top of them.
   *
   * MEASURED 2026-08-20 against the real previous close: NVDA listed at $1,184.00 against an
   * actual $217.56, GOOGL at $182.11 against $344.72, AAPL at $228.50 against $316.83. The
   * twelve-share NVDA position rendered $14,208 where the market said $2,611. That is not a
   * stale-looking number, it is a portfolio total nobody could act on.
   *
   * ONE call regardless of how many tickers are on screen -- grouped daily bars cover the whole
   * market, which is the only shape that fits a five-per-minute ceiling. Seven per-symbol quotes
   * would reproduce the burst that caused the logo 429s.
   *
   * `setLoaded` exists to re-render: getMarks writes into the module-level marks map, which
   * `priceOf` reads during render, so without a state write the screen keeps showing the
   * fallback until something unrelated re-renders it. Same mechanism stock/[sym].tsx documents.
   * A failure leaves the previous marks standing rather than clearing them -- safe() returns
   * null and the fallback is still better than blank.
   */
  const [, setPriced] = useState(0);
  const lastPricedAt = useRef(0);
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      // No symbol list: one grouped request prices the ENTIRE market, so restricting it to what
      // is currently on screen would discard prices already paid for and force another call the
      // moment the user searches for anything else.
      getMarks()
        .then((r) => {
          if (cancelled || !r?.count) return;
          lastPricedAt.current = Date.now();
          // A portfolio curve changes when its marks change, not only when an order is placed.
          // Snapshot after getMarks has populated the shared mark map so the curve and headline
          // value the same positions at the same prices.
          useApp.getState().recordPortfolioSnapshot();
          setPriced((n) => n + 1);
        })
        .catch(() => undefined);
    };
    load();

    /*
     * KEEP IT CURRENT ACROSS DAYS, which a mount-only effect does not.
     *
     * Tab screens stay mounted, so the fetch above runs ONCE per app launch. Someone who leaves
     * the app open overnight -- or simply across a session close -- would keep seeing the marks
     * from whenever they first opened it, with the "Previous close" caption on the stock screen
     * quietly aging. That is the same failure this whole lane exists to remove: a number that
     * looks current and is not.
     *
     * Refetching on FOREGROUND rather than on a timer is deliberate. A timer fires while the app
     * is backgrounded and spends the rate limit on a screen nobody is looking at; returning to
     * the app is the moment a stale price actually starts misleading someone.
     *
     * Thirty minutes is the floor between fetches. The data is a daily close, so anything shorter
     * spends a request against a five-per-minute ceiling to receive the identical number -- and
     * that ceiling is shared with the logo and chart calls this app already starves.
     */
    const MIN_GAP_MS = 30 * 60_000;
    const sub = AppState.addEventListener('change', (next) => {
      if (next !== 'active') return;
      if (Date.now() - lastPricedAt.current < MIN_GAP_MS) return;
      load();
    });
    return () => {
      cancelled = true;
      sub.remove();
    };
    // Mount-only by design: `load` closes over nothing that changes, and the AppState listener is
    // what keeps it current. Re-running on holdings changes would spend the limit re-fetching a
    // market-wide snapshot to price one new row it already contains.
  }, []);
  /*
   * EVERY STOCK YOU DO NOT ALREADY HAVE, in table order. No ranking, no scoring, no curation — which
   * is why the section is no longer headed "Suggested". A finance app aimed at 18-25s labelling an
   * unranked list "Suggested" implies a recommendation it is not making and cannot back (§0.4), and
   * is the kind of implied advice a reviewer is entitled to ask about. If real suggestion logic ever
   * ships, the label can earn its old name back — this is the line that would have to change first.
   */
  // Nothing bought yet, stock or contract: there is no line to draw, so Atlas opens the page.
  const fresh = held.length === 0 && derivatives.length === 0 && Math.abs(total - cash) < 0.005 && history < 2;
  const suggestions = ALL_SYMS.filter((s) => !held.includes(s) && !watchlist.includes(s));
  // The change figure now lives ENTIRELY in PortfolioChart, where it is range-aware. The card used
  // to print its own static "since you started" line directly above the chart's range line — the
  // same fact stated twice, disagreeing about scope. One component owns it.

  // New users see what to buy first; once you hold something, the list drops below the context.
  const stockList = (
        <RiseIn delay={held.length > 0 ? 170 : 120}>
          <ThemedText type="heading" style={styles.sectionLabel}>
            {watch.length > 0 ? 'Watchlist' : held.length > 0 ? 'More stocks' : 'Pick your first stock'}
          </ThemedText>
          <Panel>
            {/*
              * LIVE, NOT THE STATIC STRING. This rendered `STOCKS[sym].price` -- the hardcoded
              * string from stocks.ts -- and `STOCKS[sym].chg` beside it, so no amount of live
              * pricing could ever reach these rows. Caught on device: after the marks fetch
              * shipped, the positions above were live while the watchlist still read
              * "NVIDIA, NVDA, $1,184.00" against a real close of $217.56, and
              * "Alphabet, GOOGL, $182.11" against $344.72.
              *
              * `priceOf` falls back to the same static number when no mark has arrived, so the
              * cold-start frame is unchanged; it simply stops being the ONLY thing this row can
              * ever show. The change percent falls back the same way.
              */}
            {(watch.length > 0 ? watch : suggestions).map((sym, i, arr) => (
              <Row
                key={sym}
                sym={sym}
                sub={sym}
                right={money(priceOf(sym))}
                change={changeOf(sym) ?? null}
                last={i === arr.length - 1}
              />
            ))}
          </Panel>
        </RiseIn>
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground glow={false} starCount={35} />
      <RevealScrollView scrollY={scrollY} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <RiseIn>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <ThemedText type="title" style={{ fontSize: FontSize.titleSm }}>Trade</ThemedText>
            </View>
            <SpringPressable
              onPress={() => router.push('/search')}
              accessibilityRole="button"
              accessibilityLabel="Search stocks"
            >
              <View style={[styles.round, { backgroundColor: theme.card }]}>
                <UIcon name="search" size={19} color={theme.mutedForeground} />
              </View>
            </SpringPressable>
            <ProfileButton />
          </View>
        </RiseIn>

        {/* Painted on the first frame, no entrance: the total is what this tab is for. */}
        <View>
          <ThemedText type="bodyMedium" themeColor="mutedForeground">Practice portfolio</ThemedText>
          {/* Capped at 1.4: at the largest text sizes "$10,000" would otherwise need more than the
              width of the phone. Plain text, never rolled: the total moves when daily-close marks
              refresh, and a count between two figures shows a price move that never happened
              (AGENTS.md). */}
          <View style={styles.amountRow} accessible accessibilityLabel={money(total)}>
            <ThemedText type="display" maxFontSizeMultiplier={1.4} style={styles.amount}>
              {`$${Math.floor(total).toLocaleString('en-US')}`}
            </ThemedText>
            <ThemedText type="heading" themeColor="mutedForeground" maxFontSizeMultiplier={1.4} style={styles.cents}>
              .{total.toFixed(2).split('.')[1]}
            </ThemedText>
          </View>
          {fresh ? null : <PortfolioChart width={width} />}
          {/* Hidden while all of it is cash: it only repeated the headline. */}
          {Math.abs(total - cash) >= 0.005 && (
            <View style={styles.cashRow}>
              <CleanIcon name="coin" size={26} />
              <ThemedText type="bodyMedium">{money(cash)}</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground">ready to invest</ThemedText>
            </View>
          )}
        </View>
        {fresh && (
          <View style={styles.scene}>
            <AtlasScene id="trade" accent={theme.primary} width={width} expression="happy"
              line="It's practice money. Pick a stock you know!"
              object={<BlockArt name="chart" size={SCENE_OBJECT} />} />
          </View>
        )}
        {held.length === 0 && stockList}

        {/* NEWS STAYS beside the rail below, and they are not the same content: /news with no symbol
            is MARKET-WIDE, while NewsGallery shows articles about your FIRST HOLDING. */}
        <RiseIn delay={110}>
          <View style={styles.actions}>
            {SHORTCUTS.map((a) => (
              <SpringPressable
                key={a.label}
                scaleTo={0.96}
                onPress={() => router.push(a.to)}
                accessibilityRole="button"
                accessibilityLabel={`${a.label}. ${a.sub}`}
                style={[styles.action, { backgroundColor: theme.card }]}
              >
                <CleanIcon name={a.icon} size={34} />
                <View>
                  <ThemedText type="bodyMedium">{a.label}</ThemedText>
                  <ThemedText type="small" themeColor="mutedForeground">{a.sub}</ThemedText>
                </View>
              </SpringPressable>
            ))}
          </View>
        </RiseIn>

        {held.length > 0 && (
          <RiseIn delay={150}>
            <ThemedText type="heading" style={styles.sectionLabel}>Your stocks</ThemedText>
            <Panel>
              {held.map((sym, i) => {
                /*
                 * COST BASIS ON THE ROW. Audit finding (FINDINGS.md, TRADE, 3/4): a position shows
                 * what you PAID, not only what it is worth — Investing.com prints "BUY 100 @
                 * 3,980.51", Seeking Alpha a price column. For a product whose purpose is teaching,
                 * the entry price is the number that makes a percentage mean anything.
                 *
                 * Null for positions opened before costBasis existed. Those show shares only and no
                 * percentage, which is honest: nothing was recorded to compare against.
                 */
                /*
                 * THE BASIS AND THIS PERCENTAGE COME FROM ONE PRICE SOURCE, and that is load-bearing.
                 * `stock/[sym].tsx` used to execute at `live?.price ?? priceOf(sym)` while this row
                 * values the position with `priceOf()`, so a cost basis was booked in one currency
                 * and the gain computed against another — invisible only because /api/market 503s
                 * without the four API keys. Setting POLYGON_API_KEY would have armed it.
                 *
                 * That page now trades at `priceOf()` too, and PHASE 16 (2026-08-13) made `priceOf`
                 * itself live-backed — so valuation and execution went live in the SAME commit, which
                 * is the condition this comment set. Both still read one function.
                 *
                 * WHAT PHASE 16 DOES NOT FIX: a basis BOOKED BEFORE IT LANDED was paid in static
                 * dollars and is now valued in live ones. A seeded NVDA position shows a basis near
                 * $1,184/share against a live mark near $225 — an ~81% loss that never happened.
                 * That is this exact percentage becoming fiction, in the one direction the phase
                 * could not prevent. It is tolerable ONLY because no production or TestFlight build
                 * has ever shipped (§11), so no real user holds a static-price basis. Dev installs
                 * must reset the store rather than trust the number. If a build ever ships before a
                 * migration exists, this needs one.
                 */
                const paid = costBasis[sym];
                const avg = paid !== undefined && paid > 0 && positions[sym] > 0 ? paid / positions[sym] : null;
                const sub = `${shares(positions[sym])} ${positions[sym] === 1 ? 'share' : 'shares'}`;
                return (
                  <Row
                    key={sym}
                    sym={sym}
                    sub={avg === null ? sub : `${sub}, paid ${money(avg)}`}
                    right={money(positions[sym] * priceOf(sym))}
                    change={avg === null || Math.abs((priceOf(sym) - avg) / avg) < 0.0005 ? null : ((priceOf(sym) - avg) / avg) * 100}
                    last={i === held.length - 1}
                  />
                );
              })}
            </Panel>
          </RiseIn>
        )}

        {/* Directly UNDER the stocks on purpose: every idea quotes a number ("NVDA is 71% of your
            portfolio") that the reader can check against the list just above it. */}
        {ideas.length > 0 && !fresh && (
          <RiseIn delay={185}>
            <IdeaTalk ideas={ideas} width={width} />
          </RiseIn>
        )}

        {/* UNIT 10. Below YOUR POSITIONS (harsh re-score 2026-09-28: holdings were pushed under the
            fold by news about them). Renders NOTHING when there are no articles (§0.4). Scoped to
            the first holding when there is one, which is Investing.com's "Related News" variant. */}
        <NewsGallery symbols={held} delay={130} />

        {/*
          * OPEN CONTRACTS. Not a layout question — an ARITHMETIC one. `portfolioValue()` counts open
          * option premium (§22 C100 fixed the chart to agree with it), so a contract is already
          * inside the headline. With one NVDA call open the screen read:
          *
          *     cash $5,666.94 + positions $3,555.28 = $9,222.22   displayed $10,003.28
          *
          * $781.06 — 7.8% of the portfolio — in the total and named nowhere on the screen. A headline
          * its own visible parts contradict is the C100 defect seen from the other side.
          *
          * DAYS IS THE TERM AT PURCHASE, NOT A COUNTDOWN. `openDerivative` records no timestamp, so
          * time remaining is not computable from anything persisted. "30-day" rather than "30 days
          * left", which would be the C109 mistake: true on the first day and wrong ever after. An
          * options desk that cannot say when a contract expires is worth Unit 16's attention.
          */}
        {derivatives.length > 0 && (
          <RiseIn delay={150}>
            <ThemedText type="heading" style={styles.sectionLabel}>Open contracts</ThemedText>
            <Panel>
              {derivatives.map((d, i) => (
                <Row
                  key={d.id}
                  sym={d.sym}
                  /* The term is OMITTED at 0 rather than printed. options.tsx passes
                     `days: picked?.days ?? 0` when the chain has not resolved an expiry, and
                     "0-day" is not a term any contract has — a made-up number on the money screen
                     is the thing this whole section exists to stop. */
                  sub={[d.kind === 'call' ? 'Call' : 'Put', money(d.strike), d.days > 0 ? `${String(d.days)}-day` : '']
                    .filter(Boolean)
                    .join(', ')}
                  right={money(d.premium)}
                  change={null}
                  last={i === derivatives.length - 1}
                />
              ))}
            </Panel>
          </RiseIn>
        )}

        {/* Movers sit BELOW your own holdings and watchlist: what you own is why you opened the
            tab; the market is context. Investing.com leads with movers because it is a market
            tracker — Euphoria is a portfolio you are learning to run. */}
        <Movers />

        {held.length > 0 && stockList}
      </RevealScrollView>
      <CompactTitle title="Trade" scrollY={scrollY} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: BottomTabInset + Spacing.four, gap: Spacing.four },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  amountRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2 },
  amount: { fontSize: 46, lineHeight: 56 },
  cents: { fontSize: FontSize.titleSm },
  cashRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: Spacing.two, marginTop: Spacing.three },
  scene: { marginHorizontal: -Spacing.three, marginVertical: -Spacing.two },
  talk: { gap: Spacing.three },
  talkRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'flex-end', gap: Spacing.three },
  talkBubble: { flex: 1, alignItems: 'flex-end' },
  another: { minHeight: 44, alignItems: 'center', justifyContent: 'center', marginTop: -Spacing.two },
  disclaimer: { textAlign: 'center' },
  sectionLabel: { marginBottom: Spacing.two + Spacing.one },
  actions: { flexDirection: 'row', gap: Spacing.two + Spacing.one },
  action: { flex: 1, borderRadius: Radius.xl, padding: Spacing.three, gap: Spacing.two + Spacing.one },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two + 4, paddingVertical: Spacing.three },
  rowWords: { flex: 1 },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});

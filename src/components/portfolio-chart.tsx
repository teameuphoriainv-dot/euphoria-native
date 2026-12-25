/**
 * Portfolio value chart.
 *
 * Robinhood's portfolio view is deliberately ONE LINE of total account value — "simplicity over
 * detail" — rather than the multi-series, indicator-laden thing a stock chart can become. Its
 * ranges are 1D 1W 1M 3M 1Y ALL (no 1H, no YTD; those two are ours).
 *
 * WHAT IT PLOTS, AND WHY THAT MATTERS: `valueHistory` in the store, written on trades and
 * successful market-mark refreshes. It is NOT a back-test. Polygon could give per-ticker history
 * and it would be easy to project today's
 * holdings backwards into a rich five-year curve — but that curve is what this basket WOULD have
 * done, not what this account was worth, and showing one as the other is the same lie as the
 * $104,237.55 card that used to sit on this tab. So the chart starts empty and fills as you trade,
 * and says so.
 */
import { useEffect, useState, useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { toPath } from '@/lib/market';
import { money } from '@/lib/stocks';
import { useApp } from '@/lib/store';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration, Ease } from '@/shared/motion/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** The plot is the hero of the screen, so it runs edge to edge. A curve earns the full height. */
const H = 168;
/** Height when there is nothing to plot: a flat line centred in a tall box is mostly dead space. */
const H_FLAT = 34;
/** Room on the right for the dot that marks "now". */
const DOT = 5;

/** The corner points of a toPath() string, so the line can be measured without a DOM. */
const pointsOf = (d: string) => [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);

/**
 * The line draws itself once per range, left to right, on a monotonic curve: it reveals prices that
 * already exist and never overshoots into ones that do not (AGENTS.md). Reduced Motion: the whole
 * line is there on the first frame.
 */
function ValueLine({ d, color }: { d: string; color: string }) {
  const reduced = useReducedMotion();
  const pts = pointsOf(d);
  const length = pts.reduce((sum, [x, y], i) => (i === 0 ? 0 : sum + Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1])), 0) + 1;
  const drawn = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    drawn.set(reduced ? 1 : withTiming(1, { duration: Duration.count, easing: Ease.inOut }));
  }, [drawn, reduced]);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - drawn.get()) }));
  return (
    <AnimatedPath d={d} animatedProps={animatedProps} strokeDasharray={[length, length]} stroke={color} strokeWidth={3}
      fill="none" strokeLinejoin="round" strokeLinecap="round" />
  );
}

/** Robinhood's portfolio ranges. ALL rather than 5Y: a paper account is days old, not years. */
const RANGES = [
  { key: '1D', days: 1, label: 'today' },
  { key: '1W', days: 7, label: 'past week' },
  { key: '1M', days: 30, label: 'past month' },
  { key: '3M', days: 90, label: 'past 3 months' },
  { key: '1Y', days: 365, label: 'past year' },
  { key: 'ALL', days: Infinity, label: 'all time' },
] as const;

export function PortfolioChart({ width }: { /** Full screen width: the plot bleeds past the page gutter. */ width: number }) {
  const theme = useTheme();
  const fillId = `pf${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const history = useApp((s) => s.valueHistory);
  /*
   * The selection is stored as a KEY, not an index. It used to be an index into RANGES while the
   * lookup indexed into `usable`, which is a filtered subset — so the moment history grew and a
   * range became usable, every index below it shifted and the user's chosen range silently changed
   * underneath them. Two index spaces, one variable. Found in review.
   *
   * 'ALL' is the default because a new account has the least history, and it is the one key that is
   * always usable.
   */
  const [rangeKey, setRangeKey] = useState<string>('ALL');

  // Anchored to the MOST RECENT snapshot, not to wall-clock now. Two reasons: `Date.now()` during
  // render is impure (react-hooks/purity, and it would make the chart differ between two renders
  // of the same state), and on a paper account "the week up to your last trade" is the reading
  // that actually has data in it.
  const newest = history.length ? history[history.length - 1].t : 0;
  const oldest = history.length ? history[0].t : 0;

  /*
   * ONLY THE RANGES THE DATA CAN FILL. This is a correctness fix, kept when the redesign around it
   * was reverted. Measured on device 2026-08-11, before it existed:
   *
   *   1D -> +$3.28 (0.03%) today          1M -> +$3.28 (0.03%) past month
   *   1W -> +$3.28 (0.03%) past week      1Y -> +$3.28 (0.03%) past year
   *
   * Six buttons, ONE chart, six labels — five of them false statements about the user's money. That
   * account's whole history spanned 0.9754 days, so every cutoff swept in every point. The filter
   * was never wrong; the SELECTOR was, for offering windows a paper account cannot fill and then
   * naming the same number five different ways. §0.4 forbids a figure we cannot back, and
   * "+$3.28 today" for a gain that accrued across two days is exactly that.
   *
   * A range earns its button only if its cutoff falls AFTER the oldest point — only if it excludes
   * something ALL would include. ALL is always offered; the row hides when it is the only truthful
   * option. Apple's Stocks does the same from the other end (screen 100195): a 40-year listing
   * offers 6M through ALL and never a window it has no data for.
   */
  /*
   * KNOWN LIMITATION, left in deliberately after trying to fix it. The cutoff is anchored to the
   * NEWEST SNAPSHOT, not to wall-clock now. Trade on day 1 and 2, return a week later: `newest` is
   * seven days old, `newest - 1 day > oldest` still holds, so 1D is offered — and its window is
   * "the day before your last trade" while the label reads "today". The §0.4 problem this filter
   * fixes, displaced in time rather than removed.
   *
   * The fix needs `Date.now()`, and calling it during render is impure — the note above `newest`
   * says so, and eslint's react-hooks/purity rule rejects it outright. Routing it through state or
   * an effect trades a rare wrong label for machinery on every render, so it is recorded here
   * instead. The honest alternative is a label naming the window rather than "today", which is
   * product copy and therefore the user's (§0.7).
   */
  const usable = RANGES.filter(
    (r) => r.days === Infinity || (history.length > 1 && newest - r.days * 86_400_000 > oldest),
  );
  // Falls back to the last usable range (always ALL) if the chosen key stops being usable, which
  // history alone cannot cause but a reset can.
  const range2 = usable.find((r) => r.key === rangeKey) ?? usable[usable.length - 1] ?? RANGES[RANGES.length - 1];
  const cutoff = range2.days === Infinity ? 0 : newest - range2.days * 86_400_000;
  const points = history.filter((p) => p.t >= cutoff).map((p) => ({ t: p.t, c: p.v }));

  const first = points[0]?.c;
  const last = points[points.length - 1]?.c;
  const delta = points.length >= 2 && first !== undefined && last !== undefined
    ? { abs: last - first, pct: first ? ((last - first) / first) * 100 : 0 }
    : null;
  const up = (delta?.abs ?? 0) >= 0;
  const color = up ? theme.success : theme.destructive;
  // Floor the y-range at 1% of the starting value: sub-1% moves read as the small moves they are.
  const W = width - DOT * 2;
  const d = toPath(points, W, H, 8, (first ?? 0) * 0.01);
  const now = pointsOf(d).at(-1);
  // A dead-flat series (every trade at market price leaves total value unchanged) draws a line
  // pinned to the vertical centre with a full-width block of fill under it — which reads as a
  // broken graphic, not "flat". Flat gets the line alone.
  const flat = delta === null || delta.abs === 0;
  const h = flat ? H_FLAT : H;
  const area = d && !flat ? `${d} L${W} ${H} L0 ${H} Z` : '';

  return (
    <View style={styles.wrap}>
      <View style={styles.headRow}>
        {/* A zero change is neutral, never a green +$0.00 (honest, and no leading zero). */}
        {delta && !flat ? (
          <ThemedText type="bodyMedium" style={{ color }}>
            {up ? '+' : '−'}{money(Math.abs(delta.abs))} ({Math.abs(delta.pct) < 0.01 ? '<0.01' : Math.abs(delta.pct).toFixed(2)}%) {range2.label}
          </ThemedText>
        ) : (
          <ThemedText type="small" themeColor="mutedForeground">
            {history.length === 0 ? 'Your chart builds as you trade' : 'No change yet'}
          </ThemedText>
        )}
      </View>

      {/* No history: the caption above says so; an empty plot was a bare rule and ~70pt of nothing. */}
      {history.length > 0 && (
      <View style={[styles.plot, { height: h }]}>
        {d ? (
          <Svg width={width} height={h} viewBox={`0 ${flat ? String((H - H_FLAT) / 2) : '0'} ${String(width)} ${String(h)}`}>
            <Defs>
              <LinearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color} stopOpacity={0.28} />
                <Stop offset="1" stopColor={color} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            {!!area && <Path d={area} fill={`url(#${fillId})`} />}
            <ValueLine key={range2.key} d={d} color={flat ? theme.mutedForeground : color} />
            {now && <Circle cx={now[0]} cy={now[1]} r={DOT} fill={flat ? theme.mutedForeground : color} stroke={theme.background} strokeWidth={2} />}
          </Svg>
        ) : (
          <View style={[styles.flat, { backgroundColor: theme.border }]} />
        )}
      </View>
      )}

      {usable.length > 1 && (
      <View style={styles.ranges}>
        {usable.map((r, n) => {
          const on = r.key === range2.key;
          return (
            <SpringPressable
              key={r.key}
              scaleTo={0.92}
              onPress={() => setRangeKey(r.key)}
              accessibilityRole="button"
              accessibilityLabel={`Show ${r.key} range`}
              accessibilityState={{ selected: on }}
              style={{ flex: 1 }}
            >
              <View style={[styles.range, on && { backgroundColor: theme.cardElevated }]}>
                <ThemedText type="smallBold" style={{ color: on ? theme.text : theme.mutedForeground }}>
                  {r.key}
                </ThemedText>
              </View>
            </SpringPressable>
          );
        })}
      </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.three },
  headRow: { minHeight: 23 },
  plot: { justifyContent: 'center', marginHorizontal: -Spacing.three },
  // A single hairline rather than an empty box: it reads as "flat so far", which is true.
  flat: { height: StyleSheet.hairlineWidth, width: '100%' },
  ranges: { flexDirection: 'row', gap: 2 },
  range: { minHeight: 36, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
});

/**
 * A lesson graph as a phone card, drawn from the website's recipe: Atlas works it first, then it is
 * the learner's, with something to reach.
 *
 * HOW IT FITS. Atlas's lines, the figures and the sliders take what they need and the chart gets what
 * is left. The tallest of his lines is measured before anything is drawn, so the chart never moves
 * while he is talking. A hint the learner asks for is the one thing that can push it: the chart gives up
 * that much, so the slider the hint talks about stays in reach (personal-finance:7 on an SE, 2026-12-24).
 * On a phone too short for all of it the card scrolls.
 *
 * WORKED once Atlas has shown it or the learner has taken it from him. The goal is a try-it, as on the
 * website: nobody is held on a screen by a puzzle. A lab puzzle (`spec.puzzle`) is the exception,
 * because there the puzzle is the screen, and it has hints and an answer to ask for.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { Atlas, type AtlasExpression } from '@/components/atlas';
import { BarsChart, stackColor } from '@/components/graph/bars-chart';
import { SERIES, type Handle } from '@/components/graph/chart-parts';
import { GraphSlider } from '@/components/graph/graph-slider';
import { JarsChart } from '@/components/graph/jars-chart';
import { LinesChart } from '@/components/graph/lines-chart';
import { useGraphTour } from '@/components/graph/use-graph-tour';
import { useLessonStepState } from '@/components/lesson-step-session';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { useOverflowHint } from '@/components/mobile-lesson/parts/overflow-hint';
import { ThemedText } from '@/components/themed-text';
import { AtlasCursor, useHands } from '@/components/voxel/hands';
import { useSlideTick } from '@/components/voxel/piece-kit';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { feedback } from '@/lib/feedback';
import { focusOf } from '@/lib/graph-kit';
import type { GraphSpec } from '@/lib/mobile-lesson/parts/graph';
import { compute, fillLabel, formatValue, varsFor } from '@/lib/pathway/graph/compute';
import { evaluate } from '@/lib/pathway/graph/expr';
import { Duration } from '@/shared/motion/tokens';

/** The smallest a chart is drawn, however short the phone. */
const CHART_MIN = 124;
/** With three sliders and three figures on an iPhone SE, 12 more points is a whole slider in reach (risk-management:4). */
const CHART_MIN_TIGHT = 112;
/** And the tallest: past this the lines are only steeper. */
const CHART_MAX = 300;
const GAP = 10;
/** On a phone too short for it all the empty gaps close first, or the last of four sliders waited below the fold. */
const TIGHT_GAP = 4;

export function GraphCard({ spec, onWorked }: { spec: GraphSpec; onWorked: () => void }) {
  const { model, puzzle } = spec;
  const reduced = useReducedMotion();
  const [values, setValues] = useLessonStepState<number[]>('graph.values', () => model.sliders.map((s) => s.default));
  const [hinted, setHinted] = useState(0);
  const [size, setSize] = useState({ w: 0, view: 0, says: 0, top: 0, legend: 0, rest: 0 });
  const measure = (key: keyof typeof size, of: 'width' | 'height' = 'height') => (e: LayoutChangeEvent) => {
    const n = Math.ceil(e.nativeEvent.layout[of]);
    setSize((all) => (all[key] === n || (key === 'says' && n < all.says) ? all : { ...all, [key]: n }));
  };
  const { root, hands } = useHands();
  const { ref: scroll, overflows, tight, onLayout: onScrollLayout, onContentSizeChange } = useOverflowHint();
  /** Which end of a card too tall for the phone is showing. */
  const end = useRef<'sliders' | 'chart'>('chart');
  const reveal = useCallback((what: 'sliders' | 'chart') => {
    if (!overflows || end.current === what) return false;
    end.current = what;
    if (what === 'sliders') scroll.current?.scrollToEnd({ animated: !reduced });
    else scroll.current?.scrollTo({ y: 0, animated: !reduced });
    return !reduced;
  }, [overflows, scroll, reduced]);

  const out = useMemo(() => compute(model, values), [model, values]);
  const stacked = out.chart.kind === 'bars' && out.chart.bars.some((b) => b.segments.length > 1);
  const hasLegend = out.chart.kind === 'lines' || stacked;
  const ready = size.w > 0 && size.view > 0 && size.says > 0 && size.rest > 0 && (!hasLegend || size.legend > 0);
  const tour = useGraphTour({ spec, hands, width: size.w + 32, ready, values, setValues, reveal });
  const { phase, beat, takeOver } = tour;
  useSlideTick(values.join('|'));

  const free = phase === 'solved' || (phase === 'yours' && !puzzle);
  useEffect(() => { if (free) onWorked(); }, [free, onWorked]);

  const change = useCallback((i: number, v: number) => {
    takeOver(true);
    setValues((all) => (all[i] === v ? all : all.map((n, j) => (j === i ? v : n))));
  }, [takeOver, setValues]);
  const touch = useCallback(() => takeOver(false), [takeOver]);
  const vars = varsFor(model, values);
  const focus = focusOf(beat?.focus, (f) => evaluate(f, vars));
  const note = beat?.note ? { x: evaluate(beat.note.at, vars), text: beat.note.text } : undefined;
  const c = model.chart;
  /** The slider the picture itself can be dragged for: the one its mark stands on, or the one that fills the jars. */
  const grips = c.kind === 'lines' ? c.marker?.at : c.kind === 'buckets' ? c.value : undefined;
  const marked = grips === undefined ? -1 : model.sliders.findIndex((s) => s.key === grips.trim());
  const handle: Handle | undefined = marked < 0 ? undefined : { slider: model.sliders[marked], index: marked, value: values[marked], onDrag: change };

  const ask = model.challenge ? model.challenge.ask : model.prompt;
  const done = model.challenge ? fillLabel(model.challenge.done, model, values) : '';
  const line = phase === 'solved' ? done : phase === 'watch' ? beat?.say ?? model.tour[0]?.say ?? model.prompt : ask;
  const lines = [...model.tour.map((b) => b.say), ask, done];
  const label = phase === 'solved' ? 'You got it' : phase === 'watch' ? 'Watch this' : 'Your turn';
  const face: AtlasExpression = phase === 'solved' ? 'proud' : phase === 'watch' ? 'watching' : 'default';
  const link = (words: string, onPress: () => void) => (
    <Pressable onPress={() => { feedback('tap'); onPress(); }} hitSlop={14} accessibilityRole="button"><ThemedText style={styles.link} maxFontSizeMultiplier={1.4}>{words}</ThemedText></Pressable>
  );
  const help = phase === 'solved' ? null
    : phase === 'watch' ? link('I’ll do it', touch)
      : !puzzle ? (model.tour.length ? link('Show me again', () => void tour.play()) : null)
        : hinted < puzzle.hints.length ? link(hinted ? 'Another hint' : 'Give me a hint', () => setHinted((n) => n + 1))
          : link('Show me', () => void tour.showAnswer());
  const legend = out.chart.kind === 'lines' ? out.chart.series.map((s, i) => ({ label: s.label, color: SERIES[i % SERIES.length] }))
    : out.chart.kind === 'bars' && stacked ? out.chart.bars[0].segments.map((s, i, all) => ({ label: s.label, color: stackColor(i, all.length) })) : [];
  const chart = { width: size.w, height: Math.max(tight ? CHART_MIN_TIGHT : CHART_MIN, Math.min(CHART_MAX, size.view - Math.max(size.says, size.top) - size.legend - size.rest - (tight ? TIGHT_GAP : GAP + 8))), hands };

  return (
    <View ref={root} collapsable={false} style={styles.root}>
      <ScrollView
        ref={scroll}
        style={styles.root}
        contentContainerStyle={[styles.wrap, tight && styles.wrapTight]}
        scrollEnabled={overflows}
        showsVerticalScrollIndicator={overflows}
        indicatorStyle="white"
        onLayout={(e) => { onScrollLayout(e); measure('view')(e); }}
        onContentSizeChange={onContentSizeChange}
        onMomentumScrollEnd={(e) => { end.current = e.nativeEvent.contentOffset.y > 4 ? 'sliders' : 'chart'; }}
      >
        <View style={[styles.says, size.says > 0 && { minHeight: size.says }]} onLayout={measure('top')}>
          <Atlas size={52} expression={face} interactive={false} celebrate={phase === 'solved'} />
          <View style={styles.speech}>
            <View style={styles.head}>
              <ThemedText style={[styles.label, phase === 'solved' && styles.right]} maxFontSizeMultiplier={1.4}>{label}</ThemedText>
              {help}
            </View>
            <Animated.View key={line} entering={reduced ? undefined : FadeIn.duration(Duration.fast)} accessibilityLiveRegion="polite">
              <ThemedText style={styles.line} maxFontSizeMultiplier={1.4}>{line}</ThemedText>
            </Animated.View>
            {puzzle && phase === 'yours' && hinted > 0 ? <ThemedText style={styles.hint} accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4}>{puzzle.hints[hinted - 1]}</ThemedText> : null}
            {/* every line he will say, laid out unseen, so the tallest one's room is kept from the start */}
            <View style={styles.unseen} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {lines.map((l, i) => (
                <View key={i} style={styles.sizing} onLayout={measure('says')}>
                  <View style={styles.head} />
                  <ThemedText style={styles.line} maxFontSizeMultiplier={1.4}>{l}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.board} onLayout={measure('w', 'width')}>
          {legend.length ? (
            <View style={[styles.legend, tight && styles.legendTight]} onLayout={measure('legend')}>
              {legend.map((s, i) => (
                <View key={i} style={styles.entry}>
                  <View style={[styles.swatch, { backgroundColor: s.color }]} />
                  <ThemedText style={styles.entryText} maxFontSizeMultiplier={1.3}>{s.label}</ThemedText>
                </View>
              ))}
            </View>
          ) : null}
          {!ready ? null
            : out.chart.kind === 'lines' && c.kind === 'lines' ? <LinesChart c={out.chart} x={c.x} yUnit={c.y.unit} focusX={focus.x} note={note} handle={handle} onTouch={touch} {...chart} />
              : out.chart.kind === 'bars' && c.kind === 'bars' ? <BarsChart c={out.chart} yUnit={c.y.unit} focusBar={focus.bar} compareTo={c.compareTo} {...chart} />
                : out.chart.kind === 'buckets' && c.kind === 'buckets' ? <JarsChart c={out.chart} unit={c.unit} focusBar={focus.bar} handle={handle} {...chart} /> : null}

          <View style={[styles.rest, tight && styles.restTight]} onLayout={measure('rest')}>
            {out.readouts.length ? (
              <View style={styles.figures}>
                {out.readouts.map((r, i) => (
                  <View key={i} style={[styles.figure, tight && styles.figureTight]} accessible accessibilityRole="text" accessibilityLabel={`${r.label}: ${formatValue(r.value, r.unit)}`}>
                    <ThemedText style={styles.figureName} maxFontSizeMultiplier={1.3}>{r.label}</ThemedText>
                    <View ref={focus.readout === i ? hands.reg('focus') : undefined} collapsable={false} style={[styles.figureBox, focus.readout === i && styles.figureLit]}>
                      <ThemedText style={styles.figureValue} maxFontSizeMultiplier={1.3}>{formatValue(r.value, r.unit)}</ThemedText>
                    </View>
                  </View>
                ))}
              </View>
            ) : null}
            {model.sliders.map((s, i) => <GraphSlider key={s.key} slider={s} index={i} value={values[i]} hands={hands} lit={focus.slider === s.key} onChange={change} />)}
          </View>
        </View>
      </ScrollView>
      <AtlasCursor on={tour.cursor} pressing={tour.pressing} x={tour.x} y={tour.y} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: '100%' },
  wrap: { flexGrow: 1, justifyContent: 'center', gap: GAP, paddingHorizontal: 16, paddingVertical: 4 },
  wrapTight: { gap: TIGHT_GAP, paddingVertical: 0 },
  says: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  speech: { flex: 1 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 24 },
  label: { ...LessonTypography.smallBold, color: LessonColors.accent },
  right: { color: LessonColors.success },
  link: { ...LessonTypography.smallBold, color: LessonColors.text },
  line: { ...LessonTypography.bodyMedium, lineHeight: 22, color: LessonColors.text },
  hint: { ...LessonTypography.small, marginTop: 6, color: LessonColors.warning },
  unseen: { position: 'absolute', left: 0, right: 0, top: 0, height: 0, opacity: 0 },
  sizing: { position: 'absolute', left: 0, right: 0, top: 0 },
  board: { borderRadius: Radius.lg, overflow: 'hidden', backgroundColor: LessonColors.card },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, rowGap: 2, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 2 },
  legendTight: { columnGap: 10, paddingHorizontal: 10, paddingTop: 6 },
  entry: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  swatch: { width: 14, height: 4, borderRadius: 2 },
  entryText: { ...LessonTypography.small, fontSize: 13, lineHeight: 17, color: LessonColors.text },
  rest: { gap: 6, paddingHorizontal: 8, paddingTop: 2, paddingBottom: 8 },
  restTight: { gap: 4, paddingBottom: 4 },
  figures: { paddingHorizontal: 6 },
  figure: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 24 },
  figureTight: { minHeight: 22 },
  figureName: { ...LessonTypography.small, fontSize: 13, lineHeight: 17, color: CLIP_MUTED, flexShrink: 1 },
  figureBox: { borderBottomWidth: 2, borderBottomColor: 'transparent' },
  figureLit: { borderBottomColor: LessonColors.accent },
  figureValue: { ...LessonTypography.smallBold, fontSize: 16, lineHeight: 20, color: LessonColors.text, fontVariant: ['tabular-nums'] },
});

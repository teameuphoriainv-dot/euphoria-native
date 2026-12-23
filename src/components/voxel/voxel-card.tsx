/**
 * A voxel piece as a lesson card, run by Atlas.
 *
 * He asks from the top of the card, does the first move himself with his cursor on the real thing,
 * then hands it over. Everything the piece has to say (why that was wrong, a nudge, what it adds up
 * to) comes from the same place, so there is one voice and one place to look. After two slips, or
 * when a nudge is on screen, he offers to do another.
 *
 * WORKED once the piece is solved, which is what unlocks the deck's button.
 *
 * ONE MASCOT PER SCREEN: this card draws Atlas, so VOXEL_DRAWS_ATLAS (spec.ts) hides the lesson's floating one.
 * VOICEOVER skips his demonstration: a move made while someone is still finding their way around the
 * screen would change it under them. Every player works with plain buttons (see each file).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';

import { Atlas, type AtlasExpression } from '@/components/atlas';
import { useLessonStepState } from '@/components/lesson-step-session';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { useOverflowHint } from '@/components/mobile-lesson/parts/overflow-hint';
import { ThemedText } from '@/components/themed-text';
import { AllocatePiece } from '@/components/voxel/allocate-piece';
import { DecidePiece } from '@/components/voxel/decide-piece';
import { AtlasCursor, HeldTile, useAtlasCursor, useHands } from '@/components/voxel/hands';
import { roomFor, TIGHT, type PlayerProps } from '@/components/voxel/piece-kit';
import { ScrubPiece } from '@/components/voxel/scrub-piece';
import { SortPiece } from '@/components/voxel/sort-piece';
import { TogglePiece } from '@/components/voxel/toggle-piece';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { feedback } from '@/lib/feedback';
import * as Haptics from '@/lib/haptics';
import type { Piece, Remark } from '@/lib/voxel/interactive/kit';
import { askFor, isExample, pieceFor, type VoxelSpec } from '@/lib/voxel-native/spec';
import { Duration } from '@/shared/motion/tokens';

type Phase = 'watch' | 'yours' | 'solved';

function Player({ piece, ...rest }: { piece: Piece } & PlayerProps) {
  switch (piece.kind) {
    case 'decide': return <DecidePiece spec={piece} {...rest} />;
    case 'toggle': return <TogglePiece spec={piece} {...rest} />;
    case 'allocate': return <AllocatePiece spec={piece} {...rest} />;
    case 'scrub': return <ScrubPiece spec={piece} {...rest} />;
    default: return <SortPiece spec={piece} {...rest} />;
  }
}

/** Long enough to read the ask before his cursor moves. */
const readingMs = (text: string) => Math.min(4200, 900 + text.split(/\s+/).length * 130);

export function VoxelCard({ spec, onWorked }: { spec: VoxelSpec; onWorked: () => void }) {
  const id = spec.piece;
  const piece = useMemo(() => pieceFor(spec), [spec]);
  const ask = askFor(spec);
  const reduced = useReducedMotion();
  const [phase, setPhase] = useLessonStepState<Phase>(`voxel.${id}.phase`, 'watch');
  const [remark, setRemark] = useState<Remark | null>(null);
  const [misses, setMisses] = useState(0);
  const [width, setWidth] = useState(0);
  /** The height this card has been given, which on a short phone decides how big the picture can be. */
  const [view, setView] = useState(0);
  const { root, hands, held, x, y } = useHands();
  const cursor = useAtlasCursor(hands);
  const { showOne, stop, playing, setDriver } = cursor;
  const { ref: scrollRef, overflows, onLayout: onScrollLayout, onContentSizeChange } = useOverflowHint();

  // He asks, gives them time to read it, then does the first one. Only on a first visit to the card.
  const first = useRef(phase === 'watch');
  const ready = width > 0 && view > 0;
  useEffect(() => {
    if (!ready || !first.current) return;
    first.current = false;
    let live = true;
    let id: ReturnType<typeof setTimeout> | undefined;
    const handOver = () => { if (live) setPhase((p) => (p === 'watch' ? 'yours' : p)); };
    void AccessibilityInfo.isScreenReaderEnabled().then((reader) => {
      if (!live) return;
      if (reader) handOver();
      else id = setTimeout(() => { void showOne(true).then(handOver); }, readingMs(ask));
    });
    return () => { live = false; clearTimeout(id); stop(); };
  }, [ready, ask, setPhase, showOne, stop]);

  /** Silent: every press on the piece runs it, and each of those already has its own buzz. */
  const takeOver = useCallback(() => {
    stop();
    setPhase((p) => (p === 'watch' ? 'yours' : p));
  }, [stop, setPhase]);
  const onSolved = useCallback(() => {
    setPhase((p) => {
      if (p !== 'solved') void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return 'solved';
    });
    onWorked();
  }, [onWorked, setPhase]);
  const onMiss = useCallback(() => {
    setMisses((n) => n + 1);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  }, []);
  const onRemark = useCallback((r: Remark | null) => {
    setRemark(r);
    if (r) AccessibilityInfo.announceForAccessibility(r.text);
  }, []);

  if (!piece) return null;
  const solved = phase === 'solved';
  const tight = view < TIGHT;
  const wrong = !solved && remark?.tone === 'bad';
  const line = remark?.text ?? ask;
  const label = solved ? 'You got it' : wrong ? 'Not quite' : phase === 'yours' && !playing ? 'Your turn' : 'Watch me do one';
  const face: AtlasExpression = solved ? 'proud' : wrong ? 'oops' : playing ? 'watching' : 'default';
  const canHelp = phase === 'yours' && !playing && (misses >= 2 || remark?.tone === 'plain');

  return (
    <View ref={root} collapsable={false} style={styles.root}>
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={[styles.wrap, tight && styles.wrapTight]}
        scrollEnabled={overflows}
        showsVerticalScrollIndicator={overflows}
        indicatorStyle="white"
        onLayout={(e) => { onScrollLayout(e); setView(Math.floor(e.nativeEvent.layout.height)); }}
        onContentSizeChange={onContentSizeChange}
      >
        <View style={styles.says}>
          <Atlas size={52} expression={face} interactive={false} celebrate={solved} />
          <View style={styles.speech}>
            <View style={styles.head}>
              <ThemedText style={[styles.label, solved && styles.right, wrong && styles.wrong]} maxFontSizeMultiplier={1.4}>{label}</ThemedText>
              {phase === 'watch' ? (
                <Pressable onPress={() => { feedback('tap'); takeOver(); }} hitSlop={14} accessibilityRole="button"><ThemedText style={styles.link} maxFontSizeMultiplier={1.4}>I’ll do it</ThemedText></Pressable>
              ) : canHelp ? (
                <Pressable onPress={() => { feedback('tap'); void showOne(false); }} hitSlop={14} accessibilityRole="button"><ThemedText style={styles.link} maxFontSizeMultiplier={1.4}>Show me one</ThemedText></Pressable>
              ) : null}
            </View>
            <Animated.View key={line} entering={reduced ? undefined : FadeIn.duration(Duration.fast)} style={tight ? styles.lineTight : styles.lineBox}>
              <ThemedText style={styles.line} maxFontSizeMultiplier={1.4}>{line}</ThemedText>
            </Animated.View>
          </View>
        </View>

        <View onLayout={(e) => setWidth(Math.floor(e.nativeEvent.layout.width))} onTouchStart={playing ? takeOver : undefined}>
          {ready ? <Player piece={piece} hands={hands} setDriver={setDriver} width={width} room={roomFor(piece, view, isExample(spec))} tight={tight} onSolved={onSolved} onRemark={onRemark} onMiss={onMiss} onTouch={takeOver} /> : null}
        </View>
        {isExample(spec) ? <ThemedText style={styles.example} maxFontSizeMultiplier={1.4}>Example numbers</ThemedText> : null}
      </ScrollView>
      <HeldTile held={held} x={x} y={y} />
      <AtlasCursor on={playing} pressing={cursor.pressing} x={cursor.x} y={cursor.y} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: '100%' },
  scroll: { flex: 1 },
  wrap: { flexGrow: 1, justifyContent: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 6 },
  wrapTight: { gap: 8 },
  says: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  speech: { flex: 1 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 24 },
  label: { ...LessonTypography.smallBold, color: LessonColors.accent },
  right: { color: LessonColors.success },
  wrong: { color: LessonColors.destructive },
  link: { ...LessonTypography.smallBold, color: LessonColors.text },
  // three lines are kept whether or not they are used, so the picture does not move while it is being dragged on
  lineBox: { minHeight: 66 },
  lineTight: { minHeight: 44 },
  line: { ...LessonTypography.bodyMedium, lineHeight: 22, color: LessonColors.text },
  example: { ...LessonTypography.small, fontSize: 12, lineHeight: 16, color: CLIP_MUTED, textAlign: 'center' },
});

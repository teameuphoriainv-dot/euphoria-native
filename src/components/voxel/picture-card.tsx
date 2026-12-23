/**
 * One beat of a film: a voxel scene with a line under it. The scene moves from where the last beat left
 * it to where this one is, so a run of these reads as one picture carrying on.
 */
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { VoxelStage } from '@/components/voxel/voxel-stage';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import type { MobileCard } from '@/lib/mobile-lesson/types';
import { sceneById } from '@/lib/voxel/sceneById';

/** Seconds before the scene starts moving, and how long it takes. */
const WAIT = 0.45, MOVE = 1.1;

export function PictureCard({ card }: { card: Extract<MobileCard, { kind: 'picture' }> }) {
  const reduced = useReducedMotion();
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [words, setWords] = useState(0);
  const found = useMemo(() => sceneById(card.demo), [card.demo]);
  const { p, from = p } = card;
  const scene = useCallback((t: number) => {
    const k = reduced ? 1 : Math.max(0, Math.min(1, (t - WAIT) / MOVE));
    return found!.scene(t, from + (p - from) * (0.5 - 0.5 * Math.cos(Math.PI * k)));
  }, [found, from, p, reduced]);
  // the picture gives way to the words, never the other way round
  const width = found && box.w && words ? Math.min(box.w, ((box.h - words - 16) * found.size[0]) / found.size[1]) : 0;
  return (
    <View style={styles.root} onLayout={(e) => { const { width: w, height: h } = e.nativeEvent.layout; setBox({ w: w - 32, h }); }}>
      {found && width > 0 ? <View style={styles.stage}><VoxelStage scene={scene} size={found.size} width={width} label={card.caption} /></View> : null}
      <View style={styles.words} onLayout={(e) => setWords(Math.ceil(e.nativeEvent.layout.height))}>
        {card.title ? <ThemedText style={styles.title}>{card.title}</ThemedText> : null}
        <ThemedText style={styles.caption}>{card.caption}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 16 },
  stage: { borderRadius: Radius.lg, overflow: 'hidden', backgroundColor: LessonColors.card },
  words: { alignSelf: 'stretch', gap: 6, paddingHorizontal: 8 },
  title: { ...LessonTypography.title, color: LessonColors.text, textAlign: 'center' },
  caption: { ...LessonTypography.body, color: LessonColors.text, textAlign: 'center' },
});

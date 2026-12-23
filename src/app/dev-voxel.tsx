/**
 * /dev-voxel: every voxel scene, one at a time, with what it costs to draw.
 *
 * __DEV__ only, unreachable from any nav. Open with:
 *   xcrun simctl openurl $U "euphorianative://dev-voxel?id=budget-jars"
 * and `?play=budget-jars` shows that piece as the lesson card it becomes, in a real deck.
 * `?finish=1` plays the end of a lesson; change the number to play it again.
 */
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CardDeck } from '@/components/mobile-lesson/card-deck';
import { LessonComplete } from '@/components/lesson-complete';
import { ThemedText } from '@/components/themed-text';
import { VoxelStage, voxelStats } from '@/components/voxel/voxel-stage';
import { LessonColors } from '@/constants/lesson-design';
import { sceneById } from '@/lib/voxel/sceneById';

export default function DevVoxel() {
  const { id = 'budget-jars', p, n = '1', play, finish } = useLocalSearchParams<{ id?: string; p?: string; n?: string; play?: string; finish?: string }>();
  const { width } = useWindowDimensions();
  const [line, setLine] = useState('');
  const scenes = useMemo(() => id.split(',').slice(0, 6).flatMap((x) => { const s = sceneById(x); return s ? [{ id: x, ...s }] : []; }), [id]);

  useEffect(() => {
    const every = setInterval(() => {
      const { scene, grid, draw, drawn, skipped } = voxelStats;
      const ticks = drawn + skipped;
      const text = `ticks ${ticks / 2}/s drawn ${drawn / 2}/s scene ${(scene / Math.max(1, ticks)).toFixed(1)} grid ${(grid / Math.max(1, ticks)).toFixed(1)} draw ${(draw / Math.max(1, drawn)).toFixed(1)} ms`;
      setLine(text);
      console.log(`[voxel] ${id} ${text}`);
      Object.assign(voxelStats, { scene: 0, grid: 0, draw: 0, drawn: 0, skipped: 0 });
    }, 2000);
    return () => clearInterval(every);
  }, [id]);

  if (!__DEV__) return null;
  if (finish) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: LessonColors.background }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 96 }}>
          <LessonComplete key={finish} lessonTitle="Budgets" xp={30} coins={10} streakDays={4} stats="92% accuracy · Best combo 7" />
        </ScrollView>
      </SafeAreaView>
    );
  }
  if (play) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: LessonColors.background, paddingTop: 56 }}>
        <CardDeck
          key={play}
          deck={{ type: 'mobileDeck', sourceType: 'native', sourceId: `dev:${play}`, label: 'Try it', title: play, cards: [{ kind: 'interactive', spec: { kind: 'voxel', piece: play } }] }}
          onComplete={() => console.log(`[voxel] ${play} finished`)}
        />
      </SafeAreaView>
    );
  }
  const at = Number(p ?? 2);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: LessonColors.background }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <ThemedText type="small">{line || 'measuring'}</ThemedText>
        {scenes.map((s) => (
          <View key={s.id} style={{ borderRadius: 16, backgroundColor: LessonColors.card, overflow: 'hidden' }}>
            <VoxelStage scene={(t) => s.scene(t, at)} size={s.size} width={(width - 32) / Number(n)} label={s.id} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

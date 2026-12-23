/**
 * Sort: drag each tile onto the side of the picture it belongs on. Right, it drops into the scene;
 * wrong, it goes back to the tray and Atlas says why.
 *
 * EVERY DRAG HAS A TAP (CONSTITUTION 5.10): tap a tile to pick it up, and each side becomes a button
 * that takes it. VoiceOver works the piece that way.
 */
import { useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import { useLessonStepState } from '@/components/lesson-step-session';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { ThemedText } from '@/components/themed-text';
import { columnAt, Figures, PieceStage, said, useAges, useEasedScene, usePlayer, type PlayerProps } from '@/components/voxel/piece-kit';
import type { Point } from '@/components/voxel/hands';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import type { Placed, Remark, SortItem, SortSpec } from '@/lib/voxel/interactive/kit';
import { SpringPressable } from '@/shared/motion/spring-pressable';

const NONE: string[] = [];

export function SortPiece({ spec, ...player }: { spec: SortSpec } & PlayerProps) {
  const { hands, width } = player;
  const [placed, setPlaced] = useLessonStepState<string[]>(`voxel.${spec.id}.placed`, NONE);
  const [flying, setFlying] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [miss, setMiss] = useState<{ id: string; k: number } | null>(null);
  const { mark, age } = useAges();

  const byZone: Record<string, SortItem[]> = Object.fromEntries(spec.zones.map((z) => [z.id, []]));
  for (const id of placed) {
    const item = spec.items.find((i) => i.id === id);
    if (item) byZone[item.zone].push(item);
  }
  const done = placed.length === spec.items.length;
  const scene = useEasedScene((t, ctx) => {
    const aged: Record<string, Placed[]> = {};
    for (const [zone, items] of Object.entries(byZone)) aged[zone] = items.map((item) => ({ item, age: age(item.id) }));
    return spec.scene(t, aged, ctx);
  }, done);

  const place = (id: string) => {
    mark(id);
    setPlaced((p) => (p.includes(id) ? p : [...p, id]));
    setMiss(null);
  };
  /** Put a tile somewhere, by drag or by tap. */
  const attempt = (item: SortItem, zone: string) => {
    setHeld(null);
    if (zone === item.zone) place(item.id);
    else { setMiss({ id: item.id, k: Date.now() }); player.onMiss(); }
  };
  const zoneAt = (p: Point) => { const i = columnAt(hands, p, spec.zones.length); return i === null ? null : spec.zones[i].id; };
  const fly = (item: SortItem, p: Point) => { hands.carry(p); setOver(zoneAt(p)); if (flying !== item.id) { hands.pick(item.label, item.detail); setFlying(item.id); } };
  const land = () => { hands.letGo(); setFlying(null); setOver(null); };

  const heldItem = spec.items.find((i) => i.id === held);
  const missed = spec.items.find((i) => i.id === miss?.id);
  const remark: Remark | null = missed && miss ? { tone: 'bad', text: missed.why, k: miss.k } : done && spec.done ? { tone: 'good', text: spec.done(byZone), k: 'done' } : null;
  usePlayer(player, done, remark, () => {
    const item = spec.items.find((i) => !placed.includes(i.id));
    if (!item) return null;
    return {
      from: `tile:${item.id}`, to: `zone:${item.zone}`, at: [0.5, 0.55],
      carry: (_k, p) => fly(item, p),
      drop: () => { land(); place(item.id); },
      cancel: land,
    };
  });

  const tray = spec.items.filter((i) => !placed.includes(i.id));
  return (
    <View style={styles.wrap}>
      <PieceStage
        id={spec.id} hands={hands} scene={scene} size={spec.size} width={width} room={player.room} stamp={placed.join()} lit={over}
        label={`${said(spec.title)} ${placed.length} of ${spec.items.length} sorted.`}
        zones={spec.zones.map((z) => ({ ...z, value: spec.zoneValue ? spec.zoneValue(byZone[z.id], z) ?? '' : undefined }))}
        onZone={heldItem ? (z) => attempt(heldItem, z) : undefined}
        zoneAsk={heldItem ? `Put ${heldItem.label} in` : undefined}
      />
      <Figures rows={spec.summary?.(byZone)} />
      <View style={styles.tray}>
        {tray.map((item) => {
          const pan = Gesture.Pan().runOnJS(true).minDistance(6)
            .onStart(() => { player.onTouch(); setHeld(null); })
            .onUpdate((e) => fly(item, hands.local(e.absoluteX, e.absoluteY)))
            .onFinalize((e, landed) => {
              const zone = landed ? zoneAt(hands.local(e.absoluteX, e.absoluteY)) : null;
              land();
              if (zone) attempt(item, zone);
            });
          const on = held === item.id;
          return (
            <GestureDetector key={item.id} gesture={pan}>
              <View ref={hands.reg(`tile:${item.id}`)} collapsable={false}>
                <SpringPressable
                  onPress={() => {
                    player.onTouch();
                    setHeld(on ? null : item.id);
                    if (!on) AccessibilityInfo.announceForAccessibility(`${item.label} picked up. Choose a side of the picture.`);
                  }}
                  accessibilityLabel={item.detail ? `${item.label}, ${item.detail}` : item.label}
                  accessibilityHint="Picks it up. Then choose a side of the picture."
                  accessibilityState={{ selected: on }}
                >
                  <View style={[styles.tile, on && styles.tileOn, flying === item.id && styles.tileGone]}>
                    <ThemedText style={styles.tileText} maxFontSizeMultiplier={1.4}>{item.label}</ThemedText>
                    {item.detail ? <ThemedText style={styles.tileDetail} maxFontSizeMultiplier={1.4}>{item.detail}</ThemedText> : null}
                  </View>
                </SpringPressable>
              </View>
            </GestureDetector>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  tray: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  tile: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: LessonColors.accent,
    backgroundColor: LessonColors.backgroundSelected,
  },
  tileOn: { borderWidth: 2 },
  tileGone: { opacity: 0.3 },
  tileText: { ...LessonTypography.smallBold, color: LessonColors.text },
  tileDetail: { ...LessonTypography.small, fontSize: 13, lineHeight: 17, color: CLIP_MUTED },
});

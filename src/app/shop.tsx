/**
 * EUPHORIUM SHOP (N21) — "Add an in-app currency for completing achievements... maybe add a
 * currency system like the web app has."
 *
 * RESTAGED 2026-12-24: Atlas keeps the shop. Each shelf opens with its best object on the lit
 * platform, and every item stands on a small lit disc in its rarity's color instead of in an outlined
 * box. MECHANISM BORROWED (Duolingo's shop): one big picture per item, and the price is the button.
 *
 * RULE ZERO: built from the web Shop screen, walked 2026-08-23, not from a description of it.
 * What was copied, and what was checked rather than assumed:
 *   - header and subtitle: the web's own copy.
 *   - three tabs in the web's order with the web's labels.
 *   - a two-column grid: the item, its RARITY, then name, description and price.
 *   - the second number on each card is `item.price - coins` — HOW MANY MORE YOU NEED. It reads
 *     like a discounted Pro tier behind that padlock, and it is not. Confirmed in CoinShop.tsx:224
 *     rather than inferred from the pixels, which would have invented a pricing tier that does not
 *     exist.
 */
import { useMemo, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { AppNumberFlow } from '@/shared/motion/app-number-flow';

import { AmbientBackground } from '@/components/ambient-background';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt, CleanIcon, type BlockName } from '@/components/art/block-art';
import { ShopArt } from '@/components/shop-art';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { BottomTabInset, Fonts, FontSize, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { SHOP_CATEGORIES, type Rarity, type ShopCategory } from '@/lib/shop-items';
import { ALL_SHOP_ITEMS as SHOP_ITEMS } from '@/lib/shop-items-extra';
import { playSfx } from '@/lib/sfx';
import { useApp } from '@/lib/store';
import { RewardPop } from '@/shared/motion/reward-pop';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { Duration, Ease, STAGGER_CAP } from '@/shared/motion/tokens';

/** Rarity colours read off the web's own tags: common grey, uncommon green, rare blue, then up. */
const RARITY: Record<Rarity, string> = {
  common: '#8B8494',
  uncommon: '#34D399',
  rare: '#5FA8FF',
  epic: '#BB83F1',
  legendary: '#F0A72B',
};

/** What stands on the platform for each shelf, and what the shopkeeper says about it. */
const SHELF: Record<ShopCategory, { block: BlockName; line: string }> = {
  'power-up': { block: 'bolt', line: 'Need a boost?' },
  avatar: { block: 'crown', line: 'Try something on!' },
  profile: { block: 'gem', line: 'Dress up your page.' },
};

export default function Shop() {
  const theme = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ returnTo?: string; item?: string }>();
  const coins = useApp((s) => s.coins);
  const inventory = useApp((s) => s.inventory);
  const equipped = useApp((s) => s.equipped);
  const buyItem = useApp((s) => s.buyItem);
  /** Only the card just bought gets the pop -- not every owned card each time the shop opens. */
  const [justBought, setJustBought] = useState<string | null>(null);
  const equipItem = useApp((s) => s.equipItem);
  const [tab, setTab] = useState<ShopCategory>('power-up');

  // Sent here for one item (out of hearts in a lesson): it is on the platform and first on the shelf.
  const wanted = params.item;
  const items = useMemo(
    () => SHOP_ITEMS.filter((i) => i.category === tab).sort((a, b) => Number(b.id === wanted) - Number(a.id === wanted)),
    [tab, wanted],
  );
  const shelf = wanted === 'heart_refill' && tab === 'power-up' ? { block: 'heart' as const, line: 'Out of hearts?' } : SHELF[tab];

  /*
   * SAID OUT LOUD, not hidden. The web wallet lives behind an account in Supabase; iOS has accounts now
   * too, but the wallet ledgers are still separate. Owner's condition when he approved shipping it local,
   * the same standard as the practice-profiles note on Friends. Someone sent here for hearts sees the
   * refill first and this under it, or its price falls off a small phone.
   */
  const note = (
    <ThemedText type="small" themeColor="mutedForeground" style={styles.localNote}>
      Your balance lives on this device. It does not follow you to the web app yet.
    </ThemedText>
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={26} />
      <View style={styles.header}>
        <SpringPressable scaleTo={0.85} onPress={() => router.back()} hitSlop={10} accessibilityRole="button" accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header" numberOfLines={1} style={styles.title}>Euphorium Shop</ThemedText>
        <View style={[styles.balance, { backgroundColor: theme.iconGold + '1F' }]} accessible accessibilityLabel={`${String(coins)} Euphorium`}>
          <CleanIcon name="coin" size={20} />
          {/* NumberFlow, not NumberRollup: a balance must roll FROM the old value to the new one
              when coins are spent; NumberRollup replays from 0 on every change (reward reveals). */}
          <AppNumberFlow
            value={coins}
            spinTiming={{ duration: Duration.slow, easing: Ease.out.factory() }}
            style={{ fontFamily: Fonts.semibold, fontSize: FontSize.body, lineHeight: 22, color: theme.iconGold }}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AtlasScene key={shelf.block} id="shop" accent={theme.iconGold} width={Math.min(width, MaxContentWidth)} line={shelf.line} expression="happy"
          object={<BlockArt name={shelf.block} size={SCENE_OBJECT} />} />

        <View style={styles.column}>
        <View style={styles.tabs}>
          {SHOP_CATEGORIES.map((c) => {
            const active = tab === c.id;
            return (
              <SpringPressable key={c.id} scaleTo={0.95} onPress={() => setTab(c.id)} style={styles.tabCell} accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={c.label}>
                <View style={[styles.tab, { backgroundColor: active ? theme.primary : theme.card }]}>
                  <ThemedText type="smallBold" numberOfLines={1} maxFontSizeMultiplier={1.4} style={{ color: active ? theme.primaryForeground : theme.mutedForeground }}>{c.label}</ThemedText>
                </View>
              </SpringPressable>
            );
          })}
        </View>
        {wanted ? null : note}

        <View key={tab} style={styles.grid}>
          {items.map((item, i) => {
            const owned = inventory.includes(item.id);
            const isEquipped = Object.values(equipped).includes(item.id);
            const short = item.price - coins;
            const cosmetic = item.category !== 'power-up';
            const tint = RARITY[item.rarity];
            const wear = (on: boolean) => (
              <View style={[styles.price, { backgroundColor: on ? theme.success + '29' : theme.primary }]}>
                <ThemedText type="bodyMedium" style={{ color: on ? theme.success : theme.primaryForeground }}>{on ? 'Wearing it' : 'Wear it'}</ThemedText>
              </View>
            );
            return (
              <RiseIn key={item.id} delay={Math.min(i * 40, STAGGER_CAP)} style={item.id === wanted ? [styles.cell, styles.cellWanted] : styles.cell}>
                <SpringPressable
                  scaleTo={0.97}
                  style={styles.fill}
                  onPress={() => {
                    if (cosmetic && owned) { equipItem(item.id); return; }
                    const bought = buyItem(item.id);
                    // A purchase is an earned moment: felt, heard, and the card's badge pops (below).
                    // A refused one is felt as an error before the explanation appears.
                    void Haptics.notificationAsync(bought ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error);
                    playSfx(bought ? 'purchase' : 'wrong');
                    if (bought) setJustBought(item.id);
                    if (!bought) {
                      Alert.alert(
                        'Not enough Euphorium',
                        `You need ${String(Math.max(0, item.price - coins))} more to buy ${item.name}. You can leave with Back and your hearts will refill tomorrow.`,
                      );
                      return;
                    }
                    // A lesson refill is a detour, not a new destination. Return to the exact
                    // paused lesson as soon as the hearts exist instead of stranding the learner
                    // in the shop and making them rediscover the Back control.
                    if (params.returnTo === 'lesson' && params.item === item.id && item.itemType === 'heart_refill') {
                      router.back();
                    }
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={cosmetic && owned ? `${item.name}, ${isEquipped ? 'wearing it' : 'wear it'}` : `${item.name}, ${item.rarity}, ${String(item.price)} Euphorium. ${item.description}`}>
                  <View style={[styles.card, { backgroundColor: isEquipped ? theme.primary + '26' : theme.card }]}>
                    <View style={styles.art}>
                      <View style={[styles.disc, { backgroundColor: tint + '3D', borderColor: tint + '8C' }]} />
                      <View><ShopArt id={item.id} itemType={item.itemType} size={84} /></View>
                    </View>
                    <ThemedText type="smallBold" style={[styles.center, { color: tint }]}>
                      {item.rarity.charAt(0).toUpperCase() + item.rarity.slice(1)}
                    </ThemedText>
                    <ThemedText type="bodyMedium" numberOfLines={2} style={styles.center}>{item.name}</ThemedText>
                    <ThemedText type="small" themeColor="mutedForeground" numberOfLines={4} style={[styles.center, styles.fill]}>{item.description}</ThemedText>
                    {cosmetic && owned ? (
                      justBought === item.id && !isEquipped ? <RewardPop>{wear(false)}</RewardPop> : wear(isEquipped)
                    ) : (
                      <View style={[styles.price, { backgroundColor: short > 0 ? theme.cardElevated : theme.iconGold + '2E' }]}>
                        <CleanIcon name="coin" size={20} />
                        <ThemedText type="bodyMedium" style={[NUM, { color: short > 0 ? theme.textSecondary : theme.iconGold }]}>{item.price}</ThemedText>
                      </View>
                    )}
                    {/* `price - coins`: how many MORE you need. Not a second price. */}
                    {short > 0 && !(cosmetic && owned) ? (
                      <ThemedText type="small" themeColor="mutedForeground" style={[NUM, styles.center]}>{`${short.toLocaleString()} more to go`}</ThemedText>
                    ) : null}
                  </View>
                </SpringPressable>
              </RiseIn>
            );
          })}
        </View>
        {wanted ? note : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const NUM = { fontVariant: ['tabular-nums' as const] };

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { textAlign: 'center' },
  fill: { flexGrow: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.one },
  title: { flex: 1 },
  balance: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, paddingHorizontal: Spacing.two + 2, paddingVertical: Spacing.one + 2, borderRadius: Radius.pill },
  content: { alignItems: 'center', paddingBottom: BottomTabInset + Spacing.four },
  column: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.three, gap: Spacing.three },
  localNote: { textAlign: 'center' },
  tabs: { flexDirection: 'row', gap: Spacing.two },
  tabCell: { flex: 1 },
  tab: { minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.two, borderRadius: Radius.pill },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: Spacing.three },
  cell: { width: '48%' },
  // Not stretched to its neighbor's height, or its price drops below the edge of a small phone.
  cellWanted: { alignSelf: 'flex-start' },
  card: { flexGrow: 1, gap: Spacing.one, padding: Spacing.three, borderRadius: Radius.xl },
  art: { height: 94, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 10, marginBottom: Spacing.one },
  // The small platform: a circle pressed flat, so the item stands on it, in its rarity's color.
  disc: { position: 'absolute', bottom: -38, width: 108, height: 108, borderRadius: 54, borderWidth: 2, transform: [{ scaleY: 0.3 }] },
  price: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.one + 2, minHeight: 40, marginTop: Spacing.two, borderRadius: Radius.pill },
});

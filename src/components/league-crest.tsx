/**
 * LeagueCrest: the object each rank earns.
 *
 * It has been a 400 line glossy SVG and then a pixel shield per tier. Seven shields in seven colors all
 * said "badge" and none said which one, so since the 2026-12-24 refresh every rank is a THING from the
 * block set, and the ladder reads by itself: a coin, stacks of them, then the tools of the trade, then
 * the trophy and the crown. None of them doubles as a course's object (course-mark.tsx).
 *
 * Kept from the older versions on purpose:
 *   - the public API (`tier`, `size`, `locked`), so no caller moved;
 *   - the fixed box, so a crest cannot resize a hero, a ladder row or a friends row;
 *   - `memo`, which motion-invariants pins.
 *
 * It no longer floats. A block object stands on something, and a page's one moving figure is Atlas.
 */
import { memo } from 'react';
import { View } from 'react-native';

import { BlockArt, type BlockName } from '@/components/art/block-art';
import type { Tier } from '@/lib/league';

/** By name, in the order of lib/league.ts TIERS. course-mark-pin asserts every tier has one of its own. */
export const RANK_BLOCK: Record<string, BlockName> = {
  Saver: 'coin',
  Investor: 'coins',
  Analyst: 'magnifier',
  Strategist: 'compass',
  'Portfolio Manager': 'scales',
  Partner: 'trophy',
  Magnate: 'crown',
};

const BOX_ASPECT = 1.12;
/** A rank not reached yet keeps its color and loses its light: a grey silhouette would hide what it is. */
const LOCKED_OPACITY = 0.34;

function LeagueCrestInner({ tier, size = 96, locked = false }: { tier: Tier; size?: number; locked?: boolean }) {
  return (
    <View style={{ width: size, height: size * BOX_ASPECT, alignItems: 'center', justifyContent: 'center' }}>
      <BlockArt name={RANK_BLOCK[tier.name] ?? 'coin'} size={size} style={locked ? { opacity: LOCKED_OPACITY } : undefined} />
    </View>
  );
}

export const LeagueCrest = memo(LeagueCrestInner);

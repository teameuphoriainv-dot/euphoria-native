/**
 * CourseMark: one block object per course, the same picture everywhere that course appears.
 *
 * WAS a pixel sprite per course. The owner called the small pixel icons "low quality and outdated"
 * (2026-12-23) and approved the block objects the website now uses, so each course has one here.
 *
 * The pairings are the obvious ones on purpose. A course rail is scanned, not studied: a seedling
 * for fundamentals and a vault for wealth management are read at a glance, where a clever mark
 * would need the label to decode it. All twelve are distinct so no two courses share a picture.
 *
 * An unselected course is dimmed, not greyed: flattening an object to one tone throws away the
 * thing that makes it identifiable.
 */
import { View } from 'react-native';

import { BlockArt, type BlockName } from './block-art';

const piggy = 'piggy', seedling = 'seedling', globe = 'globe', tower = 'tower', rocket = 'rocket', chart = 'chart',
  bulb = 'bulb', book = 'book', dice = 'dice', shield = 'shield', gem = 'gem', vault = 'vault';

export const COURSE_BLOCK: Record<string, BlockName> = {
  'investing-fundamentals': seedling,
  'personal-finance': piggy,
  'global-economics': globe,
  'corporate-finance': tower,
  'business-strategy': rocket,
  'financial-analytics': chart,
  'behavioral-finance': bulb,
  'applied-accounting': book,
  'quantitative-analysis': dice,
  'risk-management': shield,
  'alternative-investments': gem,
  'wealth-management': vault,
};

const MUTED_OPACITY = 0.45;

export function CourseMark({ id, size = 24, muted = false }: { id: string; size?: number; muted?: boolean }) {
  const name = COURSE_BLOCK[id];
  if (!name) {
    // Loud in dev, harmless in production: an unmapped course must not blank its own rail slot.
    if (__DEV__) console.error(`[course-mark] no block art for course "${id}": add it to COURSE_BLOCK.`);
    return <View style={{ width: size, height: size }} />;
  }
  return <BlockArt name={name} size={size} style={muted ? { opacity: MUTED_OPACITY } : undefined} />;
}

/* Coverage is asserted by course-mark-pin rather than at runtime. */

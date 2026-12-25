/**
 * StatMark: one clean icon per profile stat, from the same set the tab bar and the rows use.
 *
 * `StatMarkName` is a union and the map is typed against it, so a stat added without art will not
 * compile. That is why this file has no pin.
 */
import { CleanIcon, type CleanIconName } from '@/components/art/block-art';

export type StatMarkName = 'streak' | 'best' | 'lessons' | 'xp' | 'guides' | 'earned';

const MARKS: Record<StatMarkName, CleanIconName> = {
  streak: 'flame',
  best: 'medal',
  lessons: 'book',
  xp: 'bolt',
  guides: 'newspaper',
  earned: 'coin',
};

export function StatMark({ name, size = 24 }: { name: StatMarkName; size?: number }) {
  return <CleanIcon name={MARKS[name]} size={size} />;
}

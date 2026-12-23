/** What the three lesson charts share: their colours, their type, and the control a chart can carry. */
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { LessonColors } from '@/constants/lesson-design';
import { Fonts } from '@/constants/theme';
import type { GraphModel } from '@/lib/curriculum/types';

export const SERIES = [LessonColors.accent, LessonColors.ctaNeutral, '#FBA94C', '#5FE0B5'];
/** A stack's parts, from the axis up. */
export const STACK = ['#5C5369', '#8A55C4', LessonColors.primary];
/** One a jar, in the website's order. */
export const JAR_TAGS = ['#2DD4BF', '#60A5FA', '#C57FF3', '#F472B6', '#FBA94C', '#5FE0B5', '#F87171'];
export const PLAIN_BAR = STACK[0];
export const AXIS = '#7D7489';
export const GRID = LessonColors.backgroundSelected;
export const TICK = { fontSize: 11, fill: CLIP_MUTED, fontFamily: Fonts.medium };

/** A slider whose value is marked on the chart itself, so the mark can be dragged. */
export interface Handle {
  slider: GraphModel['sliders'][number];
  index: number;
  value: number;
  /** Must keep its identity: a drag in progress would lose its handlers if this changed under it. */
  onDrag: (index: number, v: number) => void;
}

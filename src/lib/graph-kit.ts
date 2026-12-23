/**
 * The small sums behind the lesson graphs: axis limits, short axis numbers, and where a finger on a
 * chart lands. The app's side of the website's chartKit.ts, which imports React and so cannot be copied.
 *
 * Pure, so scripts/graph-card-pin.mjs can check it without a phone.
 */
import type { GraphModel, GraphUnit } from './curriculum/types';
import { formatValue, type LinePoint } from './pathway/graph/compute';

/** Round an axis maximum up to a friendly number so the numbers beside it are clean. */
export function niceMax(v: number): number {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

/** Compact axis numbers: $40K, 20%, 2030. */
export function tick(n: number, unit: GraphUnit): string {
  if (unit === '$' && Math.abs(n) >= 1000) {
    const a = Math.abs(n);
    return `${n < 0 ? '-' : ''}$${a >= 1e12 ? `${+(a / 1e12).toFixed(1)}T` : a >= 1e9 ? `${+(a / 1e9).toFixed(2)}B` : a >= 1e6 ? `${+(a / 1e6).toFixed(2)}M` : `${+(a / 1e3).toFixed(1)}K`}`;
  }
  return formatValue(n, unit === 'yrs' || unit === 'mo' ? '' : unit);
}

/** A line's value at x, straight between its points. */
export function valueAt(points: LinePoint[], x: number): number {
  if (!points.length) return 0;
  if (x <= points[0].x) return points[0].y;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    if (x <= b.x) return b.x === a.x ? b.y : a.y + ((x - a.x) / (b.x - a.x)) * (b.y - a.y);
  }
  return points[points.length - 1].y;
}

type Slider = GraphModel['sliders'][number];
/** The size of one move of a slider. The website's rule. */
export const stepOf = (s: Slider) => s.step ?? (s.max - s.min > 1000 ? 100 : 1);
/** The slider value nearest `v` that the slider can really stop on. */
export function snap(s: Slider, v: number): number {
  const step = stepOf(s);
  return Math.max(s.min, Math.min(s.max, +(Math.round((v - s.min) / step) * step + s.min).toFixed(6)));
}

/** How much of each bucket is full once `total` has been poured through them in order, 0 to 1. */
export function pourInto(total: number, sizes: number[]): number[] {
  let left = total;
  return sizes.map((size) => {
    const f = Math.max(0, Math.min(left, size));
    left -= f;
    return size > 0 ? f / size : 0;
  });
}

/** What Atlas is pointing at on a beat: a place along the first line, a bar, a figure or a slider. */
export function focusOf(focus: string | undefined, at: (formula: string) => number): { x?: number; bar?: number; readout?: number; slider?: string } {
  if (!focus) return {};
  if (focus.startsWith('x:')) return { x: at(focus.slice(2)) };
  if (focus.startsWith('bar:')) return { bar: Number(focus.slice(4)) };
  if (focus.startsWith('readout:')) return { readout: Number(focus.slice(8)) };
  return focus.startsWith('slider:') ? { slider: focus.slice(7) } : {};
}

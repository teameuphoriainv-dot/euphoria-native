import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { LayoutChangeEvent, ScrollView } from 'react-native';

/**
 * The scroll hint both story cards use. On a short phone the card is taller than the room the deck
 * leaves it (an SE: about 470pt of card at 4x against about 385pt), so the clip controls or the chips
 * start below the fold and are reached by scrolling. A card whose content overflows shows its scroll
 * bar and flashes it once, so the reader can see there is more; a card that fits keeps the bar hidden.
 *
 * `tight` turns on the first time a card overflows and stays on: the card closes up its empty gaps, which
 * on an SE is what brings the chips back whole (2026-12-23: their bottom edge was cut by the footer).
 */
export function useOverflowHint() {
  const ref = useRef<ScrollView>(null);
  const [viewH, setViewH] = useState(0);
  const [contentH, setContentH] = useState(0);
  const overflows = viewH > 0 && contentH > viewH + 1;
  const [tight, setTight] = useState(false);
  if (overflows && !tight) setTight(true);
  const flashed = useRef(false);
  useEffect(() => {
    if (!overflows || flashed.current) return;
    flashed.current = true;
    // After the card's entrance, or iOS flashes a bar nobody is looking at yet.
    const t = setTimeout(() => ref.current?.flashScrollIndicators(), 600);
    return () => clearTimeout(t);
  }, [overflows]);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const h = e.nativeEvent.layout.height;
    setViewH((v) => (v === h ? v : h));
  }, []);
  const onContentSizeChange = useCallback((_w: number, h: number) => setContentH((v) => (v === h ? v : h)), []);
  return { ref, overflows, tight, onLayout, onContentSizeChange };
}

/**
 * Brings Atlas's explanation of a tapped chart row into view. It opens under the chart, and on a short phone that
 * was under the main button, so a tap seemed to do nothing (corporate-finance:2 and :13 on an SE, 2026-12-24).
 * `grew` goes with the scroller's onContentSizeChange: the scroll waits for the new height, and a page that fits
 * does not move.
 */
export function useFollowExplanation(ref: RefObject<ScrollView | null>, reduced: boolean) {
  const open = useRef(false);
  const onExplain = useCallback((now: boolean) => {
    open.current = now;
    if (!now) ref.current?.scrollTo({ y: 0, animated: !reduced });
  }, [ref, reduced]);
  const grew = useCallback(() => { if (open.current) ref.current?.scrollToEnd({ animated: !reduced }); }, [ref, reduced]);
  return { onExplain, grew };
}

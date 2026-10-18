/**
 * How big a question's story still (QuestionSceneView) draws, decided once per screen.
 *
 * WHY. The still sits above the prompt, and a long prompt with four two-line options ran past the
 * room above the footer: the last option started under the floating Atlas and the Check bar
 * (2026-10-17 walkthrough, IF6 screens 11 and 12, IF8 10 and 11, IF10 13). The owner keeps the
 * pictures and cuts the words instead (2026-10-18), so on an iPhone 17 every native question fits at
 * full scale; this only shrinks an unlabelled still to 2x on a shorter phone (fitSceneScale).
 *
 * HOW. Measured once, on the first layout with the still drawn at its full scale: the ScrollView's
 * own height, its content height (which includes the footer clearance, so content taller than the
 * view means the last option reaches into the footer's lane), and the still's height. The scale that
 * fits is then computed, not tried (fitSceneScale in lib/mobile-lesson/parts/question-scene.ts, which
 * story-cards-pin checks on fixtures). One decision per screen, never revisited, so the layout cannot
 * flip back and forth.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

import { fitSceneScale } from '@/lib/mobile-lesson/parts/question-scene';

/** The scale a still may draw at on this screen; 0 hides it. Undefined until decided: draw it full. */
export type SceneFitScale = number | undefined;

export function useSceneFit(screenKey: string, canShrink: boolean) {
  const [decided, setDecided] = useState<{ key: string; scale: number } | null>(null);
  const m = useRef({ key: screenKey, view: 0, content: 0, sceneH: 0, sceneScale: 0 });
  // A new screen starts its measurements over; done in the handlers, since a ref is not render state.
  const measure = useCallback((patch: Partial<{ view: number; content: number; sceneH: number; sceneScale: number }>) => {
    if (m.current.key !== screenKey) m.current = { key: screenKey, view: 0, content: 0, sceneH: 0, sceneScale: 0 };
    Object.assign(m.current, patch);
  }, [screenKey]);

  /*
   * Debounced: the still's size, the content size and the view size arrive as separate layout events,
   * and deciding between two of them would read a content height measured before the still was in
   * it. 50ms after the last one, every event of that layout pass is in; the step's own entrance
   * covers the wait, so a still that gives way never flashes at full size first.
   */
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const settle = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const { key, view, content, sceneH, sceneScale } = m.current;
      if (!view || !content || !sceneH || !sceneScale) return;
      setDecided((d) => (d?.key === key ? d : { key, scale: fitSceneScale({ view, content, sceneH, sceneScale }, canShrink) }));
    }, 50);
  }, [canShrink]);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    measure({ view: e.nativeEvent.layout.height });
    settle();
  }, [measure, settle]);
  const onContentSizeChange = useCallback((_w: number, h: number) => {
    measure({ content: h });
    settle();
  }, [measure, settle]);
  const onScene = useCallback((height: number, scale: number) => {
    measure({ sceneH: height, sceneScale: scale });
    settle();
  }, [measure, settle]);

  const scale: SceneFitScale = decided?.key === screenKey ? decided.scale : undefined;
  return { scale, onLayout, onContentSizeChange, onScene };
}

/**
 * Keeps a question's answers clear of the two things that sit over the bottom of the screen.
 *
 *  1. THE CHECK BAR. The question reserves the bar's height, so every answer could be scrolled clear,
 *     but nothing moved by itself: on a 375pt phone the right answer turned green half under the bar
 *     (applied-accounting:12, 2026-12-23). When the bar arrives, the answer it talks about scrolls up.
 *  2. THE FLOATING ATLAS. Four two-line answers ran under him (18 lessons, same run). Measured, not
 *     guessed from the phone's size: when the answers reach his lane he stands after them instead.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';

import { answersReachAtlas, scrollToClear } from '@/lib/mobile-lesson/parts/answer-room';

type Row = { y: number; height: number };
type Measured = { key: string; view: number; scrollY: number; list: Row | null; rows: Record<number, Row> };
const fresh = (key: string): Measured => ({ key, view: 0, scrollY: 0, list: null, rows: {} });

export function useAnswerRoom({ screenKey, answer, covered, reduced }: {
  screenKey: string;
  /** The answer the bar is about: the pick, or the right one once it is shown. */
  answer: number | null;
  /** How much of the bottom is covered right now; 0 while no bar is up. */
  covered: number;
  reduced: boolean;
}) {
  const scroller = useRef<ScrollView>(null);
  const m = useRef<Measured>(fresh(screenKey));
  const [crowdedKey, setCrowdedKey] = useState<string | null>(null);

  // A new screen starts its measurements over; done in the handlers, since a ref is not render state.
  const measure = useCallback((patch: (now: Measured) => void) => {
    if (m.current.key !== screenKey) m.current = fresh(screenKey);
    patch(m.current);
    const { view, list } = m.current;
    if (view && list && answersReachAtlas(list.y + list.height, view)) setCrowdedKey(screenKey);
  }, [screenKey]);

  const onView = useCallback((e: LayoutChangeEvent) => {
    const { height } = e.nativeEvent.layout;
    measure((now) => { now.view = height; });
  }, [measure]);
  const onAnswers = useCallback((e: LayoutChangeEvent) => {
    const { y, height } = e.nativeEvent.layout;
    measure((now) => { now.list = { y, height }; });
  }, [measure]);
  const onAnswer = useCallback((index: number, e: LayoutChangeEvent) => {
    const { y, height } = e.nativeEvent.layout;
    measure((now) => { now.rows[index] = { y, height }; });
  }, [measure]);
  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { y } = e.nativeEvent.contentOffset;
    measure((now) => { now.scrollY = y; });
  }, [measure]);

  useEffect(() => {
    const { key, view, scrollY, list, rows } = m.current;
    const row = answer === null ? undefined : rows[answer];
    if (!covered || !row || !list || key !== screenKey) return;
    const to = scrollToClear({ top: list.y + row.y, bottom: list.y + row.y + row.height, scrollY, view, covered });
    if (to !== null) scroller.current?.scrollTo({ y: to, animated: !reduced });
  }, [answer, covered, reduced, screenKey]);

  return { scroller, onView, onAnswers, onAnswer, onScroll, atlasAfterAnswers: crowdedKey === screenKey };
}

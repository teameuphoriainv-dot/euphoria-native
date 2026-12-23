/**
 * Atlas working a lesson graph: he says a line, drags the slider it is about, points at what changed,
 * and moves on once it has been read. The app's side of the website's useGraphTour.ts.
 *
 * The learner can take over at any moment, and VoiceOver goes straight to their turn: a picture that
 * changes on its own is no help to someone finding their way around it by ear.
 */
import { useCallback, useEffect, useRef, useState, type SetStateAction } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { useLessonStepState } from '@/components/lesson-step-session';
import type { Hands, Point } from '@/components/voxel/hands';
import type { GraphBeat } from '@/lib/curriculum/types';
import { feedback } from '@/lib/feedback';
import { snap } from '@/lib/graph-kit';
import type { GraphSpec } from '@/lib/mobile-lesson/parts/graph';
import { varsFor } from '@/lib/pathway/graph/compute';
import { evaluate } from '@/lib/pathway/graph/expr';

/** 'watch' while Atlas has it, 'yours' once it is handed over, 'solved' when the goal is reached. */
export type GraphPhase = 'watch' | 'yours' | 'solved';
type Run = { dead: boolean };

const STOPPED = new Error('stopped');
const sleep = (ms: number, run: Run) => new Promise<void>((done, fail) => { setTimeout(() => (run.dead ? fail(STOPPED) : done()), ms); });
const frame = () => new Promise<void>((done) => { requestAnimationFrame(() => done()); });
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
/** How long a line stays up, from when it appeared. */
export const readMs = (say: string) => Math.max(2200, 900 + say.split(/\s+/).length * 300);
/** A scroll has to land before anything on the card can be pointed at. */
const SCROLL_MS = 420;
/** The cursor and the space beside it. */
const CURSOR = 36;

interface Args {
  spec: GraphSpec;
  hands: Hands;
  width: number;
  /** The card has been laid out, so there is something to point at. */
  ready: boolean;
  values: number[];
  setValues: (next: SetStateAction<number[]>) => void;
  /** Brings the sliders into view before he reaches for one, on a phone too short to show everything. True when that moves the card. */
  reveal: (what: 'sliders' | 'chart') => boolean;
}

export function useGraphTour({ spec, hands, width, ready, values, setValues, reveal }: Args) {
  const { model, puzzle } = spec;
  const reduced = useReducedMotion();
  const [phase, setPhase] = useLessonStepState<GraphPhase>('graph.phase', model.tour.length ? 'watch' : 'yours');
  const [beat, setBeat] = useState<GraphBeat | null>(null);
  const [cursor, setCursor] = useState(false);
  const [pressing, setPressing] = useState(false);
  /** The goal only counts once they have moved something: the start may already sit next to it. */
  const [touched, setTouched] = useState(false);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const run = useRef<Run>({ dead: true });
  const now = useRef(values);
  useEffect(() => { now.current = values; });

  const glide = useCallback(async (p: Point | null, r: Run) => {
    if (!p) return;
    if (reduced) { x.set(p.x); y.set(p.y); return; }
    x.set(withSpring(p.x, { mass: 1, stiffness: 90, damping: 18 }));
    y.set(withSpring(p.y, { mass: 1, stiffness: 140, damping: 20 }));
    await sleep(620, r);
  }, [reduced, x, y]);

  const middle = useCallback((key: string): Point | null => {
    const b = hands.rect(key);
    return b && { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  }, [hands]);

  /** Beside what he is pointing at, never on it: to its right, or just under it near the edge. */
  const beside = useCallback((): Point | null => {
    const b = hands.rect('focus');
    if (!b) return null;
    return b.x + b.w + CURSOR < width ? { x: b.x + b.w + 6, y: b.y + b.h * 0.55 } : { x: b.x + b.w / 2, y: b.y + b.h + 6 };
  }, [hands, width]);

  const drag = useCallback(async (key: string, target: number, r: Run) => {
    const i = model.sliders.findIndex((s) => s.key === key);
    if (i < 0) return;
    const s = model.sliders[i];
    // the knob on the chart when it has one for this slider, since that is what the learner will reach for
    const knob = hands.rect(`mark:${key}`) ? `mark:${key}` : `knob:${key}`;
    if (reveal(knob.startsWith('mark:') ? 'chart' : 'sliders')) await sleep(SCROLL_MS, r);
    await glide(middle(knob), r);
    setPressing(true);
    await sleep(160, r);
    const from = now.current[i];
    const goal = snap(s, target);
    const ms = reduced ? 0 : Math.min(1800, 700 + (Math.abs(goal - from) / (s.max - s.min)) * 1600);
    const began = performance.now();
    for (;;) {
      if (r.dead) throw STOPPED;
      const k = ms ? Math.min(1, (performance.now() - began) / ms) : 1;
      const v = snap(s, from + (goal - from) * ease(k));
      setValues((all) => (all[i] === v ? all : all.map((n, j) => (j === i ? v : n))));
      await frame();
      const p = middle(knob);
      if (p) { x.set(p.x); y.set(p.y); }
      if (k >= 1) break;
    }
    await sleep(220, r);
    setPressing(false);
  }, [model.sliders, hands, glide, middle, reduced, reveal, setValues, x, y]);

  /** Everything he was holding is let go. */
  const stop = useCallback(() => {
    run.current.dead = true;
    setCursor(false);
    setPressing(false);
    setBeat(null);
  }, []);

  const begin = useCallback((): Run => {
    run.current.dead = true;
    const r: Run = { dead: false };
    run.current = r;
    const c = hands.rect('chart');
    if (c) { x.set(c.x + c.w * 0.6); y.set(c.y + c.h * 0.3); }
    setCursor(true);
    return r;
  }, [hands, x, y]);

  /** The whole tour, from where the graph starts. */
  const play = useCallback(async () => {
    const r = begin();
    setTouched(false);
    setPhase('watch');
    setValues(model.sliders.map((s) => s.default));
    try {
      for (const b of model.tour) {
        setBeat(b);
        const began = performance.now();
        await sleep(450, r);
        for (const [key, v] of Object.entries(b.set ?? {})) await drag(key, v, r);
        await frame();
        await frame();
        if (b.focus) {
          if (!b.focus.startsWith('slider:') && !b.focus.startsWith('readout:') && reveal('chart')) await sleep(SCROLL_MS, r);
          await glide(beside(), r);
        }
        const left = readMs(b.say) - (performance.now() - began);
        if (left > 0) await sleep(left, r);
      }
      stop();
      setPhase('yours');
    } catch { /* the learner took over */ }
  }, [begin, beside, drag, glide, model, reveal, setPhase, setValues, stop]);

  /** Atlas reaches the goal for them, once a puzzle's hints have run out. */
  const showAnswer = useCallback(async () => {
    if (!puzzle) return;
    const r = begin();
    try {
      for (const [key, v] of Object.entries(puzzle.solve)) await drag(key, v, r);
      setTouched(true);
      stop();
    } catch { /* the learner took over */ }
  }, [begin, drag, puzzle, stop]);

  /** They reached for a control: it is theirs, now. */
  const takeOver = useCallback((moved: boolean) => {
    stop();
    setPhase((p) => (p === 'watch' ? 'yours' : p));
    if (moved) setTouched(true);
  }, [setPhase, stop]);

  // Atlas starts by himself, only on a first visit to the card.
  const first = useRef(phase === 'watch');
  const start = useRef(play);
  useEffect(() => { start.current = play; });
  useEffect(() => {
    if (!ready || !first.current) return;
    first.current = false;
    let live = true;
    let id: ReturnType<typeof setTimeout> | undefined;
    void AccessibilityInfo.isScreenReaderEnabled().then((reader) => {
      if (!live) return;
      if (reader) setPhase('yours');
      else id = setTimeout(() => { void start.current(); }, 500);
    });
    return () => { live = false; clearTimeout(id); };
  }, [ready, setPhase]);
  useEffect(() => () => { run.current.dead = true; }, []);

  const met = phase === 'yours' && touched && !!model.challenge && !!evaluate(model.challenge.check, varsFor(model, values));
  useEffect(() => {
    if (!met) return;
    setPhase('solved');
    feedback('correct');
  }, [met, setPhase]);

  return { phase, beat, cursor, pressing, x, y, play, showAnswer, takeOver };
}

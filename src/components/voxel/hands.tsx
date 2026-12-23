/**
 * Hands on a voxel piece: the learner's finger and Atlas's cursor, in one set of coordinates.
 *
 * WHY ONE THING OWNS BOTH. A piece is shown by Atlas first and then done by the learner, and both are
 * the same move: a tile leaves the tray, crosses the picture and lands on a side. The tile in flight
 * has to be drawn above the scroll view that clips the tray, so it belongs to the card, not to the
 * piece. Players register the things on screen by name ('tile:rent', 'zone:fixed'), and every point here
 * is measured from the card's own top left corner.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { Duration } from '@/shared/motion/tokens';

export type Point = { x: number; y: number };
export type Rect = Point & { w: number; h: number };

export interface Hands {
  /** Names a view so a move can find it: `ref={hands.reg('tile:rent')}`. */
  reg: (key: string) => (view: View | null) => void;
  /** Where a named view is, or null when it is not on screen. */
  rect: (key: string) => Rect | null;
  /** A touch in window coordinates, as a point on the card. */
  local: (absoluteX: number, absoluteY: number) => Point;
  /** Lift a tile off the tray, carry it, let it go. */
  pick: (label: string, detail?: string) => void;
  carry: (p: Point) => void;
  letGo: () => void;
}

/** One move Atlas can act out. The same shape as the website's PieceMove, with names for selectors. */
export interface Move {
  from: string;
  /** Carry it here; leave out for a plain tap. */
  to?: string;
  /** Where on `to` the cursor lands, as fractions of its box (the middle if left out). */
  at?: [number, number];
  /** In hand, `k` (0 to 1) of the way there. */
  carry?: (k: number, p: Point) => void;
  /** Let go: the move happens for real. */
  drop: () => void;
  /** Interrupted, or only a taste of the move: put things back. */
  cancel?: () => void;
  /** This one move would give the whole answer away, so the first showing goes part of the way. */
  spoils?: boolean;
}
export interface Driver { next: () => Move | null }

/** On the New Architecture measureInWindow answers before it returns, so this is a plain read. */
function windowRect(view: View | null | undefined): Rect | null {
  let out: Rect | null = null;
  view?.measureInWindow((x, y, w, h) => { out = { x, y, w, h }; });
  return out;
}

export function useHands() {
  const root = useRef<View>(null);
  const views = useRef(new Map<string, View>());
  const [held, setHeld] = useState<{ label: string; detail?: string } | null>(null);
  const x = useSharedValue(0);
  const y = useSharedValue(0);

  const hands = useMemo<Hands>(() => {
    const rect = (key: string): Rect | null => {
      const a = windowRect(root.current), b = windowRect(views.current.get(key));
      return a && b && b.w > 0 ? { x: b.x - a.x, y: b.y - a.y, w: b.w, h: b.h } : null;
    };
    return {
      reg: (key) => (view) => { if (view) views.current.set(key, view); else views.current.delete(key); },
      rect,
      local: (ax, ay) => { const a = windowRect(root.current); return { x: ax - (a?.x ?? 0), y: ay - (a?.y ?? 0) }; },
      pick: (label, detail) => setHeld({ label, detail }),
      carry: (p) => { x.set(p.x); y.set(p.y); },
      letGo: () => setHeld(null),
    };
  }, [x, y]);
  return { root, hands, held, x, y };
}

/** The tile in the air, just above the finger that holds it. */
export function HeldTile({ held, x, y }: { held: { label: string; detail?: string } | null; x: SharedValue<number>; y: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() - 90 }, { translateY: y.get() - 58 }] }));
  if (!held) return null;
  return (
    <Animated.View pointerEvents="none" style={[styles.held, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={styles.heldTile}>
        <ThemedText style={styles.heldText} numberOfLines={2}>{held.label}</ThemedText>
        {held.detail ? <ThemedText style={styles.heldDetail}>{held.detail}</ThemedText> : null}
      </View>
    </Animated.View>
  );
}

const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const frame = () => new Promise<void>((done) => requestAnimationFrame(() => done()));
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
/** How much of a move that would spoil the answer is acted out before it is put back. */
const TASTE = 0.45;

/**
 * Atlas working the piece with his cursor: glide to the thing, press it, carry it, let go. The move
 * is real, so the picture answers exactly as it will for the learner. `stop()` puts everything back
 * the moment they take over.
 */
export function useAtlasCursor(hands: Hands) {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [pressing, setPressing] = useState(false);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const run = useRef(0);
  const inHand = useRef<Move | null>(null);
  const driver = useRef<Driver | null>(null);
  const setDriver = useCallback((d: Driver | null) => { driver.current = d; }, []);

  const stop = useCallback(() => {
    run.current++;
    inHand.current?.cancel?.();
    inHand.current = null;
    setPlaying(false);
    setPressing(false);
  }, []);

  /** Act out one move. `taste` keeps a move that would spoil the answer to a hint of it. */
  const showOne = useCallback(async (taste: boolean) => {
    const move = driver.current?.next();
    const a = move && hands.rect(move.from);
    if (!move || !a) return;
    const id = ++run.current;
    const mine = () => run.current === id;
    const from = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
    const partial = taste && !!move.spoils;
    if (reduced) { x.set(from.x); y.set(from.y); }
    else {
      x.set(from.x + 70); y.set(from.y - 60);
      x.set(withSpring(from.x, { mass: 1, stiffness: 90, damping: 18 }));
      y.set(withSpring(from.y, { mass: 1, stiffness: 140, damping: 20 }));
    }
    setPlaying(true);
    await sleep(reduced ? 200 : 700);
    if (!mine()) return;
    setPressing(true);
    await sleep(200);
    if (!mine()) return;
    const b = move.to ? hands.rect(move.to) : null;
    if (b && move.carry) {
      const [fx, fy] = move.at ?? [0.5, 0.5];
      const to = { x: b.x + b.w * fx, y: b.y + b.h * fy };
      inHand.current = move;
      const legs: [number, number][] = partial ? [[0, TASTE], [TASTE, 0]] : [[0, 1]];
      for (const [k0, k1] of legs) {
        const ms = reduced ? 0 : partial ? 800 : 950;
        const began = performance.now();
        for (;;) {
          if (!mine()) return;
          const u = ms ? Math.min(1, (performance.now() - began) / ms) : 1;
          const k = k0 + (k1 - k0) * easeInOut(u);
          const p = { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
          x.set(p.x); y.set(p.y);
          move.carry(k, p);
          if (u >= 1) break;
          await frame();
        }
        await sleep(partial ? 260 : 140);
        if (!mine()) return;
      }
    }
    inHand.current = null;
    if (partial) move.cancel?.(); else move.drop();
    setPressing(false);
    await sleep(650);
    if (mine()) setPlaying(false);
  }, [hands, reduced, x, y]);

  useEffect(() => () => { run.current++; }, []);
  return { playing, pressing, x, y, setDriver, showOne, stop };
}

/** His cursor: the website's arrow, and a filled ring while it holds something. */
export function AtlasCursor({ on, pressing, x, y }: { on: boolean; pressing: boolean; x: SharedValue<number>; y: SharedValue<number> }) {
  const show = useSharedValue(0);
  useEffect(() => { show.set(withTiming(on ? 1 : 0, { duration: Duration.fast })); }, [on, show]);
  const style = useAnimatedStyle(() => ({ opacity: show.get(), transform: [{ translateX: x.get() }, { translateY: y.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.cursor, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={30} height={34} viewBox="0 0 26 30" style={{ marginLeft: pressing ? -13 : -2, marginTop: pressing ? -13 : -2 }}>
        {pressing ? (
          <>
            <Circle cx={11} cy={11} r={9} fill={LessonColors.primary} stroke={LessonColors.text} strokeWidth={2.5} />
            <Circle cx={11} cy={11} r={3} fill={LessonColors.text} />
          </>
        ) : (
          <Path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12 17 L20 17 Z" fill={LessonColors.primary} stroke={LessonColors.text} strokeWidth={2.2} strokeLinejoin="round" />
        )}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  held: { position: 'absolute', left: 0, top: 0, width: 180, alignItems: 'center', zIndex: 20 },
  heldTile: {
    maxWidth: 180,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: LessonColors.accent,
    backgroundColor: LessonColors.backgroundSelected,
  },
  heldText: { ...LessonTypography.smallBold, color: LessonColors.text },
  heldDetail: { ...LessonTypography.small, color: LessonColors.warning },
  cursor: { position: 'absolute', left: 0, top: 0, zIndex: 30 },
});

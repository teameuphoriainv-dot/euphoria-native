/**
 * Atlas's place for the whole onboarding flow: he stands on the lit platform the rest of the app
 * uses, and the answer you tap lands beside him as a big block object.
 *
 * MECHANISM BORROWED (Duolingo's setup questions, and Brilliant's platform from the owner's
 * recording): the character asks, and the choice you make visibly changes his world. Before this,
 * Atlas floated in empty space and nothing on screen reacted to an answer except the row itself.
 *
 * ONE MOMENT, and it is caused by a tap: Atlas steps aside and the object drops onto the platform.
 * The platform itself never moves. Reduced Motion: both are simply in their new places.
 *
 * HE MOUNTS ONCE. Remounting him re-fires his entrance on every step, which was the original "Atlas
 * bounces up and down" bug. `t` fades him and the object out and in across a step change along one
 * path; the platform stays lit through it, so a step change is not a blank screen.
 */
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

import { Atlas, type AtlasExpression } from '@/components/atlas';
import { BlockArt, type BlockName } from '@/components/art/block-art';
import { Pedestal } from '@/components/art/pedestal';
import { useTheme } from '@/hooks/use-theme';
import { Duration, Spring } from '@/shared/motion/tokens';

/** Under this window height the platform gives its room to the question. Same line StatementStep uses. */
const SHORT_WINDOW = 720;
/** Room above his head for the one hop he gets, on the finished plan: Android clips what leaves the box. */
const HOP_ROOM = 22;
/** How far above its resting place an answer starts. */
const DROP = 44;

const TALL = { atlas: 96, object: 84, radius: 96, floor: 50, depth: 14, aside: 46 } as const;
const SHORT = { atlas: 76, object: 64, radius: 78, floor: 40, depth: 11, aside: 37 } as const;

export function AtlasStage({
  t,
  expression,
  celebrateKey,
  nodKey = 0,
  size,
  accent,
  object = null,
  landing = false,
}: {
  t: SharedValue<number>;
  expression: AtlasExpression;
  celebrateKey: number;
  /** Per-tap acknowledgement. Separate from `celebrateKey` on purpose: a tap gets a nod, and the hop
   *  is reserved for the one moment that earns it. */
  nodKey?: number;
  /** A smaller Atlas with no platform, for the one step that needs the height. `size` is a dependency
   *  of Atlas's celebrate effect, so callers must zero `celebrateKey` on a step that sets it. */
  size?: number;
  /** The platform's color. The app's purple until the plan is ready, then the first course's. */
  accent?: string;
  /** The answer standing beside him. */
  object?: BlockName | null;
  /** True when the object was just tapped, so it drops in. False when you come back to an answer you
   *  already gave: it is simply there. */
  landing?: boolean;
}) {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const plan = height < SHORT_WINDOW ? SHORT : TALL;
  const beside = size === undefined && object !== null;
  const aside = useSharedValue(beside ? 1 : 0);
  useEffect(() => {
    const to = beside ? 1 : 0;
    // Stepping back to the middle happens while he is faded out between steps, so it needs no motion.
    aside.set(reduced || !landing ? to : withSpring(to, Spring.snappy));
  }, [beside, landing, reduced, aside]);

  const step = -plan.aside;
  const figure = useAnimatedStyle(() => {
    const p = t.get();
    return {
      // Solid at p=0.625, so he is there for most of the entry and gone early on the exit.
      opacity: Math.min(1, Math.max(0, p * 1.6)),
      // NO translateY. Vertical travel belongs to earned moments (refs/ATLAS_REACTION_MAP.md §0).
      transform: [{ translateX: step * aside.get() }, { scale: 0.86 + 0.14 * p }],
    };
  });
  const objectFade = useAnimatedStyle(() => ({ opacity: Math.min(1, Math.max(0, t.get() * 1.6)) }));

  const drawn = size ?? plan.atlas;
  const atlas = (
    <Atlas
      size={drawn}
      expression={expression}
      // His idle breath is under a pixel below about 76pt, so it is not worth the frame callback there.
      idle={drawn >= SHORT.atlas}
      celebrate={celebrateKey > 0}
      celebrateKey={celebrateKey}
      // Full size: the one hop left in the flow is the finished plan.
      celebrateGain={1}
      nod={nodKey > 0}
      nodKey={nodKey}
    />
  );

  if (size !== undefined) {
    return (
      <View style={[styles.stage, styles.plain, { height: Math.round(size * 1.34) }]} pointerEvents="none">
        <Animated.View style={figure}>{atlas}</Animated.View>
      </View>
    );
  }

  const boxHeight = plan.floor - 15 + Math.round(plan.atlas * 1.04) + HOP_ROOM;
  const mid = width / 2;
  const objectLeft = mid + plan.aside - plan.object / 2 + 6;
  return (
    <View style={[styles.stage, { height: boxHeight }]} pointerEvents="none">
      <Pedestal id="onboarding" accent={accent ?? theme.primary} width={width} height={boxHeight} radius={plan.radius}
        floor={plan.floor} depth={plan.depth} />
      {object ? (
        <Animated.View style={[styles.figure, { left: objectLeft, bottom: plan.floor - 16 }, objectFade]}>
          <Landed key={object} drop={landing && !reduced}><BlockArt name={object} size={plan.object} /></Landed>
        </Animated.View>
      ) : null}
      <Animated.View style={[styles.figure, { left: mid - plan.atlas / 2, bottom: plan.floor - 15 }, figure]}>{atlas}</Animated.View>
    </View>
  );
}

/** Keyed by the object, so each new answer drops in once and an old one is simply gone. */
function Landed({ drop, children }: { drop: boolean; children: React.ReactNode }) {
  const y = useSharedValue(drop ? -DROP : 0);
  const o = useSharedValue(drop ? 0 : 1);
  useEffect(() => {
    if (!drop) return;
    y.set(withSpring(0, Spring.bouncy));
    o.set(withTiming(1, { duration: Duration.fast }));
    // Mount only: `drop` says how THIS object arrived, and must not replay when the prop settles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateY: y.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  stage: { alignSelf: 'stretch' },
  plain: { alignItems: 'center', justifyContent: 'flex-end' },
  figure: { position: 'absolute' },
});

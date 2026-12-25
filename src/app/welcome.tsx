/**
 * Welcome: the first screen, as one short film rather than a poster.
 *
 * REBUILT 2026-09-30 as a film. The owner's words: "an actual beautiful intro animation, like a video
 * where Atlas is like welcome to Euphoria; the current one is super super boring".
 *
 * RESTAGED 2026-12-24 on the lit platform the rest of the app stands on, with block objects in place of
 * the small pixel sprites, so the first screen and the second are the same world. The mechanism is
 * Brilliant's (the owner's recording): a dark room, one lit platform, things land on it.
 *
 * It runs a 3.2 second sequence (Duration.earned, the one earned-moment length in the app) on ONE CLOCK:
 *
 *      0   the platform lights up
 *    200   Atlas drops down its beam and lands at 1000, greeting you with a nod
 *   1000   a ring of pixel sparkles bursts out from where he landed
 *   1100   "Welcome to Euphoria" rises in, a word at a time, the brand word in the accent
 *   1450   a chart, then a stack of coins, land either side of him: what the app is about
 *   1750   his one line, plain text under the title (no bubble: one text block, not two)
 *   2500   the button rises in
 *
 * Every element reads its window off `clock`, so the beats cannot drift apart, and a tap anywhere
 * parks the clock at 1: the whole end state, at once, for anyone who has seen it. Reduce Motion is
 * that same end state from the first frame. Nothing here loops; once landed, the scene is still,
 * apart from Atlas's own idle, which is his.
 */
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { AmbientBackground } from '@/components/ambient-background';
import { Atlas } from '@/components/atlas';
import { BlockArt, type BlockName } from '@/components/art/block-art';
import { Pedestal } from '@/components/art/pedestal';
import { PixelBurst } from '@/components/pixel-burst';
import { ThemedText } from '@/components/themed-text';
import { SlabButton } from '@/components/ui/button';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { feedback } from '@/lib/feedback';
import { Duration } from '@/shared/motion/tokens';

const TOTAL_MS = Duration.earned;
/** A moment in ms as a fraction of the clock. A worklet: `window` below reads it on the UI thread. */
function at(ms: number): number {
  'worklet';
  return ms / TOTAL_MS;
}

const LIGHT_MS = 360;
const DROP_FROM_MS = 200;
const LAND_MS = 1000;
const BURST_END_MS = 1500;
const WORD_FROM_MS = 1100;
const WORD_GAP_MS = 140;
const WORD_MS = 320;
const LINE_FROM_MS = 1750;
const LINE_MS = 300;
const OBJECT_FROM_MS = 1450;
const OBJECT_GAP_MS = 220;
const OBJECT_MS = 360;
const BUTTON_FROM_MS = 2500;
const BUTTON_MS = 300;

/** Under this window height the scene gives its room to the words. Same line the onboarding stage uses. */
const SHORT_WINDOW = 720;
const TALL = { atlas: 148, object: 112, radius: 148, floor: 92, depth: 18, aside: 100, height: 344 } as const;
const SHORT = { atlas: 116, object: 88, radius: 122, floor: 74, depth: 14, aside: 82, height: 268 } as const;
type Plan = typeof TALL | typeof SHORT;
/** How far above its resting place an object starts. */
const DROP = 56;

/** Left, then right. They stand a little in front of him, so he reads as being in the middle of them. */
const OBJECTS: { name: BlockName; side: -1 | 1 }[] = [
  { name: 'chart', side: -1 },
  { name: 'coins', side: 1 },
];

const WORDS = ['Welcome', 'to', 'Euphoria'] as const;

function window(clock: SharedValue<number>, fromMs: number, toMs: number): number {
  'worklet';
  return interpolate(clock.get(), [at(fromMs), at(toMs)], [0, 1], 'clamp');
}

function Word({ clock, index, text, accent }: { clock: SharedValue<number>; index: number; text: string; accent?: string }) {
  const from = WORD_FROM_MS + index * WORD_GAP_MS;
  const style = useAnimatedStyle(() => {
    const p = Easing.out(Easing.cubic)(window(clock, from, from + WORD_MS));
    return { opacity: p, transform: [{ translateY: 14 * (1 - p) }] };
  });
  return (
    <Animated.View style={style}>
      <ThemedText type="display" style={[styles.word, accent ? { color: accent } : null]}>{text}</ThemedText>
    </Animated.View>
  );
}

/** Falls in along a monotonic curve and stops: it is an object, not a character, so it does not bounce. */
function Lander({ clock, index, plan }: { clock: SharedValue<number>; index: number; plan: Plan }) {
  const o = OBJECTS[index];
  const from = OBJECT_FROM_MS + index * OBJECT_GAP_MS;
  const style = useAnimatedStyle(() => {
    const p = window(clock, from, from + OBJECT_MS);
    return { opacity: Math.min(1, p / 0.4), transform: [{ translateY: -DROP * (1 - Easing.out(Easing.cubic)(p)) }] };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.figure, { bottom: plan.floor - Math.round(plan.object * 0.3), marginLeft: o.side * plan.aside - plan.object / 2 }, style]}>
      <BlockArt name={o.name} size={plan.object} />
    </Animated.View>
  );
}

export default function Welcome() {
  const theme = useTheme();
  const { width, height } = useWindowDimensions();
  const plan: Plan = height < SHORT_WINDOW ? SHORT : TALL;
  const reduced = useReducedMotion();
  const clock = useSharedValue(reduced ? 1 : 0);
  const dropFrom = -(height * 0.42);
  const [nodKey, setNodKey] = useState(0);
  const [finished, setFinished] = useState(reduced);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (reduced) return;
    clock.set(withTiming(1, { duration: TOTAL_MS, easing: Easing.linear }));
    const t = timers.current;
    t.push(setTimeout(() => setNodKey(1), LAND_MS));
    t.push(setTimeout(() => setFinished(true), TOTAL_MS));
    return () => {
      t.forEach(clearTimeout);
      cancelAnimation(clock);
    };
  }, [reduced, clock]);

  /** A tap anywhere: the end state, now. */
  const skip = () => {
    if (finished) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimation(clock);
    clock.set(1);
    setNodKey((k) => k + 1);
    setFinished(true);
  };

  const lightStyle = useAnimatedStyle(() => ({ opacity: window(clock, 0, LIGHT_MS) }));
  const atlasStyle = useAnimatedStyle(() => {
    const p = Easing.out(Easing.cubic)(window(clock, DROP_FROM_MS, LAND_MS));
    return { transform: [{ translateY: dropFrom * (1 - p) }] };
  });
  const lineStyle = useAnimatedStyle(() => {
    const p = Easing.out(Easing.cubic)(window(clock, LINE_FROM_MS, LINE_FROM_MS + LINE_MS));
    return { opacity: p, transform: [{ translateY: 8 * (1 - p) }] };
  });
  const buttonStyle = useAnimatedStyle(() => {
    const p = Easing.out(Easing.cubic)(window(clock, BUTTON_FROM_MS, BUTTON_FROM_MS + BUTTON_MS));
    return { opacity: p, transform: [{ translateY: 10 * (1 - p) }] };
  });

  return (
    <SafeAreaView style={styles.safe}>
      <AmbientBackground />
      {/* Until the film has finished, any tap ends it. The button below renders after this so it is
          never under it, and Atlas gets his own taps back once the scene is still. */}
      {!finished ? (
        <Pressable
          onPress={() => { feedback('tap'); skip(); }}
          style={StyleSheet.absoluteFill}
          accessibilityRole="button"
          accessibilityLabel="Skip the introduction"
        />
      ) : null}

      <View style={styles.center} pointerEvents={finished ? 'auto' : 'none'}>
        <View style={[styles.stage, { height: plan.height }]}>
          <Animated.View style={[StyleSheet.absoluteFill, lightStyle]} pointerEvents="none">
            <Pedestal id="welcome" accent={theme.primary} width={width} height={plan.height} radius={plan.radius} floor={plan.floor} depth={plan.depth} />
          </Animated.View>
          <View style={[styles.figure, { bottom: plan.floor - 18, marginLeft: -plan.atlas / 2 }]}>
            <Animated.View style={atlasStyle}>
              <Atlas size={plan.atlas} expression="happy" entrance={reduced ? undefined : 'bounce'} idle nod={nodKey > 0} nodKey={nodKey} />
            </Animated.View>
            <PixelBurst clock={clock} from={at(LAND_MS)} to={at(BURST_END_MS)} color={theme.accent} radius={plan.atlas / 2 + 6} spread={26} size={plan.atlas} />
          </View>
          {OBJECTS.map((o, i) => <Lander key={o.name} clock={clock} index={i} plan={plan} />)}
        </View>

        <View style={styles.title} accessible accessibilityRole="header" accessibilityLabel="Welcome to Euphoria">
          {WORDS.map((w, i) => (
            <Word key={w} clock={clock} index={i} text={w} accent={i === WORDS.length - 1 ? theme.accent : undefined} />
          ))}
        </View>
        <Animated.View style={lineStyle}>
          <ThemedText type="body" themeColor="mutedForeground" style={styles.line}>
            I&apos;m Atlas, your investing coach. One calm lesson at a time.
          </ThemedText>
        </Animated.View>
      </View>

      <Animated.View style={[styles.footer, buttonStyle]}>
        <SlabButton label="Let's go" full onPress={() => router.replace('/onboarding')} />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stage: { alignSelf: 'stretch' },
  /** Placed from the middle of the platform: each figure sets its own marginLeft and bottom. */
  figure: { position: 'absolute', left: '50%' },
  title: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 9, marginTop: Spacing.four, paddingHorizontal: Spacing.four },
  word: { textAlign: 'center', fontSize: 36, lineHeight: 44 },
  line: { textAlign: 'center', marginTop: Spacing.three, paddingHorizontal: Spacing.five, lineHeight: 22 },
  footer: { padding: Spacing.four, paddingTop: Spacing.two },
});

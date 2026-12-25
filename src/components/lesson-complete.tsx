/**
 * <LessonComplete>: the end of a lesson as ONE moment you can hear (owner, 2026-12-22: the old finish
 * animation and its sound were not good enough).
 *
 * WHAT HAPPENS. A gold trophy stacks up block by block, trembles, and Atlas bursts out of the cup in a
 * shower of gold cubes. Every block that lands is a marimba note and a light tap in the hand, and the
 * burst is the chord. It is the website's finish (src/lib/voxel/victoryScene.ts, copied by
 * scripts/sync-voxels.mjs), so a learner gets the same ending on both.
 *
 * ONE CLOCK. The sound file was mixed to VICTORY's times, so everything here runs from the moment the
 * sound is really heard (`born`), not from when it was asked for: a player takes about a tenth of a
 * second to begin, which is long enough to see every block land before its note. With the sound off, or
 * one that has not begun in WAIT_MS, the picture goes without it.
 *
 * WHAT IT REPLACED. Atlas rising 32pt out of the lesson's path node on a pixel beam (design M6). The
 * words and numbers that screen carried are all still here: the title, XP, euphorium and streak chips
 * with the same values, the accuracy line, and Atlas's own line in his bubble.
 *
 * TIMELINE in ms (COMPLETE_BEATS, held to the scene by scripts/lesson-complete-pin.mjs):
 *   120 to 750  seven blocks land
 *        1050   Atlas bursts out; Success is felt here and nowhere earlier
 *        1120   the title
 *        1480   the reward chips, in one row
 *        1900   Atlas's line
 * The Continue button lives in lesson.tsx's footer and is there from the start, so none of this blocks.
 *
 * REDUCED MOTION = THE END STATE. The trophy is built, Atlas stands in it, every value is where it
 * finishes. The sound still plays: it is not motion, and it has its own switch in Settings.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { PixelRatio, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { AtlasSpeech } from '@/components/atlas-speech';
import { ThemedText } from '@/components/themed-text';
import { VoxelStage } from '@/components/voxel/voxel-stage';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { feedback } from '@/lib/feedback';
import { PixelSpriteView, coin as coinSprite, flame as flameSprite } from '@/lib/pixel';
import { fadeSfx, sfxTime } from '@/lib/sfx';
import { VICTORY, VICTORY_SIZE, victoryBody, victoryLoose } from '@/lib/voxel/victoryScene';
import { NumberRollup } from '@/shared/motion/number-rollup';
import { Duration, Ease } from '@/shared/motion/tokens';

// PURE:BEGIN (scripts/lesson-complete-pin.mjs strips the types from this region and runs it, so a
// timeline or size edit is checked as numbers rather than as a regex over the source.)

/** When each thing arrives, in ms from mount. `pop` is the scene's, said again here so the words can follow it. */
export const COMPLETE_BEATS = {
  pop: 1050,
  title: 1120,
  chips: 1480,
  line: 1900,
} as const;

/** Rows at the top and bottom of the picture that only falling and thrown cubes reach. */
export const BLEED = 24;

/**
 * Points per art pixel: bigger on a taller phone, and always a whole number of real pixels, so every
 * square of the picture is the same size. 1.5 on a 667pt iPhone SE, 2 on an 874pt iPhone 17 Pro.
 */
export function artPoint(screenHeight: number, ratio: number): number {
  return Math.max(1, Math.round((screenHeight / 437) * ratio)) / ratio;
}

/** Art pixels across: the whole screen, so a thrown cube leaves at the edge of the glass and not in mid air. Even, so the trophy stays centred. */
export function artWidth(screenWidth: number, point: number): number {
  return 2 * Math.ceil(screenWidth / point / 2);
}
// PURE:END

/** The longest the picture waits for its sound. */
const WAIT_MS = 300;
/** Before the first block is in sight: what the picture shows while it waits. */
const EMPTY = -0.24;
/** How long the numbers count up. */
const COUNT_MS = 700;

export type LessonCompleteProps = {
  /** Only for the stage's VoiceOver label. The title stays "Lesson complete!", as before. */
  lessonTitle: string;
  xp: number;
  /** Euphorium earned. lesson.tsx computes it with completeLesson's arithmetic
   *  (min(EARN.lessonMax, EARN.lessonMin + xp)) so the number is never restated here. */
  coins: number;
  /** The streak after today counts, from `streakIfCompletedToday()`. */
  streakDays: number;
  /** Atlas's closing line. */
  line?: string;
  /** Every graded question right first try (lib/combo.ts isPerfect): the title says so. */
  perfect?: boolean;
  /** One quiet line under the chips, e.g. "92% accuracy · Best combo 7". Null hides it. */
  stats?: string | null;
};

export function LessonComplete({ lessonTitle, xp, coins, streakDays, line, perfect = false, stats = null }: LessonCompleteProps) {
  const atlasLine = line ?? (perfect ? 'Not a single miss.' : 'Atlas is proud of you.');
  const theme = useTheme();
  const reduced = useReducedMotion();
  const screen = useWindowDimensions();
  const point = artPoint(screen.height, PixelRatio.get());
  const wide = artWidth(screen.width, point);
  /* Every phone but the widest: smaller chips, so the three stay on one row and the keepsake below keeps its room. */
  const tight = screen.width < 430;
  const chip = [styles.chip, tight && styles.chipTight];
  const chipText = tight ? FontSize.body : FontSize.subhead;

  const titleIn = useSharedValue(reduced ? 1 : 0);
  const chipsIn = useSharedValue(reduced ? 1 : 0);
  /*
   * THE CHIPS MOUNT LIVE AT THEIR BEAT, not at screen mount. NumberRollup counts from 0 on MOUNT, and
   * the coin and flame play `once` on mount, so mounted early they would finish while still invisible.
   */
  const [chipsTimer, setChipsTimer] = useState(false);
  const chipsLive = reduced || chipsTimer;
  /** 'once' parks on a sprite's last frame, which for the coin is edge on, so it is let go when the count is done. */
  const [coinSpun, setCoinSpun] = useState(false);

  /** When the sound began. The picture is drawn at the time since then. */
  const born = useRef(0);
  const clock = useCallback(() => (born.current ? (performance.now() - born.current) / 1000 : EMPTY), []);

  useEffect(() => {
    const asked = performance.now();
    feedback('lessonComplete');
    const leave = () => fadeSfx('complete');
    if (reduced) {
      // End state, every value. Cancels anything in flight if the setting flips mid-sequence.
      titleIn.set(1);
      chipsIn.set(1);
      feedback('trophyPop');
      return leave;
    }
    let raf = 0;
    let beats: ReturnType<typeof setTimeout>[] = [];
    const begin = () => {
      const heard = sfxTime('complete');
      if (heard === 0 && performance.now() - asked < WAIT_MS) { raf = requestAnimationFrame(begin); return; }
      const into = (heard ?? 0) * 1000;
      born.current = performance.now() - into;
      const enter = { duration: Duration.base, easing: Ease.enter };
      titleIn.set(withDelay(COMPLETE_BEATS.title - into, withTiming(1, enter)));
      chipsIn.set(withDelay(COMPLETE_BEATS.chips - into, withTiming(1, enter)));
      beats = [
        ...VICTORY.lands.map((at) => setTimeout(() => feedback('trophyLand'), at * 1000 - into)),
        setTimeout(() => feedback('trophyPop'), COMPLETE_BEATS.pop - into),
        setTimeout(() => setChipsTimer(true), COMPLETE_BEATS.chips - into),
        setTimeout(() => setCoinSpun(true), COMPLETE_BEATS.chips + COUNT_MS - into),
      ];
    };
    begin();
    return () => {
      cancelAnimationFrame(raf);
      beats.forEach(clearTimeout);
      leave();
    };
  }, [reduced, titleIn, chipsIn]);

  // Text and chips lift 8pt on a monotonic ease. No spring: these are words and numbers, and a
  // number that overshoots its own resting place implies a value it never had.
  const titleStyle = useAnimatedStyle(() => ({ opacity: titleIn.get(), transform: [{ translateY: 8 * (1 - titleIn.get()) }] }));
  const chipsStyle = useAnimatedStyle(() => ({ opacity: chipsIn.get(), transform: [{ translateY: 8 * (1 - chipsIn.get()) }] }));

  return (
    <View style={styles.root}>
      {/* Over his head, in room kept for it from the start, so nothing moves when he speaks. It reaches into
          the picture's own empty rows above him. */}
      <View style={[styles.line, { marginBottom: -8 * point }]}>
        <AtlasSpeech text={atlasLine} delay={reduced ? 0 : COMPLETE_BEATS.line} tail="bottom" tailAlign="center" maxWidth={300} />
      </View>

      {/* ONE VoiceOver stop, named after the lesson: the picture has nothing else to say. */}
      <View style={{ width: screen.width, height: (VICTORY_SIZE[1] - 2 * BLEED) * point }} pointerEvents="none" accessible accessibilityRole="image" accessibilityLabel={`${lessonTitle}, complete`}>
        <VoxelStage
          scene={victoryBody}
          loose={victoryLoose}
          clock={clock}
          quick={VICTORY.calm}
          size={[wide, VICTORY_SIZE[1]]}
          width={wide * point}
          style={[styles.art, { top: -BLEED * point, left: (screen.width - wide * point) / 2 }]}
        />
      </View>

      <Animated.View style={titleStyle}>
        <ThemedText type="display" accessibilityRole="header" maxFontSizeMultiplier={1.6} style={styles.title}>
          {perfect ? 'Perfect lesson!' : 'Lesson complete!'}
        </ThemedText>
      </Animated.View>

      {/* One row. flexWrap stays so the largest Dynamic Type sizes break it onto two lines rather
          than pushing the streak chip off the right edge. */}
      <Animated.View key={chipsLive ? 'live' : 'wait'} style={[styles.rewardRow, chipsStyle]}>
        <View style={[chip, { backgroundColor: theme.primary + '1F', borderColor: theme.primary + '4D' }]}>
          <NumberRollup value={xp} steady prefix="+" suffix=" XP" duration={COUNT_MS} type="heading" style={{ color: theme.iconLilac, fontSize: chipText }} />
        </View>
        <View style={[chip, { backgroundColor: theme.iconGold + '18', borderColor: theme.iconGold + '40' }]}>
          <PixelSpriteView sprite={coinSprite} size={18} play={chipsLive && !coinSpun && !reduced ? 'once' : 'none'} />
          <NumberRollup value={coins} steady prefix="+" duration={COUNT_MS} type="heading" style={{ color: theme.iconGold, fontSize: FontSize.body }} />
        </View>
        <View style={[chip, { backgroundColor: theme.streak + '18', borderColor: theme.streak + '40' }]}>
          <PixelSpriteView sprite={flameSprite} size={18} play={chipsLive ? 'once' : 'none'} />
          <NumberRollup value={streakDays} steady suffix=" day streak" duration={COUNT_MS} type="heading" style={{ color: theme.streak, fontSize: chipText }} />
        </View>
        {/* Rides the chips beat: one row of numbers, not a second entrance. */}
        {stats ? (
          <ThemedText type="bodyMedium" style={styles.stats}>{stats}</ThemedText>
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', width: '100%' },
  art: { position: 'absolute' },
  title: { textAlign: 'center', marginTop: Spacing.two, paddingHorizontal: Spacing.two },
  rewardRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: Spacing.two, marginTop: Spacing.three },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, paddingVertical: 10, borderRadius: Radius.pill, borderWidth: 1 },
  chipTight: { paddingHorizontal: 11 },
  line: { minHeight: 48, justifyContent: 'flex-end', alignItems: 'center', zIndex: 1 },
  stats: { width: '100%', textAlign: 'center' },
});

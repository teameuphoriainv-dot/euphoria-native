/**
 * The streak, sitting straight on the page: number, week, and nothing around them.
 *
 * No card. Home used to be four outlined grey boxes of equal weight in a column, which the owner
 * called plain and not premium. Here only the things you act on get a surface.
 */
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { PIConfetti, type PIConfettiMethods } from 'react-native-fast-confetti';
import { useShallow } from 'zustand/react/shallow';

import { CleanIcon } from '@/components/art/block-art';
import { ThemedText } from '@/components/themed-text';
import { STREAK_DOT, WeekStreak } from '@/components/week-streak';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import * as Haptics from '@/lib/haptics';
import { useApp } from '@/lib/store';

export function StreakSection() {
  const theme = useTheme();
  // Live (streakNow): after a break the stored streak is stale until the next activity, and this
  // must say "Earn back" / "Fresh start" rather than a number that is already gone.
  const { streak, repairLost, repairLeft, repairDeadline } = useApp(useShallow((s) => s.streakNow()));
  const bestStreak = useApp((s) => s.bestStreak ?? 0);
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0
  // Only the streak is recorded, not per-day history, so fill backwards from today and stop.
  const isDone = (i: number) => i <= todayIdx && todayIdx - i < streak;

  /* The streak advancing while Home is mounted (back from a lesson) is earned, so it bursts once
     from today's circle. Opening Home never replays an old win. */
  const reduced = useReducedMotion();
  const confetti = useRef<PIConfettiMethods>(null);
  const [blastAt, setBlastAt] = useState({ x: 0, y: 0 });
  const prevStreak = useRef(streak);
  useEffect(() => {
    if (streak > prevStreak.current) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      confetti.current?.restart();
    }
    prevStreak.current = streak;
  }, [streak]);

  /* Never "streak lost": an open earn-back says how to win it back, and a past best frames day 1
     as a fresh start (streak safety net). */
  const title = repairLost
    ? `Earn back your ${String(repairLost)} day streak`
    : streak > 0
      ? `${String(streak)} day streak`
      : bestStreak > 0 ? 'Fresh start' : 'Start your streak';
  const note = repairLost
    ? `${String(repairLeft)} ${repairLeft === 1 ? 'lesson' : 'lessons'} ${repairDeadline ? `by ${new Date(repairDeadline).toLocaleString('en-US', { weekday: 'short', hour: 'numeric' })}` : 'within 48 hours'}`
    : streak === 0 && bestStreak > 0 ? `Your best is ${String(bestStreak)} days` : null;

  return (
    <View style={styles.wrap}>
      <View style={styles.head}>
        <CleanIcon name="flame" size={30} style={streak === 0 ? styles.unlit : undefined} />
        <ThemedText type="title" maxFontSizeMultiplier={1.6} style={styles.title}>{title}</ThemedText>
        {note ? <ThemedText type="bodyMedium" themeColor="mutedForeground">{note}</ThemedText> : null}
      </View>
      <WeekStreak
        isDone={isDone}
        todayIdx={todayIdx}
        onRowLayout={(x, y, w) => setBlastAt({ x: x + ((todayIdx + 0.5) * w) / 7, y: y + 23 + (STREAK_DOT + 6) / 2 })}
      />
      {!reduced && (
        <PIConfetti ref={confetti} autoplay={false} fadeOutOnEnd containerStyle={StyleSheet.absoluteFill}>
          <PIConfetti.Origin blastPosition={blastAt} count={70} colors={[theme.primary, theme.iconLilac, theme.streak, theme.success]}>
            <PIConfetti.Flake size={7} />
          </PIConfetti.Origin>
        </PIConfetti>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.three },
  head: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: Spacing.two },
  title: { flexGrow: 1, fontSize: FontSize.titleSm, lineHeight: 28 },
  /* No streak yet: the flame is there but not lit. */
  unlit: { opacity: 0.35 },
});

/**
 * Today's three quests as one soft panel. Each row says what to do, shows how far along it is, and
 * takes you there: a quest you cannot tap is a chore list.
 */
import { router, type Href } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';

import { CleanIcon, type CleanIconName } from '@/components/art/block-art';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import * as Haptics from '@/lib/haptics';
import { questsComplete, questsForToday, type Quest, type QuestKind } from '@/lib/quests';
import { useApp } from '@/lib/store';
import { ProgressFill } from '@/shared/motion/progress-fill';
import { RewardPop } from '@/shared/motion/reward-pop';
import { SpringPressable } from '@/shared/motion/spring-pressable';

const QUEST_ICON: Record<QuestKind, CleanIconName> = {
  lesson: 'book',
  goal: 'target',
  trade: 'chartUp',
  guide: 'newspaper',
  game: 'controller',
};

const QUEST_ROUTE: Record<QuestKind, Href> = {
  lesson: '/learn',
  goal: '/learn',
  trade: '/trade',
  guide: '/digest',
  game: '/games',
};

const questKey = (q: Quest) => `${q.kind}:${String(q.of)}`;

export function QuestList() {
  const theme = useTheme();
  const [now] = useState(() => new Date());
  const state = useApp(
    useShallow((st) => ({
      lastActiveDay: st.lastActiveDay,
      minutesToday: st.minutesToday,
      lessonsToday: st.lessonsToday,
      valueHistory: st.valueHistory,
      guidesDay: st.guidesDay,
      guidesToday: st.guidesToday,
      lastGameDay: st.lastGameDay,
      profile: st.profile,
      streak: st.streak,
      completedLessons: st.completedLessons,
      isPro: st.isPro,
    })),
  );
  const quests = useMemo(() => questsForToday(state, now), [state, now]);
  const doneCount = quests.filter((q) => q.done).length;

  /* A quest that turns done WHILE Home is mounted pops its check. Ones already done at mount just
     render, so opening Home never replays old wins. */
  const [doneAtMount] = useState(() => new Set(quests.filter((q) => q.done).map(questKey)));
  const prevDone = useRef(doneCount);
  useEffect(() => {
    if (doneCount > prevDone.current) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    prevDone.current = doneCount;
  }, [doneCount]);

  const allDone = questsComplete(quests);
  const claimQuestReward = useApp((st) => st.claimQuestReward);
  useEffect(() => {
    if (allDone) claimQuestReward();
  }, [allDone, claimQuestReward]);

  return (
    <View style={styles.wrap}>
      <ThemedText type="heading">Today&apos;s quests</ThemedText>
      <View style={[styles.panel, { backgroundColor: theme.card }]}>
        {quests.map((q) => {
          const check = (
            <View style={[styles.check, { backgroundColor: theme.success }]}>
              <UIcon name="check" size={15} color={theme.primaryForeground} strokeWidth={3} />
            </View>
          );
          return (
            <SpringPressable
              key={questKey(q)}
              scaleTo={0.98}
              disabled={q.done}
              onPress={() => router.push(QUEST_ROUTE[q.kind])}
              accessibilityRole="button"
              accessibilityLabel={`${q.title}, ${q.done ? 'done' : `${String(q.at)} of ${String(q.of)}`}`}
              style={styles.row}>
              <CleanIcon name={QUEST_ICON[q.kind]} size={34} />
              <View style={styles.body}>
                <ThemedText type="bodyMedium" style={{ color: q.done ? theme.mutedForeground : theme.text }}>{q.title}</ThemedText>
                {!q.done && (
                  <View style={[styles.track, { backgroundColor: theme.muted }]}>
                    <ProgressFill ratio={q.of > 0 ? q.at / q.of : 0} color={theme.streak} style={styles.fill} />
                  </View>
                )}
              </View>
              {q.done
                ? doneAtMount.has(questKey(q)) ? check : <RewardPop>{check}</RewardPop>
                : <ThemedText type="smallBold" themeColor="mutedForeground">{`${String(q.at)}/${String(q.of)}`}</ThemedText>}
            </SpringPressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.two + Spacing.one },
  panel: { borderRadius: Radius.xl, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two },
  row: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.two },
  body: { flex: 1, gap: Spacing.two },
  track: { height: 8, borderRadius: Radius.chip, overflow: 'hidden' },
  fill: { height: 8, borderRadius: Radius.chip },
  check: { width: 28, height: 28, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
});

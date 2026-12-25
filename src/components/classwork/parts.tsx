/** The pieces the class page, an assignment and a quiz share. */
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BlockArt } from '@/components/art/block-art';
import { CourseMark } from '@/components/art/course-mark';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { dueWords, type Work } from '@/lib/classwork/model';
import { SpringPressable } from '@/shared/motion/spring-pressable';

export function PageHeader({ title }: { title: string }) {
  const theme = useTheme();
  return (
    <View style={styles.header}>
      <SpringPressable
        onPress={() => { if (router.canGoBack()) router.back(); else router.replace('/you'); }}
        accessibilityRole="button"
        accessibilityLabel="Back"
        style={styles.back}>
        <UIcon name="chevronLeft" size={24} color={theme.text} />
      </SpringPressable>
      <ThemedText type="title" numberOfLines={1} style={styles.headerTitle}>{title}</ThemedText>
    </View>
  );
}

/** A course's own object for lessons, a bulb for a quiz, a star for anything a teacher marks by hand. */
export function WorkArt({ work, size }: { work: Work; size: number }) {
  if (work.a.kind === 'course' && work.a.course_id) return <CourseMark id={work.a.course_id} size={size} />;
  return <BlockArt name={work.a.kind === 'quiz' ? 'bulb' : 'star'} size={size} />;
}

/** "Due tomorrow, 2 of 5 lessons done". Late says so in words as well as in colour. */
export function DueLine({ work, now, center }: { work: Work; now: Date; center?: boolean }) {
  const theme = useTheme();
  const { cell, a } = work;
  const late = !!cell.due && new Date(cell.due) < now;
  const points = late && a.late_penalty > 0 ? `, ${String(a.late_penalty)} points off` : '';
  const part = a.kind === 'course' && a.lesson_numbers.length > 1 && work.finished.length > 0
    ? `, ${String(work.finished.length)} of ${String(a.lesson_numbers.length)} done` : '';
  return (
    <ThemedText type="small" style={[{ color: late ? theme.destructive : theme.mutedForeground }, center && styles.center]}>
      {dueWords(cell.due, now) + points + part}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one, marginLeft: -Spacing.two - Spacing.one },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: FontSize.titleSm },
  center: { textAlign: 'center' },
});

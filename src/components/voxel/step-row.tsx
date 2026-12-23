/** A minus and a plus with a reading between them: the tap for every drag that sets an amount. */
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { SpringPressable } from '@/shared/motion/spring-pressable';

export function StepRow({ name, reading, onStep, less = true, more = true, tight = false }: {
  name: string;
  /** Left out when the picture already shows it. */
  reading?: string;
  onStep: (by: 1 | -1) => void;
  less?: boolean;
  more?: boolean;
  /** Two or three of these share a row. */
  tight?: boolean;
}) {
  const key = (by: 1 | -1, on: boolean) => (
    <SpringPressable disabled={!on} onPress={() => onStep(by)} accessibilityLabel={`${by > 0 ? 'More' : 'Less'}, ${name}`}>
      <View style={[styles.key, tight && styles.keyTight, !on && styles.off]}>
        <View style={styles.bar} />
        {by > 0 ? <View style={[styles.bar, styles.upright]} /> : null}
      </View>
    </SpringPressable>
  );
  return (
    <View style={[styles.row, tight && styles.rowTight]}>
      {key(-1, less)}
      {reading ? <ThemedText style={styles.reading} accessibilityLiveRegion="polite" maxFontSizeMultiplier={1.4}>{reading}</ThemedText> : null}
      {key(1, more)}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
  rowTight: { gap: 6 },
  key: {
    width: 56,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: LessonColors.border,
    backgroundColor: LessonColors.backgroundSelected,
  },
  keyTight: { width: 46, height: 44 },
  off: { opacity: 0.4 },
  bar: { position: 'absolute', width: 14, height: 2.5, backgroundColor: LessonColors.text },
  upright: { transform: [{ rotate: '90deg' }] },
  // gives way and wraps: 'Growth per year 3%, doubles in 24 years' pushed both buttons off the screen
  reading: { ...LessonTypography.bodyMedium, lineHeight: 22, minWidth: 150, flexShrink: 1, color: LessonColors.text, textAlign: 'center' },
});

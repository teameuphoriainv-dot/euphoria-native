/** One quiz question: the same card while answering and while looking back at it. */
import { StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Fonts, FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { rightAnswer, type AnswerKeyEntry, type Question as Q, type QuestionGrade } from '@/lib/classwork/model';
import { SpringPressable } from '@/shared/motion/spring-pressable';

type Value = string | number | undefined;

export function Question({
  q, value, onChange, grade, answer, number,
}: {
  q: Q;
  value: Value;
  /** Left out when looking back: nothing can be changed. */
  onChange?: (v: string | number) => void;
  grade?: QuestionGrade;
  answer?: AnswerKeyEntry;
  /** Shown when looking back, where all the questions are on one page. */
  number?: number;
}) {
  const theme = useTheme();
  const paint = { color: theme.text, backgroundColor: theme.card };
  const right = answer && rightAnswer(q, answer);
  const verdict = grade && (grade.earned === null ? 'Your teacher is reading this one' : `${String(grade.earned)} of ${String(grade.max)} ${grade.max === 1 ? 'point' : 'points'}`);
  return (
    <View style={styles.wrap}>
      <ThemedText type="heading">{number === undefined ? q.prompt : `${String(number)}. ${q.prompt}`}</ThemedText>
      {onChange && q.points > 1 && <ThemedText type="small" themeColor="mutedForeground">{`Worth ${String(q.points)} points`}</ThemedText>}
      {q.lookFor && q.lookFor.length > 0 && (
        <View style={styles.lookFor}>
          <ThemedText type="smallBold">For full points:</ThemedText>
          {q.lookFor.map((l) => <ThemedText key={l} type="small" themeColor="mutedForeground">{l}</ThemedText>)}
        </View>
      )}

      {q.type === 'choice' ? (
        <View style={styles.options} accessibilityRole="radiogroup">
          {q.options?.map((o, i) => {
            const on = value !== undefined && Number(value) === i;
            const tone = !on ? 'transparent' : grade?.correct === false ? theme.destructive : grade?.correct ? theme.success : theme.primary;
            return (
              <SpringPressable
                key={`${String(i)}-${o}`}
                scaleTo={0.98}
                disabled={!onChange}
                onPress={() => onChange?.(i)}
                accessibilityRole="radio"
                accessibilityState={{ checked: on, disabled: !onChange }}
                style={[styles.option, { backgroundColor: theme.card, borderColor: tone }]}>
                <View style={[styles.dot, { borderColor: on ? tone : theme.mutedForeground, backgroundColor: tone }]}>
                  {on && <UIcon name={grade?.correct === false ? 'close' : 'check'} size={14} color={theme.primaryForeground} strokeWidth={3} />}
                </View>
                <ThemedText type="body" style={styles.optionWords}>{o}</ThemedText>
              </SpringPressable>
            );
          })}
        </View>
      ) : !onChange ? (
        <View style={[styles.said, { backgroundColor: theme.card }]}>
          <ThemedText type="body" themeColor={value === undefined || value === '' ? 'mutedForeground' : undefined}>{value === undefined || value === '' ? 'Left blank' : String(value)}</ThemedText>
        </View>
      ) : q.type === 'written' ? (
        <TextInput accessibilityLabel={q.prompt} value={String(value ?? '')} onChangeText={onChange} multiline maxLength={8000}
          placeholder="Write your answer" placeholderTextColor={theme.mutedForeground} textAlignVertical="top" style={[styles.input, styles.long, paint]} />
      ) : (
        <TextInput accessibilityLabel={q.prompt} value={String(value ?? '')} onChangeText={onChange} maxLength={300} autoCorrect={false}
          keyboardType={q.type === 'number' ? 'numbers-and-punctuation' : 'default'} returnKeyType="done"
          placeholder={q.type === 'number' ? 'Type a number' : 'Type your answer'} placeholderTextColor={theme.mutedForeground} style={[styles.input, paint]} />
      )}

      {verdict && <ThemedText type="smallBold" style={{ color: grade.correct === false ? theme.destructive : grade.correct ? theme.success : theme.mutedForeground }}>{verdict}</ThemedText>}
      {right && (grade?.correct === false || q.type === 'written') && (
        <ThemedText type="body">{`${q.type === 'written' ? 'A strong answer' : 'Right answer'}: ${right}`}</ThemedText>
      )}
      {answer?.explanation && <ThemedText type="body" themeColor="mutedForeground">{answer.explanation}</ThemedText>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.two + Spacing.one },
  lookFor: { gap: 2 },
  options: { gap: Spacing.two + Spacing.one, marginTop: Spacing.one },
  option: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, borderRadius: Radius.lg, borderWidth: 2, paddingHorizontal: Spacing.three, paddingVertical: Spacing.three, minHeight: 56 },
  optionWords: { flex: 1 },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  said: { borderRadius: Radius.lg, padding: Spacing.three },
  input: { minHeight: 56, borderRadius: Radius.lg, paddingHorizontal: Spacing.three, paddingVertical: Spacing.three, fontFamily: Fonts.body, fontSize: FontSize.body },
  long: { minHeight: 180 },
});

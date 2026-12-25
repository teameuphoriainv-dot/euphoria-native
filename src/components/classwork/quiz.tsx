/**
 * Take a teacher's quiz, or look back at one. One question to a screen, like a lesson, with every
 * answer kept on the phone until it is handed in. The rules (tries, late work, what may be shown)
 * are the server's; this only mirrors them so a button that would be refused is not offered.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { BlockArt } from '@/components/art/block-art';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { SlabButton } from '@/components/ui/button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { dropDraft, quizReview, readable, readDraft, saveDraft, startAssignment, submitQuiz, type QuizResult } from '@/lib/classwork';
import { dueWords, isBlank, type AnswerKey, type Answers, type Work } from '@/lib/classwork/model';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { PageHeader } from './parts';
import { Question } from './question';

const count = (n: number, one: string, many = `${one}s`) => `${String(n)} ${n === 1 ? one : many}`;

export function Quiz({ work, now }: { work: Work; now: Date }) {
  const theme = useTheme();
  const width = Math.min(useWindowDimensions().width, MaxContentWidth);
  const { a, sub, cell, closed } = work;
  const questions = a.questions ?? [];
  const used = sub?.attempt ?? 0;
  // Once a teacher has read it, or is about to, another try would throw their work away.
  const teacherHasIt = sub?.status === 'submitted' || cell.overridden;

  const [answers, setAnswers] = useState<Answers>({});
  /** null: the opening page. 0 and up: a question. questions.length: the check before handing in. */
  const [at, setAt] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(used);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [key, setKey] = useState<AnswerKey | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const left = closed || teacherHasIt || result?.status === 'submitted' ? 0 : a.max_attempts - (result?.attempt ?? used);
  const looking = result !== null || (used > 0 && at === null);

  useEffect(() => {
    let on = true;
    void readDraft(a.id, attempt).then((d) => { if (on) setAnswers(d); });
    return () => { on = false; };
  }, [a.id, attempt]);

  // The answers may be shown once every try is used, and only if the teacher allows it.
  useEffect(() => {
    if (!looking || !a.show_results || used < a.max_attempts) return;
    let on = true;
    quizReview(a.id).then((k) => { if (on) setKey(k); }).catch(() => undefined);
    return () => { on = false; };
  }, [looking, a.id, a.show_results, a.max_attempts, used]);

  const set = (id: string, v: string | number) => {
    const next = { ...answers, [id]: v };
    setAnswers(next);
    void saveDraft(a.id, attempt, next);
  };
  const begin = () => {
    setError(null);
    if (result) {
      // Straight from one try into the next: `answers` still holds what was just handed in.
      setAttempt(result.attempt);
      setAnswers({});
      setResult(null);
      setAt(0);
    } else {
      const blank = questions.findIndex((q) => isBlank(answers[q.id]));
      setAt(blank < 0 ? questions.length : blank);
    }
    if (!sub) startAssignment(a.id).catch(() => undefined); // only tells the teacher it was started
  };
  const handIn = () => {
    setBusy(true);
    setError(null);
    submitQuiz(a.id, answers)
      .then((r) => {
        void dropDraft(a.id, attempt);
        setResult(r);
        setAt(null);
      })
      .catch((e: unknown) => { setError(readable(e)); })
      .finally(() => { setBusy(false); });
  };

  /* ── ANSWERING ── */
  if (at !== null) {
    const q = questions[at];
    const blanks = questions.filter((x) => isBlank(answers[x.id])).length;
    return (
      <View style={styles.fill}>
        <View style={styles.bar}>
          <SpringPressable onPress={() => { setAt(null); }} accessibilityRole="button" accessibilityLabel="Finish later. Your answers are kept." style={styles.close}>
            <UIcon name="close" size={22} color={theme.text} />
          </SpringPressable>
          <ProgressBar value={at / questions.length} height={8} />
        </View>
        <ScrollView key={at} style={styles.fill} contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
          {q ? (
            <>
              <ThemedText type="smallBold" themeColor="mutedForeground">{`Question ${String(at + 1)} of ${String(questions.length)}`}</ThemedText>
              <Question q={q} value={answers[q.id]} onChange={(v) => { set(q.id, v); }} />
            </>
          ) : (
            <>
              <ThemedText type="title">{blanks ? 'Almost there' : 'Ready to hand it in?'}</ThemedText>
              <ThemedText type="body" themeColor="mutedForeground">
                {blanks ? `You left ${count(blanks, 'question')} blank. A blank answer earns no points.` : 'You answered every question. Tap a number to check one.'}
              </ThemedText>
              <View style={styles.numbers}>
                {questions.map((x, i) => {
                  const empty = isBlank(answers[x.id]);
                  return (
                    <SpringPressable key={x.id} onPress={() => { setAt(i); }} accessibilityRole="button"
                      accessibilityLabel={`Question ${String(i + 1)}, ${empty ? 'blank' : 'answered'}`}
                      style={[styles.number, { backgroundColor: empty ? theme.card : theme.primary, borderColor: empty ? theme.warning : theme.primary }]}>
                      <ThemedText type="heading" maxFontSizeMultiplier={1.4} style={{ color: empty ? theme.text : theme.primaryForeground }}>{i + 1}</ThemedText>
                    </SpringPressable>
                  );
                })}
              </View>
              {error && <ThemedText type="body" accessibilityLiveRegion="polite" style={{ color: theme.destructive }}>{error}</ThemedText>}
            </>
          )}
        </ScrollView>
        <View style={styles.foot}>
          {at > 0 && (
            <SpringPressable onPress={() => { Keyboard.dismiss(); setAt(at - 1); }} accessibilityRole="button" style={styles.backWord}>
              <ThemedText type="bodyMedium" themeColor="mutedForeground">Back</ThemedText>
            </SpringPressable>
          )}
          {q
            ? <SlabButton label={isBlank(answers[q.id]) ? 'Skip' : 'Next'} tone="neutral" style={styles.grow} onPress={() => { Keyboard.dismiss(); setAt(at + 1); }} />
            : <SlabButton label={blanks ? 'Hand in anyway' : 'Hand in'} tone="neutral" style={styles.grow} loading={busy} onPress={handIn} />}
        </View>
      </View>
    );
  }

  /* ── BEFORE AND AFTER ── */
  const status = result?.status ?? sub?.status;
  const score = result ? result.score : cell.score;
  const grades = result ? result.grades : a.show_results ? sub?.question_grades : null;
  const said = result ? answers : (sub?.answers ?? {});
  const keyNow = result?.key ?? key;
  const waiting = status === 'submitted';
  const proud = looking && (score === null || score >= 80);
  const line = !looking ? (closed ? 'This one is closed now.' : 'Take your time. I saved you a seat!')
    : waiting ? 'Handed in! Your turn, teacher.'
      : score === null ? 'Handed in. Nice work!' : score >= 80 ? 'Look at you go!' : "Good try. Let's look it over.";
  return (
    <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
      <PageHeader title={looking ? a.title : 'Quiz'} />
      <View style={styles.scene}>
        <AtlasScene id="quiz" accent={theme.primary} width={width} line={line} expression={proud ? 'proud' : 'happy'}
          object={<BlockArt name={proud ? 'trophy' : 'bulb'} size={SCENE_OBJECT} />} />
      </View>
      <View style={styles.hero}>
        <ThemedText type="title" style={styles.center}>
          {!looking ? a.title : waiting ? 'Handed in' : score === null ? 'Handed in' : `You got ${String(score)}%`}
        </ThemedText>
        <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
          {!looking
            ? `${count(questions.length, 'question')}. ${dueWords(cell.due, now)}.${a.max_attempts > 1 ? ` You get ${count(a.max_attempts, 'try', 'tries')}.` : ''}`
            : waiting ? 'Your teacher still has to read your written answers.'
              : left > 0 ? `${count(left, 'try', 'tries')} left. Your best score counts.` : closed ? 'This quiz is closed.' : 'That was your last try.'}
        </ThemedText>
      </View>
      {cell.feedback && !result && (
        <View style={[styles.note, { borderLeftColor: theme.iconLilac }]}>
          <ThemedText type="smallBold" style={{ color: theme.iconLilac }}>From your teacher</ThemedText>
          <ThemedText type="body">{cell.feedback}</ThemedText>
        </View>
      )}
      {!looking && a.instructions && <ThemedText type="body">{a.instructions}</ThemedText>}
      {left > 0 && questions.length > 0 && (
        <SlabButton label={!result && Object.keys(answers).length ? 'Keep going' : looking ? 'Try again' : 'Start'} tone="neutral" full
          onPress={begin} />
      )}
      {looking && left === 0 && <SlabButton label="Back to my class" tone="neutral" full onPress={() => { if (router.canGoBack()) router.back(); else router.replace('/classwork'); }} />}
      {looking && (grades || Object.keys(said).length > 0) && (
        <View style={styles.review}>
          {questions.map((q, i) => <Question key={q.id} q={q} number={i + 1} value={said[q.id]} grade={grades?.[q.id]} answer={keyNow?.[q.id]} />)}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grow: { flex: 1 },
  center: { textAlign: 'center' },
  page: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.three, paddingBottom: Spacing.five, gap: Spacing.four },
  bar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingHorizontal: Spacing.two, paddingRight: Spacing.four },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  foot: { flexDirection: 'row', gap: Spacing.two + Spacing.one, padding: Spacing.three, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' },
  backWord: { minWidth: 72, minHeight: 44, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two + Spacing.one },
  number: { width: 52, height: 52, borderRadius: Radius.lg, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  scene: { marginHorizontal: -Spacing.three, marginTop: -Spacing.three, marginBottom: -Spacing.two },
  hero: { gap: Spacing.one },
  note: { borderLeftWidth: 3, paddingLeft: Spacing.three, gap: Spacing.one },
  review: { gap: Spacing.five, marginTop: Spacing.two },
});

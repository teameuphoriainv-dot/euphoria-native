/**
 * Join a class: type the code, SEE whose class it is, then join. The class is shown first because
 * one wrong letter can be somebody else's class, and joining is what lets a teacher see your work.
 */
import { useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { SlabButton } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { Fonts, FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { joinClass, lookupClass, readable, type FoundClass } from '@/lib/classwork';

const CODE_LENGTH = 6;

export function JoinForm({ onJoined }: { onJoined?: () => void }) {
  const theme = useTheme();
  const [code, setCode] = useState('');
  const [found, setFound] = useState<FoundClass | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** The code on screen. A slow answer about an older one is dropped, or the wrong class would show. */
  const latest = useRef('');

  const look = (typed: string) => {
    const next = typed.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);
    latest.current = next;
    setCode(next);
    setFound(null);
    setError(null);
    setBusy(false);
    if (next.length < CODE_LENGTH) return;
    setBusy(true);
    lookupClass(next)
      .then((c) => {
        if (latest.current !== next) return;
        Keyboard.dismiss();
        if (!c) setError('No class uses that code. Check it with your teacher.');
        else if (c.alreadyIn) setError('You are already in this class.');
        else if (!c.joinOpen) setError('Your teacher has closed this class to new students.');
        else if (c.full) setError('This class is full.');
        else setFound(c);
      })
      .catch((e: unknown) => { if (latest.current === next) setError(readable(e)); })
      .finally(() => { if (latest.current === next) setBusy(false); });
  };

  const join = () => {
    setBusy(true);
    setError(null);
    joinClass(code)
      .then(() => {
        setCode('');
        setFound(null);
        onJoined?.();
      })
      .catch((e: unknown) => { setError(readable(e)); })
      .finally(() => { setBusy(false); });
  };

  return (
    <View style={styles.form}>
      {/* Gone once the class is found, so the Join button fits on a small iPhone. */}
      {!found && <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>Type the 6 letters and numbers your teacher gave you.</ThemedText>}
      <TextInput
        value={code}
        onChangeText={look}
        placeholder="CODE"
        placeholderTextColor={theme.mutedForeground}
        accessibilityLabel="Class code, 6 letters and numbers"
        autoCapitalize="characters"
        autoCorrect={false}
        autoComplete="off"
        returnKeyType="done"
        maxFontSizeMultiplier={1.4}
        style={[styles.code, { color: theme.text, backgroundColor: theme.card }]}
      />
      {busy && !found && <ActivityIndicator color={theme.primary} />}
      {error && <ThemedText type="body" accessibilityLiveRegion="polite" style={[styles.center, { color: theme.destructive }]}>{error}</ThemedText>}
      {found && (
        <>
          <Panel style={styles.found}>
            <ThemedText type="heading" style={styles.center}>{found.className}</ThemedText>
            <ThemedText type="body" themeColor="mutedForeground" style={styles.center}>
              {[found.teacherName, found.period].filter(Boolean).join(', ')}
            </ThemedText>
          </Panel>
          <SlabButton label="Join this class" tone="neutral" full loading={busy} onPress={join} />
          <ThemedText type="small" themeColor="mutedForeground" style={styles.center}>
            Your teacher will see the lessons you finish in the app and your scores on them.
          </ThemedText>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.three },
  center: { textAlign: 'center' },
  code: {
    height: 72, borderRadius: Radius.xl, textAlign: 'center', padding: 0,
    fontFamily: Fonts.black, fontSize: FontSize.displayLg, letterSpacing: 8,
  },
  found: { paddingVertical: Spacing.three, gap: Spacing.one },
});

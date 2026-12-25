/**
 * The avatar picker.
 *
 * Games let you choose a face before they let you buy one, and Euphoria let you do neither: your
 * mark in the league standings was the first letter of your name in a circle. This is that screen.
 *
 * A GRID, NOT A LIST, and the difference matters here. You are choosing between pictures, so the
 * pictures have to be comparable at a glance — a list forces a scroll and a serial comparison for
 * a decision that is entirely visual. Four across is what fits a 28-item set on one screen at a
 * size where the sprites still read.
 *
 * SELECTION IS IMMEDIATE. No Save button, no confirm. The choice is free, reversible and visible
 * everywhere the moment it is made, so a commit step would be ceremony around nothing.
 *
 * YOU STAY ON SCREEN (2026-12-24): the lit platform from Profile sits above the scroll, so a face or a
 * banner picked at the bottom of the page still changes in front of you.
 */
import { router } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { InputAccessoryView, Keyboard, Platform, ScrollView, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { BottomTabInset, FontSize, Fonts, MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { avatarFor, CHARACTER_AVATARS, MARK_AVATARS, type Avatar } from '@/lib/avatars';
import { PixelSpriteView } from '@/lib/pixel';
import { useShallow } from 'zustand/react/shallow';

import { NAME_MAX, useApp } from '@/lib/store';
import { achievementById, pickAchievementState } from '@/lib/achievements';
import { BANNERS, unlockedBanners } from '@/lib/banners';
import { ProfileStage } from '@/components/profile-stage';
import { CleanIcon } from '@/components/art/block-art';
import { Panel } from '@/components/ui/panel';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { STAGGER_CAP } from '@/shared/motion/tokens';

const PROFILE_AVATAR_KEYBOARD_ACCESSORY_ID = 'profile-avatar-name-keyboard-accessory';

/** One face. Extracted so the two groups are provably the same control, not two lookalikes. */
function Face({ label, on, onPress, delay, children }: { label: string; on: boolean; onPress: () => void; delay: number; children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.cell}>
      <RiseIn delay={delay}>
        <SpringPressable
          onPress={onPress}
          style={styles.face}
          accessibilityRole="radio"
          accessibilityState={{ selected: on }}
          accessibilityLabel={label}>
          <View style={[styles.disc, { backgroundColor: on ? theme.primary + '2E' : theme.backgroundSelected, borderColor: on ? theme.primary : theme.backgroundSelected }]}>
            {children}
          </View>
          <ThemedText type={on ? 'smallBold' : 'small'} themeColor={on ? 'text' : 'mutedForeground'} numberOfLines={1} maxFontSizeMultiplier={1.4}>
            {label}
          </ThemedText>
        </SpringPressable>
      </RiseIn>
    </View>
  );
}

export default function AvatarPicker() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  // The face you are WEARING: before you ever pick one, that is the first character.
  const avatarId = (avatarFor(useApp((s) => s.avatarId)) ?? CHARACTER_AVATARS[0]).id;
  const setAvatarId = useApp((s) => s.setAvatarId);
  const bannerId = useApp((s) => s.bannerId);
  const setBannerId = useApp((s) => s.setBannerId);
  // `profile.name` is nullable — onboarding can be skipped — so the fallback is the label the
  // rest of the app already uses for an unnamed account rather than an empty banner.
  const name = useApp((s) => s.profile.name ?? 'You');
  const titleId = useApp((s) => s.titleId);
  const setDisplayName = useApp((s) => s.setDisplayName);

  /*
   * The whole store, ONCE, for the achievement predicates — and then narrowed.
   *
   * `unlockedBanners` needs an AchievementState, which is many fields, so useShallow over exactly
   * those is the right shape: the same reasoning that took Home off `useApp((st) => st)`, applied
   * before this screen could acquire the same defect.
   */
  const achState = useApp(useShallow(pickAchievementState));
  const unlocked = useMemo(() => new Set(unlockedBanners(achState).map((b) => b.id)), [achState]);

  /*
   * The name is edited in a LOCAL draft and committed on blur, not on every keystroke.
   *
   * Writing straight to the store per character would persist to AsyncStorage on every letter and
   * re-render every subscriber of profile.name mid-word. The draft also lets the field hold an
   * empty string while you clear it — the store REJECTS empty, so a store-backed input would fight
   * the user's backspace and snap the old name back under their cursor.
   */
  /*
   * Seeded from the RAW value, not from `name`. `name` falls back to the literal "You" for an
   * account that skipped onboarding, and seeding the draft with it meant tapping into the field and
   * tapping straight out fired commitName("You") — which the store accepts, since it is non-empty
   * after trimming. A placeholder would have been silently promoted to a real chosen name.
   * The banner preview still reads `draft || name`, so it keeps showing "You" until you type.
   */
  const [draft, setDraft] = useState(() => useApp.getState().profile.name ?? '');
  const commitName = () => {
    setDisplayName(draft);
    // Re-seat from the store, so the trim/cap/reject rules are visible instead of leaving the
    // field showing something that was never saved.
    setDraft(useApp.getState().profile.name ?? '');
  };

  const earnedTitle = titleId ? achievementById(titleId)?.title ?? '' : '';
  const stageW = Math.min(width, MaxContentWidth) - Spacing.three * 2;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <AmbientBackground starCount={25} glow={false} />

      <View style={styles.header}>
        <SpringPressable
          scaleTo={0.85}
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Back">
          <UIcon name="chevronLeft" size={22} color={theme.mutedForeground} />
        </SpringPressable>
        <ThemedText type="title" accessibilityRole="header">Avatar and banner</ThemedText>
      </View>

      {/* A LIVE PREVIEW, above the scroll. Every control below changes this exact picture. */}
      <View style={styles.preview}>
        <ProfileStage id="avatar" width={stageW} name={draft || name} title={earnedTitle} bannerId={bannerId} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.column}>
        <ThemedText type="heading" accessibilityRole="header">Name</ThemedText>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          inputAccessoryViewID={Platform.OS === 'ios' ? PROFILE_AVATAR_KEYBOARD_ACCESSORY_ID : undefined}
          onBlur={commitName}
          onSubmitEditing={commitName}
          returnKeyType="done"
          maxLength={NAME_MAX}
          placeholder="Your name"
          placeholderTextColor={theme.mutedForeground}
          accessibilityLabel="Display name"
          style={[styles.input, { color: theme.text, backgroundColor: theme.card }]}
        />
        {/* Only near the limit. A counter under a four letter name is noise. */}
        {draft.length >= NAME_MAX - 4 ? (
          <ThemedText type="small" themeColor="mutedForeground">{`${String(draft.length)} of ${String(NAME_MAX)} letters`}</ThemedText>
        ) : null}

        {Platform.OS === 'ios' ? (
          <InputAccessoryView nativeID={PROFILE_AVATAR_KEYBOARD_ACCESSORY_ID}>
            <View style={[styles.keyboardAccessory, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
              <SpringPressable
                haptic={false}
                accessibilityLabel="Done editing"
                onPress={() => Keyboard.dismiss()}
                style={styles.keyboardDoneButton}>
                <ThemedText type="body" style={{ color: theme.iconLilac }}>
                  Done
                </ThemedText>
              </SpringPressable>
            </View>
          </InputAccessoryView>
        ) : null}

        <ThemedText type="heading" accessibilityRole="header" style={styles.group}>Characters</ThemedText>
        <Panel style={styles.grid}>
          {/* No Atlas here. Your picture is YOU (profile-avatar.tsx draws a person for the 'atlas' id on
              purpose), so until 2026-12-24 tapping his tile showed somebody else's face. */}
          {CHARACTER_AVATARS.map((a: Avatar, i: number) => (
            <Face
              key={a.id}
              label={a.label}
              on={a.id === avatarId}
              onPress={() => setAvatarId(a.id)}
              delay={Math.min(i * 18, STAGGER_CAP)}>
              <PixelSpriteView sprite={a.sprite} size={40} />
            </Face>
          ))}
        </Panel>

        <ThemedText type="heading" accessibilityRole="header" style={styles.group}>Marks</ThemedText>
        <Panel style={styles.grid}>
          {MARK_AVATARS.map((a: Avatar, i: number) => (
            <Face
              key={a.id}
              label={a.label}
              on={a.id === avatarId}
              onPress={() => setAvatarId(a.id)}
              delay={Math.min(i * 14, STAGGER_CAP)}>
              <PixelSpriteView sprite={a.sprite} size={38} />
            </Face>
          ))}
        </Panel>

        <ThemedText type="heading" accessibilityRole="header" style={styles.group}>Banner</ThemedText>
        <View style={styles.banners}>
          {BANNERS.map((b) => {
            const open = unlocked.has(b.id);
            const req = b.requires ? achievementById(b.requires) : null;
            const selected = bannerId === b.id;
            return (
              <SpringPressable
                key={b.id}
                disabled={!open}
                onPress={() => { setBannerId(b.id); }}
                style={styles.bannerCell}
                accessibilityRole="radio"
                accessibilityState={{ selected, disabled: !open }}
                accessibilityLabel={open ? `Use the ${b.label} banner` : `${b.label} banner, locked. ${req?.hint ?? ''}`}>
                <View style={[styles.swatch, { backgroundColor: b.band, borderColor: selected ? theme.primary : b.band }]}>
                  <CleanIcon name={b.motif} size={34} style={open ? undefined : styles.dim} />
                  <View style={styles.fill}>
                    <ThemedText type="bodyMedium" numberOfLines={1} maxFontSizeMultiplier={1.3} style={{ color: b.ink }}>{b.label}</ThemedText>
                    {/* What it takes, on the ones still locked. An open one needs no words. */}
                    {open ? null : (
                      <ThemedText type="small" numberOfLines={2} maxFontSizeMultiplier={1.3} style={{ color: b.ink }}>{req?.hint ?? 'Locked'}</ThemedText>
                    )}
                  </View>
                  {selected || !open ? <UIcon name={selected ? 'check' : 'lock'} size={16} color={b.ink} strokeWidth={2.4} /> : null}
                </View>
              </SpringPressable>
            );
          })}
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  fill: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingTop: Spacing.two, paddingBottom: Spacing.two },
  preview: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', paddingHorizontal: Spacing.three },
  scroll: { alignItems: 'center', paddingTop: Spacing.three, paddingBottom: BottomTabInset + Spacing.four },
  column: { width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing.three, gap: Spacing.two },
  group: { marginTop: Spacing.three },
  input: { fontFamily: Fonts.body, borderRadius: Radius.lg, paddingHorizontal: Spacing.three, minHeight: 52, fontSize: FontSize.bodyLg },
  keyboardAccessory: { minHeight: 46, borderTopWidth: StyleSheet.hairlineWidth, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: Spacing.three },
  keyboardDoneButton: { minWidth: 64, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.two, paddingTop: Spacing.three, paddingBottom: Spacing.one },
  /** Four across. 25% each with the gap taken as padding, so the wrap cannot round into three. */
  cell: { width: '25%', marginBottom: Spacing.three },
  face: { alignItems: 'center', gap: Spacing.one + Spacing.half },
  disc: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  banners: { gap: Spacing.two },
  bannerCell: { width: '100%' },
  swatch: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: Spacing.three, borderRadius: Radius.xl, borderWidth: 2, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two },
  dim: { opacity: 0.45 },
});

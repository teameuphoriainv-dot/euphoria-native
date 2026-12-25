/**
 * Auth — create-a-profile / sign-in. Apple + Google + email.
 *
 * The Apple and Google buttons are REAL as of the rejection fix. They previously called `enter`,
 * the same local function the email form uses, which signed the user in with no provider involved
 * at all — Apple rejected the app for it (Guideline 2.1(a), "unable to complete signing up with
 * Apple due to an error"). Provider logic lives in `lib/social-auth.ts`; this file only renders it.
 *
 * Two rules this screen must keep:
 *  - A cancel is NOT an error. Backing out of the Apple/Google sheet returns you here silently.
 *  - A provider that is not configured renders NO button. Never a button that cannot work.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  InputAccessoryView,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmbientBackground } from '@/components/ambient-background';
import { Atlas } from '@/components/atlas';
import { ProviderButton } from '@/components/provider-button';
import { ThemedText } from '@/components/themed-text';
import { SlabButton } from '@/components/ui/button';
import { Radius, Spacing, FontSize, Fonts } from '@/constants/theme';
import { hasAccount, type Profile } from '@/lib/onboarding-path';
import {
  AUTH_ENABLED,
  PASSWORD_MIN,
  registerAppleAuthorizationCode,
  signInWithIdToken,
  sendPasswordReset,
  signInWithEmail,
  signUpWithEmail,
} from '@/lib/auth';
import {
  appleAvailable,
  GOOGLE_ENABLED,
  signInWithApple,
  signInWithGoogle,
  type SocialIdentity,
} from '@/lib/social-auth';
import { useApp } from '@/lib/store';
import { useTheme } from '@/hooks/use-theme';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';

const PROFILE_CREATE_KEYBOARD_ACCESSORY_ID = 'profile-create-keyboard-accessory';

export default function Auth() {
  const theme = useTheme();
  const signIn = useApp((s) => s.signIn);
  const setProfile = useApp((s) => s.setProfile);
  const firstRunDoneAt = useApp((s) => s.profile.firstRunDoneAt);
  /*
   * WHERE TO GO AFTER SIGNING IN.
   *
   * `?next=paywall` means onboarding sent us here from the reveal step and is waiting to show its
   * last screen — return to it rather than dropping the user in the app, or the paywall is skipped
   * entirely and a brand-new user never sees the offer.
   *
   * Named, not an index, for the same reason startStep in onboarding.tsx is: an index would point
   * somewhere else the moment a step moves. Anything else (the entry gate, a returning user
   * signing back in) keeps the original destination.
   */
  const params = useLocalSearchParams<{ next?: string; mode?: string }>();
  const backToPaywall = params.next === 'paywall';
  /*
   * `firstRun=1` RIDES BACK WITH THE PAYWALL RETURN, and without it /start was unreachable.
   *
   * Onboarding freezes `enteredWithCompletedOnboarding` from `profile.completedAt` at mount, to
   * tell "a returning user opened the paywall from the You page" apart from "a new user is
   * finishing the flow". But completeOnboarding() stamps completedAt at the LOADER, two steps
   * before the account wall — so by the time /auth replaces onboarding and sends the user back
   * here, onboarding REMOUNTS with completedAt already set and reads its own first-run user as a
   * returning visitor. Every paywall exit then took the returning branch to Home.
   *
   * The consequence was that no new user ever reached /start, the guided first action, whose own
   * header explains it exists so onboarding does not end on a zero streak and an empty week strip.
   * And because firstRunDoneAt is written ONLY by /start, it stayed null forever — so a long-time
   * user signing back in later hit the branch below and got the first-run screen, which the note
   * on this function says must never happen.
   */
  const landing = (): string =>
    backToPaywall ? '/onboarding?step=paywall&firstRun=1' : firstRunDoneAt ? '/(tabs)/home' : '/start';
  /** A student who came from My class goes back to it, so their work is the next thing they see. */
  const leave = () => {
    if (params.next === 'classwork') router.dismissTo('/classwork' as never);
    else router.replace(landing() as never);
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  /** null until the OS answers. The Apple button renders only on `true` — an iPad on iOS 12 or an
   *  Android build must not show a button the platform cannot service. */
  const [appleOk, setAppleOk] = useState(false);
  const [busy, setBusy] = useState<'apple' | 'google' | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  /*
   * PASSWORD STATE, and it only does anything when AUTH_ENABLED.
   *
   * Everything below degrades to the original local-profile behaviour when the Supabase variables
   * are absent, which is deliberate: a build shipped without them must look and behave exactly as
   * this screen did before, not render a password field that cannot work.
   */
  const [password, setPassword] = useState('');
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const scrollRef = useRef<ScrollView>(null);
  const pageRef = useRef<View>(null!);
  /** Sits right above the first box. */
  const fieldsRef = useRef<View>(null);

  // The keyboard only makes room for the box being typed in, so the next one down stayed hidden.
  // Start the page at the first box instead, and all of them show.
  useEffect(() => {
    const up = Keyboard.addListener('keyboardDidShow', () => {
      fieldsRef.current?.measureLayout(pageRef.current, (_x, y) => { scrollRef.current?.scrollTo({ y: y - Spacing.two }); });
    });
    return () => { up.remove(); };
  }, []);
  // `?mode=signin` comes from the classwork page, where the student already has a login.
  const [mode, setMode] = useState<'signup' | 'signin'>(params.mode === 'signin' ? 'signin' : 'signup');
  const signingIn = mode === 'signin' && AUTH_ENABLED;
  const emailLabel = signingIn ? 'Email or username' : 'Email';
  const [pending, setPending] = useState(false);
  /** A non-error message, e.g. "check your inbox". Kept apart from authError so a success is not
   *  painted in the destructive colour. */
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    appleAvailable().then((ok) => {
      if (alive) setAppleOk(ok);
    });
    return () => {
      alive = false;
    };
  }, []);

  /** Lowercase, alphanumeric. Nobody should be forced to invent a handle, so an empty one is
   *  derived from the name; typing your own still wins. */
  const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20);

  /** Writes whatever was typed into the local profile and routes on. Shared by both paths, because
   *  a Supabase session still needs the local profile the rest of the app reads. */
  const land = () => {
    // This used to call signIn() and navigate, discarding everything typed above it. The profile
    // write is the point: a follow graph needs a name and handle for anyone to follow back.
    // Only write what was actually typed. Writing `|| null` unconditionally meant an existing
    // user signing back in with the fields blank had their saved name and handle WIPED, which
    // showed up on device as the greeting falling back to "Hey there".
    const patch: Partial<Profile> = {};
    if (name.trim()) patch.name = name.trim();
    /*
     * DERIVED FROM THE NAME, because the field is gone.
     *
     * The @handle input asked every new user to invent something that appears in exactly one place,
     * as a prefix to "Level n" on the profile header (you.tsx:317). That is not worth a form field
     * on the first screen of the app. Removing the INPUT does not remove the handle: this line
     * already fell back to the name whenever the field was left blank, which was most of the time.
     */
    const h = slug(name);
    if (h) patch.handle = h;
    if (email.trim()) patch.email = email.trim();
    setProfile(patch);
    signIn();
    // A brand new account gets one concrete thing to do; a returning user signing back in must
    // never see it. The stamp lives on the profile, so it survives a relaunch.
    leave();
  };

  /**
   * The button. Local-only when accounts are off, a real Supabase call when they are on.
   *
   * The guard is not defensive padding: `AUTH_ENABLED` is false in every build shipped so far, so
   * this branch is the behaviour that has already passed review once. It must keep working.
   */
  const enter = () => {
    if (!AUTH_ENABLED) {
      /*
       * AN EMAIL IS REQUIRED EVEN WITH SUPABASE OFF, and this is a deliberate change to the
       * local-only path.
       *
       * It used to call land() unconditionally: tapping the button with every field blank
       * "created an account" that wrote nothing. That was harmless while auth was the last
       * optional screen in the app. It is not harmless now that the tab layout refuses entry
       * without an account, because a blank submission would write no email, leave hasAccount()
       * false, and bounce the user straight back to this screen — an unescapable loop, and the
       * only way out of it would be deleting the app.
       *
       * So the local path now asks for the one field the gate reads. No password: there is no
       * server to check it against, and demanding one would be theatre.
       */
      if (!email.trim()) {
        setAuthError('Enter an email address to create your account.');
        return;
      }
      setAuthError(null);
      land();
      return;
    }
    const e = email.trim();
    if (!e || !password) {
      setAuthError(mode === 'signup' ? 'Enter an email address and a password.' : 'Enter your email or username, and your password.');
      return;
    }
    if (mode === 'signup' && password.length < PASSWORD_MIN) {
      setAuthError(`Passwords need at least ${String(PASSWORD_MIN)} characters.`);
      return;
    }
    setAuthError(null);
    setNotice(null);
    setPending(true);
    void (mode === 'signup' ? signUpWithEmail(e, password) : signInWithEmail(e, password))
      .then((r) => {
        if (!r.ok) {
          setAuthError(r.message);
          return;
        }
        /*
         * "Confirm email" is ON for this project, so a successful SIGN UP returns no session. The
         * user is not signed in yet and must not be routed onward as though they were; that is how
         * somebody ends up on Home with no account behind them.
         */
        if (r.needsConfirmation) {
          setNotice('Check your inbox and confirm your email, then sign in.');
          setMode('signin');
          return;
        }
        land();
      })
      .finally(() => setPending(false));
  };

  /** Every submit path closes the software keyboard first. The button and the keyboard's Done key
   * must behave identically; otherwise the most convenient path leaves the form obscured while a
   * request is in flight or the next screen is mounting. */
  const submitForm = () => {
    Keyboard.dismiss();
    enter();
  };

  /**
   * "Signed out? Sign back in" — and it is NOT the sign-up button with different words.
   *
   * REGRESSION FIXED HERE. This control used to call `enter` directly, which was harmless while
   * `enter` signed anyone in unconditionally. Adding the email requirement to the local path (so
   * the account gate could not be satisfied by an empty form) broke it: the person tapping this
   * has an account ON THIS DEVICE and an EMPTY FORM, so they were told "Enter an email address to
   * create your account" and could not get back in. Reported with a screenshot of exactly that.
   *
   * The mistake was validating the form when this control does not use the form. `signOut` only
   * sets `signedIn: false` (store.ts) and leaves name, email, handle and authProvider untouched,
   * so signing back in is a state flip, not a submission.
   *
   * The account gate still holds, and that is why this checks the STORED profile rather than
   * skipping the check: someone on a fresh install with nothing saved falls through to `enter`,
   * which tells them to make an account. Only a profile that already has one gets waved through.
   */
  const resume = () => {
    if (!hasAccount(useApp.getState().profile)) {
      enter();
      return;
    }
    setAuthError(null);
    signIn();
    leave();
  };

  /** Reset link. Reports success even for an unknown address, on purpose: see sendPasswordReset. */
  const forgot = () => {
    const e = email.trim();
    if (!e) {
      setAuthError('Enter your email address first, then tap this again.');
      return;
    }
    if (!e.includes('@')) {
      setAuthError('Your teacher made this login. Ask them for a new password.');
      return;
    }
    setAuthError(null);
    setPending(true);
    void sendPasswordReset(e)
      .then((r) => {
        if (r.ok) setNotice('If that address has an account, a reset link is on its way.');
        else setAuthError(r.message);
      })
      .finally(() => setPending(false));
  };

  /**
   * The provider path. Persists BEFORE navigating, deliberately: Apple hands back the name and
   * email on the first authorisation and never again, so anything not written here is gone for
   * good. Whatever the provider gives us wins over what is typed in the form below, but a null
   * from the provider never wipes a value we already hold — that is the same bug `enter` was
   * fixed for.
   */
  const enterWith = (identity: SocialIdentity) => {
    const patch: Partial<Profile> = { authProvider: identity.provider, authId: identity.id };
    if (identity.name?.trim()) patch.name = identity.name.trim();
    if (identity.email?.trim()) patch.email = identity.email.trim();
    const h = slug(identity.name ?? '');
    if (h && !useApp.getState().profile.handle) patch.handle = h;
    setProfile(patch);
    signIn();
    leave();
  };

  /** Shared by both providers. `null` back means the user cancelled — that is not an error and
   *  must leave the screen exactly as it was, with nothing surfaced. */
  const runProvider = async (which: 'apple' | 'google') => {
    setAuthError(null);
    setBusy(which);
    try {
      const identity = which === 'apple' ? await signInWithApple() : await signInWithGoogle();
      if (!identity) return;
      /*
       * EXCHANGE THE PROVIDER TOKEN FOR A SUPABASE SESSION, when accounts are on.
       *
       * Without this, email sign-up created a SERVER account while Apple and Google created only
       * a LOCAL profile, so one screen meant two different things by "account" and Delete profile
       * could not mean one thing either.
       *
       * NO SILENT FALLBACK. If Supabase rejects the token we surface it and stop, rather than
       * quietly writing a local profile as though sign-in had worked. A social button that appears
       * to succeed while creating nothing on the server is exactly the missing-configuration-looks-
       * like-success failure this codebase has spent the week deleting.
       */
      if (AUTH_ENABLED && identity.idToken) {
        const r = await signInWithIdToken(which, identity.idToken, identity.accessToken);
        if (!r.ok) {
          setAuthError(r.message);
          return;
        }
        // Apple's code expires within minutes and can be exchanged only once. Await the server
        // handoff before routing; a failure does not invalidate the successful Supabase sign-in.
        if (which === 'apple' && identity.authorizationCode) {
          await registerAppleAuthorizationCode(identity.authorizationCode);
        }
      }
      enterWith(identity);
    } catch {
      setAuthError(
        which === 'apple'
          ? "Apple sign-in didn't complete. You can try again or use your email below."
          : "Google sign-in didn't complete. You can try again or use your email below.",
      );
    } finally {
      setBusy(null);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <AmbientBackground starCount={40} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      <ScrollView
        ref={scrollRef}
        innerViewRef={pageRef}
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <RiseIn>
          <View style={styles.head}>
            <Atlas size={72} expression="happy" interactive={false} idle />
            <ThemedText type="title" style={styles.title}>{signingIn ? 'Sign in' : 'Create your free profile'}</ThemedText>
            {/*
              * "Save your streak, XP, and learning plan." WAS FALSE, and false on the screen where a
              * user decides whether to trust this app. Nothing on this screen saves anything
              * anywhere. When AUTH_ENABLED is true, Supabase stores a session and proves identity;
              * when it is false, enter() writes only to the LOCAL zustand profile. In both cases,
              * streak, XP and the learning plan still live in the persisted app store, not in a
              * remote progress table. §0.4 forbids a claim the app cannot back; that rule applies
              * to a sentence exactly as it applies to a number.
              *
              * COPY APPROVED 2026-08-11 (§0.7, §20), chosen from three drafts. It is deliberately
              * candid rather than reassuring, matching the register the user already approved for
              * why-not-free.tsx in C103. Supabase now proves identity, but the learning state still
              * lives in the persisted app store, so account copy must not imply cross-device sync.
              */}
            <ThemedText type="body" themeColor="mutedForeground" style={styles.sub}>{AUTH_ENABLED ? 'Your progress is saved on this device. If you join a class, your teacher sees the lessons you finish.' : 'Your progress stays on this device.'}</ThemedText>
          </View>
        </RiseIn>

        {/* Rendered only where the provider can actually work. An unconfigured provider is an
            absent button, never a broken one — that distinction is what the rejection was about. */}
        {(appleOk || GOOGLE_ENABLED) && (
          <RiseIn delay={90}>
            {/* ONE COMPONENT FOR BOTH — see components/provider-button.tsx for the full rationale.
             *
             * The vendors' shipped components CANNOT be made to match: Apple's renders 312x48 with
             * centred bold black text, Google's ~303x39 with grey text left of centre, and
             * GoogleSigninButton ignores style entirely (tested, reverted; §22 C97 was right).
             *
             * This is NOT a return to what C97 removed. C97 deleted buttons drawn with a generic
             * person glyph and a globe — no vendor marks at all. ProviderButton uses Apple's own SF
             * Symbol and Google's own G, both unmodified, with each company's required wording. Both
             * publish that as a permitted path. */}
            <View style={{ gap: Spacing.two + 2 }}>
              {appleOk && (
                <ProviderButton provider="apple" disabled={busy !== null} onPress={() => void runProvider('apple')} />
              )}
              {GOOGLE_ENABLED && (
                <ProviderButton provider="google" disabled={busy !== null} onPress={() => void runProvider('google')} />
              )}
            </View>
            {busy && (
              <View style={styles.vendorBusy}>
                <ActivityIndicator size="small" color={theme.mutedForeground} />
              </View>
            )}
          </RiseIn>
        )}

        <RiseIn delay={160}>
          {(appleOk || GOOGLE_ENABLED) && (
            <View style={styles.orRow}>
              <View style={[styles.line, { backgroundColor: theme.border }]} />
              <ThemedText type="small" themeColor="mutedForeground">OR</ThemedText>
              <View style={[styles.line, { backgroundColor: theme.border }]} />
            </View>
          )}
          <View ref={fieldsRef} collapsable={false} />
          {/* Only a new account needs a name. */}
          {!signingIn && <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            accessibilityLabel="Your name"
            placeholderTextColor={theme.mutedForeground}
            autoCapitalize="words"
            returnKeyType="next"
            blurOnSubmit={false}
            inputAccessoryViewID={Platform.OS === 'ios' ? PROFILE_CREATE_KEYBOARD_ACCESSORY_ID : undefined}
            onSubmitEditing={() => emailRef.current?.focus()}
            style={[styles.input, { borderColor: theme.border, color: theme.text, backgroundColor: theme.card, marginBottom: Spacing.two }]}
          />}
          <TextInput
            ref={emailRef}
            value={email}
            onChangeText={setEmail}
            // Teachers hand out usernames, so signing in takes either. Making an account needs an email.
            placeholder={emailLabel}
            accessibilityLabel={emailLabel}
            placeholderTextColor={theme.mutedForeground}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType={AUTH_ENABLED ? 'next' : 'done'}
            blurOnSubmit={!AUTH_ENABLED}
            onSubmitEditing={() => {
              if (AUTH_ENABLED) passwordRef.current?.focus();
              else Keyboard.dismiss();
            }}
            inputAccessoryViewID={Platform.OS === 'ios' ? PROFILE_CREATE_KEYBOARD_ACCESSORY_ID : undefined}
            style={[styles.input, { borderColor: theme.border, color: theme.text, backgroundColor: theme.card }]}
          />
          {/*
            * THE PASSWORD FIELD, and it renders only when accounts are actually configured.
            *
            * Shipping it against an unconfigured project would be worse than not shipping it: a
            * password box that silently cannot authenticate is the "plausible output from missing
            * configuration" failure this codebase has been hunting all week. AUTH_ENABLED is the
            * same gate lib/auth.ts uses, so the two can never disagree.
            */}
          {AUTH_ENABLED && (
            <TextInput
              ref={passwordRef}
              value={password}
              onChangeText={setPassword}
              placeholder={mode === 'signup' ? `Password (${String(PASSWORD_MIN)}+ characters)` : 'Password'}
              accessibilityLabel="Password"
              placeholderTextColor={theme.mutedForeground}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              textContentType={mode === 'signup' ? 'newPassword' : 'password'}
              returnKeyType="done"
              onSubmitEditing={submitForm}
              inputAccessoryViewID={Platform.OS === 'ios' ? PROFILE_CREATE_KEYBOARD_ACCESSORY_ID : undefined}
              style={[styles.input, { borderColor: theme.border, color: theme.text, backgroundColor: theme.card, marginTop: Spacing.two }]}
            />
          )}
          {Platform.OS === 'ios' ? (
            <InputAccessoryView nativeID={PROFILE_CREATE_KEYBOARD_ACCESSORY_ID}>
              <View style={[styles.keyboardAccessory, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
                <SpringPressable
                  haptic={false}
                  accessibilityLabel="Done typing"
                  onPress={() => Keyboard.dismiss()}
                  style={styles.keyboardDoneButton}>
                  <ThemedText type="body" style={{ color: theme.iconLilac }}>
                    Done
                  </ThemedText>
                </SpringPressable>
              </View>
            </InputAccessoryView>
          ) : null}
          {/* Under the fields, not under the Apple and Google buttons: where those are missing, a wrong
              password said nothing at all. */}
          {authError && (
            <ThemedText type="small" accessibilityLiveRegion="polite" style={[styles.authError, { color: theme.destructive }]}>
              {authError}
            </ThemedText>
          )}
          {notice ? (
            <ThemedText type="small" themeColor="mutedForeground" style={{ marginTop: Spacing.two }}>
              {notice}
            </ThemedText>
          ) : null}
          {/* In the page, not pinned under the button: there, with the keyboard up on a small iPhone or
              with large text, they covered the password box. "Sign back in" is only for a build with
              no accounts, where it is the one way back in. */}
          {AUTH_ENABLED ? (
            <View style={styles.modeRow}>
              <SpringPressable
                hitSlop={12}
                style={styles.modeAction}
                onPress={() => {
                  Keyboard.dismiss();
                  setMode(mode === 'signup' ? 'signin' : 'signup');
                  setAuthError(null);
                  setNotice(null);
                }}
                accessibilityRole="button"
                accessibilityLabel={mode === 'signup' ? 'Switch to signing in' : 'Switch to creating an account'}>
                <ThemedText type="small" themeColor="mutedForeground" style={styles.modeText}>
                  {mode === 'signup' ? 'Already have an account? ' : 'Need an account? '}
                  <ThemedText type="smallBold" style={[styles.modeText, { color: theme.iconLilac }]}>
                    {mode === 'signup' ? 'Sign in' : 'Create one'}
                  </ThemedText>
                </ThemedText>
              </SpringPressable>
              {mode === 'signin' && (
                <SpringPressable
                  hitSlop={12}
                  style={styles.modeAction}
                  onPress={() => { Keyboard.dismiss(); forgot(); }}
                  accessibilityRole="button"
                  accessibilityLabel="Send a password reset link">
                  <ThemedText type="small" style={[styles.modeText, { color: theme.iconLilac }]}>Forgot password?</ThemedText>
                </SpringPressable>
              )}
            </View>
          ) : (
            <SpringPressable onPress={resume} accessibilityRole="button" accessibilityLabel="Sign back in" style={styles.signin}>
              {/* "Existing user? Sign in" implied ACCOUNT RECOVERY. There is none — a returning user
                  on a new phone signs in and gets an empty account, because there was never an account.
                  The only real journey through here is somebody who signed out on THIS device (you.tsx
                  routes signOut to /auth), which is what the line now describes. */}
              <ThemedText type="small" themeColor="mutedForeground">Signed out? <ThemedText type="smallBold" style={{ color: theme.iconLilac }}>Sign back in</ThemedText></ThemedText>
            </SpringPressable>
          )}
        </RiseIn>
      </ScrollView>

      {/* Keep the primary action inside the keyboard-avoiding shell but outside the scrolling
          form. On a 402x874 iPhone the keyboard starts at y=534; when this button lived in the
          ScrollView its centre stayed at y=697 and vanished completely. A visible action also
          gives people a natural first-tap way to finish without hunting for keyboard dismissal. */}
      <View style={[styles.formFooter, { borderTopColor: theme.border, backgroundColor: theme.background }]}>
        <SlabButton
          label={!AUTH_ENABLED ? 'Sign up' : mode === 'signup' ? 'Create account' : 'Sign in'}
          full
          disabled={pending}
          onPress={submitForm}
        />
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** GoogleSigninButton Size.Wide. Apple's button is matched to it so the pair aligns. */
// Provider button geometry now lives with the button — see components/provider-button.tsx.

const styles = StyleSheet.create({
  /** Mode toggle and the reset link share a row so neither reads as the primary action. */
  modeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  modeAction: { minHeight: 44, justifyContent: 'center' },
  /*
   * `body` metrics (16/23) rather than `small` (13/18): at 13 the row read as unstyled system
   * text. 16/23 is lifted straight off the ThemedText type scale so it stays on the ramp.
   *
   * Set on BOTH the outer and inner Text: the nested <ThemedText type="smallBold"> carries its
   * own fontSize from the type map, so it overrides inheritance and would stay at 13 while the
   * sentence around it grew.
   */
  modeText: { fontSize: 16, lineHeight: 23 },
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: Spacing.four, gap: Spacing.four },
  formFooter: { paddingHorizontal: Spacing.four, paddingTop: Spacing.two, paddingBottom: Spacing.two, borderTopWidth: StyleSheet.hairlineWidth },
  head: { alignItems: 'center', gap: Spacing.two },
  title: { fontSize: FontSize.title, textAlign: 'center', marginTop: Spacing.two },
  sub: { textAlign: 'center', maxWidth: 280 },
  // Apple's component draws itself and REQUIRES explicit dimensions -- given none it lays out at
  // zero height and silently disappears.
  //
  // The width is matched to GoogleSigninButton rather than to the screen. Google's button takes a
  // fixed `size` enum, not a style width, and stretching it distorts the mark and breaks Google's
  // branding rules -- so the only way to get two provider buttons that line up is to bring APPLE
  // down to Google's width. 312x48 is Size.Wide.
  vendorBusy: { alignItems: 'center', marginTop: Spacing.two },
  authError: { textAlign: 'center', marginTop: Spacing.two },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginVertical: Spacing.three },
  line: { flex: 1, height: StyleSheet.hairlineWidth },
  input: { borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.md, paddingHorizontal: Spacing.three, paddingVertical: 14, fontSize: FontSize.body, fontFamily: Fonts.body },
  signin: { alignItems: 'center', paddingVertical: Spacing.two },
  keyboardAccessory: { minHeight: 46, borderTopWidth: StyleSheet.hairlineWidth, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: Spacing.three },
  keyboardDoneButton: { minWidth: 64, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});

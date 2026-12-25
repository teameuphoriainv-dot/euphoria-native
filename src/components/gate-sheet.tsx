/**
 * GateSheet — the contextual gate. Modelled on Astra AI screen 323575.
 *
 * ── THE MECHANISM, and why it is not a navigation ─────────────────────────────────────────────
 * The screen the user was already on stays MOUNTED behind this sheet. They keep their place, they
 * can see what they were reaching for, and dismissing returns them exactly where they were.
 * Euphoria's previous behaviour — pushing to /onboarding?step=paywall — threw that context away and
 * made the ask read as a punishment for tapping.
 *
 * VERIFY ON DEVICE: with the sheet open, `./scripts/sim.sh screen` must STILL list the underlying
 * screen's labels. If they are gone you have built a route, and it is wrong.
 *
 * ── WHAT THE PIXELS CORRECTED IN §9.5's SKETCH (§22 C10) ──────────────────────────────────────
 * §9.5 drew a centred card. Astra AI's is not one:
 *   1. It is a BOTTOM SHEET, anchored to the bottom edge, roughly the lower half of the screen.
 *   2. The mark STRADDLES the sheet's top edge, half above it, deliberately breaking the rectangle.
 *   3. The type ratio is about 3:1 — a large headline against a small grey sub-line.
 *   4. The CTA is short. Astra AI's is the single word "Buy".
 *
 * ── THE BLUR, AND WHY IT IS LOADED DEFENSIVELY ────────────────────────────────────────────────
 * Astra AI blurs the screen behind heavily, so `expo-blur` is installed (overriding §9.5's original
 * "do not add a native module" note, by explicit user decision).
 *
 * It is a NATIVE module, so it renders nothing until a dev client is built containing it. The scrim
 * underneath is therefore ALWAYS rendered — it is both the pre-rebuild fallback and the contrast
 * floor once the blur is live, with a lower alpha in that case since the blur does the separating.
 *
 * ── HARD RULES ────────────────────────────────────────────────────────────────────────────────
 * - NO PRICE. Pricing lives one tap deeper, exactly as Astra AI does it (323575 -> 323576). This
 *   keeps the interruption cheap and the decision small.
 * - ONE line on what unlocking buys. A benefits list belongs on the plan screen.
 * - ALWAYS DISMISSIBLE. A gate that cannot be closed is a trap and draws one-star reviews. This
 *   matters more here than in the reference apps: with everything gated on expiry, this sheet's
 *   dismiss path and the streak loop are the only ways back into the app.
 * - COPY IS UNAPPROVED. The structure is evidence-backed; the words are not signed off (§20).
 */
import { BlurView } from 'expo-blur';
import { useCallback, useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Atlas } from '@/components/atlas';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { DismissalOfferSheet } from '@/components/dismissal-offer-sheet';
import { CleanIcon } from '@/components/art/block-art';
import { SlabButton } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { feedback } from '@/lib/feedback';
import { Ev, track } from '@/lib/analytics';
import { dismissalOfferAvailable } from '@/lib/dismissal-offer';
import { IAP_ENABLED } from '@/lib/purchases';
import type { Feature, Refusal } from '@/lib/entitlement';
import { useApp } from '@/lib/store';
import { useSheetEntrance } from '@/shared/motion/sheet-entrance';

/** One reason at a time: that is the whole point of Refusal carrying one. */
function copyFor(refusal: Refusal): { lead: string; accentTail: string; body: string; why: string } {
  if (refusal.ok) return { lead: '', accentTail: '', body: '', why: '' };
  if (refusal.reason === 'daily-lesson') {
    return {
      lead: "You've done today's",
      accentTail: 'free lesson',
      body: 'Your next one opens tomorrow. Games, guides, trading and finished lessons stay open.',
      why: 'Why one lesson a day?',
    };
  }
  // Screens say this one themselves and never open the sheet: there is nothing here to sell.
  if (refusal.reason === 'closed-by-teacher') {
    return { lead: 'Your teacher', accentTail: 'closed this', body: 'It is closed for now.', why: '' };
  }
  if (refusal.feature === 'atlas') {
    return {
      lead: 'Atlas needs',
      accentTail: 'a break',
      body: `You've used your ${String(refusal.limit)} free questions. With Pro you can ask as many as you like.`,
      why: 'Why is there a limit?',
    };
  }
  return { lead: 'Euphoria Pro', accentTail: 'opens this', body: '', why: 'Why is there a limit?' };
}

export function GateSheet({
  feature,
  refusal,
  visible,
  onDismiss,
  onSeePro,
  onWhyNotFree,
}: {
  feature: Feature;
  refusal: Refusal;
  visible: boolean;
  onDismiss: () => void;
  /** Opens the plan picker. NOT a purchase — this sheet asks for intent, not money. */
  onSeePro: () => void;
  onWhyNotFree: () => void;
}) {
  const theme = useTheme();
  const { backdrop, sheet } = useSheetEntrance(visible);
  const guides = useApp((s) => s.readPosts.length);
  const lessons = useApp((s) => s.completedLessons.length);

  // 17b funnel: paywall_seen. Fires on the transition into visible, not on every render, and
  // carries WHY the user hit the wall — a trial that expired and a per-feature count limit are
  // different products failing, and a single "saw the paywall" number cannot tell them apart.
  //
  // Declared before the early return below: hooks cannot sit after a conditional return.
  useEffect(() => {
    if (!visible || refusal.ok) return;
    track(Ev.paywallSeen, {
      feature,
      reason: refusal.reason,
      lessons_done: lessons,
      guides_read: guides,
    });
  }, [visible, refusal, feature, lessons, guides]);

  /*
   * UNIT 17d — the dismissal offer, and the reason it lives INSIDE this component.
   *
   * GateSheet is mounted in four places (learn, digest, chat, stock). Bolting a second sheet onto
   * each call site would be four chances to wire it differently; triggering on this component's own
   * dismiss is one implementation and four surfaces.
   *
   * EVIDENCE (ScreensDesign, verified in pixels 2026-08-10, not from flow descriptions). Four apps
   * examined, all four fire a better offer on dismissal of the first paywall — Translator GO flow
   * 103351 "Special Offer Free Trial", Yazio 76453, StressWatch 100874 (the dataset's own word is
   * "exit-intent"), Numify 103127. HONEST HIT RATE: 4/4 OF THE APPS I CHECKED, and I chose them
   * because their summaries suggested exit-intent — that is selection bias, not a random sample of
   * the 328 apps carrying the pattern. Treat it as a strong lead, not as proof.
   *
   * Three things held across all four, and they are what is copied here:
   *   1. it fires on DISMISSAL, not on a timer or a later session
   *   2. the second offer is genuinely BETTER than the first
   *   3. the second screen is drastically SIMPLER — Translator GO drops from two plans, four
   *      features, social proof and fine print to one image, three lines and a single button
   *
   * NOT COPIED: the spin-the-wheel (Yazio, Numify — 2/4). A gambling metaphor attached to a money
   * decision contradicts this app's own behavioural-finance curriculum. Chosen by the user.
   */
  const [phase, setPhase] = useState<'gate' | 'offer'>('gate');
  const offerSeenAt = useApp((s) => s.specialOfferSeenAt);
  const isPro = useApp((s) => s.isPro);
  const markOfferSeen = useApp((s) => s.markSpecialOfferSeen);

  /*
   * Whether a second ask is honest right now.
   *
   * IAP_ENABLED is in here deliberately: without a configured store there is no better offer we
   * could actually honour, and showing one would be a promise the build cannot keep — the same
   * §0.5 rule that makes the paywall render its Buy control disabled-with-reason rather than live.
   * ONCE per install, and never to somebody who already pays.
   */
  // The shared rule (§22 C115). It used to be written out here and nowhere else, which is how three
  // other surfaces ended up dismissing without ever consulting it.
  const offerAvailable = dismissalOfferAvailable({
    iapEnabled: IAP_ENABLED,
    isPro,
    specialOfferSeenAt: offerSeenAt,
    // See OFFER_MIN_LESSONS: this and the first-lesson reward chest are each once per install, but
    // both used to land around lesson one, which reads as one sheet that keeps returning.
    lessonsDone: lessons,
  });

  const dismiss = useCallback(() => {
    /*
     * ONCE, ON THE GATE. This used to fire on every dismissal, so anyone who saw the second ask
     * counted TWICE in `paywall_dismissed` — once closing the gate and again closing the offer.
     * The funnel step 17b exists to measure was inflated by exactly the users the offer reached,
     * which is the worst possible sample to over-count: it made the offer look like it was driving
     * dismissals it was actually intercepting.
     */
    if (!refusal.ok && phase === 'gate') track(Ev.paywallDismissed, { feature, reason: refusal.reason });
    if (phase === 'gate' && offerAvailable) {
      markOfferSeen();
      track(Ev.specialOfferSeen, { feature });
      setPhase('offer');
      return;
    }
    onDismiss();
  }, [refusal, feature, onDismiss, phase, offerAvailable, markOfferSeen]);

  if (refusal.ok) return null;

  /*
   * The offer is now ONE component, raised by this sheet and by the two hard walls that used to
   * bypass it (§22 C115). It carries its own `special_offer_accepted` / `special_offer_dismissed`
   * tracking, so nothing is counted here — a second copy of that logic is how the double-count
   * above happened in the first place.
   */
  if (phase === 'offer') {
    return (
      <DismissalOfferSheet
        visible={visible}
        feature={feature}
        onAccept={onSeePro}
        onDismiss={onDismiss}
      />
    );
  }
  const { lead, accentTail, body, why } = copyFor(refusal);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={dismiss}>
      {/* Real blur over the live screen — Astra AI 323575 blurs heavily, and the point of this sheet
          is that the user can still SEE what they were reaching for. pointerEvents none so the scrim
          below still receives the dismiss tap.

          expo-blur is a NATIVE module: this renders nothing until a dev client has been built that
          contains it. The scrim below is what keeps the sheet legible in the meantime. */}
      <Animated.View style={[StyleSheet.absoluteFill, backdrop]} pointerEvents="box-none">
        <BlurView intensity={38} tint="dark" style={StyleSheet.absoluteFill} pointerEvents="none" />
      {/* Scrim. ALWAYS rendered — it is the fallback when there is no blur AND the contrast floor
          when there is. Tapping it dismisses, the expected gesture for a sheet and one more way out
          per the always-dismissible rule above. Alpha is lower when blurring, since the blur is
          already doing the separating. */}
      <Pressable
        style={[styles.scrim, { backgroundColor: theme.background + '99' }]}
        accessibilityRole="button"
        accessibilityLabel="Dismiss"
        onPress={() => { feedback('tap'); dismiss(); }}
      />
      </Animated.View>
      <Animated.View style={[styles.dock, sheet]} pointerEvents="box-none">
        {/* The mark straddles the sheet's top edge rather than sitting above it (C10). Atlas rather
            than Astra AI's generic star: the mascot in-thread is 5/5 convergence in this dataset. */}
        <View style={styles.markWrap} pointerEvents="none">
          <Atlas size={72} expression={refusal.reason === 'daily-lesson' ? 'proud' : 'whoa'} interactive={false} />
        </View>

        <View style={[styles.sheet, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Pressable
            style={[styles.close, { backgroundColor: theme.cardElevated }]}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Close"
            onPress={() => { feedback('tap'); dismiss(); }}>
            <UIcon name="close" size={18} color={theme.textSecondary} />
          </Pressable>

          {/* ~3:1 type ratio. `title` is the largest token that fits two lines here without
              wrapping a long word; `display` overflows at these headline lengths. */}
          <ThemedText type="title" style={styles.lead}>
            {lead}
          </ThemedText>
          <ThemedText type="title" style={[styles.lead, { color: theme.iconLilac }]}>
            {accentTail}
          </ThemedText>

          {body.length > 0 && (
            <ThemedText type="body" themeColor="textSecondary" style={styles.body}>
              {body}
            </ThemedText>
          )}

          {/* ONE line on what unlocking buys. Astra AI uses exactly one. */}
          <View style={styles.unlockRow}>
            <CleanIcon name="crown" size={20} />
            <ThemedText type="small" themeColor="textSecondary" style={{ flex: 1 }}>
              Pro is as many lessons, questions and hearts as you want
            </ThemedText>
          </View>

          <SlabButton label="See Euphoria Pro" tone="premium" full onPress={onSeePro} />
          {/* The free answer is a real button, not small print: nothing is wrong with coming back tomorrow. */}
          <SlabButton label={refusal.reason === 'daily-lesson' ? 'See you tomorrow' : 'Not now'} tone="neutral" full onPress={dismiss} />

          {/* The Astra AI move — it answers the resentment instead of ignoring it. For a finance app
              aimed at 18-25s that honesty is a differentiator, not a weakness. */}
          <Pressable
            style={styles.why}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={why}
            onPress={() => { feedback('tap'); onWhyNotFree(); }}>
            <ThemedText type="small" themeColor="mutedForeground">
              {why}
            </ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill },
  // Bottom-anchored, not centred (C10). The top of the screen stays visible so the user can see
  // what they were reaching for.
  dock: { flex: 1, justifyContent: 'flex-end' },
  markWrap: { alignItems: 'center', marginBottom: -30, zIndex: 2 },
  sheet: {
    borderTopLeftRadius: Radius.lg + 8,
    borderTopRightRadius: Radius.lg + 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.five,
    gap: Spacing.two,
  },
  close: {
    position: 'absolute',
    top: Spacing.three,
    right: Spacing.three,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  lead: { lineHeight: 32 },
  body: { marginTop: Spacing.one },
  unlockRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, marginBottom: Spacing.one },
  why: { alignSelf: 'center', paddingVertical: Spacing.two },
});

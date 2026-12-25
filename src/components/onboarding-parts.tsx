/**
 * Onboarding building blocks — matches the design mockups: progress header with back
 * chevron, option cards with icon bubble + radio, growth chart, star rating.
 */
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { BlockArt, type BlockName } from '@/components/art/block-art';
import { CourseMark } from '@/components/art/course-mark';
import { AtlasSpeech } from '@/components/atlas-speech';
import { ThemedText } from '@/components/themed-text';
import { UIcon } from '@/components/ui-icon';
import { Radius, Spacing, FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { PremiumText, usePremiumRamp } from '@/components/ui/premium';
import { courseAccent } from '@/lib/course-accents';
import { FREE_ATLAS_MESSAGES, MAX_HEARTS } from '@/lib/store';
import { NumberRollup } from '@/shared/motion/number-rollup';
import { RiseIn } from '@/shared/motion/rise-in';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { childDelay } from '@/shared/motion/step-transition';
import { Duration, Ease, Spring } from '@/shared/motion/tokens';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/**
 * THE LARGEST DYNAMIC TYPE THE PURCHASE SCREEN SUPPORTS, stated once, here.
 *
 * CONSTITUTION 5.3: "Screens that ask for money do not scroll. Headline, benefits, both plans, CTA,
 * renewal terms and legal row all visible at once. Verify at the largest Dynamic Type size the
 * screen supports." It never said what that size was, so nothing capped it and iOS scaled the
 * screen without limit. Measured on the simulator, 2026-09-22 (sim wave 2, 05-paywall-*):
 *
 *   iPhone 17 Pro, default type   content ended 816pt of 874    fits
 *   iPhone 17 Pro, Extra Large    Restore under the home indicator
 *   iPhone 17 Pro, XXXL / AX1     scrolls; AX5 shows the headline alone filling the screen
 *   iPhone SE (375x667), default  scrolls: the CTA was cut off at the fold
 *
 * At AX5 (3.12x) no purchase screen can hold its required content on any phone, so the honest fix
 * is a stated ceiling rather than a silent one: every text on the paywall is capped at this
 * multiplier and the layout gives up padding to meet it (`tight` below). Above it iOS keeps
 * growing the rest of the app; this one screen holds. scripts/paywall-layout-pin.mjs fails on any
 * text here that carries no cap, because an uncapped line is invisible at the default size.
 *
 * 1.3 is not a new number: atlas-guide.tsx already caps THIS screen's compact Atlas row at 1.3 and
 * atlas-lines.ts sizes the paywall line against it ("capped at two lines and a 1.3 font
 * multiplier"). One screen with two different ceilings would be two rules; this is the one it
 * already had, applied to the rest of the screen. It sits just above iOS's xLarge body step
 * (19pt / 17pt = 1.12) and just over xxLarge (21 / 17 = 1.24).
 *
 * `tight` on the parts below is the other half: it takes 4pt out of each benefit row and 8pt off
 * each plan card when the screen is short or the type is large, which is what buys the fit.
 *
 * WHAT IS PROVEN AND WHAT IS NOT (CONSTITUTION 1.2, 1.4). The table above is the screen BEFORE
 * this change, photographed. The screen AFTER it has NOT been photographed at each size: on
 * 2026-09-22 the simulators on :8081 were serving every file under src/app from a sibling
 * worktree, so no edit to onboarding.tsx could be seen on a device at all (edits to this file
 * hot-reloaded in the same session, which is how that was isolated). The ceiling is stated and
 * pinned; it is not yet walked. Walk it before anyone calls 5.3 satisfied.
 */
export const PAYWALL_MAX_FONT_SCALE = 1.3;

/** Selectable pricing tier. The highlighted tier carries a badge tab across its top edge. */
/**
 * Free and Pro, side by side, and every cell is what lib/entitlement.ts and the hearts rule really
 * do. A purchase screen that talks the free plan down (or up) is a false claim, so change these
 * with the rule. The labels stay general phrases (owner, 2026-10-14: no counts of courses or
 * lessons); the free plan's own allowance is the one number a student needs, so it sits in its cell.
 */
const PREMIUM_BENEFITS: readonly { label: string; free: string | true; pro: string | true }[] = [
  { label: 'New lessons', free: '1 a day', pro: 'Unlimited' },
  { label: 'Questions for Atlas', free: `${String(FREE_ATLAS_MESSAGES)} total`, pro: 'Unlimited' },
  { label: 'Hearts', free: `${String(MAX_HEARTS)} a day`, pro: 'Unlimited' },
  { label: 'Money guides and news', free: true, pro: true },
  { label: 'Games and paper trading', free: true, pro: true },
];
const PREMIUM_BENEFITS_COUNT = PREMIUM_BENEFITS.length;

/*
 * ROOMY: CONSTITUTION 5.2's other half, "if a screen already fits, grow the components rather than
 * leave slack". On a tall phone at the default type size the regular paywall fits with a band of
 * empty screen under the legal links (96pt on an iPhone 17 Pro Max, measured 2026-10-14). Spreading
 * that height into even gaps was tried the same day and rejected by the owner as not following the
 * design system, which is this rule: the components grow. Every step is one token up, and their
 * total is what a screen must have spare before onboarding.tsx turns roomy on:
 *   benefit rows 7 -> 10pt a side (header + every row), the table's top margin Spacing.three ->
 *   four, both plan cards' padding 20 -> 24, and the heading and plans margins Spacing.two -> three.
 */
export const PAYWALL_ROOMY_ROW_PAD = Spacing.two + Spacing.half;
export const PAYWALL_ROOMY_COST =
  2 * (PAYWALL_ROOMY_ROW_PAD - 7) * (PREMIUM_BENEFITS_COUNT + 1) +
  (Spacing.four - Spacing.three) +
  2 * 2 * (Spacing.four - (Spacing.three + 4)) +
  2 * (Spacing.three - Spacing.two);

/**
 * <PremiumBenefits> — "Subscription screen needs a features list — right now it's just an image;
 * users can't tell what premium actually includes" (notes, N17) and "a chart that we've built
 * that outlines the differences between the non-Premium version and the Premium version"
 * (prompt, P6). Two reporters, one screen.
 *
 * The web renders this as a wide table with one Premium column. On a 393pt phone a full
 * side-by-side table would wrap every label to three lines, so the columns are compressed to two
 * narrow marks and the label carries the row. The INFORMATION is identical; the shape is not, and
 * that is a platform reason rather than a deviation.
 *
 * ADDED beside the trial timeline, not instead of it. That timeline is documented as set from
 * five captured competitor paywalls (C29/C31) — deleting measured work to satisfy a styling note
 * would be trading evidence for a preference.
 */
export function PremiumBenefits({ tight = false, roomy = false }: { tight?: boolean; roomy?: boolean }) {
  const theme = useTheme();
  return (
    <View style={[pb.wrap, tight && pb.wrapTight, roomy && pb.wrapRoomy]}>
      <View style={[pb.row, tight && pb.rowTight, roomy && pb.rowRoomy]}>
        <ThemedText type="label" themeColor="mutedForeground" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} style={pb.label}>BENEFITS</ThemedText>
        <ThemedText type="label" themeColor="mutedForeground" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} style={pb.col}>FREE</ThemedText>
        {/* The one place the premium ramp is allowed to speak as a word rather than a mark, and
            the web fills that word with the ramp rather than painting it a flat stop. */}
        <PremiumText type="label" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} style={pb.col}>PRO</PremiumText>
      </View>
      {PREMIUM_BENEFITS.map((b, i) => (
        <View
          key={b.label}
          style={[pb.row, tight && pb.rowTight, roomy && pb.rowRoomy, i > 0 ? { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border } : null]}>
          <ThemedText type="small" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={2} style={pb.label}>{b.label}</ThemedText>
          <View style={pb.col}>
            {b.free === true
              ? <UIcon name="check" size={13} color={theme.mutedForeground} />
              : <ThemedText type="small" themeColor="mutedForeground" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={1} adjustsFontSizeToFit>{b.free}</ThemedText>}
          </View>
          <View style={pb.col}>
            {/* THREE STOPS, not two: violet at the top-left through magenta to orange, the web's own
                check mark. Dropping gradientFrom left them pink-to-orange, visibly a different mark. */}
            {b.pro === true ? (
              <LinearGradient
                colors={[theme.gradientFrom, theme.premiumFrom, theme.premiumTo]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={pb.tick}>
                <UIcon name="check" size={11} color="#fff" />
              </LinearGradient>
            ) : <PremiumText type="smallBold" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE}>{b.pro}</PremiumText>}
          </View>
        </View>
      ))}
    </View>
  );
}

const pb = StyleSheet.create({
  wrap: { marginTop: Spacing.three },
  /* See PAYWALL_MAX_FONT_SCALE: on a short screen or at large type the whole purchase screen has to
     fit without scrolling, and six rows of 4pt is 48pt of the budget. */
  wrapTight: { marginTop: Spacing.two },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, gap: Spacing.two },
  rowTight: { paddingVertical: 3 },
  /** One token up on a tall screen with room to spare (PAYWALL_ROOMY_COST). */
  rowRoomy: { paddingVertical: PAYWALL_ROOMY_ROW_PAD },
  wrapRoomy: { marginTop: Spacing.four },
  label: { flex: 1 },
  col: { width: 72, alignItems: 'center' },
  tick: { width: 19, height: 19, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});

/**
 * The plan card's frame: the premium ramp when chosen, an ordinary hairline when not.
 *
 * Split out rather than branched inline because a gradient border in React Native is a gradient
 * RECTANGLE with the content inset on top of it, so selected and unselected are two different
 * element trees, not two values of one prop. Wrapping that choice here keeps PlanCard's body a
 * single block instead of a duplicated one.
 *
 * `topSquared` exists because a badge sits flush on top of the card and the ramp must not round
 * away from underneath it.
 */
function PremiumBorderOrPlain({
  selected,
  radius,
  topSquared,
  style,
  children,
}: {
  selected: boolean;
  radius: number;
  topSquared: boolean;
  style: StyleProp<ViewStyle>;
  children: React.ReactNode;
}) {
  const ramp = usePremiumRamp();
  if (!selected) return <View style={style}>{children}</View>;
  return (
    <LinearGradient
      colors={ramp}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        padding: 1.5,
        borderRadius: radius,
        borderTopLeftRadius: topSquared ? 0 : radius,
        borderTopRightRadius: topSquared ? 0 : radius,
      }}>
      <View style={style}>{children}</View>
    </LinearGradient>
  );
}

export function PlanCard({
  selected,
  onPress,
  badge,
  title,
  sub,
  price,
  unit,
  tight = false,
  roomy = false,
}: {
  selected: boolean;
  onPress: () => void;
  badge?: string;
  title: string;
  sub?: string;
  price: string;
  /** Billing period shown under the amount, e.g. "per year". */
  unit?: string;
  /** Short screen or large type: the card gives up padding so the screen still fits (5.3). */
  tight?: boolean;
  /** Tall screen with room to spare: the card takes one token more padding (5.2, PAYWALL_ROOMY_COST). */
  roomy?: boolean;
}) {
  const theme = useTheme();
  return (
    <SpringPressable onPress={onPress} style={{ marginTop: Spacing.two }}>
      {badge ? (
        /*
         * THE WEB'S RAMP, not a flat fill. euphoriainv.com runs purple to pink to orange across
         * every upgrade surface, and this badge sits directly above the plan it is selling, so a
         * flat theme.primary here read as a different product to the gradient CTA below it. The
         * three stops are the palette's own gradientFrom / premiumFrom / premiumTo; no new colour
         * is introduced. The gradient IS the background, so it carries the badge's radii itself.
         */
        <LinearGradient
          colors={[theme.gradientFrom, theme.premiumFrom, theme.premiumTo]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.planBadge}>
          <ThemedText type="smallBold" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={1} style={{ color: '#fff', fontSize: FontSize.label, lineHeight: 15, letterSpacing: 0.8 }}>{badge}</ThemedText>
        </LinearGradient>
      ) : null}
      {/*
        * THE SELECTED CARD IS EDGED IN THE RAMP, matching euphoriainv.com's Premium price card,
        * where the chosen plan is the only one with a gradient border and the other two are plain
        * dark. It was a flat 1.5pt theme.primary, which made the selected plan read as "the violet
        * one" while the badge directly above it and the CTA directly below were both the ramp.
        * Unselected keeps its hairline border exactly as before.
        */}
      <PremiumBorderOrPlain
        selected={selected}
        radius={Radius.lg}
        topSquared={Boolean(badge)}
        style={[
          styles.plan,
          tight && styles.planTight,
          roomy && styles.planRoomy,
          {
            /*
             * OPAQUE WHEN SELECTED. This was `theme.primary + '14'`, an 8%-alpha violet, which was
             * correct while the border was a flat stroke and became a defect the moment the frame
             * became a gradient: the ramp behind it showed straight through and the card rendered
             * as a FULL gradient fill instead of a gradient-edged dark card. Caught on device --
             * it also dropped "Works out at $6.67 a month" onto orange at unreadable contrast.
             * The web reference is explicit: gradient border, dark interior.
             */
            backgroundColor: theme.card,
            borderColor: selected ? 'transparent' : theme.border,
            borderWidth: selected ? 0 : StyleSheet.hairlineWidth,
            borderTopLeftRadius: badge ? 0 : Radius.lg,
            borderTopRightRadius: badge ? 0 : Radius.lg,
          },
        ]}>
        <View style={[styles.planRadio, { borderColor: selected ? theme.primary : theme.border, backgroundColor: selected ? theme.primary : 'transparent' }]}>
          {selected ? <UIcon name="check" size={12} color="#fff" /> : null}
        </View>
        <View style={{ flex: 1 }}>
          <ThemedText type="heading" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} style={{ fontSize: FontSize.bodyLg, lineHeight: 22 }}>{title}</ThemedText>
          {sub ? <ThemedText type="small" themeColor="mutedForeground" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={2} style={{ marginTop: 2 }}>{sub}</ThemedText> : null}
        </View>
        {/* price stacked over its billing period: the amount is what you are charged, the unit
            says how often, so annual and monthly are never both reading as "/mo" */}
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText type="heading" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={1} style={{ fontSize: FontSize.subhead, lineHeight: 24 }}>{price}</ThemedText>
          {unit ? <ThemedText type="small" themeColor="mutedForeground" maxFontSizeMultiplier={PAYWALL_MAX_FONT_SCALE} numberOfLines={1} style={{ marginTop: 1 }}>{unit}</ThemedText> : null}
        </View>
      </PremiumBorderOrPlain>
    </SpringPressable>
  );
}

export function BackChevron({ onPress }: { onPress?: () => void }) {
  const theme = useTheme();
  /*
   * NO onPress => NO CONTROL, just the space one would occupy.
   *
   * Reported 2026-08-22: "Back arrow doesn't work on the 'How much do you already know?' screen.
   * (Also: do we even need a back button here?)" That screen is step 0, where onboarding's `back`
   * returned undefined — but this still rendered a full SpringPressable that highlighted on touch
   * and announced itself to VoiceOver as the button "Back". A control that looks live, feels live,
   * answers to a screen reader and does nothing is worse than no control; the reporter read it as
   * broken rather than absent, which is precisely right.
   *
   * The placeholder keeps the progress segments in the same place, so hiding the chevron does not
   * shift the header on the screens that have no way back.
   */
  if (!onPress) return <View style={styles.chevron} />;
  // The chevron is a bare SVG path, so without a role and label VoiceOver announces "button" and
  // nothing else — the one control that gets a user OUT of onboarding was unnamed.
  return (
    <SpringPressable
      onPress={onPress}
      style={styles.chevron}
      scaleTo={0.85}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Back">
      <Svg width={18} height={18} viewBox="0 0 24 24">
        <Path d="M14.5 5 8 12l6.5 7" stroke={theme.mutedForeground} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    </SpringPressable>
  );
}

function Segment({ fill, color, track }: { fill: number; color: string; track: string }) {
  const reduced = useReducedMotion();
  const w = useSharedValue(reduced ? fill : 0);
  useEffect(() => {
    w.set(reduced ? fill : withSpring(fill, Spring.gentle));
  }, [fill, reduced, w]);
  const style = useAnimatedStyle(() => ({ width: `${w.get() * 100}%` }));
  return (
    <View style={[styles.seg, { backgroundColor: track }]}>
      <Animated.View style={[styles.segFill, { backgroundColor: color }, style]} />
    </View>
  );
}

export function ProgressHeader({ step, total, onBack }: { step: number; total: number; onBack?: () => void }) {
  const theme = useTheme();
  return (
    <View style={styles.progressRow}>
      <BackChevron onPress={onBack} />
      {/*
        * ONE BAR, NOT THREE.
        *
        * It used to be three segments each filled by `((step+1)/total)*3 - i`, so the whole bar
        * was really one value cut into thirds. That reads as three chapters the flow does not
        * have — nothing in onboarding is grouped in threes — and it makes a single step look
        * like a third of the journey on the screen where it lands at a boundary.
        *
        * One continuous fill of (step+1)/total: at 14 steps every screen is ~7.1% and the bar
        * says exactly what it means. The two gaps are gone with the segments, so the bar also
        * gets the full width back.
        */}
      <View style={styles.segRow}>
        <Segment fill={Math.max(0, Math.min(1, (step + 1) / total))} color={theme.primary} track={theme.muted} />
      </View>
    </View>
  );
}

/**
 * MULTI-SELECT INDICATOR.
 *
 * The multi steps rendered the same RadioDot as the single ones, so a screen that said "Pick as
 * many as you like" showed nine radio buttons under it. A circle is the platform's word for
 * mutually exclusive, and people stop after one pick when they see one — which quietly thinned
 * `topics`, the one answer where the learner names the subject directly.
 *
 * A square that fills and takes a tick is the other half of that vocabulary.
 */
function CheckBox({ selected }: { selected: boolean }) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.checkBox,
        {
          borderColor: selected ? theme.primary : theme.border,
          backgroundColor: selected ? theme.primary : 'transparent',
          borderWidth: selected ? 0 : 1.5,
        },
      ]}>
      {selected ? <UIcon name="check" size={14} color={theme.background} /> : null}
    </View>
  );
}

/** How thick an answer's bottom edge is, and how far it sinks under a finger. */
const OPTION_LIP = 3;

export function OptionCard({
  icon,
  title,
  sub,
  selected,
  onPress,
  compact = false,
  roomy = false,
  multi = false,
  tall = false,
  midList = false,
}: {
  /** Omit for text-only choices (the age bands). */
  icon?: BlockName;
  title: string;
  sub?: string;
  selected: boolean;
  onPress: () => void;
  /** Tighter row for long lists, where a full icon+subtitle card would swamp the screen. */
  compact?: boolean;
  /** Multi-select: draw a checkbox. A single choice draws nothing: tapping it answers the question. */
  multi?: boolean;
  /** Three options and nothing else on screen — one more size step. See optionXl. */
  tall?: boolean;
  /** Compact list SHORT enough to have slack: 5-6 rows. See optionSmPlus. */
  midList?: boolean;
  /*
   * Taller row for SHORT lists. Measured on this iPhone 17 Pro (402x874) from real captures:
   *
   *   3 options (experience)   content ends y=553  ->  321pt dead   (37% of the screen)
   *   4 options (horizon)      content ends y=579  ->  295pt dead
   *   5 options (blockers)     content ends y=796  ->   78pt dead
   *   9 options (topics)       content ends y=796  ->   78pt dead
   *
   * The last two are the binding constraint and must not grow — 78pt is one card's worth of
   * slack. So this is gated on COUNT, never applied globally: the screens that are already full
   * stay exactly as they are, and only the ones with a third of the viewport empty get taller.
   */
  roomy?: boolean;
}) {
  const theme = useTheme();
  /*
   * NO SCALE POP ON SELECT. This used to run
   *   withSequence(withSpring(1.035, Spring.bouncy), withSpring(1, Spring.smooth))
   * so tapping an option grew it to 1.035 -- and Spring.bouncy is zeta 0.72, which overshoots a
   * further ~4% -- reaching roughly 1.076 before shrinking back to 1. Grow-then-shrink on every
   * tap is what the owner described as "click something and it becomes huge and becomes small",
   * and it was REDUNDANT: `fill` and the border already animate to show selection, so the scale
   * carried no information the row was not already conveying.
   *
   * The press itself still has feedback -- SpringPressable scales to 0.97 under the finger,
   * which is a 3% inward move bound to the touch rather than an outward pop after it.
   */
  return (
    <SpringPressable
      onPress={onPress}
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={multi ? { checked: selected } : { selected }}
      accessibilityLabel={sub && !compact ? `${title}. ${sub}` : title}
      sink={OPTION_LIP}
      style={{ marginBottom: Spacing.two + 2 }}>
      <Animated.View
        style={[
          styles.option,
          !icon && styles.optionText,
          compact && styles.optionSm,
          midList && styles.optionSmPlus,
          roomy && styles.optionLg,
          tall && styles.optionXl,
          {
            // The page color, not a card fill: a list of filled boxes is the grey stack the owner
            // turned down. The outline and its lip say "press me"; purple says "this one".
            backgroundColor: selected ? `${theme.primary}2E` : theme.background,
            borderColor: selected ? theme.primary : theme.border,
          },
        ]}>
        {icon ? <BlockArt name={icon} size={tall ? 60 : roomy ? 52 : midList ? 44 : 38} /> : null}
        <View style={{ flex: 1 }}>
          {/* 18pt where the row can afford it. The longest answers sit in the five-row list, and at 18
              three of them broke onto a second line for one word. */}
          <ThemedText
            type="heading"
            style={roomy
              ? { fontSize: FontSize.subhead, lineHeight: 24 }
              : { fontSize: FontSize.body, lineHeight: 21 }}>{title}</ThemedText>
          {sub && !compact ? (
            /*
             * NOT mutedForeground, and this is the one sub in the file that earns the exception.
             *
             * mutedForeground is not a contrast failure — measured 7.05:1 on the card, which
             * clears WCAG AAA. The problem is register. `text` runs 16.57:1, muted runs 7.05,
             * and muted is used 382 times across 76 files, so the app's DEFAULT voice is its
             * secondary one and nothing ever reads as spoken at full volume.
             *
             * On an option card the sub is not metadata about the choice, it IS the choice:
             * "Total beginner" is a label, "I'm starting from zero" is the sentence a user
             * recognises themselves in. Putting the recognisable half in the aside voice while
             * the generic half gets the confident one is exactly backwards.
             *
             * 0.78 rather than a new token: it lands between the two existing values instead of
             * adding a third colour to a system that already has 382 call sites for this one.
             */
            <ThemedText type="small" style={roomy
              ? { marginTop: 3, opacity: 0.78, fontSize: FontSize.bodySm, lineHeight: 20 }
              : { marginTop: 2, opacity: 0.78 }}>{sub}</ThemedText>
          ) : null}
        </View>
        {multi ? <CheckBox selected={selected} /> : null}
      </Animated.View>
    </SpringPressable>
  );
}

/*
 * THE CURVES, AS FRACTIONS OF THE PLOT BOX.
 *
 * They used to be literal coordinates inside a fixed `viewBox="0 0 300 150"` with `height={150}`,
 * which is what pinned this chart to a 150pt band no matter how much room the screen had. Measured
 * on an iPhone 17 (402x874) on 2026-09-15: the plot ran y 371 to 544 and then 177pt of nothing sat
 * between the legend and Continue. The chart WAS the screen and it was the smaller half of it.
 *
 * Expressed as fractions, the same shape draws at any size the layout hands it. The numbers are the
 * originals divided by 300 and 150, so the curve is the one that shipped, not a redraw.
 */
const CURVE = {
  /** The x-axis, and the two gridlines above it. */
  axis: 0.9867,
  grid: [0.6667, 0.3467],
  /** Occasional practice: a shallow, nearly flat climb. */
  without: 'M {0.0267 0.9333} C {0.3667 0.88} {0.7 0.8267} {0.9733 0.7467}',
  /** Daily practice: the S-curve, two cubic segments. */
  with: 'M {0.0267 0.9467} C {0.3 0.92} {0.5 0.72} {0.6667 0.44} C {0.7733 0.2667} {0.8733 0.1467} {0.96 0.0933}',
  /** Where the end dot lands, which is the terminus of the `with` curve. */
  dot: [0.96, 0.0933],
} as const;

/**
 * The plot's height bounds.
 *
 * MIN is exactly the height this chart used to be, so the smallest device can never come out of
 * this change worse than it went in: on an iPhone SE the plot holds at 150 and the ScrollView the
 * step already lives in takes care of the overflow.
 *
 * MAX stops the other end. `flexGrow` with no ceiling would hand the chart every spare point on a
 * tall device, and a 500pt growth curve stops reading as a chart and starts reading as wallpaper.
 * 300 keeps it the biggest thing on the screen without letting it become the only thing.
 */
const CHART_MIN_H = 150;
const CHART_MAX_H = 300;

/** Window height at or above which a statement step centres its evidence. See StatementStep. */
const STATEMENT_CENTRE_MIN_H = 720;

/** Substitutes the fractional pairs in a template with real coordinates for this box. */
function scalePath(template: string, w: number, h: number): string {
  return template.replace(/\{([\d.]+) ([\d.]+)\}/g, (_m, fx: string, fy: string) =>
    `${(Number(fx) * w).toFixed(1)} ${(Number(fy) * h).toFixed(1)}`);
}

/** Daily practice vs occasional practice growth curves — both DRAW ON left→right. */
export function GrowthChart({ delay = 0 }: { delay?: number }) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  /*
   * MEASURED, not assumed. The plot fills whatever the flex chain leaves it, so its size is only
   * known after layout. Until then there is nothing to draw: rendering at a guessed size and then
   * re-rendering at the real one would run the whole draw-on animation twice, which reads as a
   * glitch rather than as a chart being drawn.
   */
  const [box, setBox] = useState({ w: 0, h: 0 });
  const measured = box.w > 0 && box.h > 0;
  /*
   * The dash sweep has to be at least as long as the path it hides, and the path is now as long as
   * the box makes it. A constant would under-reach on a tall device and leave the curve partly
   * drawn at rest. The perimeter is a cheap over-estimate that is always safe.
   */
  const len = (box.w + box.h) * 2;
  const withCurve = useSharedValue(0);
  const withoutCurve = useSharedValue(0);
  const dot = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (!measured) return;
    if (reduced) {
      // The instant path: both curves fully drawn, the dot already landed. Reduced Motion asks for
      // no movement, not for less chart.
      withCurve.set(0);
      withoutCurve.set(0);
      dot.set(1);
      return;
    }
    withCurve.set(len);
    withoutCurve.set(len);
    dot.set(0);
    // `delay` lets the caller line the draw-on up with the step's stagger instead of
    // racing it. Draw durations stay chart-specific; only the easing is tokenised.
    withoutCurve.set(withDelay(delay + Duration.fast, withTiming(0, { duration: 700, easing: Ease.outCubic })));
    withCurve.set(withDelay(delay + Duration.slow, withTiming(0, { duration: Duration.count, easing: Ease.outCubic })));
    dot.set(withDelay(delay + 1250, withTiming(1, { duration: Duration.base, easing: Ease.enter })));
  }, [reduced, delay, measured, len, withCurve, withoutCurve, dot]);

  const withProps = useAnimatedProps(() => ({ strokeDashoffset: withCurve.get() }));
  const withoutProps = useAnimatedProps(() => ({ strokeDashoffset: withoutCurve.get() }));
  const dotProps = useAnimatedProps(() => ({ opacity: dot.get(), r: 5 * dot.get() }));

  return (
    <View style={styles.chartCard}>
      <ThemedText type="small" themeColor="mutedForeground" style={{ fontSize: FontSize.label, lineHeight: 15 }}>Skill</ThemedText>
      {/* The plot claims the leftover height between the two axis labels. The viewBox is set to the
          MEASURED point size, so one user unit is one point in both directions and every stroke
          width below means what it says at any chart height. */}
      <View
        style={styles.chartPlot}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          setBox((b) => (Math.abs(b.w - width) < 1 && Math.abs(b.h - height) < 1 ? b : { w: width, h: height }));
        }}>
        {measured ? (
          <Svg width={box.w} height={box.h} viewBox={`0 0 ${String(box.w)} ${String(box.h)}`}>
            <Line x1={0} y1={CURVE.axis * box.h} x2={box.w} y2={CURVE.axis * box.h} stroke={theme.border} strokeWidth={1} />
            {CURVE.grid.map((g) => (
              <Line key={g} x1={0} y1={g * box.h} x2={box.w} y2={g * box.h} stroke={theme.border} strokeWidth={0.5} />
            ))}
            {/* without practice — shallow dashed (note: dashArray is used for the draw sweep, not visual dashes) */}
            <AnimatedPath d={scalePath(CURVE.without, box.w, box.h)} stroke={theme.mutedForeground} strokeWidth={2} fill="none" strokeLinecap="round" strokeDasharray={len} animatedProps={withoutProps} opacity={0.6} />
            {/* with Euphoria — S-curve draws on */}
            <AnimatedPath d={scalePath(CURVE.with, box.w, box.h)} stroke={theme.primary} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={len} animatedProps={withProps} />
            <AnimatedCircle cx={CURVE.dot[0] * box.w} cy={CURVE.dot[1] * box.h} fill={theme.primary} animatedProps={dotProps} />
          </Svg>
        ) : null}
      </View>
      {/*
        * "Time" BELONGS TO THE AXIS, not to the legend.
        *
        * Reported 2026-08-23: "the x-axis 'time' label needs to move — it's currently under the
        * words and looks weird. It should be on the right side of the axis instead."
        *
        * Right, and the cause was ORDERING, not alignment. This sat AFTER `chartLabels`, so the
        * two-line legend ("Ten minutes a day" / "Now and then") came between the label and
        * the axis it describes. `alignSelf: flex-end` was already putting it on the right — the
        * horizontal position was never the problem.
        *
        * It now sits immediately under the axis at its right end, where an x-axis label goes, and
        * the legend follows beneath both.
        *
        * NOTE: the audit files this under "first lesson". It is actually onboarding step 3,
        * `The habit is what makes it stick` (onboarding.tsx). Same screen, different place than
        * reported — worth knowing before hunting for it in the lesson runner.
        */}
      <ThemedText type="small" themeColor="mutedForeground" style={{ fontSize: FontSize.label, lineHeight: 15, alignSelf: 'flex-end' }}>Time</ThemedText>
      <View style={styles.chartLabels}>
        {/* iconLilac, not primary. This is 13px semibold, which is NOT "large text" under WCAG,
            so it needs 4.5:1 - and primary measures 4.48:1 on `card`. iconLilac is the palette's
            violet meant for text on dark and measures 8.26:1. The chart stroke and dot above stay
            primary: they are graphical, judged at 3:1, and pass. Same call as digest.tsx. */}
        {/*
          * THE CURVES LABEL THE HABIT, NOT THE PRODUCT.
          *
          * They read "With Euphoria" / "Without daily practice", and the gap between them is
          * roughly 4x. That is the SAME claim the copy on this step was rewritten to remove —
          * see the note on the statement entry in onboarding.tsx: "The old copy promised
          * '4x faster' with nothing behind it — an unsubstantiated performance claim inside a
          * paid finance funnel." The text went; the graph that drew it louder stayed.
          *
          * A chart asserts a magnitude the reader absorbs without arguing, so an unlabelled
          * 4x gap attributed to a named product is the stronger version of the claim, not a
          * softer one. Same exposure the PROOF block already guards against: App Store 2.3.1
          * (no misleading metadata) and FTC 16 CFR Part 465 (2024).
          *
          * Relabelled to compare PRACTICE FREQUENCIES. Compounding from consistent practice is
          * a general property of learning, not a performance figure for this app, and it is
          * what the headline above already says. Identical curves, identical motivation, and
          * nothing asserted that cannot be stood behind.
          */}
        <ThemedText type="smallBold" style={{ color: theme.iconLilac }}>Ten minutes a day</ThemedText>
        <ThemedText type="small" themeColor="mutedForeground">Now and then</ThemedText>
      </View>
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * Step archetypes. Every onboarding screen is one of these, so density and
 * rhythm stay identical across the flow — one idea per screen, big heading,
 * generous spacing. This consistency is the fix for "the paywall looks overdone":
 * the paywall isn't too rich, the rest were too thin.
 * ──────────────────────────────────────────────────────────────────────────── */

/**
 * `icon` is a SPRITE, not a UIcon name. These are content marks — a wallet beside "Grow my
 * wealth", a seedling beside "Total beginner" — on the first screens anyone sees, and they were
 * the last vector art in a flow the rest of the app no longer matches. Typing it as PixelSprite
 * rather than a string key means a choice added without art will not compile.
 */
export type Choice = { key: string; title: string; sub?: string; icon?: BlockName };

/**
 * `speech` puts the line in Atlas's mouth instead of setting it as a page title.
 *
 * WHY: screen audit (`refs/audit/20260810/FINDINGS.md`, ONBOARDING), 4/4 of the apps checked frame
 * their onboarding quiz as a CONVERSATION with a character — Duolingo with Duo (uniqueness 8), Speak
 * with its AI tutor (9), Learna the same (8), Solid Starts with named experts (9). This flow already
 * had the character and the reactions: every STEPS entry carries a `face`, so Atlas is `watching`
 * for the experience question and `whoa` for the 20%-drop one. He reacted per question and never
 * asked one. The gap was framing, not assets.
 *
 * ONLY QUESTIONS, NOT STATEMENTS. A statement step carries a chart or a proof block beneath it;
 * those are the app telling you something, and a speech bubble with a chart hanging off it is a
 * different, worse idea. `speech` is opt-in and the statement path does not pass it.
 *
 * The bubble types at 26ms/char, so a 40-character question takes about a second before it can be
 * read. That is a real cost on a ten-question flow, taken deliberately because it is the mechanism
 * the comparators converge on — and `useReducedMotion` renders it instantly for anyone who has
 * asked the OS for less movement.
 */
export function StepHeading({ title, sub, speech }: { title: string; sub?: string; speech?: boolean }) {
  return (
    <View style={[styles.stepHead, speech && styles.stepHeadSpeech]}>
      {speech ? (
        <AtlasSpeech text={title} tail="top" tailAlign="center" maxWidth={352} textStyle={styles.stepQSpeech} />
      ) : (
        <ThemedText type="display" style={styles.stepQ}>{title}</ThemedText>
      )}
      {sub ? (
        // Centred with or without a bubble: Atlas stands in the middle of the platform above, and a
        // left-aligned line under him read as belonging to somebody else.
        <ThemedText
          type="body"
          themeColor="mutedForeground"
          style={styles.stepSub}>{sub}</ThemedText>
      ) : null}
    </View>
  );
}

export function SingleSelectStep({
  question,
  sub,
  options,
  value,
  onChange,
  compact,
}: {
  question: string;
  sub?: string;
  options: Choice[];
  value: string | null;
  onChange: (key: string) => void;
  compact?: boolean;
}) {
  return (
    <>
      <StepHeading title={question} sub={sub} speech />
      <View style={styles.stepOptions}>
        {options.map((o, i) => (
          <RiseIn key={o.key} delay={childDelay(i)}>
            <OptionCard
              icon={o.icon}
              title={o.title}
              sub={o.sub}
              compact={compact ?? options.length > 4}
              midList={options.length > 4 && options.length <= 6}
              roomy={options.length <= 4}
              tall={options.length <= 3}
              selected={value === o.key}
              onPress={() => onChange(o.key)}
            />
          </RiseIn>
        ))}
      </View>
    </>
  );
}

export function MultiSelectStep({
  question,
  sub,
  options,
  values,
  onToggle,
}: {
  question: string;
  sub?: string;
  options: Choice[];
  values: string[];
  onToggle: (key: string) => void;
}) {
  return (
    <>
      {/* No default sub. "Pick as many as you like." sat OUTSIDE the bubble in mutedForeground,
          belonging to neither Atlas nor the options, and the checkbox now says it without words. */}
      <StepHeading title={question} sub={sub} speech />
      <View style={styles.stepOptions}>
        {options.map((o, i) => (
          <RiseIn key={o.key} delay={childDelay(i)}>
            <OptionCard
              icon={o.icon}
              title={o.title}
              sub={o.sub}
              multi
              compact={options.length > 4}
              midList={options.length > 4 && options.length <= 6}
              selected={values.includes(o.key)}
              onPress={() => onToggle(o.key)}
            />
          </RiseIn>
        ))}
      </View>
    </>
  );
}

/**
 * A screen that asserts rather than asks — the beats that break up the questions.
 *
 * ── IT USES ITS HEIGHT NOW ──────────────────────────────────────────────────────────────────
 * This was a bare fragment, so it top-packed inside a ScrollView whose content container is
 * `justifyContent: flex-start` and stranded everything left over at the bottom. Measured on an
 * iPhone 17 (402x874) on 2026-09-15, both statement screens in the flow had a hole in them:
 *
 *   step 4  "The habit is what makes it stick"   legend ended y=585, Continue began y=762  -> 177pt
 *   step 8  "Everything you need to start"       last card ended y=627, Continue at y=762  -> 135pt
 *
 * For comparison, the reveal step ends at y=743 against the same y=762 button, because it is the
 * one step onboarding.tsx marks `fillsViewport`. The mechanism already existed and had simply
 * never been extended to the statement archetype. It is now, in both places.
 *
 * THE HEADING STAYS PUT and only the BODY grows. A statement is a headline with evidence under it,
 * so pushing the headline down to centre the whole block would cost the screen its anchor. The
 * body claims the leftover height instead:
 *   - a child that can grow (the chart) fills it and becomes the hero of the screen
 *   - a child that cannot (the three proof cards) is centred in it, which splits the old hole
 *     evenly above and below rather than dumping all of it at the bottom
 * One rule, two correct outcomes, and no spacer anywhere.
 */
export function StatementStep({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  /*
   * The height threshold for centring, and it is a measurement rather than a taste.
   *
   * The proof block is the tallest thing a statement carries: three cards at roughly 280pt, under
   * a two-line headline, under the 99pt Atlas stage, over a 62pt pinned button. On a 667pt SE that
   * already adds up to more than the viewport, so there is no slack and centring can only push the
   * last card under the button. On the 874pt iPhone 17 there was 135pt spare, which is the hole
   * this whole change is about.
   *
   * 720 sits between the two with room either side: every modern iPhone except the SE class clears
   * it, and the SE class keeps the top-packed layout that has always fitted it.
   */
  const { height } = useWindowDimensions();
  const roomToCentre = height >= STATEMENT_CENTRE_MIN_H;
  return (
    <View style={styles.statementBody}>
      <StepHeading title={title} sub={sub} />
      {children ? (
        <View style={[styles.statementContent, roomToCentre && styles.statementCentre]}>{children}</View>
      ) : null}
    </View>
  );
}

/*
 * THE REVEAL BEAT, timed from the moment the step mounts:
 *   ~400ms Atlas's celebrate hop on the platform, beside the first course's block object (both are
 *          <AtlasStage> in onboarding.tsx)
 *   700ms  the stats start rolling up
 *
 * The first course's object is the join: the loader set it down in slot 1, it stands on the platform
 * here, it leads the list below, and /start and Home open on the same picture. (Until 2026-12-24 a
 * pixel beam and a numbered node did that job. They were drawn in the old pixel style, and a second
 * pedestal under a lit platform would have been two.)
 */
const REVEAL_STATS_AT = 700;

/**
 * A stat that starts rolling at REVEAL_STATS_AT instead of on mount.
 *
 * NumberRollup counts from its mount, so mounted with the step it would start at 0ms, on top of
 * the beam (150ms) and Atlas's hop: three motions starting together read as one blur rather than a
 * sequence, which is the "one orchestrated moment" AGENTS.md asks for turned into three scattered
 * ones. It is held back by mounting it late, with a static '0' in its place, because
 * NumberRollup starts from '0' too, so the swap is invisible.
 *
 * Reduce Motion renders the final value as plain text and never mounts NumberRollup: NumberRollup's
 * reduced branch still paints one frame of '0' before its effect lands the value, which is a
 * flicker on the one path that promised a static screen.
 */
function RevealStat({ value, color }: { value: number; color: string }) {
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setArmed(true), REVEAL_STATS_AT);
    return () => clearTimeout(t);
  }, [reduced]);
  if (reduced) return <ThemedText type="display" style={{ color }}>{String(value)}</ThemedText>;
  return armed
    ? <NumberRollup value={value} type="display" style={{ color }} />
    // The held '0' is only a start frame: VoiceOver landing here in the first 700ms must hear the
    // real count, not a zero the plan does not contain.
    : <ThemedText type="display" style={{ color }} accessibilityLabel={String(value)}>0</ThemedText>;
}

/** The width every course picture in the plan sits in, sized to the first one. */
const PLAN_ART = 64;

/** The payoff: the answers become a named, ordered path of REAL courses. */
export function PlanRevealStep({
  tierLabel,
  picks,
  perDay,
  weeks,
}: {
  tierLabel: string;
  /** Each course PLUS the answer that earned it its slot — see recommendPathDetailed. */
  picks: { course: { id: string; title: string; totalLessons: number }; reason: string }[];
  perDay: number;
  weeks: number;
}) {
  const theme = useTheme();
  const totalLessons = picks.reduce((n, x) => n + x.course.totalLessons, 0);
  return (
    // Spread across the leftover viewport height instead of packing to the top.
    <View style={styles.planBody}>
      <View style={styles.planHead}>
        <ThemedText type="display" style={styles.planTitle}>Your path is ready</ThemedText>
        {/* "a advanced track" — tierLabel is data, so the article has to agree with it. The pace is
            the one this learner's plan really has, never a wish (see `perDay` in onboarding.tsx). */}
        <ThemedText type="body" themeColor="mutedForeground" style={styles.planSub}>
          {`Tuned for ${/^[aeiou]/i.test(tierLabel) ? 'an' : 'a'} ${tierLabel}, ${perDay === 1 ? 'one new lesson' : `${String(perDay)} lessons`} a day.`}
        </ThemedText>
      </View>
      {/* The commitment they are agreeing to, up here and in the open: no box around it. */}
      <View style={styles.planSummary}>
        <View style={styles.planStat}>
          <RevealStat value={totalLessons} color={theme.iconLilac} />
          <ThemedText type="small" themeColor="mutedForeground">lessons</ThemedText>
        </View>
        <View style={[styles.planDivider, { backgroundColor: theme.border }]} />
        <View style={styles.planStat}>
          <RevealStat value={weeks} color={theme.iconLilac} />
          <ThemedText type="small" themeColor="mutedForeground">{weeks === 1 ? 'week' : 'weeks'}</ThemedText>
        </View>
      </View>
      <View>
        {picks.map(({ course: c, reason }, i) => {
          // Course 1 is the one actually starting, so it is the only outlined row and carries the big
          // picture. The other two follow it on the open page, joined by the path's own line.
          // Plain View, not RewardPop: three cards popping in on a stagger read as parts arriving
          // separately rather than a plan being revealed.
          const accent = courseAccent(c.id);
          const lead = i === 0;
          return (
            <View key={c.id}>
              {i > 0 ? <View style={[styles.planLink, { backgroundColor: theme.border }]} /> : null}
              <View style={[styles.planRow, lead && [styles.planRowLead, { backgroundColor: theme.background, borderColor: accent }]]}>
                <View style={styles.planArt}><CourseMark id={c.id} size={lead ? 64 : 48} /></View>
                <View style={{ flex: 1 }}>
                  <ThemedText type="heading">{c.title}</ThemedText>
                  {/* The reason is the whole point: it is drawn from the user's OWN answers, so the
                      path stops looking like three courses that fell out of the sky. */}
                  <ThemedText type="small" themeColor="mutedForeground" style={styles.planReason} numberOfLines={2}>{reason}</ThemedText>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export function Stars({ count = 5 }: { count?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Svg key={i} width={18} height={18} viewBox="0 0 24 24">
          <Path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" fill="#FBBF24" />
        </Svg>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  // trial timeline — the rail column is fixed-width so every title starts on the same x
  plan: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two + 4, padding: Spacing.three + 4, borderRadius: Radius.lg },
  /** 20pt of padding twice over is 32pt of the no-scroll budget on a 667pt SE (PAYWALL_MAX_FONT_SCALE). */
  planTight: { padding: Spacing.two + 4 },
  planRoomy: { padding: Spacing.four },
  // sits flush on the card's top edge, which squares off its top corners
  planBadge: { alignSelf: 'stretch', alignItems: 'center', paddingVertical: 5, borderTopLeftRadius: Radius.lg, borderTopRightRadius: Radius.lg },
  planRadio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  chevron: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  segRow: { flex: 1, flexDirection: 'row', gap: 6 },
  seg: { flex: 1, height: 7, borderRadius: Radius.chipLg, overflow: 'hidden' },
  segFill: { height: 7, borderRadius: Radius.chipLg },
  track: { flex: 1, height: 6, borderRadius: Radius.chip, overflow: 'hidden' },
  fill: { height: 6, borderRadius: Radius.chip },
  /* One look for every answer row: outlined, with a lip. The block picture carries no tile of its
     own, so its size is the row's height and the padding only has to keep it off the outline. */
  option: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three, paddingVertical: Spacing.two,
    borderRadius: Radius.xl, borderCurve: 'continuous', borderWidth: 2, borderBottomWidth: 2 + OPTION_LIP,
  },
  /* No picture: the words hold the row open to a comfortable target on their own. */
  optionText: { minHeight: 56, paddingHorizontal: Spacing.four },
  /* Seven topics is the longest list in the flow, so it sets the smallest row: 38pt of picture. */
  optionSm: { paddingVertical: Spacing.one, gap: Spacing.two + 4 },
  /* Five or six rows. */
  optionSmPlus: { paddingVertical: Spacing.two },
  checkBox: { width: 22, height: 22, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  /* Four rows, then three: the picture grows first and the padding second, because height bought
     with padding alone is what made these cards read as inflated the first time. */
  optionLg: { paddingVertical: Spacing.two + 4 },
  optionXl: { paddingVertical: Spacing.three },
  // one idea per screen: the heading owns the top of the viewport, options sit well below it
  stepHead: { marginTop: Spacing.two },
  // Centred: the bubble hangs from Atlas, who is centred in the persistent stage above.
  stepHeadSpeech: { alignItems: 'center' },
  // 18pt, not the bubble's default 15. Still well below `display`, which is the trade the
  // conversational framing costs — a question Atlas asks is a line of dialogue, not a headline.
  stepQSpeech: { fontSize: FontSize.subhead, lineHeight: 25 },
  stepQ: { textAlign: 'center', lineHeight: 36 },
  stepSub: { marginTop: Spacing.two, lineHeight: 21, textAlign: 'center', paddingHorizontal: Spacing.two },
  stepOptions: { marginTop: Spacing.four },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.three + 2, paddingVertical: Spacing.one },
  /** Course 1 only: outlined in its own color, with the same lip an answer row has. */
  planRowLead: {
    paddingHorizontal: Spacing.three, paddingVertical: Spacing.two + 4, borderRadius: Radius.xl, borderCurve: 'continuous',
    borderWidth: 2, borderBottomWidth: 2 + OPTION_LIP,
  },
  /** One column for every picture, so the names line up and the line below runs through the middles. */
  planArt: { width: PLAN_ART, alignItems: 'center' },
  planReason: { marginTop: Spacing.half, lineHeight: 18 },
  planLink: { width: 2, height: Spacing.two + 4, marginLeft: Spacing.three + 2 + PLAN_ART / 2 - 1 },
  planHead: { alignItems: 'center' },
  planTitle: { textAlign: 'center', lineHeight: 38 },
  planSub: { textAlign: 'center', marginTop: Spacing.one },
  /** Heading, numbers and course list, spread across whatever height is left over. */
  planBody: { flexGrow: 1, justifyContent: 'space-between', gap: Spacing.three, paddingBottom: Spacing.two },
  /** Opens the flex chain from the step down to its body. Paired with `fillsViewport` in
   *  onboarding.tsx, which is what gives this height to claim in the first place. */
  statementBody: { flexGrow: 1 },
  /** The evidence under the headline. `center` is the fallback for content that cannot grow;
   *  anything with its own flexGrow (the chart) fills this instead and centring becomes moot.
   *
   *  NO paddingBottom HERE. The step's ScrollView already pads its content container, and adding a
   *  second one pushed the last proof card past the pinned Continue on an iPhone SE. See
   *  `statementCentre` for why the centring itself is conditional. */
  statementContent: { flexGrow: 1, flexShrink: 1, marginTop: Spacing.three },
  /**
   * CENTRING IS ONLY SAFE WHEN THERE IS SLACK TO CENTRE IN.
   *
   * Flexbox `center` has no safe variant in React Native: when the content is TALLER than the box,
   * it overflows equally in both directions instead of pinning to the start, and the half that
   * goes up is the half you cannot scroll back to.
   *
   * The short screen has no slack to give. Measured on an iPhone SE (375x667) on 2026-09-15, the
   * proof step's three cards already run to y=604 against a Continue pinned at y=589 with NO
   * centring at all: an A/B on the device against the pre-change layout produced byte-identical
   * frames, so that underlap is a pre-existing defect of that screen and not something centring
   * introduced. What matters here is that centring must not be allowed to make it worse.
   *
   * So a statement centres its evidence only where there is room, and top-packs everywhere else,
   * which is exactly the layout the small screen had before and measured identically after. The
   * tall screen gets the balance; the short screen is left precisely as it was found.
   */
  statementCentre: { justifyContent: 'center' },
  planSummary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.five },
  planStat: { alignItems: 'center' },
  planDivider: { width: StyleSheet.hairlineWidth, height: 34 },
  /*
   * THE CHART IS NOW THE HERO OF ITS SCREEN, not a band inside it.
   *
   * `flexGrow` is what claims the 177pt that used to sit empty between the legend and Continue on
   * an iPhone 17. `flexShrink` is its other half and matters more on a small device: on an SE the
   * card gives height back rather than pushing the legend off the bottom, and the step's own
   * ScrollView takes whatever is still over.
   *
   * `maxHeight` is the ceiling, and it is on the CARD rather than the plot so the two axis labels
   * and the legend are inside the bound. Beyond it the parent's `justifyContent: center` takes
   * over and the extra space splits evenly above and below, which is a balanced screen rather
   * than a bottom-heavy one.
   */
  chartCard: { paddingHorizontal: Spacing.one, gap: Spacing.one,
    flexGrow: 1, flexShrink: 1, maxHeight: CHART_MAX_H + 96 },
  /** The plot itself: everything the card has left after Skill, Time and the legend. */
  chartPlot: { flexGrow: 1, flexShrink: 1, minHeight: CHART_MIN_H, maxHeight: CHART_MAX_H },
  chartLabels: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two, marginTop: Spacing.one },
});

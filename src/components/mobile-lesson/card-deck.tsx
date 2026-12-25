/**
 * The clickthrough: one authored step, shown as three or four cards.
 *
 * WHY IT IS A DECK AND NOT FOUR STEPS. Lesson length, the progress bar, the dev preview's step
 * counter and saved progress all read `lesson.steps.length`. Turning one step into four would move
 * every learner's saved position the moment this shipped. `expandSteps()` already made this call
 * once, for progressiveCalc, which "intentionally stays as ONE outer screen ... instead of
 * distorting lesson progress". A deck is the same decision for the same reason.
 *
 * SO THE DECK OWNS ITS OWN PROGRESS. The dots at the top are progress WITHIN the step; the lesson's
 * own bar above is untouched and still counts steps. Two progress indicators sounds like one too
 * many, and it would be if they measured the same thing, but a learner four cards into a step needs
 * to know the step ends and the lesson bar cannot tell them that.
 *
 * BACK GOES BACKWARD THROUGH CARDS FIRST. Pressing back on card three returns to card two rather
 * than leaving the step. Leaving from the middle of a deck would discard cards the learner has read
 * and is the kind of small wrongness that makes an app feel careless.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import Animated, { FadeIn, Keyframe, useReducedMotion } from 'react-native-reanimated';

import { useLessonStepState } from '@/components/lesson-step-session';
import { Button } from '@/components/ui/button';
import { ChartCard, IdeaCard, TakeawayCard, TermCard } from '@/components/mobile-lesson/cards';
import { DeckInteractive } from '@/components/mobile-lesson/deck-interactives';
import { PictureCard } from '@/components/voxel/picture-card';
import { LessonColors, SHORT_PHONE } from '@/constants/lesson-design';
import { CLIP_DRAWS_ATLAS } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { STORY_HIDES_FLOAT } from '@/lib/mobile-lesson/parts/story';
import { TOGGLE_HIDES_FLOAT } from '@/lib/mobile-lesson/parts/toggle';
import { LEDGER_HIDES_FLOAT } from '@/lib/mobile-lesson/parts/ledger';
import { ANSWER_DRAWS_ATLAS } from '@/lib/mobile-lesson/parts/answer';
import { GRAPH_DRAWS_ATLAS } from '@/lib/mobile-lesson/parts/graph';
import { VOXEL_DRAWS_ATLAS } from '@/lib/voxel-native/spec';
import type { MobileCard, MobileDeck } from '@/lib/mobile-lesson/types';

/**
 * Does this card draw its own Atlas?
 *
 * Prevents: two Atlases on one screen (CONSTITUTION 5.6, one mascot per screen). A graph, a sum, a
 * voxel piece and a build-up clip each mount an <Atlas> inside the card, and lesson.tsx floats its
 * Ask-Atlas button over every step. lesson.tsx hides its button while this is true for the card.
 *
 * The native-lesson cards (story, toggle, ledger; src/lib/native-lessons) draw no Atlas, but their
 * stage and 48pt chips fill the card, so the floating Ask-Atlas button would sit on top of them.
 * Hiding it is the same switch; their *_HIDES_FLOAT constants name why it is on.
 */
export function cardDrawsAtlas(card: MobileCard | undefined): boolean {
  if (card?.kind !== 'interactive') return false;
  const k = card.spec.kind;
  if (k === 'build') return CLIP_DRAWS_ATLAS;
  // Native-lesson cards: see the note above.
  if (k === 'story') return STORY_HIDES_FLOAT;
  if (k === 'toggle') return TOGGLE_HIDES_FLOAT;
  if (k === 'ledger') return LEDGER_HIDES_FLOAT;
  if (k === 'voxel') return VOXEL_DRAWS_ATLAS;
  if (k === 'graph') return GRAPH_DRAWS_ATLAS;
  if (k === 'answer') return ANSWER_DRAWS_ATLAS;
  return false;
}

/*
 * CARD-TO-CARD, measured from Brilliant's step change (research2 brilliant-lessons.md M7): the old
 * card drifts 8pt left and fades in 100ms, the screen is empty for 100ms, then the new card fades in
 * over 200ms. Before, the old card vanished in one frame and the new one faded over it, which read as
 * a flash rather than a turn of the page. Opacity and an 8pt drift only: no scale, no spring.
 */
const CARD_EXIT_MS = 100;
const CARD_BLANK_MS = 100;
const CARD_IN_MS = 200;
/** Until the new card has landed, a tap was meant for the one before it. */
const SETTLE_MS = CARD_EXIT_MS + CARD_BLANK_MS + CARD_IN_MS;
const cardExit = new Keyframe({
  0: { opacity: 1, transform: [{ translateX: 0 }] },
  100: { opacity: 0, transform: [{ translateX: -8 }] },
}).duration(CARD_EXIT_MS);

/**
 * Does this card require the learner to do something before Continue unlocks?
 *
 * Only the interactive does. A card that is purely read cannot be "completed", and gating it behind
 * a timer would be inventing friction; the lesson's own dwell rules already handle pacing.
 */
function needsWork(card: MobileCard): boolean {
  return card.kind === 'interactive';
}

function CardBody({ card, onWorked }: { card: MobileCard; onWorked: () => void }) {
  if (card.kind === 'idea') return <IdeaCard card={card} />;
  if (card.kind === 'term') return <TermCard card={card} />;
  if (card.kind === 'chart') return <ChartCard card={card} />;
  if (card.kind === 'takeaway') return <TakeawayCard card={card} />;
  if (card.kind === 'picture') return <PictureCard card={card} />;
  if (card.kind === 'interactive') return <DeckInteractive spec={card.spec} onWorked={onWorked} />;
  return null;
}

/** Stable identity so the snapshot initializer is not a new object on every render. */
const EMPTY_WORKED: Record<number, boolean> = {};

export interface CardDeckProps {
  deck: MobileDeck;
  /** Called once the last card is finished. The lesson advances to its next step. */
  onComplete: () => void;
  /**
   * Called when the learner presses back on the FIRST card, so the lesson can leave the step.
   * Omitted means there is nothing behind this step and back is hidden on card one.
   */
  onExit?: () => void;
  /** Told whether the active card draws its own Atlas, so the lesson can hide its floating one. */
  onAtlasCard?: (drawsAtlas: boolean) => void;
  /** Told whether this card shows Back, so Atlas keeps his bubble off it (personal-finance:4, 2026-12-24). */
  onBackShown?: (shown: boolean) => void;
  /**
   * Told the height of the Back / Got it footer, so the lesson can float Ask-Atlas ABOVE it.
   *
   * Prevents: the floating Atlas (bottom:20, right:16, 52pt) sitting on the right end of Got it.
   * Measured on iPhone 17 Pro, 2026-09-22, personal-finance lesson 15 step 3: Got it at y 784..828
   * against the Atlas at 766..820, so the mascot covered the CTA and took its taps.
   * Measured, not a constant, because Dynamic Type grows both buttons. Reports 0 on unmount.
   */
  onFooterHeight?: (height: number) => void;
}

export function CardDeck({ deck, onComplete, onExit, onAtlasCard, onBackShown, onFooterHeight }: CardDeckProps) {
  const reduced = useReducedMotion();
  const { height: windowH } = useWindowDimensions();
  /*
   * POSITION SURVIVES STEPPING BACK INTO THE DECK.
   *
   * These were plain useState, and lesson.tsx keys the step body by lesson and step index, so going back
   * one screen and forward again REMOUNTED the deck: it restarted at card 0 with every interactive
   * locked, and the learner had to re-tap their way through cards they had already read. The
   * lesson's documented resume rule is "position only, not child snapshots", but that rule is about
   * COLD resume — it was never about the in-session Back button that sits on the screen.
   *
   * useLessonStepState is the mechanism that already exists for this and is useState-compatible.
   * It is per mounted lesson attempt and nothing is persisted, so leaving the lesson still starts
   * the deck fresh.
   */
  const [index, setIndex] = useLessonStepState<number>('deck.index', 0);
  const [worked, setWorked] = useLessonStepState<Record<number, boolean>>('deck.worked', EMPTY_WORKED);

  const card = deck.cards[index];
  const last = index >= deck.cards.length - 1;
  const locked = card ? needsWork(card) && !worked[index] : false;

  const drawsAtlas = cardDrawsAtlas(card);
  useEffect(() => { onAtlasCard?.(drawsAtlas); }, [drawsAtlas, onAtlasCard]);
  // Leaving the step must hand the floating Atlas back, or the next step would start without it.
  useEffect(() => () => onAtlasCard?.(false), [onAtlasCard]);
  // Same hand-back for the footer lane: the next step must not inherit this deck's lift.
  useEffect(() => () => onFooterHeight?.(0), [onFooterHeight]);
  /*
   * What Atlas must clear is the main button. Back sits above it with the row to itself, so he waits
   * beside Back: lifted over both, he stood on the last line of a long idea or a film's caption.
   */
  const [footerH, setFooterH] = useState(0);
  const [backH, setBackH] = useState(0);
  const onFooterLayout = useCallback((e: LayoutChangeEvent) => setFooterH(e.nativeEvent.layout.height), []);

  /*
   * Forward waits out the exit plus the blank beat; Back is a cut (no delay), the same rule the
   * scene card's captions follow, because rereading should not cost the learner a pause.
   */
  const [forward, setForward] = useState(true);

  /*
   * The setters are in these dep arrays because useLessonStepState returns a useCallback, not the
   * stable identity useState hands out. It is memoized on [context, stateKey], so both are stable
   * for the life of a mounted step and listing them changes nothing at runtime — it just stops the
   * lint rule from being right about a real (if currently harmless) staleness hazard.
   */
  const markWorked = useCallback(() => {
    setWorked((w) => (w[index] ? w : { ...w, [index]: true }));
  }, [index, setWorked]);

  /* A double tap on Got it must not walk past the card that just arrived. `settled` moves when the card does. */
  const settled = useRef(0);
  useEffect(() => { settled.current = Date.now() + SETTLE_MS; }, [index]);

  const advance = useCallback(() => {
    if (Date.now() < settled.current) return;
    if (last) { onComplete(); return; }
    setForward(true);
    setIndex((i) => Math.min(i + 1, deck.cards.length - 1));
  }, [last, onComplete, deck.cards.length, setIndex]);

  const back = useCallback(() => {
    if (index === 0) { onExit?.(); return; }
    setForward(false);
    setIndex((i) => Math.max(0, i - 1));
  }, [index, onExit, setIndex]);

  const dots = useMemo(() => deck.cards.map((_, i) => i), [deck.cards]);
  /*
   * A deck of one card has nothing to count and nowhere of its own to go back to: the lesson's own
   * chevron does that. The 70pt this frees is what lets a graph and its sliders fit an iPhone SE.
   */
  const alone = deck.cards.length === 1;
  const hasBack = !alone && (index > 0 || !!onExit);
  useEffect(() => { onBackShown?.(hasBack); }, [hasBack, onBackShown]);
  useEffect(() => () => onBackShown?.(false), [onBackShown]);
  useEffect(() => { if (footerH) onFooterHeight?.(footerH - (hasBack && backH ? backH + FOOTER_GAP : 0)); }, [footerH, backH, hasBack, onFooterHeight]);

  // A deck with no cards cannot happen: scripts/mobile-deck-audit.mjs fails the build on one. The
  // guard exists so that if it ever did, the learner gets a step they can leave rather than a
  // frozen screen.
  if (!card) {
    return (
      <View style={styles.shell}>
        <Button label="Continue" onPress={onComplete} />
      </View>
    );
  }

  return (
    <View style={styles.shell}>
      <View style={[styles.header, windowH < SHORT_PHONE && styles.headerShort]}>
        {alone ? null : (
          <View style={styles.dots} accessibilityRole="progressbar"
            accessibilityLabel={`Card ${index + 1} of ${deck.cards.length}`}>
            {dots.map((i) => (
              <View key={i} style={[styles.dot, i === index && styles.dotOn, i < index && styles.dotDone]} />
            ))}
          </View>
        )}
      </View>

      <View style={styles.stage}>
        <Animated.View
          // Remounting on index is what makes each card's entering animation actually run.
          key={index}
          entering={reduced ? undefined : FadeIn.delay(forward ? CARD_EXIT_MS + CARD_BLANK_MS : 0).duration(CARD_IN_MS)}
          exiting={reduced ? undefined : cardExit}
          // Absolute so the leaving card and the arriving one overlap for their 100ms instead of
          // stacking in the column and shoving the new card down half a screen.
          style={StyleSheet.absoluteFill}
        >
          <CardBody card={card} onWorked={markWorked} />
        </Animated.View>
      </View>

      <View style={styles.footer} onLayout={onFooterLayout}>
        {hasBack ? (
          <View onLayout={(e) => setBackH(e.nativeEvent.layout.height)}>
            <Button variant="ghost" label="Back" onPress={back} />
          </View>
        ) : null}
        <Button
          label={last ? 'Continue' : 'Got it'}
          onPress={advance}
          disabled={locked}
        />
      </View>
    </View>
  );
}

const FOOTER_GAP = 10;

const styles = StyleSheet.create({
  shell: { flex: 1, justifyContent: 'space-between' },
  header: { alignItems: 'center', gap: 10, paddingTop: 8, paddingHorizontal: 24 },
  /* An iPhone SE: these 8pt are what the picture cards were short of, and their last line sat under Back. */
  headerShort: { paddingTop: 0 },
  dots: { flexDirection: 'row', gap: 6 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: LessonColors.border,
  },
  dotOn: { backgroundColor: LessonColors.accent, width: 22 },
  dotDone: { backgroundColor: LessonColors.primary },
  stage: { flex: 1 },
  footer: { gap: FOOTER_GAP, paddingHorizontal: 24, paddingBottom: 12 },
});

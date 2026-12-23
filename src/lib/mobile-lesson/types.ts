/**
 * The mobile lesson shape.
 *
 * WHY THIS EXISTS. The corpus is authored for a desktop browser. Measured across all 12 courses:
 * `interactiveGraph` runs to a median of 2,557 characters and `teachingSlide` to 1,636, and between
 * them those two types hold essentially all the prose in the product (721 steps out of 4,050). A
 * phone viewport holds roughly 1,000 characters, so the median graph step is two and a half
 * screenfuls of reading before you reach the chart that was the point of it.
 *
 * The fix is not a smaller font. On mobile the app teaches a genuinely simpler version of the same
 * lesson: one idea per card, one short sentence per idea, and a picture doing the work that a
 * paragraph was doing on the web.
 *
 * WHAT A DECK IS. One heavy authored step becomes ONE `mobileDeck` step holding three or four
 * cards, NOT three or four separate lesson steps. That distinction is load-bearing. Lesson length,
 * the progress bar, the step counter in the dev preview and saved progress all key off
 * `lesson.steps.length`, so expanding one step into four would silently move every learner's saved
 * position. `expandSteps()` already made this exact call for progressiveCalc, which "intentionally
 * stays as ONE outer screen ... instead of distorting lesson progress". Same reasoning, same shape.
 */
import type { AnimatedVisual } from '@/lib/curriculum';
import type { BuildSpec } from './clickthrough/types';
import type { StorySpec } from './parts/story';
import type { ToggleSpec } from './parts/toggle';
import type { LedgerSpec } from './parts/ledger';
import type { VoxelSpec } from '../voxel-native/spec';
import type { GraphSpec } from './parts/graph';
import type { AnswerSpec } from './parts/answer';

/** A new word an idea card uses. Tapping it in the sentence says what it means. */
export interface IdeaWord { term: string; definition: string; example?: string }

/**
 * A pixel scene on a card.
 *
 * `archetype` names a sprite in the mobile kit. `accent` recolours it and `overlay` stamps a small
 * second sprite onto it, which is how one piece of art serves a dozen lessons while still looking
 * like it was drawn for each of them. Both are optional: an archetype on its own is a valid scene.
 */
export interface SceneSpec {
  archetype: string;
  accent?: string;
  overlay?: string;
  /** Scenes respond to touch. This is the sentence Atlas says when the art is pressed. */
  explain?: string;
  /**
   * A still from a native lesson's story art (src/lib/pixel/stories), drawn instead of the
   * archetype when it loads. `archetype` stays required and is the fallback if the art fails or the
   * still is missing, so a card can never lose its picture to a bad story module.
   */
  story?: { artKey: string; still: string };
}

/**
 * Everything a learner can work on a card. Each kind has a line in `DeckInteractive`
 * (deck-interactives.tsx) and one in `cardDrawsAtlas` (card-deck.tsx).
 *
 * Seven derived and placed kinds went on 2026-12-23 (stepper, guess, reveal, growth lab, dial, lever,
 * scene, and the stage, predict and place clips). They stood in for graphs the phone could not draw;
 * it draws them now.
 */
export type MobileInteractive =
  /* THE BUILD-UP CLIP (clickthrough/buildup.ts), put on two slides by hand (parts/placements.ts). */
  | BuildSpec
  /*
   * THE NATIVE-LESSON CARDS (parts/story.ts, parts/toggle.ts, parts/ledger.ts). Never derived and
   * never placed: they appear only in hand-written native lessons (src/lib/native-lessons), which the
   * wrapped loader swaps in whole. Same dispatch contract as above: a line in DeckInteractive, and a
   * line in cardDrawsAtlas so the floating Atlas never covers their stage or controls.
   */
  | StorySpec
  | ToggleSpec
  | LedgerSpec
  /*
   * THE VOXEL PIECES (lib/voxel-native/spec.ts): the website's hands-on 3D pixel art scenes, run by
   * Atlas. Never derived: placed by hand (parts/placements.ts) or written into a native lesson.
   */
  | VoxelSpec
  /*
   * THE WEBSITE'S OWN SCREENS (2026-12-23): a graph drawn from its recipe (parts/graph.ts) and a sum the
   * learner types the answer to (parts/answer.ts). A recipe arrives with the synced lessons, so these
   * two are what an `interactiveGraph` step and a lab lesson become.
   */
  | GraphSpec
  | AnswerSpec;

/**
 * One card in a deck.
 *
 * Every text field on every kind is held to a hard character budget by
 * `scripts/mobile-card-budget-pin.mjs`. A card that cannot be cut to fit is a card that should have
 * been two cards.
 */
export type MobileCard =
  /** The teach card. One idea, one sentence, one picture. */
  | { kind: 'idea'; title: string; body: string; words?: IdeaWord[]; scene: SceneSpec }
  /** One piece of vocabulary, said plainly. Replaces the web's 4-term highlight block. */
  | { kind: 'term'; term: string; plain: string; scene: SceneSpec }
  /** The replacement for a desktop graph. */
  | { kind: 'interactive'; spec: MobileInteractive }
  /**
   * An authored diagram worth keeping, shown full width.
   *
   * EXACTLY ONE of `visual` and `svg` is set. 427 of the 432 teaching slides carry an
   * `AnimatedVisual`, which renders with tap-to-explain rows; a handful instead carry a raw
   * authored SVG string and nothing else. An early version of this layer handled only the first
   * kind and silently dropped the second, which `scripts/raw-svg-parity-regression.mjs` caught by
   * counting 6 rendered against 11 authored.
   */
  | { kind: 'chart'; title: string; visual?: AnimatedVisual; svg?: string }
  /** A voxel scene held at one point, with a line under it: one beat of a lab lesson's film. */
  | { kind: 'picture'; title?: string; demo: string; p: number; from?: number; caption: string }
  /** The one thing to remember, said last. */
  | { kind: 'takeaway'; body: string; scene: SceneSpec };

/**
 * A deck: what one heavy authored step becomes on a phone.
 *
 * `sourceType` and `sourceId` are kept so the render audit, the budget pin and the override table
 * can all trace a card back to the authored step it came from.
 */
export interface MobileDeck {
  type: 'mobileDeck';
  /**
   * 'native' for a deck written by hand inside a native lesson (src/lib/native-lessons). Its
   * `sourceId` is `native:<course>:<num>:s<screen>`, which never parses as the `course:lesson:index`
   * position stepIdPosition and applyPlacement read, so no derived-deck consumer can misread it.
   */
  sourceType: 'teachingSlide' | 'interactiveGraph' | 'native';
  sourceId: string;
  label: string;
  title: string;
  cards: MobileCard[];
}

/**
 * Character budgets, enforced by a pin.
 *
 * They were cuts until 2026-12-23 (a body of 90), set when a slide ran to 1,600 characters. The
 * website's lessons have since been rewritten to be read as they are, so `body` and `takeaway` are now
 * ceilings just above the longest one written (339 and 141), and the card shows the writing whole.
 */
export const CARD_BUDGET = {
  /** A card title. Long enough for a real idea, short enough for one line at 393pt. */
  title: 42,
  /** An idea card's two short paragraphs. */
  body: 345,
  /** The one sentence over a made-up interactive, where a graph step has no recipe. */
  claim: 90,
  /** A vocabulary word said plainly, about three lines on a 393pt screen. */
  plain: 110,
  /** The closing line. */
  takeaway: 145,
  /** A prompt above an interactive. */
  prompt: 60,
  /** Supporting detail inside an interactive. */
  detail: 70,
  /** The line an interactive shows once the learner has worked it. */
  verdict: 90,
} as const;

/**
 * Cards per deck. A slide is at most three (its words, its picture, Atlas's line), four with a voxel
 * card; five leaves room for a hand-written deck or a film.
 *
 * The floor is ONE since 2026-12-23: a graph is a whole screen by itself, with Atlas talking through
 * it, and a card before it could only say first what he is about to show.
 */
export const DECK_MIN_CARDS = 1;
export const DECK_MAX_CARDS = 5;

/**
 * One heavy authored step becomes one deck of three or four cards.
 *
 * THE SHAPE OF A DECK is fixed, and it is the order the website shows the same step in:
 *   1. the claim          the slide's words, with its new words tappable in the sentence that uses them
 *   2. the picture        the slide's own diagram
 *   3. the takeaway       Atlas's one line to leave with
 * A graph step with a recipe is one card: the graph, which Atlas works and then hands over. A step
 * that cannot fill a slot skips it.
 *
 * NOTHING HERE WRITES PROSE, and since 2026-12-23 nothing here cuts it either. The website's lessons
 * were rewritten short (a slide runs to 260 characters, where it used to run to 1,600), so a string
 * that fits its budget is shown as written. `compress()` is the fallback for one that does not: it
 * only ever picks and trims sentences the author wrote.
 */
import type { AnimatedVisual, GraphModel, InteractiveGraphStep, LessonStep, TeachingSlideStep } from '../curriculum/types';
import { visualIsRenderable } from '../lesson-steps';
import { MOBILE_KIT_ACCENTS } from '../pixel/sprites-mobile-kit';
import { compress, compressTitle } from './compress';
import { pickDistinctArchetype } from './archetypes';
import { overrideFor } from './overrides';
import { CARD_BUDGET, DECK_MAX_CARDS, type IdeaWord, type MobileCard, type MobileDeck, type SceneSpec } from './types';

/** Is this a step the mobile layer takes over? Everything else passes through untouched. */
export function isHeavyStep(step: LessonStep): boolean {
  const t = (step as { type?: string })?.type;
  return t === 'teachingSlide' || t === 'interactiveGraph';
}

/**
 * Overlay marks that say what KIND of card this is.
 *
 * A deck is about one idea, so its cards often resolve to the same archetype: a lesson called "The
 * 50/30/20 Rule" legitimately gives its claim, its vocabulary and its takeaway all the `rulebook`
 * picture. Coherent, but three identical sprites in a four card deck reads as a bug.
 *
 * The overlay is the cheap fix and it is SEMANTIC rather than decorative, which is why it is a
 * fixed map and not a rotation: a new word gets a question mark, a closing line gets a check. The
 * marks are drawn in a reserved 6x6 corner that no archetype occupies, and they are deliberately
 * not accent tinted, so they read the same on every card they appear on.
 */
const CARD_MARK: Partial<Record<MobileCard['kind'], string>> = {
  term: 'question',
  takeaway: 'check',
};

/**
 * A scene, avoiding art already spent elsewhere in the same deck.
 *
 * `used` is mutated as it goes, which is deliberate: the caller builds the cards in order and each
 * one should see what the ones before it took. Before this, 290 of the 721 decks repeated a sprite
 * and 48 showed the same one three times or more.
 */
function scene(
  used: Set<string>,
  explainSource: string | undefined,
  ...text: (string | undefined)[]
): SceneSpec {
  const archetype = pickDistinctArchetype(used, ...text);
  used.add(archetype);
  const spec: SceneSpec = { archetype };
  const explain = explainSource ? compress(explainSource, CARD_BUDGET.verdict) : '';
  return explain ? { ...spec, explain } : spec;
}

/** Stamp the card-kind mark onto a scene. */
function marked(spec: SceneSpec, kind: MobileCard['kind']): SceneSpec {
  const overlay = CARD_MARK[kind];
  return overlay ? { ...spec, overlay } : spec;
}

/** The text as written when it fits, else what `compress` can make of it. */
function fitted(source: string[], budget: number, avoid: string[] = []): string {
  const whole = source.map((p) => p.trim()).filter(Boolean).join('\n\n');
  return whole.length <= budget ? whole : compress(source, budget, { avoid });
}

/**
 * The step's new words that its card really uses, for the card to explain on a tap.
 *
 * They were a card of their own until 2026-12-23, one word of up to four, because the old slides used
 * words they never explained. The rewritten ones say what a word means as they introduce it, so the
 * card read as the same sentence twice. A tap now gives the definition and an example of every word,
 * where the word is, as on the website.
 */
function wordsIn(body: string, terms: IdeaWord[] | undefined): { words?: IdeaWord[] } {
  const said = body.toLowerCase();
  const words = (terms ?? []).filter((t) => t?.term?.trim() && t.definition?.trim() && said.includes(t.term.toLowerCase()))
    .map(({ term, definition, example }) => ({ term, definition, ...(example ? { example } : {}) }));
  return words.length ? { words } : {};
}

/** The closing card. Prefers what the author wrote as a send-off over anything reused. */
function takeawayCard(
  sources: (string | string[] | undefined)[],
  used: string[],
  topic: string,
  art: Set<string>,
): MobileCard | null {
  for (const source of sources) {
    if (!source) continue;
    const body = fitted([source].flat(), CARD_BUDGET.takeaway, used);
    if (body) return { kind: 'takeaway', body, scene: marked(scene(art, undefined, body, topic), 'takeaway') };
  }
  return null;
}

/**
 * The cards a step really has, in the order given.
 *
 * Seven shuffled orders lived here until 2026-12-23, chosen from the step's id, because 721 decks of
 * cut-down slides all read alike. The slides are now written as a ladder: the words set up the
 * picture, and the picture proves them. A shuffle put the picture first on a third of them, so a
 * learner met "Four Things That Can Go Wrong" before being told what a hedge is for.
 */
const present = (cards: (MobileCard | null)[]): MobileCard[] => cards.filter((c): c is MobileCard => c !== null).slice(0, DECK_MAX_CARDS);

function deckFromTeachingSlide(step: TeachingSlideStep, sourceId: string): MobileDeck {
  const used: string[] = [];
  const art = new Set<string>();
  const title = compressTitle(step.title, CARD_BUDGET.title);

  const body = fitted(step.paragraphs ?? [], CARD_BUDGET.body);
  if (body) used.push(body);

  const claim: MobileCard | null = body
    ? { kind: 'idea', title, body, ...wordsIn(body, step.highlightedTerms), scene: scene(art, step.atlas?.hint, step.title, step.diagramDescription) }
    : null;

  /**
   * The authored diagram is KEPT. `teachingSlide` carries a real `AnimatedVisual` in 427 of its 432
   * occurrences, and unlike the graph steps these are authored data with authored labels, so there
   * is something to lose by dropping them. `LessonVisual` already renders them with tap-to-explain
   * rows, so this card is the existing component on a card of its own.
   */
  /*
   * The heading comes from the visual's OWN title, never from `diagramDescription`.
   * `diagramDescription` is a note to whoever draws the diagram, not a caption: one of them reads
   * "Two-column comparison: left side shows a ..." and trimming that to card width produced the
   * heading "Two-column comparison: left side shows a".
   *
   * The authored SVG is the fallback, not an afterthought. Handling only `diagramVisual` dropped
   * every slide whose diagram is a raw SVG string, which is the same precedence `normalizeStep`
   * already uses for the web teaching slide.
   */
  const visual = step.diagramVisual as AnimatedVisual | undefined;
  const svg = typeof step.diagramSvg === 'string' && step.diagramSvg.trim() ? step.diagramSvg : undefined;
  const chart: MobileCard | null = visualIsRenderable(visual)
    ? { kind: 'chart', title: compressTitle(visual!.title || step.title, CARD_BUDGET.title), visual: visual! }
    : svg
      ? { kind: 'chart', title: compressTitle(step.title, CARD_BUDGET.title), svg }
      : null;

  // Authored send-offs only, for the reason given on the graph deck's takeaway below.
  const takeaway = takeawayCard([step.atlas?.recap, step.realExample?.explanation], used, step.title, art);

  return {
    type: 'mobileDeck',
    sourceType: 'teachingSlide',
    sourceId,
    label: step.sectionLabel || 'Learn',
    title,
    cards: present([claim, chart, takeaway]),
  };
}

/**
 * The website's graph, on a card of its own. The step's paragraphs stay behind, as they do there:
 * Atlas says what matters while he works it.
 */
function deckFromRecipe(step: InteractiveGraphStep, sourceId: string, model: GraphModel): MobileDeck {
  const title = compressTitle(model.title ?? step.title, CARD_BUDGET.title);
  return {
    type: 'mobileDeck', sourceType: 'interactiveGraph', sourceId, label: step.sectionLabel || 'Explore', title,
    cards: [{ kind: 'interactive', spec: { kind: 'graph', title, model } }],
  };
}

/**
 * A graph step with no recipe: its words, without a picture. No lesson has one (graph-card-pin.mjs
 * fails if that changes), so this is only what a learner would get from a bad sync.
 */
function deckFromGraphWords(step: InteractiveGraphStep, sourceId: string): MobileDeck {
  const used: string[] = [];
  const art = new Set<string>();
  const title = compressTitle(step.title, CARD_BUDGET.title);
  const body = fitted([step.description ?? '', ...(step.paragraphs ?? [])], CARD_BUDGET.body);
  if (body) used.push(body);
  const claim: MobileCard = { kind: 'idea', title, body, ...wordsIn(body, step.highlightedTerms), scene: scene(art, undefined, step.title, step.description) };
  return {
    type: 'mobileDeck', sourceType: 'interactiveGraph', sourceId, label: step.sectionLabel || 'Explore', title,
    cards: present([claim, takeawayCard([step.realExample?.explanation], used, step.title, art)]),
  };
}

/**
 * The sprite-kit ramp each course's scenes are drawn in.
 *
 * WHY. `SceneSpec.accent` has existed since the kit shipped and not one deck ever set it: measured
 * 2026-09-22 through the wrapped loader, 0 of the 1,806 scenes on the 721 decks carried an accent,
 * so every scene in all 12 courses rendered in the same default orchid and a behavioural-finance
 * lesson looked identical to a corporate-finance one.
 *
 * HOW EACH WAS CHOSEN. The kit has seven hued ramps (plus neutral) and the courses have twelve web
 * accents in `src/lib/course-accents.ts`, so each course takes the ramp whose base colour is NEAREST
 * IN HUE to its accent, computed rather than eyeballed (hue distance in degrees in the comment).
 * Reuse is forced by 12 into 7; no ramp is invented, because a colour that is not already in
 * `palette.ts` is exactly what the kit was written to keep out.
 *
 * An unknown course gets NO accent rather than a guessed one, so `scripts/deck-derive-polish-pin.mjs`
 * fails the day a new course is synced without being added here.
 */
export const COURSE_SCENE_ACCENT: Readonly<Record<string, string>> = {
  'investing-fundamentals': 'green', // #34D399 vs green 0 deg
  'personal-finance': 'orchid', // #B862ED vs orchid 4 deg
  'global-economics': 'teal', // #22D3EE vs teal 15 deg
  'corporate-finance': 'blue', // #60A5FA vs blue 0 deg
  'business-strategy': 'gold', // #FBBF24 vs gold 5 deg
  'financial-analytics': 'gold', // #FB923C vs gold 11 deg (the kit has no orange ramp)
  'behavioral-finance': 'pink', // #F472B6 vs pink 0 deg
  'applied-accounting': 'blue', // #38BDF8 vs blue 15 deg
  'quantitative-analysis': 'blue', // #818CF8 vs blue 21 deg, orchid 39 deg
  'risk-management': 'red', // #F87171 vs red 0 deg
  'alternative-investments': 'red', // #FB7185 vs red 9 deg, pink 23 deg
  'wealth-management': 'gold', // #F59E0B vs gold 0 deg
};

/** The course's scene ramp, or undefined for a course the table does not know. */
export function sceneAccentFor(sourceId: string): string | undefined {
  const accent = COURSE_SCENE_ACCENT[sourceId.split(':')[0]];
  // A name the kit does not define would silently fall through to orchid in `applyAccent`.
  return accent && MOBILE_KIT_ACCENTS.includes(accent) ? accent : undefined;
}

/**
 * Put the course's ramp on every scene in the deck. A scene that already names an accent (a
 * hand-written override) keeps it.
 */
function tinted(deck: MobileDeck): MobileDeck {
  const accent = sceneAccentFor(deck.sourceId);
  if (!accent) return deck;
  const tint = (s: SceneSpec): SceneSpec => (s.accent ? s : { ...s, accent });
  const cards = deck.cards.map((card): MobileCard => ('scene' in card && card.scene ? ({ ...card, scene: tint(card.scene) } as MobileCard) : card));
  return { ...deck, cards };
}

/**
 * Derive the deck for one heavy step, or return null if this step is not one.
 *
 * A hand-written override for this exact step wins outright. `sourceId` carries a content
 * fingerprint, so an override stops matching the moment the web author edits the step it was
 * written for, and the deck silently reverts to derived rather than describing content that has
 * changed underneath it. See `stepId.ts`.
 *
 * `graph` is the website's recipe for this step, when it has one (curriculum/index.ts hands it to the
 * lesson's first graph step, as the website does).
 */
export function deriveDeck(step: LessonStep, sourceId: string, graph?: GraphModel): MobileDeck | null {
  const override = overrideFor(sourceId);
  if (override) return tinted({ ...override, sourceId });

  const t = (step as { type?: string })?.type;
  if (t === 'teachingSlide') return tinted(deckFromTeachingSlide(step as TeachingSlideStep, sourceId));
  if (t === 'interactiveGraph' && graph) return deckFromRecipe(step as InteractiveGraphStep, sourceId, graph);
  if (t === 'interactiveGraph') return tinted(deckFromGraphWords(step as InteractiveGraphStep, sourceId));
  return null;
}

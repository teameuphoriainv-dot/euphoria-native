/**
 * Global Economics lesson 1, "What Is Economics?", rewritten for the phone ("The harbor fair").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways ... make sure that you do like 5 pathways by end of the night". Lesson 1 of each of the next five
 * pathways in app order becomes an interactive pixel story lesson, Investing Fundamentals the model. His
 * standing brief for the stories: "Use our names Sid and Sriyan and Deon and make short stories while
 * including Atlas. Make them super quality though, and blend better in the screen rather than just like a
 * square floating." "Make sure the stories are clean and polished, and the animations don't have any
 * overlaps. Make sure the questions make sense and actually build up knowledge throughout. It should be
 * building on each other, not just throwing concepts at them." On quiz pictures: "rather keep pics", then
 * "cut the dialogue" (every question keeps its full picture and fits an iPhone 17).
 * This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the
 * website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen language; every made-up
 * number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should do with money (3.3);
 * no em or en dashes (section 4). Build spec: scratchpad stories/ge1/spec.md (2026-10-28).
 *
 * STANDS ALONE. It is lesson 1 of its pathway, so a learner may meet Sid, Sriyan and Deon here first: the
 * story introduces them in one line, refers to nothing from Investing Fundamentals, and tests nothing it
 * did not teach. The cast stays the shared one (pixel/stories/cast.ts): Deon runs Moon Tees, Sid goes with
 * a hunch (he takes Deon's offer), Sriyan plans and writes things down (his ranked list).
 *
 * THE IDEAS, each shown in a picture, then named, then used, and each building on the one before:
 * scarcity (three friends, three things running short: ink, money, time), then a trade-off (Deon's one
 * batch of ink: more hoodies means fewer tees), then opportunity cost (Sriyan's ranked list: only the
 * best thing he gives up counts, and a free choice still has one), then incentives (Deon's offer changes
 * Sid's choice, so the rides become what he gives up), then the zoom out from one stall to a whole country,
 * which is what the rest of this pathway studies. Later lessons lean on exactly these: lesson 2 says
 * "Lesson 1 defined economics as the study of scarcity", lesson 6 builds comparative advantage on
 * "opportunity cost", and trade-offs and incentives recur in lessons 2, 6, 7, 10, 12, 15, 22 and 25.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. There
 * are NO real $ or % figures: every number is a made-up example.
 *  - Federal Reserve Education (Federal Reserve Bank of St. Louis), "Opportunity Cost": "Scarcity describes
 *    the condition in which our wants are greater than the resources available to satisfy those wants."
 *    "Economists define an opportunity cost as the most highly valued opportunity given up when you make a
 *    choice." "any situation which forces you to make a choice results in an opportunity cost." "You may
 *    think of this as free, but there is a cost." "because time is scarce". "On a broader level, scarcity
 *    forces society to choose how to use resources as well."
 *    https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
 *  - Federal Reserve Education, "There Is No Such Thing as a Free Lunch": "The study of economics is built
 *    on the foundation of three very important concepts: scarcity, choice, and opportunity cost."
 *    https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/there-is-no-such-thing-as-a-free-lunch
 *  - Federal Reserve Bank of St. Louis, lesson "Incentives Are All Around Us": "Positive incentives are
 *    rewards that encourage behaviors"; "Negative incentives (disincentives) are penalties"; "people respond
 *    to incentives in predictable ways".
 *    https://www.federalreserveeducation.org/resources/lessons/lesson--incentives-are-all-around-us.pdf
 *  - Foundation for Teaching Economics, "Trade Offs and Opportunity Cost" (the Voluntary National Content
 *    Standards in Economics): "Choices involve trading off the expected value of one opportunity against
 *    the expected value of its best alternative." "To choose is to refuse." "Like individual, governments
 *    and societies experience scarcity".
 *    https://fte.org/teachers/teacher-resources/lesson-plans/rslessons/trade-offs-and-opportunity-cost/
 *  - Design: the IF lessons' research base (concreteness fading; worked example then problem; quizzing with
 *    one-sentence reasons; a deep "why" question), as recorded in native-lessons/if1.ts and if4.ts.
 *
 * LEFT OUT ON PURPOSE (spec.md section 2): supply and demand (lesson 2's whole topic) and GDP (lesson 4's),
 * rather than a half-taught preview; the production possibilities frontier as a term (its idea survives as
 * "more hoodies means fewer tees"); every raw figure (8 billion people, US GDP $27T and 25% of world GDP,
 * 2 to 3% growth, Netflix 2011, defense spending, household spending 68%, inflation 9.1%), none needed for
 * the idea and two of them later lessons' topics; the "+15-20% career earnings (2023 OECD study)" and the EV
 * credit "1.2 million purchases" claims, which could not be found at a source; the stadium, roads and
 * Marshall Plan questions, which ask the learner to recommend a policy (3.3) on unsourced returns; and the
 * words microeconomics and macroeconomics, named once in an explain line and never tested.
 *
 * ONE WORD PER IDEA: "scarcity" (never shortage, which lesson 2 uses for a price idea), "trade-off" for the
 * swap, "opportunity cost" for the best thing given up (always "your next best choice"), "incentive" for a
 * reward or penalty, "the big picture" for a whole country.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/ge1-story.ts (Deon is drawn INTO the fair frames at DEON_AT, ge1-places.ts). Pure
 * data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'ge1';
const deckId = (screen: number) => `native:global-economics:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Sid's money at the fair, and what his three wants would cost together. */
const SID_HAS = 20;
const SID_WANTS = 35;
/** Deon's offer for an hour of help (screen 6), and practice 10's job: 3 hours at that pay. */
const OFFER = 10;
const JOB_HOURS = 3;
const JOB_TOTAL = OFFER * JOB_HOURS; // 30, the answer
/** Challenge 2: 4 hours at $15 an hour, or a free concert. */
const C2_PAY = 15;
const C2_HOURS = 4;
const C2_TOTAL = C2_PAY * C2_HOURS; // 60, the answer
const usd = (n: number) => `$${String(n)}`;

/*
 * THE STAGE (spec.md section 5, IF4's grid). Sriyan always on the LEFT facing right, Sid always on the
 * RIGHT facing left, Deon drawn into the stall in the middle. Each friend's things sit on his own side, so
 * no hand-off ever crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand the column at x 20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand the column at x 59 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop overlaps a body and the
 * motion pin needs no allowance.
 */
const SID_COIN = at(53, 33); // a 6-wide coin
const SID_TICKET = at(52, 33); // a 7-wide ticket
const SID_CAN = at(55, 33); // a 4-wide can
/** The ink jar on Deon's table, just left of his hands (Deon is frame art at (33, 22)). */
const INK = at(27, 31);
/** The two shirt rails either side of Deon (RAIL_L and RAIL_R in ge1-places.ts). */
const RAIL_L = at(25, 22);
const RAIL_R = at(47, 22);
/** Pixel Atlas: the open left sky, or the right when a bubble owns the left. */
const ATLAS_L = at(7, 4);
const ATLAS_R = at(62, 4);
/** The thought bubbles, 26x16, over the friend who thinks them, their tails pointing down at his head. */
const BUBBLE_L = at(5, 5);
const BUBBLE_R = at(49, 5);
/**
 * Deon's offer: the coin held up by his right shoulder (rows 28 to 33, a clear pixel above Sid's ticket,
 * which starts on row 33 at x 52), then set down on the boardwalk in front of Sid.
 */
const OFFER_AT = at(46, 28);
const OFFER_DOWN = at(46, 47);
const OFFER_REST = at(52, 47);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Labels: the floor band (y 46, rows 46 to 53). */
const FLOOR_LABEL_Y = 46;
/**
 * Screen 6's plan label, in the open sky right of the Ferris wheel (which ends at x 48) and above the light
 * strings: "Plan: rides" is about 26 pixels wide at 4x, so from x 49 it ends clear of the right fade.
 */
const PLAN_LABEL = at(49, 5);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). People with a problem
// come before any word (concreteness fading), and three kinds of scarcity show before the word: stuff (ink),
// money and time. Beat 5 names it in the Fed's sense, wants greater than what you have.
// Federal Reserve Education, "Opportunity Cost": "Scarcity describes the condition in which our wants are
// greater than the resources available to satisfy those wants."
// https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
// "The study of economics is built on the foundation of three very important concepts: scarcity, choice, and
// opportunity cost." https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/there-is-no-such-thing-as-a-free-lunch
/** What stays on the stall from beat 2 on: the ink jar and the two shirt outlines. */
const stallSetup: StoryCue[] = [still('ink', INK), still('tee-out', RAIL_L), still('hood-out', RAIL_R)];
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'The harbor fair',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'The harbor fair',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'fair',
            // The friends in one line, for a learner who has never met them (this is lesson 1 of its pathway).
            caption: "Sid, Sriyan and Deon are friends. Tonight is the harbor fair, and Deon's T-shirt shop, Moon Tees, has a stall.",
            a11y: "At sunset, Sriyan walks onto the boardwalk from the left and Sid from the right, to Deon's Moon Tees stall. A Ferris wheel turns behind it. Atlas blinks.",
            // From opposite sides, so the two walkers never cross.
            cast: [
              still('atlas', ATLAS_L),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 1000 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_L, atMs: 1300 },
            ],
          },
          {
            frame: 'fair',
            // His want first, so his ink is scarce in the Fed's sense (wants greater than what he has), as Sid's
            // money and Sriyan's time are. "Or some of each": the trade-off on screen 3 is a swap, not all-or-nothing.
            caption: 'Deon wants to print lots of tees and hoodies, but has ink for just one batch. Tees, hoodies, or some of each?',
            a11y: "A jar of ink appears on Deon's table. Dashed outlines of a tee and a hoodie hang on the stall's two empty rails.",
            cast: [
              still('atlas', ATLAS_L),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'ink', do: 'stamp', at: INK, atMs: 200 },
              { actor: 'tee-out', do: 'enter', at: RAIL_L, atMs: 900, ms: 400 },
              { actor: 'hood-out', do: 'enter', at: RAIL_R, atMs: 1200, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_L, atMs: 1700 },
            ],
          },
          {
            frame: 'fair',
            // Two figures in the caption, so no label repeats one (say it once).
            caption: `Sid has ${usd(SID_HAS)} to spend. A wheel ride, tacos and a hoodie would cost ${usd(SID_WANTS)} in all.`,
            a11y: 'Sid holds up a gold coin. A thought bubble pops up over him: a ride ticket, tacos and a Moon Tees hoodie.',
            cast: [
              still('atlas', ATLAS_L),
              still('sriyan', SRI),
              still('sid', SID),
              ...stallSetup,
              { actor: 'coin', do: 'enter', at: SID_COIN, atMs: 200, ms: 300 },
              { actor: 'wants', do: 'stamp', at: BUBBLE_R, atMs: 800 },
            ],
          },
          {
            frame: 'fair-late',
            // The frame turns to night: time passing is the picture of "an hour before closing".
            caption: "An hour before closing, Sriyan has three things he'd like to do, and time for one.",
            a11y: 'Night falls and the wheel lights up. A thought bubble pops up over Sriyan: a box to pack, the Ferris wheel and a sailboat.',
            cast: [
              still('atlas', ATLAS_R),
              still('sriyan', SRI),
              still('sid', SID),
              still('coin', SID_COIN),
              ...stallSetup,
              { actor: 'plans', do: 'stamp', at: BUBBLE_L, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_R, atMs: 1200 },
            ],
          },
          {
            frame: 'fair-late',
            // Names scarcity in the Fed's sense (wants greater than what you have) and says what economics
            // studies, in a 13 year old's words. The labels sort the three limits the story showed.
            caption: "None of them can have it all. That's scarcity: wanting more than you have. Economics studies how people choose.",
            a11y: 'All three friends at the stall at night. Marked: Time under Sriyan, Ink under the table, Money under Sid. Atlas does a happy hop.',
            labels: [
              { id: 'time', text: 'Time', at: at(9, FLOOR_LABEL_Y), tone: 'accent' },
              { id: 'ink', text: 'Ink', at: at(37, FLOOR_LABEL_Y), tone: 'accent' },
              { id: 'money', text: 'Money', at: at(57, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_R),
              still('sriyan', SRI),
              still('sid', SID),
              still('coin', SID_COIN),
              ...stallSetup,
              { actor: 'atlas', do: 'play', at: ATLAS_R, atMs: 300 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, scarcity is about more than money ────────────────────────────────── */
// The wrong options are the misconception the raw lesson's true or false named ("scarcity affects every
// person, business, and government, even wealthy ones"): that it is only about money, or only about business.
// Federal Reserve Education, "Opportunity Cost" (scarcity; "because time is scarce").
// https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Which of the friends had to deal with scarcity tonight?',
  options: ['All three of them', 'Only Sid, who was short of money', 'Only Deon, since he runs a shop'],
  correct: 0,
  explanationCorrect: 'Right. Deon ran short of ink, Sid of money and Sriyan of time. Scarcity is about more than money.',
  // One wrong explanation serves both wrong picks, so it names all three in the story's order, not "Sid, but".
  explanationWrong: 'All three. Deon was short of ink, Sid of money and Sriyan of time. Scarcity is wanting more than you have.',
  explainWhenRight: true,
  // Both friends at the stall, empty-handed: the coin, the jar or a bubble would point at one of them.
  scene: {
    artKey: ART,
    frame: 'fair',
    a11y: "Sriyan and Sid stand on either side of Deon at the Moon Tees stall on the boardwalk at sunset.",
    cast: [still('sriyan', SRI), still('sid', SID)],
  },
};

/* ── Screen 3: a trade-off ───────────────────────────────────────────────────────────────────── */
// Shown, then named: the toggle shows one batch going all to tees, all to hoodies, or some of each (the
// production possibilities idea in story words), and the term card names the swap. Each rail is half the
// batch; the jar empties in every state, because the batch is used up whichever way it goes.
// FTE "Trade Offs and Opportunity Cost": "Choices involve trading off the expected value of one opportunity
// against the expected value of its best alternative." "To choose is to refuse."
// https://fte.org/teachers/teacher-resources/lesson-plans/rslessons/trade-offs-and-opportunity-cost/
const useInk: StoryCue[] = [still('ink', INK), { actor: 'ink', do: 'ghost', ghostSprite: 'ink-empty', atMs: 200 }];
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Trade-offs',
  title: 'Tees or hoodies',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Deon's one batch of ink",
        artKey: ART,
        footer: 'Example shop. One batch of ink can print only so many shirts.',
        states: [
          {
            chip: 'All tees',
            frame: 'fair',
            caption: 'If Deon uses all his ink on tees, he gets the most tees he can, and no hoodies at all.',
            a11y: "The ink jar on Deon's table empties, and white Moon Tees tees fill both rails. No hoodies.",
            cast: [...useInk, { actor: 'tee-l', do: 'stamp', at: RAIL_L, atMs: 700 }, { actor: 'tee-r', do: 'stamp', at: RAIL_R, atMs: 1000 }],
          },
          {
            chip: 'All hoodies',
            frame: 'fair',
            caption: 'If he uses it all on hoodies instead, he gets the most hoodies, and no tees.',
            a11y: 'The ink jar empties, and navy Moon Tees hoodies fill both rails. No tees.',
            cast: [...useInk, { actor: 'hood-l', do: 'stamp', at: RAIL_L, atMs: 700 }, { actor: 'hood-r', do: 'stamp', at: RAIL_R, atMs: 1000 }],
          },
          {
            chip: 'Some of each',
            frame: 'fair',
            // "More hoodies means fewer tees", never a one-for-one swap: the example sets no ink per shirt.
            caption: 'Or he prints some of each. However he splits it, more hoodies means fewer tees.',
            a11y: 'The ink jar empties, and one rail gets a tee and the other a hoodie.',
            cast: [...useInk, { actor: 'tee-l', do: 'stamp', at: RAIL_L, atMs: 700 }, { actor: 'hood-r', do: 'stamp', at: RAIL_R, atMs: 1000 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Trade-off',
      // FTE: choices trade one opportunity off against another; "To choose is to refuse."
      plain: "Giving up some of one thing to get more of another. You can't have the most of both.",
      scene: { archetype: 'tradeoff', accent: 'green', explain: 'Every hoodie Deon prints uses ink that could have printed tees.', story: { artKey: ART, still: 'mix' } },
    },
  ],
};

/* ── Screen 4: opportunity cost ──────────────────────────────────────────────────────────────── */
// Builds on screen 3: Deon had two choices, so what he gave up was plain. Sriyan has THREE, ranked, so the
// new idea is that only the best thing given up counts, not everything skipped. His first choice costs no
// money, which is the Fed's "You may think of this as free, but there is a cost." Sriyan writes his list
// down because that is who he is (he plans and writes things down).
// Federal Reserve Education, "Opportunity Cost": "Economists define an opportunity cost as the most highly
// valued opportunity given up when you make a choice." "any situation which forces you to make a choice
// results in an opportunity cost." "You may think of this as free, but there is a cost." "because time is scarce".
// https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
// FTE: "the value given up by not taking advantage of the next best alternative".
// https://fte.org/teachers/teacher-resources/lesson-plans/rslessons/trade-offs-and-opportunity-cost/
/** Sriyan's list: three icons down the page (LIST_ROWS, ICON_X in ge1-places.ts), labels to their right. */
const ROWS = [10, 23, 36] as const;
const ICON_X = 22;
const LIST_LABEL_X = 33;
const ITEMS = ['item-help', 'item-wheel', 'item-boats'] as const;
const itemAt = (k: number) => at(ICON_X, ROWS[k]);
const listLabels = (lit: 'none' | 'help' | 'cost') => [
  { id: 'help', text: '1 Help Deon', at: at(LIST_LABEL_X, ROWS[0] + 1), tone: lit === 'help' ? ('accent' as const) : ('ink' as const) },
  { id: 'wheel', text: '2 Wheel ride', at: at(LIST_LABEL_X, ROWS[1] + 1), tone: lit === 'cost' ? ('accent' as const) : ('ink' as const) },
  { id: 'boats', text: '3 Watch boats', at: at(LIST_LABEL_X, ROWS[2] + 1), tone: lit === 'cost' ? ('muted' as const) : ('ink' as const) },
];
/** The tick, to the right of the first item's label. */
const CHECK_AT = at(61, ROWS[0] + 1);
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Opportunity cost',
  title: 'What a choice costs',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's last hour",
        artKey: ART,
        // WHY only the next best counts, for the reader who asks why the boats don't: with one hour, the
        // wheel is what he would have done instead (Fed: "the most highly valued opportunity given up").
        footer: "Example story. Without helping, he'd have ridden the wheel, not watched boats.",
        states: [
          {
            chip: 'His list',
            frame: 'list',
            caption: 'Sriyan has time for one more thing. He writes his choices down, best first.',
            a11y: "Sriyan's notebook page. One by one: a box of hoodies to pack, marked 1, the Ferris wheel, marked 2, and a sailboat, marked 3.",
            labels: listLabels('none'),
            cast: ITEMS.map((id, k): StoryCue => ({ actor: id, do: 'stamp', at: itemAt(k), atMs: 200 + k * 500 })),
          },
          {
            chip: 'He picks',
            frame: 'list',
            caption: 'He picks his first choice and helps Deon pack up. That costs him no money.',
            a11y: 'A green tick appears beside the first item, helping Deon pack up.',
            labels: listLabels('help'),
            cast: [...ITEMS.map((id, k) => still(id, itemAt(k))), { actor: 'check', do: 'stamp', at: CHECK_AT, atMs: 300 }],
          },
          {
            chip: 'What it costs',
            frame: 'list',
            // "Not the boats too": the misconception that opportunity cost adds up everything skipped.
            caption: "But he gives up the wheel ride, his next best choice. That's his opportunity cost. The boats don't count.",
            a11y: 'The Ferris wheel lights up gold: the thing he gave up. The sailboat fades to grey: it does not count.',
            labels: listLabels('cost'),
            cast: [
              ...ITEMS.map((id, k) => still(id, itemAt(k))),
              still('check', CHECK_AT),
              { actor: 'item-wheel', do: 'ghost', ghostSprite: 'item-wheel-lit', atMs: 200 },
              { actor: 'item-boats', do: 'ghost', ghostSprite: 'item-boats-dim', atMs: 800 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Opportunity cost',
      // Fed: "the most highly valued opportunity given up when you make a choice"; "because time is scarce".
      plain: 'The best thing you give up when you choose: your next best choice. Time counts, not just money.',
      scene: { archetype: 'fork', accent: 'green', explain: 'Economists say every choice has one, even a free one.', story: { artKey: ART, still: 'list-cost' } },
    },
    {
      kind: 'idea',
      // Fed: "You may think of this as free, but there is a cost."
      title: 'Free can still cost something',
      body: 'Helping Deon cost Sriyan no money. It still cost him the wheel ride.',
      scene: { archetype: 'patience', accent: 'green', explain: 'His hour was scarce, so spending it on one thing meant not spending it on another.', story: { artKey: ART, still: 'helping' } },
    },
  ],
};

/* ── Screen 5: quick check, only the next best choice counts ─────────────────────────────────── */
// Apply rung: screen 4's rule in a new situation with three ranked choices. The wrong options are the two
// slips screen 4 named: adding up everything skipped, and "my favorite costs nothing".
// Federal Reserve Education, "Opportunity Cost", https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
const s5: NativeChoiceStep = {
  type: 'microCheck',
  question: "Sid has one ride ticket. He likes the wheel best, then bumper cars, then swings. He rides the wheel. What's his opportunity cost?",
  options: ['The bumper cars', 'The bumper cars and the swings', 'Nothing, he got his favorite'],
  correct: 0,
  explanationCorrect: 'Right. Only his next best choice counts, and that is the bumper cars. The swings came third.',
  explanationWrong: 'It is the bumper cars, his next best choice. Even picking his favorite gives that up, and the swings do not count.',
  explainWhenRight: true,
  // Sid with his one ticket at the fair. No labels: a word on the picture would hint at the ranking.
  scene: {
    artKey: ART,
    frame: 'fair',
    a11y: 'Sid holds a pink ride ticket by the Moon Tees stall, the Ferris wheel turning behind it.',
    cast: [still('sid', SID), still('ticket', SID_TICKET)],
  },
};

/* ── Screen 6: incentives ────────────────────────────────────────────────────────────────────── */
// Builds on screen 4: a choice is the best option against what it gives up, so a reward that makes one
// option worth more can change the choice, and then what is given up changes too. Sid goes with the offer,
// which is who he is (he goes with a hunch).
// St. Louis Fed, "Incentives Are All Around Us": "Positive incentives are rewards that encourage behaviors";
// "Negative incentives (disincentives) are penalties"; "people respond to incentives in predictable ways".
// https://www.federalreserveeducation.org/resources/lessons/lesson--incentives-are-all-around-us.pdf
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Incentives',
  title: 'Why choices change',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Deon's offer",
        artKey: ART,
        footer: 'Example story and numbers.',
        states: [
          {
            chip: "Sid's plan",
            frame: 'fair-late',
            // "Too": Sriyan is already helping (screen 4), so Deon is asking for a second pair of hands.
            caption: 'Sid plans to spend his last hour on rides. Then Deon asks him to help pack up too.',
            a11y: 'Sid stands by the Moon Tees stall at night holding a pink ride ticket. Marked: Plan: rides.',
            labels: [{ id: 'plan', text: 'Plan: rides', at: PLAN_LABEL, tone: 'ink' }],
            cast: [still('sid', SID), still('ticket', SID_TICKET)],
          },
          {
            chip: 'The offer',
            frame: 'fair-late',
            caption: `Deon offers Sid ${usd(OFFER)} to help for that hour. Now helping pays, and rides don't.`,
            a11y: 'Deon holds up a gold coin at his table. Sid still holds his ride ticket.',
            labels: [{ id: 'plan', text: 'Plan: rides', at: PLAN_LABEL, tone: 'ink' }],
            // An `enter`, so on a re-tap from "Sid's choice" the coin appears at Deon's hand at once.
            cast: [still('sid', SID), still('ticket', SID_TICKET), { actor: 'pay', do: 'enter', at: OFFER_AT, atMs: 300, ms: 400 }],
          },
          {
            chip: "Sid's choice",
            frame: 'fair-late',
            // The pay changed the choice, and with it what the choice gives up (screen 4's idea, used).
            caption: 'Sid takes it. The pay changed his choice, and now the rides are what he gives up.',
            a11y: "Deon sets the coin down on the boardwalk in front of Sid, and Sid's ride ticket fades to a grey outline. Marked: Plan: help.",
            // The plan changes in place: the label's words crossfade once the coin has landed.
            labels: [{ id: 'plan', text: 'Plan: help', at: PLAN_LABEL, tone: 'accent' }],
            // Down first, then along the boardwalk, so the coin never passes over Sid's ticket.
            cast: [
              still('sid', SID),
              still('ticket', SID_TICKET),
              { actor: 'pay', do: 'slide', from: OFFER_AT, at: OFFER_DOWN, ms: 450 },
              { actor: 'pay', do: 'slide', at: OFFER_REST, atMs: 500, ms: 400 },
              { actor: 'ticket', do: 'ghost', ghostSprite: 'ticket-ghost', atMs: 1000 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Incentive',
      // St. Louis Fed: rewards (positive) and penalties (negative); people respond in predictable ways.
      plain: 'A reward or a penalty that changes what people choose to do.',
      scene: { archetype: 'income', accent: 'green', explain: 'A penalty works too, like a fee for bringing something back late.', story: { artKey: ART, still: 'paid' } },
    },
  ],
};

/* ── Screen 7: quick check, predict what a reward does ───────────────────────────────────────── */
// Apply rung as a prediction: the Fed's "people respond to incentives in predictable ways". "Probably",
// because a prediction about people is a tendency, not a law.
// https://www.federalreserveeducation.org/resources/lessons/lesson--incentives-are-all-around-us.pdf
const s7: NativeChoiceStep = {
  type: 'microCheck',
  question: 'The fair gives a free ride to anyone who brings a can of food for the food bank. What will probably happen?',
  options: ['More people bring cans', 'Nothing, rewards change nothing', 'Fewer people bring cans'],
  correct: 0,
  explanationCorrect: 'Right. A free ride is an incentive, and people tend to do more of what gets rewarded.',
  explanationWrong: 'More people bring cans. A free ride is a reward, and people tend to do more of what gets rewarded.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'fair',
    a11y: 'Sid holds a can of food by the Moon Tees stall at sunset, the Ferris wheel turning behind it.',
    cast: [still('sid', SID), still('can', SID_CAN)],
  },
};

/* ── Screen 8: zoom out (pixel Atlas presents) ───────────────────────────────────────────────── */
// Schema building: everything so far was one person or one shop. The same problem holds for a whole town
// and a whole country, which is what the rest of this pathway studies. This toggle hides the floating
// Atlas, so pixel Atlas floats in each picture as the one mascot on screen.
// Federal Reserve Education, "Opportunity Cost": "On a broader level, scarcity forces society to choose how
// to use resources as well." https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
// FTE: "Like individual, governments and societies experience scarcity".
// https://fte.org/teachers/teacher-resources/lesson-plans/rslessons/trade-offs-and-opportunity-cost/
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Big picture',
  title: 'Zoom out',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'From one stall to a country',
        artKey: ART,
        footer: 'Example town. Whole countries face scarcity too (Federal Reserve Education).',
        states: [
          {
            chip: 'One stall',
            frame: 'fair',
            caption: 'The small picture: one shop choosing what to make with its one batch of ink.',
            a11y: "Deon's Moon Tees stall at sunset, a tee on one rail and a hoodie on the other, the ink jar empty. Atlas floats in the sky.",
            cast: [still('atlas', ATLAS_L), still('ink-empty', INK), still('tee-l', RAIL_L), still('hood-r', RAIL_R)],
          },
          {
            chip: 'The town',
            frame: 'town',
            caption: 'Zoom out. The whole town has only so many workers, so much land and so much money.',
            a11y: 'The whole harbor town from the hill: the fair on the waterfront, the port with its cranes and ship, rows of houses. Atlas floats in the sky.',
            cast: [still('atlas', ATLAS_L)],
          },
          {
            chip: 'A country',
            frame: 'country',
            caption: "Zoom out again. A whole country can't pay for every road, school and hospital it wants.",
            a11y: 'A whole country from high above: coast, fields, mountains, and cities of gold lights joined by roads. Atlas floats over the sea.',
            cast: [still('atlas', ATLAS_L)],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Small picture, big picture',
      body: "Economics studies one person's choices and a whole country's. This course zooms out.",
      scene: { archetype: 'scale', accent: 'green', explain: 'Economists call these microeconomics and macroeconomics.', story: { artKey: ART, still: 'zoom' } },
    },
    {
      kind: 'takeaway',
      // The lesson's one idea in a sentence, and nobody in it is told what to do (CONSTITUTION 3.3).
      body: 'Every choice gives something up, for one person, one shop or a whole country.',
      scene: { archetype: 'tradeoff', accent: 'green', story: { artKey: ART, still: 'together' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named in Learn, and the
// definitions say what the Learn cards say. Every `ask` is a NEW situation (a town, a farmer, a movie, a
// library) with no term word in it, so the quiz tests the idea, not a keyword match.
// Federal Reserve Education, "Opportunity Cost", https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
// FTE, https://fte.org/teachers/teacher-resources/lesson-plans/rslessons/trade-offs-and-opportunity-cost/
// St. Louis Fed, https://www.federalreserveeducation.org/resources/lessons/lesson--incentives-are-all-around-us.pdf
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Scarcity',
      definition: 'Wanting more than your time, money and stuff can cover. Everyone faces it, even very rich people.',
      example: `Example: Sid had ${usd(SID_HAS)}, but a ride, tacos and a hoodie cost ${usd(SID_WANTS)}.`,
      sentence: 'It is why every person, shop and country has to choose.',
      ask: 'Which word fits? A town wants a pool, a park and a library, but has money for only one.',
    },
    {
      term: 'Trade-off',
      definition: "Giving up some of one thing to get more of another, because you can't have the most of both.",
      example: 'Example: the more hoodies Deon printed, the fewer tees he could print.',
      sentence: 'Pick more of one thing, and you get less of the other.',
      ask: 'Which word fits? A farmer plants more corn on her field, so there is room for less wheat.',
    },
    {
      term: 'Opportunity cost',
      definition: 'The best thing you give up when you choose: your next best choice. Time counts, not just money.',
      example: 'Example: helping Deon was free, but it cost Sriyan his wheel ride.',
      sentence: 'Only the next best choice counts, not everything you skipped.',
      ask: 'Which word fits? The movie you miss to go swimming, since the movie was your next favorite plan.',
    },
    {
      term: 'Incentive',
      definition: 'A reward or a penalty that changes what people choose to do.',
      example: `Example: Deon's offer of ${usd(OFFER)} got Sid to help instead of riding.`,
      sentence: "People tend to do more of what's rewarded and less of what's penalized.",
      // Not a late fee: the term card's explain line already uses one, so it would be a word match.
      ask: 'Which word fits? A game gives bonus coins for logging in every day, so players log in more often.',
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers
// starts "Example:" (CONSTITUTION 3.1).

// Compute rung: screen 4's opportunity cost with money in it, and screen 6's pay on new numbers: the next
// best choice is a job, so the cost is the pay given up. The wrong options are real slips: one hour of pay,
// and "the thing I picked was free, so it cost nothing" (screen 4's idea card answers it).
// Federal Reserve Education, "Opportunity Cost", https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid can work ${String(JOB_HOURS)} hours at ${usd(OFFER)} an hour or watch the boats for free. He picks the boats. What's his opportunity cost?`,
  options: [`${usd(JOB_TOTAL)}, the pay he gave up`, `${usd(OFFER)}, one hour of pay`, '$0, since the boats are free'],
  correct: 0,
  explanation: `Working was his next best choice: ${String(JOB_HOURS)} hours times ${usd(OFFER)} is ${usd(JOB_TOTAL)}. Free boats still cost him that pay.`,
  explainWhenRight: true,
  // Sid on the boardwalk by the water at sunset, empty-handed: no coin, which would hint at the pay.
  scene: {
    artKey: ART,
    frame: 'fair',
    a11y: 'Sid stands on the boardwalk by the Moon Tees stall at sunset, the harbor water behind him.',
    cast: [still('sid', SID)],
  },
};

// Deep explanatory question: it joins screen 1 (scarcity) to screen 4 (opportunity cost). The correct option
// paraphrases scarcity, and it is not the unique longest. The wrong ones: "only money costs" and "only bad choices".
// Federal Reserve Education: "any situation which forces you to make a choice results in an opportunity cost."
// https://www.federalreserveeducation.org/teaching-resources/economics/scarcity/opportunity-cost
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Why does every choice have an opportunity cost?',
  // One line each on an iPhone 17, all 31 characters, so neither length nor wrapping points at the answer.
  options: ['Time, money and stuff run short', 'Every choice uses up some money', 'Only bad choices give things up'],
  correct: 0,
  explanation: "Scarcity is why. You can't do everything, so each choice gives up the next best thing you could have done.",
  explainWhenRight: true,
  // Sriyan's three things on his page, in a row across the question band (rows 18 to 50, so the picture
  // stays its standard height). No tick and no labels: the question is why ANY choice gives one up.
  scene: {
    artKey: ART,
    frame: 'list',
    a11y: "Sriyan's notebook page with three things on it: a box of hoodies to pack, the Ferris wheel and a sailboat.",
    cast: ITEMS.map((id, k) => still(id, at(24 + k * 13, 29))),
  },
};

// Compare rung: screen 8's small and big picture. Every option is a real question; only one is about a
// whole country. The options are about the same length, so length gives nothing away.
// Federal Reserve Education ("scarcity forces society to choose"), FTE ("governments and societies").
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: 'Which question looks at the big picture?',
  options: ['Are jobs growing across the country?', "What will Deon's stall print tonight?", 'What will Sid buy at the fair?'],
  correct: 0,
  explanation: "The big picture is a whole country. One shop's choice or one person's choice is the small picture.",
  explainWhenRight: true,
  // The two small-picture people, at the stall: the country, the answer, is not drawn.
  scene: {
    artKey: ART,
    frame: 'fair-late',
    a11y: 'Sriyan and Sid on either side of Deon at the Moon Tees stall at night.',
    cast: [still('sriyan', SRI), still('sid', SID)],
  },
};

// Whole-lesson retrieval: statements from screens 1, 4 (twice) and 6, two true and two false, each
// explaining itself.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'together', a11y: 'Sriyan and Sid on either side of Deon at the Moon Tees stall at night, hoodies on both rails.' },
  statements: [
    { s: 'Only people who are short of money face scarcity.', a: false, explanation: 'Everyone runs short of something. Even a very rich person has only so many hours in a day.' },
    { s: 'A free choice can still have an opportunity cost.', a: true, explanation: 'Helping Deon cost Sriyan no money, but it cost him the wheel ride.' },
    { s: "Your opportunity cost is everything you didn't pick.", a: false, explanation: 'It is only the best thing you gave up, your next best choice.' },
    { s: 'A reward can change what people choose to do.', a: true, explanation: "That's an incentive. Deon's offer of pay got Sid to help instead of riding." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are the misconceptions the lesson named.
const challenge: ChallengeQuestion[] = [
  {
    // Federal Reserve Education: economics is built on scarcity, choice and opportunity cost.
    question: 'What does economics study?',
    options: ["How people choose when they can't have it all", 'How to make lots of money fast', 'Only how the stock market goes up and down', 'Only how governments collect taxes and spend them'],
    correct: 0,
    explanation: 'Economics studies choices under scarcity: wanting more than our time, money and stuff can cover.',
  },
  {
    // Screen 10's rule on new numbers; the free concert is the "free costs nothing" trap.
    question: `Example: you could work ${String(C2_HOURS)} hours at ${usd(C2_PAY)} an hour, or go to a free concert. You go to the concert. What's your opportunity cost?`,
    options: [`${usd(C2_TOTAL)}, the pay you gave up`, '$0, since the concert was free', `${usd(C2_PAY)}, one hour of pay`, 'The concert itself'],
    correct: 0,
    explanation: `Your next best choice was working: ${String(C2_HOURS)} hours times ${usd(C2_PAY)} is ${usd(C2_TOTAL)}. A free choice can still give up something.`,
  },
  {
    // The big picture: a town's budget, the raw lesson's "rail or hospitals" in plain words.
    question: "A town has money for a new park or new roads, not both. It builds the park. What's its opportunity cost?",
    // Not "the money it spent": screen 10's answer is money (pay given up), so price paid versus value given
    // up would be a distinction this lesson never teaches. "Everything else" is screen 4's taught slip.
    options: ['The new roads it gave up', 'Everything else the town could build', 'Nothing, the town paid for it', 'The park itself'],
    correct: 0,
    explanation: "Opportunity cost is the next best choice given up. For this town, that's the new roads.",
  },
  {
    // St. Louis Fed: a reward that encourages a behavior is a (positive) incentive.
    question: 'A store gives a free drink to anyone who brings their own cup. Many more people bring cups. What is the free drink?',
    options: ['An incentive', 'A trade-off', 'Scarcity', 'An opportunity cost'],
    correct: 0,
    explanation: 'A reward that changes what people choose is an incentive. People tend to do more of what gets rewarded.',
  },
  {
    // Warmup recall pool only (the first 4 are asked). The raw lesson's "even billionaires face scarcity".
    question: 'Why does even a very rich person face scarcity?',
    options: ['Their time is still limited', 'They can buy anything, so they never do', 'Only countries face scarcity', 'Rich people never have to choose'],
    correct: 0,
    explanation: 'Everyone runs short of something. However much money someone has, their hours in a day are limited.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one
 * is a made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [],
  examples: [usd(SID_HAS), usd(SID_WANTS), usd(OFFER), usd(JOB_TOTAL), '$0', usd(C2_TOTAL), usd(C2_PAY)],
};

export const lesson: NativeLesson = {
  key: 'global-economics:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '9665d4be', title: 'You Can’t Have It All', reviewedAt: '2026-12-23' },
  num: 1,
  title: 'You Can’t Have It All',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

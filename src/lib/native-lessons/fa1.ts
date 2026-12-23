/**
 * Financial Analytics lesson 1, "What Is Financial Analytics?", rewritten for the phone ("Which shirt sells best?").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways ... make sure that you do like 5 pathways by end of the night". Lesson 1 of the next five pathways
 * becomes an interactive pixel story lesson, the shape Investing Fundamentals now has everywhere. His words for
 * those stories: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make them
 * super quality though, and blend better in the screen rather than just like a square floating." "Make sure the
 * stories are clean and polished, and the animations don't have any overlaps. Make sure the questions make sense
 * and actually build up knowledge throughout. It should be building on each other, not just throwing concepts at
 * them." On quiz pictures, "rather keep pics", then "cut the dialogue": every question keeps its full picture and
 * its words are cut to fit an iPhone 17. This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson
 * inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should do
 * with money (3.3); no em or en dashes (section 4). Build spec: scratchpad stories/fa1/spec.md (2026-10-28).
 *
 * STANDS ALONE. It is lesson 1 of its pathway and a learner may open it first, so it meets Sid, Sriyan and Deon in
 * one short line each ("His friend Sid", "His friend Sriyan"), keeps to the shared canon (Deon runs Moon Tees on
 * Elm Street; Sid goes with a hunch; Sriyan writes things down), and never points at another course's lesson.
 *
 * THE IDEA. Financial analytics is using data to make money choices, in five steps: collect, clean, analyze,
 * model, decide. One made-up decision carries all five: which of Moon Tees' three shirts (Moon, Star, Wave) Deon
 * prints more of. Sid has a hunch (the Moon shirt); Sriyan has four weeks of sales written down. Each step is
 * shown in a picture before it is named: the log fills in (collect), one written number is far off and is fixed
 * against the receipts (clean), the totals are drawn (analyze), a steady rise is pushed one week on (model), and
 * Deon prints the Star shirt (decide). The mistake is the lesson's warning: with it, the Moon shirt would have looked
 * like the winner and "confirmed" the hunch, so a wrong number can change the answer.
 *
 * WHAT LATER LESSONS ASSUME, AND WHERE IT IS TAUGHT. Lessons 2 to 25 stay synced and lean on lesson 1 for:
 * financial analytics as "turning data into decisions" (L2: story beat 5, the term card, the vocab); the pipeline
 * ending "at the decide step" (L20) and its five steps (L10, L12, L16 to L25: screens 3, 5, 7 and 9); "whatever
 * the reading step gets wrong, every model downstream inherits" (L21: screen 3's mistake and its "Why clean first?"
 * card); cleaning and checking a number far from the rest (L2, L11, L19: screens 3 and 4); a model that looks
 * ahead from a past pattern and can miss (screen 5). Regression (L4), DCF (L6) and Monte Carlo (L7) are each
 * taught in their own lesson and are not named here.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, "Financial Analysts" (last modified
 *    2026-08-27): "Financial analysts research and evaluate financial data, forecast future trends, and prepare
 *    reports containing recommendations for businesses and investors." "Financial analysts work in banks, pension
 *    funds, insurance companies, and other businesses."
 *    https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm
 *  - U.S. Small Business Administration, "Market research and competitive analysis": "How you feel is important,
 *    but it shouldn't be the base of your business decisions." Backing for the story's frame (a hunch against a
 *    record of real sales); it is never quoted to the learner, because it is advice (3.3).
 *    https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis
 *  - Design: CESE 2017 (schema building, about four chunks: four words, five named steps on one strip); IES
 *    practice guide "Organizing Instruction and Study" (Rec. 2 worked example then problems: the Star model, then
 *    the Moon and the snack; Rec. 4 concrete then abstract: every step is a picture before a word; Rec. 5
 *    quizzing; Rec. 7 deep questions: why clean first); Fyfe et al. on concreteness fading.
 *
 * LEFT OUT ON PURPOSE. The raw lesson's S&P SPIVA 88% (an index-fund comparison is advice-shaped, and "beat the
 * market" is a phrase the pin refuses), JPMorgan's $12B technology budget and Renaissance's 66% (real company
 * names, stale or not checkable at a primary source), Excel's 750M users, the Dalbar and University of California
 * figures (no source given), the Moneyball payrolls (no primary source for 2002 payrolls), the 2008 crisis, and the
 * words quantitative analysis, market efficiency, arbitrage, DCF, regression, descriptive, predictive and
 * prescriptive (too advanced for a first lesson; later lessons teach the ones the course uses).
 *
 * ONE WORD PER IDEA: "data" (never information or dataset), "log" for Sriyan's record, "hunch" for Sid's feeling,
 * "clean" and "cleaning" (never scrub or process), "model" and "guess" (never forecast or predict: BLS's
 * "forecast future trends" becomes "guess what comes next" in Atlas's line), "decide" and "choice", "mistake" for the
 * log's wrong number (never "typo" or "typed": the log is a pencil notebook). The five steps always in
 * one order and in these words: collect, clean, analyze, model, decide.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as the Investing Fundamentals lessons.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/fa1-story.ts (Deon is drawn INTO the shop frame at DEON_AT, fa1-places.ts). Pure data: no
 * React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'fa1';
const deckId = (screen: number) => `native:financial-analytics:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: the story is tagged "Example story", each toggle's footer
 * says Example, and each question with a number starts "Example:"). The sums the lesson states are computed
 * here, so a changed number can never leave a total that no longer adds up. None is a $ or % figure.
 */
const n = (x: number) => String(x);
const WEEKS = 4;
const MOON = [5, 4, 3, 2];
const STAR = [2, 4, 6, 8];
const WAVE = [3, 3, 3, 3];
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const MOON_TOTAL = sum(MOON); // 14
const STAR_TOTAL = sum(STAR); // 20
const WAVE_TOTAL = sum(WAVE); // 12
/**
 * The mistake: Moon's week 1 written as 15. With it, Moon's total would be 14 - 5 + 15 = 24, over Star's 20: the
 * "Why clean first?" card and its still (fa1-props barMoonTypo, 14 real and 10 written by mistake), which say it in
 * pictures, not numbers.
 */
const TYPED = 15;
/** The model: Star grew by the same step each week, so next week is one more step. */
const STEP = STAR[1] - STAR[0]; // 2
const STAR_NEXT = STAR[WEEKS - 1] + STEP; // 10
/** The Star's weeks as the Model state and the vocab say them: "2, 4, 6, then 8". */
const STAR_WEEKS_SAID = `${STAR.slice(0, -1).map(n).join(', ')}, then ${n(STAR[WEEKS - 1])}`;
/** Practice 11: the Moon shirt falls by 1 a week; the guess, the "same as last week" slip, the 4-week total. */
const MOON_NEXT = MOON[WEEKS - 1] - (MOON[0] - MOON[1]); // 1
/** Screen 4: a new wrong number, among the Wave shirt's usual weeks. */
const WAVE_TYPED = 30;
/** Challenge 2 and 3. */
const C2_TYPED = 50;
const C2_REAL = 5;
const C3 = [4, 6, 8, 10];
const C3_NEXT = C3[3] + (C3[1] - C3[0]); // 12

/*
 * THE STAGE (spec.md section 5). Sriyan, who writes things down, always on the LEFT facing right; Sid, who goes
 * with a hunch, always on the RIGHT facing left; Deon drawn into the shop behind his counter in the middle. The
 * chart board is a close-up with no one in front of it, so nothing ever stands on a bar.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand the column x 20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand the column x 59 on rows 34..35. */
const SID = at(59, Y);
/** A held log (6x5) rests just OUTSIDE the hand, edge to edge, so it never overlaps a body. */
const SRI_HAND = at(21, 33);
const SID_HAND = at(53, 33);
/** Pixel Atlas: in the plain wall right of the shirt rail, and right of the board. */
const ATLAS = at(63, 5);
/** Sid's hunch, 11x9, up and to the left of his head: clear of his ink (x 59) and Deon's (x 46). */
const BUBBLE = at(47, 14);
/** The Star shirts Deon prints, on the counter right of his hand. */
const STACK = at(48, 30);
const OFF_L = -14;
const OFF_R = 82;
/** Labels: the floor lane (rows 46 to 53) under the friends and under the bars. */
const FLOOR_LABEL_Y = 46;

/* The board's bars (fa1-props.ts): each sprite's foot is on row 37, so a sprite `h` rows tall sits at y 38 - h. */
const TOTALS = { moon: at(13, 18), star: at(29, 12), wave: at(45, 20) };
const COL = [13, 22, 31, 40, 49];
const MOON_WEEKS = { 'wk-m1': at(COL[0], 8), 'wk-m2': at(COL[1], 30), 'wk-m3': at(COL[2], 32), 'wk-m4': at(COL[3], 34) };
const STAR_WEEKS = { 'wk-s1': at(COL[0], 34), 'wk-s2': at(COL[1], 30), 'wk-s3': at(COL[2], 26), 'wk-s4': at(COL[3], 22) };
const GUESS = at(COL[4], 18);
/** The charts' legends: the Moon chart's top right (its tall first bar fills the left), the Star chart's top left. */
const KEY_MOON = at(52, 9);
const KEY_STAR = at(11, 9);
/** The clean check, over the fixed week 1 bar (its top is row 28). */
const CHECK = at(COL[0], 21);
/** The log's week lines on the left page, one every 6 rows. */
const WEEK_LINE = (k: number) => at(12, 21 + 6 * k);
/** Question scenes on the board show its glass (rows 7 to 40) at 3x, so the legend and the bars' feet both fit. */
const BOARD_BAND = [7, 41] as const;

/** The totals' three figures under their bars; the Star one is the accent. */
const totalLabels: StoryLabel[] = [
  { id: 'moon', text: n(MOON_TOTAL), at: at(12, FLOOR_LABEL_Y), tone: 'ink' },
  { id: 'star', text: n(STAR_TOTAL), at: at(28, FLOOR_LABEL_Y), tone: 'accent' },
  { id: 'wave', text: n(WAVE_TOTAL), at: at(44, FLOOR_LABEL_Y), tone: 'ink' },
];
/*
 * The three totals drawing themselves left to right; their stagger is in the art's blank lead frames. Each `play`
 * is paired with an `enter` at the same moment: a play-first actor shows its still (the FULL bar) until its cue
 * starts, and as the Analyze state arrives with its card every cue waits ARRIVAL_DELAY_MS (toggle.ts), so the bars
 * would show full, vanish and regrow. The enter keeps each one hidden until it rises (its fade runs under blank frames).
 */
const totalsRise: StoryCue[] = (Object.entries(TOTALS) as [string, ScenePoint][]).flatMap(([id, p]): StoryCue[] => [
  { actor: `bar-${id}`, do: 'enter', at: p, ms: 280 },
  { actor: `bar-${id}`, do: 'play', at: p },
]);
const moonWeeksStill = (fixed: boolean): StoryCue[] => [
  still('key-moon', KEY_MOON),
  ...Object.entries(MOON_WEEKS).map(([id, p]) => (fixed && id === 'wk-m1' ? still('wk-m1-fix', p) : still(id, p))),
];
const starWeeksStill = (): StoryCue[] => [still('key-star', KEY_STAR), ...Object.entries(STAR_WEEKS).map(([id, p]) => still(id, p))];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// A person with a choice comes before any word (concreteness fading); one made-up shop carries every example
// after it (IES Rec. 4). Teal is Sriyan and his log, orchid is Sid, gold is the Star shirt and the decision.
// BLS: analysts "research and evaluate financial data ... and prepare reports containing recommendations"
// (beat 5's "using data to make money choices"). https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Which shirt sells best?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Which shirt sells best?',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The money in the choice, said up front, so beat 5's "money choices" is something the learner saw.
            caption: 'Deon runs Moon Tees, a T-shirt shop on Elm Street. He has the money to print more of just one design.',
            a11y: 'Inside Moon Tees at night. Deon stands behind his counter. A glint runs along the Moon, Star and Wave shirts on the rail. Atlas blinks.',
            // The names sit under the shirts (rows 4 to 12), above Deon's head (his hair starts on row 22).
            labels: [
              { id: 'moon', text: 'Moon', at: at(18, 13), tone: 'ink' },
              { id: 'star', text: 'Star', at: at(34, 13), tone: 'ink' },
              { id: 'wave', text: 'Wave', at: at(47, 13), tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS),
              // One glint, played over each shirt in turn (an effect: its still is empty).
              { actor: 'glint', do: 'play', at: at(24, 5), atMs: 200 },
              { actor: 'glint', do: 'play', at: at(39, 5), atMs: 850 },
              { actor: 'glint', do: 'play', at: at(54, 5), atMs: 1500 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 2200 },
            ],
          },
          {
            frame: 'shop',
            // "Hunch" defined in so many words: screens 2 and 12 test a hunch against data.
            caption: 'His friend Sid has a hunch that the Moon shirt sells best. A hunch is just a feeling.',
            a11y: "Sid walks in from the right. A thought bubble with the Moon shirt's gold crescent pops up beside his head.",
            // "Hunch" in the muted tone: a feeling is not wrong, it is just unchecked.
            labels: [{ id: 'sid', text: 'Hunch', at: at(57, FLOOR_LABEL_Y), tone: 'muted' }],
            cast: [
              still('atlas', ATLAS),
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              // After he lands, so the bubble never rides over a moving body.
              { actor: 'bubble', do: 'stamp', at: BUBBLE, atMs: 1200 },
            ],
          },
          {
            frame: 'shop',
            // "Sales log" named here, where the learner sees it, before any card or question says "the log".
            caption: 'His friend Sriyan wrote down every sale for 4 weeks in his sales log. A record like that is called data.',
            a11y: 'Sriyan walks in from the left carrying a teal notebook: his log of every Moon Tees sale. Sid still has his hunch.',
            labels: [
              { id: 'sriyan', text: 'Data', at: at(8, FLOOR_LABEL_Y), tone: 'accent' },
              { id: 'sid', text: 'Hunch', at: at(57, FLOOR_LABEL_Y), tone: 'muted' },
            ],
            cast: [
              still('atlas', ATLAS),
              still('sid', SID),
              still('bubble', BUBBLE),
              // The log rides his hand on the walk: the same start, length, gait and offset as his walk, so it is
              // "carried" (and log-walk gives it his walk clock and 1px bob).
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'log', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
            ],
          },
          {
            frame: 'board',
            caption: "They add up each design's sales. The Star shirt sold the most, not the Moon shirt.",
            a11y: "On the shop's chart board, three bars draw themselves: the Moon shirt's, the Star shirt's, tallest, and the Wave shirt's. Atlas hops.",
            labels: totalLabels,
            cast: [still('atlas', ATLAS), ...totalsRise, { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1500 }],
          },
          {
            frame: 'shop',
            // "Money choices like this": Moon Tees spends to print and earns from what sells.
            caption: 'So Deon prints more Star shirts. Using data to make money choices like this is financial analytics.',
            a11y: 'Back in the shop, a stack of gold Star shirts lands on the counter and glints. Sriyan holds his log, Sid stands by. Atlas does a happy hop.',
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('log', SRI_HAND),
              still('sid', SID),
              { actor: 'star-stack', do: 'stamp', at: STACK, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(50, 29), atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, a hunch or a record ──────────────────────────────────────────────── */
// Recall rung: the story's one contrast, asked about what the story showed (the Star shirt sold the most), not
// about a pick Sriyan never made. The wrong options are the two other things a choice can rest on.
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Sid had a hunch about the Moon shirt. What showed that the Star shirt sold the most?',
  options: ['A record of real sales', 'A strong feeling', "Deon's favorite design"],
  correct: 0,
  explanationCorrect: "Right. Sriyan's log is data: a record of what people really bought. A hunch is only a feeling.",
  explanationWrong: "It was a record of real sales, which is data. A feeling, like Sid's hunch, can't show what really sold.",
  explainWhenRight: true,
  // Both friends empty-handed: the log in Sriyan's hand would point at the answer. No labels.
  scene: {
    artKey: ART,
    frame: 'shop',
    // The band (rows 18 to 50) shows the counter and the friends, not the rail: the label says only what is drawn.
    a11y: 'Sriyan and Sid stand on either side of Deon at the Moon Tees counter, empty-handed.',
    cast: [still('sriyan', SRI), still('sid', SID)],
  },
};

/* ── Screen 3: steps 1 and 2, collect and clean ──────────────────────────────────────────────── */
// Shown, then named, then used: the toggle shows the log filling in and one number fixed; the cards name data and
// cleaning, then say why cleaning comes first (the mistake would have "proved" the hunch). L21 leans on this card.
// Bars are to scale, 2 px a sale; the extra the mistake added is hatched amber (a warning, never red).
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Steps 1 and 2',
  title: 'Get the data ready',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's sales log",
        artKey: ART,
        footer: 'Example shop and numbers.',
        states: [
          {
            chip: 'Collect',
            frame: 'log',
            caption: "Step 1, collect: gather the data. Sriyan wrote down each design's sales, week by week, for 4 weeks.",
            a11y: "Sriyan's sales log open on the counter. Under the Moon, Star and Wave shirts, four lines of sales appear one by one.",
            // Four separate lines, so each week's pencil marks differ; the caption says the 4.
            cast: [0, 1, 2, 3].map((k): StoryCue => ({ actor: `week-${String(k + 1)}`, do: 'enter', at: WEEK_LINE(k), atMs: k * 300, ms: 500 })),
          },
          {
            chip: 'Spot it',
            frame: 'board',
            caption: `Step 2, clean: check for mistakes. The Moon shirt's first week says ${n(TYPED)}, way more than any other week.`,
            a11y: "The Moon shirt's four weeks drawn as bars on the board. The first week's bar is far taller than the rest, its top hatched in amber.",
            labels: [{ id: 'wk1', text: `${n(TYPED)}?`, at: at(10, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: [
              { actor: 'key-moon', do: 'enter', at: KEY_MOON, ms: 400 },
              ...Object.entries(MOON_WEEKS).map(([id, p]): StoryCue => ({ actor: id, do: 'play', at: p })),
            ],
          },
          {
            chip: 'Fix it',
            frame: 'board',
            caption: `Sriyan checks the receipts: it was really ${n(MOON[0])}. Fixing mistakes like this is called cleaning the data.`,
            a11y: "The first week's tall bar shrinks to its real size, a small bar like the others, and a teal check appears over it.",
            labels: [{ id: 'wk1', text: n(MOON[0]), at: at(13, FLOOR_LABEL_Y), tone: 'accent' }],
            cast: [
              ...moonWeeksStill(false),
              // The tall bar and its fix are ONE actor crossfading on one axis, never two bars in one spot.
              { actor: 'wk-m1', do: 'ghost', ghostSprite: 'wk-m1-fix' },
              { actor: 'check', do: 'stamp', at: CHECK, atMs: 450 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Data',
      plain: 'Facts and numbers that were recorded, like every sale a shop writes down.',
      scene: { archetype: 'crowd', accent: 'green', explain: "Sriyan's log is data: every sale, written down.", story: { artKey: ART, still: 'log' } },
    },
    {
      kind: 'term',
      term: 'Data cleaning',
      // "Written" and "mistake", never "typed" or "typo": the log is a pencil notebook (fa1-places logDesk).
      plain: 'Finding and fixing mistakes in records, like a wrong number or a sale written twice, before you use them.',
      // Card lines carry no story number: only the toggle card wears the Example footer (CONSTITUTION 3.1).
      scene: { archetype: 'shield', accent: 'green', explain: 'Sriyan checked the wrong number against the receipts.', story: { artKey: ART, still: 'fixed' } },
    },
    {
      kind: 'idea',
      title: 'Why clean first?',
      // "Would": Sriyan fixed it before adding up, so the learner never saw this chart; the still shows it. No
      // number on this card (only the toggle card wears the Example footer).
      body: 'That mistake would make the Moon shirt look best. One wrong number can change the answer.',
      scene: {
        archetype: 'fork',
        accent: 'green',
        explain: "The amber part of the Moon shirt's bar is what the mistake added.",
        story: { artKey: ART, still: 'typo' },
      },
    },
  ],
};

/* ── Screen 4: quick check, cleaning a new number ────────────────────────────────────────────── */
// Apply rung: screen 3's move on a new shirt and a new number. The wrong options are the two real slips: trust
// every number as written, or throw the whole record away over one line. The weeks are listed one by one, as in
// practice 11 ("3 every other week" would read as every second week).
const WAVE_LOGGED = [WAVE[0], WAVE[1], WAVE_TYPED, WAVE[3]];
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: the log says the Wave shirt sold ${WAVE_LOGGED.map(n).join(', then ')}. How do you clean it?`,
  options: [`Check the ${n(WAVE_TYPED)} before using it`, 'Add up all four just as they are', 'Throw out the whole log'],
  correct: 0,
  explanationCorrect: `Right. A number far from the rest may be a mistake, so you check it first, like Sriyan's ${n(TYPED)}.`,
  explanationWrong: `Check it first: it may be a mistake, like Sriyan's ${n(TYPED)}. Adding it in could change the answer, and throwing out the log loses every good line.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'log',
    // Rows 10 to 44: the shirt heads (rows 13 to 17) and all four week lines (to row 41) clear the 2px feather.
    band: [10, 44],
    a11y: "Sriyan's sales log open on the counter: four weeks of sales under the Moon, Star and Wave shirts.",
    cast: [0, 1, 2, 3].map((k) => still(`week-${String(k + 1)}`, WEEK_LINE(k))),
  },
};

/* ── Screen 5: steps 3 to 5, analyze, model, decide ──────────────────────────────────────────── */
// Analyze looks back (what sold), a model looks ahead (what might sell), decide uses both. The model is the
// worked example practice 11 and challenge 3 fade into problems. The guess is a dashed outline: never filled.
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Steps 3 to 5',
  title: 'From sales to a choice',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's chart",
        artKey: ART,
        footer: 'Example shop and numbers.',
        states: [
          {
            chip: 'Analyze',
            frame: 'board',
            caption: `Step 3, analyze: find out what already happened. Over the ${n(WEEKS)} weeks, the Star shirt sold the most.`,
            a11y: "The board draws the three totals: the Moon shirt's bar, the Star shirt's, tallest, and the Wave shirt's, each topped by its shirt.",
            labels: totalLabels,
            cast: totalsRise,
          },
          {
            chip: 'Model',
            frame: 'board',
            // The four weeks in words: the bars carry no figures, and the worked example needs the 8 to reach the 10.
            caption: `Step 4, model: guess what's next from a pattern. The Star shirt sold ${STAR_WEEKS_SAID}, so maybe ${n(STAR_NEXT)} next week.`,
            a11y: "The Star shirt's four weeks rise in even steps, then a dashed gold outline appears one step higher: the guess for next week.",
            labels: [{ id: 'next', text: `${n(STAR_NEXT)}?`, at: at(46, 10), tone: 'accent' }],
            cast: [
              // 300ms in, after the totals the last state left have faded.
              { actor: 'key-star', do: 'enter', at: KEY_STAR, atMs: 300, ms: 400 },
              ...Object.entries(STAR_WEEKS).map(([id, p]): StoryCue => ({ actor: id, do: 'play', at: p })),
              { actor: 'wk-guess', do: 'stamp', at: GUESS, atMs: 1100 },
            ],
          },
          {
            chip: 'Decide',
            frame: 'shop',
            caption: 'Step 5, decide: Deon prints more Star shirts. Sriyan keeps writing sales down, so they can check the guess.',
            a11y: 'In the shop, a stack of gold Star shirts lands on the counter by Deon. Sriyan holds his teal log, and Sid stands on the right.',
            cast: [still('sriyan', SRI), still('log', SRI_HAND), still('sid', SID), { actor: 'star-stack', do: 'stamp', at: STACK, atMs: 200 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Model',
      plain: 'A rule built from past numbers that guesses what might happen next. Its guess can be wrong.',
      scene: { archetype: 'growth', accent: 'green', explain: 'The dashed bar is the guess: one more step up.', story: { artKey: ART, still: 'model' } },
    },
    {
      kind: 'idea',
      title: 'A guess, not a promise',
      body: 'A model assumes a pattern keeps going. If shoppers change their minds, the guess misses.',
      // What MIGHT sell: the story never says how next week went, so the picture is a what-if, not an event.
      scene: { archetype: 'swing', accent: 'green', explain: 'The solid bar shows what might really sell: less than the guess.', story: { artKey: ART, still: 'miss' } },
    },
  ],
};

/* ── Screen 6: quick check, which step looks ahead ───────────────────────────────────────────── */
// Compare rung: the model against analyze and clean, as three questions about the same shirt.
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Which question is a job for a model?',
  options: ['How many Star shirts might sell next week?', 'How many Star shirts were sold last month?', 'Was any sale written down twice?'],
  correct: 0,
  explanationCorrect: 'Right. A model guesses what comes next. Counting past sales is analyzing, and finding a sale written twice is cleaning.',
  explanationWrong: "A model guesses what's next, like next week's Star sales. Counting past sales is analyzing, and finding a sale written twice is cleaning.",
  explainWhenRight: true,
  // The four weeks only: the dashed guess would point at the answer.
  scene: {
    artKey: ART,
    frame: 'board',
    band: BOARD_BAND,
    a11y: "The Star shirt's four weeks on the shop's board, gold bars rising in even steps.",
    cast: starWeeksStill(),
  },
};

/* ── Screen 7: the five steps, named together ────────────────────────────────────────────────── */
// Schema building (CESE): the five steps the learner just watched, one strip, one order. BLS for the real job.
// https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The big picture',
  title: 'Data in, a choice out',
  cards: [
    {
      kind: 'term',
      term: 'Financial analytics',
      plain: 'Using recorded numbers to answer money questions and help make choices.',
      // BLS: "research and evaluate financial data, forecast future trends"; "work in banks, pension funds,
      // insurance companies, and other businesses".
      scene: {
        archetype: 'target',
        accent: 'green',
        // "Financial analysts" names the job after the term just defined; "guess what comes next" is BLS's
        // "forecast future trends" in the lesson's own words for a model's job.
        explain: 'Financial analysts work at banks, insurance companies and other businesses. They study data and guess what comes next.',
        story: { artKey: ART, still: 'analytics' },
      },
    },
    {
      kind: 'takeaway',
      body: 'Collect, clean, analyze, model, decide: five steps from data to a decision.',
      scene: { archetype: 'sequence', accent: 'green', explain: 'The rest of this course goes deeper into each step.', story: { artKey: ART, still: 'pipeline' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named in Learn, and the definitions
// are the Learn cards' words, so there is one meaning, not two. Every `ask` is a NEW situation (a bakery, Sid with
// the log, a shop's next order) with no term word in it, so the quiz tests the idea, not a keyword match.
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Data',
      definition: 'Facts and numbers that were recorded, like every sale a shop writes down.',
      example: "Example: Sriyan's log of every Moon Tees sale, week by week.",
      sentence: 'A hunch is a feeling. A record like this can be checked.',
      // The record itself, a thing: "writes down" (an action) would fit the collect step of financial analytics too.
      ask: "Which word fits? A bakery's list of every muffin it sold, and on which day.",
    },
    {
      term: 'Data cleaning',
      definition: 'Finding and fixing mistakes in records, like a wrong number or a sale written twice, before you use them.',
      example: `Example: Sriyan wrote ${n(TYPED)} by mistake and fixed it to the real ${n(MOON[0])}.`,
      sentence: 'It comes before adding up, or one wrong number can change the answer.',
      ask: 'Which word fits? Sid finds one sale written down twice and crosses out the extra one before adding up.',
    },
    {
      term: 'Model',
      definition: 'A rule built from past numbers that guesses what might happen next. Its guess can be wrong.',
      example: `Example: the Star shirt sold ${STAR_WEEKS_SAID}, so the guess for next week was ${n(STAR_NEXT)}.`,
      sentence: 'It looks ahead. Its guess is not a promise.',
      ask: "Which word fits? Muffin sales rose the same amount each week, so the bakery guesses next week's sales.",
    },
    {
      term: 'Financial analytics',
      definition: 'Using recorded numbers to answer money questions and help make choices.',
      example: 'Example: Moon Tees used its sales log to choose which shirt to print more of.',
      sentence: 'It runs from collecting the facts to making the choice.',
      // "Order", not "stock": in a money app a teen reads stock as shares.
      ask: 'Which word fits? A shop studies its sales records to choose what to order next month.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too.

// Recall rung: the five steps in order (L20 ends the pipeline "at the decide step"). Three lists of the same five
// words, so length gives nothing away; each wrong order is a real slip (analyze before clean; decide first).
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: 'Which order of steps is right?',
  options: ['Collect, clean, analyze, model, decide', 'Collect, analyze, clean, decide, model', 'Decide, collect, clean, model, analyze'],
  correct: 0,
  explanation: "First get the data and fix its mistakes. Then find what happened, guess what's next, and choose.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Sriyan with his teal log and Sid stand on either side of Deon, a stack of gold Star shirts on the counter.',
    cast: [still('sriyan', SRI), still('log', SRI_HAND), still('sid', SID), still('star-stack', STACK)],
  },
};

// Apply rung: a new job for the same log. "Collect" is the slip (the sales were already written down), "Model"
// the other (nothing here guesses ahead). Sid holds the log this time: the hunch friend trying the data.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: "Sid adds up the log's sales for each day of the week to find the busiest day. Which step is that?",
  options: ['Analyze', 'Model', 'Collect'],
  correct: 0,
  explanation: "Adding up past sales finds out what already happened, so it's analyzing. The sales were already collected.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: "Sid holds Sriyan's teal sales log at the Moon Tees counter. Sriyan stands on the other side of Deon.",
    cast: [still('sriyan', SRI), still('sid', SID), still('log', SID_HAND)],
  },
};

// Compute rung: screen 5's worked example (Star up 2 a week, so 10) faded into a problem on the same shop's other
// trend, falling. The wrong options are "same as last week" and the 4-week total (analyze, not model).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: the Moon shirt sold ${MOON.map(n).join(', then ')}. If that pattern keeps going, about how many next week?`,
  options: [`About ${n(MOON_NEXT)}`, `About ${n(MOON[WEEKS - 1])}`, `About ${n(MOON_TOTAL)}`],
  correct: 0,
  explanation: `Sales fell by 1 each week, so the guess is ${n(MOON[WEEKS - 1])} minus 1, which is ${n(MOON_NEXT)}. ${n(MOON[WEEKS - 1])} would mean no change, and ${n(MOON_TOTAL)} is the total for all ${n(WEEKS)} weeks.`,
  explainWhenRight: true,
  // The four fixed weeks, no labels: a figure under a bar would give the pattern away for free.
  scene: {
    artKey: ART,
    frame: 'board',
    band: BOARD_BAND,
    a11y: "The Moon shirt's four weeks on the shop's board, white bars stepping down.",
    cast: moonWeeksStill(true),
  },
};

// Whole-lesson retrieval: one statement each from the story (hunch vs data), screen 3 (the mistake), screen 5 (the
// guess) and screen 7 (the last step), 2 true and 2 false, each explaining itself.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the five steps, so the scene is that strip.
  scene: { artKey: ART, frame: 'pipeline', band: [16, 48], a11y: 'Five small stations in a row joined by a pipe, data flowing from the log to the Star shirt.' },
  statements: [
    { s: 'A hunch is a kind of data.', a: false, explanation: 'A hunch is a feeling. Data is a record of what really happened, like each sale in the log.' },
    { s: 'One wrong number in the log could change which shirt looks best.', a: true, explanation: 'With that mistake left in, the Moon shirt would have looked best. Cleaning fixed that.' },
    { s: "A model's guess for next week is a promise.", a: false, explanation: 'A model assumes the pattern keeps going. If shoppers change their minds, the guess misses.' },
    { s: 'The last step is making a choice with what you found.', a: true, explanation: 'Step 5 is decide, like Deon printing more Star shirts after the chart showed what sold.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ───────────── */
// No story names: the warmups recall these out of context, so each is a self-contained situation. The correct
// option is never the unique longest; the wrong ones are the misconceptions the lesson answers.
const challenge: ChallengeQuestion[] = [
  {
    question: 'What is financial analytics?',
    options: ['Using data to help make money choices', 'Choosing with a feeling, not with records', 'Only drawing charts of stock prices', 'Guessing with no numbers at all'],
    correct: 0,
    explanation: 'It means using data, like sales records, to answer money questions and make choices. A feeling alone is a hunch.',
  },
  {
    question: `Example: a shop's log says ${n(C2_TYPED)} shirts sold one week, but the real number was ${n(C2_REAL)}. If nobody fixes it, what can happen?`,
    options: ['The totals and the answer can come out wrong', 'Nothing, since one number is too small to matter', 'The mistake fixes itself when you add up', "Only that week's line is wrong, never a total"],
    correct: 0,
    explanation: 'One wrong number flows into every total built from it, so the answer can change. That is why cleaning comes before analyzing.',
  },
  {
    question: `Example: a snack sold ${C3.map(n).join(', then ')} a week. If that pattern keeps going, about how many next week?`,
    options: [`About ${n(C3_NEXT)}`, `About ${n(C3[3])}`, `About ${n(sum(C3))}`, `About ${n(C3[3] * 4)}`],
    correct: 0,
    explanation: `Sales grew by ${n(C3[1] - C3[0])} each week, so the guess is ${n(C3[3])} plus ${n(C3[1] - C3[0])}, which is ${n(C3_NEXT)}. ${n(C3[3])} would mean no change, and ${n(sum(C3))} is the total so far.`,
  },
  {
    question: 'Which step comes right after collecting the data?',
    options: ['Cleaning it', 'Making the choice', "Guessing what's next", 'Adding it all up'],
    correct: 0,
    explanation: 'After you collect data, you clean it: find and fix its mistakes. Then you analyze, model and decide.',
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: "Why can a model's guess about next month be wrong?",
    options: ['It assumes a past pattern keeps going', 'Models only work for big banks, not shops', 'A model never uses real numbers', 'Only experts can read what it says'],
    correct: 0,
    explanation: 'A model pushes a past pattern forward. If people change what they buy, the pattern breaks and the guess misses.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). None: no $ or % appears anywhere.
 * The counts (shirts sold) are made up and sit on screens tagged Example; BLS's line has no figure.
 */
export const figures: NativeFigures = { real: [], examples: [] };

export const lesson: NativeLesson = {
  key: 'financial-analytics:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'f610a462', title: 'Which Shirt Really Sells Best?', reviewedAt: '2026-12-23' },
  num: 1,
  title: 'Which Shirt Really Sells Best?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

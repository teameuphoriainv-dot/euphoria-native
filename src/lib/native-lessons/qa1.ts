/**
 * Quantitative Analysis lesson 1, "What Is Quantitative Finance?", rewritten for the phone ("Shirts for Saturday").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways", then "keep working until you finish all pathways", then "Run euphoria lessons workflow for Iphone
 * app". Lesson 1 of every pathway becomes an interactive pixel story lesson, the shape Investing Fundamentals has
 * everywhere (native-lessons/if1.ts to if25.ts). His words for those stories: "Use our names Sid and Sriyan and
 * Deon and make short stories while including Atlas. Make them super quality though, and blend better in the
 * screen rather than just like a square floating." "Make sure the stories are clean and polished, and the
 * animations don't have any overlaps. Make sure the questions make sense and actually build up knowledge
 * throughout. It should be building on each other, not just throwing concepts at them." On quiz pictures,
 * "rather keep pics", then "cut the dialogue": every question keeps its full picture and its words fit an
 * iPhone 17. This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and
 * the website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen language; every made-up
 * number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should do with money, only what
 * happens (3.3); no em or en dashes (section 4). Build spec: scratchpad stories/qa1/spec.md (2026-10-28).
 *
 * STANDS ALONE. It is lesson 1 of its pathway and a learner may open it first, so it meets Sid and Sriyan in one
 * short line each ("His friend Sid", "His friend Sriyan"), keeps to the shared canon (Deon runs Moon Tees, a
 * T-shirt shop on Elm Street; Sid goes with a hunch; Sriyan writes things down in his teal sales log, FA1's
 * log), never points at another course's lesson, and tests nothing it has not shown.
 *
 * THE IDEA. Quantitative finance is making money choices with math, data and computers instead of a gut
 * feeling. One made-up decision carries it: how many shirts Moon Tees prints for Saturday. Sid's gut says 30;
 * Sriyan wrote down the last 10 Saturdays (8 to 17 shirts). Each idea is shown in a picture before it is named,
 * then used: data (story beat 3), range and average (screen 3), a rule tested on the past, which is a backtest
 * (screen 5: Sid's 30, the average and 15, tried on the same 10 Saturdays), a model and what it leaves out
 * (screen 7: a street fair the 10 Saturdays never had), then the real thing (screen 8: quants, and LTCM, whose
 * math models missed in 1998). Questions climb: recall, compute, recognise, then a new rule to test, two
 * stands with one average to compare, and a model used where its data never went.
 *
 * WHAT LATER LESSONS ASSUME, AND WHERE IT IS TAUGHT. Lessons 2 to 25 stay synced (grep of
 * courses/quantitativeAnalysis.ts, 2026-10-28): "Lesson 1 said quants swap gut feeling for data" (L2: story beats 2
 * to 5, the Quantitative finance card, challenge 1); quants (L2 onward: the Quantitative finance card's explain
 * and the vocab sentence); backtest (L3 uses it bare, L10, L17, L19: screen 5, the vocab, practice 10); models
 * and that they fail when their assumptions break, LTCM by name (L4, L10, L19, L21, L25: screen 7, screen 8's
 * LTCM card, challenge 4); average and how far days spread around it (L2's expected value is "a weighted
 * average", its variance; L3's moving averages: screen 3, screen 5's "The average" state, practice 11).
 * Algorithms (L9) and edge (L2, L7) are taught where they are used and are not named here.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "Investor Bulletin: Performance Claims" (2022-09-15): "'Back-testing' involves applying an
 *    investment strategy (sometimes referred to as an 'algorithm' or 'model') to past market conditions to show
 *    how the strategy may have performed if it had existed or been in operation then." "back-tested performance
 *    is hypothetical and does not reflect actual performance." "past performance cannot predict how an
 *    investment strategy will perform in the future." (fetched with curl: WebFetch is refused there)
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47
 *  - SEC Marketing Rule, 17 CFR 275.206(4)-1(e)(8)(i)(B): hypothetical performance includes "Performance that is
 *    backtested by the application of a strategy to data from prior time periods when the strategy was not
 *    actually used during those time periods". https://www.law.cornell.edu/cfr/text/17/275.206(4)-1
 *  - Federal Reserve History, "Near Failure of Long-Term Capital Management" (Fleming and Liu, 2013): "LTCM was a
 *    hedge fund well known for using sophisticated mathematical models"; in August 1998 Russia "stopped payments
 *    on its debt"; LTCM "had largely been betting on the spreads in its portfolios to converge, but in almost
 *    every case, they diverged"; "The fund lost 44 percent of its value in August alone."
 *    https://www.federalreservehistory.org/essays/ltcm-near-failure
 *  - O*NET 13-2099.01 (U.S. Department of Labor), "Financial Quantitative Analysts": "Apply mathematical or
 *    statistical techniques to address practical issues in finance, such as derivative valuation, securities
 *    trading, risk management"; reported job title "Quantitative Analyst". https://www.onetonline.org/link/summary/13-2099.01
 *  - Cambridge Dictionary, "quant" (noun, finance): "someone in the financial industry who uses mathematical
 *    methods, for example to measure the risk of an investment" (checked 2026-10-29; lessons 2 to 25 use the
 *    word). https://dictionary.cambridge.org/dictionary/english/quant
 *  - NIST/SEMATECH e-Handbook of Statistical Methods, 1.3.5.6 "Measures of Scale": "the range is the largest
 *    value minus the smallest value in a data set", so the range is one number (9 shirts), never the pair
 *    "8 to 17" (checked 2026-10-29). https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect); IES practice guide
 *    "Organizing Instruction and Study" (Rec. 2 worked example then problems: Print 15 on the 10 Saturdays, then
 *    the bakery; Rec. 4 concrete then abstract: every idea a picture before a word; Rec. 5 quizzing; Rec. 7 deep
 *    questions: why a model built on summer misses in winter); Fyfe et al. on concreteness fading, as IF4 cites.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's): Medallion's "66% annual returns", "$420M+", "$100 billion" and "$1 in
 * 1988 becomes $42,000" (from a book, not checkable at a primary source, and a returns brag on day 1); "80% of
 * U.S. stock trades" by algorithms and the 1990 to 2020s timeline (no primary source states them); the SPIVA "92
 * out of every 100" (an index fund comparison is advice-shaped, and "beat the market" is a phrase the pin
 * refuses); Two Sigma, Citadel and DE Shaw (real firms with stale figures); the raw "$4.6 billion" for LTCM (the
 * Fed's essay gives the 44% instead); edge, alpha, algorithmic trading, high-frequency trading and alternative
 * data (later lessons teach the ones the course uses); the hedge fund hiring scenario (advice-shaped, 3.3).
 *
 * ONE WORD PER IDEA: "gut feeling" (the raw lesson's and lesson 2's word; never hunch or instinct here), "data"
 * for the record of what happened, "the 10 Saturdays" for Sriyan's data, "rule" for a way of choosing ("print
 * 15") until screen 7 calls Sriyan's rule a model, "backtest" for trying a rule on the past, "runs out" and
 * "unsold" for the two ways a rule goes wrong, "average" (never mean), "range" (never spread), "miss" for a
 * model's guess going wrong.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as the Investing
 * Fundamentals lessons. The lead registers it there and its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/qa1-story.ts (the shop is CF1's frame, Deon drawn into it at (33, 22); the chalkboard's
 * grid is qa1-props.ts). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import {
  BAKERY,
  BAKERY_AT,
  BAKERY_RULE,
  barX,
  dialAt,
  FEWEST_AT,
  HOODIES,
  LINE_X,
  MOST_AT,
  NEXT_FAIR_AT,
  NEXT_RANGE_AT,
  rowOf,
  RULE_TOP,
  SATURDAYS,
  STAND_A,
  STAND_A_AT,
  STAND_B,
  STAND_B_AT,
} from '../pixel/stories/qa1-props';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'qa1';
const deckId = (screen: number) => `native:quantitative-analysis:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: the story is tagged "Example story", each toggle's footer
 * says Example, and each question with a number starts "Example:"). The ten Saturdays live in the art module
 * (qa1-props.ts SATURDAYS) so the bars and the words share one source; every sum the lesson states is computed
 * here, so a changed number can never leave a total or a count that no longer adds up. None is a $ or % figure.
 */
const n = (x: number) => String(x);
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const DAYS = SATURDAYS.length; // 10
const TOTAL = sum(SATURDAYS); // 120
const AVERAGE = TOTAL / DAYS; // 12
const FEWEST = SATURDAYS[FEWEST_AT]; // 8
const MOST = SATURDAYS[MOST_AT]; // 17
/** Sid's gut feeling, and the rule Deon prints. */
const GUT = 30;
const PRINT = 15;
/** A rule tested on the 10 Saturdays: the days it runs out (sold more than printed) and the shirts left unsold. */
const ranOut = (print: number) => SATURDAYS.filter((s) => s > print).length;
const unsold = (print: number) => sum(SATURDAYS.map((s) => Math.max(0, print - s)));
const UNSOLD_GUT = unsold(GUT); // 180
const RAN_OUT_AVG = ranOut(AVERAGE); // 4
const ENOUGH_PRINT = DAYS - ranOut(PRINT); // 9
if (ranOut(GUT) !== 0 || ranOut(PRINT) !== 1) throw new Error('qa1: the captions say Sid never runs out and 15 runs out once');
/** Screen 4: hoodies on 4 Saturdays (qa1-props.ts HOODIES, the same counts the log's tally marks draw). */
const HOODIE_TOTAL = sum(HOODIES); // 24
const HOODIE_AVG = HOODIE_TOTAL / HOODIES.length; // 6
/** Practice 10: the bakery's 7 days and its rule (the art draws the same numbers). */
const BAKERY_OUT = BAKERY.filter((s) => s > BAKERY_RULE).length; // 3
const BAKERY_ENOUGH = BAKERY.length - BAKERY_OUT; // 4
/** Practice 11: both stands average 20, one steady, one jumpy. */
const STAND_AVG = sum(STAND_A) / STAND_A.length;
if (STAND_AVG !== sum(STAND_B) / STAND_B.length) throw new Error('qa1: the two stands must share one average');
/** "8 to 17": the fewest and the most, as words (the range itself is their gap, one number). */
const fromTo = (xs: readonly number[]) => `${n(Math.min(...xs))} to ${n(Math.max(...xs))}`;
/** Challenge 2. */
const C2 = [6, 8, 7, 11];
const C2_AVG = sum(C2) / C2.length; // 8
/** The one real figure: LTCM lost 44 percent of its value in August 1998 (Federal Reserve History). */
const LTCM_LOSS = '44%';

/*
 * THE STAGE (spec.md section 2). Sriyan, who writes things down, always on the LEFT facing right; Sid, who goes
 * with his gut, always on the RIGHT facing left; Deon drawn into CF1's shop behind his counter in the middle.
 * The chalkboard is a close-up with no one in front of it, so nothing ever stands on a bar.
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
/** The log (6x5) rests just OUTSIDE a hand, edge to edge, so it never overlaps a body. */
const SRI_HAND = at(21, 33);
const SID_HAND = at(53, 33);
/** The shirt pile on the counter right of Deon's hand (the counter top is row 37), left of Sid's ink (x 59). */
const PILE = at(48, 30);
/**
 * Sid's gut bubble, 13x10: x 45..57, rows 18..27, under Atlas (rows 6..16). Its stamp swells it 1.08 about its
 * centre, to x 44.5..58.5, so at x 46 it brushed Sid's ink (x 59) mid-pop; Deon's ink ends at x 44.
 */
const BUBBLE = at(45, 18);
/** Pixel Atlas: in the shop right of the moon sign (CF1's spot), on the board top right of every line's end. */
const ATLAS_SHOP = at(43, 5);
const ATLAS_BOARD = at(63, 5);
const OFF_L = -14;
const OFF_R = 82;
/** Labels: the floor lane (rows 46 to 53), under the friends and under the board's tray. */
const FLOOR_LABEL_Y = 46;
/** Question scenes in the shop that show Sid's bubble (top row 18) keep it off the 2px feather. */
const BUBBLE_BAND = [14, 48] as const;
/** Practice 13 in CF1's workroom: the shirt pile on the bench (top row 37) right of Deon (ink to x 46). */
const WORK_PILE = at(51, 30);
/** The workroom strip: the whole wall clock and the order board above Deon, the bench's top below him. */
const WORK_BAND = [8, 42] as const;

/** Saturday bar i's top-left on the board: its foot on the x axis. */
const BAR = (i: number) => at(barX(i), rowOf(SATURDAYS[i]));
/*
 * The ten bars drawing themselves left to right; their stagger is in the art's blank lead frames. Each `play` is
 * paired with an `enter` at the same moment: a play-first actor shows its still (the FULL bar) until its cue
 * starts, so a toggle arriving with its card would show the bars full, then empty, then rising (FA1's rule).
 */
const barsRise = (atMs = 0): StoryCue[] =>
  SATURDAYS.flatMap((_, i): StoryCue[] => [
    { actor: `sat-${String(i)}`, do: 'enter', at: BAR(i), atMs, ms: 280 },
    { actor: `sat-${String(i)}`, do: 'play', at: BAR(i), atMs },
  ]);
/**
 * A rule tested on the board (screen 5): the dial slides to the rule's row (an instant cue on an actor already
 * there drifts to its new spot), and the rule's picture fades in once the last rule's picture has gone (it
 * fades out in 260ms) and just before the dial lands, so the two never share the stage.
 */
const testRule = (print: 30 | 12 | 15): StoryCue[] => [
  still('dial', dialAt(print)),
  { actor: `rule-${String(print)}`, do: 'enter', at: at(LINE_X, RULE_TOP[print]), atMs: 650, ms: 350 },
];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────────────── */
// A person with a choice comes before any word (concreteness fading); one made-up shop carries every example
// after it (IES Rec. 4). Orchid is Sid and his gut feeling, teal is Sriyan and his log, gold is a rule.
// The raw lesson's own frame: "using math and data to spot market patterns, not gut feeling" (and L2: "Lesson 1
// said quants swap gut feeling for data"); the money choice made with data is beat 5's line.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Shirts for Saturday',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Shirts for Saturday',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            caption: 'Deon runs Moon Tees, a T-shirt shop on Elm Street. Tonight he prints shirts for Saturday. But how many?',
            a11y: 'Inside Moon Tees at night. Deon stands behind the counter under the moon sign, and a pile of blank white shirts lands beside him. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'blanks', do: 'stamp', at: PILE, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(50, 29), atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1100 },
            ],
          },
          {
            frame: 'shop',
            // "Gut feeling", the raw lesson's word for the thing quant finance replaces; the beat shows him not
            // checking, so the contrast with beat 3 is in the picture as well as the words.
            caption: "His friend Sid has a gut feeling: print 30! He doesn't check anything. He just feels it.",
            a11y: 'Sid walks in from the right. A thought bubble full of stacked shirts pops up beside his head: his gut says 30.',
            labels: [{ id: 'gut', text: `Gut: ${n(GUT)}`, at: at(56, FLOOR_LABEL_Y), tone: 'muted' }],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('blanks', PILE),
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              // After he lands, so the bubble never rides over a moving body.
              { actor: 'bubble', do: 'stamp', at: BUBBLE, atMs: 1200 },
            ],
          },
          {
            frame: 'shop',
            // "Data" named where the learner sees it: the log is what Sriyan wrote down.
            caption: "His friend Sriyan wrote down Moon Tees' sales on the last 10 Saturdays. Records like that are called data.",
            a11y: "Sriyan walks in from the left carrying his teal sales log, where he wrote down each Saturday's sales. Sid still has his bubble.",
            labels: [
              { id: 'data', text: 'Data', at: at(8, FLOOR_LABEL_Y), tone: 'accent' },
              { id: 'gut', text: `Gut: ${n(GUT)}`, at: at(56, FLOOR_LABEL_Y), tone: 'muted' },
            ],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('blanks', PILE),
              still('sid', SID),
              still('bubble', BUBBLE),
              // The log rides his hand on the walk: the same start, length, gait and offset as his walk, so it is
              // "carried" (log-walk gives it his walk clock and 1px bob).
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'log', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
            ],
          },
          {
            frame: 'board-empty',
            // THE TURNING POINT, made big: Sid's line goes up first, high on the board, then the ten Saturdays
            // rise one by one and every one stops far below it. The gap is the lesson's first picture.
            caption: `On those ${n(DAYS)} Saturdays, Moon Tees sold ${fromTo(SATURDAYS)} shirts a day. Not one came anywhere close to Sid's guess.`,
            a11y: "On Sriyan's chalkboard, an orchid dashed line marks Sid's 30 near the top. Ten white bars rise one by one, and every one stops far below it.",
            labels: [{ id: 'sid30', text: `Sid's guess: ${n(GUT)}`, at: at(10, 12), tone: 'ink' }],
            cast: [
              still('atlas', ATLAS_BOARD),
              { actor: 'sid-line', do: 'stamp', at: at(LINE_X, rowOf(GUT)), atMs: 200 },
              ...barsRise(800),
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 2700 },
            ],
          },
          {
            frame: 'shop',
            // "Enough for most Saturdays": 15 covers 9 of the 10 (screen 5 shows it). "The idea behind": a print
            // run is not itself finance (and FA1 calls this same moment financial analytics), so the beat names
            // the idea, not Deon's job; screen 8 says what quants do with money.
            caption: `So Deon prints ${n(PRINT)}, enough for most Saturdays. Data and math, not a gut feeling: that's the idea behind quantitative finance.`,
            a11y: 'Back in the shop, the blank pile turns into printed Moon Tees shirts and glints. Sriyan holds his log, and Sid stands by. Atlas does a happy hop.',
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('log', SRI_HAND),
              still('sid', SID),
              still('blanks', PILE),
              // The blank pile and the printed one are ONE actor crossfading, never two piles in one spot.
              { actor: 'blanks', do: 'ghost', ghostSprite: 'printed', atMs: 300 },
              { actor: 'glint', do: 'play', at: at(50, 29), atMs: 800 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 900 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, a feeling or a record ────────────────────────────────────────────────────── */
// Recall rung: the story's turning point, asked as a reason. The wrong options are the two beliefs the lesson
// answers: that being sure makes a guess right, and a rule of thumb with no data behind it.
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Sid felt sure about printing ${n(GUT)} shirts. Why did Deon print fewer?`,
  options: [`No past Saturday sold close to ${n(GUT)}`, "Sid didn't sound sure enough", 'Printing fewer shirts always earns more'],
  correct: 0,
  explanationCorrect: `Right. Sriyan's data showed every Saturday sold ${fromTo(SATURDAYS)}. A gut feeling, however strong, isn't a record of what happened.`,
  explanationWrong: `No past Saturday came close to ${n(GUT)}: they sold ${fromTo(SATURDAYS)}. How sure Sid felt can't change what really sold.`,
  explainWhenRight: true,
  // The contrast itself, both halves: Sid's bubble and Sriyan's log. No labels: a figure would answer it.
  scene: {
    artKey: ART,
    frame: 'shop',
    band: BUBBLE_BAND,
    a11y: 'Sid stands by the Moon Tees counter with his thought bubble of stacked shirts, and Sriyan holds his teal sales log.',
    cast: [still('sriyan', SRI), still('log', SRI_HAND), still('sid', SID), still('bubble', BUBBLE)],
  },
};

/* ── Screen 3: reading the data, range and average ───────────────────────────────────────────────────── */
// Shown, then named, then used: the toggle shows the bars, the two ends and the even split; the cards name the
// average and say what the range means for next Saturday (L2's expected value is "a weighted average"; L2's
// variance and L3's moving averages build on both). The extremes are re-chalked in gold over their own bars.
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'The 10 Saturdays',
  title: 'Reading the data',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's 10 Saturdays",
        artKey: ART,
        footer: 'Example shop and numbers.',
        states: [
          {
            chip: 'The data',
            frame: 'board-empty',
            caption: 'Each bar is one past Saturday. The taller the bar, the more shirts Moon Tees sold that day.',
            a11y: "On Sriyan's chalkboard, ten white chalk bars rise one by one, one bar for each of the last ten Saturdays, some short and some tall.",
            cast: barsRise(),
          },
          {
            chip: 'Range',
            frame: 'board',
            // The range is the gap, one number (NIST: "the largest value minus the smallest"), as math class has it.
            caption: `The shortest bar is ${n(FEWEST)} shirts and the tallest is ${n(MOST)}. The gap between them, ${n(MOST - FEWEST)} shirts, is called the range.`,
            a11y: 'The shortest bar and the tallest bar light up in gold chalk: 8 shirts and 17 shirts. Every other Saturday falls between them.',
            // One pill, centred in the floor lane under the board: two side by side read as crowded (2026-10-28).
            labels: [{ id: 'range', text: `Range: ${n(MOST - FEWEST)} shirts`, at: at(26, FLOOR_LABEL_Y), tone: 'accent' }],
            // 300ms in, after the average line a re-tap leaves has faded (it crosses the tallest bar).
            cast: [
              { actor: 'bar-low', do: 'enter', at: BAR(FEWEST_AT), atMs: 300, ms: 400 },
              { actor: 'bar-high', do: 'enter', at: BAR(MOST_AT), atMs: 300, ms: 400 },
            ],
          },
          {
            chip: 'Average',
            frame: 'board',
            caption: `Add all ${n(DAYS)} Saturdays: ${n(TOTAL)} shirts. Split evenly over the ${n(DAYS)}, that's ${n(AVERAGE)} each: the average.`,
            a11y: 'A dashed gold line lands across the bars at 12 shirts. Some bars stand above it and some below.',
            // Above the line on the right, where the bars under it are short (their tops are rows 29 and 32), and
            // high enough that its corner clears bar 7's top (row 26) beside it.
            labels: [{ id: 'avg', text: `Average: ${n(AVERAGE)}`, at: at(48, 18), tone: 'accent' }],
            cast: [{ actor: 'avg-line', do: 'enter', at: at(LINE_X, rowOf(AVERAGE)), atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Average',
      plain: 'The total split evenly: add up all the numbers, then divide by how many numbers there are.',
      // Card lines carry no story number: only the toggle card wears the Example footer (CONSTITUTION 3.1).
      scene: { archetype: 'split', accent: 'green', explain: 'The dashed line is the average. Some Saturdays sold more, and some sold less.', story: { artKey: ART, still: 'average' } },
    },
    {
      kind: 'idea',
      // The seed's point: data shows what is likely, not a promise. "Probably" is the lesson's whole claim.
      title: 'Likely, not promised',
      body: 'Next Saturday will probably sell between the fewest and the most. Nothing promises it.',
      scene: { archetype: 'gap', accent: 'green', explain: 'Data shows what usually happens, not what has to happen.', story: { artKey: ART, still: 'range' } },
    },
  ],
};

/* ── Screen 4: quick check, an average of its own ────────────────────────────────────────────────────── */
// Compute rung: screen 3's worked example (120 over 10 is 12) faded into a problem on new numbers. The wrong
// options are the two real slips: the total without dividing, and the biggest day.
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Moon Tees sold ${HOODIES.slice(0, -1).map(n).join(', ')} and ${n(HOODIES[HOODIES.length - 1])} hoodies on ${n(HOODIES.length)} Saturdays. What's the average per Saturday?`,
  options: [n(HOODIE_AVG), n(HOODIE_TOTAL), n(Math.max(...HOODIES))],
  correct: 0,
  explanationCorrect: `Right. ${HOODIES.map(n).join(' + ')} makes ${n(HOODIE_TOTAL)} hoodies, and ${n(HOODIE_TOTAL)} split evenly over ${n(HOODIES.length)} Saturdays is ${n(HOODIE_AVG)} each.`,
  explanationWrong: `Add them up first: ${n(HOODIE_TOTAL)} hoodies. Then split them over the ${n(HOODIES.length)} Saturdays: ${n(HOODIE_TOTAL)} divided by ${n(HOODIES.length)} is ${n(HOODIE_AVG)}. ${n(HOODIE_TOTAL)} is the total, and ${n(Math.max(...HOODIES))} is the most.`,
  explainWhenRight: true,
  // The record itself: the log open on the desk, the four Saturdays as tally marks (the same 4, 6, 5 and 9).
  scene: {
    artKey: ART,
    frame: 'tally',
    // The whole spread, so the hoodie that heads the page is not cut by the strip's edge.
    band: [9, 47],
    a11y: "Sriyan's sales log open on a desk: a blue hoodie heads the page, with one row of pencil tally marks for each of four Saturdays.",
  },
};

/* ── Screen 5: test the rule (the backtest) ──────────────────────────────────────────────────────────── */
// The worked example practice 10 fades into a problem: three rules tried on the same 10 Saturdays. Each state
// shows both ways a rule goes wrong, so the average's state can teach that half the story is the spread: it is
// the middle, so on the busier days it runs out. Shown first, named in the last state's caption, then the
// cards. investor.gov "Performance Claims": back-testing applies a strategy "to past market conditions to show
// how the strategy may have performed if it had existed or been in operation then"; SEC 17 CFR
// 275.206(4)-1(e)(8)(i)(B): "backtested by the application of a strategy to data from prior time periods".
// https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47
// https://www.law.cornell.edu/cfr/text/17/275.206(4)-1
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Test the rule',
  title: 'Try it on the past',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Test the rule',
        artKey: ART,
        footer: 'Example shop and numbers.',
        states: [
          {
            chip: "Sid's 30",
            frame: 'board',
            caption: `Try Sid's rule, print ${n(GUT)}, on the past ${n(DAYS)} Saturdays. Moon Tees never runs out, but most shirts go unsold.`,
            a11y: 'A gold dial on the axis points at 30, and a gold line crosses high above every bar. Dotted gaps between the bars and the line are unsold shirts.',
            labels: [{ id: 'result', text: `${n(UNSOLD_GUT)} unsold`, at: at(28, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: testRule(30),
          },
          {
            chip: 'The average',
            frame: 'board',
            caption: `Try printing the average, ${n(AVERAGE)}, every time. Few shirts go unsold, but on busier Saturdays, Moon Tees runs out.`,
            a11y: 'The dial slides down to 12. Four bars rise past the gold line, their tops in amber: the Saturdays it would have run out.',
            // Present tense, as the caption: a backtest says what would have happened, never that it did.
            labels: [{ id: 'result', text: `Runs out: ${n(RAN_OUT_AVG)} days`, at: at(24, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: testRule(12),
          },
          {
            chip: `Print ${n(PRINT)}`,
            frame: 'board',
            // "Far fewer": 15 still leaves 32 unsold against 30's 180, so "few" alone overstated it.
            caption: `Print ${n(PRINT)}: enough on all but one Saturday, and far fewer unsold. Testing a rule on past data is a backtest.`,
            a11y: 'The dial rises to 15. Only the tallest bar pokes past the gold line in amber, and the dotted gaps under the line are small.',
            labels: [{ id: 'result', text: `Enough: ${n(ENOUGH_PRINT)} of ${n(DAYS)}`, at: at(24, FLOOR_LABEL_Y), tone: 'accent' }],
            cast: testRule(15),
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Backtest',
      plain: 'Trying a rule on past data to see how it would have done, before using it for real.',
      // investor.gov: a strategy applied "to past market conditions"; "past prices" is what that means for
      // investors (the bulletin's own examples are investment strategies).
      scene: {
        archetype: 'rulebook',
        accent: 'green',
        explain: 'Investors who use math test their rules this way on past prices, before using real money.',
        story: { artKey: ART, still: 'backtest' },
      },
    },
    {
      kind: 'idea',
      title: 'Past results are not a promise',
      body: 'A backtest shows what would have happened. The next Saturday can still be different.',
      // investor.gov "Performance Claims": "back-tested performance is hypothetical and does not reflect actual
      // performance"; "past performance cannot predict how an investment strategy will perform in the future".
      // "The government's investor website": investor.gov is the SEC's; "regulators" was a word a 13 year old stops at.
      scene: { archetype: 'fork', accent: 'green', explain: "The government's investor website says past results can't predict how a plan will do next.", story: { artKey: ART, still: 'unknown' } },
    },
  ],
};

/* ── Screen 6: quick check, which one is a backtest ──────────────────────────────────────────────────── */
// Recognise rung: the new word against its two look-alikes, using a rule for real and going by how it feels.
// All three open "Trying a rule", so the right one is not the only option that echoes the definition.
// Sid holds the log this time: the gut-feeling friend trying the data.
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Which of these is a backtest?',
  options: ["Trying a rule on last year's sales", 'Trying a new rule for real right away', 'Trying a rule only if it feels right'],
  correct: 0,
  explanationCorrect: 'Right. A backtest tries a rule on past data first, before any real shirts or money are on the line.',
  explanationWrong: "A backtest tries a rule on past data first. Using it for real isn't a test of the past, and a feeling isn't data.",
  explainWhenRight: true,
  // A rainy night (CF1's slow-night shop), so this strip does not look like screen 2's or screen 13's.
  scene: {
    artKey: ART,
    frame: 'shop-rain',
    a11y: "On a rainy night at the Moon Tees counter, Sid holds Sriyan's teal sales log, with Sriyan on the other side of Deon.",
    cast: [still('sriyan', SRI), still('sid', SID), still('log', SID_HAND)],
  },
};

/* ── Screen 7: a model, and what it leaves out ───────────────────────────────────────────────────────── */
// Sriyan's rule named as what it is, a model (L3 onward use the word constantly), then the one thing every model
// course lesson leans on (LTCM, L4, L10, L19, L21): a model only knows its data. The fair is a what-if: the
// story never says it happened. The fair's bar is a dashed outline with no figure: it has not happened.
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Models',
  title: 'What a model leaves out',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What the rule leaves out',
        artKey: ART,
        footer: 'Example shop and numbers.',
        states: [
          {
            chip: 'Usual Saturday',
            frame: 'board-next',
            // Print 15 was never Sriyan's: Deon picked it, and screen 5 tested it. The model is the guess behind it.
            caption: `Print ${n(PRINT)} comes from a model, a simple picture of Saturdays: the next will look like the last ${n(DAYS)}.`,
            a11y: "Past a dashed divider, the next Saturday's column gets a dashed gold box from 8 to 17 shirts: the model's guess.",
            labels: [{ id: 'next', text: `Next: ${fromTo(SATURDAYS)}?`, at: at(44, FLOOR_LABEL_Y), tone: 'accent' }],
            // 300ms in, after a re-tap's fair bar has faded (they share the column).
            cast: [{ actor: 'next-range', do: 'enter', at: NEXT_RANGE_AT, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Fair day',
            frame: 'board-next',
            caption: `What if a street fair fills Elm Street? The last ${n(DAYS)} Saturdays had none, so the model never saw one.`,
            a11y: "A tall dashed amber bar shoots up the next Saturday's column, far past every bar on the board: a fair day the model never saw.",
            labels: [{ id: 'next', text: 'Fair day?', at: at(52, FLOOR_LABEL_Y), tone: 'warn' }],
            // It rises (enter and play together, as the bars do), after the guessed box has faded.
            cast: [
              { actor: 'next-fair', do: 'enter', at: NEXT_FAIR_AT, atMs: 300, ms: 280 },
              { actor: 'next-fair', do: 'play', at: NEXT_FAIR_AT, atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Model',
      plain: 'A simple math picture of the world, built from data, that guesses what will happen. It can miss.',
      scene: { archetype: 'target', accent: 'green', explain: 'It keeps a few things and leaves the rest out, like a fair its data never saw.', story: { artKey: ART, still: 'model' } },
    },
  ],
};

/* ── Screen 8: the big picture, real quants and a real miss ──────────────────────────────────────────── */
// Zoom out from one shop to finance: the term the lesson is named for, then the one real event, then the
// lesson in a sentence. The Quantitative finance card's picture is the course opener (the quant's desk), so
// the word points back to the pathway's first screen.
// O*NET 13-2099.01 "Financial Quantitative Analysts": "Apply mathematical or statistical techniques to address
// practical issues in finance, such as ... securities trading". https://www.onetonline.org/link/summary/13-2099.01
// Federal Reserve History, "Near Failure of Long-Term Capital Management": "LTCM was a hedge fund well known for
// using sophisticated mathematical models"; "The fund lost 44 percent of its value in August alone" (1998); it
// had bet spreads would "converge, but in almost every case, they diverged". https://www.federalreservehistory.org/essays/ltcm-near-failure
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'The big picture',
  title: 'From shirts to prices',
  cards: [
    {
      kind: 'term',
      term: 'Quantitative finance',
      plain: 'Using math, data and computers to make money choices, like what to buy or sell, instead of a gut feeling.',
      scene: {
        archetype: 'scale',
        accent: 'green',
        // Cambridge Dictionary, "quant": "someone in the financial industry who uses mathematical methods".
        explain: 'Quantitative means about amounts, measured in numbers. People who do it for a job are called quants.',
        story: { artKey: ART, still: 'quant' },
      },
    },
    {
      kind: 'idea',
      title: "Even experts' models can miss",
      // "An investing firm": LTCM was a hedge fund, a word this lesson does not teach. "In one month": August 1998.
      body: `In 1998, LTCM, an investing firm run on math models, lost ${LTCM_LOSS} of its value in one month.`,
      // The firm bet, not its models: "LTCM had largely been betting on the spreads ... to converge" (Fed History).
      scene: { archetype: 'swing', accent: 'green', explain: 'Using its models, it bet that some prices would move closer together. Instead, they moved apart.', story: { artKey: ART, still: 'miss' } },
    },
    {
      kind: 'takeaway',
      body: 'Quants turn data into rules, test them on the past, and remember a rule can still miss.',
      scene: { archetype: 'sequence', accent: 'green', story: { artKey: ART, still: 'ending' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named in Learn, and each definition
// is its Learn card's words, so there is one meaning, not two. Every `ask` is a NEW situation (a team's goals, a
// bakery, a weather app, a firm hiring math experts) with no term word and none of its definition's phrases in
// it ("split evenly", "how it would have done", "math, data and computers"), so the quiz tests the idea, not a
// match.
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Average',
      definition: 'The total split evenly: add up all the numbers, then divide by how many numbers there are.',
      example: `Example: ${n(DAYS)} Saturdays sold ${n(TOTAL)} shirts in all, so Moon Tees sold an average of ${n(AVERAGE)} a Saturday.`,
      sentence: "It's a typical day. Many real days land above or below it.",
      ask: 'Which word fits? A team scored 2, 4 and 6 goals in 3 games. That is like scoring 4 in every game.',
    },
    {
      term: 'Backtest',
      definition: 'Trying a rule on past data to see how it would have done, before using it for real.',
      example: `Example: printing ${n(PRINT)} every Saturday would have been enough on ${n(ENOUGH_PRINT)} of the past ${n(DAYS)}.`,
      sentence: 'It shows what would have happened, not what will happen.',
      ask: "Which word fits? A bakery checks its new baking plan against last year's sales first.",
    },
    {
      term: 'Model',
      definition: 'A simple math picture of the world, built from data, that guesses what will happen. It can miss.',
      example: `Example: guessing that next Saturday will look like the last ${n(DAYS)} is a simple model.`,
      sentence: 'It leaves things out, like a street fair it never saw.',
      ask: 'Which word fits? A weather app looks at past days to guess if it will rain tomorrow.',
    },
    {
      term: 'Quantitative finance',
      definition: 'Using math, data and computers to make money choices, like what to buy or sell, instead of a gut feeling.',
      // Deon's print run is the idea in small, not finance itself: the example says quants do it with buying.
      example: `Example: Deon picked ${n(PRINT)} shirts from data, not a gut feeling. Quants pick what to buy and sell that way.`,
      sentence: 'People who do it for a job are called quants.',
      // No "stocks": this lesson never says what a stock is, and a learner may open this pathway first.
      // No "past prices" either: that reads as a backtest, a second defensible answer.
      ask: 'Which word fits? At a firm, math experts, not hunches, choose what it buys and sells.',
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too.

// Compute rung: screen 5's backtest faded into a problem on a new shop and a new rule. The wrong options are the
// days it was enough (counting the wrong side of the line) and every day. The chart is the same numbers in
// screen 5's colours (white bars, the rule a solid gold line): the learner still has to know that above the
// line means it would have run out.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: on ${n(BAKERY.length)} days, a bakery sold ${BAKERY.slice(0, -1).map(n).join(', ')} and ${n(BAKERY[BAKERY.length - 1])} muffins. Baking ${n(BAKERY_RULE)} a day, how many days does it run out?`,
  options: [`${n(BAKERY_OUT)} days`, `${n(BAKERY_ENOUGH)} days`, `${n(BAKERY.length)} days`],
  correct: 0,
  explanation: `It runs out when more than ${n(BAKERY_RULE)} were wanted: ${BAKERY.filter((s) => s > BAKERY_RULE).map(n).join(', ')}, so ${n(BAKERY_OUT)} days. On the other ${n(BAKERY_ENOUGH)}, ${n(BAKERY_RULE)} was enough.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'board-bakery',
    a11y: "A chalkboard chart of the bakery's 7 days in white chalk bars, with a solid gold line across them at 12 muffins.",
    cast: [still('bakery', BAKERY_AT)],
  },
};

// Compare rung: screen 3's range against its average. Two stands with one average and different ranges: the
// steady one is the one a rule fits. The wrong options are "the bigger days win" and "the average says it all".
const s11: NativeChoiceStep = {
  type: 'quiz',
  // Short options, so they sit in one row and the question keeps its picture on an iPhone 17 (the reasons
  // moved into the explanation, which every answer shows).
  question: `Example: both stands average ${n(STAND_AVG)} sales a day. A sells ${fromTo(STAND_A)}; B sells ${fromTo(STAND_B)}. Which is easier to plan for?`,
  options: ['Stand A', 'Stand B', 'Neither one'],
  correct: 0,
  explanation: `Same average, different range. A's days stay close to ${n(STAND_AVG)}, so one rule fits most of them. B's days jump from ${n(Math.min(...STAND_B))} to ${n(Math.max(...STAND_B))}, and the average alone can't show that.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'board-blank',
    band: [12, 46],
    a11y: "Two small chalk charts: stand A's five blue bars are all about the same height, and stand B's five teal bars jump from short to very tall.",
    cast: [still('stand-a', STAND_A_AT), still('stand-b', STAND_B_AT)],
  },
};

// Deep question (IES Rec. 7): screen 7's idea in a new situation, a model used where its data never went. The
// wrong options are made-up reasons a learner might reach for. investor.gov: past performance "cannot predict".
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Moon Tees' rule came from ${n(DAYS)} summer Saturdays. Why might it miss on a snowy Saturday?`,
  options: ['Its data has no winter days in it', 'Snow makes shirts cost more to print', 'A rule can only be used one time'],
  correct: 0,
  explanation: `A model only knows its data. Its ${n(DAYS)} summer Saturdays say nothing about how many people shop in the snow.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop-snow',
    // Four rows higher than the default strip, so the snowy street in the window's lower panes shows: the
    // default (rows 18 to 50) cut the winter out of the picture. Feet still clear the bottom feather.
    band: [14, 46],
    a11y: 'Snow falls past the Moon Tees window onto a white street. Sriyan stands at the counter with his teal sales log, Deon behind it.',
    cast: [still('sriyan', SRI), still('log', SRI_HAND)],
  },
};

// Whole-lesson retrieval: one statement each from the story (a feeling is not data), screen 5 (the backtest and
// the average that ran out) and screen 7 (a model leaves things out), 2 true and 2 false, each explaining itself.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // Where the story's shirts were printed: CF1's workroom, so this strip is not screen 2's shop again. The
  // printed pile on the bench right of Deon, where CF1 leaves room (its PRINTER_2 spot); no friends, since
  // Sriyan's spot would cover the printer.
  scene: {
    artKey: ART,
    frame: 'workroom',
    band: WORK_BAND,
    a11y: "In Moon Tees' workroom, Deon stands at the print bench beside his printer, a pile of freshly printed shirts by his hand.",
    cast: [still('printed', WORK_PILE)],
  },
  statements: [
    { s: 'A gut feeling is a kind of data.', a: false, explanation: `Data is a record of what really happened, like Sriyan's ${n(DAYS)} Saturdays. A feeling isn't a record.` },
    {
      s: 'A backtest shows how a rule would have done in the past.',
      a: true,
      explanation: `It tries the rule on old data, like printing ${n(PRINT)} on each of the ${n(DAYS)} Saturdays. It can't promise what comes next.`,
    },
    {
      s: 'Printing the average every Saturday would always have been enough.',
      a: false,
      explanation: `Printing ${n(AVERAGE)} would have run out on ${n(RAN_OUT_AVG)} of the ${n(DAYS)} Saturdays. Many days sell more than the average.`,
    },
    { s: 'A model leaves some things about the world out.', a: true, explanation: "That's what keeps it simple, and why a surprise, like a street fair, can make it miss." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────────────── */
// No story names: the warmups recall these out of context, so each is a self-contained situation. The correct
// option is never the unique longest; the wrong ones are the misconceptions the lesson answers.
const challenge: ChallengeQuestion[] = [
  {
    question: 'What is quantitative finance?',
    options: ['Using math and data to make money choices', 'Choosing investments with a strong feeling', 'Counting coins by hand at a bank', 'Guessing prices with no records at all'],
    correct: 0,
    explanation: 'It means using math, data and computers to make money choices, like what to buy or sell, instead of a gut feeling.',
  },
  {
    question: `Example: a stand sold ${C2.slice(0, -1).map(n).join(', ')} and ${n(C2[C2.length - 1])} drinks on ${n(C2.length)} days. What is the average per day?`,
    options: [n(C2_AVG), n(sum(C2)), n(Math.max(...C2)), n(C2[2])],
    correct: 0,
    explanation: `Add them up: ${C2.map(n).join(' + ')} makes ${n(sum(C2))}. Split evenly over ${n(C2.length)} days, that is ${n(C2_AVG)} a day. ${n(sum(C2))} is the total, and ${n(Math.max(...C2))} is the most.`,
  },
  {
    question: 'What is a backtest?',
    options: ['Trying a rule on past data first', 'Trying a rule with real money first', 'Asking experts if a rule feels right', 'Checking a rule only after it fails'],
    correct: 0,
    explanation: 'A backtest tries a rule on past data to see how it would have done, before anyone uses it for real.',
  },
  {
    // The one real event, told in full so it stands alone (Federal Reserve History, above).
    question: `In 1998, LTCM, a firm run on math models, lost ${LTCM_LOSS} of its value in one month. What does that show?`,
    options: ["Even experts' models can miss", 'Math never works with money', 'Models only fail for beginners', 'The firm made money that month'],
    correct: 0,
    explanation: 'LTCM used advanced math, yet markets did what its models did not expect. A model is a simple picture of the world, and it can miss.',
  },
  {
    // Warmup recall pool only (the first 4 are asked). investor.gov: back-tested results are hypothetical.
    question: 'A rule made money in every year of its backtest. What does that show?',
    options: ['It worked before, but promises nothing', 'It is sure to make money next year too', 'It can never lose money, now or later', 'The past data it used must be wrong'],
    correct: 0,
    explanation: 'A backtest shows how a rule would have done in the past. The future can be different, so it is not a promise.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). One real $ or % figure, LTCM's 44%
 * (screen 8 and challenge 4); every count of shirts, hoodies, muffins and sales is made up and sits on a screen
 * tagged Example, and none of them is a $ or % figure.
 */
export const figures: NativeFigures = {
  real: [{ figure: LTCM_LOSS, source: 'https://www.federalreservehistory.org/essays/ltcm-near-failure' }],
  examples: [],
};

export const lesson: NativeLesson = {
  key: 'quantitative-analysis:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '3d9b404a', title: 'What Is Quantitative Finance?', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'What Is Quantitative Finance?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

/**
 * Investing Fundamentals lesson 3, "The Magic of Compound Interest", rewritten for the phone as a SHORT lesson
 * ("Time to grow"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." He approved lesson 5 built this way and, on 2026-10-21, asked for lessons
 * 2 and 3 to be rebuilt the same way. Lessons 1 to 3 are Maya's (2026-10-17: "keep IF1's Maya as she is"), so
 * this lesson stays in lesson 1's world with Maya and Atlas. For the whole course (2026-10-20): "finish IF and
 * polish it to perfection (the non story lessons) to ensure they build up properly and make sense." Pictures on
 * questions stay full size and their words are cut to fit an iPhone 17 (2026-10-18). This lesson is rewritten IN
 * THE APP ONLY: the website keeps its own (courseIndex.ts, the raw loader, is untouched). It assumes nothing
 * beyond lessons 1 and 2 and plain teen language; every made-up number is tagged as an example (CONSTITUTION
 * 3.1); nothing says what to buy or do with money (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * short/if3/spec.md (2026-10-21); review: short/if3/review.md.
 *
 * HOW IT BUILDS ON LESSONS 1 AND 2. Lesson 1 already taught compound growth ("When the money you gained starts
 * growing too", Maya's $5.00, $5.25, $5.51 and the year-30 jump), so this lesson never re-teaches it: story beat 2
 * recalls it in one line on lesson 1's own picture (the four coin stacks) and names the same thing with interest
 * as the gain, compound interest, once. Beat 1 starts where lesson 2 ended, in the orchard with its last idea in
 * one line (a longer time horizon gives money more time to climb back) and turns it: time also gives money more
 * time to grow. Then the lesson goes further, on one worked example: Maya's $100 at 8% a year doubles about every
 * 9 years (the rule of 72, 72 / 8), and doubles again and again, every doubling bigger than the last, so waiting
 * 9 years to start costs the last doubling, the biggest: half the total. The idea card names the three things that
 * decide a total; the takeaway is the one sentence lesson 8 recalls.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). On screen: lesson 6 "A fee lowers one of lesson 3's
 * three things: the percent it grows each year" (the idea card, word for word); lesson 8 "Lesson 3: money put in
 * sooner has more time to grow" (the takeaway, word for word); lesson 6's "Lessons 1 and 3 showed money growing on
 * its own growth" (beat 2 and the doubling chain); lesson 4's "Recall: interest" (beat 2 says what interest is: in
 * lesson 1 the word was only in a VoiceOver line). The onboarding "Double it" try-it (onboarding/double-it.ts)
 * cites this lesson for the rule of 72, and scripts/onboarding-try-it-pin.mjs check 6 needs "divide 72 by" and
 * "doubles every 9" in it (toggle state 1). Gone from the old app lesson: the $10,000-at-10% chart, the $400 a
 * month twins and every monthly-deposit figure, the vocab part, the simple interest card.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it (fetched
 * 2026-10-21, copies in scratchpad short/if3/src):
 *  - SEC investor.gov, "Compound Interest Quiz", answers explained: "The Rule of 72 is a great way to estimate how
 *    much an investment will grow over time. If you know the rate of return, the Rule of 72 can tell you
 *    approximately how long it will take for the investment to double in value. Simply divide the number 72 by the
 *    investment's expected rate of return ... will double in value about every 10 years (72 divided by 7 equals
 *    10.3)"; "The earlier you start, the easier it is for your money to grow using the power of compound
 *    interest"; its Q5, a year of 40%, a year of 0% and a year of -10% ending below three steady 10% years, is why
 *    the rule is "a guess" that "works best when the percent stays about the same".
 *    https://www.investor.gov/additional-resources/spotlight/investing-quizzes/compound-interest-quiz
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (Pub. 009), "Small Savings Add Up to Big
 *    Money": "With compound interest, you earn interest on the money you save and on the interest that money
 *    earns." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov glossary, "Compound Interest": "Interest paid on principal and on accumulated interest."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest
 *  - SEC investor.gov, "Compound Interest Calculator": its inputs are the money you start with (and add), the
 *    length of time in years and the interest rate, the three things on the idea card.
 *    https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator
 *  - Arithmetic, no source needed and none claimed: 1.08^9 = 1.999 (so $100 at 8% is $199.90 after 9 years,
 *    $399.60 after 18, $798.81 after 27 and $1,596.82 after 36: the labels say "About"); the last 9 years add
 *    $798.01, the 27 before $698.81; started 9 years later it has $798.81 on the same day, half. 1.06^12 = 2.012,
 *    1.04^18 = 2.026.
 *  - Recalled, not re-sourced: lesson 1's compound growth and its stacks picture (native-lessons/if1.ts), lesson
 *    2's time horizon and "swing" (native-lessons/if2.ts), lesson 1's Ana and Ben (its challenge 3).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 5 quizzing); Fyfe et al. on
 *    concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): Buffett, Ronald Read, the penny doubled for 30 days, the 93% and
 * $1.17 million questions and every other big-number hook; monthly deposits (the $400 a month twins, the drag
 * sort, the $600 a month scenario: a second mechanism, and lesson 8's job); exponential growth, time value of
 * money, future value and dollar-cost averaging as words; simple interest as a card (lesson 1's flat line is the
 * same idea, unnamed); how often interest compounds.
 *
 * ONE WORD PER IDEA: "grows ... a year" and "gain" (lesson 1's); "doubles" for twice as much; "the rule of 72"
 * named once, in the toggle's title; "interest" said once with its meaning; "compound interest" named once;
 * "start" and "sooner" for when money goes in; "time horizon" (lesson 2's) and "swing" (lesson 2's).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Its pictures reuse IF1's frames,
 * still and props (if3-story.ts), so IF1's art must stay registered whenever IF3 is. Its old fix module
 * (mobile-lesson/fixes/if3.ts) was deleted when this was registered (2026-10-21).
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if3-story.ts. The outer 5px of every frame fade into the lesson background
 * (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: only `import type`, so the pins load it under
 * node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if3';
const deckId = (screen: number) => `native:investing-fundamentals:3:s${String(screen)}`;
/** Dollars with a thousands comma ('$1,600'), written out so it never depends on the phone's locale. */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up. The art
 * draws one coin per $100 (if3-props.ts), so every amount in the chain is a whole stack.
 */
/** The rule's constant. */
const RULE = 72;
/** The worked example: Maya's $100 (lesson 1's), growing 8% a year, every gain left in. */
const START = 100;
const RATE = 8;
const DOUBLE_YEARS = RULE / RATE; // 9
const DOUBLINGS = 4;
const SPAN = DOUBLE_YEARS * DOUBLINGS; // 36
const AFTER_ONE = START * 2; // 200
const END = START * 2 ** DOUBLINGS; // 1,600
const LAST_ADD = END / 2; // 800, what the last 9 years add (and what she has if she waits 9 years)
const WAITED = END / 2; // 800
/** Practice 1: the same $100 at 6%. Wrong options: the percent read as years (6), 72 minus the percent (66). */
const P1_RATE = 6;
const P1_YEARS = RULE / P1_RATE; // 12
const P1_MINUS = RULE - P1_RATE; // 66
/**
 * Practice 2: Ana and Ben, 18 years apart at 8%: two doublings, so about 4 times (1.08^18 = 3.996). The slips:
 * "2 doublings, so twice" (counting doublings as times), and lesson 1's flat line, 18 years of 8% of $100, $144.
 */
const P2_APART = 2 * DOUBLE_YEARS; // 18
const P2_TIMES = 2 ** (P2_APART / DOUBLE_YEARS); // 4
const FLAT_SLIP = P2_APART * ((START * RATE) / 100); // 144
/** Challenge 1: 4%. Challenge 2: 6%, 12 years apart (one doubling), whose flat-line slip is 12 x $6, $72. */
const C1_RATE = 4;
const C1_YEARS = RULE / C1_RATE; // 18
const C1_MINUS = RULE - C1_RATE; // 68
const C2_RATE = 6;
const C2_YEARS = RULE / C2_RATE; // 12
const C2_FLAT = C2_YEARS * ((START * C2_RATE) / 100); // 72

/*
 * THE STAGE. Lesson 1's night: the orchard where lesson 2's story ended (Maya walks in to (15, 26), Atlas at
 * (26, 9)), lesson 1's four-stacks picture, and its empty ground. On the ground Maya stands at (8, 26), right of the
 * lantern, feet on row 46; the coin stacks stand on row 46 too, one slot every 9 years at CHAIN_X (if3-story.ts).
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
const MAYA = at(8, 26);
const MAYA_ORCHARD = at(15, 26);
const OFF_L = -14;
/** Pixel Atlas: in the orchard sky (lesson 2's spot), over lesson 1's stacks, and over the ground. */
const ATLAS_ORCHARD = at(26, 9);
const ATLAS_STACKS = at(52, 14);
const ATLAS_GROUND = at(48, 16);
/** Where a stack of `coins` coins rests in chain slot `slot` (if3-story.ts stackAt): 2 rows a coin, bottom row 46. */
const CHAIN_X = [27, 36, 45, 54, 63] as const;
const stackAt = (slot: number, coins: number) => at(CHAIN_X[slot] ?? 27, 47 - 2 * coins);
/** A stack fading in where it stands: no motion, since a stack's height is its dollars (AGENTS.md). */
const appear = (actor: string, slot: number, coins: number, atMs: number): StoryCue => ({ actor, do: 'enter', at: stackAt(slot, coins), atMs, ms: 400 });
/**
 * The total's label, one id across the three states (a new spot fades the old pill out at once and brings the new
 * one in after the stacks land). Each spot clears every stack of its own state and the 5px feather, measured with
 * the motion pin's pill model at 4x: beside the 2-coin stack at ground level; left of the 16-coin stack's top;
 * left of the 8 coins under the dashed outline.
 */
const TOTAL_9 = at(44, 40);
const TOTAL_36 = at(31, 15);
const TOTAL_WAIT = at(32, 30);
/** The true/false still: its tallest stack's top is row 15, so the band starts above it. */
const CHAIN_BAND = [12, 50] as const;

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 is lesson 2's last idea in one line,
// where lesson 2's story ended; beat 2 is lesson 1's compound growth in one line on its own picture, plus the name
// for it when the gain is interest; beat 3 is the worked example's set-up and the question screen 2 answers.
// Beat 2: SEC Pub. 009, "With compound interest, you earn interest on the money you save and on the interest that
// money earns"; investor.gov glossary, "Interest paid on principal and on accumulated interest".
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Time to grow',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Time to grow',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'orchard',
            // Lesson 2's idea card: "A longer time horizon gives your money more time to climb back after a drop."
            // "More time to grow" is the phrase lesson 8 recalls from this lesson.
            caption: 'Lesson 2: a longer time horizon gives money more time to climb back. It also gives money more time to grow.',
            a11y: 'Maya walks out into the night orchard, where each tree down the row is taller than the last. Atlas floats in the sky and hops.',
            cast: [
              still('atlas', ATLAS_ORCHARD),
              { actor: 'maya', do: 'enter', walk: true, from: at(OFF_L, MAYA_ORCHARD.y), at: MAYA_ORCHARD, ms: 1200 },
              { actor: 'atlas', do: 'play', at: ATLAS_ORCHARD, atMs: 1400 },
            ],
          },
          {
            frame: 'stacks',
            // Lesson 1's Compound growth card ("When the money you gained starts growing too"), recalled on its own
            // still (Maya is drawn into this frame) as "gains earned gains". Interest is said with its meaning here
            // because lesson 1 named it only in a VoiceOver line, and lesson 4 opens with "Recall: interest". "For
            // using your money": lesson 4's words.
            caption: "Lesson 1: Maya's gains earned gains. Interest, the extra paid for using your money, can earn interest too: compound interest.",
            a11y: "Maya beside four stacks of gold coins, each taller than the last by more: lesson 1's gains growing too. Atlas floats above and blinks.",
            cast: [still('atlas', ATLAS_STACKS), { actor: 'atlas', do: 'play', at: ATLAS_STACKS, atMs: 600 }],
          },
          {
            frame: 'ground',
            // The worked example's set-up. One coin is her $100; the dashed outline twice as tall is the $200 the
            // question asks about. "Say": a made-up steady 8%, which the toggle's footer scopes ("Real growth swings").
            caption: `Say Maya's ${usd(START)} grows ${pct(RATE)} a year, every gain left in. Atlas asks: how many years until it doubles to ${usd(AFTER_ONE)}?`,
            a11y: 'Maya on the orchard ground beside one gold coin, her 100 dollars. A dashed outline twice as tall appears beside it. Atlas hops.',
            cast: [
              still('maya', MAYA),
              still('atlas', ATLAS_GROUND),
              appear('now-1', 0, 1, 300),
              { actor: 'target', do: 'enter', at: stackAt(1, 2), atMs: 900, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_GROUND, atMs: 1500 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: doubling, again and again ─────────────────────────────────────────────────────── */
// The worked example on one row of coins, one stack every 9 years and one coin per $100, so every height is its
// dollars (if3-props.ts). Chip 1 answers beat 3 with the rule; chip 2 runs it on to four doublings, each bigger than
// the last; chip 3 starts the same row 9 years later. Each state's stacks enter after 300ms, so the last state's
// stacks have faded (ACTOR_EXIT_MS 260) before anything appears on the same spot. Labels carry the totals; captions
// carry the meaning (say it once). investor.gov "Compound Interest Quiz": "Simply divide the number 72 by the
// investment's expected rate of return"; "The earlier you start, the easier it is for your money to grow".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Doubling',
  title: 'Doubling, again and again',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The rule of 72',
        artKey: ART,
        // "Real growth swings": lesson 2's word. The rule assumes a steady percent; real years swing (the quiz's Q5).
        footer: `Example: ${usd(START)} growing ${pct(RATE)} a year, every gain left in. Real growth swings.`,
        states: [
          {
            chip: `${String(DOUBLE_YEARS)} years`,
            frame: 'ground',
            // onboarding-try-it-pin check 6 reads "divide 72 by" and "doubles every 9" here. "Quick guess": the SEC's
            // "approximately"; at 8% the money is $199.90 after 9 years, so the label says "About". True/false 3
            // asks when the guess works.
            caption: `Quick guess: divide ${String(RULE)} by the percent it grows each year. ${String(RULE)} ÷ ${String(RATE)} = ${String(DOUBLE_YEARS)}. It doubles every ${String(DOUBLE_YEARS)} years.`,
            a11y: "Maya's one gold coin, and beside it a stack of two coins: her money 9 years on, about twice as much.",
            labels: [lbl('total', `About ${usd(AFTER_ONE)}`, TOTAL_9, 'accent')],
            cast: [still('maya', MAYA), appear('now-1', 0, 1, 300), appear('now-2', 1, 2, 300)],
          },
          {
            chip: `${String(SPAN)} years`,
            frame: 'ground',
            // $798.01 in years 27 to 36 against $698.81 in the 27 years before. The stacks come in one after another,
            // in the order the years pass.
            caption: `It keeps doubling every ${String(DOUBLE_YEARS)} years. The last ${String(DOUBLE_YEARS)} years alone added about ${usd(LAST_ADD)}, more than the ${String(SPAN - DOUBLE_YEARS)} years before.`,
            a11y: 'Five stacks in a row, one every 9 years: 1 coin, 2, 4, 8, then 16. Each stack is twice as tall as the one before.',
            labels: [lbl('total', `About ${usd(END)}`, TOTAL_36, 'accent')],
            cast: [
              still('maya', MAYA),
              appear('now-1', 0, 1, 300),
              appear('now-2', 1, 2, 300),
              appear('now-4', 2, 4, 500),
              appear('now-8', 3, 8, 700),
              appear('now-16', 4, 16, 900),
            ],
          },
          {
            chip: `Wait ${String(DOUBLE_YEARS)} years`,
            frame: 'ground',
            // Started at year 9, it has grown 27 years by year 36: $798.81, half of $1,596.82. The row starts one slot
            // later, and the dashed outline over her 8 coins is the 16 she would have had.
            caption: `Say she waits ${String(DOUBLE_YEARS)} years to start. ${String(SPAN)} years from now, she has one doubling fewer: half as much.`,
            a11y: 'The same row starts one step later: 1 coin, 2, 4, then 8. A dashed outline above the 8 shows the 16 coins she would have had.',
            labels: [lbl('total', `About ${usd(WAITED)}`, TOTAL_WAIT, 'warn')],
            cast: [
              still('maya', MAYA),
              appear('late-1', 1, 1, 300),
              appear('late-2', 2, 2, 450),
              appear('late-4', 3, 4, 600),
              appear('late-8', 4, 16, 750),
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Lesson 6 recalls "lesson 3's three things: the percent it grows each year", word for word. investor.gov
      // "Compound Interest Calculator": the money you start with (and add), the years, the interest rate.
      title: 'Three things decide the total',
      body: 'How much you put in, the percent it grows each year, and how many years it grows.',
      scene: {
        archetype: 'scale',
        accent: 'green',
        explain: 'In the example, only the years changed when Maya waited, and she ended with half as much.',
        story: { artKey: ART, still: 'doublings' },
      },
    },
    {
      kind: 'takeaway',
      // Lesson 8 recalls the first sentence word for word ("Lesson 3: money put in sooner has more time to grow").
      // investor.gov "Compound Interest Quiz": "The earlier you start, the easier it is for your money to grow".
      body: `Money put in sooner has more time to grow. Here, ${String(DOUBLE_YEARS)} years sooner meant twice as much.`,
      scene: {
        archetype: 'patience',
        accent: 'green',
        explain: 'Starting later cost Maya her last doubling, the biggest one.',
        story: { artKey: ART, still: 'sooner' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: chip 1's worked example faded into a new percent on the same $100, so copying 9 is not possible,
// and the answer (12, slower than 9) shows the percent is one of the three things. Each wrong option is a real
// slip: the percent read as the years (6), 72 minus the percent (66). investor.gov quiz: divide 72 by the rate.
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: say Maya's ${usd(START)} grew ${pct(P1_RATE)} a year instead. By the rule of 72, about how many years until it doubles?`,
  options: [`About ${String(P1_YEARS)} years`, `About ${String(P1_RATE)} years`, `About ${String(P1_MINUS)} years`],
  correct: 0,
  explanation: `${String(RULE)} ÷ ${String(P1_RATE)} = ${String(P1_YEARS)}. At a lower percent it doubles more slowly: every ${String(P1_YEARS)} years or so, not ${String(DOUBLE_YEARS)}.`,
  explainWhenRight: true,
  // Her coin and the dashed outline twice as tall, as in beat 3: the doubling the question times. No labels.
  scene: {
    artKey: ART,
    frame: 'ground',
    a11y: "Maya beside one gold coin, and a dashed outline twice as tall: her money now, and what it will be once it doubles.",
    cast: [still('maya', MAYA), still('now-1', stackAt(0, 1)), still('target', stackAt(1, 2))],
  },
};

// Apply rung: the rule, the chain and the takeaway together, on lesson 1's Ana and Ben (lesson 1's challenge asked
// WHO has more; this asks HOW MUCH). 18 years at 8% is TWO doublings, which the toggle never showed as a gap, so the
// answer comes from the chain (twice, then twice again), not from the takeaway's "twice". From the day Ben starts,
// Ana's total is about 4 times his (1.08^18 = 3.996). The wrong options are "2 doublings, so twice" and lesson 1's
// flat line (18 years of $8, $144). The prompt ends "about..." so the options stay short and the prompt fits three
// lines under the full-size picture (fit-estimate, 52pt to spare); the right option is not the longest.
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Ana and Ben each put ${usd(START)} in at ${pct(RATE)} a year. Ana starts ${String(P2_APART)} years sooner. Later, Ana's total is about...`,
  options: [`${String(P2_TIMES)} times Ben's`, "2 times Ben's", `${usd(FLAT_SLIP)} more than Ben's`],
  correct: 0,
  explanation: `At ${pct(RATE)}, ${String(P2_APART)} years is two doublings: twice, then twice again. So Ana's total is about ${String(P2_TIMES)} times Ben's, not 2 times.`,
  explainWhenRight: true,
  // Two people, one coin each: what they put in, nothing about what it becomes.
  scene: {
    artKey: ART,
    frame: 'ground',
    a11y: 'Ana and Ben stand on the orchard ground at night, facing each other, each beside one gold coin.',
    cast: [still('ana', MAYA), still('ana-coin', stackAt(0, 1)), still('ben', at(58, 26)), still('ben-coin', at(49, 45))],
  },
};

// Whole-lesson retrieval, balanced 2 true and 2 false, each explaining itself: chip 2 (1), chip 3 and the takeaway
// (2), the rule's limit against lesson 2's swings (3, investor.gov quiz Q5), the idea card (4). No made-up figures:
// a true/false step carries no Example tag.
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The idea card's picture: the row of five stacks, each twice the one before.
  scene: {
    artKey: ART,
    frame: 'doublings',
    band: CHAIN_BAND,
    a11y: 'Maya beside five gold coin stacks in a row, each twice as tall as the one before.',
  },
  statements: [
    {
      s: 'Each time money doubles, it adds more dollars than the doubling before.',
      a: true,
      explanation: "Each doubling starts from a bigger total. Maya's last doubling added more than the three before it put together.",
    },
    {
      s: 'Starting 9 years later cost Maya only a small part of her total.',
      a: false,
      explanation: 'It cost her the last doubling, the biggest one. Waiting 9 years left her with about half as much.',
    },
    {
      s: 'The rule of 72 is a quick guess. It works best when the percent stays about the same each year.',
      a: true,
      explanation: 'Real growth swings from year to year, as lesson 2 showed. So the rule tells you about how long, not exactly.',
    },
    {
      s: 'Two people put in the same money for the same number of years. They must end with the same total.',
      a: false,
      explanation: "Not if their money grows by a different percent each year. Three things decide the total, and that's one.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF4 to IF7 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on a new percent: 4 is the percent read as years, 68 is 72 minus it.
    question: `Example: money grows ${pct(C1_RATE)} a year, every gain left in. By the rule of 72, about how many years until it doubles?`,
    options: [`About ${String(C1_YEARS)} years`, `About ${String(C1_RATE)} years`, `About ${String(C1_MINUS)} years`],
    correct: 0,
    explanation: `Divide 72 by the percent: ${String(RULE)} ÷ ${String(C1_RATE)} = ${String(C1_YEARS)}. So at ${pct(C1_RATE)} a year, money doubles every ${String(C1_YEARS)} years or so.`,
  },
  {
    // Practice 2 on new numbers: at 6%, 12 years is one doubling (1.06^12 = 2.012). $72 is 12 years of a flat $6.
    question: `Example: two people each put in ${usd(START)} growing ${pct(C2_RATE)} a year. One starts ${String(C2_YEARS)} years sooner. Years later, how do their totals compare?`,
    options: ["The early starter's is about twice", `The early starter's is just ${usd(C2_FLAT)} more`, `They're about the same, ${usd(START)} each`],
    correct: 0,
    explanation: `At ${pct(C2_RATE)}, ${String(C2_YEARS)} years is one doubling (${String(RULE)} ÷ ${String(C2_RATE)} = ${String(C2_YEARS)}). So the early starter's money has doubled once more: about twice as much.`,
  },
  {
    // The idea card, used: with the money and the years the same, the percent is the only one of the three left.
    question: 'Two people put in the same money for the same number of years. One ends with much more. What must have been different?',
    options: ['The percent it grew each year', 'How often they checked their money', 'How much each one put in at first'],
    correct: 0,
    explanation: 'Three things decide the total: how much you put in, the percent it grows each year, and how many years it grows. Only the percent was left.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). None is real: every $ and % figure is a
 * made-up example on a screen tagged "Example" (the story's pill, the toggle's footer, or a question that starts
 * "Example:"). The rule's 72 and the years are not $ or % figures; they are checked by hand in review.md.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    ...new Set([
      ...[START, AFTER_ONE, END, LAST_ADD, WAITED, FLAT_SLIP, C2_FLAT].map(usd),
      ...[RATE, P1_RATE, C1_RATE, C2_RATE].map(pct),
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:3',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '0eec7726', title: 'The Magic of Compound Interest', reviewedAt: '2026-10-21' },
  num: 3,
  title: 'The Magic of Compound Interest',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

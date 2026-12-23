/**
 * Investing Fundamentals lesson 20, "Evaluating Investment Fees", rewritten for the phone as a SHORT lesson
 * ("Help, for a fee"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." And for the whole course (2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is rewritten
 * IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 19 as the app teaches
 * them and plain teen language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says
 * what to do with money, and nobody in the story decides (3.3); no em or en dashes (section 4). Build spec:
 * scratchpad short/if20/spec.md (2026-10-20).
 *
 * HOW IT BUILDS ON LESSONS 19 AND 6. It starts where lesson 19 left Deon, after his Skyhop panic sale, wanting
 * help with his money, and Sid's phone (lesson 19's hype) now shows an advisor's ad: 1% a year. Sriyan asks the
 * one question the lesson is built on, "would 1% be all Deon pays?", because Deon's fund already takes a yearly
 * fee: lesson 6's expense ratio, recalled in one clause and in lesson 6's own fee coin rising out of the fund. The
 * one new idea: what you really pay each year is every fee added up, not just the one a fund lists. The
 * toggle works it on lesson 6's own Deon numbers ($2,000 in a fund at 0.5%, lesson 6's practice 1), then one
 * real SEC example shows what a bigger yearly fee does over 20 years. Lesson 6's why (a fee is a percent of a
 * bigger total, and fee money stops growing) is recalled in a true/false and a challenge reason, never
 * re-taught; lesson 19's "no one can guarantee" in the last true/false.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 25's plan line 3 recalls "low yearly fees"
 * (IF6 and IF20): yearly fees are this lesson's subject. Lesson 6 notes that lesson 20 recalls its expense
 * ratio: it does (story beat 2, toggle state 1). No later lesson cites the 12b-1 fee, the fiduciary, the load
 * or "total cost of ownership" from here (grep), so they are left out (below).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC Office of Investor Education and Assistance, "How Fees and Expenses Affect Your Investment Portfolio"
 *    (Investor Bulletin, July 23, 2025): "a $100,000 investment that grows 4% annually over 20 years ... with an
 *    annual fee of 0.25% ... would be worth approximately $208,000 ... an annual fee of 1.00% ... approximately
 *    $179,000"; "If an investment adviser manages your investment portfolio, they may charge you an ongoing
 *    annual fee based on the value of your portfolio"; fund expenses "are often charged as a percentage of the
 *    fund's assets (the fund's expense ratio)"; "Even if you can't readily identify separate fees, you typically
 *    pay fees. Investing isn't free."; "fees and expenses reduce the amount of money in your investment
 *    portfolio earning a return." WebFetch gets HTTP 403 here; read with curl (scratchpad short/if20/src).
 *    https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect
 *  - SEC, the same bulletin as a PDF: "not only is your investment balance reduced by the fee, but you also lose
 *    any return you would have earned on that fee"; "As the investment portfolio grows over time, so does the
 *    total amount of fees you pay." https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf
 *  - SEC investor.gov, "Mutual Fund and ETF Fees and Expenses" (Investor Bulletin): "the prospectus fee table does
 *    not show other fees you may pay, such as brokerage commissions and other fees to financial intermediaries";
 *    an investor "may pay these as separate investment fees, such as ... fees paid to an adviser based on a
 *    percentage of assets". https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "No one can guarantee that you'll make
 *    money from investments you make." (lesson 19's footer, recalled in true/false 4).
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - Design: CESE 2017 (the worked example effect); IES practice guide "Organizing Instruction and Study" (Rec. 2
 *    worked examples then problems, Rec. 4 concrete then abstract, Rec. 5 quizzing); Fyfe et al. on
 *    concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the 12b-1 fee (a part of the expense ratio, nothing new to pay),
 * the fiduciary and who must put your interest first (the adviser and broker standards are a second big idea),
 * the load (no app lesson teaches it: lesson 7 left it out too), the fund's own trading costs, "total cost of ownership" as a term, $1,000 growing to
 * $10,063 and every compounding sum (lesson 6 taught compound growth backwards), the 92%, Buffett and
 * Morningstar (lessons 6 and 7), the ranking, the uncle scenario and the doubling slider.
 *
 * ONE WORD PER IDEA: "fee" (lesson 6's), "expense ratio" for the fund's own yearly fee (lesson 6's name), "advisor"
 * (glossed by the ad itself: "we'll manage your money"), "on top" for a fee that adds to another, "in all" for
 * the total, "listed" for the fee a fund tells you ahead of time (lesson 6: "A fund tells you its yearly fee").
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. The
 * pictures reuse IF8's Friday frame, IF4's bench, IF6's fee coin and IF19's phone (if20-story.ts), so those
 * lessons' art must stay registered whenever IF20 is.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if20-story.ts (Deon is drawn INTO IF8's `friday` frame at (33, 22); story-motion-pin
 * finds him on its own). The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so
 * nothing meaningful rests there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if20';
const deckId = (screen: number) => `native:investing-fundamentals:20:s${String(screen)}`;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const pct = (n: number) => `${String(n)}%`;
/** A yearly percent fee on an amount, in whole dollars (every example here divides evenly). */
const feeOn = (amount: number, percent: number) => Math.round((amount * percent) / 100);

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The advisor's yearly fee in every example: the ad's 1%. */
const ADV = 1;
/** Deon's fund: lesson 6's practice 1 ("Deon has $2,000 in a fund all year. Its expense ratio is 0.5%"). */
const DEON_MONEY = 2000;
const DEON_FUND = 0.5;
const DEON_FUND_FEE = feeOn(DEON_MONEY, DEON_FUND); // 10
const DEON_ADV_FEE = feeOn(DEON_MONEY, ADV); // 20
const DEON_ALL = DEON_FUND + ADV; // 1.5
const DEON_ALL_FEE = DEON_FUND_FEE + DEON_ADV_FEE; // 30
const DEON_TIMES = DEON_ALL_FEE / DEON_FUND_FEE; // 3
/** Practice 1: Ana's $1,000 in a fund at 0.2%, plus the advisor. */
const ANA_MONEY = 1000;
const ANA_FUND = 0.2;
const ANA_FUND_FEE = feeOn(ANA_MONEY, ANA_FUND); // 2, the "only the listed fee" slip
const ANA_ADV_FEE = feeOn(ANA_MONEY, ADV); // 10, the "advisor replaces it" slip
const ANA_ALL_FEE = ANA_FUND_FEE + ANA_ADV_FEE; // 12, the answer
const ANA_SLIP = ANA_ALL_FEE * 10; // 120, 1.2% read as 12%
/** Practice 2: Mia's fund at 0.1% plus the advisor, against Leo's at 0.6% alone, the same $1,000 each. */
const MIA_FUND = 0.1;
const MIA_ALL = MIA_FUND + ADV; // 1.1, more than Leo's
const LEO_FUND = 0.6;
/** Challenge 1, the same sum with no story names. */
const C1_MONEY = 3000;
const C1_FUND = 0.1;
const C1_FUND_FEE = feeOn(C1_MONEY, C1_FUND); // 3
const C1_ADV_FEE = feeOn(C1_MONEY, ADV); // 30
const C1_ALL_FEE = C1_FUND_FEE + C1_ADV_FEE; // 33, the answer
const C1_SLIP = C1_ALL_FEE * 10; // 330, 1.1% read as 11%

/*
 * THE REAL EXAMPLE (SEC fee bulletin, above): $100,000 growing 4% a year for 20 years ends near $208,000 with a
 * 0.25% yearly fee and near $179,000 with a 1% fee. The SEC's own hypothetical, so the card calls it "a
 * government example", never a person's history. Each year grows, then the fee comes out (lesson 6's method):
 * 100,000 x (1.04 x 0.9975)^20 = 208,400 and 100,000 x (1.04 x 0.99)^20 = 179,200, matching the SEC's figures.
 */
const SEC = { start: 100000, growth: 4, years: 20, low: 0.25, lowEnd: 208000, high: 1, highEnd: 179000 } as const;
const SEC_FEES = 'https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect';

/*
 * THE STAGE. Lesson 19's, unchanged, so a learner who just met them there knows them by side and colour: Sriyan on
 * the LEFT facing right (teal), Sid on the RIGHT facing left (orchid) with his phone, Deon drawn into the Friday
 * frame in the middle, pixel Atlas in the sky. Nobody walks across the stage and no prop crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** IF19's spots: Sriyan, Sid, Sid's phone just outside his hand, Atlas in the sky right of the roof. */
const SRI = at(7, 23);
const SID = at(61, 23);
const PHONE = at(57, 31);
const ATLAS = at(62, 5);
/** Sid walks in from just off stage on the right, his phone 4px ahead on his walk clock (IF19 beat 2). */
const OFF_R = 82;
/** The ad over the roof, its tail toward Sid's phone, 6px clear of Atlas. */
const AD_SKY = at(45, 7);
/** IF19's think bubble over Sriyan's head. */
const THINK = at(11, 13);
/** Floor labels sit at y 46 (rows 46 to 52.5 at 4x), below every foot. */
const FLOOR = 46;
/*
 * On the bench close up (the crate's box is x 8..32, rows 18..35; the bench top is row 36): IF6's fee coin over
 * the crate, the phone standing on the bench with the ad above it, Atlas in the open wall between.
 */
const ATLAS_BENCH = at(36, 5);
const FEE_COIN = at(22, 12);
const FEE_COIN_FROM = at(22, 15);
const BENCH_PHONE = at(58, 30);
const BENCH_AD = at(52, 17);
/** The fee stacks stand on the bench top: 3 coins (rows 30..35), 6 (24..35), and both together, 9 (18..35). */
const FUND_STACK = at(38, 30);
const ADV_STACK = at(52, 24);
const ALL_STACK = at(45, 18);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 starts from lesson 19 (the panic
// sale; Sid's phone, the hype's voice there) and the problem that leaves: Deon wants help. Beat 2 is the
// question the lesson answers, with lesson 6's expense ratio recalled in one clause. Beat 3 sets both fees side
// by side on the bench and turns them into the toggle's question. Nobody decides (3.3).
// SEC fee bulletin: an adviser "may charge you an ongoing annual fee based on the value of your portfolio".
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Help, for a fee',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Help, for a fee',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'friday',
            // "Panic": lesson 19's panic sale. The ad's own words gloss "advisor" (someone paid to manage money).
            // The ad's own words ("1% a year"); what the 1% is of comes in toggle state 2 ("1% of the same $2,000"),
            // since "of it" here takes the beat past its 25-word budget (native-lesson-pin).
            caption: `After his Skyhop panic, Deon wants help. An ad on Sid's phone: an advisor manages your money for ${pct(ADV)} a year.`,
            a11y: "A Friday at Moon Tees. Sid walks up holding his phone, which buzzes, and a white bubble with a percent sign pops up over the roof. Atlas blinks.",
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              // IF19's own walk-in: the phone 4px ahead of Sid on his walk clock, so it rides at his hand.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, SID.y), at: SID, ms: 900 },
              { actor: 'phone', do: 'enter', walk: true, from: at(OFF_R - 4, PHONE.y), at: PHONE, ms: 900 },
              { actor: 'phone', do: 'play', at: PHONE, atMs: 1150, times: 2 },
              { actor: 'ad', do: 'stamp', at: AD_SKY, atMs: 1500 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 2000 },
            ],
          },
          {
            frame: 'friday',
            // Lesson 6's term, recalled by name: "A fund's yearly fee, as a percent of your money in it". Sriyan's
            // question names the belief the lesson fixes (the ad's 1% would be all Deon pays), told as what he
            // asks, never as an instruction (3.3). SEC fee bulletin: "Even if you can't readily identify separate
            // fees, you typically pay fees."
            caption: "Sriyan asks: would 1% be all Deon pays? His fund already takes a yearly fee, lesson 6's expense ratio.",
            a11y: "A thought bubble with a question mark pops over Sriyan as he looks at Deon's little fund box on the counter. The ad stays over the roof.",
            // The pill names the object that is there: IF19's own "His fund" label, in IF19's spot, under IF8's
            // little box (x 48..55). No fee coin here: every spot over the box lies on the white Moon Tees shirt
            // hanging behind it, where a gold coin read as a logo on the shirt (rendered 2026-10-21). Lesson 6's
            // coin rises out of the fund in beat 3's close-up instead.
            labels: [{ id: 'fund', text: 'His fund', at: at(46, FLOOR), tone: 'ink' }],
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              still('phone', PHONE),
              still('ad', AD_SKY),
              { actor: 'think', do: 'stamp', at: THINK, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1100 },
            ],
          },
          {
            frame: 'fund-bench',
            // Lesson 6's fee coin rising out of the fund, beside the ad: the two fees the toggle adds up.
            caption: 'Atlas asks: what would Deon pay in all each year, with both fees added up?',
            a11y: "Deon's fund box up close on the workbench. A small gold coin rises out of it. Beside it, Sid's phone with the percent ad. Atlas hops.",
            labels: [
              { id: 'fund', text: "Fund's fee", at: at(10, FLOOR), tone: 'ink' },
              { id: 'adv', text: "Advisor's fee", at: at(44, FLOOR), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'fee-l', do: 'enter', from: FEE_COIN_FROM, at: FEE_COIN, atMs: 300, ms: 500 },
              { actor: 'phone', do: 'enter', at: BENCH_PHONE, atMs: 900 },
              { actor: 'ad', do: 'stamp', at: BENCH_AD, atMs: 1300 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 1800 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: every fee, added up ───────────────────────────────────────────────────────────── */
// The worked example on lesson 6's own Deon numbers, then the real SEC example, then the idea in one line. Each
// state puts its stacks in with an `enter` after 300ms, so the last state's stacks have faded (ACTOR_EXIT_MS
// 260) before anything appears, from every chip to every other. Stack heights are honest (3 : 6 : 9 coins).
// SEC fee bulletin: an adviser's "ongoing annual fee based on the value of your portfolio"; fund expenses
// "charged as a percentage of the fund's assets (the fund's expense ratio)". SEC "Mutual Fund and ETF Fees and
// Expenses": the fund's fee table "does not show other fees you may pay", such as fees "paid to an adviser".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Adding fees',
  title: 'Every fee, added up',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Deon's fees, added up",
        artKey: ART,
        footer: "Example amounts. A fund's listed fees leave out an advisor's fee (SEC).",
        states: [
          {
            chip: 'His fund',
            frame: 'fund-bench',
            // The caption gives the inputs, the label the dollars: lesson 6 asked exactly this sum ($10).
            caption: `Say Deon has ${usd(DEON_MONEY)} in his fund. Its expense ratio takes ${pct(DEON_FUND)} of it each year.`,
            a11y: "Deon's fund box on the workbench, and beside it a short stack of 3 gold coins: the fund's yearly fee, 10 dollars.",
            labels: [{ id: 'fund', text: `Fund: ${usd(DEON_FUND_FEE)}`, at: at(31, FLOOR), tone: 'ink' }],
            cast: [{ actor: 'fee-fund', do: 'enter', at: FUND_STACK, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Plus advisor',
            frame: 'fund-bench',
            // "On top", and the misconception it rules out ("the fund's fee goes away").
            caption: `The advisor's ${pct(ADV)} of the same ${usd(DEON_MONEY)} comes on top. The fund's fee doesn't go away.`,
            a11y: 'The short stack stays, and a stack twice as tall appears beside it: the advisor\'s yearly fee, 20 dollars, on top of the fund\'s 10.',
            labels: [
              { id: 'fund', text: `Fund: ${usd(DEON_FUND_FEE)}`, at: at(31, FLOOR), tone: 'ink' },
              { id: 'adv', text: `Advisor: ${usd(DEON_ADV_FEE)}`, at: at(45, 39), tone: 'accent' },
            ],
            cast: [still('fee-fund', FUND_STACK), { actor: 'fee-adv', do: 'enter', at: ADV_STACK, atMs: 300, ms: 400 }],
          },
          {
            chip: 'In all',
            frame: 'fund-bench',
            caption: `Together, that's ${pct(DEON_ALL)} a year: ${String(DEON_TIMES)} times what his fund takes by itself.`,
            a11y: 'The two stacks give way to one stack of 9 coins, the two put together: 30 dollars a year in fees.',
            labels: [{ id: 'all', text: `In all: ${usd(DEON_ALL_FEE)}`, at: at(33, FLOOR), tone: 'warn' }],
            cast: [{ actor: 'fee-all', do: 'enter', at: ALL_STACK, atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // SEC fee bulletin (SEC above): the SEC's own hypothetical, so "a government example". The two piles are 7
      // and 6 coins, 208 : 179 (if20-props.ts), the gap a hollow coin.
      title: `A government example: ${pct(SEC.growth)} growth, ${String(SEC.years)} years`,
      body: `${usd(SEC.start)} with a ${pct(SEC.low)} yearly fee grew to about ${usd(SEC.lowEnd)}. With a ${pct(SEC.high)} fee, about ${usd(SEC.highEnd)}.`,
      scene: {
        archetype: 'gap',
        accent: 'green',
        // The SEC glossed in full, so the name is never bare: the learner met "The SEC, a US government agency" in
        // lesson 10's footer, and IF22 and IF25 later use these same words ("that protects investors").
        explain: "From the SEC, a US government agency that protects investors. Same money, same growth: only the yearly fee differed.",
        story: { artKey: ART, still: 'sec-20' },
      },
    },
    {
      kind: 'takeaway',
      // The idea in lesson 6's words ("A fund tells you its yearly fee"): listed is the fund's own fee.
      body: 'What you really pay each year is every fee added up, not just the one your fund lists.',
      scene: {
        archetype: 'fee',
        accent: 'green',
        // Story beat 2's question, made general.
        explain: "Sriyan's question works for any fee: is that all you'd pay?",
        story: { artKey: ART, still: 'all-fees' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Apply rung: the toggle's worked sum faded to new numbers, so copying $30 is not possible. Each wrong option is
// a real slip: the advisor's fee replacing the fund's ($10), only the listed fee ($2), 1.2% read as 12% ($120).
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Ana has ${usd(ANA_MONEY)} in a fund that takes ${pct(ANA_FUND)} a year. She also pays an advisor ${pct(ADV)} a year. What does she pay in all each year?`,
  options: [usd(ANA_ALL_FEE), usd(ANA_ADV_FEE), usd(ANA_FUND_FEE), usd(ANA_SLIP)],
  correct: 0,
  explanation: `${pct(ANA_FUND)} of ${usd(ANA_MONEY)} is ${usd(ANA_FUND_FEE)}, and the advisor's ${pct(ADV)} is ${usd(ANA_ADV_FEE)} more, on top. So ${usd(ANA_ALL_FEE)} a year in all.`,
  explainWhenRight: true,
  // A fund and an advisor's ad, no coins: stacks would show amounts that are not Ana's.
  scene: {
    artKey: ART,
    frame: 'fund-bench',
    band: [12, 44],
    a11y: 'A fund box on the workbench, and beside it a phone with an ad bubble showing a percent sign.',
    cast: [still('phone', BENCH_PHONE), still('ad', BENCH_AD)],
  },
};

// Transfer rung: the listed fee against every fee. The trap is comparing only what each fund lists (Leo's is
// bigger). Same money for both, so "pays more" means the same in dollars and in percent.
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia and Leo have ${usd(ANA_MONEY)} each. Mia's fund takes ${pct(MIA_FUND)} a year, her advisor ${pct(ADV)}. Leo's takes ${pct(LEO_FUND)}, no advisor. Who pays more?`,
  options: ['Mia', 'Leo', 'Neither'],
  correct: 0,
  explanation: `Add up each one. Mia pays ${pct(MIA_FUND)} + ${pct(ADV)} = ${pct(MIA_ALL)} a year, more than Leo's ${pct(LEO_FUND)}, even though her fund lists less.`,
  explainWhenRight: true,
  // Two identical funds, named; nothing shows a fee, which would answer the question.
  scene: {
    artKey: ART,
    frame: 'two-crates',
    a11y: "Two identical fund boxes side by side on the workbench, marked Mia on the left and Leo on the right.",
    labels: [
      { id: 'mia', text: 'Mia', at: at(19, 39), tone: 'accent' },
      { id: 'leo', text: 'Leo', at: at(51, 39), tone: 'ink' },
    ],
  },
};

// Whole-lesson retrieval with lessons 6 and 19 in it, balanced 2 true and 2 false, each explaining itself: on top
// (this lesson), the listed fee (this lesson; SEC "Mutual Fund and ETF Fees and Expenses"), a percent of a bigger
// total (lesson 6; SEC fee bulletin PDF), and no guarantee (lesson 19; SEC "Saving and Investing").
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: Deon's fund with both fee stacks beside it.
  scene: {
    artKey: ART,
    frame: 'all-fees',
    a11y: 'A fund box on the workbench with two stacks of gold coins beside it, a short one and one twice as tall.',
  },
  statements: [
    {
      s: "If you also pay an advisor, your fund's own yearly fee still comes out.",
      a: true,
      explanation: "The advisor's fee comes on top. The fund still takes its expense ratio from the money in it.",
    },
    {
      s: "A fund's listed yearly fee always shows everything you pay to invest.",
      a: false,
      explanation: "It leaves out other fees, like an advisor's. What you really pay is every fee added up.",
    },
    {
      s: `Example: as your money grows, the same ${pct(DEON_ALL)} yearly fee takes more dollars.`,
      a: true,
      explanation: "A percent fee is taken from a bigger total each year, as lesson 6 showed. So it takes more dollars.",
    },
    {
      s: "Paying an advisor means your money can't drop.",
      a: false,
      explanation: "No one can guarantee you'll make money, says the SEC. Prices can still drop, and the advisor's yearly fee still comes out.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ─── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's sum on new numbers. $30 is the advisor replacing the fund's fee, $3 only the listed fee, $330
    // 1.1% read as 11%. $3,000 at 0.1% is lesson 6's challenge 3 again, now with the advisor on top.
    question: `Example: someone has ${usd(C1_MONEY)} in a fund that takes ${pct(C1_FUND)} a year, and pays an advisor ${pct(ADV)} a year. What do they pay in all each year?`,
    options: [usd(C1_ALL_FEE), usd(C1_ADV_FEE), usd(C1_FUND_FEE), usd(C1_SLIP)],
    correct: 0,
    explanation: `${pct(C1_FUND)} of ${usd(C1_MONEY)} is ${usd(C1_FUND_FEE)}, and ${pct(ADV)} is ${usd(C1_ADV_FEE)}. The advisor's fee comes on top of the fund's, so ${usd(C1_ALL_FEE)} a year.`,
  },
  {
    // The idea itself. SEC "Mutual Fund and ETF Fees and Expenses": the fee table "does not show other fees".
    question: "Why can a fund's listed yearly fee be less than what someone pays in all each year?",
    options: ["An advisor's fee isn't part of it", 'It only counts the first year', "It's rounded down on the list", "It can't: the listed fee is all you pay"],
    correct: 0,
    explanation: "A fund lists only its own fee. An advisor's fee comes on top, so what someone pays in all can be more.",
  },
  {
    // The real example with lesson 6's why as its reason. SEC fee bulletin PDF: "you also lose any return you
    // would have earned on that fee". The second option misreads the example (both grew 4% before fees); it names
    // "the 1% one" because a warmup shows this question out of context.
    question: `In a US government example, ${usd(SEC.start)} grew ${pct(SEC.growth)} a year for ${String(SEC.years)} years. A ${pct(SEC.high)} yearly fee left less money than a ${pct(SEC.low)} fee. Why?`,
    options: [
      'The bigger fee took more, and that money stopped growing',
      `The ${pct(SEC.high)} one grew less than ${pct(SEC.growth)} before fees`,
      'Its fee was only taken once, at the very start of the 20 years',
      'Fees are only taken in years when prices drop',
    ],
    correct: 0,
    explanation: 'Both grew the same each year. The bigger fee took more each year, and money paid as a fee stopped growing, so the gap kept widening.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The real ones are the SEC's 20-year
 * example (the idea card and challenge 3). Every other figure is a made-up example on a screen tagged "Example"
 * (the story's pill, the toggle's footer, or a question that starts "Example:"). 1% is both the SEC's bigger fee
 * and the ad's made-up one, listed once as real.
 */
export const figures: NativeFigures = {
  real: [
    { figure: usd(SEC.start), source: SEC_FEES },
    { figure: pct(SEC.growth), source: SEC_FEES },
    { figure: pct(SEC.low), source: SEC_FEES },
    { figure: usd(SEC.lowEnd), source: SEC_FEES },
    { figure: pct(SEC.high), source: SEC_FEES },
    { figure: usd(SEC.highEnd), source: SEC_FEES },
  ],
  examples: [
    // Deon: $2,000, 0.5%, $10, $20, 1.5%, $30 (the advisor's 1% is listed above).
    usd(DEON_MONEY),
    pct(DEON_FUND),
    usd(DEON_FUND_FEE),
    usd(DEON_ADV_FEE),
    pct(DEON_ALL),
    usd(DEON_ALL_FEE),
    // Ana: $1,000, 0.2%, $12, $2, $120 ($10 is listed above). Mia and Leo: 0.1%, 1.1%, 0.6% (and Ana's $1,000).
    usd(ANA_MONEY),
    pct(ANA_FUND),
    usd(ANA_ALL_FEE),
    usd(ANA_FUND_FEE),
    usd(ANA_SLIP),
    pct(MIA_FUND),
    pct(MIA_ALL),
    pct(LEO_FUND),
    // Challenge 1: $3,000, $33, $3, $330 ($30 and 0.1% are listed above).
    usd(C1_MONEY),
    usd(C1_ALL_FEE),
    usd(C1_FUND_FEE),
    usd(C1_SLIP),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:20',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '4da89704', title: 'The Small Fee That Cost $29,000', reviewedAt: '2026-12-23' },
  num: 20,
  title: 'The Small Fee That Cost $29,000',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

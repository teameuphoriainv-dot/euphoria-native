/**
 * Investing Fundamentals lesson 2, "Risk vs. Reward": app-only build-up fixes (fixes/types.ts says why
 * they live in their own module). Audit: scratchpad audit/if-progression.md, section IF2.
 *
 * WHAT WAS BROKEN. As the phone showed it, lesson 2 leaned on five ideas the course teaches later
 * (diversification IF5, index funds and the S&P 500 IF6, stock/bond mixes IF4, bear markets IF16) and
 * one it never teaches (Treasury bills); it opened on undefined jargon with no bridge from lesson 1; its
 * vocab quiz echoed each definition ("Which term means: ..."); and three questions asked facts that only
 * lived in the tapReveal the practice cap cuts (the 5.5-year recovery, missing the 10 best days). The
 * audit's systemic finding 12 offers two ways out, rewrite IF2 to use only IF1 ideas or move it; these
 * fixes take the first.
 *
 * WHAT IT ASSUMES. Only lesson 1 (src/lib/native-lessons/if1.ts): inflation, a stock is a piece of a
 * company whose worth goes up or down (even to $0), a bond is a loan paid back on a set date plus extra,
 * return, compound growth, and insured bank saving versus investing ("investing can grow more than
 * saving, but it can also lose money"). Lesson 1's own words are kept for those ideas.
 *
 * SOURCES. No fact here is new to the course: every figure is this lesson's own authored content, read
 * from the raw synced steps (courseIndex.ts, investing-fundamentals 2): the hook (27 drops since 1928,
 * all recovered), the teaching slide (stocks lose money about 26% of single years, 6% of 10-year and 0%
 * of 20-year periods; savings risk almost nothing but can lose to inflation; the savings, bonds, stocks
 * spectrum), the graph step (a 40/60 mix lost about 20% in 2008 and a 90/10 mix 45%; the conservative
 * mix has smaller drops and lower growth; the aggressive one ended with more over 30 years; the
 * $100,000 to $55,000 drawdown example) and the vocab step (the 3% vs 10% risk premium example).
 * Made-up numbers are labelled "Example" (CONSTITUTION 3.1). Nothing says what the learner should do
 * with money (3.3): every question is about a named person or a fact, never "you should".
 */
import type { LessonFixes } from './types';

const KEY = 'investing-fundamentals:2';
const ACCENT = 'green';

export const fixes: LessonFixes = {
  key: KEY,
  summary:
    'IF2 leaned on IF4 to IF16 ideas (diversification, index funds, S&P 500, 60/40, bear markets, Treasury bills), opened with no bridge from lesson 1 and matched definitions in its vocab quiz; now it recalls saving vs investing, teaches risk, time and the stock/bond mix in plain words, and asks only that.',

  decks: {
    /*
     * Screen 2. The derived deck opened cold ("Savings accounts risk almost nothing but lose to
     * inflation"), defined volatility as "a statistical measure", called the 1/10/20-year odds "the same
     * S&P 500" (not defined until IF6) and showed a "Diversified 60/40 in 2008" chart (IF4 and IF5). The
     * rewrite opens on lesson 1's last idea in its own words, names what is new, then teaches risk as
     * the authored spectrum (savings, bonds, stocks), volatility in plain words, and the odds chart
     * scoped to big US stocks AS A GROUP: lesson 1 taught that one company's stock can drop to $0, and an
     * unscoped "stocks never lost over 20 years" contradicts it. The 60/40 chart is left out (it teaches
     * diversification, IF5's topic, and nothing on the phone asks it any more).
     */
    [`${KEY}:1:b72707cd`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'The fundamentals',
      title: 'The risk-return tradeoff',
      cards: [
        {
          kind: 'idea',
          // The recall: BOTH halves of IF1's saving-vs-investing idea, in visible text. Savings falling
          // behind rising prices (IF1 statement 3, "Savings can grow slower than prices rise") has to be on
          // the card, not only in the art's explain line: true/false statement 3 and challenge c3 grade on it,
          // and every other screen here says insured savings don't drop.
          title: 'Remember saving vs investing?',
          body: 'Saving is protected, but can fall behind rising prices. Investing can grow more, or lose.',
          // IF1's takeaway card used this still, so the picture is the one the learner last saw it on. The
          // fallback is 'shield' (insured savings), not 'tradeoff': card 2 wears that, and the deck audit
          // fails a deck that shows the same art on two cards.
          scene: {
            archetype: 'shield',
            accent: ACCENT,
            // What is new today, said concretely (was "Today: why, and how time helps").
            explain: 'Today: why investing can drop more, and how waiting longer helps.',
            story: { artKey: 'if1', still: 'orchard-moon' },
          },
        },
        {
          kind: 'idea',
          title: 'The risk-return tradeoff',
          // The authored spectrum (savings, bonds, ... stocks, "safe, low return" to "risky, high return"),
          // which the dragSort and the stock/bond mix deck build on.
          body: 'What can grow more can also drop more. Savings move least, bonds more, stocks most.',
          scene: { archetype: 'tradeoff', accent: ACCENT, explain: 'Risk here means how much your money could drop, or fall behind rising prices.' },
        },
        {
          kind: 'term',
          term: 'Volatility',
          // Was "a statistical measure of how much an investment's price fluctuates": two undefined words.
          plain: "How much something's worth swings up and down. Stocks have higher volatility than savings.",
          scene: { archetype: 'swing', accent: ACCENT, explain: 'High volatility means bigger swings, both up and down.' },
        },
        {
          kind: 'chart',
          title: 'Chance big US stocks lost money',
          visual: {
            type: 'comparison',
            title: 'Chance big US stocks lost money',
            rows: [
              { label: 'Kept for 1 year', value: '~26%', percent: 26, explain: 'About 1 year in 4 ended lower than it started.' },
              { label: 'Kept for 10 years', value: '~6%', percent: 6, explain: 'The same stocks, kept longer, lost money far less often.' },
              { label: 'Kept for 20 years', value: '0%', percent: 0, explain: 'No 20-year stretch in US history ended with a loss.' },
            ],
            // The scope that keeps this true next to lesson 1 (a single stock can drop to $0).
            footer: "Big US stocks as a group. One company's stock can still drop to $0.",
            sentiment: 'positive',
          },
        },
        {
          kind: 'takeaway',
          body: 'Same stocks in every row. Only the wait changed, and longer waits lost money less often.',
          scene: { archetype: 'patience', overlay: 'check', accent: ACCENT },
        },
      ],
    },

    /*
     * Screen 4. The derived deck defined asset allocation as "the percentage of your portfolio dedicated
     * to each asset class" (three undefined words), said "smaller drawdowns" two screens before drawdown
     * is taught, and its guess card offered 50% / 100% / 200% for "a ? stock portfolio" (200% is
     * impossible, so a coin flip). The rewrite teaches the split in lesson 1's nouns (stocks, bonds,
     * savings) and moves the guess to the authored 2008 figures, where the learner can REASON the answer
     * from the card before it: more stocks, bigger drop. The wrong options are "less" and "the same".
     */
    [`${KEY}:3:6a795fdd`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Risk in action',
      title: 'Mixing stocks and bonds',
      cards: [
        {
          kind: 'term',
          term: 'Asset allocation',
          plain: 'How you split your money between stocks, bonds and savings. Example: half stocks, half bonds.',
          scene: { archetype: 'split', accent: ACCENT },
        },
        {
          kind: 'idea',
          title: 'More stocks, bigger swings',
          body: 'More bonds: smaller drops, less growth. More stocks: bigger drops, more growth over time.',
          scene: { archetype: 'tradeoff', accent: ACCENT, explain: 'The mix decides how big the swings are.' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'guess',
            prompt: 'Guess the missing number',
            // "The 2008 crash" up front: a 13 year old does not know 2008 was a crash, and the original
            // "in the same crash" came after the figure it was meant to frame. 90/10 is the authored mix.
            // "In that crash", not "that year": the authored 20% and 45% are falls over the whole 2008
            // financial crisis (late 2007 to early 2009). In calendar 2008 alone the drops were smaller.
            masked: 'In the 2008 crash, a mix of 40% stocks and 60% bonds fell about 20%. A mix of 90% stocks and 10% bonds fell about   ?   in that crash.',
            answer: '45%',
            options: ['10%', '20%', '45%'],
            full: 'In the 2008 crash, a mix of 40% stocks and 60% bonds fell about 20%. A mix of 90% stocks and 10% bonds fell about 45% in that crash.',
            scene: { archetype: 'swing', accent: ACCENT },
          },
        },
        {
          kind: 'takeaway',
          body: 'In a crash, more stocks meant bigger drops. Over long waits, it meant more growth.',
          // 'patience' (rewarded for waiting), not a second 'tradeoff' on this deck (card 2 has it).
          scene: { archetype: 'patience', overlay: 'check', accent: ACCENT },
        },
      ],
    },
  },

  questions: {
    /*
     * Screen 1. The phone's shortened fact read "...27 separate bear markets. They were the ones who
     * sold.", a pronoun with nothing to point at, about two words (S&P 500, bear market) the course
     * defines in IF6 and IF16. Same authored figures, plain words; the outcome no longer promises to
     * "judge how much risk fits your own time horizon" (3.3).
     */
    [`${KEY}:0`]: {
      fingerprint: '16b87bcf',
      why: 'D: the shortened fact dangled ("They were the ones who sold") and used S&P 500 and bear market, taught in IF6 and IF16.',
      patch: {
        fact: 'Since 1928, big US stocks have had 27 big drops, and climbed back from all 27. So are stocks risky? It depends on how long you can wait.',
        outcome: "You'll see why what can grow more can also drop more, and how time changes the odds.",
        visualDescription: 'Big US stocks have had 27 big drops since 1928 and climbed back from every one.',
        visual: {
          type: 'metric',
          title: 'Big US stocks since 1928',
          value: '27 / 27',
          detail: 'Big drops that later climbed back',
          footer: 'Higher risk has meant higher long-term reward',
          sentiment: 'positive',
          sprite: 'bull',
        },
      },
    },

    /*
     * Screen 3. Asked why a single tech stock fell 75% while "a diversified index fund" fell 30%:
     * diversification is IF5 and index funds IF6, and the right option was the only long one with the
     * answer's words ("spread risk"). Now it applies the chart just shown to a new pair of people.
     */
    [`${KEY}:2`]: {
      fingerprint: '75d16538',
      why: 'A, D: tested diversification and index funds (IF5, IF6), right option the longest; now applies the 1 vs 20 year odds just taught.',
      patch: {
        question: 'Jo and Sam buy the same big US stocks. Jo sells after 1 year, Sam after 20 years. Based on the past, who was more likely to lose money?',
        options: ['Jo, who kept them 1 year', 'Sam, who kept them 20 years', 'Both the same, they own the same stocks', "Neither, stocks can't lose money"],
        correct: 0,
        explanationCorrect: 'Right. Over 1 year, big US stocks ended lower about 1 time in 4. No 20-year stretch did.',
        explanationWrong: "It's Jo. Over 1 year, big US stocks ended lower about 1 time in 4, but no 20-year stretch did.",
      },
    },

    /*
     * Screen 5. Every vocab question was "Which term means: <the definition shown seconds earlier>",
     * phrase matching, and the definitions used untaught jargon (statistical measure, standard deviation
     * of returns, risk-free rate, Treasury bills, peak-to-trough). Beta and standard deviation are cut:
     * no IF lesson uses either again, and they took two of the four questions while volatility and time
     * horizon, the lesson's own ideas, were never asked. With four terms all four are asked, each as a
     * situation (VocabTerm.ask) that never names its term and never repeats its own definition or
     * example (risk premium's ask once echoed "extra pay for bigger drops", the sentence it then showed).
     * The people in the asks have names the practice screens do not use, so "Mia" on screen 8 is not
     * the "Mia" whose stocks fell here.
     */
    [`${KEY}:4`]: {
      fingerprint: 'de53ae36',
      why: 'A, B: vocab asked "Which term means: <definition>" in jargon; plain definitions, situation asks, unused beta and standard deviation cut.',
      patch: {
        terms: [
          {
            term: 'Volatility',
            definition: "How much something's worth swings up and down over time. Bigger swings mean higher volatility.",
            example: 'Example: a stock that jumps 30% one year and falls 30% the next has high volatility.',
            sentence: 'Volatility is about the size of the swings, not where the worth ends up.',
            ask: "Which word fits? One stock's worth barely moves all year. Another's jumps up and down every week.",
          },
          {
            term: 'Time horizon',
            definition: 'How long you plan to keep your money invested before you need to use it.',
            example: 'Example: Jade is 15 and saving for a car at 18. Her time horizon is 3 years.',
            sentence: 'A longer time horizon gives your money more time to climb back after a drop.',
            // One person and one length of time, like IF1's asks; not the example's car-in-3-years.
            ask: "Which word fits? Rosa invests money she won't touch until she retires, 40 years from now.",
          },
          {
            term: 'Drawdown',
            // "As a percent of the highest": the slider on screen 9 divides by the top, not the bottom.
            definition: "How far something's worth falls from its highest point to its lowest, as a percent of the highest.",
            // The authored $100,000 to $55,000 example, scaled down; 45% is also the 2008 figure on screen 4.
            example: 'Example: money worth $100 at its highest falls to $55. That is a 45% drawdown.',
            sentence: 'Drawdown measures the fall from the top, even if the worth climbs back later.',
            // "That 20% drop is a...": names one fall, so volatility (the size of swings over time) does not fit.
            ask: "Which word fits? Omar's stocks hit $500, their highest ever, then fell to $400. That 20% drop is a...",
          },
          {
            term: 'Risk premium',
            // "Expect, but aren't promised": true/false statement 2 and challenge 3 rest on it, and lesson 1
            // taught that nothing protects an investment from losses.
            definition: "The extra return people expect, but aren't promised, for taking more risk instead of a very safe choice.",
            // The authored 3% / 10% example with "Treasury bills" (never taught) as insured bank savings.
            // Stocks "grow", not "pay": IF1 taught a stock as a piece whose worth goes up or down.
            example: 'Example: say bank savings pay 3% a year and stocks grow 10% a year on average. The extra 7% is the risk premium.',
            sentence: "It's the extra pay for living with bigger drops, and it's expected, not promised.",
            // A new situation with its own numbers (labelled Example, CONSTITUTION 3.1), not the definition.
            ask: 'Which word fits? Example: a very safe choice pays 2% a year. A riskier one is expected to pay 6%. That extra 4% is the...',
          },
        ],
      },
    },

    /*
     * Screen 6. "A 90/10 vs a 40/60 portfolio in 2008, who had more five years later?" needed stock/bond
     * mixes (IF4) and the 2013 recovery, which the phone never shows, and the right option was the
     * longest. Now it compares two people with the mix just taught, and every option is the same length.
     */
    [`${KEY}:6`]: {
      fingerprint: '7301dc15',
      why: 'A, D: needed IF4 mixes and an untaught 2013 recovery, right option longest; now compares a stock-heavy and a bond-heavy mix over 30 years.',
      patch: {
        question: "Ava's money is mostly in stocks. Ben's is mostly in bonds. Both leave it for 30 years. Based on the past, what is most likely?",
        options: [
          'Ava sees bigger drops along the way, but ends with more',
          'Ben sees bigger drops along the way, but ends with more',
          'Both see the same drops and end with the same',
          'Ava sees no drops, since 30 years is a long wait',
        ],
        correct: 0,
        explanation: "That's the risk-return tradeoff: more stocks meant bigger drops along the way, but more growth over long waits.",
      },
    },

    /*
     * Screen 7. Sorted Treasury bills, investment-grade corporate bonds, an S&P 500 index fund, Tesla,
     * Bitcoin and leveraged options (IF17), none taught by lesson 2, and the parentheses did the sorting.
     * Now it sorts what lessons 1 and 2 taught: insured savings, bonds, a half and half mix, stocks.
     * By swings in worth (screen 2's volatility), not "drop when stocks have a bad year": in many bad
     * stock years bonds rose (2008), so that order was not true year by year. In general it is.
     */
    [`${KEY}:8`]: {
      fingerprint: 'ce892efb',
      why: 'A, D: sorted six untaught assets (Treasury bills, crypto, leveraged options); now sorts savings, bonds, a mix and stocks by size of swings.',
      patch: {
        prompt: 'Order from smallest to biggest swings in worth:',
        items: ['Money in an insured bank', 'Money all in bonds', 'Half in stocks, half in bonds', 'Money all in stocks'],
      },
    },

    /*
     * Screen 8. "Which balances risk and reward most for a 30-year time horizon?" offered a "diversified
     * stock index" (untaught) as the obvious middle option, the longest, and repeated the long-wait idea
     * the quiz just asked. Now it asks the harder half of the lesson, a SHORT time horizon, about a named
     * person (not "you", 3.3), so the learner has to use the 1-year row, not the 20-year one.
     */
    [`${KEY}:9`]: {
      fingerprint: 'adc72e28',
      why: 'A, D: "diversified stock index" untaught and the right choice the obvious long one; now applies the 1-year odds to money needed in 1 year.',
      patch: {
        situation: 'Mia will need her money in 1 year for a school trip. Which choice had the smallest chance of being worth less by then?',
        choices: [
          {
            label: 'Keep it in an insured bank account',
            outcome: "Right. Insured savings don't drop, and 1 year is too short to wait out a drop in stocks.",
            correct: true,
          },
          {
            label: 'Put it all in stocks, they grow the most',
            outcome: 'Over 1 year, big US stocks ended lower about 1 time in 4. A 1-year wait leaves no time to climb back.',
            correct: false,
          },
          {
            label: "Put it all in one company's stock",
            outcome: "One company's stock can drop a lot in a year, even to $0, and 1 year leaves no time to climb back.",
            correct: false,
          },
        ],
      },
    },

    /*
     * Screen 9. Asked the "WORST total return" of the S&P 500 over 20 years (6%), a figure the phone
     * never shows, and "total" read as either per year or in all (the old IF23 said +6.4% a year). Now it applies
     * the drawdown definition to new numbers. Range 10 to 60 (so the slider does not open on 25: it
     * starts at the midpoint, 35). The 15% grading band stays 17.5 to 32.5, so the start value and the
     * two common slips, $50 read as 50% and $50 divided by $150 (33%), are all marked wrong.
     */
    [`${KEY}:10`]: {
      fingerprint: '1f6b829d',
      why: 'D: asked an untaught "worst 20-year total return" (6%), total vs per year ambiguous; now applies the drawdown definition to new numbers.',
      patch: {
        question: "Leo's stocks were worth $200 at their highest, then fell to $150. What was the drawdown?",
        min: 10,
        max: 60,
        correct: 25,
        unit: '%',
        explanation: 'It fell $50 from the top. $50 out of $200 is a quarter, so the drawdown is 25%.',
      },
    },

    /*
     * Screen 10. Statement 2 ("missing the 10 best trading days cuts your return by more than half") was
     * only in the tapReveal the practice cap cuts; statement 1 named the S&P 500 and "rolling" periods;
     * statement 5 said a 25-year-old "should" take more risk (3.3). Now every statement is something
     * this lesson or lesson 1 taught (the same 2 true and 3 false), each with its one-line reason. Not
     * the 20-year row again (screen 3 just asked it) and not "40 years is more time than 3" (true by
     * arithmetic, so a giveaway): the two true ones recall the opening fact and compare the 10-year row
     * with the 1-year row, the one row no other question uses.
     */
    [`${KEY}:11`]: {
      fingerprint: '41c23bca',
      why: 'A: statement 2 (missing the 10 best days) lived only in a cut tapReveal, statement 5 was advice; now all five recall what was taught.',
      patch: {
        statements: [
          { s: 'Big US stocks as a group have climbed back from every big drop since 1928.', a: true, explanation: 'All 27 big drops since 1928 later climbed back, which is why having time to wait matters.' },
          { s: 'Stocks are promised to grow more than bank savings.', a: false, explanation: 'Stocks have grown more on average, as extra pay for bigger drops, but nobody promises it.' },
          { s: 'Money in an insured savings account has no risk at all.', a: false, explanation: "Insured savings won't drop, but prices may rise faster than they grow, so they can buy less." },
          { s: 'Higher volatility is always bad for investors.', a: false, explanation: "Bigger swings have come with more growth over long waits. That's the risk-return tradeoff." },
          { s: 'Kept for 10 years, big US stocks lost money less often than when kept for 1 year.', a: true, explanation: 'About 6% of 10-year stretches ended lower, compared with about 26% of single years.' },
        ],
      },
    },
  },

  /*
   * The mastery round asks c0 to c3; c4 is recalled only in later warmups. All five are recalled out of
   * context in IF3 to IF6 warmups, so each states its own setup.
   */
  challenge: {
    // Asked the "highest total return" among 80/20, 50/50, savings and bonds, while the lesson's own
    // most-growth answer (more stocks) was not offered, and the mixes are IF4. A first rewrite asked
    // "90% or 40% stocks, which grew more over 30 years?", which is screen 6 again (C). Now it applies
    // the split (asset allocation, screen 4) to new money and asks BOTH halves of the tradeoff, so each
    // wrong option gets exactly one half wrong. Authored: "A conservative portfolio experiences smaller
    // drawdowns during crashes but lower overall growth" (interactiveGraph, step 3).
    [`${KEY}:c0`]: {
      fingerprint: 'af0965bd',
      why: 'A, D: compared IF4 stock/bond mixes and left out the lesson\'s own answer; now applies a 70/30 split against half and half, both halves of the tradeoff.',
      patch: {
        question: 'Example: Kim puts $700 of her $1,000 in stocks and $300 in bonds. Based on the past, how does that compare with half stocks, half bonds?',
        options: [
          'Bigger drops in a crash, more growth over long waits',
          'Smaller drops in a crash, more growth over long waits',
          'Bigger drops in a crash, less growth over long waits',
          'The same drops, and the same growth',
        ],
        correct: 0,
        explanation: 'Kim has 70% in stocks, more than half. More stocks has meant bigger drops in a crash, but more growth over long waits.',
      },
    },
    // Asked the 5.5-year 2008 recovery, which lived only in the cut tapReveal. Now it tests volatility,
    // and that bigger swings are not a promise of more growth. Two options name volatility, so the right
    // one is not picked for being the only one with the lesson's word in it.
    [`${KEY}:c1`]: {
      fingerprint: '4bdd179a',
      why: 'A: the 5.5-year recovery was only in a cut tapReveal; now tests what volatility does and does not tell you.',
      patch: {
        question: 'Example: Stock A often rises or falls 30% in a year. Stock B rarely moves more than 5%. Which is true?',
        options: ['A has higher volatility than B', 'B has higher volatility than A', 'A is sure to end up worth more', 'B can never lose any money'],
        correct: 0,
        // "Any stock can lose": IF1, a stock's worth can drop, even to $0.
        explanation: 'A swings more, so it has higher volatility. Bigger swings promise nothing, and any stock can lose money.',
      },
    },
    // "What is the equity risk premium?" restated the vocab definition, with "equity" (IF4) and Treasury
    // bills (never taught). A first rewrite asked why stocks pay more, answered by the vocab sentence word
    // for word (B). Now it applies the idea to new numbers (labelled Example) and asks the half people
    // miss, that it is expected, not promised; each wrong option gets the subtraction or the promise wrong.
    [`${KEY}:c2`]: {
      fingerprint: 'e76d07d3',
      why: 'A, B: restated the risk premium definition with untaught "equity" and Treasury bills; now works out a premium and whether it is promised.',
      patch: {
        question: 'Example: a very safe choice pays 3% a year. A riskier one is expected to pay 8% a year. What is the risk premium, and is it promised?',
        options: ['5%, and it is not promised', '5%, and it is promised', '8%, and it is not promised', '11%, and it is promised'],
        correct: 0,
        explanation: "The risk premium is the extra: 8% minus 3% is 5%. It's expected as pay for more risk, but never promised.",
      },
    },
    // A good lesson 1 build, kept, but in plain words: "erodes purchasing power" and "~3% real value per
    // year" became lesson 1's "buys less", the 3% is labelled Example (3.1), and the stolen-cash option,
    // arguably also true, became lesson 1's own misconception (the bill shrinks) as a distractor.
    [`${KEY}:c3`]: {
      fingerprint: 'c6418ad9',
      why: 'D: jargon ("erodes purchasing power", "real value"), an unlabelled ~3%, and a second defensible option (cash can be stolen).',
      patch: {
        question: 'Why can keeping all your money in cash be risky over 30 years?',
        options: ['The amount of cash shrinks a little each year', 'Prices tend to rise, so the same cash buys less', 'Banks often fail, so savings are not protected', 'Cash earns so much interest that taxes eat it'],
        correct: 1,
        // The authored explanation's figure ($100,000 worth about $41,000 after 30 years at 3%), scaled
        // down and labelled Example: 100 / 1.03^30 = 41.2.
        explanation: 'The cash keeps the same number, but prices tend to rise, so it buys less. Example: if prices rise 3% a year, after 30 years $100 buys only what about $41 buys today.',
      },
    },
    // Warmup only. "Missing the 10 best trading days" was never on the phone. A first rewrite asked
    // "40 years or 2, whose money has more time?", true by arithmetic (D). Now the same drop hits two
    // people with different time horizons, and the learner has to see who cannot wait for it to climb back.
    [`${KEY}:c4`]: {
      fingerprint: '55ef6fc3',
      why: 'A: "missing the 10 best days" was never taught on the phone; now applies the time horizon to one drop that hits two people.',
      patch: {
        question: 'Example: Ana and Ben own the same big US stocks, and both just dropped 30%. Ana needs her money next month, Ben in 20 years. Who is more likely to have to sell while it is still down?',
        options: ['Ana, who needs it next month', 'Ben, who needs it in 20 years', "Both the same, it's the same drop", 'Neither, drops climb back in a week'],
        correct: 0,
        // The 20-year row of screen 2's chart, so the reason is one the lesson showed.
        explanation: "Ana's short time horizon leaves no time for the drop to climb back, while no 20-year stretch of big US stocks has ended with a loss.",
      },
    },
  },
};

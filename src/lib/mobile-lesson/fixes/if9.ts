/**
 * Investing Fundamentals lesson 9, "Building Your First Portfolio": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE AUDIT FOUND (2026-10-15 progression audit, IF9). The lesson leaned on lessons 2 to 8 without
 * saying what each one gave it ("Lessons 4, 5, 6 and 8 lead here." was the whole bridge), re-taught
 * asset allocation, drawdown, rebalancing and target-date funds from scratch, and drove four questions
 * (and two in IF24) with the "110 minus age" rule, which no card on the phone ever showed: it lived only
 * in a tapReveal the practice cap cuts. Priya's quiz needed a 70/30 split the lesson never taught, the
 * vocab quiz echoed each definition, and the challenge re-asked the hook's number and the same rebalance.
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling asset allocation and index funds, then teaches only what
 * is new: the 3-fund portfolio, the 110 minus age rule of thumb (folded in from the cut tapReveal, step 7)
 * and why age moves the mix (time horizon, recalled). Deck 2 recalls drawdown in a line and spends its
 * cards on comparing mixes and on why a drifted mix needs rebalancing. The vocab keeps the three words
 * that are new here. The questions climb: apply the rule (screen 3), build a 3-fund mix from it (6), order
 * the steps (7), rebalance a 3-fund mix (8), follow the mix over time (9), match the parts (10); the
 * challenge asks what explains returns, which fund completes the set, when the age rule does not fit,
 * and why rebalancing lowers risk.
 *
 * FACTS. No fact here is new to the course: every figure is the lesson's own authored one (the 1986
 * study's 90%, the 4,000 / 8,000 / 10,000 holdings, over 50 years about 10.2% and 8.7% a year with
 * worst drawdowns of 51% (the 2008 crisis, 2007 to 2009) and 29%, the US at about 60% of world stock
 * value, the 110 minus age rule from step 7), and every recalled idea
 * is the earlier lesson's (IF2 asset allocation, drawdown, time horizon; IF4 bonds often holding up when
 * stocks crash; IF5 owning many companies; IF6 index funds; IF7 target-date funds; IF8 automatic buying). Made-up
 * people and mixes are labelled Example or are plainly hypothetical (CONSTITUTION 3.1). The rule is
 * taught as one rough guide some people use, never as what the learner should do (3.3).
 *
 * Relative imports so the pins load it under plain node.
 */
import type { LessonFixes } from './types';

const K = 'investing-fundamentals:9';

export const fixes: LessonFixes = {
  key: K,
  summary:
    'IF9 recalled nothing but lesson numbers, re-taught four earlier ideas, and asked the 110 minus age rule four times without ever teaching it; decks now recall and go further, the rule is taught before it is asked, and the questions climb from applying it to comparing.',

  decks: {
    /*
     * Deck 1 (screen 2). DEFECTS: its opening term card re-defined asset allocation from scratch (IF2
     * taught it), its idea card was the bare pointer "Lessons 4, 5, 6 and 8 lead here.", its second pie
     * repeated the hook's pie, and nothing on it taught the 110 minus age rule that screen 3 asks
     * straight after. Now: one recall card (asset allocation and index funds, by idea, with what is new
     * today), the 3-fund portfolio, the authored fund chart without fund tickers (never taught), the
     * rule from the cut tapReveal (step 7), and why age changes the mix (IF2's time horizon).
     */
    [`${K}:1:13426190`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Your first portfolio',
      title: 'Three funds, one plan',
      cards: [
        {
          kind: 'idea',
          title: 'Today: build your first portfolio',
          // "Portfolio" was used from IF2 on and never defined, so it is said here first. The recall is in the
          // course's own words: IF2 named the mix "asset allocation", IF6 taught index funds.
          body: 'A portfolio is all you invest in. Recall: its stock and bond mix is its asset allocation.',
          scene: {
            archetype: 'split',
            accent: 'green',
            explain: 'Today you build one from index funds. Recall: one index fund can hold a whole market.',
          },
        },
        {
          kind: 'term',
          term: '3-fund portfolio',
          // The authored definition (vocab, step 4) in plain words.
          plain: 'A whole portfolio in three index funds: US stocks, stocks from other countries, and US bonds.',
          scene: {
            archetype: 'spread',
            accent: 'green',
            overlay: 'question',
            explain: 'Three funds, but together they hold over 22,000 companies and bonds.',
          },
        },
        {
          kind: 'chart',
          title: 'Example: a 3-fund mix',
          // The authored flow chart (step 1). Fund tickers (VTSAX, VXUS, BND) are dropped: never taught, and
          // naming products reads as a pick (CONSTITUTION 3.3). Its 2008 figures are dropped too: they
          // disagreed with IF4's 2008 numbers (-37% here, -38.5% there) and nothing here asks them.
          visual: {
            type: 'flow',
            title: 'Example: a 3-fund mix',
            nodes: [
              {
                label: 'US stocks, 60%',
                value: 'About 4,000 US companies',
                sprite: 'stock-ticker',
                explain: 'One index fund holds them all. If one company fails, you barely notice.',
              },
              {
                label: 'Stocks from other countries, 30%',
                value: 'About 8,000 companies outside the US',
                sprite: 'globe',
                // IF5 taught spreading over many companies; countries are the step further, new here. The 60% figure is the hook's own.
                explain: 'Spreading out one step further: many countries, not just many companies. The US is only about 60% of world stock value.',
              },
              {
                label: 'US bonds, 10%',
                value: 'About 10,000 bonds',
                sprite: 'shield',
                // IF1: a bond is a loan. IF4: bonds often held up when stocks crashed.
                explain: 'Loans, not pieces of companies. Bonds often hold up when stocks fall, which steadies the mix.',
              },
            ],
            footer: 'Example percents. 3 funds, over 22,000 companies and bonds.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'idea',
          title: 'A rough guide for the mix',
          // Folded in from the tapReveal the practice cap cuts (step 7: "Subtract your age from 110 to get your
          // stock allocation. A 20-year-old: 90% stocks."). Screens 3, 6 and 9 and challenge 3 use it.
          // Said as a rule some people use, not to "your age", so the visible line is not an instruction (3.3).
          body: 'A rule of thumb some people use: 110 minus age is the percent in stocks, the rest bonds.',
          scene: {
            archetype: 'rulebook',
            accent: 'green',
            explain: 'Example: at 20, that is 90% stocks and 10% bonds. It is a rough guide, not a must.',
          },
        },
        {
          kind: 'idea',
          title: 'Why age changes the mix',
          // IF2's time horizon, recalled by its own name, carries the rule's reason. "Often": age stands in for
          // time horizon only when the money is for later in life.
          body: 'Young people often have a longer time horizon: more years to wait out a drop in stocks.',
          scene: {
            archetype: 'patience',
            accent: 'green',
            // Says what the rule stands in for, which challenge 3 (Kim, money needed in 2 years) leans on.
            explain: 'The rule uses age to guess how long you can wait. So it puts more in stocks when you are young, and less as you age.',
          },
        },
      ],
    },

    /*
     * Deck 2 (screen 4). DEFECTS: it re-defined drawdown from scratch in jargon ("peak-to-trough", IF2
     * taught it), and its opener was a promise ("See how ...") with no point. Now drawdown is recalled
     * in a line, the authored comparison of two mixes is the new part, and the closing card ties that to
     * rebalancing, which screen 8, the match and challenge 4 ask, so it is taught here before them
     * (2026-10-18: IF5 no longer teaches it).
     */
    [`${K}:3:992c2633`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Mixes compared',
      title: 'More stocks, bigger drops',
      cards: [
        {
          kind: 'idea',
          title: 'Recall: a drawdown',
          body: 'A drawdown is how far an investment falls from a high point down to the low after it.',
          scene: { archetype: 'swing', accent: 'green' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'timeline',
            prompt: 'Tap to compare two mixes',
            // The step's authored insights, in plain words, figures unchanged.
            moments: [
              // The authored step's time period ("over the past 50 years") and both yearly rates, so 51% does
              // not read as the worst fall stocks ever had (IF2: 1929 to 1932 fell further). "From 2007 to
              // 2009" is the authored "2008 crisis" measured high to low, which keeps it apart from IF4's
              // one-year 2008 figure (-38.5%).
              { label: '100% stocks, over 50 years: about 10.2% a year. Worst drawdown: 51%, from 2007 to 2009.', detail: '', sprite: 'swing' },
              { label: '60% stocks, 40% bonds, same 50 years: about 8.7% a year. Worst drawdown: 29%.', detail: '', sprite: 'tradeoff' },
            ],
          },
        },
        {
          kind: 'idea',
          // "Trade" means buying or selling in this course (IF8, IF12), so the title says what the mix sets.
          // It is IF2's line, so it is marked as a recall: IF2 "More bonds: smaller drops, less growth".
          title: 'Recall: the mix sets the swings',
          body: 'More bonds meant smaller falls but slower growth. More stocks meant the opposite.',
          scene: { archetype: 'tradeoff', accent: 'green' },
        },
        {
          kind: 'takeaway',
          // Rebalancing is TAUGHT here, in the visible body, before screen 8, the match and challenge 4 ask
          // it. IF5 used to teach it, but became a short native lesson about owning many companies
          // (2026-10-18) and no longer does. The drift that makes a mix riskier goes in the tap line.
          body: 'Stocks can outgrow bonds. Rebalancing sells some of what grew and buys what shrank.',
          scene: {
            archetype: 'anchor',
            accent: 'green',
            overlay: 'check',
            explain: 'When stocks outgrow bonds, your mix is riskier than you chose. Rebalancing brings it back to your plan.',
          },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook (screen 1). DEFECT: "explains over 90% of the variation in portfolio returns" is not words a
     * 13 year old reads, the outcome promised "the right stock-to-bond ratio for your age" (a ruling on
     * what to do, CONSTITUTION 3.3), and the pie's bond note claimed bonds can be sold "without taking a
     * loss", which no lesson teaches and is not always true. Same study, same pie, plain words.
     */
    [`${K}:0`]: {
      fingerprint: 'bc2c9436',
      why: 'Hook in jargon ("variation in portfolio returns"), an advice-like outcome, and an untaught "sell without a loss" claim on the pie; same facts in plain words.',
      patch: {
        fact: 'A famous 1986 study found that a portfolio\'s mix of stocks and bonds explained over 90% of how its returns moved over time, far more than picking stocks or timing buys.',
        outcome: 'By the end, you will know how a simple 3-fund portfolio works, a rule of thumb that ties the mix to age, and why people rebalance.',
        visual: {
          type: 'pie',
          title: 'Example 3-fund portfolio',
          segments: [
            { label: 'US Stocks', percent: 60, color: '#A451E6', explain: 'Sixty cents of every dollar go into one fund holding about 4,000 US companies. Nobody picks them: the fund holds them all.' },
            { label: "Int'l Stocks", percent: 30, color: '#B862ED', explain: 'Thirty cents go into companies outside the US. The US is only about 60% of the world\'s stock market value.' },
            { label: 'Bonds', percent: 10, color: '#10B981', explain: 'Ten cents are lent out as bonds. Bonds usually move less than stocks, so this slice steadies the whole.' },
          ],
          footer: 'Example mix. The mix explains most of the ups and downs.',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3 (microCheck). DEFECT [A, D, E]: the 110 minus age rule appeared first INSIDE this question,
     * with its formula only in the feedback, and "110% stocks" was an impossible option. Deck 1 now teaches
     * the rule; this applies it once. The new wrong option is the slip a learner really makes (100 minus).
     */
    [`${K}:2`]: {
      fingerprint: '4db7d5bb',
      why: 'A, D, E: asked the 110 minus age rule before any card taught it, with an impossible 110% option; now it applies the rule deck 1 teaches.',
      patch: {
        question: 'Jaylen is 22. Using the 110 minus age rule of thumb, about how much of his money goes into stocks?',
        options: ['50% stocks, 50% bonds', '88% stocks, 12% bonds', '22% stocks, 78% bonds', '78% stocks, 22% bonds'],
        correct: 1,
        explanationCorrect: 'Yes. 110 minus 22 is 88, so about 88% stocks and 12% bonds. At 22, his money has decades to wait out drops.',
        explanationWrong: 'The rule is 110 minus your age. 110 minus 22 is 88, so about 88% stocks and the other 12% bonds.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 5 (vocab). DEFECT [B, C]: every question was "Which term means: <the definition shown seconds
     * earlier>", and three of the six words were re-taught from scratch (asset allocation from IF2,
     * rebalancing from IF5, target-date fund from IF7). Now the three words that are new here, each asked
     * as a situation (VocabTerm.ask). The old three are recalled where they are used: asset allocation on
     * deck 1, target-date funds inside Glide Path; rebalancing is taught on deck 2 since IF5 stopped teaching it. With 3 terms all 3 are asked.
     */
    [`${K}:4`]: {
      fingerprint: '6538a718',
      why: 'B, C: the quiz echoed each definition, and three words were re-taught from earlier lessons; now the three new words, asked as situations.',
      patch: {
        terms: [
          {
            term: '3-Fund Portfolio',
            definition: 'A whole portfolio in three index funds: US stocks, stocks from other countries, and US bonds.',
            example: 'Example: 60% US stocks, 30% stocks from other countries, 10% bonds.',
            sentence: 'Three funds can hold over 22,000 companies and bonds.',
            ask: 'Which word fits? Leo owns a US stock index fund, an international stock index fund and a bond index fund. Nothing else.',
          },
          {
            term: 'Risk Tolerance',
            definition: 'How big a drop you can live through without panicking and selling. Your time horizon is part of it.',
            example: 'Example: if a 30% drop would make you sell, you have a lower risk tolerance.',
            sentence: 'Two people the same age can still have different risk tolerance.',
            // Not the definition's "panicking and selling" or the example's 30% drop, so it is not phrase matching.
            ask: 'Which word fits? Stocks fell 20%, and Sam lost sleep checking prices every hour. He has a low...',
          },
          {
            term: 'Glide Path',
            // Recalls IF7's target-date fund in one line instead of re-teaching it as a separate word.
            definition: 'The slow shift from stocks to bonds as you get older. A target-date fund makes this shift for you.',
            example: 'Example: 90% stocks at age 20, then a little less in stocks each year.',
            sentence: 'Following 110 minus age is one glide path.',
            ask: "Which word fits? Ben's plan: 80% stocks at 30, 60% at 50, and 40% at 70.",
          },
        ],
      },
    },

    /*
     * Screen 6 (quiz). DEFECT [A, D]: needed a 70/30 US-to-international split inside stocks that is never
     * taught, no option matched the lesson's own pie, and the shared explanation opened "Correct." after
     * wrong picks too. Now it combines the two things this lesson taught (the rule, the 3-fund parts):
     * only one mix has 80% in stocks. One distractor is the lesson's own example pie (90/10).
     */
    [`${K}:6`]: {
      fingerprint: '5fcb191e',
      why: 'A, D: required an untaught 70/30 split, no option matched the lesson, and "Correct." showed after wrong answers; now it builds a 3-fund mix from the rule.',
      patch: {
        question: 'Priya is 30 and uses 110 minus her age for her stock percent. Which 3-fund mix fits that?',
        options: [
          '60% US stocks, 30% international stocks, 10% bonds',
          '50% US stocks, 30% international stocks, 20% bonds',
          '40% US stocks, 30% international stocks, 30% bonds',
          '20% US stocks, 10% international stocks, 70% bonds',
        ],
        correct: 1,
        // One explanation shows after every pick, so it names the right mix instead of "this mix".
        explanation: '110 minus 30 is 80, so 80% goes into stocks and 20% into bonds. Only the 50/30/20 mix has 50% + 30% = 80% in stocks.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 7 (dragSort). DEFECT [D]: "split between US and international" and "choose index funds" had no
     * single right order, and "an age-based rule" named nothing taught. Now five steps where each one needs
     * the one before it, in words the lesson (and IF8's automatic buying) taught.
     */
    [`${K}:8`]: {
      fingerprint: 'd72a95c0',
      why: 'D: two middle steps had no single right order; now each step depends on the one before it.',
      patch: {
        prompt: 'Put the steps for building a portfolio in order:',
        items: [
          'Think about your time horizon and how big a drop you can handle',
          'Choose your mix of stocks and bonds',
          'Pick a low-cost index fund for each part of the mix',
          'Set up automatic buys on a regular schedule',
          'Every so often, rebalance back to your mix',
        ],
      },
    },

    /*
     * Screen 8 (scenario). DEFECT [C]: its feedback leaned on an untaught 5% drift rule, taxes and jargon
     * ("rally"), and the case itself was IF5's rebalancing ask number for number (80/20 drifting to 90/10,
     * sell stocks, buy bonds), answerable from memory. Now it rebalances the 3-fund mix this lesson taught:
     * one part grew while two shrank, a real step past IF5's two-part case.
     */
    [`${K}:9`]: {
      fingerprint: 'c8309473',
      why: 'C: repeated IF5\'s 80/20 rebalance number for number, with feedback relying on an untaught 5% drift rule and taxes; now rebalances a 3-fund mix where one part grew and two shrank.',
      patch: {
        situation: 'Example: your plan is 60% US stocks, 30% international stocks and 10% bonds. US stocks grow fast, and now you have 70% US stocks, 22% international and 8% bonds. What brings it back to plan?',
        choices: [
          { label: 'Do nothing, US stocks are doing well', outcome: 'Risky. Now 70% rides on US stocks alone, more than you planned. If they fall from here, you lose more than you expected.', correct: false },
          { label: 'Sell some US stocks, buy the other two', outcome: 'Yes. Sell some of the part that grew too big and buy the two that shrank, back to 60/30/10. That is rebalancing.', correct: true },
          { label: 'Sell some bonds, buy more US stocks', outcome: 'That moves you further from plan. US stocks are already too big a part, so this makes the mix riskier.', correct: false },
        ],
      },
    },

    /*
     * Screen 9 (slider). DEFECT [C]: the same 110 minus age subtraction as screen 3. Now it follows one
     * person's mix over 20 years (the glide path just taught): the rule, then the rest in bonds, then the
     * change. Range 0 to 50: the slider starts at the midpoint (25) and passes within 7.5, so it neither
     * passes untouched nor accepts the age-25 answer (15).
     */
    [`${K}:10`]: {
      fingerprint: '50f9e7c9',
      why: 'C: repeated screen 3\'s subtraction; now it follows the mix over time (glide path) and asks the bond share.',
      patch: {
        question: 'Ana puts 110 minus her age, as a percent, in stocks and the rest in bonds. At 25, that is 15% bonds. What percent is bonds at 45?',
        min: 0,
        max: 50,
        correct: 35,
        unit: '%',
        explanation: 'At 45, stocks are 110 minus 45, which is 65%. The rest, 35%, is bonds. That slow shift toward bonds is her glide path.',
      },
    },

    /*
     * Screen 10 (match). The audit passed it, but the roles were jargon a 13 year old does not read
     * ("core growth engine", "exposure", "laggards"). Same five pairs, plain words, nothing new.
     */
    [`${K}:12`]: {
      fingerprint: 'a4c03ee2',
      why: 'Roles in jargon ("exposure", "laggards"); same pairs in plain words.',
      patch: {
        pairs: [
          ['US Total Stock Market Fund', 'Owns about 4,000 US companies, for growth'],
          ['International Stock Fund', 'Spreads you across about 8,000 companies outside the US'],
          ['US Bond Fund', 'The steadier part, which often holds up when stocks fall'],
          ['Target-Date Fund', 'One fund that shifts its own mix as the years pass'],
          ['Rebalancing', 'Selling some of what grew to get back to your planned mix'],
        ],
      },
    },
  },

  /*
   * The mastery challenge. Each question names what it needs (it is recalled out of context in later
   * warmups) and tests something this lesson taught, one step past the practice screens.
   */
  challenge: {
    // DEFECT [B]: recalled the hook's NUMBER (90%), answerable by memory of one figure. Now it asks WHAT
    // the study found mattered, which is the lesson's point.
    [`${K}:c0`]: {
      fingerprint: '2e83ee49',
      why: 'B: re-asked the hook\'s number; now asks what the study found mattered most.',
      patch: {
        question: 'A famous 1986 study looked at how portfolios\' returns moved over time. What explained over 90% of it?',
        options: ['Which single stocks they picked', 'Their mix of stocks and bonds', 'When they chose to buy and sell', 'How often they checked prices'],
        correct: 1,
        explanation: 'The mix of stocks and bonds mattered far more than picking stocks or timing buys.',
      },
    },
    // DEFECT [B]: restated the 3-fund definition. Now the learner completes a set, which needs the idea.
    [`${K}:c1`]: {
      fingerprint: '8e6fedb5',
      why: 'B: restated the definition; now applies it by completing a 3-fund set.',
      patch: {
        question: 'Leo owns a US stock index fund and a US bond index fund. Which third fund makes it a 3-fund portfolio?',
        options: ['A second US stock fund', 'A fund of only tech companies', 'An international stock fund', 'Shares of one single company'],
        correct: 2,
        explanation: 'A 3-fund portfolio adds stocks from outside the US, so it spreads across countries, not just companies.',
      },
    },
    // DEFECT [C]: the third 110 minus age subtraction (screen 9 had just asked the same two-ages sum). Now
    // it asks the rule's limit, the step deck 1 teaches ("often", "a rough guide", the rule guesses how
    // long you can wait) and IF2's short time horizon, never asked till here. States the rule so it stands
    // alone in a later warmup.
    [`${K}:c2`]: {
      fingerprint: '53b0f65b',
      why: 'C: a third copy of the same subtraction, right after screen 9; now asks when the age rule does not fit (a short time horizon).',
      patch: {
        question: 'Kim is 25, so 110 minus age gives her 85% stocks. But she needs all of the money in 2 years, for college. Why might the rule not fit her?',
        options: ['She is too young to own any bonds', 'The rule is only meant for people over 50', 'She has little time to wait out a drop', 'Stocks never drop over just two years'],
        correct: 2,
        explanation: 'The rule uses age to guess how long you can wait. Kim needs the money in 2 years, so a big drop might not have time to climb back.',
      },
    },
    // DEFECT [C]: the same rebalance as screen 8 with 92/8 for 90/10. Now it asks WHY rebalancing lowers
    // risk, using deck 2's comparison (more stocks, bigger drops).
    [`${K}:c3`]: {
      fingerprint: '8fffebba',
      why: 'C: repeated screen 8 with new numbers; now asks why rebalancing lowers risk.',
      patch: {
        question: 'Your plan is 80% stocks and 20% bonds. Stocks rise, and now you have 92% stocks. Why does going back to 80/20 lower risk?',
        options: ['Bonds always go up in value', 'It locks in your gains forever', 'Less of your money is in stocks', 'It stops your stocks from falling'],
        correct: 2,
        explanation: 'Stocks can fall the most, so with less in stocks, a crash hurts your whole mix less.',
      },
    },
    // DEFECT [A, D] (warmup recall only): David Swensen and Yale appear nowhere in the course, and the
    // options were paragraphs. Now it asks why the 3-fund portfolio uses index funds (IF6: whole markets,
    // low fees).
    [`${K}:c4`]: {
      fingerprint: '203c3e38',
      why: 'A, D: Swensen and Yale are never taught and the options were paragraphs; now asks why the 3-fund portfolio uses index funds.',
      patch: {
        question: 'Why does a 3-fund portfolio use index funds instead of hand-picked stocks?',
        options: ['They can never lose any money', 'They spread money widely, at low cost', 'They beat every other fund each year', 'The law says you must use them'],
        correct: 1,
        explanation: 'Each index fund holds a whole market for a small fee, so three of them spread your money widely and cheaply.',
      },
    },
  },
};

/**
 * Investing Fundamentals lesson 24, "Paper Trading: Build Your Portfolio": app-only build-up fixes
 * (fixes/types.ts).
 *
 * WHAT THE AUDIT FOUND (2026-10-15 progression audit, IF24). The lesson's only bridge to earlier lessons
 * was "apply everything from lessons 1-23", it re-taught the 3-fund portfolio from scratch (IF9 taught it),
 * and it leaned on tickers (VTI, VXUS, BND, SPY) and "real ticker symbols" that no card on the phone
 * defined. Its questions re-asked themselves: challenge 1 was screen 6 word for word, challenges 2 and 4
 * were the buildIt's first and third slots, and the day-10 scenario was the course's seventh "the market
 * dropped, what do you do?" with the same answer. Three right options were the only long ones, the
 * dragSort printed "1." to "5." on its items, the vocab quiz echoed each definition, and a scenario
 * outcome quoted the behavior gap as 6.4% a year (the course's own figure for it is 3.6%, IF8 and IF19;
 * 6.4% is IF23's worst 20-year return).
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling the 3-fund portfolio (IF9) and says what is new today:
 * running one for 30 days with pretend money. It teaches why (feel a drop, practice the plan) and the
 * once-a-week check-in that three questions ask. Deck 2 recalls the 3-fund portfolio in one line and
 * spends its cards on what is new: tickers, what each of the three funds holds, an Example mix from the
 * 110 minus age rule (IF9), and writing the reason before the trade. The vocab keeps the four words that
 * are new here, each asked as a situation. The questions climb: what paper trading cannot show (screen 3),
 * apply the funds to a company in Japan (6), order a plan whose steps depend on each other (7), turn the
 * rule into dollars in BND (8), compare a month's result with the S&P 500 (9), then a true/false recap
 * (10). The challenge asks which fund steadies the mix, why the reason comes before the trade, what a
 * journal is for, and who is likelier to sell after a dip; the warmup-only drop question keeps its
 * answer with even options.
 *
 * FACTS. No fact here is new to the course. Lesson 24's own: pretend money at real prices, $100,000 of
 * pretend cash, the 30-day plan, weekly check-ins, the Example mix (55% VTI, 37% VXUS, 8% BND for an
 * 18-year-old), the reason written before the trade, the journal, comparing with the S&P 500, and the
 * 2.5% vs 3.1% benchmark example. Earlier lessons': VTI about 4,000 US companies (IF6, IF9), VXUS about
 * 8,000 companies outside the US (IF9, IF15), BND US bonds (IF6), bonds often holding up when stocks fall
 * (IF4, IF9), 110 minus age (IF9), the S&P 500 as the usual yardstick for US stocks (IF6), no 20-year
 * S&P 500 stretch since 1926 ending negative (IF23). SPY is dropped: the source called it the S&P 500's
 * ticker, but it is a fund that tracks the index, and nothing needs it once the comparison names the
 * S&P 500 itself. The hook's claims about named Wall Street firms and "3x more likely to panic-sell" are
 * unsourced and are dropped (CONSTITUTION 3.1). The funds are named as the lesson's Example for practice,
 * never as what to buy (3.3).
 *
 * DEPENDS ON IF9's fix module: the 110 minus age rule is recalled here, not taught, because fixes/if9.ts
 * puts it on a Learn card. Without that module no phone card teaches the rule.
 *
 * Relative imports so the pins load it under plain node.
 */
import type { LessonFixes } from './types';

const K = 'investing-fundamentals:24';

export const fixes: LessonFixes = {
  key: K,
  summary:
    'IF24 recalled earlier lessons only by number, re-taught the 3-fund portfolio, never defined the tickers it asked, and re-asked its own questions in the challenge; decks now recall and teach tickers, weekly check-ins and the reason-first rule, and the questions climb from recall to comparing with the S&P 500.',

  decks: {
    /*
     * Deck 1 (screen 2). DEFECTS: nothing recalled what this lesson builds on (the 3-fund portfolio and
     * 110 minus age from IF9); the one card that said why to paper trade was the takeaway fragment "The
     * simulator is not there to prove you can pick winners." with the reason cut; the weekly check-in
     * that the buildIt, the true/false and challenge 4 all ask lived only in a press-to-explain caption;
     * and the setup chart named SPY, VTI, VXUS and BND before any card said what a ticker is. Now: one
     * recall card that says what is new today, the term, the setup chart in plain words, the weekly
     * check-in with its reason, and a whole takeaway (the source's own atlas recap: it is a rehearsal for
     * watching money fall). The "Zero Risk" stakes chart is dropped: the term card says the same.
     */
    [`${K}:1:defa57b1`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'The practice field',
      title: 'Practice with pretend money',
      cards: [
        {
          kind: 'idea',
          title: 'Today: practice your plan',
          // The recall, by idea not number (IF9's 3-fund portfolio), then what is new today.
          body: 'You learned to plan a 3-fund portfolio. Today you practice one with pretend money.',
          // IF9 taught the rule on a card (fixes/if9.ts); screens 7 and 8 use it.
          scene: { archetype: 'target', accent: 'green', explain: 'Recall: one rule of thumb puts 110 minus your age, as a percent, in stocks.' },
        },
        {
          kind: 'term',
          term: 'Paper trading',
          // The authored definition ("virtual money at real market prices, so you risk nothing") in plain words.
          plain: 'Buying and selling with pretend money at real market prices. No real money can be lost.',
          scene: { archetype: 'shield', accent: 'green', overlay: 'question', explain: 'Same prices and the same ups and downs as the real thing. Only the money is pretend.' },
        },
        {
          kind: 'chart',
          title: 'Paper trading setup',
          // The authored flow, with SPY and the tickers moved to deck 2 (taught there first) and the
          // "flight simulator" footer (an analogy) replaced by what the chart shows.
          visual: {
            type: 'flow',
            title: 'Paper trading setup',
            nodes: [
              { label: 'Sign up for a stock simulator', value: 'Free, no credit card', sprite: 'phone', explain: 'No credit card means the account cannot reach a real bank. A bad trade costs only a number on a screen.' },
              { label: 'Get your pretend cash', value: '$100,000 to practice with', sprite: 'stack-cash', explain: 'That is more than you will really start with, on purpose. A 2% dip shows up as $2,000 in red. Feeling that on pretend money is the point.' },
              { label: 'Build your 3-fund portfolio', value: 'Real funds, real prices', sprite: 'stock-ticker', explain: 'The simulator uses live prices, so your pretend portfolio moves just as a real one would.' },
              { label: 'Check in once a week', value: 'Then compare at day 30', sprite: 'calendar', explain: 'Once a week is 4 check-ins in 30 days, so you judge your plan, not each small daily move.' },
            ],
            footer: 'Practice first, with nothing real at risk',
            sentiment: 'positive',
          },
        },
        {
          kind: 'idea',
          title: 'Check in once a week',
          // The authored reason (chart caption: "judging your plan and not the daily noise"); IF19 taught that
          // checking less often means fewer triggers to act. The buildIt's slot 3, true/false 4 and challenge 4
          // ask it. Both halves of the reason: daily is too often (it tempts you), and weekly is often enough
          // to see each drop you are practicing for, so "once a month" in the buildIt is not defensible.
          // The caption recalls IF23's ranges (one year -43% to +54%, twenty years never negative).
          body: 'Not daily: small moves can tempt you to quit your plan. Weekly still shows you each drop.',
          scene: { archetype: 'patience', accent: 'green', explain: 'Recall: over short stretches prices swing both ways. Over long ones, far less.' },
        },
        {
          kind: 'takeaway',
          // Was the fragment "The simulator is not there to prove you can pick winners." Now the whole point
          // (the source's recap calls the 30 days a rehearsal for watching money fall). Screen 3 asks the limit
          // it implies (no practice shows which stocks will go up), not this line back.
          body: "The goal isn't to pick winners. It's to feel a drop and practice sticking to your plan.",
          scene: { archetype: 'swing', accent: 'green', overlay: 'check', explain: 'Recall: a drop can make you want to sell. Here, giving in costs nothing real.' },
        },
      ],
    },

    /*
     * Deck 2 (screen 4). DEFECTS [taughtTwice]: its term card re-defined the 3-fund portfolio from
     * scratch (IF9 taught it), its opener was the instruction "Build your ideal paper trading portfolio
     * allocation.", its timeline credited r/Bogleheads and John Bogle (never taught) with a "recommended"
     * portfolio (advice wording, CONSTITUTION 3.3), and no card said what VTI, VXUS and BND are, though
     * screens 6, 7, 8 and 10 and the challenge all name them. Now the 3-fund portfolio is recalled in a
     * line and the cards go to what is new: what a ticker is, what each fund holds, the source's Example
     * mix for an 18-year-old, and the source insight that the reason is written before the trade.
     */
    [`${K}:3:d71738cc`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Portfolio builder',
      title: 'Your 3 funds, by name',
      cards: [
        {
          kind: 'idea',
          title: 'Recall: the 3-fund portfolio',
          // IF9's definition, in IF9's own words; what is new is the names.
          body: 'Three index funds: US stocks, stocks from other countries, and US bonds. Now, by name.',
          scene: { archetype: 'spread', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Ticker',
          // Used by the hook ("real ticker symbols") and the setup chart and never defined anywhere in the course.
          // Source: https://www.finra.org/investors/insights/stock-information-buying-stock ("each with a unique
          // ticker symbol", "up to five letters", "make sure that the symbol you enter corresponds to the company
          // whose shares you intended to purchase"); IF6's match already pairs the fund tickers VTI, VXUS, BND.
          plain: 'The short code a fund or stock goes by. You use it to find the fund and buy it.',
          scene: { archetype: 'anchor', accent: 'green', overlay: 'question', explain: 'Example: VTI is the ticker of a fund that holds about 4,000 US companies.' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'timeline',
            prompt: 'Tap through the three funds',
            // The source's three funds (paragraph 2) with what each holds, in the figures IF6, IF9 and IF15
            // already taught (about 4,000 and 8,000 companies; bonds often hold up when stocks fall).
            moments: [
              { label: 'VTI: US stocks, about 4,000 companies in one fund.', detail: '', sprite: 'stock-ticker' },
              { label: 'VXUS: stocks of about 8,000 companies outside the US.', detail: '', sprite: 'globe' },
              { label: 'BND: US bonds. Loans, which often hold up when stocks fall.', detail: '', sprite: 'shield' },
            ],
          },
        },
        {
          kind: 'idea',
          title: "Example: an 18-year-old's mix",
          // The source's Example allocation (paragraph 3), built from IF9's 110 minus age rule.
          body: '110 minus 18 is 92% stocks: 55% in VTI and 37% in VXUS. The other 8% goes in BND.',
          scene: { archetype: 'split', accent: 'green', explain: 'With $100,000 of pretend cash, that is $55,000, $37,000 and $8,000.' },
        },
        {
          kind: 'takeaway',
          // The source insight "Document your allocation rationale in writing BEFORE placing trades", which the
          // vocab names (trade rationale) and screen 7 and challenge 2 ask.
          body: 'Before each trade, write down why it fits your mix. The reason first, then the trade.',
          // The source insight "Your paper portfolio should exactly match what you'd invest for real".
          scene: { archetype: 'rulebook', accent: 'green', overlay: 'check', explain: 'Practice with the same mix you would use for real, so the practice counts.' },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook (screen 1). DEFECT: its fact claimed "every major Wall Street firm" (naming Goldman Sachs
     * and Citadel) spends months paper trading, and "3x more likely to panic-sell", neither sourced
     * anywhere (CONSTITUTION 3.1); the outcome and footer pointed at "lessons 1-23" by number and promised
     * "real ticker symbols" before any card says what a ticker is. Now the plain promise of the lesson, and
     * a plan that names IF9's 3-fund portfolio and rule.
     */
    [`${K}:0`]: {
      fingerprint: 'ec50c228',
      why: 'Unsourced claims about named firms and a 3x figure, a lesson-number bridge and untaught "ticker symbols"; now the plain promise and IF9 ideas by name.',
      patch: {
        fact: 'You can practice investing before you risk one real dollar. The money is pretend, but the prices are real.',
        outcome: "By the end, you'll know how to set up a 30-day practice portfolio and what to track as you go.",
        visual: {
          type: 'flow',
          title: 'Your 30-day practice plan',
          nodes: [
            { label: 'Open a practice account', value: '$100,000 of pretend cash', sprite: 'key' },
            { label: 'Build a 3-fund portfolio', value: 'Your mix from 110 minus age', sprite: 'pie-slice' },
            { label: 'Track it for 30 days', value: 'Write down why, and how it felt', sprite: 'book' },
          ],
          footer: 'Use what you already learned, with no real money at risk',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3 (microCheck). DEFECT [D]: the right option was the only long one (85 vs 44 characters) and
     * the others were plainly silly. A first fix (four even options) still let the learner match the right
     * one to deck 1's takeaway word for word, and its wrong options were all promises IF2 already ruled
     * out. Now it asks the limit: three options are things paper trading does show (real prices, a weekly
     * value, how you act in a dip, all from deck 1), and the right one is what no practice can show, which
     * deck 1's "the goal isn't to pick winners" sets up without saying it.
     */
    [`${K}:2`]: {
      fingerprint: '674305bd',
      why: 'D: the right option was the only long one (85 vs 44 chars), then a copy of deck 1\'s takeaway; now asks what paper trading cannot show.',
      patch: {
        question: 'Which of these can paper trading NOT show you?',
        options: [
          'What your mix is worth each week',
          'Whether you stick to your plan in a dip',
          'Which stocks will go up next year',
          'How your mix moves with real prices',
        ],
        correct: 2,
        explanationCorrect: 'Right. Nobody can know which stocks will go up, with pretend money or real. Practice shows how your mix moves and how you react.',
        explanationWrong: 'Paper trading uses real prices, so it does show that. What no practice can show is which stocks will go up next year.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 5 (vocab). DEFECT [B, C]: every question was "Which term means: <the definition shown seconds
     * earlier>", and the 3-fund portfolio was re-defined from IF9. Now the four words that are new here,
     * each asked as a situation (VocabTerm.ask); with four terms all four are asked. The 3-fund portfolio
     * is recalled on deck 2 instead. Benchmark compares with the S&P 500 itself (IF6), not SPY. The
     * journal's story line drops "every time he held, the portfolio recovered within weeks", a promise
     * no lesson supports; the rationale's drops "eliminated 90% of his impulse trades", an invented figure.
     * The rationale and journal asks are told apart by timing: one reason before one trade, versus a
     * running weekly log of results and feelings.
     */
    [`${K}:4`]: {
      fingerprint: '86a4a631',
      why: 'B, C: the quiz echoed each definition and re-taught the 3-fund portfolio; now the four new words, asked as situations.',
      patch: {
        terms: [
          {
            term: 'Paper Trading',
            definition: 'Investing with pretend money at real market prices. You practice every step, and no real money is at risk.',
            example: 'Example: $100,000 of pretend cash, a 3-fund portfolio, and 30 days of tracking how it goes and how you feel.',
            sentence: 'She practiced for a month first. Watching her pretend money drop 8%, then recover, taught her how she reacts.',
            ask: "Which word fits? Zoe buys three funds with $100,000 of pretend cash, at today's real prices, just to practice.",
          },
          {
            term: 'Trade Rationale',
            definition: 'A short written reason for a trade, written BEFORE you make it. It helps stop sudden trades made on a feeling.',
            example: 'Example: "Buying $55,000 of VTI. It is the US stock part of my 3-fund mix."',
            sentence: 'Every trade needed a written reason first, which stopped most of his sudden trades.',
            ask: 'Which word fits? Kai will not buy BND until he writes one line on why it fits his plan.',
          },
          {
            term: 'Investment Journal',
            definition: 'A running log of each decision, why you made it, and how you felt. Over time it shows your own patterns.',
            example: 'Example: "Down 4% this week. Nervous, and I want to sell VTI. My plan says hold, so I am holding."',
            sentence: 'His log showed a pattern: each time the market dropped 3%, he wanted to sell.',
            ask: 'Which word fits? Every week, Mia writes down how her portfolio did and how she felt about it.',
          },
          {
            term: 'Benchmark',
            definition: 'Something you compare your results with, to see how your mix did. For US stocks, it is often the S&P 500.',
            example: 'Example: in 30 days your portfolio made 2.5% and the S&P 500 made 3.1%. You trailed it by 0.6%.',
            sentence: 'She compared with the S&P 500 not to grade herself, but to see how her mix behaved.',
            ask: 'Which word fits? After 30 days, Leo looks at how the S&P 500 did, to judge how his own mix did.',
          },
        ],
      },
    },

    /*
     * Screen 6 (quiz). DEFECT: the audit passed it as recall of IF9's three funds, but on the phone IF9 no
     * longer names tickers (fixes/if9.ts dropped them), "recommended" read as a pick (3.3), and challenge 1
     * asked it word for word. Now it applies deck 2: a company in Japan is outside the US, so only VXUS
     * owns a piece of it; BND is loans, not pieces (IF1).
     */
    [`${K}:6`]: {
      fingerprint: 'f9670c9f',
      why: 'C with challenge 1 and advice wording ("recommended"); now applies what each fund holds to a new case.',
      patch: {
        question: 'A big company in Japan has a great year. Which of the three funds owns a piece of it?',
        options: ['VTI', 'VXUS', 'BND', 'None of the three'],
        correct: 1,
        explanation: 'VXUS holds companies outside the US, like one in Japan. VTI holds US companies, and BND holds loans, not pieces.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 7 (dragSort). DEFECT [D]: each item printed its own number ("1." to "5."), so the order was on
     * screen; "calculate your allocation" and "open an account" had no single right order; and it named a
     * third-party product. Now five steps where each needs the one before it: the reason needs the mix, the
     * trade comes after its reason (the vocab's "BEFORE"), the weekly log needs the trade, and the comparison
     * with the S&P 500 comes at the end.
     */
    [`${K}:8`]: {
      fingerprint: 'fa051cd8',
      why: 'D: items printed their own order numbers, and two steps had no single right order; now each step needs the one before it.',
      patch: {
        prompt: 'Put your 30-day practice plan in order:',
        items: [
          'Work out your mix with 110 minus your age',
          'Write down why each fund fits that mix',
          'Buy the three funds in your mix',
          'Each week, log the result and how you felt',
          'Compare your return with the S&P 500',
        ],
      },
    },

    /*
     * Screen 8 (buildIt). DEFECT [C]: slot 1 was the fourth 110 minus age subtraction at age 18 (and
     * challenge 2 asked it again), right after deck 2 shows the age-18 mix. Now slot 1 goes a step further:
     * a different age, in dollars, in the bond fund (90% stocks at 20 is IF9's own example, so 10% of
     * $100,000 is in BND). The wrong tiles are the real slips: the stock amount, and the age used as the
     * bond percent. Slots 2 and 3 keep their answers in plainer words.
     */
    [`${K}:9`]: {
      fingerprint: '561ca44a',
      why: 'C: slot 1 repeated the age-18 subtraction shown on deck 2 and in challenge 2; now a new age, in dollars, in BND.',
      patch: {
        instruction: 'Pick the right tile for each part of your plan:',
        slots: [
          { label: "You're 20 with $100,000 of pretend cash. Using 110 minus age, how much goes in BND?", options: ['$20,000', '$90,000', '$10,000'], correct: 2 },
          { label: 'What is the core of your practice portfolio?', options: ['5 stocks you think will go up', 'Index funds like VTI, VXUS and BND', 'A stock trending on social media'], correct: 1 },
          { label: 'How often do you check it during the 30 days?', options: ['Many times a day', 'Once a week', 'Once a month'], correct: 1 },
        ],
      },
    },

    /*
     * Screen 9 (scenario). DEFECT [C, D]: the seventh "the market dropped, what do you do?" in the course
     * with the same "hold" answer, the right option 125 characters against 84, and an outcome that said
     * selling "costs the average investor 6.4% per year", which contradicts the course's own 3.6% (IF8,
     * IF19); 6.4% is IF23's worst 20-year return. Now the comparison this lesson adds and nothing else
     * asks: reading a month against the benchmark (the vocab's own example shape, new numbers). The wrong
     * answers are the two real misreadings: treating it as a race, and chasing what just did best (IF23:
     * one short stretch can go either way).
     */
    [`${K}:10`]: {
      fingerprint: 'e6fb49de',
      why: 'C, D: a seventh market-drop question with a long right option and a 6.4% figure that contradicts the course; now compares a month with the benchmark.',
      patch: {
        situation: 'Day 30. Your 3-fund paper portfolio made 1.8%. The S&P 500 made 2.4%. Which is the best way to read that?',
        choices: [
          {
            label: "My mix trailed the S&P 500 a bit, and that's okay",
            outcome: 'Yes. Your mix also holds other countries and bonds, so it will not match the S&P 500 every month. The goal is to learn, not to win.',
            correct: true,
          },
          {
            label: 'The practice failed, because the goal was to win',
            outcome: 'The goal was never to beat the S&P 500. It was to learn how your plan, and you, behave when prices move.',
            correct: false,
          },
          {
            label: 'Next month I should switch to only the S&P 500',
            outcome: 'One month tells you very little: short stretches can go either way. Switching now means chasing what just did best.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Screen 10 (trueFalse). The audit passed the set, but statement 3 spoke jargon ("provide exposure")
     * with a 15,000 figure that sits oddly beside IF9's "over 22,000"; and statement 4 asked the same thing
     * as the buildIt's third slot. Statement 3 now ties the tickers to IF1's stock vs bond; statement 4 asks
     * the reason for weekly check-ins, not the frequency again. Statement 5 was challenge 2's right option
     * one screen early (a journal shows your patterns); it now asks WHEN a trade rationale is written, which
     * no other screen asks, and its reason says only "before", so challenge 1 (WHY before) is not answered
     * here. Each statement gets its one-line reason.
     */
    [`${K}:11`]: {
      fingerprint: '3d2ab7e1',
      why: 'Jargon and an odd 15,000 figure in statement 3, and statement 4 repeated the buildIt; now the funds tie to stock vs bond, and 4 asks the reason.',
      patch: {
        statements: [
          { s: 'Paper trading uses pretend money but real prices, so your practice portfolio moves like a real one.', a: true, explanation: 'The simulator uses live prices. Only the money is pretend.' },
          { s: 'The main goal of paper trading is to make the biggest profit you can in 30 days.', a: false, explanation: 'The goal is to practice your plan and learn how you react, not to win.' },
          { s: 'In a 3-fund portfolio, BND is the fund that owns pieces of companies.', a: false, explanation: 'BND holds bonds, which are loans. VTI and VXUS hold pieces of companies.' },
          { s: 'Checking your paper portfolio many times a day helps you stick to your plan.', a: false, explanation: 'Small daily moves can tempt you to quit your plan. Once a week still shows you each drop.' },
          { s: 'You write a trade rationale after the trade, to explain what happened.', a: false, explanation: 'It is written before the trade, not after. The journal is where you log what happened.' },
        ],
      },
    },
  },

  /*
   * The mastery challenge. Each question names what it needs (it is recalled out of context in later
   * warmups) and tests something this lesson taught, one step past the practice screens. Challenges 1, 2
   * and 4 repeated screen 6 and the buildIt's slots word for word; they now ask the role, the reason and
   * a comparison instead.
   */
  challenge: {
    // DEFECT [C]: screen 6 word for word. Now the role of each fund: which one steadies the mix (IF4, IF9).
    [`${K}:c0`]: {
      fingerprint: 'd657ad04',
      why: 'C: identical to screen 6; now asks which of the three funds steadies the mix when stocks fall.',
      patch: {
        question: 'A 3-fund portfolio holds VTI, VXUS and BND. Which one is there to steady it when stocks fall?',
        options: ['VTI', 'VXUS', 'BND', 'None of them'],
        correct: 2,
        explanation: 'BND holds US bonds, which often hold up when stocks fall. VTI and VXUS hold stocks.',
      },
    },
    // DEFECT [C]: the buildIt's first slot (110 minus 18) again. Now WHY the reason comes before the trade,
    // which the vocab definition and deck 2's takeaway taught. The term is glossed so a warmup stands alone.
    [`${K}:c1`]: {
      fingerprint: '5dfafdec',
      why: 'C: repeated the buildIt age-18 slot; now asks why a trade rationale is written before the trade.',
      patch: {
        question: 'Why write a trade rationale (your written reason for a trade) before you make the trade?',
        options: [
          'So you can guess the next price more exactly',
          'So the reason comes from your plan, not a feeling',
          'Because the simulator will not let you trade without one',
          'So the trade costs you a smaller fee',
        ],
        correct: 1,
        explanation: 'Writing the reason first ties each trade to your plan, which helps stop sudden trades made out of fear or excitement.',
      },
    },
    // DEFECT [D]: the right option was the only long one (78 vs 39 characters). Same question, even options.
    [`${K}:c2`]: {
      fingerprint: 'c83cbe12',
      why: 'D: the right option was the only long one (78 vs 39 chars); now four even options.',
      patch: {
        question: 'What is the main reason to keep an investment journal while paper trading?',
        options: [
          'To work out your exact return for every single day',
          'To show your trades to friends on social media',
          'To spot your own patterns, like when you want to sell',
          'To predict where prices will go next week',
        ],
        correct: 2,
        explanation: 'Writing down what you did and how you felt shows your own patterns, so you can plan for them with real money.',
      },
    },
    // DEFECT [C]: the buildIt's third slot (once a week) again. Now a comparison that needs the reason
    // deck 1 taught: daily moves tempt you to change a good plan.
    [`${K}:c3`]: {
      fingerprint: '63a0c9c3',
      why: 'C: repeated the buildIt weekly slot; now compares two check-in habits, which needs the reason.',
      patch: {
        question: 'Ana checks her 30-day paper portfolio once a week. Ben checks his all day. Who is more likely to sell after a small dip?',
        options: ['Ana, who checks once a week', 'Ben, who checks all day', 'Both, since it is the same plan', 'Neither, since the money is pretend'],
        correct: 1,
        explanation: 'Checking all day puts every small move in front of you, and that tempts you to act. Once a week is enough to judge a plan.',
      },
    },
    // DEFECT [D] (warmup recall only): the right option was the only long one (80 vs 50 characters). Same
    // answer with even options; the explanation recalls IF23's 20-year fact in its words.
    [`${K}:c4`]: {
      fingerprint: '04f7ddb0',
      why: 'D: the right option was the only long one (80 vs 50 chars); now even options and a one-line reason.',
      patch: {
        question: "You're paper trading to practice. Your pretend portfolio drops 6% in one week. What is the best practice move?",
        options: ['Sell right away to stop the loss', 'Journal it, review your plan, and hold', 'Move everything into bonds for now', 'Close the practice account for good'],
        correct: 1,
        explanation: 'Paper trading is for practicing the hard part: feeling a drop, writing it down, and sticking to your plan. Since 1926, no 20-year stretch of the S&P 500 has ended in a loss.',
      },
    },
  },
};

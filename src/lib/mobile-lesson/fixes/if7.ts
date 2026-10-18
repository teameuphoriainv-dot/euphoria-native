/**
 * Investing Fundamentals lesson 7, "Mutual Funds & Fund Types": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE AUDIT FOUND (2026-10-15 progression audit, IF7). The lesson never said what it builds on: its
 * only bridge was the bare pointer "Lesson 3 showed compounding growing your money.", and the obvious one
 * (a mutual fund against the index funds and ETFs just taught) was never drawn. Deck 2 re-taught the
 * expense ratio and the "92% of active funds trail the index" figure from the index funds lesson, and the
 * 92% was then asked again in a guess card, a slider and the challenge. The fund types (stock, bond,
 * balanced, money market) lived only in a tapReveal the practice cap cuts, yet the dragSort, the match and
 * the scenario asked them. The NAV question used "liabilities" without saying what it means, the fee-gap
 * quiz's marked answer ($18,000) and its explanation ($19,300) were both wrong arithmetic, the scenario and
 * a challenge assumed a 401(k) (lesson 10), a challenge asked about Peter Lynch's Magellan investors (never
 * taught), and the vocab quiz echoed each definition.
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling index funds (one fund, many companies) and says today is
 * the mutual fund; it then teaches the pool, the once-a-day price, NAV as owns minus owes over shares, and
 * how that differs from an ETF. Deck 2 recalls index funds against active funds in one card and spends the
 * rest on what is new: the four fund types (folded in from the cut tapReveal, step 7), target-date funds,
 * and the load, set against the yearly expense ratio. The vocab asks situations. The questions climb:
 * compute a NAV (screen 3), apply a load (6), rank the fund types (7), match a fund to a long time horizon
 * (8), turn a NAV into shares (9), then tell this lesson's ideas apart from the last lesson's (10). The
 * challenge asks how NAV follows what a fund owns, the load on day one, the safest fund type, why a
 * target-date fund shifts toward bonds (IF2's time horizon, recalled in deck 2), and why active funds cost more.
 *
 * FACTS. No fact here is new to the course: every figure is this lesson's own authored one (the $23
 * trillion, NAV's formula and its $20 example, the 5% load on $10,000 and the 5.75% one, the 90% to 30%
 * target-date shift, balanced funds at about 60/40, the 1.2% active fee, the 92% of active large-cap funds
 * that trailed the S&P 500 over 15 years, stated here as "most"), and every recalled idea is an earlier
 * lesson's (IF1 a bond is a loan and rising prices; IF2 time horizon and more risk for more growth; IF6
 * index funds and the expense ratio). "ETFs trade all day, mutual funds price once after the close" is the
 * lesson's own (steps 1 and 11). Made-up people and funds are plainly hypothetical or labelled Example
 * (CONSTITUTION 3.1), and the scenario asks which fund is built for a situation, never what the learner
 * should buy (3.3).
 *
 * Relative imports so the pins load it under plain node.
 */
import type { LessonFixes } from './types';

const K = 'investing-fundamentals:7';

export const fixes: LessonFixes = {
  key: K,
  summary:
    'IF7 bridged to nothing ("Lesson 3 showed compounding"), re-taught the expense ratio and asked the 92% figure four times, and asked fund types the phone never showed; decks now recall index funds and teach the pool, NAV, the fund types, target-date funds and the load, and the questions climb from computing a NAV to telling a load from a yearly fee.',

  decks: {
    /*
     * Deck 1 (screen 2). DEFECTS: no card said what this lesson builds on, and its last card was the bare
     * pointer "Lesson 3 showed compounding growing your money." The term card was jargon ("pooled
     * investment vehicle ... securities"), the flow chart's NAV formula said "Liabilities" with no meaning
     * given (screen 3 then asks it), its footer advertised one fund by ticker (VFIAX, a pick, 3.3), and the
     * stakes card's "100-3,000+ Securities" taught nothing a question uses. Now: the recall card (index
     * funds), the mutual fund in plain words, the authored flow chart in plain words, NAV with "what it
     * owes" said plainly and a worked Example, and the ETF contrast the audit asked for (steps 1 and 11).
     */
    [`${K}:1:7bf2e365`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'The basics',
      title: 'What Is a Mutual Fund?',
      cards: [
        {
          kind: 'idea',
          title: 'Recall: one fund, many companies',
          // IF6's index fund, recalled by its idea. What is new today follows in the same card.
          body: 'An index fund lets you own many companies at once. Today: how a mutual fund does it.',
          scene: {
            archetype: 'spread',
            accent: 'green',
            explain: 'A mutual fund pools money too, but it gets one price a day, and some charge extra fees.',
          },
        },
        {
          kind: 'term',
          term: 'Mutual fund',
          // The authored definition ("pooled investment vehicle ... securities") in plain words.
          plain: 'A fund that pools money from many people to buy lots of stocks, bonds, or both.',
          scene: { archetype: 'crowd', accent: 'green', overlay: 'question' },
        },
        {
          kind: 'chart',
          title: 'How a mutual fund works',
          // The authored flow chart (step 1) in plain words, same figures. The ticker footer is dropped.
          visual: {
            type: 'flow',
            title: 'How a mutual fund works',
            nodes: [
              {
                label: 'Many people pool their money',
                value: 'Thousands of people put cash in',
                sprite: 'stack-cash',
                explain: 'On its own, $500 buys about one share of one big company. In the pool, that same $500 buys a sliver of every company the fund holds.',
              },
              {
                label: 'A manager runs the pool',
                value: 'Decides what the fund owns',
                sprite: 'briefcase',
                // IF6's expense ratio, recalled by name: it is what this step pays for.
                explain: 'One person or a computer decides what the whole pool owns. You do not get a vote. Recall: the yearly fee, the expense ratio, pays for this.',
              },
              {
                label: 'One price a day',
                value: 'Set after the market closes',
                sprite: 'calculator',
                // "Divided by", not "over" (which a 13 year old reads as "more than"), and no untaught "holdings".
                explain: 'Example: $1 billion of stocks divided by 50 million shares is $20 a share. Buy at 9:31 AM or 3:59 PM, you pay $20.',
              },
            ],
            footer: 'Everyone who buys that day pays the same price.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'idea',
          title: 'That daily price is the NAV',
          // The authored formula, "(Assets - Liabilities) / Shares", with each word said plainly.
          body: 'NAV is what the fund owns, minus what it owes, divided by its number of shares.',
          scene: {
            archetype: 'split',
            accent: 'green',
            explain: 'NAV means net asset value. Example: a fund owns $102 million, owes $2 million, has 10 million shares. NAV: $10.',
          },
        },
        {
          kind: 'takeaway',
          // Step 1: "Unlike ETFs, mutual funds price once daily after the close." The bridge to IF6's ETF.
          body: "An ETF's price moves all day, like a stock's. A mutual fund has one price a day: its NAV.",
          scene: {
            archetype: 'anchor',
            accent: 'green',
            overlay: 'check',
            explain: 'So with a mutual fund, you learn your exact price after the market closes, not when you tap buy.',
          },
        },
      ],
    },

    /*
     * Deck 2 (screen 4). DEFECTS: it re-taught the index funds lesson from scratch (the expense ratio's
     * fee gap, "Active Management" in jargon) and its only interactive was the fourth "92% of active funds"
     * guess, with an impossible 184% option. The fund types that screens 7, 8 and 10 ask lived only in the
     * cut tapReveal (step 7). Now: one card recalls index funds against active funds, then the four fund
     * types (step 7), target-date funds (step 7 and the vocab), and the load against the expense ratio,
     * with a guess on this step's own load sentence ("A 5% front-end load means $500 of every $10,000").
     */
    [`${K}:3:6a08132e`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Fund types',
      title: 'Kinds of funds, and their fees',
      cards: [
        {
          kind: 'idea',
          title: 'Copied, or picked?',
          // Recall in a line (IF6 index funds), and the answer to "is an index fund a mutual fund?": it can
          // be (IF6 only showed index ETFs, so "like an index fund" read as a different thing). Active is new.
          body: 'Some mutual funds are index funds: they copy a list. Active funds pay a manager to pick.',
          scene: {
            archetype: 'fork',
            accent: 'green',
            // Step 3's own figure (92% of active large-cap funds trailed the S&P 500 over 15 years), as "most".
            explain: 'Active funds usually charge a higher yearly fee. Over 15 years, most that buy big US companies trailed the index.',
          },
        },
        {
          kind: 'chart',
          title: 'Kinds of mutual funds',
          // Folded in from the cut tapReveal (step 7), in its order: most expected growth first (IF2: more risk,
          // more expected growth). No percent bars: the step gives no magnitudes to draw.
          visual: {
            type: 'comparison',
            title: 'Kinds of mutual funds',
            rows: [
              { label: 'Stock fund', value: 'Most growth, biggest swings', explain: 'Mostly stocks. Over many years it can grow the most, and it can also drop the most.' },
              { label: 'Balanced fund', value: 'Stocks and bonds mixed', explain: 'A mix in one fund, often about 60% stocks and 40% bonds. Some growth, smaller swings.' },
              { label: 'Bond fund', value: 'Steadier, grows less', explain: 'Mostly bonds. Recall: a bond is a loan that is paid back with interest.' },
              { label: 'Money market fund', value: 'Safest, lowest return', explain: 'Very short loans to very safe borrowers. People use it to park cash.' },
            ],
            footer: 'Top to bottom: less expected growth, smaller swings.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'idea',
          title: 'A fund that changes its own mix',
          body: 'A target-date fund starts mostly in stocks, then shifts toward bonds as its year nears.',
          scene: {
            archetype: 'target',
            accent: 'green',
            // The WHY, recalled from IF2 (a longer time horizon gives money more time to climb back after a
            // drop), so the shift is a reason, not a rule. The 90% to 30% example stays in the vocab.
            explain: 'The year is often when you plan to retire. Recall: a long time horizon gives stocks time to climb back from a drop. As the year nears, less time is left.',
          },
        },
        {
          kind: 'term',
          term: 'Load',
          // Step 3 and the vocab: a sales commission on each purchase (investor.gov: a front-end load is a
          // sales charge paid when you buy shares, so every buy pays it). It was "one-time" until 2026-10-17,
          // which read as once ever. Set against IF6's expense ratio, so screen 10 can ask the difference.
          plain: 'A sales fee taken each time you buy, before your money is invested. The expense ratio comes every year.',
          scene: { archetype: 'fee', accent: 'green', overlay: 'question', explain: 'Some funds charge no load at all. They are called no-load funds.' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'guess',
            prompt: 'Guess the missing number',
            // Step 3's sentence ("A 5% front-end load means $500 of every $10,000 goes straight to the broker
            // before investing"), with half and double the figure as the two wrong options, as asGuess builds.
            masked: 'A 5% load on $10,000 sends   ?   to the salesperson before investing.',
            answer: '$500',
            options: ['$250', '$500', '$1,000'],
            full: 'A 5% load on $10,000 sends $500 to the salesperson before investing.',
            scene: { archetype: 'leak', accent: 'green' },
          },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook (screen 1). DEFECT: "more than the GDP of every country on Earth except the U.S. and China
     * combined" uses a word no lesson teaches (GDP) and reads as a claim nobody can check, and the outcome
     * promised "the difference between active and passive management", which the index funds lesson
     * already taught. Same $23 trillion, without the comparison; the outcome names what is new.
     */
    [`${K}:0`]: {
      fingerprint: '4601706b',
      why: 'Hook leaned on an untaught word (GDP) in a garbled comparison and promised last lesson\'s idea; same figure, outcome names what is new.',
      patch: {
        fact: 'Over $23 trillion is invested in U.S. mutual funds, money pooled from many people.',
        outcome: "By the end, you'll know how a mutual fund pools money, how its price (NAV) is set once a day, the main kinds of funds, and the fees some charge.",
        visual: {
          type: 'metric',
          title: 'U.S. Mutual Fund Assets',
          value: '$23 Trillion',
          detail: 'Money from many people, pooled into funds',
          footer: 'Pooled investing at massive scale',
          sentiment: 'positive',
          sprite: 'vault',
        },
      },
    },

    /*
     * Screen 3 (microCheck). DEFECT [D]: "liabilities" and "shares outstanding" were never explained, and
     * the right answer was the only non-round number among round ones ($25, $50 matched no slip). Deck 1
     * now says "what it owes"; the same figures, and each wrong option is a real slip (ignoring what it
     * owes, or adding it).
     */
    [`${K}:2`]: {
      fingerprint: '67d7000f',
      why: 'D: "liabilities" untaught and the right answer was the only non-round number; plain words, and every wrong option is a real slip.',
      patch: {
        question: 'A fund owns $500 million of stocks, owes $2 million, and has 25 million shares. What is its NAV?',
        options: ['$20.00', '$19.92', '$20.08'],
        correct: 1,
        explanationCorrect: 'Yes. $500 million minus the $2 million it owes is $498 million, and that divided by 25 million shares is $19.92.',
        explanationWrong: 'Take away what it owes first: $500 million minus $2 million is $498 million. Divided by 25 million shares, that is $19.92.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 5 (vocab). DEFECT [A, B, C]: every question was "Which term means: <the definition shown
     * seconds earlier>", Equity Fund's definition used large-cap, small-cap, growth and value (lesson 14),
     * Target-Date's sentence assumed a 401(k) (lesson 10), and "Active vs Passive" re-taught the index
     * funds lesson. Now plain definitions, "Active Fund" (the new half) recalls index funds, and each
     * term gets a situation (VocabTerm.ask). The order puts Mutual Fund and Equity Fund in the two
     * places the quiz does not ask, so neither stands as a second defensible answer to another's question.
     */
    [`${K}:4`]: {
      fingerprint: 'b7b1552c',
      why: 'A, B, C: the quiz echoed each definition, used untaught words (large-cap, 401(k)) and re-taught passive investing; now plain words, asked as situations.',
      patch: {
        terms: [
          {
            term: 'Mutual Fund',
            definition: 'A fund that pools money from many people to buy lots of stocks, bonds, or both. Its price is set once a day.',
            example: 'Example: alone, $500 might buy one share of one company. In a mutual fund, it buys a sliver of hundreds.',
            sentence: 'Everyone in the pool owns a small slice of everything the fund holds.',
            ask: 'Which word fits? Thousands of people put their money together, and one fund buys hundreds of companies with it.',
          },
          {
            term: 'NAV (Net Asset Value)',
            definition: 'The price of one share of a mutual fund: what it owns, minus what it owes, divided by its shares. Set once a day.',
            example: 'Example: a fund owns $1 billion, owes $5 million, and has 40 million shares. $995 million divided by 40 million is $24.875.',
            sentence: 'Everyone who buys or sells the fund that day gets the same price.',
            // Names the $20 price itself: "one price a day" alone also fit Mutual Fund, a seeded distractor.
            ask: 'Which word fits? After the market closes on Tuesday, the fund works out that one of its shares is worth $20. That $20 is its...',
          },
          {
            term: 'Load Fee',
            definition: 'A sales fee some funds take. Taken each time you buy, it is a front-end load. No-load funds charge none.',
            example: 'Example: a 5.75% front-end load on $10,000 takes $575, so only $9,425 is invested.',
            sentence: 'A front-end load comes out each time you buy. The expense ratio comes out every year.',
            ask: 'Which word fits? You hand a fund $1,000, but only $950 gets invested. The other $50 paid the salesperson.',
          },
          {
            term: 'Equity Fund',
            definition: 'A fund that holds mostly stocks. Equity is another word for stock.',
            example: 'Example: a fund that owns stocks of hundreds of companies, and almost no bonds.',
            sentence: 'Over many years it can grow the most, and it can also swing the most.',
            ask: "Which word fits? Kai's fund puts nearly every dollar into stocks of many companies, and almost none into bonds.",
          },
          {
            term: 'Active Fund',
            definition: 'A fund whose manager picks what to buy, trying to beat an index. Its yearly fee is usually higher.',
            // Both fees are this lesson's own: the scenario's 1.2% active fund and the 0.04% index fund (step 7).
            example: 'Example: one active fund charges 1.2% a year. One index fund charges 0.04%.',
            sentence: 'Recall: an index fund just copies a list, so nobody is paid to pick.',
            ask: 'Which word fits? Instead of copying a list, a manager chooses each stock, hoping to beat an index.',
          },
          {
            term: 'Target-Date Fund',
            definition: 'A fund named for a year, often when you plan to retire. It shifts from mostly stocks toward bonds as that year nears.',
            example: 'Example: a 2060 fund might start near 90% stocks and be about 30% stocks by 2060.',
            sentence: 'As its year nears, less time is left to climb back from a drop, so it changes its own mix for you.',
            ask: "Which word fits? Ana's fund is 90% stocks today, and it will slowly move toward bonds as 2065 gets closer.",
          },
        ],
      },
    },

    /*
     * Screen 6 (quiz). DEFECT [C, D]: the third expense-ratio fee gap in two lessons (a re-ask of the
     * index funds lesson), and its arithmetic was wrong twice: at 6.9% vs 7.96% for 30 years the gap is
     * about $25,500, the explanation said about $19,300, the marked answer about $18,000. Now it applies
     * this lesson's new fee, the load, to new numbers.
     */
    [`${K}:6`]: {
      fingerprint: '293d6664',
      why: 'C, D: re-asked the last lesson\'s fee gap with a wrong answer key ($18,000 vs about $25,500); now applies the load, this lesson\'s new fee.',
      patch: {
        question: 'Jenna puts $4,000 into a fund with a 5% load. How much of her money actually gets invested?',
        options: ['$3,800', '$4,000', '$4,200', '$3,995'],
        correct: 0,
        explanation: '5% of $4,000 is $200, and the load comes out before anything is invested, so $3,800 is left to invest.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 7 (dragSort). DEFECT [A]: small-cap, large-cap, investment-grade corporates, T-bills and
     * commercial paper are taught nowhere on the phone. Same task (most expected growth to least), in the
     * four fund types deck 2 now teaches, in its order.
     */
    [`${K}:8`]: {
      fingerprint: '297e440a',
      why: 'A: sorted fund types in untaught jargon (small-cap, T-bills, commercial paper); now the four types deck 2 teaches.',
      patch: {
        prompt: 'Order these funds from most expected growth over many years to least:',
        items: ['Stock fund', 'Balanced fund (stocks and bonds)', 'Bond fund', 'Money market fund'],
      },
    },

    /*
     * Screen 8 (scenario). DEFECT [A, D]: assumed a 401(k) (lesson 10), leaned on target-date funds that
     * only the vocab had shown, promised "automatic rebalancing" (lesson 9 material), and the money market
     * outcome claimed "after inflation, you barely break even", which its own numbers do not show. Now the
     * same three funds, the long time horizon from lesson 2, and the learner has to connect 2065 to about
     * 40 years away. It asks which fund is BUILT for the situation, not what anyone should buy (3.3).
     */
    [`${K}:9`]: {
      fingerprint: '93635626',
      why: 'A, D: assumed an untaught 401(k) and rebalancing, with an unsupported inflation claim; now a long time horizon matched to what each fund is built for.',
      patch: {
        situation: 'Sam is 22 and investing money he will not need for about 40 years. He wants one fund he never has to adjust himself. Which fund is built for that?',
        choices: [
          {
            label: 'A money market fund, a very safe kind',
            outcome: 'Very safe, but it is made for parking cash, not for 40 years of growth. Over that long, slow growth can fall behind rising prices.',
            correct: false,
          },
          {
            label: 'A target-date fund for the year 2065',
            outcome: 'Yes. 2065 is about 40 years away. The fund starts mostly in stocks, which have time to climb back from drops, then shifts toward bonds by itself.',
            correct: true,
          },
          {
            label: 'An active fund with a star manager and a 1.2% fee',
            outcome: 'He would pay a higher fee every year and still have to adjust his own mix as he ages. Over 15 years, most active funds buying big US companies trailed the index.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Screen 9 (slider). DEFECT [B, C]: the 92% figure again, answered by recalling one number. Now NAV
     * used a new way: it is the price of a share, so it turns money into shares. Range 0 to 100: the
     * slider starts at 50 and passes within 15, so it neither passes untouched nor accepts a guess of 50.
     */
    [`${K}:10`]: {
      fingerprint: 'f292d5a1',
      why: 'B, C: the 92% figure a fourth time; now uses NAV as the price of a share to turn money into shares.',
      patch: {
        question: "A fund's NAV today is $25. Ana puts in $2,000, and the fund has no load. How many shares does she get?",
        min: 0,
        max: 100,
        correct: 80,
        unit: ' shares',
        explanation: '$2,000 divided by $25 a share is 80 shares. With a load, part of her money would come out first, so she would get fewer.',
      },
    },

    /*
     * Screen 10 (match). DEFECT [A]: VFIAX, Fidelity Magellan and Peter Lynch, money market and balanced
     * funds were never taught on the phone, and two pairs named products by ticker (3.3). Now it pairs
     * this lesson's ideas with the last lesson's, so the learner has to tell them apart: a mutual fund's
     * one price against an ETF's all-day price, a load on each buy against the yearly expense ratio.
     */
    [`${K}:12`]: {
      fingerprint: 'b0b50030',
      why: 'A: matched untaught funds by ticker (VFIAX, Magellan); now sets this lesson\'s ideas against the last one\'s (ETF, expense ratio).',
      patch: {
        title: 'Match each one to how it works',
        pairs: [
          ['Mutual fund', 'One price for the whole day, set after the market closes'],
          ['ETF', 'A price that keeps changing all day, like a stock'],
          ['Load fee', 'A cut taken each time you buy, before it is invested'],
          ['Expense ratio', 'A small cut taken every single year'],
          ['Target-date fund', 'Moves from stocks toward bonds as its year nears'],
        ],
      },
    },
  },

  /*
   * The mastery challenge. Each question states what it needs (it is recalled out of context in later
   * warmups) and tests something this lesson taught, one step past the practice screens. c1 (the load on
   * $20,000, an apply the audit passed) is unchanged; the vocab now teaches "front-end load".
   */
  challenge: {
    // DEFECT [A]: Magellan's investors earning about 7% is never shown, and why (buying after hot streaks)
    // is lesson 19. Now NAV used one step further: it follows what the fund owns (IF1: a stock's worth
    // goes up or down, so a fund of stocks does too).
    [`${K}:c0`]: {
      fingerprint: '33266214',
      why: 'A: asked an untaught fact about Magellan investors; now asks how NAV moves when what the fund owns rises.',
      patch: {
        question: 'A fund owns $300 million of stocks, owes nothing, and has 10 million shares. Its stocks rise to $330 million. What happens to its NAV?',
        options: ['It goes from $30 to $33', 'It stays at $30 all year', 'It drops from $30 to $27', 'It goes from $30 to $330'],
        correct: 0,
        explanation: 'NAV is what the fund owns, minus what it owes, divided by its shares, so $330 million divided by 10 million is $33.',
      },
    },
    // DEFECT [B, D]: restated the NAV definition, and two wrong options were padded with filler ("from a
    // traditional portfolio management perspective"). Now it asks which fund type is safest, which needs
    // deck 2's types, not a definition.
    [`${K}:c2`]: {
      fingerprint: 'ebdd1a48',
      why: 'B, D: restated the NAV definition with filler-padded options; now asks which fund type swings least.',
      patch: {
        question: 'Which kind of fund usually has the smallest swings in value, and the lowest return?',
        options: ['A money market fund', 'A stock fund', 'A balanced fund', 'A bond fund'],
        correct: 0,
        explanation: 'A money market fund makes very short loans to very safe borrowers, and less risk comes with less expected return.',
      },
    },
    // DEFECT [C]: the fifth 92%. Now WHY a target-date fund shifts (deck 2 card 3 and the vocab teach the
    // reason), one step past the match's "what", which a learner could otherwise answer by word-matching.
    [`${K}:c3`]: {
      fingerprint: 'f54d9aad',
      why: 'C: the 92% figure a fifth time; now asks why a target-date fund shifts toward bonds as its year nears.',
      patch: {
        question: 'Why does a target-date fund move toward bonds as its year gets closer?',
        options: ['Less time is left to climb back from a drop', 'Bonds grow faster than stocks over time', 'Stocks stop growing after about 40 years', 'The manager expects a big drop near that year'],
        correct: 0,
        explanation: 'Near its year, there is less time to wait for stocks to climb back from a drop, so the fund shifts toward steadier bonds.',
      },
    },
    // DEFECT [A] (warmup recall only): assumed a 401(k) (lesson 10), and every wrong option was a long
    // argument while the right one was a bare name. Now why active funds cost more, which deck 2 taught.
    [`${K}:c4`]: {
      fingerprint: 'f87008c2',
      why: 'A: assumed an untaught 401(k), with argued wrong options; now asks which fund charges more and why.',
      patch: {
        question: 'Two funds hold similar big US companies. One is an active fund and one is an index fund. Which usually has the higher yearly fee?',
        options: ['The active fund, which pays a manager to pick', 'The index fund, which holds more companies', 'Both charge the same yearly fee', 'Neither charges any yearly fee'],
        correct: 0,
        explanation: 'An active fund pays a manager to research and pick stocks, while an index fund just copies a list, so the active fee is usually higher.',
      },
    },
  },
};

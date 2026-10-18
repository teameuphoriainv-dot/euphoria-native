/**
 * Investing Fundamentals lesson 20, "Evaluating Investment Fees": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF20). The lesson never said it
 * builds on the index funds lesson (the expense ratio) and the mutual funds lesson (the load): deck 1 defined
 * the expense ratio a third time and the vocab re-taught the load as "sales load". Its only new ideas
 * (fees that stack, the 12b-1 fee inside the expense ratio, an advisor's fee on top, the fiduciary) were
 * under-asked while old ones repeated: a fourth fee-gap calculation with wrong figures ($560,000 where the
 * stated inputs give about $673,000), the 92% figure a fifth time, Buffett's bet and Morningstar again (both
 * only in a tapReveal the practice cap cuts, and both already asked in the index funds lesson). Deck 1's fee
 * grid was garbled (every row read "12b-1"), its idea card was a fragment ("On $100,000 that's $660 versus
 * $30 a year."), and the hook chart read "Year 15: Year 0". The dragSort key ranked a one-time 5.75% load
 * above a 1.5% yearly fee, against the lesson's own point; c3's marked $6,100 disagreed with its own
 * explanation ($6,045); c4 rested on a "suitability standard" never taught.
 *
 * ONE MORE, FOUND WHILE CHECKING THE HOOK. The lesson's headline, "a 1% fee on $100,000 over 30 years costs
 * $208,000, not $30,000", is the SEC's fee example misread: in the SEC's example $208,000 is what $100,000
 * BECOMES in 20 years at 4% with a 0.25% fee, and "nearly $30,000" is how much LESS a 1% fee leaves. At the
 * lesson's own 8% for 30 years a 1% fee costs about $245,000 (1.08^30 vs 1.07^30), so $208,000 matched no
 * calculation. The hook, deck 1's takeaway and the scene's last beat all carried it. The hook now shows the
 * SEC's real example, labelled, and the wrong figure is gone from every screen (CONSTITUTION 3.1).
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling the two fund fees the learner already has (the expense
 * ratio every year, the load once) and says what is new, then teaches the advisor's fee on top, the 12b-1
 * fee inside the expense ratio, and the total of everything (a readable chart in place of the garbled one).
 * Deck 2 recalls compound growth in IF1's words, keeps the authored fee scene, adds that a percent fee grows
 * with your money, and teaches "fiduciary" as the law states it. The questions then climb: recall the load
 * and the expense ratio on new numbers (screen 3), combine the 12b-1 and advisor ideas (6), compare one-time
 * against yearly fees over 30 years (7), judge an uncle's advisor (8), price the growth a fee gives up (9),
 * and check five statements, each with its reason (10). The challenge is self-contained and asks only this
 * lesson: two fees in dollars, why a yearly fee costs more than it looks, what the expense ratio leaves out,
 * a load plus yearly costs, and what a fiduciary is.
 *
 * SOURCES. Every figure is this lesson's own (the 5% and 5.75% loads, 1.2% and 1.1% expense ratios, the
 * 0.75% fund holding a 0.25% 12b-1 fee, 0.8% advertised plus about 0.3% of the fund's own trading, the 1%
 * and 1.5% advisor fees, 0.66%, 0.03%, $1,000 growing to $10,063 at 8% for 30 years) or plain arithmetic on
 * a labelled Example. Three facts are from official pages, fetched 2026-10-16 and cited beside the strings
 * that use them:
 *   - investor.gov, "How Fees and Expenses Affect Your Investment Portfolio": the $100,000 / 4% / 20-year
 *     example ($208,000 with a 0.25% fee, $198,000 with 0.50%, $179,000 with 1%), the advisory fee as "an
 *     ongoing annual fee based on the value of your portfolio", and the question "How do you get paid?".
 *     https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated
 *     (WebFetch got HTTP 403 on this page; it was read with curl, and the figures match a recomputation.)
 *   - SEC bulletin PDF of the same title: 12b-1 fees are among the ongoing fees counted in the expense ratio,
 *     and "As the investment portfolio grows over time, so does the total amount of fees you pay."
 *     https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf
 *   - SEC fiduciary interpretation (IA-5248, 2019): "Under federal law, an investment adviser is a
 *     fiduciary", who "must, at all times, serve the best interest of its client and not subordinate its
 *     client's interest to its own". The same page says the duty "does not necessarily require an adviser to
 *     recommend the lowest cost investment product", so the lesson's definition ("recommending the
 *     lowest-cost suitable investments regardless of their own compensation") is not repeated here.
 *     https://www.sec.gov/files/rules/interp/2019/ia-5248.pdf
 * Nothing tells the learner what to buy (3.3): the uncle scenario asks which point is fair, and the answer
 * is to compare the fees and ask how the advisor is paid, which is the SEC's own guidance.
 *
 * Relative imports so the pins load it under plain node.
 */
import type { LessonFixes } from './types';

const K = 'investing-fundamentals:20';
const ACCENT = 'green';

export const fixes: LessonFixes = {
  key: K,
  summary:
    'IF20 re-taught the expense ratio and the load, re-asked the fee gap (with wrong figures), the 92%, Buffett and Morningstar, ranked a one-time load above a yearly fee, and headlined a misread SEC figure; it now recalls the two fees the learner knows, teaches the advisor fee, the 12b-1 fee, the total cost and the fiduciary, and asks only that, climbing from recall to compare.',

  decks: {
    /*
     * Deck 1 (screen 2), "Fee anatomy". Derived, it was: an idea card that was a fragment ("On $100,000
     * that's $660 versus $30 a year."), the expense ratio defined a third time in jargon ("annual percentage
     * of your investment assets ... administration, and operating costs"), a fee grid whose every row read
     * "12b-1" (audit systemic 8), a folded stakes chart with figures no step explains ("-$19.5K", "$420K+ more
     * in your pocket"), and the takeaway "it costs about $208,000", the misread SEC figure (header). Nothing
     * said the expense ratio and the load were already known (audit: no recall, taughtTwice).
     * Now: card 1 recalls the two fees from the index funds and mutual funds lessons and says what is new;
     * then the advisor's fee (on top) and the 12b-1 fee (inside), the two new fees every question below
     * leans on; then the authored "advertise 0.80%, truly cost 1.10%" plus an advisor's 1%, added up as a
     * labelled Example chart; then the takeaway.
     */
    [`${K}:1:c6cc4d6c`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Fee anatomy',
      title: 'Every fee you might pay',
      cards: [
        {
          kind: 'idea',
          // The index funds lesson (IF6) taught the expense ratio; the mutual funds lesson (IF7) taught the
          // load, "taken before your money is invested", against the yearly expense ratio.
          title: 'Two fund fees you already know',
          body: 'The expense ratio comes every year. A load comes once. Today: the other costs, added up.',
          scene: {
            archetype: 'fee',
            accent: ACCENT,
            explain: 'From the index fund and mutual fund lessons: a fund takes its expense ratio every year, and some funds take a load when you buy.',
          },
        },
        {
          kind: 'term',
          term: 'Advisory fee',
          // investor.gov: an adviser "may charge you an ongoing annual fee based on the value of your
          // portfolio". The vocab: "Charged in addition to underlying fund expense ratios".
          // https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated
          plain: 'A yearly fee an advisor, someone you pay to manage your investments, takes as a percent of all of it.',
          scene: { archetype: 'split', accent: ACCENT, explain: "Example: 1% of $50,000 is $500 a year. You pay it on top of the fund's own fee." },
        },
        {
          kind: 'term',
          term: '12b-1 fee',
          // The vocab: "An annual marketing and distribution fee embedded within a fund's expense ratio, used to
          // pay for advertising and broker compensation", and its example (a 0.75% fund including 0.25%). The
          // SEC bulletin lists 12b-1 fees among the ongoing fees that make up the expense ratio.
          // https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf
          plain: "A yearly charge a fund uses for ads and to pay the people who sell it. It's already in the expense ratio.",
          scene: { archetype: 'crowd', accent: ACCENT, explain: 'Example: a fund with a 0.75% expense ratio can include a 0.25% 12b-1 fee. You pay 0.75% in all, not 1%.' },
        },
        {
          kind: 'chart',
          title: 'Example: what you really pay',
          // The authored grid's own explains: "Hidden costs are the trading the fund does inside itself, and
          // they never appear on the fee page ... A fund can advertise 0.80% and truly cost 1.10%", and the
          // vocab's "she was paying 2.1% annually". The grid's "1% advisor plus 0.80% fund plus 0.25%
          // marketing fee is 2.05%" counted the 12b-1 fee twice (its own row says it is inside), so the 2.1%
          // here adds only what is separate. Screen 6 asks exactly that trap.
          visual: {
            type: 'comparison',
            title: 'Example: what you really pay',
            rows: [
              { label: "Fund's expense ratio", value: '0.8%', explain: 'The fund takes this every year. A 12b-1 fee, if the fund has one, is already inside this 0.8%.' },
              { label: "Fund's own trading", value: 'About 0.3%', explain: "The cost of the buying and selling the fund does itself. It is not in the expense ratio, so the fund's label leaves it out." },
              { label: "Advisor's fee", value: '1%', explain: 'Paid to the person managing your money, on top of what the fund takes.' },
              { label: 'Total each year', value: '2.1%', explain: "0.8% + 0.3% + 1% = 2.1%. On $10,000, that's $210 a year." },
            ],
            footer: 'Example numbers. Real funds vary.',
            sentiment: 'negative',
          },
        },
        {
          kind: 'takeaway',
          body: 'Your real yearly cost is all the fees added up, not just the one on the label.',
          scene: { archetype: 'gap', overlay: 'check', accent: ACCENT },
        },
      ],
    },

    /*
     * Deck 2 (screen 4), "Fee impact". Derived, it was: "Small fee differences create enormous wealth gaps
     * over decades."; a Fiduciary Standard term of 215 characters (budget 110) that also overstated the law
     * ("the most cost-effective ... investments", which the SEC says the duty does not require); and the
     * placed scene, whose last beat repeated the misread "$208,000" (header). Compound growth, the idea the
     * whole deck runs on, was never named as the one the learner met in lesson 1's ledger.
     * Now: card 1 recalls compound growth in IF1's words and turns it around; the authored scene, copied as
     * placed (parts/scene.ts) with its first four beats and without the fifth (the misread figure); a card
     * that a percent fee grows with your money (the SEC's line); "fiduciary" as the law states it, with the
     * SEC's question to ask; the takeaway. Screens 7 and 9 and challenges c1 and c4 lean on these.
     */
    [`${K}:3:2435b273`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Fee impact',
      title: 'Why fees cost more than they look',
      cards: [
        {
          kind: 'idea',
          // IF1's Compound growth: "When the money you gained starts growing too", its ledger $5.00, $5.25, $5.51.
          title: 'Compound growth, working against you',
          body: 'You know gains start growing too. Money paid out in fees never gets that chance.',
          scene: { archetype: 'leak', accent: ACCENT, explain: "When you learned compound growth, Maya's gains went $5.00, then $5.25, then $5.51, because each gain kept growing." },
        },
        {
          kind: 'interactive',
          // The placed scene (parts/scene.ts, 'investing-fundamentals:20:3'), beats 1 to 4 exactly as placed.
          // Beat 5 ("A 1% annual fee on $100,000 costs $208,000 over 30 years, not $30,000.") is left out: it is
          // the misread SEC figure. Beat 4 is right: $1,000 at 8% for 30 years is $10,063 (1.08^30 = 10.063).
          spec: {
            kind: 'scene',
            prompt: 'Watch the idea play out',
            beats: [
              {
                caption: "The reason fees are so devastating isn't the fee itself, it's the compound growth you lose on the money that went to fees.",
                atlas: 'thinking',
                cast: [{ actor: 'kit:fee:green', do: 'play', to: 'center' }],
              },
              {
                caption: "When you pay $1,000 in fees this year, you don't just lose $1,000.",
                atlas: 'watching',
                cast: [
                  { actor: 'kit:fee:green', do: 'exit' },
                  { actor: 'px:coin', do: 'enter', to: 'center', atMs: 200 },
                ],
              },
              {
                caption: 'You lose the $1,000 plus everything that $1,000 would have earned over the next 20-30 years.',
                atlas: 'sad',
                cast: [
                  { actor: 'px:coin', do: 'slide', to: 'left' },
                  { actor: 'kit:compound:red', do: 'play', to: 'right', atMs: 300 },
                ],
              },
              {
                caption: 'At 8% growth, a single $1,000 fee today costs you $10,063 over 30 years.',
                atlas: 'whoa',
                cast: [
                  { actor: 'kit:compound:red', do: 'exit' },
                  { actor: 'px:coin', do: 'count', to: 'center', n: 10, derivedFrom: ['$10,063', '$1,000'], atMs: 200 },
                ],
              },
            ],
            course: 'investing-fundamentals',
          },
        },
        {
          kind: 'idea',
          // SEC bulletin: "As the investment portfolio grows over time, so does the total amount of fees you pay."
          // https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf
          title: 'The fee grows with your money',
          body: "It's a percent, taken every year. Example: 1% of $10,000 is $100. Of $20,000, it's $200.",
          scene: { archetype: 'growth', accent: ACCENT, explain: 'So a yearly fee is taken again and again, on a bigger pile each time your money grows.' },
        },
        {
          kind: 'term',
          term: 'Fiduciary',
          // SEC IA-5248: "Under federal law, an investment adviser is a fiduciary" and "must, at all times, serve
          // the best interest of its client and not subordinate its client's interest to its own".
          // https://www.sec.gov/files/rules/interp/2019/ia-5248.pdf
          plain: 'Someone who must, by law, act in your best interest and not put their own pay ahead of yours.',
          // investor.gov's suggested question: "How do you get paid? By commission?" The lesson's own scenario
          // has an advisor who is "NOT a fiduciary".
          // https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated
          scene: { archetype: 'rulebook', accent: ACCENT, explain: "Not every advisor is one. The US government's guide to fees suggests asking any advisor: how do you get paid?" },
        },
        {
          kind: 'takeaway',
          body: 'A yearly fee costs what it takes, plus all the growth that money would have made.',
          scene: { archetype: 'compound', overlay: 'check', accent: ACCENT },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook (screen 1). Its fact was the misread SEC figure (header) and its chart was garbled: rows
     * "$1,006K: $100,000 invested at 8% return over 30 years", "Year 15: Year 0", "Year 30: Year 0" (audit
     * systemic 8). Now the SEC's own example, as three readable bars titled "Example" (the hook does not
     * render a footer, so the label is in the title).
     */
    [`${K}:0`]: {
      fingerprint: '57b5c850',
      why: 'D: the hook headlined a misread SEC figure (1% "costs $208,000") over a garbled chart; now the SEC example itself, readable and labelled.',
      patch: {
        // investor.gov fee bulletin: $100,000 growing 4% a year for 20 years ends near $208,000 with a 0.25%
        // fee, $198,000 with 0.50%, $179,000 with 1%.
        // https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated
        fact: 'In a US government example, $100,000 grows 4% a year for 20 years. With a 0.25% yearly fee it ends near $208,000. With a 1% fee, near $179,000.',
        outcome: "You'll see the fees beyond the two you know, add them up, and learn who must put your interests first.",
        visualDescription: 'Three bars: $100,000 after 20 years at 4% a year, with a 0.25%, 0.50% or 1% yearly fee.',
        visual: {
          type: 'bars',
          title: 'Example: $100,000 after 20 years',
          items: [
            { label: '0.25% fee', value: 208, displayValue: '$208,000', explain: 'The smallest yearly fee of the three. The $100,000 grew to about $208,000.' },
            { label: '0.50% fee', value: 198, displayValue: '$198,000', explain: 'Same money, same 4% a year. A quarter of a percent more in fees left about $10,000 less.' },
            { label: '1% fee', value: 179, displayValue: '$179,000', explain: 'Nearly $30,000 less than with the 0.25% fee, from the same $100,000 growing the same 4% a year.' },
          ],
          footer: 'Source: SEC investor bulletin on fees.',
          sentiment: 'negative',
        },
      },
    },

    /*
     * Screen 3, recall on new numbers. The 12b-1 fee and the sales load were asked before any readable card
     * (the grid was garbled) (E), and the right option was 102 characters against 37 because it carried its
     * own math (D). Now it asks only the two fees the learner already knows, which deck 1 just recalled, and
     * the options are the same shape; one wrong option charges the yearly fee on money the load took. It asks
     * what the expense ratio takes in year 1, not "the first year's fee", since the load is also a first-year fee.
     */
    [`${K}:2`]: {
      fingerprint: '6216a3da',
      why: 'D, E: the 12b-1 fee came before any readable card and the right option carried its own math; now the load and expense ratio, with equal options.',
      patch: {
        question: "Example: you put $50,000 into a fund with a 5% load and a 1.2% expense ratio. How much gets invested, and what does the expense ratio take in year 1?",
        options: ['$47,500 invested, $570 fee', '$50,000 invested, $600 fee', '$47,500 invested, $600 fee', '$45,000 invested, $540 fee'],
        correct: 0,
        explanationCorrect: 'Yes. The load takes 5% of $50,000, $2,500, first, so $47,500 is invested, and 1.2% of $47,500 is $570.',
        explanationWrong: 'The load comes out first: 5% of $50,000 is $2,500, leaving $47,500. The yearly fee is 1.2% of that, $570.',
        explainWhenRight: true,
      },
    },

    /*
     * The vocab (screen 5). Every question was "Which term means: <the definition shown seconds earlier>"
     * (B); the expense ratio was on its third definition and "sales load" re-taught the mutual funds
     * lesson's load (C); "Fiduciary" overstated the law (header); and the Total Cost example (2.35%) counted
     * the 12b-1 fee twice. Now the four NEW words only, in deck 1 and 2's plain words, each asked as a
     * situation that never names its term. With four terms every one is asked.
     */
    [`${K}:4`]: {
      fingerprint: '006c0af8',
      why: 'B, C: the quiz echoed each definition and re-taught the expense ratio and the load; now only the four new words, asked as situations.',
      patch: {
        terms: [
          {
            term: 'Advisory Fee',
            definition: 'A yearly fee an advisor, someone you pay to manage your investments, takes as a percent of all of it.',
            example: "Example: a 1% advisory fee on $50,000 is $500 a year, on top of the fund's own fee.",
            sentence: "It comes on top of the fund's expense ratio, every year.",
            ask: 'Which word fits? Every year, 1% of all your money goes to the person who manages your investments.',
          },
          {
            term: '12b-1 Fee',
            definition: "A yearly charge a fund uses for ads and to pay the people who sell it. It's already inside the expense ratio.",
            example: 'Example: a fund with a 0.75% expense ratio can include a 0.25% 12b-1 fee. You pay 0.75% in all.',
            sentence: "It's part of the expense ratio, so you don't add it again.",
            ask: "Which word fits? Part of your fund's yearly fee pays for the fund's own ads.",
          },
          {
            term: 'Fiduciary',
            definition: 'Someone who must, by law, act in your best interest and not put their own pay ahead of yours.',
            example: "Example: a fiduciary can't pick a fund for you just because it pays her more.",
            sentence: 'The law says they must put your interest first.',
            ask: 'Which word fits? Fund A pays your advisor more, but Fund B is better for you. By law, she has to put you first.',
          },
          {
            term: 'Total Cost of Ownership',
            definition: "Everything an investment costs you in a year: the fund's fee, its own trading costs and any advisor's fee.",
            example: 'Example: a 0.8% fund fee, about 0.3% of trading costs and a 1% advisor fee add up to 2.1% a year.',
            sentence: 'It adds up every fee, not just the one on the label.',
            ask: 'Which word fits? Fund fee 0.5%, its own trading 0.2%, your advisor 1%. Altogether you pay 1.7% a year.',
          },
        ],
      },
    },

    /*
     * Practice 1 (screen 6), apply. The fourth fee-gap calculation in the course (C), with figures that do
     * not follow from its inputs (about $673,000, not $560,000) and a right option that carried them (D).
     * Now it combines deck 1's two new fees: the 12b-1 fee sits inside the expense ratio, the advisor's fee
     * goes on top. 2.05% is the trap of counting the 12b-1 fee twice. The question sets the fund's own trading
     * aside by name, since the vocab's Total Cost of Ownership just counted it.
     */
    [`${K}:6`]: {
      fingerprint: '7db46551',
      why: 'C, D: a fourth fee-gap sum with wrong figures in the right option; now it adds this lesson\'s two new fees, with the double-count trap.',
      patch: {
        question: "Example: a fund's expense ratio is 0.8%, and 0.25% of that is a 12b-1 fee. Your advisor charges 1% a year. Leaving out the fund's own trading, what do you pay a year?",
        options: ['1.8%', '2.05%', '1%', '0.8%'],
        correct: 0,
        explanation: "The 12b-1 fee is already inside the 0.8%, so add only the advisor's 1%: 0.8% + 1% = 1.8% a year.",
        explainWhenRight: true,
      },
    },

    /*
     * Practice 2 (screen 7), compare. The key ranked a one-time 5.75% load ABOVE a 1.5% yearly fee, the
     * opposite of the lesson's point (1.5% a year for 30 years takes about 36% of the ending value; 5.75% once
     * takes 5.75%), and each item carried its own reason (D); "trading commissions" is never taught. Now four
     * labelled fees, re-keyed by what they take over 30 years (36.5%, 18%, 5.75%, 0.9%, the same at any
     * return). Each adjacent round is a real compare: yearly vs yearly, yearly vs once, once vs a tiny yearly.
     */
    [`${K}:8`]: {
      fingerprint: '4000a505',
      why: 'D: the key ranked a one-time load above a bigger yearly fee, against the lesson, and items carried their reasons; now re-keyed and bare.',
      patch: {
        prompt: 'Example: the same money, invested for 30 years. Order these from costing you the most to the least.',
        items: ['A 1.5% advisor fee, every year', 'A 0.66% fund fee, every year', 'A 5.75% load, taken once', 'A 0.03% fund fee, every year'],
      },
    },

    /*
     * Practice 3 (screen 8), judge. The right option ran 177 characters against 52 and carried every number
     * (D), including "over $200,000" for a return it never stated and the 92% again. Now three options of
     * one length; the right one is the SEC's own guidance (compare the fees, ask how the advisor is paid,
     * via the fiduciary card), not a pick of what to buy (3.3).
     */
    [`${K}:9`]: {
      fingerprint: '2b76ed88',
      why: 'D: the right option was the only long one and carried unstated figures; now equal options and the fiduciary and fee ideas deck 2 taught.',
      patch: {
        situation: 'Your uncle\'s advisor picked a fund with a 5% load and a 1.1% yearly fee. A similar index fund has no load and a 0.03% fee. Your uncle says, "He\'s done this for 20 years, he knows best." What\'s a fair point to make?',
        choices: [
          {
            label: "Ask if he's a fiduciary, and add up each fund's fees",
            outcome: 'Right. A fiduciary must act in your uncle\'s best interest. And experience does not shrink a fee: 5% comes off first, then 1.1% every year.',
            correct: true,
          },
          {
            label: 'Trust him, his experience matters more than fees',
            outcome: 'Experience does not make a fee smaller. The 5% comes off on day one, and then about 1% more every year than the index fund.',
            correct: false,
          },
          {
            label: "Fees don't matter, all funds earn about the same",
            outcome: 'If two funds earn about the same before fees, the cheaper one leaves more, and the gap grows every year.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Practice 4 (screen 9), apply. The 92% figure for the fifth time in the course (C). Now the learner
     * prices what deck 2 taught: a fee gives up its growth. The doubling time is given, so it is three
     * doublings, not an exponent. The slider opens at its middle (10,000) and passes within 15% of its range
     * (13,000 to 19,000), so the start is never the answer and the near misses (one doubling short, $8,000;
     * the fee alone, $2,000) fail.
     */
    [`${K}:10`]: {
      fingerprint: '9bec5dbd',
      why: 'C: the 92% figure for the fifth time; now it prices the growth a fee gives up, the idea deck 2 taught.',
      patch: {
        question: 'Example: you pay a $2,000 fee. Left invested, that money would have doubled about every 9 years. What did the fee really cost you after 27 years?',
        min: 0,
        max: 20000,
        correct: 16000,
        unit: '$',
        explanation: '27 years is 3 doublings: $2,000 to $4,000 to $8,000 to $16,000. Paying the fee gave up all of it.',
      },
    },

    /*
     * Practice 5 (screen 10), check. The audit passed it, but its statements now rest on cards the phone no
     * longer shows: "lower-fee funds outperform across all categories" (Morningstar, only in the cut
     * tapReveal), "$30,000 over 30 years" (the misread SEC figure) and the 92% a sixth time. Statement 3 is
     * kept word for word; the others now check this lesson's ideas, and each says why.
     */
    [`${K}:11`]: {
      fingerprint: '2616d103',
      why: 'C, A: three statements rested on cut or misread facts (Morningstar, the $30,000, the 92%); now each checks this lesson, with its reason.',
      patch: {
        statements: [
          { s: 'A 12b-1 fee is charged on top of the expense ratio', a: false, explanation: "It's already part of the expense ratio, so you don't pay it twice." },
          { s: 'Money paid as a fee also gives up the growth it would have made', a: true, explanation: 'Fee money leaves your account, so it can never grow for you again.' },
          { s: 'A fiduciary advisor is legally required to act in your best interest', a: true, explanation: 'That is what a fiduciary is: the law says your interest comes first.' },
          { s: "An advisor's fee replaces the fund's expense ratio", a: false, explanation: "You pay both. The advisor's fee comes on top of the fund's own yearly fee." },
          { s: 'As your money grows, the same 1% yearly fee takes more dollars', a: true, explanation: '1% of $20,000 is $200, but 1% of $40,000 is $400.' },
        ],
      },
    },
  },

  challenge: {
    /*
     * c0 was the screen 6 question again, same numbers, a few screens later (C), its right option carrying
     * wrong figures (D). Now two yearly fees in dollars on new numbers, self-contained.
     */
    [`${K}:c0`]: {
      fingerprint: 'f6b69be0',
      why: 'C, D: repeated screen 6 with wrong figures in the right option; now two stacked yearly fees in dollars.',
      patch: {
        question: 'Example: you have $20,000 in a fund with a 0.5% yearly fee, and an advisor charges 1% a year. About how much do you pay in fees the first year?',
        options: ['$300', '$100', '$200', '$3,000'],
        correct: 0,
        explanation: "You pay both fees: 0.5% + 1% = 1.5%, and 1.5% of $20,000 is $300.",
      },
    },
    /*
     * c1 asked the 10-year figures of Buffett's bet: never on the phone (only in the cut tapReveal), already
     * asked in the index funds lesson, and the right option was 97 characters against 28 (A, C, D). Now why a
     * yearly fee costs more than "1% times 30 years", which both deck 2 cards answer.
     */
    [`${K}:c1`]: {
      fingerprint: '64b82989',
      why: "A, C, D: Buffett's bet is never shown on the phone and the right option was the only long one; now why a yearly fee costs more than it looks.",
      patch: {
        question: 'Example: $100,000 grows every year, with a 1% yearly fee for 30 years. 1% of $100,000 is $1,000, times 30 is $30,000. Why does the fee cost far more?',
        options: [
          'The fee grows with your money, and you lose its growth',
          'The fee jumps from 1% up to 2% after ten years',
          'Fees are taken twice every year, not just once',
          "It doesn't, 1% a year for 30 years is $30,000",
        ],
        correct: 0,
        explanation: "As your money grows, 1% of it is more dollars each year, and every dollar paid in fees can't grow for you anymore.",
      },
    },
    /*
     * c2 asked Morningstar's finding: only in the cut tapReveal, already asked in the index funds lesson, and
     * the right option was 85 characters against 32 (C, D). Now which cost the expense ratio leaves out, which
     * sets deck 1's two facts against each other (the 12b-1 fee is inside it, the fund's own trading is not).
     */
    [`${K}:c2`]: {
      fingerprint: 'bbeb95f9',
      why: 'C, D: Morningstar was never shown on the phone and repeated the index funds lesson; now what the expense ratio leaves out.',
      patch: {
        question: "A fund's expense ratio is 0.8%. Which cost might you pay that is NOT inside that 0.8%?",
        options: ["The fund's own trading costs", "The fund's 12b-1 fee for ads", "Nothing, 0.8% covers it all"],
        correct: 0,
        explanation: "A 12b-1 fee is part of the expense ratio. The buying and selling the fund does itself costs extra, and it isn't in that 0.8%.",
      },
    },
    /*
     * c3 marked "$6,100 ($5,000 load + $1,100 ongoing costs on the remaining $95,000)", but 1.1% of $95,000
     * is $1,045, as its own explanation said: $6,045 (D). Options bare, the prompt in plain words.
     */
    [`${K}:c3`]: {
      fingerprint: '3f39df58',
      why: 'D: the marked $6,100 disagreed with its own explanation ($6,045) and the right option carried its math; now $6,045 with bare options.',
      patch: {
        question: 'Example: you put $100,000 into a fund with a 5% load. Its expense ratio is 0.8%, and its own trading costs about 0.3% more. What does the first year cost in all?',
        options: ['$6,045', '$5,000', '$1,100', '$800'],
        correct: 0,
        explanation: 'The load takes $5,000 first, leaving $95,000. Yearly costs of 0.8% + 0.3% = 1.1% on $95,000 are $1,045. Together, $6,045.',
      },
    },
    /*
     * c4 (warmup recall only) rested on the "suitability standard", never taught (A), and its right option
     * ran 218 characters against 39 (D). Now what a fiduciary is, as deck 2 states it, with short options.
     */
    [`${K}:c4`]: {
      fingerprint: '5a11c398',
      why: 'A, D: the suitability standard is never taught and the right option was the only long one; now what a fiduciary is.',
      patch: {
        question: 'An advisor tells you she is a fiduciary. What does that mean?',
        options: ['She must act in your best interest', 'She promises your money will grow', 'She can never charge you a fee', 'She may only pick index funds'],
        correct: 0,
        explanation: "A fiduciary must, by law, act in your best interest and not put her own pay ahead of yours. She can still charge fees, and nobody can promise growth.",
      },
    },
  },
};

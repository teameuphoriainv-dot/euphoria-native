/**
 * Investing Fundamentals lesson 14, "Growth vs Value Investing": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF14). The lesson never connected to
 * what a stock is (IF1) or to profit and dividends (IF13), and used "earnings" and "revenue" without ever
 * saying what they are. The first deck showed a P/E table before P/E was defined, its two sides unnamed,
 * plus a stakes chart whose dollars FALL under trend "up". PEG was asked on screen 3 but defined only in the
 * vocab on screen 5, and the shortener had cut "fairly" out of that prompt. Why rising rates hurt growth
 * stocks was never taught, yet a quiz and a challenge asked it. The practice asked a 1927 to 2023 figure the
 * phone never shows, GARP, "deep value" and Peter Lynch (only in a tapReveal the practice cap cuts), and a
 * scenario that rewarded timing the market from hindsight (the opposite of what IF8 teaches). The vocab quiz
 * echoed each definition (B) and quizzed "factor investing" (momentum, quality, size), which nothing teaches
 * or uses. The hook chart was garbled (a bar labelled "Value" showing "Growth").
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling IF1's stock (a piece of a company, worth more as the
 * company earns more) and IF13's profit, says what is new, then teaches P/E (naming "earnings"), growth vs
 * value, their typical numbers and PEG, so the PEG check on screen 3 asks only what was just taught. Deck 2
 * teaches style rotation as a timeline and why rates hit growth stocks harder, before any question asks it.
 * The practice then climbs: recall the rates effect in a new example, apply growth vs value to example
 * stocks, judge a friend's claim, compute a P/E, compare three stocks with the same P/E by PEG. Challenge
 * questions are self-contained and test only this lesson.
 *
 * SOURCES. Every fact is already in this lesson's authored steps: the hook (value led 2000 to 2010, growth
 * the decade after, 2022 rates "near zero to over 4%", growth fell 29%, growth back on top in 2023 and
 * 2024), step 1's chart (P/E 30 to 100+ vs 5 to 15, sales growth 20% vs 0 to 10% a year, "$60 for every $1
 * of yearly profit"), the vocab (P/E is price divided by earnings per share; PEG near 1 is fair, below 1 a
 * possible bargain; value stocks have a lower P/E and a higher dividend yield; 2022 Russell 1000 Value -7.5%,
 * Growth -29.1%) and the rates quiz's own explanation (growth prices depend on earnings far in the future,
 * which are worth less today when rates are higher). One fact is from FINRA "Stocks", fetched 2026-10-16:
 * "Most growth stock companies tend to plow gains directly back into the company rather than pay dividends",
 * https://www.finra.org/investors/investing/investment-products/stocks
 * Every made-up number is labelled "Example" (CONSTITUTION 3.1); nothing says what to do with money (3.3).
 */
import type { LessonFixes } from './types';

export const fixes: LessonFixes = {
  key: 'investing-fundamentals:14',
  summary:
    'IF14 never recalled what a stock is, showed P/E before defining it, asked PEG before teaching it, asked why rates hurt growth stocks without teaching it, asked GARP, Peter Lynch and a 1927 figure the phone never shows, and rewarded timing the market; it now recalls the stock and profit, teaches P/E, growth vs value, PEG and style rotation first, and every question asks only what was taught.',

  decks: {
    /*
     * Deck 1, "Two philosophies". Derived, it was: a comparison chart whose rows read "P/E: 30-100+ | P/E:
     * 5-15" with neither side named and P/E not yet defined; "Nvidia, Amazon and Tesla grow revenue 30-50%
     * yearly" (real companies, an unsourced figure presented as real, CONSTITUTION 3.1); a P/E term in
     * jargon ("earnings per share", never defined in the course); the folded stakes chart whose values FALL
     * ($100,000 to $79,000) under trend "up" and the footer "Captures returns from every cycle"; and the
     * riddle "The price tag is not the argument, the pair is." Screen 3 then asks PEG, which this deck never
     * mentioned (audit A, E).
     * Now: card 1 recalls IF1's stock in IF1's words and IF13's profit, and says what is new; P/E is defined
     * in plain words and names "earnings" (challenge c0 and later lessons use the word); growth and value are
     * named with WHY buyers pay a high P/E (challenge c3 asks it); the chart names each side, keeping the
     * author's ranges and explains (the sales row ties back to compound growth); PEG is taught here, before
     * its check on the next screen.
     */
    'investing-fundamentals:14:1:0768bc66': {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Two kinds',
      title: 'Is the price fair?',
      cards: [
        {
          kind: 'idea',
          // IF1's Stock term ("A small piece of a company that you own") and its "Good year" state ("earns
          // more. Now people would pay more for a piece"). IF13 taught that a dividend is paid out of profit.
          title: 'You know a stock is a piece of a company',
          body: "It's worth more when the company earns more profit. New today: is a stock's price fair?",
          scene: { archetype: 'split', accent: 'green', explain: 'Profit is the money a company keeps after paying its costs. In the dividends lesson, some of it was paid out to owners.' },
        },
        {
          kind: 'term',
          term: 'P/E ratio',
          // The vocab's own definition (stock price divided by earnings per share) and step 1's chart explain
          // ("you hand over $60 for every $1 of yearly profit"), so E is yearly profit, said once as "earnings".
          plain: "A share's price divided by the company's yearly profit (earnings) per share. What you pay for $1 of profit.",
          scene: { archetype: 'scale', accent: 'green', explain: "Profit per share is the company's yearly profit split evenly over all its shares. Example: a $40 share with $2 of profit per share has a P/E of 20." },
        },
        {
          kind: 'idea',
          // Vocab: growth stocks trade high "due to high future expectations"; value stocks have a "lower P/E,
          // higher dividend yield, and more stable (but slower) earnings growth".
          title: 'Growth stocks and value stocks',
          body: 'Growth: buyers expect fast profit growth and pay a high P/E. Value: slow growth, low P/E.',
          // FINRA "Stocks": "Most growth stock companies tend to plow gains directly back into the company
          // rather than pay dividends." https://www.finra.org/investors/investing/investment-products/stocks
          scene: { archetype: 'tradeoff', accent: 'green', explain: 'Most growth companies put their profit back into growing instead of paying dividends. Value stocks more often pay one.' },
        },
        {
          kind: 'chart',
          title: 'Typical numbers',
          // Step 1's own comparison chart, its two sides named. Ranges and explains are the author's; the
          // doubling times are arithmetic (1.2 to the 4th is 2.07; 1.05 to the 14th is 1.98).
          visual: {
            type: 'comparison',
            title: 'Typical numbers',
            rows: [
              { label: 'Growth stocks: P/E', value: '30 to 100+', explain: 'At a P/E of 60 you pay $60 for every $1 of yearly profit.' },
              { label: 'Value stocks: P/E', value: '5 to 15', explain: 'At a P/E of 10 you pay $10 for every $1 of yearly profit. Same $1 of profit, a sixth of the price.' },
              { label: 'Growth stocks: sales', value: 'Up 20%+ a year', explain: 'Sales are the money a company takes in. Growing 20% a year, they double in under four years. That is compound growth.' },
              { label: 'Value stocks: sales', value: 'Up 0 to 10% a year', explain: 'Sales growing 5% a year take about fourteen years to double.' },
            ],
            footer: 'Typical ranges. Real companies vary.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'term',
          term: 'PEG ratio',
          // Vocab: "P/E ratio divided by earnings growth rate ... PEG of 1.0 = fair value; below 1.0 = potential bargain".
          plain: "P/E divided by profit's yearly growth in % (for 30%, divide by 30). About 1 is fair. Higher is pricier.",
          scene: { archetype: 'anchor', accent: 'green', explain: 'Example: a P/E of 30, with profit growing 30% a year. 30 divided by 30 is a PEG of 1, a fair price.' },
        },
      ],
    },

    /*
     * Deck 2, "The rotation". Derived, it was: an idea card, a Style Rotation term in jargon ("alternate
     * periods of outperformance ... economic cycles, and sentiment"), and two beats: "Value's worst stretch was
     * 2010-2020" and "Interest rate changes are the strongest predictor of growth/value rotation" (a claim no
     * step supports). Nothing said which way rates push, or why, yet quiz s6 and challenge c1 ask exactly that
     * (audit A).
     * Now: the term in plain words; the hook's own history as four beats (so the scenario can use it); a
     * recall card for interest (IF1's Maya bond, $5 a year on $100, a 5% rate; met again in IF3 and IF4), not
     * a new term, because the next card and two questions depend on it; why rising rates hit growth stocks
     * harder, from the rates quiz's own explanation, with the reason in the card body itself (verifier
     * 2026-10-16: it lived only behind a tap); and the hook's "nobody knows" as the takeaway.
     */
    'investing-fundamentals:14:3:6c555c36': {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'The rotation',
      title: 'Taking turns',
      cards: [
        {
          kind: 'term',
          term: 'Style rotation',
          plain: 'When the lead switches between growth stocks and value stocks. One kind can lead for years.',
          scene: { archetype: 'cycle', accent: 'green', explain: 'Leading means doing better than the other kind over that stretch of time.' },
        },
        {
          kind: 'interactive',
          // The hook's bars and their explains, one beat each; the 2022 figures are the vocab's Russell 1000
          // Growth (-29.1%) and Value (-7.5%) returns.
          spec: {
            kind: 'timeline',
            prompt: 'Tap through who led',
            moments: [
              { label: '2000 to 2010: value stocks did better.', detail: '', sprite: 'patience' },
              { label: '2010 to 2021: growth stocks did better.', detail: '', sprite: 'growth' },
              { label: '2022: interest rates jumped. Growth fell about 29%, value about 7.5%.', detail: '', sprite: 'swing' },
              { label: '2023 to 2024: growth stocks led again.', detail: '', sprite: 'crowd' },
            ],
          },
        },
        {
          kind: 'idea',
          // A recall, not a new term: IF1's Maya lent Sunny Juice $100 and got "+$5 a year" (its Bond card
          // names that extra "interest"); the percent form is IF1's own ("5% is 5 cents of every dollar").
          title: "You know interest from Maya's bond",
          body: "Maya's $100 bond paid $5 a year, a 5% rate. When rates rise, money now earns more.",
          scene: { archetype: 'income', accent: 'green', explain: 'That percent is called the interest rate. Rates on loans and savings go up and down over the years.' },
        },
        {
          kind: 'idea',
          // The rates quiz's own explanation: growth stocks' "value depends on earnings far in the future. At
          // higher discount rates, those future earnings are worth less today." The reason sits in the body,
          // not only behind the tap; the 2022 figures are the vocab's Russell 1000 Growth and Value returns.
          title: 'Why growth stocks tend to fall more',
          body: 'So profit years away is worth less today. Growth stock prices depend on it most.',
          scene: { archetype: 'swing', accent: 'green', explain: 'When money now can earn more, profit you must wait years for is worth less today. In 2022 rates jumped: growth fell about 29%, value about 7.5%.' },
        },
        {
          kind: 'takeaway',
          // The hook's last bar: "Short on purpose, because nobody knows."
          body: 'The lead keeps switching, and nobody knows ahead of time when it will.',
          scene: { archetype: 'fork', accent: 'green' },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook. A bar was labelled "Value" while showing "Growth" (audit, systemic 8: garbled chart), its
     * explain said nobody who started in 2012 "had never once seen value win" (not a claim any step
     * supports), and the fact leaned on "FAANG" (jargon, never taught) and two percentages no step explains.
     * Now the bar reads its years, the 2022 explain uses the vocab's figures (the same ones deck 2 shows),
     * and the fact and promise are said plainly before any term is taught. The bar heights are decoration
     * with no unit, so no explain reads them as sizes (3.1; verifier 2026-10-16).
     */
    'investing-fundamentals:14:0': {
      fingerprint: '039a7b2f',
      why: 'D: the hook chart labelled a growth bar "Value", and the fact used untaught jargon (FAANG); now plain and readable.',
      patch: {
        fact: 'Two kinds of stocks keep taking turns. Value stocks did better from 2000 to 2010. Growth stocks did better from 2010 to 2021.',
        outcome: "You'll tell growth stocks from value stocks, check if a price is fair, and see why neither wins forever.",
        visual: {
          type: 'bars',
          title: 'Growth vs value: taking turns',
          items: [
            { label: '2000-10', value: 59, displayValue: 'Value', sprite: 'magnifier', explain: 'Value stocks led for a full decade, from 2000 to 2010.' },
            { label: '2010-21', value: 100, displayValue: 'Growth', sprite: 'rocket', explain: 'Growth stocks led for about eleven years, from 2010 to 2021.' },
            { label: '2022', value: 41, displayValue: 'Value', sprite: 'bear', explain: 'One single year. Interest rates went from near zero to over 4%, and growth stocks fell about 29% while value fell about 7.5%.' },
            { label: '2023-24', value: 71, displayValue: 'Growth', sprite: 'bull', explain: 'Growth is back on top two years later. Anyone who sold all their growth stocks at the end of 2022 missed this bar.' },
            { label: 'Next?', value: 18, displayValue: '???', sprite: 'question', explain: 'Short on purpose, because nobody knows. Every bar to the left looks obvious now and was just as unknown while it was happening.' },
          ],
          footer: 'Neither kind wins forever. The lead keeps switching.',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3, the PEG check. PEG was taught only in the vocab two screens later (A, E); the shortener cut
     * "fairly", so the prompt asked which is "more priced relative to growth" (D); the right option was the
     * only one stating a number (D). Deck 1 now teaches PEG; the options are bare and equal, so the learner
     * has to divide; and the made-up numbers are labelled.
     */
    'investing-fundamentals:14:2': {
      fingerprint: '09cb1dac',
      why: 'A, D, E: PEG was asked before it was taught, the prompt lost "fairly", and only the right option had a number; deck 1 now teaches PEG first.',
      patch: {
        question: 'Example: Stock A has a P/E of 50 and profit growing 50% a year. Stock B: P/E 10, growing 5%. Which price is fairer for its growth?',
        options: ['Stock A', 'Stock B', 'Both the same'],
        correct: 0,
        explanationCorrect: "Yes. A: 50 divided by 50 is a PEG of 1, a fair price. B: 10 divided by 5 is a PEG of 2. B's low P/E hides how slowly it grows.",
        explanationWrong: 'Divide each P/E by its growth. A: 50 divided by 50 is a PEG of 1. B: 10 divided by 5 is a PEG of 2. The lower PEG, Stock A, is fairer.',
        explainWhenRight: true,
      },
    },

    /*
     * The vocab. Each question was "Which term means: <the definition shown seconds earlier>" (B), the
     * definitions were jargon ("premium valuations", "estimated intrinsic value", "outperformance"), the
     * examples gave real-company figures no step sources (Apple $6.50 a share, Nvidia +122%, JPMorgan P/E 10)
     * presented as real (3.1), and "Factor Investing" (momentum, quality, size) is taught and used nowhere (A).
     * Now five terms in the decks' plain words with labelled examples, and each `ask` describes a new
     * situation (none names its term). With 5 terms VocabConversation asks indices [1, 4, 3, 0]: PEG, style
     * rotation, value, P/E.
     */
    'investing-fundamentals:14:4': {
      fingerprint: '33f7c3cf',
      why: 'A, B: the quiz echoed each definition and asked factor investing, which is never taught; now plain definitions, labelled examples and situation questions.',
      patch: {
        terms: [
          {
            term: 'P/E Ratio',
            definition: "A share's price divided by the company's yearly profit (earnings) per share. What you pay for $1 of profit.",
            example: 'Example: a $40 share of a company that makes $2 of profit a year per share has a P/E of 20.',
            sentence: 'A higher P/E means you pay more for each $1 of profit.',
            ask: 'Which word fits? A share costs $30, and the company makes $1 of profit a year for each share. The 30 is its...',
          },
          {
            term: 'PEG Ratio',
            definition: "P/E divided by profit's yearly growth in % (for 30%, divide by 30). About 1 is fair. Below 1 may be a bargain.",
            example: 'Example: a P/E of 30 with profit growing 30% a year is a PEG of 1.',
            sentence: 'It checks whether a high P/E is worth paying for the growth.',
            ask: 'Which word fits? You divide a P/E of 40 by profit growing 20% a year, and you get 2.',
          },
          {
            term: 'Growth Stock',
            definition: 'A share of a company whose profit grows much faster than most. Buyers expect more later, so they pay a high P/E.',
            example: 'Example: profit up 50% this year, and a P/E of 70.',
            sentence: 'Buyers pay a lot today for the profit they expect later.',
            ask: "Which word fits? A company's profit doubled in two years, and buyers pay 80 times its yearly profit for a share.",
          },
          {
            term: 'Value Stock',
            definition: 'A share of a company that grows slowly and costs less for each $1 of profit (a low P/E). It often pays dividends.',
            example: 'Example: profit up 3% a year, a P/E of 9, and a dividend.',
            sentence: 'It is cheaper for each $1 of profit, but it grows slowly.',
            ask: 'Which word fits? An old grocery chain grows 2% a year, its P/E is 8, and it pays owners part of its profit.',
          },
          {
            term: 'Style Rotation',
            definition: 'When the lead switches between growth stocks and value stocks. One kind can lead for years.',
            example: 'In 2022 US growth stocks fell about 29% and value stocks about 7.5%, after years of growth leading.',
            sentence: 'Nobody knows ahead of time when the lead will switch.',
            ask: 'Which word fits? Growth stocks did better for ten years, then value stocks took the lead.',
          },
        ],
      },
    },

    /*
     * Practice 1, recall in a new example. The answer leaned on "distant future earnings are worth less
     * today", which no screen taught (A); it was 112 characters against 55 (D); and its explanation opened
     * "Correct!" after wrong picks too (D). Deck 2 now teaches the direction and the reason. Asking "which
     * kind falls more" echoed deck 2's card title (verifier 2026-10-16), so it now gives two unnamed example
     * stocks and the learner has to use the reason (profit far away vs profit now) to pick.
     */
    'investing-fundamentals:14:6': {
      fingerprint: '2852942a',
      why: 'A, D: why rates hurt growth stocks was never taught, the right option was the only long one, and "Correct!" showed on wrong answers; now it applies the taught reason to two unnamed stocks.',
      patch: {
        question: "Example: rates jump from 1% to 5%. Stock X's price depends on profit expected in ten years. Stock Y makes steady profit now. Which likely falls more?",
        options: ['Stock X', 'Stock Y', 'Both the same', 'Neither, rates never touch stocks'],
        correct: 0,
        explanation: "Stock X. When rates rise, profit you must wait years for is worth less today, and X's price depends on it. Growth stocks are like X. That's what happened in 2022.",
        explainWhenRight: true,
      },
    },

    /*
     * Practice 2, apply. Each item carried its own label ("pure growth speculation", "deep value"), which
     * answered the sort (D), and "50x sales" was never taught (A). Now four labelled example stocks, P/E and
     * growth falling together, so every head-to-head round has one clear answer from deck 1's numbers. The
     * prompt is the only place the order rule lives, so it fits the 60-character prompt budget; the screen
     * shows it only once drag-sort.tsx renders spec.prompt (verifier 2026-10-16, a component fix for the lead).
     */
    'investing-fundamentals:14:8': {
      fingerprint: '97863352',
      why: 'A, D: the items named their own style, which answered the sort, and "50x sales" was untaught; now bare example numbers to read.',
      patch: {
        prompt: 'Example stocks. The more growth-like one comes first.',
        items: [
          'P/E of 80, profit up 50% a year',
          'P/E of 35, profit up 20% a year',
          'P/E of 18, profit up 8% a year',
          'P/E of 9, profit up 2% a year, pays a dividend',
        ],
      },
    },

    /*
     * Practice 3, judge. It rewarded a 60/40 tilt picked with hindsight in late 2021 (against IF8, where
     * timing the market almost never works), used "growth/value spread" and "dot-com" (never taught), and
     * the right option ran 120 characters against 68 (A, D). Now it asks what deck 2's history says about a
     * friend's claim; no option tells anyone what to do with money (3.3).
     */
    'investing-fundamentals:14:9': {
      fingerprint: '91b9b238',
      why: 'A, D: it rewarded timing the market from hindsight with untaught terms and a long right option; now it judges a claim against the taught history.',
      patch: {
        situation: 'Growth stocks have beaten value stocks for over ten years. Your friend says growth will win forever now. What do you tell them?',
        choices: [
          {
            label: 'The lead has switched before, and it could again',
            outcome: 'Right. Value led from 2000 to 2010, then growth. In 2022 value held up better. A long lead does not decide the next one.',
            correct: true,
          },
          {
            label: "They're right, ten years means growth won for good",
            outcome: 'A long lead can still end. Right after that run, in 2022, growth stocks fell about 29% and value about 7.5%.',
            correct: false,
          },
          {
            label: 'Value is sure to win next year instead',
            outcome: 'Nobody can be sure. Value held up better in 2022, but growth led again in 2023 and 2024.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Practice 4, compute. "Value beat growth by about 3 points a year since 1927" is never shown (A). Now
     * the learner computes deck 1's P/E for a labelled example, which no other question asks. The slider
     * opens at the middle of its range (number-line-model.ts) and passes within 15% of it, so 0 to 20 opens
     * on 10 and passes 12 to 18: the starting value is never the answer.
     */
    'investing-fundamentals:14:10': {
      fingerprint: '99540b47',
      why: 'A: the 1927 to 2023 figure is never shown; now it computes a P/E, as deck 1 taught.',
      patch: {
        question: 'Example: a share costs $45. The company makes $3 of profit a year for each share. What is its P/E?',
        min: 0,
        max: 20,
        correct: 15,
        unit: '',
        explanation: '45 divided by 3 is 15. You pay $15 for each $1 of yearly profit.',
      },
    },

    /*
     * Practice 5, compare. GARP, buybacks, "deep value" and "speculative growth" are never taught (A), and
     * the pairs named real companies with unsourced figures (3.1). Now three labelled examples with the SAME
     * P/E: only growth differs, so the learner sees that one P/E can be cheap or pricey (deck 1's PEG card).
     */
    'investing-fundamentals:14:12': {
      fingerprint: '00fe4f40',
      why: 'A: GARP, deep value and speculative growth are never taught; now three example stocks with one P/E, matched to their PEG.',
      patch: {
        title: 'Example stocks, all with a P/E of 20. Match each to its PEG.',
        pairs: [
          ['Profit grows 10% a year', 'PEG 2: pricey for its growth'],
          ['Profit grows 20% a year', 'PEG 1: fair for its growth'],
          ['Profit grows 40% a year', 'PEG 0.5: cheap for its growth'],
        ],
      },
    },
  },

  challenge: {
    /*
     * c0 stays as authored except its explanation, which said Cisco "never recovered its 2000 high", a
     * claim this lesson cannot keep checked (it may stop being true), and "a PEG above 2.0 is expensive", a
     * cut-off this lesson never teaches. Deck 1 names "earnings" as yearly profit, so the question reads.
     */
    'investing-fundamentals:14:c0': {
      fingerprint: '19db067b',
      why: 'D: the explanation claimed Cisco never recovered its 2000 high and used a PEG 2 cut-off the lesson never teaches.',
      patch: {
        explanation: "PEG = 196 divided by 30, about 6.5. A PEG near 1 is a fair price for the growth, so buyers paid far more than Cisco's fast growth justified. The stock later fell 86%.",
      },
    },
    /*
     * c1 asked about "discounting" and "present value" (never taught), and the right option ran 180
     * characters against 113 (A, D). Now it asks the reason deck 2 teaches, with options of similar length.
     */
    'investing-fundamentals:14:c1': {
      fingerprint: 'b6ad2dc1',
      why: 'A, D: discounting and present value are never taught and the right option was the only long one; now the reason deck 2 teaches.',
      patch: {
        question: 'In 2022, interest rates jumped and growth stocks fell much more than value stocks. Why were growth stocks hit harder?',
        options: [
          'Their price depends on profit years away, worth less when rates rise',
          'Higher rates instantly wipe out the profit of fast-growing companies',
          'Rates had nothing to do with it, it was pure luck that year',
          'The government chose to punish fast-growing companies on purpose',
        ],
        correct: 0,
        explanation: 'Growth stock prices depend on profit expected years from now. When rates rise, profit you must wait for is worth less today.',
      },
    },
    /*
     * c2 was answerable only from the hook's "value beat growth by 100%" (B), and its $8,000 and $20,000 are
     * figures no step shows. Now it tests what a P/E means, the lesson's base idea, recalled out of context
     * in later warmups.
     */
    'investing-fundamentals:14:c2': {
      fingerprint: '4aa7bfce',
      why: 'B: only derivable from the hook, with dollar figures the phone never shows; now it tests what a P/E means.',
      patch: {
        question: 'A stock has a P/E of 25. What does that tell you?',
        options: [
          'You pay $25 for each $1 of its yearly profit',
          'Its profit grows 25% every year',
          'It pays 25% of its price as dividends',
          'Its price rose 25% this year',
        ],
        correct: 0,
        explanation: 'P/E is the price of one share divided by the yearly profit for one share. A P/E of 25 means $25 of price for each $1 of profit.',
      },
    },
    /*
     * c3 asked why "GARP" and Peter Lynch's 29% are not used by everyone: neither is taught on the phone (A),
     * and the right option ran 224 characters against 143 (D). Now it applies deck 1's growth card to a
     * new pair: the same profit at different prices, so the learner must compute two P/Es and read what a
     * high one says about what buyers expect.
     */
    'investing-fundamentals:14:c3': {
      fingerprint: 'f5d778bd',
      why: 'A, D: GARP and Peter Lynch are never taught and the right option was the only long one; now it reads two P/Es as buyers\' expectations.',
      patch: {
        question: "Example: A and B each earn $2 of profit per share a year. A's share is $60, B's is $16. Which do buyers expect to grow faster?",
        options: ['Company A', 'Company B', 'Both the same, their profit is the same'],
        correct: 0,
        explanation: "A's P/E is 30 (60 divided by 2) and B's is 8. Buyers pay a high P/E when they expect profit to grow fast, as with a growth stock.",
      },
    },
    /*
     * c4 (warmup recall only) asked which mix gave "the smoothest returns" from 2000 to 2024, but the cash
     * option never falls, so it is the smoothest by any measure (D: two defensible answers); its options also
     * named the Nasdaq 100 and Russell 1000 Value (never taught), and its explanation cited unnamed "studies".
     * Now it asks the reason rotation gives for holding both kinds (IF5's spreading idea), as a reason, not a
     * recommendation (3.3), and the wrong options are the myths the lesson corrects.
     */
    'investing-fundamentals:14:c4': {
      fingerprint: 'c47c120e',
      why: 'D: the cash option was the smoothest by definition and untaught index names appeared; now it asks why rotation is a reason to hold both kinds.',
      patch: {
        question: 'Growth stocks and value stocks take turns leading. Why might someone own some of both?',
        options: [
          'Nobody knows which kind will lead next',
          'Growth stocks always win in the end',
          'Owning both means you can never lose money',
          'Value stocks always win in the end',
        ],
        correct: 0,
        explanation: 'The lead keeps switching, and nobody knows when. Owning both keeps some money in whichever kind is ahead, though both can still fall.',
      },
    },
  },
};

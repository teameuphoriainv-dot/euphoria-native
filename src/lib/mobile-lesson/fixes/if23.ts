/**
 * Investing Fundamentals lesson 23, "The Power of Long-Term Investing": app-only build-up fixes (fixes/types.ts
 * says why they live in their own module). Audit: scratchpad audit/if-progression.md, section IF23.
 *
 * WHAT WAS BROKEN. As the phone showed it, lesson 23 opened its first deck on a bare pointer ("All 22 lessons
 * lead here.") and never said that the risk lesson had already taught time horizon and the 1-year vs 20-year
 * odds. Its first chart was garbled (every row read "5 years: 1 year"), its word card was jargon ("Annualized
 * returns measured across every possible holding period"), and the market-timing deck re-taught lesson 8's
 * word from scratch, then asked the learner to guess "$10K" one line after a card that printed "$10K". Nearly
 * every question asked a number from the hook back (73%, +6.4%, $61,685, $28,260, $1.9 million): the microCheck,
 * the quiz, the match and three of the five challenge questions. The vocab quiz echoed each definition and
 * taught "Dollar Millionaire Math", which is not a real term. The sort printed "1." to "5." and each item's dollar
 * result, so the order was on screen. The scenario was the course's sixth "the market dropped, what do you do?"
 * with the same long "stay invested" answer, and challenge 3 asked why the best days cluster near the worst, an
 * idea that lived only in one scenario outcome, with a 148-character right option.
 *
 * WHAT IT ASSUMES. Lesson 1 (native-lessons/if1.ts): return, compound growth ("the money you gained starts growing
 * too"), insured savings vs investing. The risk lesson (fixes/if2.ts): time horizon, and its chart "Kept for 1
 * year ~26%, 10 years ~6%, 20 years 0%" of big US stocks losing money. The index fund lesson: an S&P 500 index
 * fund holds 500 big US companies. Market timing is said in one line, not re-taught, and the lesson's cards go
 * to what is new: why time narrows the range, the cost of missing the best days, and why those days are so hard
 * to dodge (they sit next to the worst ones).
 *
 * SOURCES. No fact here is new to the course. Every figure is this lesson's own authored content, read from the
 * raw synced steps (lesson-keys, investing-fundamentals 23): 73% of years up since 1926; one year from -43% to
 * +54%; no 20-year stretch negative; J.P. Morgan's $10,000 never sold to $61,685, and $28,260 / $17,826 / $11,474
 * when out on the 10 / 20 / 30 best days; about 5,040 trading days in 20 years; 7 of the 10 best days within two
 * weeks of the 10 worst. Two authored figures are NOT repeated in what is written here:
 *   - The hook chart's 5-, 10- and 20-year ranges (-3% to +28%, -1% to +20%, +6.4% to +17.9%). Its 1-year row
 *     is 1926 data (-43% is 1931) and the fact above it now says "since 1926", but those low ends come from a
 *     later start: since 1926 the worst 5 years lost about 12.5% a year (1928 to 1932) and the worst 20 years
 *     paid about 3% a year (1929 to 1948). The chart is replaced with rows that carry no new number (see screen
 *     1), and no question asks a range figure. "No 20-year stretch ended with a loss" is kept: it holds on
 *     either start, and the risk lesson already taught it.
 *   - "2003-2022" for the J.P. Morgan span, since it could not be checked against an official page; the strings
 *     say "20 years".
 * "$1.9 million" for $300 a month from 22 to 65 at 10% is replaced by "over $2 million": 43 years of $300 is
 * $154,800 put in, and at 10% a year it ends at $2.13 million (yearly deposits), $2.23 million (monthly, 10% a
 * year) or $2.57 million (monthly, 10% / 12); $1.9 million is the 40-year figure. Made-up numbers are labelled
 * "Example" (CONSTITUTION 3.1), every question is about a named person or the market, never what the learner
 * should do (3.3).
 */
import type { LessonFixes } from './types';

const KEY = 'investing-fundamentals:23';
const ACCENT = 'green';

export const fixes: LessonFixes = {
  key: KEY,
  summary:
    'IF23 opened on a pointer ("All 22 lessons lead here."), showed a garbled range chart, re-taught market timing, and asked its own hook numbers back (73%, +6.4%, $61,685, $28,260, $1.9M) with a fake vocab term and a numbered sort; now it recalls time horizon, teaches why time narrows the range and why the best days are hard to dodge, and asks why, apply and compare.',

  decks: {
    /*
     * Screen 2. The derived deck opened on "All 22 lessons lead here." (a pointer with no point), its range chart
     * lost its columns (rows read "5 years: 1 year", footer "1 year"), its word card was "Rolling Period Returns:
     * Annualized returns measured across every possible holding period of a given length" (two undefined words),
     * and nothing said WHY a longer hold narrows the range, which the microCheck now asks. The rewrite opens on
     * the risk lesson's time horizon in that lesson's own numbers (1 time in 4, never over 20 years), teaches the
     * why (good years make up for bad ones), says plainly that 5 and 10 years could still end lower (the quiz and
     * challenge 0 apply it), and ties the long view back to lesson 1's compound growth with an Example the third
     * challenge question compares. The hook already shows the range chart whole, so the garbled copy is dropped.
     */
    [`${KEY}:1:28552a02`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Holding longer',
      title: 'What time does to risk',
      cards: [
        {
          kind: 'idea',
          // The recall, named by its idea: fixes/if2.ts taught time horizon and charted "Kept for 1 year ~26%"
          // ("About 1 year in 4 ended lower") and "Kept for 20 years 0%" for big US stocks as a group.
          title: 'Remember time horizon?',
          body: 'Kept 1 year, big US stocks lost money 1 time in 4. Kept 20 years, never. Today: why.',
          scene: {
            archetype: 'patience',
            accent: ACCENT,
            explain: 'New today: why time narrows the range, and what jumping in and out costs.',
          },
        },
        {
          kind: 'idea',
          title: 'Bad years still come',
          // The authored "over any rolling 20-year period, it has NEVER produced a negative return. Not during
          // the Great Depression..." said as the reason: the crashes were inside those 20 years.
          body: 'But in every 20-year stretch since 1926, the good years made up for the bad ones.',
          scene: { archetype: 'swing', accent: ACCENT, explain: 'One year has no time to make up for a crash. Twenty years has had enough, every time.' },
        },
        {
          kind: 'term',
          term: 'Holding period',
          // The hook chart's 5- and 10-year rows say "a few lost", and the risk lesson taught that about 6% of
          // 10-year stretches lost money: shorter holds narrowed the range but did not close it. Card 1 just
          // recalled time horizon (IF2: how long you PLAN to stay invested), so the explain says how the two differ.
          plain: 'How long you actually keep an investment before selling. Kept 5 or 10 years, a few stretches still lost money.',
          scene: { archetype: 'scale', accent: ACCENT, explain: 'Time horizon is how long you plan to wait. Holding period is how long you really kept it.' },
        },
        {
          kind: 'idea',
          // Lesson 1's compound growth ("the money you gained starts growing too"), now over decades. The authored
          // vocab example said "$1.9 million"; 43 years of $300 at 10% is over $2 million on every way of
          // compounding it (header), so the card says that.
          title: 'Time also lets gains grow on gains',
          body: 'Example: $300 a month, age 22 to 65, is $154,800 put in. At 10% a year it tops $2 million.',
          scene: { archetype: 'compound', accent: ACCENT, explain: 'Most of that total is growth on earlier growth, not money put in.' },
        },
        {
          kind: 'takeaway',
          body: 'Time does two jobs: good years get to make up for bad ones, and gains get to grow.',
          scene: { archetype: 'growth', overlay: 'check', accent: ACCENT },
        },
      ],
    },

    /*
     * Screen 4. The derived deck opened on "See how missing just a few of the best trading days over 20 years
     * dramatically reduces your returns." (an instruction to look at something, not a fact), re-defined market
     * timing from lesson 8 in 160 characters, and its guess card asked for "$10K" in "?  invested ... $61,685",
     * a figure the deck's own source printed. The rewrite says market timing in one line and spends the rest on
     * what is new: a few days did a lot of the work, a real prediction (what missing 10 days cost, options half
     * and double the authored $28,260, as derived guesses are built), and the authored fact the scenario and
     * challenge 1 depend on, which before lived only in one scenario outcome: 7 of the 10 best days came within
     * two weeks of the 10 worst.
     */
    [`${KEY}:3:2d4b7120`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'The cost of missing days',
      title: 'Why jumping in and out costs so much',
      cards: [
        {
          kind: 'term',
          term: 'Market timing',
          // The authored "attempting to buy before rises and sell before drops", in one line.
          plain: 'Selling before you expect a drop, then buying back before you expect a rise. You must guess right twice.',
          scene: { archetype: 'fork', accent: ACCENT, explain: 'Every move out needs a second guess: when to get back in.' },
        },
        {
          kind: 'idea',
          title: 'A few days did a lot of the work',
          // Authored: "missing 10 days out of 5,040".
          body: 'In 20 years the market was open about 5,040 days. A few of the best did much of the work.',
          scene: { archetype: 'concentrate', accent: ACCENT },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'guess',
            prompt: 'Guess what missing 10 days cost',
            // The authored J.P. Morgan figures ($61,685 and $28,260), masked the way interactives.ts masks a
            // derived guess, with the answer plus half and double, sorted so position never gives it away.
            masked: '$10K left in the S&P 500 for 20 years grew to $61,685. Out on just its 10 best days, it grew to   ?  ',
            answer: '$28,260',
            options: ['$14,130', '$28,260', '$56,520'],
            full: '$10K left in the S&P 500 for 20 years grew to $61,685. Out on just its 10 best days, it grew to $28,260.',
            scene: { archetype: 'gap', accent: ACCENT },
          },
        },
        {
          kind: 'idea',
          title: 'The best days sit next to the worst',
          // Authored in the scenario outcome and challenge explanation; now taught before anything asks it.
          body: '7 of the 10 best days came within 2 weeks of the 10 worst days.',
          scene: { archetype: 'swing', accent: ACCENT, explain: 'Big up days tend to come while things still feel scary.' },
        },
        {
          kind: 'takeaway',
          body: 'Selling to dodge the worst days often means missing the best days too.',
          scene: { archetype: 'patience', overlay: 'check', accent: ACCENT },
        },
      ],
    },
  },

  questions: {
    /*
     * Screen 1. The shortened fact ended "Time is the ultimate investing cheat code." and the outcome promised
     * "how $300/month can make you a millionaire" and that time in the market "always beats" timing (hype and an
     * absolute the data does not support). Now the fact states the two authored figures the chart below it
     * explains (3 years in 4 up, one year from a 43% loss to a 54% gain), and the outcome says what is new today.
     * The chart is replaced too: under a "since 1926" fact its 5-, 10- and 20-year low ends (-3%, -1%, +6.4%)
     * read as 1926 figures, and they are not (since 1926 the worst 5 years lost about 12.5% a year and the worst
     * 20 years paid about 3%), so a learner left thinking the downside "nearly disappeared" after 5 years. The
     * new rows add no number: the 1-year range is the fact's own, the 10-year row is the risk lesson's "about 6%
     * of 10-year stretches lost" (fixes/if2.ts), and "a few 5 or 10 year stretches lost, no 20-year one did" is
     * what the deck, quiz and challenge 0 already teach.
     */
    [`${KEY}:0`]: {
      fingerprint: '06777ce5',
      why: 'A, D: hype ("cheat code", "make you a millionaire", "always beats") and a chart whose 5/10/20-year low ends are not 1926 figures; now the authored figures, a plain plan and a range chart with no unsourced numbers.',
      patch: {
        fact: 'The S&P 500 has gone up in about 3 of every 4 years since 1926. But a single year has ranged from a 43% loss to a 54% gain.',
        outcome: 'New today: why holding longer narrows that range, what jumping in and out of the market costs, and what decades can add up to.',
        visualDescription: 'A range chart: kept 1 year, results ran from a 43% loss to a 54% gain. Kept 5 or 10 years, the range got narrower but a few stretches still lost. Kept 20 years, none lost.',
        visual: {
          type: 'comparison',
          title: 'What a longer holding period does to the range',
          rows: [
            { label: 'Held 1 year', value: '-43% to +54%', explain: 'The worst year lost 43% and the best gained 54%. Nothing on the day you buy tells you which kind of year you will get.' },
            { label: 'Held 5 years', value: 'Narrower, a few lost', explain: 'Much narrower than one year, but a few 5-year stretches still ended lower than they started.' },
            { label: 'Held 10 years', value: 'Narrower still, a few lost', explain: 'Narrower again, but about 6 in every 100 ten-year stretches still ended lower.' },
            { label: 'Held 20 years', value: 'None lost', explain: 'Every 20-year stretch since 1926 ended higher than it started, even the ones with the worst crashes in them.' },
          ],
          footer: 'No 20-year stretch since 1926 has ended with a loss.',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3. Asked the worst 20-year return (+6.4%), the hook's own row two screens earlier, a figure the risk
     * lesson's slider had already asked, with a right option twice as long as the rest. Now it asks the WHY the
     * deck just taught (good years make up for bad ones), one step past the risk lesson's "who was more likely
     * to lose" (Jo and Sam there, new names here), with four options of one length.
     */
    [`${KEY}:2`]: {
      fingerprint: '74ecc13b',
      why: 'B, C, D: re-asked the hook figure (+6.4%) the risk lesson also asked, right option twice as long; now asks why a longer hold is safer.',
      patch: {
        question: "Lena keeps an S&P 500 index fund for 1 year. Theo keeps the same fund for 20 years. Why has Theo's longer wait been safer?",
        options: [
          // Not the deck's own words ("good years made up for the bad ones"), so it can't be found by matching.
          'In 20 years, later gains had time to win back the losses',
          'A fund held for 20 years skips the bad years entirely',
          'People who hold longer pay a lower price for the fund',
          "It hasn't been, because the same fund always has the same risk",
        ],
        correct: 0,
        explanationCorrect: 'Right. Bad years came inside every 20-year stretch too, but the good years after them made up for the losses.',
        explanationWrong: 'Bad years still came inside every 20-year stretch. Over that long, the good years after them made up for the losses, and one year has no time to.',
      },
    },

    /*
     * Screen 5. Every vocab question was "Which term means: <the definition shown seconds earlier>", phrase
     * matching; market timing was re-defined from lesson 8; and "Dollar Millionaire Math" is not a real term
     * (its $1.9 million was also the 40-year figure for a 43-year plan). It is cut: compound growth is lesson 1's
     * word, and the deck's Example card carries the idea. Three terms, so all three are asked
     * (vocab-conversation.ts), each as a situation that never names its term or echoes its definition. Holding
     * period's ask names a length of time, and Kai's ask has no length in it, so "Time in the market" (a way of
     * acting) and "Holding period" (a length) never both fit one ask.
     */
    [`${KEY}:4`]: {
      fingerprint: '15ed7120',
      why: 'B, C: "Which term means: <definition>" matching, market timing re-taught, a made-up term ("Dollar Millionaire Math"); plain definitions and situation asks.',
      patch: {
        terms: [
          {
            term: 'Time in the market',
            definition: 'Staying invested through good and bad years, instead of jumping out and back in.',
            example: '$10,000 left in the S&P 500 for 20 years, never sold, grew to $61,685.',
            // Authored: it "captures full market returns including the unpredictable best days".
            sentence: 'It works because nobody knows ahead of time which days will be the best ones.',
            ask: "Which word fits? Kai's fund drops in a crash. He doesn't sell, and he's still in it when prices climb back.",
          },
          {
            term: 'Market timing',
            definition: 'Selling before you expect prices to drop, then buying back before you expect them to rise.',
            example: 'Out of the market on just the 10 best days of those 20 years, the same $10,000 grew to only $28,260.',
            sentence: "It's hard because the best days often come right after the worst ones.",
            ask: 'Which word fits? Jo sells all her stocks because she thinks a crash is coming, and plans to buy back lower.',
          },
          {
            term: 'Holding period',
            definition: 'How long you actually keep an investment before you sell it.',
            example: 'No 20-year holding period of the S&P 500 since 1926 ended with a loss.',
            // Time horizon (IF2) is the plan; this is what really happened.
            sentence: 'Your time horizon is how long you plan to keep an investment. Your holding period is how long you really kept it.',
            ask: 'Which word fits? Ana owned her shares for 10 years, then sold them. Those 10 years are her...',
          },
        ],
      },
    },

    /*
     * Screen 6. "Positive in approximately what percentage of calendar years?" was the hook's 73%, asked again in
     * challenge 5. Now it applies the range to a new holding period: Leo's 5 years. The deck's word card said 5
     * and 10 years narrowed the range but a few stretches still lost (the hook row says "a few lost"), so the
     * learner reasons from the row rather than recalling a number. The figure for the worst 5 years is not
     * quoted (see the header: the authored -3% does not match a 1926 start).
     */
    [`${KEY}:6`]: {
      fingerprint: 'f4bdca21',
      why: 'B, C: the hook figure (73%) asked back, and again in challenge 5; now applies the range to a 5-year holding period.',
      patch: {
        question: 'Leo will need his money in 5 years. Could the S&P 500 be lower at the end of his 5 years than at the start?',
        options: [
          'Yes, a few 5-year stretches have ended lower',
          'No, only 1-year stretches have ever ended lower',
          'No, 5 years or more always ends higher',
          'No, losses stop after you hold for 2 years',
        ],
        correct: 0,
        explanation: 'Holding 5 years narrowed the range a lot, but a few 5-year stretches still ended lower, so his could too. Only 20-year stretches never have.',
      },
    },

    /*
     * Screen 7. Items were numbered "1." to "5." and each showed its dollar result, so the order was printed, and
     * the 60/40 row ($47,000) was never taught. Now four plain outcomes with no numbers. The deck showed only the
     * 10-day figure, so ordering 20 and 30 days applies it (missing more of the best days can only leave less):
     * $61,685, $28,260, $17,826, $11,474 in the authored data.
     */
    [`${KEY}:8`]: {
      fingerprint: '8db331c2',
      why: 'D: items printed "1." to "5." and their dollar results, and the 60/40 row was untaught; now four unnumbered outcomes ordered by reasoning.',
      patch: {
        prompt: '$10,000 in the S&P 500 for the same 20 years. Order from most to least money at the end:',
        items: [
          'In the market every single day',
          'Out of the market on the 10 best days',
          'Out of the market on the 20 best days',
          'Out of the market on the 30 best days',
        ],
      },
    },

    /*
     * Screen 8. The course's sixth "the market just dropped 30%, what do you do?" with the same long "stay
     * invested" answer (106 vs 78 characters), asked of the learner's own $50,000 (3.3). Now it is about Ben's
     * plan to sell and buy back once things calm down, and asks what goes wrong, which needs the deck's new
     * fact (the best days sit next to the worst), not the hold-on reflex. The drop is labelled Example (3.1).
     * Selling "locks in" the loss is the authored outcome of the old sell choice.
     */
    [`${KEY}:10`]: {
      fingerprint: 'c26aaca4',
      why: 'C, D: the sixth "market drops, what do you do?" with the same long answer; now asks what goes wrong with a sell-and-buy-back plan.',
      patch: {
        situation: "Example: Ben's stock fund just dropped 30% in three weeks. He sells, planning to buy back once things calm down. What could go wrong?",
        choices: [
          {
            label: 'The best days often come soon after the worst, so he may miss them',
            outcome: 'Right. In 20 years of S&P 500 data, 7 of the 10 best days came within 2 weeks of the 10 worst. Waiting for calm can mean missing them.',
            correct: true,
          },
          {
            label: 'Nothing, since prices only start rising once the news feels calm again',
            outcome: 'Prices do not wait for calm. 7 of the 10 best days came within 2 weeks of the 10 worst, while things still felt scary.',
            correct: false,
          },
          {
            label: 'Nothing, because selling makes the 30% drop go away',
            outcome: 'Selling does not undo the drop, it locks it in. Then he still has to guess the right day to buy back.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Screen 9. Statement 4 ($1.9 million) was the wrong figure for its own inputs (header), statement 5 (fund
     * managers and market timing) was never taught in this lesson, and statement 1 said "rolling" and
     * "annualized". All five now recall what the phone taught, each with its one-line reason.
     */
    [`${KEY}:11`]: {
      fingerprint: '9e92a901',
      why: 'A, D: statement 4 had the wrong figure for its inputs, statement 5 (fund managers) was untaught; all five now recall what was shown, with reasons.',
      patch: {
        statements: [
          { s: 'No 20-year stretch of the S&P 500 since 1926 ended with a loss.', a: true, explanation: 'Bad years came inside every stretch, but over 20 years the good years made up for them.' },
          { s: "Once you've held an S&P 500 fund for 10 years, it can't end lower.", a: false, explanation: 'A few 10-year stretches still ended lower. Only 20-year stretches never have.' },
          // "Less than half" of the stay-in result, said outright: "less than half the money" could be read as
          // half of the $10,000 put in, and then the answer would be False.
          { s: "Missing the S&P 500's 10 best days in 20 years ended with less than half as much as staying in every day.", a: true, explanation: 'Staying in, $10,000 grew to $61,685. Out on the 10 best days, it grew to only $28,260, less than half as much.' },
          { s: "The market's best days usually come in calm, quiet times.", a: false, explanation: '7 of the 10 best days came within 2 weeks of the 10 worst, when things felt scary.' },
          { s: 'The S&P 500 has gone up in about 3 of every 4 years since 1926.', a: true, explanation: 'About 73% of years were up, so about 1 year in 4 still ended lower.' },
        ],
      },
    },

    /*
     * Screen 10. Matched five bare numbers (73%, $61,685, $28,260, +6.4%, $1.9 million) to their labels: number
     * recall, with two of the five unsure (header). Now each choice is matched to what it led to, in words the
     * lesson taught, so it checks cause and effect rather than digits.
     */
    [`${KEY}:12`]: {
      fingerprint: 'bd420f70',
      why: 'B: pure number recall (73%, $61,685, $28,260, +6.4%, $1.9M); now each choice is matched to what it led to.',
      patch: {
        title: 'Match each choice to what happened',
        pairs: [
          ['Kept an S&P 500 fund for 20 years', 'No stretch since 1926 ended with a loss'],
          ['Kept it for just 1 year', 'Anything from a 43% loss to a 54% gain'],
          ['Out of the market on its 10 best days', 'Ended with less than half as much'],
          ['Sold right after one of its worst days', 'Often missed a best day soon after'],
        ],
      },
    },
  },

  /*
   * The mastery round asks c0 to c3; c4 is recalled only in later warmups. All five are recalled out of context,
   * so each names the S&P 500 and states its own numbers. They climb: recall which hold never lost, explain why
   * the best days are hard to dodge, compare two people's 20 years, then compare money put in with growth.
   */
  challenge: {
    // Was the $28,260 vocab example asked back (a fact the risk and market-cycle lessons also asked). Now a recall
    // one step deeper than the risk lesson's 1-vs-20: the learner must know 5 and 10 years could still lose.
    [`${KEY}:c0`]: {
      fingerprint: 'e1ff0a79',
      why: 'B, C, D: re-asked the $28,260 vocab example; now recalls which holding period never ended with a loss, with 5 and 10 as real traps.',
      patch: {
        question: 'Since 1926, which of these holding periods of the S&P 500 has never once ended with a loss?',
        options: ['20 years', '10 years', '5 years', '1 year'],
        correct: 0,
        explanation: 'Holding 5 or 10 years narrowed the range a lot, but a few of those stretches still ended lower. No 20-year stretch has.',
      },
    },
    // Was the +6.4% figure again (identical to screen 3, and not a 1926 figure, see the header). Now the
    // clustering question the old c2 asked, with the reason taught on the deck and four options of one length.
    [`${KEY}:c1`]: {
      fingerprint: '235c343f',
      why: 'C: identical to screen 3 (+6.4%); now asks why the worst days are hard to dodge, which the deck taught.',
      patch: {
        question: "Why is it so hard to skip the S&P 500's worst days without also missing its best days?",
        options: [
          'The best days often come within weeks of the worst',
          'The worst days are announced about a week ahead of time',
          'The best days only come during calm, quiet years',
          'The market stays closed for a month after a crash',
        ],
        correct: 0,
        explanation: 'In 20 years of data, 7 of the 10 best days came within 2 weeks of the 10 worst. Being out for one often means missing the other.',
      },
    },
    // Was "why do the best days cluster", whose right option (148 characters) was the only long one and whose
    // reason was never taught. Now a comparison on the authored J.P. Morgan figures, stated in the question.
    [`${KEY}:c2`]: {
      fingerprint: 'b280193e',
      why: 'A, D: clustering was untaught and the right option the only long one (148 vs 47); now compares two people on the authored figures.',
      patch: {
        question: 'In J.P. Morgan data, $10,000 left in the S&P 500 for 20 years grew to $61,685. Ben was out of the market on just its 10 best days. How did he do?',
        options: ['He ended with less than half as much', 'About the same, since 10 days is tiny', 'Better, since he dodged some drops', 'About 10% less, a small difference'],
        correct: 0,
        explanation: 'Ben ended with $28,260, less than half of $61,685. Just a few of the best days did much of the growing.',
      },
    },
    // Was "$300 a month grows to?" with the answer ($1.9 million) in the vocab example and true/false, and wrong
    // for its own inputs (header). Now the numbers are given and the question compares money put in with growth,
    // which is lesson 1's compound growth over decades. Labelled Example (3.1): 10% a year is not a promise.
    [`${KEY}:c3`]: {
      fingerprint: '3849a18b',
      why: 'B: the answer ($1.9M, wrong for its inputs) was printed twice; now compares money put in with growth, given the numbers.',
      patch: {
        question: 'Example: Nia puts in $300 a month from age 22 to 65, $154,800 in all. Growing 10% a year, it ends at over $2 million. Where did most of it come from?',
        options: ['Growth on earlier growth over 43 years', 'The $154,800 Nia put in herself', 'Interest from an insured bank account', 'About half from deposits and half from growth'],
        correct: 0,
        explanation: 'Only $154,800 was put in, so over $1.8 million is growth. Over 43 years, gains kept growing on earlier gains.',
      },
    },
    // Warmup only. Was the 73% figure again (same as screen 6). Now the lesson's core reason, recalled out of
    // context in later warmups: why a long hold has been safer.
    [`${KEY}:c4`]: {
      fingerprint: '4f54a7b0',
      why: 'C: the 73% figure again, same as screen 6; now recalls why a 20-year hold has been safer than a 1-year one.',
      patch: {
        question: 'Sam kept an S&P 500 index fund for 20 years, and two of those years were very bad. He still ended with more than he put in. How?',
        options: ['The good years made up for the bad ones', 'His fund paid back the losses at the end', 'Prices cannot fall during a 20-year hold', 'The bad years were skipped for him'],
        correct: 0,
        explanation: 'The bad years really did cut his money, but over 20 years the good years after them more than made up for it.',
      },
    },
  },
};

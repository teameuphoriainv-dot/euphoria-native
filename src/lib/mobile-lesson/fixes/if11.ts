/**
 * Investing Fundamentals lesson 11, "Reading Stock Charts": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE AUDIT FOUND (2026-10-15 progression audit, IF11). The lesson opened with no link to anything
 * earlier, and its hook said chart patterns "still predict price movements today", which works against
 * the market-timing lesson (dollar cost averaging: "almost nobody succeeds") and the index-fund lesson.
 * On the phone it never explained what a wick shows, never defined the Golden Cross or Death Cross (those
 * lived in a fillBlank and a tapReveal the practice cap cuts), yet a sort, a match and two challenge
 * questions asked them, and one challenge asked candle patterns the course never teaches (morning star,
 * doji, head and shoulders). Its numbers were unsourced statistics shown as real ("outperform by 8% per
 * year", "every major bull market since 1950 with an average 12-month gain of 15%", "75% of the time").
 * One practice screen told the learner to buy a stock on a chart signal (CONSTITUTION 3.3).
 *
 * WHAT THESE FIXES DO. The first deck opens by recalling volatility (how much a stock's price swings,
 * in the risk-and-reward lesson's and the dollar-cost-averaging lesson's words) and says what is new:
 * seeing those swings on a chart. Everything a question asks is taught first on a Learn card: the candle
 * (open, high, low, close, body, wicks, color), support and resistance, volume, and the moving average
 * (how it is worked out, and above or below the 200-day line). The second deck closes on the
 * dollar-cost-averaging lesson's market timing, in its words ("almost nobody succeeds"), so a chart reads
 * as a record of what a price did, not a promise. The Golden and Death Cross are dropped rather than taught: both decks are
 * full (DECK_MAX_CARDS), and nothing later in the course uses them. Every unsourced statistic is gone;
 * every made-up number says "Example". No question asks what to buy.
 *
 * SOURCES. No new fact. Every sentence below restates this lesson's own authored text (the teaching
 * slide's three paragraphs, the moving-average graph's first paragraph, the cut tapReveal's support,
 * volume and 200-day lines, the vocab), lesson 2 (volatility) or lesson 8 (market timing: "Research
 * shows almost nobody succeeds"). Averaging five numbers is arithmetic, not a claim.
 *
 * THE PRACTICE CLIMB on the phone (the cap keeps quiz 6, dragSort 8, scenario 9, slider 10, match 12),
 * one idea per screen so no idea is asked three times running: name a level (resistance, the mirror of
 * the support the vocab asked), put one day's candle in time order (the color waits for the close),
 * read what being above the 200-day line does and does not tell you, work out a moving average with
 * numbers, then match readings from both decks in contrasting pairs.
 */
import type { LessonFixes } from './types';

const C = 'investing-fundamentals:11';

export const fixes: LessonFixes = {
  key: C,
  summary:
    'IF11 opened with no link back, asked Golden/Death Cross, wicks and candle patterns the phone never taught, showed unsourced statistics as real and told the learner to buy on a chart signal; now it recalls volatility, teaches candles, support, volume and moving averages on Learn cards, asks only that, and ends on the market-timing lesson.',

  decks: {
    /*
     * DECK 1, "Chart basics". The derived deck opened cold, never said what the thin lines are, showed a
     * comparison chart whose rows read "Close (higher) $108: Open $108", and ended on a stakes chart about
     * "the other person" (a story the phone never tells) whose point was buying at support (3.3). Now:
     * the recall card, then one candle idea per card, then the same $100 / $108 example labelled Example.
     * Five cards, the DECK_MAX_CARDS ceiling: the recall took the stakes chart's place.
     */
    [`${C}:1:c5e50e2a`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Chart basics',
      title: 'How to Read Candlestick Charts',
      cards: [
        {
          // THE OPENING RECALL. The lesson opened cold: nothing tied a chart to anything learned before.
          // Volatility is the idea a chart draws, in the words of the risk-and-reward lesson ("swings up and
          // down") and the dollar-cost-averaging lesson ("how much a price swings"); then what is new.
          kind: 'idea',
          title: 'Recall: how much prices swing',
          body: "Volatility is how much a stock's price swings. Today: see those swings on a chart.",
          scene: { archetype: 'swing', accent: 'green' },
        },
        {
          // "Open" and "close" said in plain words, because the microCheck and the sort ask them.
          kind: 'term',
          term: 'Candlestick',
          plain: 'A chart mark for one period, often a day. It shows the open (first price), high, low and close (last price).',
          scene: { archetype: 'sequence', overlay: 'question', accent: 'green' },
        },
        {
          // WHAT A WICK SHOWS, from the slide's first paragraph. The audit's A flag on the microCheck: it asked
          // about "very short wicks" when nothing on the phone said what a wick is. The title pays off the
          // recall card's promise: the wicks, high to low, are where the day's swing shows on the chart.
          kind: 'idea',
          title: "Body and wicks: the day's swing",
          body: 'The thick body runs from open to close. Thin lines, called wicks, reach the high and low.',
          scene: { archetype: 'scale', accent: 'green' },
        },
        {
          // The authored comparison, re-laid as one row per candle so it reads; the explains are the authored
          // ones made plain, and "buyers won / sellers won" is the slide's second paragraph. Example prices.
          kind: 'chart',
          title: 'Example: same two prices, two colors',
          visual: {
            type: 'comparison',
            title: 'Example: same two prices, two colors',
            rows: [
              {
                label: 'Green candle',
                value: 'Opened $100, closed $108',
                explain: 'It started the day at $100 and ended at $108. It closed higher than it opened, so it is green: buyers won the day.',
              },
              {
                label: 'Red candle',
                value: 'Opened $108, closed $100',
                explain: 'The same two prices, swapped. It started at $108 and ended at $100. It closed lower, so it is red: sellers won the day.',
              },
            ],
            footer: 'Which price came first sets the color.',
            sentiment: 'positive',
          },
        },
        {
          // "Buyers won / sellers won" lives here face up, not only in the chart rows' tap-to-explain lines,
          // because challenge 4 asks it.
          kind: 'takeaway',
          body: 'Green: closed higher than it opened, so buyers won. Red: closed lower, so sellers won.',
          scene: { archetype: 'tradeoff', overlay: 'check', accent: 'green' },
        },
      ],
    },

    /*
     * DECK 2, the moving-averages graph. The derived deck was a term, one line, and a timeline of two
     * unsourced statistics, one about a Golden Cross it never defined. Support, resistance and volume were
     * never on a Learn card at all (only in the vocab), yet five questions turn on them. Now: support and
     * resistance, volume, the moving average and how it moves (the vocab ask and the slider work it out),
     * above or below the 200-day line, and the market-timing recall as the send-off.
     */
    [`${C}:3:b932beb6`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Reading the moves',
      title: 'Floors, Volume and Trends',
      cards: [
        {
          // The slide's "floors and ceilings", in the vocab's own terms.
          kind: 'idea',
          title: 'Support and resistance',
          body: 'Support: where a falling stock bounced up before. Resistance: where a rising one stalled.',
          scene: { archetype: 'threshold', accent: 'green' },
        },
        {
          // The slide's third paragraph and the cut tapReveal's volume line. Challenges 1 and 3 read volume
          // both ways: lots of trading behind a drop, little behind a jump. No forecast ("a low-volume jump
          // often falls back" was chart-reader belief, and the takeaway says guessing what's next fails).
          kind: 'idea',
          title: 'Volume: shares bought and sold',
          body: 'High volume means lots of trading is behind a move. Low volume means little trading is.',
          scene: { archetype: 'crowd', accent: 'green' },
        },
        {
          // "Each day the newest joins and the oldest drops off" is what makes it MOVING (the graph's
          // "recalculated daily"); the slider and challenge 5 turn on exactly that.
          kind: 'term',
          term: 'Moving Average',
          plain: 'The average closing price of the last 50 or 200 days. Each day the newest joins and the oldest drops off.',
          scene: { archetype: 'growth', overlay: 'question', accent: 'green' },
        },
        {
          // The graph's "above the 200 MA is a long-term uptrend" and the cut tapReveal's "below it, downtrend".
          kind: 'idea',
          title: 'Above or below the 200-day average',
          body: 'A price above its 200-day average: a long-run uptrend. Below it: a long-run downtrend.',
          scene: { archetype: 'anchor', accent: 'green' },
        },
        {
          // THE LINK BACK that the hook used to undercut: lesson 8's market timing, in its own words. It is
          // also why no question here asks what to buy (3.3).
          kind: 'takeaway',
          body: "A chart shows the past. Guessing what's next is market timing, and almost nobody succeeds.",
          scene: { archetype: 'patience', overlay: 'check', accent: 'green' },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook said the 1700s patterns "still predict price movements today": a promise this course spends
     * lessons 6 and 8 taking apart. Its chart was titled "bullish reversal" (never taught) and its prices
     * had no Example tag (3.1). Same chart, same prices, plain words, labelled.
     */
    [`${C}:0`]: {
      fingerprint: 'd9c889e1',
      why: 'D: the hook claimed chart patterns predict prices (against lessons 6 and 8), titled its chart in jargon, and its example prices were not labelled Example.',
      patch: {
        fact: 'Japanese rice traders invented candlestick charts in the 1700s, and people still use them to read prices today.',
        outcome: "You'll read a candlestick, spot price floors and ceilings, check volume, and read a moving average.",
        visual: {
          type: 'line',
          title: 'Example: a price that bounced',
          points: [
            { label: 'Falling', value: '$158', explain: 'The price slid down from $158. Nothing on the chart yet said where it would stop.' },
            { label: 'Support', value: '$142', explain: 'It stopped falling at $142, near where it had stopped before. A price like that is called support.' },
            { label: 'Bounced', value: '$161', explain: 'Then it climbed back to $161, above the $158 where the slide began.' },
          ],
          trend: 'up',
          footer: 'Example: the price bounced up from $142',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Asked about "very short wicks" before anything said what a wick is, and the right option was the
     * only upbeat one. Now numbers the learner reads off a candle, using the word the deck just taught:
     * open and close set the color, the wicks are only the high and low (the "it closed at its high" trap).
     */
    [`${C}:2`]: {
      fingerprint: 'a20e2820',
      why: 'A, D: wicks were never explained and the right option was the only positive reading; now it reads open, close and wicks off one example candle.',
      patch: {
        question: 'Example: a candle opened at $100 and closed at $110. Its wicks reach $99 and $111. What happened that day?',
        options: [
          'It closed $10 higher, so the candle is green',
          'It closed $10 lower, so the candle is red',
          'It closed at $111, its highest price',
          'It barely moved, so the candle has no body',
        ],
        correct: 0,
        explanationCorrect: 'Right. It opened at $100 and closed at $110, $10 higher, so it is green. The wicks only show the high and low.',
        explanationWrong: 'It opened at $100 and closed at $110, $10 higher, so it is green. The wicks show the high ($111) and low ($99), not the close.',
      },
    },

    /*
     * Phrase matching: each question was "Which term means: <the definition just read>". The examples were
     * real-company figures with no source (Apple's 55 million shares, Amazon at $125, Bitcoin at $69,000,
     * Netflix's $485 average), and the definitions used words never taught ("clusters of buy orders",
     * "rolling window", "breakouts"). Plain definitions, Example-tagged examples, and a situation to ask.
     */
    [`${C}:4`]: {
      fingerprint: '3088050a',
      why: 'B: the vocab quiz echoed each definition; its examples were unsourced real-company figures and its definitions used untaught words.',
      patch: {
        terms: [
          {
            term: 'Candlestick',
            definition: 'A mark on a chart for one time period, often one day. It shows 4 prices: open, high, low and close.',
            example: 'Example: a green candle that opened at $100, reached $110, dipped to $99 and closed at $108.',
            sentence: 'The body runs from open to close, and the thin lines reach the high and the low.',
            ask: 'Which word fits? On a chart, one day shows up as a green box with thin lines above and below it.',
          },
          {
            term: 'OHLC',
            definition: "Short for Open, High, Low, Close: a time period's first price, highest price, lowest price and last price.",
            example: 'Example: open $30, high $34, low $29, close $33.',
            sentence: 'Every candle on a chart is drawn from these four prices.',
            ask: "Which word fits? Its 4 letters stand for a day's prices: start $50, top $53, bottom $49, end $52.",
          },
          {
            term: 'Support Level',
            definition: 'A price where a falling stock has stopped and bounced back up before, like a floor. Buyers keep showing up there.',
            example: 'Example: a stock dropped to $40 in March and again in May, and bounced up both times.',
            sentence: 'Support is a floor made by buyers, not a promise. It can break.',
            ask: 'Which word fits? Each time the price fell to $85, buyers stepped in and it bounced back up.',
          },
          {
            term: 'Resistance Level',
            definition: 'A price where a rising stock has stalled and fallen back before, like a ceiling. Sellers keep showing up there.',
            example: 'Example: a stock climbed to $60 twice and fell back both times.',
            sentence: 'Resistance is the ceiling version of support.',
            ask: 'Which word fits? A stock keeps rising to $75, and each time sellers push it back down.',
          },
          {
            term: 'Moving Average',
            definition: 'The average closing price over the last set number of days, like 50 or 200. Each day the newest price joins and the oldest drops off.',
            example: 'Example: closing prices of $10, $11, $12, $13 and $14 average $12. That is the 5-day moving average.',
            sentence: 'A price above its 200-day moving average has been in a long-run uptrend.',
            ask: 'Which word fits? Add up the last 50 closing prices, divide by 50, and do it again every day.',
          },
          {
            term: 'Volume',
            definition: 'How many shares were bought and sold in a time period, like one day. High volume means lots of trading is behind a move.',
            example: 'Example: on a normal day 2 million shares of a stock trade. Today 6 million did.',
            sentence: 'Volume tells you how much trading was behind a move, not what comes next.',
            ask: 'Which word fits? 150 million shares of a stock were bought and sold today, three times more than usual.',
          },
        ],
      },
    },

    /*
     * The prompt restated the support definition ("heavy buying volume at that price"), so it was answered
     * by matching; its one explanation opened "Correct!" and showed after wrong picks too. The vocab has
     * just asked support, so this asks the mirror the learner has not been asked: a ceiling. It says
     * "turned back down", not "stalled", because "stalled" is only in the resistance definitions and would
     * let the learner match the word instead of knowing that a ceiling is resistance.
     */
    [`${C}:6`]: {
      fingerprint: '2e25b426',
      why: 'B, D: the prompt restated the support definition and the explanation opened "Correct!" on wrong answers; now it applies the mirror idea, resistance.',
      patch: {
        question: 'A stock rose to $120 three times this year. Each time, it turned back down. What is $120 for this stock?',
        options: ['Support', 'Resistance', 'Its moving average', 'Its volume'],
        correct: 1,
        explanation: 'A price where a rising stock keeps stalling is resistance, like a ceiling. Support is the floor, where a falling stock bounces up.',
      },
    },

    /*
     * Ranked a Death Cross and a Golden Cross, never defined on the phone, from "most bearish" to "most
     * bullish" (two more untaught words), and whether a Death Cross beats a high-volume support break for
     * bearishness is a judgment call. The sort screen shows only "Which one comes first?" over two items
     * (drag-sort.tsx never prints this prompt), so the replacement has to be a real time order: one
     * trading day, from the open to the moment the candle's color is known. The last pair is the point:
     * the color waits for the close, because it is close against open. Not the moving average's steps:
     * the vocab ask and the slider already work those, and three in a row is a repeat, not a climb.
     * The items do not say "first price" or "last price": the phone asks one adjacent pair per round, and
     * those words gave two of the three rounds away. The learner has to remember that open is first and
     * close is last, and "swings" ties back to the volatility recall.
     */
    [`${C}:8`]: {
      fingerprint: 'cfc0f365',
      why: 'A, D: ranked Death and Golden Cross (never taught on the phone) on an untaught bearish-to-bullish scale; now it puts one day of a candle in time order.',
      patch: {
        prompt: "Put one trading day's candle in time order.",
        items: [
          'The open',
          'The price swings, setting its high and low',
          'The close',
          'The candle gets its color, green or red',
        ],
      },
    },

    /*
     * "What's your move?" with "Buy at the 50 MA bounce" as the answer: a buy signal on one stock (3.3),
     * against lessons 6 to 9, with "sell short" and a stop-loss nobody had taught, and the right option the
     * longest. Now it asks what the chart shows and what it does not, which is this lesson plus lesson 8.
     */
    [`${C}:9`]: {
      fingerprint: '80f07b73',
      why: 'A, D: told the learner to buy on a chart signal (3.3) using untaught short selling and stop-losses; now it asks what being above the 200-day line does and does not show.',
      patch: {
        situation: 'A stock has been above its 200-day average all year. A friend says it must keep rising. What does the chart show?',
        choices: [
          {
            label: 'It will keep rising, since being above the average proves it',
            outcome: 'Not quite. Above the average shows an uptrend so far. Guessing what comes next is market timing, and almost nobody succeeds.',
            correct: false,
          },
          {
            label: 'It has been in a long-run uptrend, with no promise about next year',
            outcome: 'Yes. Above the 200-day average means a long-run uptrend so far. A chart shows what a price did, not what it will do.',
            correct: true,
          },
          {
            label: 'It has been in a long-run downtrend, since the price is so high',
            outcome: 'Not quite. A price above its 200-day average is in a long-run uptrend. Below it would be a downtrend.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Asked for a "75%" the lesson never showed (the graph said "8% per year", also unsourced). Now the
     * learner works out a moving average, on numbers whose answer ($22) is not the vocab example's ($12),
     * so remembering the example does not answer it. The slider grades inside 15% of its range
     * (lesson-steps.ts) and starts at the middle (number-line-model.ts): a 10-wide range would pass $21 and
     * $23 too, and $21 is the "leave out the big day" mistake. 20 to 26 gives a 0.9 band, so only $22
     * passes, the handle starts on $23 (wrong), and $24 ("halfway between low and high") is wrong too.
     */
    [`${C}:10`]: {
      fingerprint: '328cc272',
      why: 'A: asked for a 75% figure never shown (and unsourced); now it works out a 5-day moving average from five example prices.',
      patch: {
        question: "Example: a stock's last 5 closing prices were $20, $21, $20, $21 and $28. What is its 5-day moving average?",
        min: 20,
        max: 26,
        correct: 22,
        unit: '$',
        explanation: 'Add them: 20 + 21 + 20 + 21 + 28 = 110. Divide by 5 to get $22. One big day moved the average only a little.',
      },
    },

    /*
     * Matched "Long upper wick, small body", "Death Cross forming" and "dynamic support", none taught.
     * Now the last practice screen compares readings from both decks, in contrasting pairs (green or red,
     * floor or ceiling) so each pair is told apart, not just recognized. Volume is here because no other
     * practice screen asks it; the moving average is not, because the scenario and the slider just did.
     */
    [`${C}:12`]: {
      fingerprint: '58e7fd9d',
      why: 'A: matched a long upper wick, a Death Cross and "dynamic support", none taught; now it matches candle color, support, resistance and volume, all taught on Learn cards.',
      patch: {
        title: 'Match what you see to its name',
        pairs: [
          ['Closed higher than it opened', 'Green candle'],
          ['Closed lower than it opened', 'Red candle'],
          ['A price a stock keeps bouncing up from', 'Support'],
          ['A price a stock keeps stalling at', 'Resistance'],
          ['Far more shares bought and sold than usual', 'High volume'],
        ],
      },
    },
  },

  /*
   * THE MASTERY CHALLENGE. Self-contained, because later lessons' warmups recall these out of context:
   * each describes the situation it needs in plain words ("where it had turned back down before" rather than
   * leaning on a chart the learner saw here). Right answers move position, since the challenge keeps the
   * authored option order.
   */
  challenge: {
    // "Old support becomes resistance" was only in the cut tapReveal, and a Golden Cross (never taught on
    // the phone) was a distractor. Now it asks what the deck taught about heavy volume, on a drop.
    [`${C}:c0`]: {
      fingerprint: '2775535a',
      why: 'A, D: "old support becomes resistance" lived only in a cut step and a distractor named the untaught Golden Cross; now it asks what heavy volume on a drop shows.',
      patch: {
        question: 'A stock bounced up from $50 twice. Then it fell right through $50 on 4 times its normal volume. What does the high volume suggest?',
        options: ['Buyers were in control that day', 'Lots of selling was behind the drop', 'Volume only matters when prices rise', '$50 is sure to hold as a floor again'],
        correct: 1,
        explanation: 'Volume is how many shares were bought and sold. A drop on 4 times the normal volume had lots of selling behind it, not a quiet slip.',
      },
    },
    // A Golden Cross "historically" followed by "an average of 15%": an untaught term and an unsourced figure
    // the learner could only match from a timeline. Same shape (a signal, then what it tells you), now on
    // support, and the answer is the lesson's point that a chart is a record, not a promise. One wrong
    // option is the ceiling (sellers pushing it back down from $40), not an absolute, so picking the only
    // hedged option is not enough: the learner has to tell floor from ceiling.
    [`${C}:c1`]: {
      fingerprint: 'd130fc7d',
      why: 'A, B: asked an unsourced 15% Golden Cross figure for a term never defined on the phone; now it asks what a support level does and does not tell you.',
      patch: {
        question: 'A stock has bounced up from $40 three times this year. What does that tell you?',
        options: ['Buyers have stepped in near $40 before', 'It will always bounce at $40 from now on', 'The company is sure to keep growing', 'Sellers have pushed it back down from $40 before'],
        correct: 0,
        explanation: '$40 has been support: buyers showed up there before. Sellers pushing a price back down is resistance, a ceiling. Support is not a promise, and it can break.',
      },
    },
    // The audit passed this one, but on the phone "breakout", "volume confirmation" and "conviction" were
    // never taught and its explanation leaned on "institutional participation". Now two taught ideas asked
    // together in a 2x2 grid like challenge 4, so neither half comes free: which level $100 was (it had
    // turned back down there, so a ceiling), and how much trading was behind the jump (60% of normal is
    // little). It makes no forecast, and it avoids "stalled", the one word only the resistance lines use.
    [`${C}:c2`]: {
      fingerprint: 'feb4aef3',
      why: 'Plain words: "breakout", "volume confirmation" and "institutional participation" are untaught; now it reads the level and the volume, both taught on the deck.',
      patch: {
        question: 'A stock jumped past $100, where it had turned back down before, on only 60% of its normal volume. A week later it was back under $100. Which is true?',
        options: [
          'Support, with little trading behind the jump',
          'Resistance, with lots of trading behind the jump',
          'Resistance, with little trading behind the jump',
          'Support, with lots of trading behind the jump',
        ],
        correct: 2,
        explanation: '$100 was resistance: it had turned back down there before. 60% of normal volume means little trading was behind the jump, and this one did not hold.',
      },
    },
    // Morning star, doji and head and shoulders appear nowhere in the course. The audit's fix: two things this
    // lesson did teach, the color rule and what it says about buyers, asked together so neither half is free.
    [`${C}:c3`]: {
      fingerprint: '348db52c',
      why: 'A: morning star, doji and head and shoulders are taught nowhere in the course; now it asks the color rule and what it says about buyers.',
      patch: {
        question: 'Three days in a row, a stock closed higher than it opened. What color were those candles, and what does that suggest?',
        options: ['Red, sellers won each day', 'Green, buyers won each day', 'Green, sellers won each day', 'Red, buyers won each day'],
        correct: 1,
        explanation: 'Closing above the open makes a green candle. It means buyers won that day: the price ended higher than it began.',
      },
    },
    // Warmup recall only. "Billions in programmed institutional trades" was never taught, and the distractors
    // were absurd ("Buffett personally invented" it). Now what makes a moving average move.
    [`${C}:c4`]: {
      fingerprint: '02bb7c5f',
      why: 'A, D: programmed institutional trading was never taught and the distractors were absurd; now it asks what makes a moving average move.',
      patch: {
        question: "Why is a stock's moving average called moving?",
        options: [
          'Each day the newest price joins and the oldest drops off',
          'It follows how many shares were bought and sold each day',
          'It is the one price that moved the most this year',
          'It only changes once a year, on the last day of the year',
        ],
        correct: 0,
        explanation: 'It averages the last set number of days, like 50 or 200. Each day it adds the newest closing price and drops the oldest, so it moves along.',
      },
    },
  },
};

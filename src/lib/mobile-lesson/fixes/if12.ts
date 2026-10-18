/**
 * Investing Fundamentals lesson 12, "Understanding Market Orders": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF12). The lesson never connected to
 * reading stock charts (IF11), the lesson it extends. Limit and stop-loss orders lived only in a garbled chart
 * ("Buy NOW" beside "Buy at $X or less", footer "matters most") and its press-to-explain rows, so the first
 * question asked them before any readable card taught them (E). Bid, ask and the spread were defined only in
 * the vocab, after the deck that called the spread "a hidden transaction cost". The guess card asked a
 * research multiple (2x / 3x / 6x). The practice asked trailing stops, stop-limits and payment for order flow,
 * which only a tapReveal the practice cap cuts ever taught, and a "90% of day traders lose money" figure the
 * phone never shows. The vocab quiz echoed each definition word for word (B). The hook misstated the flash
 * crash it is about (Accenture "near $38", bids to "$1" "within minutes").
 *
 * WHAT THESE FIXES DO. Deck 1 recalls chart reading (price and volume), then teaches the three orders. Deck 2
 * teaches bid, ask, spread and slippage BEFORE the vocab. Every question asks only what those decks and the
 * vocab taught, and climbs: apply a limit buy, name each word from a situation, apply a market order,
 * sequence a stop-loss, compare approaches, compute a spread, tell four orders apart. Challenges stand alone.
 *
 * SOURCES. Every fact is in this lesson's authored steps (step 1 and 3 paragraphs and chart explains, the
 * vocab), in FINRA "Order Types" (fetched 2026-10-15, re-checked 2026-10-16, quoted beside each use):
 * https://www.finra.org/investors/investing/investment-products/stocks/order-types
 * or in the SEC and CFTC staff's preliminary findings on May 6, 2010 (fetched 2026-10-16, quoted at the hook):
 * https://www.sec.gov/sec-cftc-prelimreport.pdf. Every made-up price is a labelled example.
 */
import type { LessonFixes } from './types';

/** The guess mask the deriver uses (interactives.ts asGuess), so the hand-written card reads the same. */
const BLANK = '\u2007\u2007?\u2007\u2007';

export const fixes: LessonFixes = {
  key: 'investing-fundamentals:12',
  summary:
    'IF12 opened with no link to chart reading, asked limit and stop-loss orders before any readable card taught them, defined bid and ask only in the vocab, asked trailing stops, stop-limits, payment for order flow and a day-trader statistic the phone never shows, and misstated the flash crash prices; it now recalls IF11 (price and volume), teaches the three orders and the spread first, uses the SEC figures, and every question asks only what was taught.',

  decks: {
    /*
     * Deck 1, "Order types". Derived, it was: one idea, a Market Order term, a chart whose two rows read
     * "Buy NOW | Buy at $X or less" and "Sell if it hits $X | Buy at $X or less" under the footer "matters
     * most", a stakes chart claiming "$2,300 saved annually vs market orders" (no source, presented as real,
     * CONSTITUTION 3.1) and the riddle "Every order is a sentence with one word left blank". Limit and stop-loss
     * orders were never on a readable card, yet screen 3 asks which one to use.
     * Now: card 1 recalls chart reading (IF11) and says what is new; one term card per order; the chart is
     * three plain rows, one per order, its explains kept from the authored rows. The stop-loss gap example
     * ($90 stop, $75 open) is the author's own and is what challenge c2 applies.
     * The recall names VOLUME in IF11's words ("shares bought and sold") because deck 2, the scenario, c0 and
     * c3 turn on "low volume"; a recall of only "a price moved" left that word unprompted until screen 4.
     * Facts: step 1 paragraphs and chart explains; FINRA "Order Types" (https://www.finra.org/investors/investing/investment-products/stocks/order-types).
     */
    'investing-fundamentals:12:1:465b3014': {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Order types',
      title: 'Three ways to buy or sell',
      cards: [
        {
          kind: 'idea',
          title: 'From reading charts to placing orders',
          body: 'Charts showed price and volume (shares bought and sold). Today: how you buy or sell.',
          scene: { archetype: 'swing', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Market order',
          // FINRA: a market order "might not get the price you saw" https://www.finra.org/investors/investing/investment-products/stocks/order-types.
          plain: 'Buy or sell now at the best price available. It fills (goes through) fast, but the price is not promised.',
          scene: { archetype: 'crowd', overlay: 'clock', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Limit order',
          // FINRA: buy limit at or below, sell limit at or above, may not execute at all https://www.finra.org/investors/investing/investment-products/stocks/order-types.
          plain: 'Trade only at your price or better: no more when buying, no less when selling. It may never fill.',
          scene: { archetype: 'target', overlay: 'check', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Stop-loss order',
          // FINRA: "When this stop price is reached, the order automatically turns into a market order" https://www.finra.org/investors/investing/investment-products/stocks/order-types.
          plain: "If your stock's price falls to a level you pick, it becomes a market order and sells at the price right then.",
          scene: { archetype: 'threshold', overlay: 'down', accent: 'green' },
        },
        {
          kind: 'chart',
          title: 'What each order says',
          visual: {
            type: 'comparison',
            title: 'What each order says',
            rows: [
              {
                label: 'Market order',
                value: '"Buy now, at any price"',
                explain: 'It always goes through, but it never promises what you pay. In the flash crash, that price was one cent.',
              },
              {
                label: 'Limit order',
                value: '"Buy at $X or less"',
                explain: 'It promises your price or better, but it never promises to go through at all.',
              },
              {
                label: 'Stop-loss order',
                value: '"Sell if it falls to $X"',
                explain: 'A trigger, not a price promise. For example, set it at $90: when the stock touches $90 it becomes a market order. If bad news drops the stock to $75 overnight, $75 is what you get.',
              },
            ],
            footer: 'Press a row to see what it promises',
            sentiment: 'positive',
          },
        },
      ],
    },

    /*
     * Deck 2, "The hidden cost". Derived, it opened "The bid-ask spread is a hidden transaction cost on every
     * trade" with bid and ask never defined (the vocab two screens later was the first to say what they are),
     * then a 149-character Slippage term card (budget 110) and a guess card asking a research multiple
     * ("3x more slippage" at the open and close), which is a coin flip, not a lesson (B, D).
     * Now: bid and ask, then the spread, then slippage, then when slippage is worst (IF11's word "volume"
     * recalled), then a guess that is the author's own arithmetic ($50.00 to $50.15 on 1,000 shares is $150),
     * labelled Example. Facts: step 3 paragraphs ("You always buy at the ask and sell at the bid", "Slippage is
     * worst during volatile markets and for large orders in thinly traded stocks").
     */
    'investing-fundamentals:12:3:f4aa0c10': {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'The hidden cost',
      title: 'Two prices, and the cost between them',
      cards: [
        {
          kind: 'idea',
          title: 'Every stock has two prices',
          body: 'The bid is the most a buyer will pay right now. The ask is the least a seller will take.',
          scene: { archetype: 'gap', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Bid-ask spread',
          plain: 'The gap between bid and ask. You buy at the ask and sell at the bid, so every trade starts a little behind.',
          scene: { archetype: 'fee', accent: 'green' },
        },
        {
          kind: 'term',
          term: 'Slippage',
          plain: 'Filling at a different price than you expected: the price moved first, or a big order used up the best price.',
          scene: { archetype: 'swing', overlay: 'question', accent: 'green' },
        },
        {
          kind: 'idea',
          title: 'When slippage is worst',
          // FINRA: "especially in fast-moving markets" https://www.finra.org/investors/investing/investment-products/stocks/order-types; big orders, low volume: step 3 ("large orders in thinly traded stocks"), which c0 and the scenario apply.
          body: 'Jumpy prices, and big orders in low-volume stocks, where few orders wait at each price.',
          scene: { archetype: 'liquidity', overlay: 'warn', accent: 'green' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'guess',
            prompt: 'Example: work out the slippage',
            masked: `You expected $50.00 a share, but your market buy filled at $50.15. On 1,000 shares, that is ${BLANK} lost.`,
            answer: '$150',
            options: ['$15', '$150', '$1,500'],
            full: 'You expected $50.00 a share, but your market buy filled at $50.15. On 1,000 shares, that is $150 lost.',
            scene: { archetype: 'scale', accent: 'green' },
          },
        },
      ],
    },
  },

  questions: {
    /*
     * Hook. The chart misstated its own event (Accenture "near $38", bids to "$1" "within minutes"); a real
     * price shown as fact must be the sourced one (CONSTITUTION 3.1), so the points are the SEC figures,
     * kept as plain numbers so the line is drawn to scale (lesson-visual.tsx parseVisualNumber). The footer
     * printed "Marketorders" and said "bids" and "filled", taught only later; the outcome ran the order names
     * into its own comma list, and the fact said "executed". Same promises, plain words.
     */
    'investing-fundamentals:12:0': {
      fingerprint: '50c48d3e',
      why: 'D, 3.1: the hook misstated the flash crash prices (SEC: nearly $40, bids $30 to $0.01 in 7 seconds) and printed "Marketorders"; same chart with the sourced figures, plain words.',
      patch: {
        fact: 'During the 2010 flash crash, some stocks sold for $0.01 because market orders went through with no price limit.',
        outcome: "By the end of this lesson, you'll know the three main order types (market, limit and stop-loss) and two hidden costs of trading: the bid-ask spread and slippage.",
        visual: {
          type: 'line',
          title: '2010 flash crash, Accenture shares',
          points: [
            // SEC-CFTC preliminary findings, price table: ACN 41.78 at 2:00 p.m. https://www.sec.gov/sec-cftc-prelimreport.pdf
            { label: '2:00 p.m.', value: '$41.78', explain: 'At 2 p.m. on May 6, 2010, Accenture shares traded at $41.78. Less than an hour later, at 2:47, the trouble started.' },
            // Same report: "bids ... rapidly declined in 7 seconds from about $30 at 2:47:47 p.m., to $0.01".
            { label: 'Buyers vanish', value: '$30', explain: 'Then buyers pulled their offers. In just 7 seconds, the best price any buyer offered dropped from about $30 to one cent.' },
            // Same report: "fell from nearly $40 to a penny and recovered all of their value within a matter of seconds".
            { label: 'Sold at', value: '$0.01', explain: 'A market order to sell takes any price, so some shares sold for one cent, the only offer left. Seconds later the price was back near $40.' },
          ],
          trend: 'down',
          footer: 'Market orders sold at $0.01 when the buyers disappeared',
          sentiment: 'negative',
        },
      },
    },

    /*
     * microCheck, screen 3 (the first question). The audit's E (limit and stop-loss asked before a readable
     * card) is fixed by deck 1, so the question and options stay as authored. The explanations used words no
     * card teaches ("execute", "~$75"); now one reason each in deck 1's words ("goes through").
     */
    'investing-fundamentals:12:2': {
      fingerprint: '065a4a53',
      why: 'D, E: the E is fixed by deck 1; the explanations said "execute" and "~$75", untaught; now one plain reason each in the deck\'s words.',
      patch: {
        explanationCorrect: 'Right. A limit buy at $72 only goes through at $72 or less, so you never pay more than you planned.',
        explanationWrong: 'A market order buys now at about $75, and a stop-loss sells rather than buys. A limit buy at $72 only goes through at $72 or less.',
      },
    },

    /*
     * Vocab. Every quiz question was "Which term means: <the definition shown seconds earlier>" (B), and the
     * definitions were jargon ("real-time electronic ledger ... for a security"). Plain definitions in the
     * decks' words, no unsourced prediction ("strong demand means the price likely moves up") or untaught
     * words ("penny stock", "earnings volatility"), and an `ask` situation per term that names no term, with
     * numbers unlike the teach beat's example. The spread is lost once over a buy plus a sell (the slider),
     * not "on every trade"; the slippage ask fixes the sellers' price, so paying more cannot be the spread.
     */
    'investing-fundamentals:12:4': {
      fingerprint: '0301d992',
      why: 'B: the vocab quiz echoed each definition word for word; now plain definitions and a situation question per term.',
      patch: {
        terms: [
          {
            term: 'Market Order',
            definition: 'An order to buy or sell right now, at the best price available. It goes through fast, but the price is not promised.',
            example: 'A market buy for 100 shares of Apple during normal trading hours fills in under a second, near the price shown.',
            sentence: 'She used a market order to sell her shares quickly and took whatever the bid was right then.',
            ask: 'Which word fits? You tap buy, and it goes through right away at whatever the price is.',
          },
          {
            term: 'Limit Order',
            definition: 'An order to buy or sell only at your price or better. You control the price, but it may never go through.',
            example: 'A limit buy at $145 only goes through if the price drops to $145 or lower, so you never pay more.',
            sentence: 'He placed a limit order to buy at $50 and was willing to wait days for the price to come down to him.',
            ask: 'Which word fits? You will sell your share only if you can get $60 or more for it, even if you wait.',
          },
          {
            term: 'Stop-Loss Order',
            definition: 'An order that turns into a market order if the price falls to a level you pick, to limit a loss automatically.',
            example: 'Buy at $200 with a stop-loss at $180, and you sell automatically if the stock drops 10%.',
            sentence: 'After bad news, her stop-loss at $85 fired and sold her shares before the stock fell another 20%.',
            ask: 'Which word fits? You own a share bought at $40. If the price falls to $35, it sells by itself.',
          },
          {
            term: 'Bid-Ask Spread',
            definition: 'The gap between the most a buyer will pay (the bid) and the least a seller will take (the ask). Buy, then sell right away, and you lose this gap.',
            example: 'Bid $49.95 and ask $50.05 is a $0.10 spread: buy and sell right away, and you lose $0.10 a share.',
            sentence: 'A $5 stock had a $0.25 bid-ask spread, so he was 5% behind the moment he bought.',
            ask: 'Which word fits? Buyers offer $10.00, sellers want $10.20, and you lose that 20 cent gap if you buy, then sell.',
          },
          {
            term: 'Slippage',
            definition: 'The difference between the price you expected and the price your order got, because the price moved first or a big order used up the best price.',
            example: 'You expected to buy at $100.00 but got $100.45: that $0.45 cost $450 on 1,000 shares.',
            sentence: 'Prices were jumping fast, so her order filled well above the price she saw when she tapped buy.',
            ask: 'Which word fits? Sellers wanted $30.00 when you tapped buy, but a second later your order filled at $30.20.',
          },
          {
            term: 'Order Book',
            definition: 'The live list of every waiting order to buy or sell a stock, sorted by price.',
            example: 'An order book might show 50,000 shares wanted at $100 and 5,000 for sale at $101.',
            sentence: 'In the 2010 flash crash, almost no buy orders were left in the order book, so market orders to sell took a penny.',
            // Three price rows, not two (one of each also described a bid-ask spread, a distractor here), and
            // "shows", not "lists", which pointed at the definition's "list".
            ask: 'Which word fits? Your app shows 2,000 shares wanted at $20.00, 1,500 at $19.95, and 900 for sale at $20.05.',
          },
        ],
      },
    },

    /*
     * Quiz. The one explanation opened "Correct." and showed after every wrong pick too, and the prompt
     * buried the idea under "after-hours trading", "gaps up" and "FDA approval news" (D). Same situation in
     * the course's words: IF11 taught that a stock "opens" at a price each day.
     */
    'investing-fundamentals:12:6': {
      fingerprint: 'c9ade1b9',
      why: 'D: explanation opened "Correct." after wrong answers too, and the prompt carried untaught noise; same market order idea, plain.',
      patch: {
        question: 'At night, you place a market order for a stock that last traded at $35. Next morning it opens at $42. About what do you pay?',
        options: [
          'About $42, the price when your order goes through',
          '$35, the price you saw when you placed it',
          '$38.50, halfway between the two prices',
          'Nothing, the order cancels when the price jumps',
        ],
        correct: 0,
        explanation: 'A market order pays the price when it goes through, not the price you saw. A limit order to buy at $36 would not have filled, so you would not overpay.',
      },
    },

    /*
     * dragSort. "Order these actions ... when placing an intelligent trade" had no single right order (spread,
     * order book and order type can go in any order) and needed "buy/sell walls", "liquid blue chips" and
     * IF11 support levels, none recalled (A, D). Now the one sequence that has a fixed order: a stop-loss
     * firing, exactly as deck 1 teaches it.
     */
    'investing-fundamentals:12:8': {
      fingerprint: '19105420',
      why: 'A, D: the order of the trade steps was arbitrary and used untaught terms; now the fixed sequence of a stop-loss firing.',
      patch: {
        prompt: 'A stop-loss at work. Put these in order, first to last:',
        items: [
          'You buy a share at $100 and set a stop-loss at $90',
          'Bad news comes out, and the price falls to $90',
          'The stop-loss fires and becomes a market order',
          'Your share sells at the highest bid right then',
        ],
      },
    },

    /*
     * Scenario. The audit passed its idea (spread and limit order on a thin stock), but "small-cap biotech",
     * "average daily volume" and the outcomes' "eat through the ask side" are untaught words for a 13 year
     * old. Same numbers and same right answer, in deck 2's words (bid, ask, spread, volume, slippage). The
     * "$300+" figure assumed the $18.50 last price the prompt no longer shows, so it is not repeated.
     * The ask is "least per share", not "keeps your price under control": that echoed the limit order's
     * vocab definition ("You control the price") and answered itself (B). Least per share makes the learner
     * weigh all three (slippage, paying the ask five times, a limit below the ask).
     */
    'investing-fundamentals:12:9': {
      fingerprint: 'a0fc13e9',
      why: 'Plain language and B: "small-cap biotech" and "eat through the ask side" were never taught, and "under control" echoed the limit definition; same choice in the lesson\'s words.',
      patch: {
        situation: 'You want 500 shares of a low-volume stock. The bid is $18.30 and the ask is $18.70. Which way is likely to cost you the least per share?',
        choices: [
          {
            label: 'One market order for all 500 shares, to get in fast',
            outcome: 'Few sellers wait at each price, so a big market order can use up the sellers at $18.70 and keep buying higher, maybe $18.90 or $19.10. That is slippage.',
            correct: false,
          },
          {
            label: 'A limit order to buy at $18.55, and be patient',
            outcome: 'You choose the price. It may take hours, or only part of the 500 may fill, but you never pay more than $18.55 a share.',
            correct: true,
          },
          {
            label: 'Five market orders of 100 shares each',
            outcome: 'Splitting helps a little, but every market order still buys at the ask, $18.70 or more. A limit at $18.55 never pays that.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Slider. "What percentage of day traders lose money" asked a 90% figure the phone never shows (it lived
     * in a deck paragraph the deriver drops) about "day traders", a word the course never defines (A). Now
     * the spread, computed: buy at the ask, sell at the bid. Range 0 to 30: the band is 4.5 cents either
     * side and the slider starts at 15, so an untouched slider and 20 cents are both graded wrong.
     */
    'investing-fundamentals:12:10': {
      fingerprint: '60f306db',
      why: 'A: the 90% day-trader figure and "day trader" were never shown; now the spread computed from a bid and an ask.',
      patch: {
        question: 'The bid is $20.00 and the ask is $20.25. You buy one share, then sell it right away. How many cents does the spread cost you?',
        min: 0,
        max: 30,
        correct: 25,
        unit: ' cents',
        explanation: 'You buy at the ask, $20.25, and sell at the bid, $20.00, so you lose the 25 cent gap between them.',
      },
    },

    /*
     * Match. Trailing stop and stop-limit orders were taught only in a tapReveal the practice cap cuts (A),
     * and "highly liquid" and "target support level" were never recalled. Now the four orders the decks
     * teach, including the sell side of a limit order ("no less when selling"), so limit sell and stop-loss
     * must be told apart: both sell, one waits for a higher price and one fires on a fall (compare). The
     * limit sell reads "rises to $70", mirroring the limit buy's "dips to $40", and not the vocab ask's
     * "$60 or more" sentence, which would make it a repeat of a screen ago rather than a comparison (C).
     */
    'investing-fundamentals:12:12': {
      fingerprint: '9ddb46d6',
      why: 'A: trailing stop and stop-limit orders are never taught on the phone; now the four orders the decks teach.',
      patch: {
        title: 'Match each order to its situation',
        pairs: [
          ['Market order', 'Buy right now, whatever the price is'],
          ['Limit buy order', 'Buy only if the price dips to $40 or less'],
          ['Limit sell order', 'Sell only if the price rises to $70 or more'],
          ['Stop-loss order', 'Sell by itself if the price falls to $45'],
        ],
      },
    },
  },

  challenge: {
    /*
     * c0. Sound idea (slippage on a big market sell in a low-volume stock), but "thinly-traded", "eats through
     * the bid side" and "thin liquidity" are never taught, and it is recalled out of context in later
     * warmups. Same numbers and answer in the lesson's words.
     */
    'investing-fundamentals:12:c0': {
      fingerprint: '19f4b904',
      why: 'Plain language: "thinly-traded", "eats through the bid side" and "thin liquidity" are untaught; same slippage question.',
      patch: {
        question: 'Only 5,000 shares of a stock trade each day. The bid is $25.00, the ask $25.50. You sell 1,000 shares with a market order. What is likely?',
        options: [
          'All 1,000 sell at $25.50, the ask, the higher price shown',
          'All 1,000 sell at $25.25, halfway between bid and ask',
          'Some sell at $25.00, the rest at lower bids, maybe $24.50',
          'All 1,000 sell at exactly $25.00, the bid shown',
        ],
        correct: 2,
        explanation: 'With low volume, few buyers wait at each price, so a big market sell uses up the $25.00 bids and keeps selling lower. That is slippage.',
      },
    },

    /*
     * c1. "What specifically caused this?" was answered by the hook's own sentence (B). Now it compares the
     * two orders in the same crash: a limit sell waits, a market sell takes the penny. A limit sell placed
     * DURING the crash, so a $35 limit is above every bid left (a limit below the bid would fill at once).
     */
    'investing-fundamentals:12:c1': {
      fingerprint: '78bb85af',
      why: 'B: recall of the hook sentence; now compares a limit sell with a market sell in the same crash.',
      patch: {
        question: 'In the 2010 flash crash, some shares sold for $0.01. You sell during it with a limit order at $35, and the only bid is $0.01. What happens?',
        options: [
          'It waits unsold, since it sells only at $35 or more',
          'It sells at $0.01, the only bid left',
          'It sells at $35 right away, since that price is promised',
          'It turns into a market order and sells at the next bid',
        ],
        correct: 0,
        explanation: 'A limit order sells only at your price or better, so with no buyer at $35 it waits. A market order would have taken the $0.01.',
      },
    },

    /*
     * c2. Trailing stop math, but trailing stops are never taught on the phone (A, audit worst-20 #19). Now a
     * regular stop-loss whose price gaps past it, applying deck 1 (a stop becomes a market order; the author's
     * $90 stop, $75 open example) and the quiz on screen 6 (a market order pays the opening price).
     */
    'investing-fundamentals:12:c2': {
      fingerprint: '7fd84ee8',
      why: 'A: trailing stops are never taught; now a regular stop-loss that the price skips past overnight.',
      patch: {
        // "a stock" spelled out: a warmup recalls this question with no lesson around it.
        question: 'You bought a stock at $50 and it rose to $80. Your stop-loss is at $72. After bad news overnight, it opens at $65. About what do you sell at?',
        options: [
          'About $65, since the stop becomes a market order',
          'Exactly $72, since a stop-loss promises that price',
          '$80, since it sells at the highest price reached',
          '$50, since it sells at the price you paid',
        ],
        correct: 0,
        explanation: 'The price skipped past $72, so the stop fired at the open and became a market order, which sold at the price right then: about $65.',
      },
    },

    /*
     * c3. The right option leaned on "penny stock" (never defined), and "often 5-10% of the price" has no
     * source. Now deck 2's two causes crossed in a 2x2 (shares a day, calm or jumping): the learner turns a
     * number into "low volume" and combines both causes, rather than matching deck 2's words.
     */
    'investing-fundamentals:12:c3': {
      fingerprint: '68a3a20e',
      why: 'Plain language: "penny stock" is never defined and the 5-10% figure is unsourced; now deck 2\'s two causes of slippage.',
      patch: {
        question: 'Which market order is likely to have the MOST slippage?',
        options: [
          'Buying a stock that trades 40 million shares a day, on a calm day',
          'Buying a stock that trades 3,000 shares a day, as its price jumps',
          'Buying a stock that trades 3,000 shares a day, on a calm day',
          'Buying a stock that trades 40 million shares a day, as its price jumps',
        ],
        correct: 1,
        explanation: 'Few shares a day means few orders wait at each price, and a jumping price moves before your order goes through. The 3,000-share stock with a jumping price has both.',
      },
    },

    /*
     * c4 (warmup recall only). The right answer named "payment for order flow", taught only in a cut
     * tapReveal, and "commission-free" was never defined (A, D). Now the two costs deck 2 teaches, with "no
     * fee per trade" in place of the jargon. The old "capital gains taxes" distractor is gone (IF18).
     */
    'investing-fundamentals:12:c4': {
      fingerprint: '250b8dab',
      why: 'A, D: payment for order flow is never taught; now the spread and slippage, the two costs this lesson teaches.',
      patch: {
        question: 'A friend\'s app charges no fee per trade, so she says trading many times a day costs her nothing. What is she missing?',
        options: [
          'The bid-ask spread and slippage still cost her on each trade',
          'Nothing, with no fee per trade, trading really is free',
          'Nothing, because the spread only applies to big orders',
          'A monthly fee, the one cost these apps always charge',
        ],
        correct: 0,
        explanation: 'She still buys at the ask and sells at the bid, and her orders can slip, so every trade costs a little even with no fee.',
      },
    },
  },
};

/**
 * Investing Fundamentals lesson 12, "Understanding Market Orders", rewritten for the phone as a SHORT lesson
 * ("Sid's order for Monday"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach
 * vocab in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections
 * while changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and
 * such are buns compared to the story lessons." He approved lesson 5 built this way and asked for the rest; on
 * 2026-10-20: "finish IF and polish it to perfection (the non story lessons) to ensure they build up properly
 * and make sense." This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native
 * app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond
 * lessons 1 to 11 and plain teen language; every made-up number is tagged as an example (CONSTITUTION 3.1);
 * nothing says what to buy, sell or do (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * short/if12/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSONS 10 AND 11. It starts where lesson 11 left Sid: his fund's chart on his phone, the
 * week ending on Friday's candle, which closed at $48 (lesson 11's toggle). It is Saturday night; he wants one
 * more piece. Lesson 6 is why that is a question at all: his fund is bought and sold like a stock, at a price
 * that changes while he waits, and lesson 11's blank next day is why he cannot know Monday's price. The one
 * new idea is the two ways to ask for a piece: a market order (it goes through, at a price not promised) and
 * a limit order (his price or lower, but maybe never). Both are judged on Monday's candle, with lesson 11's
 * thin line, the day's highest to its lowest price, deciding whether a limit price was ever reached. Lesson 8
 * closes it: nobody knows ahead where a price will go, so neither order can promise both. Practice adds
 * lesson 11's candle (practice 2) and lesson 8 (true/false 3).
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). No later lesson recalls this one's words. IF8's
 * header says "order types ... (IF12: ...)": still true, for market and limit orders. IF19's header lists
 * stop-loss orders as left out and taught nowhere: this lesson teaches only market and limit orders. IF12's old
 * fix module (mobile-lesson/fixes/if12.ts) was deleted when this lesson was registered (2026-10-21).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it (fetched
 * 2026-10-21, copies in scratchpad short/if12/src):
 *  - SEC investor.gov, "Understanding Order Types: Investor Bulletin" (July 12, 2017, updated August 18,
 *    2026): "A market order is an order to buy or sell a stock at the best available price. Generally, a
 *    market order will be executed immediately. However, the price at which a market order will be executed
 *    is not guaranteed. It is important for investors to remember that the last-traded price is not
 *    necessarily the price at which a market order will be executed"; "If other orders are executed first,
 *    the investor's market order may be executed at a higher price"; "A limit order is an order to buy or sell
 *    a stock at a specific price or better. A buy limit order can only be executed at the limit price or
 *    lower"; "A limit order is not guaranteed to execute. A limit order can only be filled if the stock's
 *    market price reaches the limit price"; "Day ... orders to buy and sell a stock are 'Day' orders, meaning
 *    they are good only during the trading day that the order is entered" (unless the investor picks a time).
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14
 *  - SEC investor.gov, "Types of Orders": a market order "guarantees that the order will be executed, but does
 *    not guarantee the execution price".
 *    https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders
 *  - SEC investor.gov glossary, "Market Order": "as long as there are willing buyers and sellers, you are
 *    almost always guaranteed your order will be executed. The disadvantage is the price you pay when your
 *    order is executed may not be the price you expected."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/market-order
 *  - SEC, "Trading Basics" (investor.gov PDF): "any order placed outside of regular trading hours and
 *    designated for trading only during regular hours will usually be eligible to execute at an opening price"
 *    (why Sid's Saturday order waits for Monday's open). https://www.investor.gov/files/trading101basics.pdf
 *  - NYSE, "Holidays and Trading Hours": "Core Trading Session: 9:30 a.m. to 4:00 p.m. ET"; orders entered
 *    before the open "will be queued until the Opening Auction at 9:30 a.m. ET" (the market is closed on a
 *    Saturday night and opens Monday morning). https://www.nyse.com/markets/hours-calendars
 *  - Recalled, not re-sourced: lesson 6's ETF and its moving price (if6.ts), lesson 8's market timing line
 *    (if8.ts), lesson 10's regular account (if10.ts), lesson 11's open, close, candle and thin line (if11.ts).
 *  - Design: CESE 2017 (worked example, then fade); IES practice guide "Organizing Instruction and Study"
 *    (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 5 quizzing); Fyfe et al. 2014 on concreteness
 *    fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): stop-loss, stop-limit and trailing stop orders (a third and
 * fourth kind, each built on a market order; sell rules for limiting a loss sit close to advice, 3.3); bid,
 * ask, the spread, slippage and the order book (three more words for one hidden cost, which the toggle's
 * "price not promised" and the idea card say plainly); the 2010 flash crash and its $0.01 trades (most were
 * later cancelled by the exchanges, so "sold for a penny" needs a second sentence to stay true); the
 * day-trader statistic (unsourced); payment for order flow, fill-or-kill, best execution; support levels and
 * volume (lesson 11 no longer teaches them); every old IF12 figure.
 *
 * ONE WORD PER IDEA: "piece" (lessons 1, 4 and 6), "order", "market order" and "limit order" (each named once
 * on its toggle chip and caption, after the story showed the two choices as "Any price" and "$48 or less"),
 * "goes through" (never fill or execute), "price", "the open" and "the close" and "lowest price" (lesson
 * 11's), "the market opens" and "closed".
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Its art
 * (if12-story.ts) draws IF11's two frames and IF6's ETF still through their modules, so those files must stay;
 * IF11 should be registered whenever IF12 is, because the story starts from it.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if12-story.ts (Deon is drawn INTO the driveway at IF4's DEON_AT (33, 22); the phone
 * close-up's screen is x 9..52 from row 8, its header on rows 9..14). The outer 5px of every frame fade into
 * the lesson background (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: no React Native
 * imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if12';
const deckId = (screen: number) => `native:investing-fundamentals:12:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Monday's
 * prices and both limits are also what if12-props.ts draws the candle and its gold lines from (MONDAY,
 * LIMIT_HIT and LIMIT_MISS there), so each label sits where the picture says it is.
 */
/** What Sid saw on Saturday night: Friday's close, lesson 11's own $48. */
const SAW = 48;
/** Monday, the toggle: it opened at $50, fell as low as $47, and closed higher than it opened (green). */
const MONDAY = { o: 50, l: 47 } as const;
/** The toggle's two limit prices: the one Monday's price reached, and the one it never did. */
const LIMIT_HIT = SAW;
const LIMIT_MISS = 46;
/** Practice 1: another night, the other way round: he saw more than the open. */
const P1 = { saw: 49, open: 47 } as const;
/** Practice 2: Mia's limit under a day whose low is above it. */
const P2 = { limit: 30, low: 31, high: 35 } as const;
/** Challenges, no story names. */
const C1 = { limit: 18, low: 19, high: 22 } as const;
const C2 = { last: 40, open: 43 } as const;
const C3 = { limit: 25 } as const;

/*
 * THE STAGE. Lessons 4 to 11's driveway, unchanged, so a learner knows the friends by side and colour: Sriyan
 * on the LEFT facing right (teal), Sid on the RIGHT facing left (orchid). Then lesson 11's close-up of Sid's
 * phone: pixel Atlas floats right of it, on plain sky, clear of the screen and of Sid's hands.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
const SRI = at(7, 23);
const SID = at(59, 23);
/** The phone rests just left of Sid's hand (his column 0, rows 11 and 12), 4 x 7, touching it edge to edge. */
const PHONE_AT = at(55, 31);
/** Pixel Atlas: in the sky band right of the roof on the driveway (IF4 to IF11), right of the phone close up. */
const ATLAS_OUT = at(62, 5);
const ATLAS_PHONE = at(62, 8);
/** Lesson 11's week with the blank next day after Friday (if11-props.ts `daysNext`, 33 x 25), its takeaway spot. */
const WEEK_AT = at(14, 22);
/** Atlas's light on the blank day: up and right of its dashed box (scene x 44..46, rows 30..38). */
const BLANK_GLINT = at(47, 27);
/** Beat 3's two choices, as the app's two pills, centred on the screen (x 9..52) where the chart was. */
const CHOICE_ANY = at(19, 26);
const CHOICE_MINE = at(18, 36);
/**
 * Monday's sprites (13 x 31): the candle's box at x 15..21, like lesson 11's Friday, the gold lines x 12..24.
 * The high ($52) is on row 20, the open ($50) on 30, the $48 line on 40, the low ($47) on 45, the $46 line on
 * 50 (five rows per dollar, if12-props.ts).
 */
const BIG = at(12, 20);
/*
 * The labels right of the lines (from x 26, pills about 22 wide at 4x, 29 at 3x, end by x 59, clear of Atlas
 * at 62), each centred on its price's row: what he paid at the open, then the limit at its line. "Bought" and
 * "Not bought" sit at the top, above every line, in one spot so a chip change swaps the words in place.
 */
const L_PAID = at(26, 27);
const L_STATUS = at(26, 19);
const L_HIT = at(26, 37);
const L_MISS = at(26, 47);
/** Practice 2's grey candle, centred on the screen inside the default band (rows 18 to 50). */
const Q_CANDLE = at(27, 21);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lessons 10 and 11 in one
// line, beat 2 lesson 11's blank next day in a picture, and beat 3 turns the wait into the question the toggle
// answers. The two choices are shown before they are named (the toggle's chips name them).
// NYSE "Holidays and Trading Hours": core session 9:30 a.m. to 4:00 p.m. ET; orders entered early "will be
// queued until the Opening Auction". SEC "Trading Basics": an order placed outside regular hours "will usually
// be eligible to execute at an opening price" ("His order will wait"). Saturday, not Sunday: some brokers run
// an overnight session from Sunday evening, none on a Saturday.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Sid's order for Monday",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Sid's order for Monday",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway',
            // Lesson 10, beat 3: "He keeps them in a regular investing account." Lesson 11's toggle: Friday
            // closed at $48.
            caption: `Saturday night, Sid wants one more piece of his fund for his regular account. His app shows ${usd(SAW)}, Friday's closing price.`,
            a11y: 'On the Moon Tees driveway at night, Sid takes out his phone. Sriyan stands on the left and Deon at his table. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('sid', SID),
              // Appears in his hand, touching it from its first frame (a held prop), never sliding through him.
              { actor: 'phone-small', do: 'enter', at: PHONE_AT, atMs: 300, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1000 },
            ],
          },
          {
            frame: 'phone',
            // Lesson 11's takeaway picture: the week, and a dashed outline where the next day goes. Lesson 6's
            // "its price can change while he waits" is why the wait matters (the toggle shows it).
            // "Any order he sends", never "his order": he has not sent one yet (beat 3 is where he taps Buy).
            caption: "The market is closed until Monday morning, so Monday's candle is still blank. Any order he sends will wait.",
            a11y: "A close-up of Sid's phone: last week's candles, green and red, and after Friday only a dashed outline. A twinkle lights it.",
            cast: [
              still('atlas', ATLAS_PHONE),
              { actor: 'days-next', do: 'enter', at: WEEK_AT, atMs: 300, ms: 600 },
              { actor: 'glint', do: 'play', at: BLANK_GLINT, atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_PHONE, atMs: 1200 },
            ],
          },
          {
            frame: 'phone',
            // The question the toggle answers. The chart leaves as the beat starts; the two pills arrive once
            // Atlas's hop lands, so they never share the screen with it.
            caption: 'He taps Buy. The app asks: any price when the market opens, or only his price or lower?',
            a11y: "The chart gives way to two choices on Sid's phone: any price, or 48 dollars or less. Atlas hops.",
            labels: [lbl('any', 'Any price', CHOICE_ANY, 'accent'), lbl('mine', `${usd(SAW)} or less`, CHOICE_MINE, 'ink')],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'atlas', do: 'play', at: ATLAS_PHONE, atMs: 300 }],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: two kinds of order ────────────────────────────────────────────────────────────── */
// The worked example on Monday's candle: the market order at the open (the day's first price, lesson 11's
// state 1), then the whole day with a limit the price reached, then one it never did. Each state puts its
// sprite in with an `enter` after 300ms, so the last state's has faded (ACTOR_EXIT_MS 260) before the next
// appears on the same spot, from every chip to every other (IF5's rule).
// SEC bulletin: a market order's price "is not guaranteed"; "the last-traded price is not necessarily the price
// at which a market order will be executed"; a buy limit "can only be executed at the limit price or lower";
// "A limit order is not guaranteed to execute. A limit order can only be filled if the stock's market price
// reaches the limit price"; Day orders are "good only during the trading day that the order is entered" (the
// footer). SEC "Trading Basics": orders placed outside regular hours "usually" go at "an opening price".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Two orders',
  title: 'Two kinds of order',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's order on Monday",
        artKey: ART,
        // Day orders "generally cancel at the end of regular trading hours" (bulletin): lesson 11's close.
        footer: "Example prices. Unless he picks a longer time, his order ends at Monday's close.",
        states: [
          {
            chip: 'Market order',
            frame: 'phone',
            // Each caption first names beat 3's choice ("Any price" is a market order), so the name lands on
            // a thing the learner has already seen. The label carries what he paid; the caption carries the
            // price he saw (say it once).
            caption: `Buying at any price is a market order. His goes through at Monday's opening price, not the ${usd(SAW)} he saw.`,
            a11y: "On Sid's phone, a white mark shows Monday's first price, where his market order went through: 50 dollars.",
            labels: [lbl('paid', `Paid ${usd(MONDAY.o)}`, L_PAID, 'accent')],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'm-open', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Limit order',
            frame: 'phone',
            // "His price" is beat 3's "$48 or less", on the label. The thin line crossing the gold line is the
            // price reaching it; "went through", never "went through at $48": below the limit is allowed too.
            caption: `Buying only at his price or lower is a limit order. Monday's price fell to ${usd(MONDAY.l)}, so it went through.`,
            a11y: "Monday's finished green candle. A gold dashed line at 48 dollars crosses its thin line: the price got down there, so he bought.",
            labels: [lbl('status', 'Bought', L_STATUS, 'accent'), lbl('limit', `Limit ${usd(LIMIT_HIT)}`, L_HIT, 'ink')],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'm-limit-hit', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Lower limit',
            frame: 'phone',
            // Lesson 11: the thin line's bottom is the day's lowest price. The gold line sits under it.
            caption: `Say his limit were lower. Monday's lowest price was ${usd(MONDAY.l)}, so this order never went through.`,
            a11y: 'The same candle. The gold dashed line now sits at 46 dollars, below the bottom of the thin line: the price never got that low.',
            labels: [lbl('status', 'Not bought', L_STATUS, 'warn'), lbl('limit', `Limit ${usd(LIMIT_MISS)}`, L_MISS, 'ink')],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'm-limit-miss', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The toggle's market order was at night; the same is true by day. SEC bulletin: "If other orders are
      // executed first, the investor's market order may be executed at a higher price." The picture is lesson
      // 6's own ETF still (Sid's card under the 10 o'clock clock): "its price can change while he waits".
      title: 'By day too',
      body: 'Other orders can go first, so even by day a market order can pay above the price shown.',
      scene: {
        archetype: 'crowd',
        accent: 'green',
        explain: "Lesson 6: his fund's price can change while he waits. The SEC says the last price shown isn't always what a market order pays.",
        story: { artKey: ART, still: 'by-day' },
      },
    },
    {
      kind: 'takeaway',
      // Types of Orders: a market order "guarantees that the order will be executed, but does not guarantee the
      // execution price"; the bulletin: a limit order buys at its price or better and "is not guaranteed to
      // execute". "At any price" is beat 3's own choice. Never "sure to go through": true/false 4 says "almost
      // always", the glossary's words. Lesson 8's line on the tap: why neither can promise both.
      body: 'Market order: goes through, at any price. Limit order: your price or better, maybe never.',
      scene: {
        archetype: 'tradeoff',
        accent: 'green',
        explain: "Lesson 8: nobody knows ahead where a price will go. So neither kind of order can promise both.",
        story: { artKey: ART, still: 'both' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// The market order, faded into new numbers that go the OTHER way (he saw more than it opened at), so the
// toggle's "he paid more" cannot be copied. Each wrong option is a real belief: the price he saw is locked in,
// or a market order waits for that price (a limit order's rule). SEC "Trading Basics" (an opening price) and
// the bulletin ("the last-traded price is not necessarily the price at which a market order will be executed").
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: one night Sid's app shows ${usd(P1.saw)}. He sends a market order. Next morning his fund opens at ${usd(P1.open)}. About what does he pay?`,
  options: [`About ${usd(P1.open)}, the opening price`, `${usd(P1.saw)}, the price he saw`, `Nothing until it's back to ${usd(P1.saw)}`],
  correct: 0,
  explanation: `His order waited for the open, then bought at about ${usd(P1.open)}. A market order never promises the price you saw. This time it was less.`,
  explainWhenRight: true,
  // Sid with his phone, the moment he sends it. Nothing on the picture gives a price.
  scene: {
    artKey: ART,
    frame: 'driveway',
    a11y: 'Sid on the Moon Tees driveway at night with his phone in his hand. Sriyan stands on the left.',
    cast: [still('sriyan', SRI), still('sid', SID), still('phone-small', PHONE_AT)],
  },
};

// The limit order judged on a candle (lesson 11's thin line: the day's lowest price), new numbers. Each wrong
// option is a real slip: a limit order takes the nearest price ($31, the low), or it is promised its own price
// ($30). Bulletin: "A limit order can only be filled if the stock's market price reaches the limit price."
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia sets a limit order to buy at ${usd(P2.limit)}. That day's candle runs from a low of ${usd(P2.low)} to a high of ${usd(P2.high)}. Does it go through?`,
  options: [`No, it never fell to ${usd(P2.limit)}`, `Yes, at ${usd(P2.low)}, the day's low`, `Yes, at ${usd(P2.limit)}, her price`],
  correct: 0,
  explanation: `A limit order to buy goes through only at its price or lower. The day's lowest price was ${usd(P2.low)}, so the price never reached her ${usd(P2.limit)}.`,
  explainWhenRight: true,
  // A grey candle: the question gives no open or close, so no colour, and no gold line, which would answer it.
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: 'A grey candle on a phone screen, its thin line running above and below its box. Nothing marks her price.',
    cast: [still('q-candle', Q_CANDLE)],
  },
};

// Whole-lesson retrieval with lesson 8 in it, balanced 2 true and 2 false: what a market order does not promise
// (1) and does (4), a limit order's "or lower" by name (2: the picture's $48 line, a price under it), and a low
// limit as a way to catch the bottom (3, lesson 8: nobody knows ahead). No statement repeats a caption: each
// asks what the rule MEANS in a new case. Bulletin (market price not guaranteed; buy limit at its price or
// lower; not guaranteed to execute); investor.gov glossary "Market Order" ("almost always guaranteed your order
// will be executed" while there are "willing buyers and sellers").
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: "Monday's green candle on Sid's phone, with a gold dashed line at 48 dollars crossing its thin line.",
    cast: [still('m-limit-hit', BIG)],
  },
  statements: [
    {
      s: 'A market order promises the price your app shows when you tap Buy.',
      a: false,
      explanation: "It promises to go through, not the price. Sid's went through at Monday's open, above the price he saw.",
    },
    {
      s: `Example: Sid sets a limit order to buy at ${usd(LIMIT_HIT)}. It could go through at ${usd(MONDAY.l)}.`,
      a: true,
      explanation: 'A limit order buys at its price or better, and for a buyer, a lower price is better.',
    },
    {
      s: "Setting a low limit price is a sure way to buy at the day's lowest price.",
      a: false,
      explanation: 'If the price never falls that far, it never goes through. Lesson 8: nobody knows ahead how low a price will go.',
    },
    {
      s: 'As long as people are buying and selling, a market order almost always goes through.',
      a: true,
      explanation: "That's what it promises: it goes through. What it can't promise is the price.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF13 to IF16 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 2's rule on new numbers, said as a range instead of a candle.
    question: `Example: a limit order to buy at ${usd(C1.limit)} waits all day. The price stays between ${usd(C1.low)} and ${usd(C1.high)}. Does it go through?`,
    options: [`No, it never got down to ${usd(C1.limit)}`, `Yes, at ${usd(C1.low)}, the day's lowest price`, `Yes, at ${usd(C1.limit)}, the price it set`],
    correct: 0,
    explanation: `It can go through only if the price gets down to ${usd(C1.limit)} or lower. The lowest price that day was ${usd(C1.low)}, so it never did.`,
  },
  {
    // Practice 1's rule the other way round (the price opened higher). SEC "Trading Basics": an opening price.
    question: `Example: a stock last sold at ${usd(C2.last)}. Someone sends a market order that night. It opens at ${usd(C2.open)}. About what do they pay?`,
    options: [`About ${usd(C2.open)}, the opening price`, `${usd(C2.last)}, the last price they saw`, `Nothing until it's back to ${usd(C2.last)}`],
    correct: 0,
    explanation: 'An order sent while the market is closed usually waits for the open. A market order then buys at about the opening price, not the last price shown.',
  },
  {
    // The direction of "or better" for a buyer. Bulletin: a buy limit "can only be executed at the limit price
    // or lower". All three options are the same length, so none is the unique longest.
    question: `Example: someone sets a limit order to buy at ${usd(C3.limit)}. Which price could it never go through at?`,
    options: [usd(C3.limit + 1), usd(C3.limit), usd(C3.limit - 1)],
    correct: 0,
    explanation: `A limit order to buy goes through only at its price or lower. So ${usd(C3.limit)} or ${usd(C3.limit - 1)} could work, but never ${usd(C3.limit + 1)}.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). None is real: every price is a
 * made-up example on a screen tagged "Example" (the story's pill, the toggle's footer, or a question or
 * statement that starts "Example:").
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(SAW),
    usd(MONDAY.o),
    usd(MONDAY.l),
    usd(LIMIT_MISS),
    usd(P1.saw),
    usd(P1.open),
    usd(P2.limit),
    usd(P2.low),
    usd(P2.high),
    usd(C1.limit),
    usd(C1.low),
    usd(C1.high),
    usd(C2.last),
    usd(C2.open),
    usd(C3.limit + 1),
    usd(C3.limit),
    usd(C3.limit - 1),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:12',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '3c4d8bc8', title: 'What Price Will You Really Pay?', reviewedAt: '2026-12-23' },
  num: 12,
  title: 'What Price Will You Really Pay?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

/**
 * Investing Fundamentals lesson 11, "Reading Stock Charts", rewritten for the phone as a SHORT lesson ("Sid's
 * fund chart"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach
 * vocab in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections
 * while changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and
 * such are buns compared to the story lessons." He approved lesson 5 built this way and asked for the rest; on
 * 2026-10-20: "finish IF and polish it to perfection (the non story lessons) to ensure they build up properly
 * and make sense." This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native
 * app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond
 * lessons 1 to 10 and plain teen language; every made-up number is tagged as an example (CONSTITUTION 3.1);
 * nothing says what to buy, sell or do (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * short/if11/spec.md (2026-10-20).
 *
 * HOW IT BUILDS ON LESSON 10. It starts where lesson 10's story left Sid: his fund pieces sit in his regular
 * account (lesson 10, beat 3), and "what grows or shrinks is the fund inside" (lesson 10's idea card). He
 * opens that account on his phone to see how the fund is doing, which is a chart. Lesson 6 is why a FUND has
 * a stock's chart: his fund is bought and sold like a stock, all day, at a price that moves while he waits
 * (lesson 6's ETF toggle), so each day has a first, a highest, a lowest and a last price. The one new idea is
 * the candle that draws those four prices, built in three steps on a toggle, then its colour. The lesson
 * closes on lesson 8's rule applied to charts: a chart shows the past, never what comes next (lesson 8: "Past
 * prices don't tell you future ones, so nobody knows the best moment ahead"), and lesson 2's swings are what
 * the thin lines draw. Practice's last screen mixes this lesson with lessons 2, 8 and 10: a long thin line is a
 * big swing, and one statement only lesson 10 answers (the account does not change what the fund inside is
 * worth). Self-check and fixes: scratchpad short/if11/review.md (2026-10-21).
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 22 recalls "a chart shows the past" and
 * "a chart shows only past prices" (its header and screen 7's reason): the takeaway says it in those words.
 * Lesson 12's current fix module recalls "the open" (kept) and VOLUME and support levels (no longer taught
 * here); lesson 12 is rebuilt at the same time and its fix module goes at registration.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it (fetched
 * 2026-10-20, quotes in scratchpad short/if11/src):
 *  - Nasdaq glossary, "Candlestick chart": "A popular method of charting price fluctuations that displays an
 *    asset's opening, closing, high, and low prices for the period"; "a box, called the real body, with a
 *    vertical line on both the top and bottom"; for upward movement "the bottom of the body is the opening
 *    price and the top of the body is the closing price", for downward the reverse; "the top vertical line
 *    shows the high price for the period, and the bottom vertical line shows the low price for the period".
 *    https://www.nasdaq.com/glossary/c/candlestick-chart
 *  - Fidelity Learning Center, "How to read a crypto chart": "Each candle represents a timeframe. For example,
 *    if you are on a 1 hour chart, each candle represents 1 hour"; "Most commonly, a green or white body
 *    indicates the price has gone up, and a red or black body indicates that it has gone down"; "Line charts
 *    are commonly used with mutual funds, since they have only closing prices and no intraday movement" (why
 *    Sid's fund, an ETF, has candles at all).
 *    https://www.fidelity.com/learning-center/trading-investing/crypto/how-to-read-a-crypto-chart
 *  - Schwab, "How to Read Stock Charts and Trading Patterns": bodies "green or red, depending on whether the
 *    stock closes higher or lower than the open"; "the high and low prices are called the wick or shadow".
 *    https://www.schwab.com/learn/story/how-to-read-stock-charts-and-trading-patterns
 *  - SEC investor.gov, "Mutual Funds and ETFs": "past performance does not predict future returns. But past
 *    performance can tell you how volatile or stable a fund has been over a period of time."
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
 *  - SEC investor.gov, "Updated Investor Bulletin: Exchange-Traded Funds (ETFs)": "ETF shares are traded
 *    throughout the day on national stock exchanges and at market prices."
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24
 *  - Recalled, not re-sourced: lesson 2's swings (native-lessons/if2.ts), lesson 6's ETF and its moving price
 *    (if6.ts), lesson 8's market timing line (if8.ts), lesson 10's regular account and "the box isn't the
 *    investment" (if10.ts).
 *  - Design: CESE 2017 (worked example, then fade); IES practice guide "Organizing Instruction and Study"
 *    (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 5 quizzing); Fyfe et al. 2014 on concreteness
 *    fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): support and resistance, volume, moving averages, the Golden
 * and Death Cross, wick "rejection", doji and other patterns, breakouts (chart-reader tools whose old
 * statistics were unsourced and whose promise of a signal works against lesson 8); "buyers won / sellers won"
 * (every trade has a buyer and a seller); the word OHLC; the rice traders hook; every old figure.
 *
 * ONE WORD PER IDEA: "chart", "candle" (named once, beat 3; "bar" before it is named), "the open" and "the
 * close" (each named once, on its toggle chip), "thin line" (never wick or shadow), "box" (never body),
 * "high" and "low", "price" for one piece's price (lesson 6's word), "worth" for what Sid owns.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Beat 1
 * draws IF4's driveway through IF10's art (if11-story.ts imports it), so IF10 must stay registered whenever
 * IF11 is.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if11-story.ts (Deon is drawn INTO the driveway at IF4's DEON_AT (33, 22); the phone
 * close-up's screen is x 9..52 from row 8, its header on rows 9..14). The outer 5px of every frame fade into the
 * lesson background (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: no React Native imports,
 * so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if11';
const deckId = (screen: number) => `native:investing-fundamentals:11:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Friday's four
 * prices are also what if11-props.ts draws the candle from (FRIDAY there), so the labels sit where the candle
 * says they are.
 */
/** Friday on Sid's fund: open, high, low, close (the toggle). It closed lower than it opened: red. */
const FRIDAY = { o: 50, h: 52, l: 47, c: 48 } as const;
/** Practice 1: a green day whose low dips under its open and whose close is under its high. */
const P1 = { o: 20, h: 24, l: 19, c: 22 } as const;
/** Challenge 1: a red day whose high is above its open. No story names. */
const C1 = { o: 40, h: 42, c: 37 } as const;

/*
 * THE STAGE. Lessons 4 to 10's driveway, unchanged, so a learner knows the friends by side and colour: Sriyan on
 * the LEFT facing right (teal), Sid on the RIGHT facing left (orchid). Then the close-up of Sid's phone: pixel
 * Atlas floats right of it, on plain sky, clear of the screen and of Sid's hands.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
const SRI = at(7, 23);
const SID = at(59, 23);
/** The phone rests just left of Sid's hand (his column 0, rows 11 and 12), 4 x 7, touching it edge to edge. */
const PHONE_AT = at(55, 31);
/** Pixel Atlas: in the sky band right of the roof on the driveway (IF4, IF10), right of the phone close up. */
const ATLAS_OUT = at(62, 5);
const ATLAS_PHONE = at(62, 8);
/** The week of candles on the phone's screen (if11-props.ts `days`, 38 x 25); Friday is its last, at x 47..49. */
const WEEK_AT = at(12, 22);
/** Atlas's light on Friday: right of its box, clear of the label above the week. */
const FRIDAY_GLINT = at(50, 26);
/** Friday's big candle (7 x 31: the high on row 20, the open 32, the close 44, the low 50). */
const BIG = at(15, 20);
/*
 * The labels at their price levels, like a chart's price scale, right of the candle (x 25, pills about 23
 * wide end by x 48, inside the screen). Each pill (6.5 rows at 4x) is centred on its price's row; the close's
 * pill sits one row high so it clears the low's.
 */
const L_HIGH = at(25, 17);
const L_OPEN = at(25, 29);
const L_CLOSE = at(25, 40);
const L_LOW = at(25, 47);
/** "Friday" over the week, above its tallest candle (row 22) and left of Atlas, inside the screen. */
const L_FRIDAY = at(36, 14);
/** A question's one candle, centred on the screen inside the default band (rows 18 to 50). */
const Q_CANDLE = at(27, 21);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lesson 10 in one line,
// beat 2 lesson 6 in one clause, and beat 3 turns the chart into the question the toggle answers. The word
// "candle" is named once, after the picture has shown one (beat 3).
// investor.gov ETF bulletin: "ETF shares are traded throughout the day on national stock exchanges and at
// market prices" (beat 2's "bought and sold like a stock"). Fidelity: "Each candle represents a timeframe" (a
// day here; the toggle's footer says other charts use other lengths).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Sid's fund chart",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Sid's fund chart",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway',
            // Lesson 10, beat 3: "He keeps them in a regular investing account." Lesson 10's idea card: what
            // grows or shrinks is the fund inside, which is what he checks.
            caption: "Sid's fund pieces sit in his regular account. He opens it on his phone to see how the fund is doing.",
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
            // Lesson 6: "Some funds can be bought or sold like a stock, any time during the day. Sid's fund is
            // one." That is why his fund has a stock's kind of chart (Fidelity: mutual funds with one price a
            // day get line charts instead). "All day" says the reason in the caption, so a learner sees why
            // lesson 6 matters here: a price that moves all day has a high and a low (the toggle's state 2).
            caption: 'His fund is bought and sold all day, like a stock (lesson 6). Its chart shows green and red bars.',
            a11y: "A close-up of Sid's phone in his hands. A row of eight small bars appears on the screen, green and red, short and tall.",
            cast: [
              still('atlas', ATLAS_PHONE),
              { actor: 'days', do: 'enter', at: WEEK_AT, atMs: 300, ms: 600 },
              { actor: 'atlas', do: 'play', at: ATLAS_PHONE, atMs: 1200 },
            ],
          },
          {
            frame: 'phone',
            // The question the toggle answers, and the thing's name, once.
            caption: 'Sid asks what one bar means. Atlas lights up the last one, Friday: each bar is one day, called a candle.',
            a11y: "Every bar on the screen turns grey except the last one, Friday's, still red. A twinkle lights it, and Atlas hops.",
            labels: [lbl('friday', 'Friday', L_FRIDAY, 'accent')],
            cast: [
              still('atlas', ATLAS_PHONE),
              still('days', WEEK_AT),
              { actor: 'days', do: 'ghost', ghostSprite: 'days-friday', atMs: 300 },
              { actor: 'glint', do: 'play', at: FRIDAY_GLINT, atMs: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_PHONE, atMs: 1100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: one day, one candle ───────────────────────────────────────────────────────────── */
// The worked example, built a step at a time on Friday's candle: the open, then the high and the low, then the
// close and the box, and only then its colour, because the colour waits for the close. Each state puts its
// candle in with an `enter` after 300ms, so the last state's candle has faded (ACTOR_EXIT_MS 260) before the
// next appears on the same spot, from every chip to every other (IF5's rule).
// Nasdaq glossary: a candle displays "opening, closing, high, and low prices for the period"; "the top vertical
// line shows the high price for the period, and the bottom vertical line shows the low price"; a box between
// open and close. Schwab: "green or red, depending on whether the stock closes higher or lower than the open".
// Fidelity: "Each candle represents a timeframe" (the footer's hour or week).
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'One candle',
  title: 'One day, one candle',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Building Friday's candle",
        artKey: ART,
        footer: 'Example prices. On some charts, one candle is an hour or a week instead.',
        states: [
          {
            chip: 'The open',
            frame: 'phone',
            caption: "When the market opens on Friday, the fund's first price of the day is called the open.",
            a11y: "On Sid's phone, a short white line marks where Friday's price started: 50 dollars.",
            labels: [lbl('open', `Open ${usd(FRIDAY.o)}`, L_OPEN, 'ink')],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'c-open', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
          {
            chip: 'High and low',
            frame: 'phone',
            // Lesson 6's toggle: "Its price can change while he waits." Lesson 2's swings, drawn as one line.
            caption: "All day the price moves, as in lesson 6. A thin line runs from the day's highest price to its lowest.",
            a11y: "A thin grey line runs through the open mark, from the day's high of 52 dollars down to its low of 47 dollars.",
            labels: [
              lbl('high', `High ${usd(FRIDAY.h)}`, L_HIGH, 'muted'),
              lbl('open', `Open ${usd(FRIDAY.o)}`, L_OPEN, 'ink'),
              lbl('low', `Low ${usd(FRIDAY.l)}`, L_LOW, 'muted'),
            ],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'c-swing', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
          {
            chip: 'The close',
            frame: 'phone',
            caption: "Its last price is the close. A box joins open and close. Friday closed lower than it opened, so it's red.",
            a11y: "A red box fills the thin line between the open, 50 dollars, and the close, 48 dollars: Friday's finished candle.",
            labels: [
              lbl('high', `High ${usd(FRIDAY.h)}`, L_HIGH, 'muted'),
              lbl('open', `Open ${usd(FRIDAY.o)}`, L_OPEN, 'ink'),
              lbl('close', `Close ${usd(FRIDAY.c)}`, L_CLOSE, 'ink'),
              lbl('low', `Low ${usd(FRIDAY.l)}`, L_LOW, 'muted'),
            ],
            cast: [still('atlas', ATLAS_PHONE), { actor: 'c-red', do: 'enter', at: BIG, atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The rule, both ways, and the slip practice 1 tests: the high and low never decide the colour.
      // Schwab: "green or red, depending on whether the stock closes higher or lower than the open". Fidelity:
      // "Most commonly, a green or white body indicates the price has gone up, and a red or black body
      // indicates that it has gone down" ("many charts", and the white and black of the tap line; the Nasdaq
      // glossary draws them white and black).
      // "High and low don't count": the slips practice 1 and challenge 1 build in ("its low was under", "its
      // high was above") in the same words, so the rule names what to ignore.
      title: 'Green or red',
      body: "Green: it closed higher than it opened. Red: it closed lower. High and low don't count.",
      scene: {
        archetype: 'tradeoff',
        accent: 'green',
        explain: 'Many charts use green and red this way. Some use white for higher and black for lower instead.',
        story: { artKey: ART, still: 'colors' },
      },
    },
    {
      kind: 'takeaway',
      // Lesson 22's recalled line, "a chart shows the past", in those words, with lesson 2's swings (investor.gov:
      // past performance "can tell you how volatile or stable a fund has been") and lesson 8's limit
      // (investor.gov: "past performance does not predict future returns").
      body: 'A chart shows the past: where a price went and how much it swung. Not what comes next.',
      scene: {
        archetype: 'sequence',
        accent: 'green',
        explain: "Lesson 8: past prices don't tell you future ones, so nobody knows the best moment ahead.",
        story: { artKey: ART, still: 'past' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Numbers to colour: the toggle's worked example faded into new numbers, with both slips the toggle warned
// about built in. Its low ($19) is under its open, so "it went down, so red" is a real slip; its close ($22) is
// under its high ($24), so "it closed below the top" is another. Only open against close decides: green.
// Nasdaq glossary (open, high, low, close); Schwab (green or red by close against open).
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a stock opens at ${usd(P1.o)}. That day its high is ${usd(P1.h)}, its low ${usd(P1.l)}, and it closes at ${usd(P1.c)}. What color is its candle?`,
  options: [`Green, it closed above ${usd(P1.o)}`, `Red, its low was under ${usd(P1.o)}`, 'Red, it closed under its high'],
  correct: 0,
  explanation: `Only the open and the close set the color. It closed at ${usd(P1.c)}, above its ${usd(P1.o)} open, so it's green. The high and low are the thin line.`,
  explainWhenRight: true,
  // The candle's shape in muted grey: its colour is the question. No labels: the prompt has the prices.
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: 'A candle on a phone screen in grey: a box, a long thin line above it and a short one below. Its color is the question.',
    cast: [still('c-asked', Q_CANDLE)],
  },
};

// The reverse direction: from a colour to where the last price is. Needs both ideas at once: the close is one
// end of the box (state 3), and green means it ended higher than it started (the idea card), so the close is
// the box's top. The long line above makes "the top of the thin line" (the high) a real slip.
// Nasdaq glossary: for upward movement "the top of the body is the closing price"; "the top vertical line
// shows the high price".
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: 'This candle is green. Which part of it shows the price at the end of the day?',
  options: ['The top of the box', 'The top of the thin line', 'The bottom of the box'],
  correct: 0,
  explanation: 'Green means it closed higher than it opened, so the box runs up from the open to the close. The top of the thin line is the high.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: 'A green candle on a phone screen: a box near the bottom, a long thin line rising high above it, and a short one below.',
    cast: [still('c-green-long', Q_CANDLE)],
  },
};

// Whole-lesson retrieval with lessons 2, 8 and 10 in it, balanced 2 true and 2 false: what a long thin line
// means (this lesson's high and low, read as lesson 2's swing, on the picture: Friday's is the longest), red is
// not "down all day" (Friday was red, yet its high was above its open), the account does not change what the
// fund inside is worth (lesson 10), and a run of green days predicts nothing (lesson 8). Statement 1 asks what
// the thin line MEANS for a day, never the toggle's own sentence back (an echo is word matching). Statement 2's
// reason never says the price rose "first": a candle cannot show whether the high or the low came first.
// Nasdaq glossary (lines show the high and the low); investor.gov "Mutual Funds and ETFs" (past performance
// "can tell you how volatile or stable a fund has been", and "does not predict future returns").
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: "Sid's phone showing eight days of his fund's candles, green and red, short and tall. Friday's, the last, is the tallest.",
    cast: [still('days', WEEK_AT)],
  },
  statements: [
    {
      s: "On one chart, the taller a candle's thin line, the more its price swung that day.",
      a: true,
      explanation: "The thin line runs from the day's high to its low, so a long one means a big swing. On Sid's phone, Friday's is the longest.",
    },
    {
      s: 'A red candle means the price went down all day long.',
      a: false,
      explanation: 'Red only means it closed lower than it opened. Friday was red, yet its high was above its open, so its price rose at some point.',
    },
    {
      s: "When his fund's price goes up, Sid's pieces are worth more, whatever account holds them.",
      a: true,
      explanation: 'Lesson 10: the account just holds the fund. What grows or shrinks is the fund inside.',
    },
    {
      // "Say": the picture's eight days hold no run of five green, so the run is a what-if, not a misreading of
      // the scene. "Green" is this lesson's word, so "higher" never leaves "than what?" open.
      s: "Say Sid's fund has 5 green days in a row. Then the next day will be green too.",
      a: false,
      explanation: "A chart shows only the past. Lesson 8: past prices don't tell you future ones.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF12 to IF15 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule the other way round (a red day), on new numbers: its high above the open is the slip.
    question: `Example: a stock opens at ${usd(C1.o)}, hits a high of ${usd(C1.h)} and closes at ${usd(C1.c)}. Is that day's candle green or red?`,
    options: ['Red, it closed under its open', `Green, its high was above ${usd(C1.o)}`, `Green, it rose to ${usd(C1.h)} that day`],
    correct: 0,
    explanation: `Only the open and the close set the color. It closed at ${usd(C1.c)}, under its ${usd(C1.o)} open, so it's red. Its ${usd(C1.h)} high is the top of the thin line.`,
  },
  {
    // What each part of a candle shows. Nasdaq glossary: the lines show the high and the low.
    question: 'On a candle chart, what does the thin line through each candle show?',
    options: ['Its highest and lowest prices', 'Its first and last prices', 'Where its price is likely to go next'],
    correct: 0,
    explanation: 'The thin line runs from the highest price to the lowest. The box shows the first and last prices, and no part shows the future.',
  },
  {
    // Lesson 8's rule on a chart. investor.gov: "past performance does not predict future returns".
    question: "A stock's chart shows 10 green candles in a row. What does that tell you about the next day?",
    options: ["It can't say for sure", 'The next one will be green too', 'The next one is due to be red'],
    correct: 0,
    explanation: 'A chart shows only the past. Past prices don\'t predict future ones, so 10 green days say nothing for sure about the next.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). None is real: every price is a
 * made-up example on a screen tagged "Example" (the toggle's footer, or a question that starts "Example:").
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(FRIDAY.o),
    usd(FRIDAY.h),
    usd(FRIDAY.l),
    usd(FRIDAY.c),
    usd(P1.o),
    usd(P1.h),
    usd(P1.l),
    usd(P1.c),
    usd(C1.o),
    usd(C1.h),
    usd(C1.c),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:11',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '0c779c96', title: 'Reading Stock Charts', reviewedAt: '2026-10-20' },
  num: 11,
  title: 'Reading Stock Charts',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

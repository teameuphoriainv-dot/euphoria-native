/**
 * Investing Fundamentals lesson 14, "Growth vs Value Investing", rewritten for the phone as a SHORT lesson
 * ("Paying for later"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." And for the whole course (again on 2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is rewritten
 * IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 13 and plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money
 * (3.3); no em or en dashes (section 4). Build spec: scratchpad short/if14/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSON 13. It opens on lesson 13's own picture (Deon keeping part of Moon Tees' profit for a
 * second printer and paying the rest to the owners) and its idea card ("Many growing companies pay none"), which
 * leaves Sid a question: then why buy their shares? The answer is the lesson. On lesson 13's felt boards, where a
 * share's price sat beside the cash it pays a year, a share's price now sits beside the PROFIT it makes a year:
 * dollars of price for each $1 of profit. A bakery costs 10 for each 1, a game company 25, because buyers expect
 * its profit to grow fast and "pay a lot today for the profit they expect later". Then Sid's answer, lesson 1's idea
 * (if the profit grows, the price can rise), with its catch in the same card (if not, it can fall a lot), one real
 * pair of years in which growth and value took turns (2022, 2023, as lesson 13's total return), and lesson 8's
 * "nobody knows ahead of time". Growth stock and value stock are named once, in an idea card; P/E is not. A story
 * still's `explain` is VoiceOver only (PixelScene), so every idea the practice asks is in a caption or a card body.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 16's "Why stocks can turn first" card quotes
 * "Lesson 14: buyers pay a lot today for the profit they expect later." (chip 3 of screen 2, word for word);
 * lesson 19 recalls "a stock is worth more when the company earns more" (the "Sid's answer" card: its body in
 * plain words, its VoiceOver line word for word); lesson 15 (being rebuilt) recalls the taking turns and the
 * takeaway. Nothing later uses P/E, PEG, interest rates and growth stocks, or the decades, all left out here.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "Stocks": "Growth stocks have earnings growing at a faster rate than the market average.
 *    They rarely pay dividends and investors buy them in the hope of capital appreciation."; "Value stocks have a
 *    low price-to-earnings (PE) ratio, meaning they are cheaper to buy than stocks with a higher PE. Value stocks
 *    may be growth or income stocks" (so no screen says value stocks usually pay dividends: the bakery is an
 *    example); "But stock prices move down as well as up."
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - FINRA, "Stocks": growth stock prices "may be higher than their current profits seem to warrant. That's because
 *    investors are buying the stock based on potential for future earnings"; "If not, the stock's price might
 *    decline dramatically."; "Most growth stock companies tend to plow gains directly back into the company rather
 *    than pay dividends."; "Generally, growth stocks tend to be more volatile than value stocks."; growth and value
 *    returns "tend to follow a cycle of strength and weakness." https://www.finra.org/investors/investing/investment-products/stocks
 *  - FTSE Russell, "Russell US Indexes Spotlight", January 2023, Chart 1 (total return, full year 2022): Russell
 *    1000 Growth -29.1%, Russell 1000 Value -7.5% (the text: the Russell 1000 Value "falling 7.5%").
 *    https://www.lseg.com/content/dam/ftse-russell/en_us/documents/research/us_russell_quarterly_spotlight_q4_2022_final_1.pdf
 *  - FTSE Russell, "Russell US Indexes Spotlight", January 2024, Chart 1 (total return, 12 months of 2023): Russell
 *    1000 Growth 42.7%, Russell 1000 Value 11.5% (the text: Growth "finished 2023 with a gain of 42.7%").
 *    https://www.lseg.com/content/dam/ftse-russell/en_us/documents/market-insights/russell-us-index-spotlight/us-russell-quarterly-spotlight-q4-2023.pdf
 *  - Recalled, not re-sourced: lesson 1's "earns more, people would pay more for a piece" (native-lessons/if1.ts),
 *    lesson 6's index as a list (if6.ts), lesson 8's "Past prices don't tell you future ones" (if8.ts), lesson 13's
 *    profit, keep it or pay it out, and total return (if13.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing, Rec. 7 deep explanatory questions); Fyfe et al. on concreteness fading (scratchpad
 *    if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the names P/E and PEG and PEG's arithmetic, "style rotation" and
 * "factor investing", why rising interest rates hit growth stocks harder (it needs present value), the decades
 * (2000 to 2010, 2010 to 2021), typical P/E and sales ranges, Nasdaq, Cisco, Nvidia, Apple, JPMorgan, Kodak,
 * Buffett, Graham, Lynch and GARP, the 1927 to 2023 figure, and the late-2021 tilt scenario (it rewarded timing
 * from hindsight, against lesson 8).
 *
 * ONE WORD PER IDEA: "share" (lessons 6, 8 and 13; never "piece" here), "profit" (lesson 13's, never earnings),
 * "price" for what a share costs and "worth" (lesson 1's) for what it is worth, so "value" only ever names value
 * stocks; "growth stock" and "value stock" named once, in the idea card; "the lead" for doing better.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF5. Every picture reuses IF13's and
 * IF5's frames (if14-story.ts), so IF13 and IF5 must stay registered whenever IF14 is.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if14-story.ts (Deon is drawn INTO IF13's garage and driveway frames at (33, 22)). The
 * outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests there.
 * Pure data: no React Native imports and no art imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if14';
const deckId = (screen: number) => `native:investing-fundamentals:14:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each ratio the
 * lesson states is computed here, so a changed number can never leave a sum that no longer adds up. Every price
 * divides evenly by its profit: no screen asks for a decimal.
 */
/** The unit every ratio is counted in: dollars of price for each $1 of yearly profit. */
const UNIT = 1;
/** Screen 2, chip 1: the bakery. Lesson 13's own $20 share price, so the learner meets a number they know. */
const BAKERY_PRICE = 20;
const BAKERY_PROFIT = 2;
const BAKERY_EACH = BAKERY_PRICE / BAKERY_PROFIT; // 10
/** Screen 2, chips 2 and 3: the game company, 25 coins beside 1 (lesson 13's 25-coin board, full). */
const GAME_PRICE = 25;
const GAME_PROFIT = 1;
const GAME_EACH = GAME_PRICE / GAME_PROFIT; // 25
/** Practice 1: the worked example faded to new numbers. The slips: times, minus, plus. */
const P1_PRICE = 24;
const P1_PROFIT = 2;
const P1_EACH = P1_PRICE / P1_PROFIT; // 12, the answer
const P1_TIMES = P1_PRICE * P1_PROFIT; // 48
const P1_MINUS = P1_PRICE - P1_PROFIT; // 22
const P1_PLUS = P1_PRICE + P1_PROFIT; // 26
/** Practice 2: the same price, two profits. A costs 20 for each 1, B only 5. */
const P2_PRICE = 20;
const P2_A = 1;
const P2_B = 4;
const P2_A_EACH = P2_PRICE / P2_A; // 20
const P2_B_EACH = P2_PRICE / P2_B; // 5
/** Challenge 1, the same rule with no story names. */
const C1_PRICE = 45;
const C1_PROFIT = 3;
const C1_EACH = C1_PRICE / C1_PROFIT; // 15, the answer
const C1_TIMES = C1_PRICE * C1_PROFIT; // 135
const C1_MINUS = C1_PRICE - C1_PROFIT; // 42
const C1_PLUS = C1_PRICE + C1_PROFIT; // 48

/*
 * THE REAL YEARS (sources above): total returns of FTSE Russell's lists of big US growth and value stocks (the
 * Russell 1000 Growth and Value indexes), as said on screen. The minus sign is U+2212 (DM Sans draws it), as in
 * lesson 13's worth pills.
 */
const G_2022 = '29.1%';
const V_2022 = '7.5%';
const G_2023 = '42.7%';
const V_2023 = '11.5%';
const RUSSELL_2022 =
  'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/research/us_russell_quarterly_spotlight_q4_2022_final_1.pdf';
const RUSSELL_2023 =
  'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/market-insights/russell-us-index-spotlight/us-russell-quarterly-spotlight-q4-2023.pdf';

/*
 * THE STAGE. Lesson 13's (and lesson 4's), unchanged, so a learner who met them there knows them by side and
 * colour: Sriyan, the lender, on the LEFT facing right (teal); Sid, the owner, on the RIGHT facing left (orchid);
 * Deon drawn into the frame in the middle. Nobody walks across the stage and no hand-off crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
/* A held card rests just OUTSIDE the hand, touching it edge to edge (IF4's spots), so no prop overlaps a body. */
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas: in the garage between the window and the lamp, outdoors right of the roof, on the bench close up. */
const ATLAS_IN = at(21, 6);
const ATLAS_OUT = at(62, 5);
const ATLAS_BENCH = at(40, 8);
/** Lesson 13's garage: the printer, and the year's money as the kept part (2 coins) and the paid part (1). */
const PRINTER = at(35, 29);
const PAY = at(50, 31);
const KEEP = at(50, 33);
/** The second printer's space, a dashed outline on the floor right of the bench (lesson 13 beat 3). */
const GHOST_PRINTER = at(61, 36);
/**
 * Labels sit on the floor band (y 46), below every foot, card and board. The right pill starts at x 41, not lesson
 * 13's 44: "Profit $2 a year" is 32.5px wide at 4x, and from 44 it reached 1.5px into the right fade (story-motion-pin).
 */
const FLOOR = 46;
const leftLabel = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'left', text, at: at(8, FLOOR), tone });
const rightLabel = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'right', text, at: at(41, FLOOR), tone });
/**
 * Screen 3's percent pills are wider ("Growth −29.1%" is 33.5px at 4x), so they get their own spots: the left one
 * starts at 6 and the right one at 43, a 3.5px gap between them and both clear of the fades.
 */
const yearLeft = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'left', text, at: at(6, FLOOR), tone });
const yearRight = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'right', text, at: at(43, FLOOR), tone });
/*
 * THE BOARDS (lesson 13's): the LEFT board is one share's price, one coin a dollar; the RIGHT board is what that
 * share brings in a year, here the profit it makes. Copies are 3x4 counted 5 to a row with gap 1, as lesson 13
 * (if14-story.ts PRICE_AT and PROFIT_AT), so 25 fit on the felt. The profit buyers expect LATER lies under the one
 * lit coin, where the grid's second and third rows would be.
 */
const LEFT_GRID = at(11, 9);
const RIGHT_GRID = at(49, 9);
const LATER_AT = at(49, 14);
const grid5 = (n: number) => ({ n, perRow: 5, gap: 1 });
/** On the bench (top row 36): the two companies, cards A and B, and the two blocks with an arrow beside each. */
const GAME_AT = at(14, 24);
const BAKERY_AT = at(56, 24);
const CARD_A = at(18, 24);
const CARD_B = at(52, 24);
const GROWTH_AT = at(8, 25);
const VALUE_AT = at(44, 25);
const G_ARROW = at(29, 25);
const V_ARROW = at(65, 25);
/** The short up arrow stands on the bench, as the long one does: both rise from the same floor. */
const V_ARROW_UP = at(65, 31);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 is lesson 13's beat 3, replayed: the
// learner sees the choice lesson 13 named ("Keep it or pay it out"). Beat 2 turns lesson 13's idea card ("Many
// growing companies pay none") into Sid's question. Beat 3 sets up the two companies screen 2 prices. No new word.
// FINRA "Stocks": "Most growth stock companies tend to plow gains directly back into the company rather than pay
// dividends." investor.gov "Stocks": growth stocks "rarely pay dividends". (URLs above.)
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Paying for later',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Paying for later',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            // Lesson 13's picture and words ("keeps part of what's left, to save for a second printer"), recalled.
            caption: 'Moon Tees kept part of its profit to grow, saving for a second printer. It paid the rest to its owners.',
            a11y: 'In the garage, a dashed outline of a second printer appears by the bench. Two coins stay with Deon; the top coin slides away toward the owners.',
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              still('stack-keep', KEEP),
              still('stack-pay', PAY),
              { actor: 'printer-ghost', do: 'stamp', at: GHOST_PRINTER, atMs: 300 },
              // Right, toward the driveway door and the owners, over the ghost printer's top without touching it.
              { actor: 'stack-pay', do: 'slide', at: at(76, 31), atMs: 1200, ms: 700 },
              { actor: 'stack-pay', do: 'exit', atMs: 1700, ms: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 2000 },
            ],
          },
          {
            frame: 'driveway',
            // Lesson 13's "Many growing companies pay none", said by the careful one; the owner asks what the lesson
            // answers. "Growing" keeps it a fact about growing companies (FINRA), not about every company.
            caption: 'Sriyan says many growing companies keep all their profit and pay no dividend. Sid asks: then why buy their shares?',
            a11y: 'On the driveway at night, Sriyan walks up with his teal loan paper and Sid with his purple card. Atlas blinks above the roof.',
            cast: [
              still('atlas', ATLAS_OUT),
              // Each friend carries his item on the same start, length and gait as his walk (`walk: true` and the
              // item's `-walk` twin), as in lesson 13 beat 1, so it rides his walk clock instead of floating.
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'note', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'bench',
            // The two companies screen 2 prices. "Grows slowly" is this example's bakery, not a rule about value
            // stocks (investor.gov: value stocks "may be growth or income stocks").
            caption: 'Atlas shows two companies. A game company keeps all its profit to grow fast. A bakery grows slowly and pays a dividend.',
            a11y: 'On the workbench, two company cards fade in: a green one with a gamepad, marked Game company, and a cream one with a loaf, marked Bakery.',
            labels: [
              { id: 'game', text: 'Game company', at: at(8, FLOOR), tone: 'ink' },
              { id: 'bakery', text: 'Bakery', at: at(54, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'game-card', do: 'enter', at: GAME_AT, atMs: 300, ms: 500 },
              { actor: 'bakery-card', do: 'enter', at: BAKERY_AT, atMs: 800, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 1400 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: price beside profit ───────────────────────────────────────────────────────────── */
// The worked example on lesson 13's boards, then the reason, then the names. Chip 1 and 2 count each price and
// profit in, coin by coin; chip 3 keeps them and lays the profit buyers expect later under the one lit coin, in
// hollow rings (an outline is something not yours yet: lesson 4's dashed printer). The sentence lesson 16 quotes is
// chip 3's second sentence, word for word.
// FINRA "Stocks": growth stock prices "may be higher than their current profits seem to warrant. That's because
// investors are buying the stock based on potential for future earnings"; "If not, the stock's price might decline
// dramatically."; "Generally, growth stocks tend to be more volatile than value stocks." investor.gov "Stocks":
// "Value stocks have a low price-to-earnings (PE) ratio, meaning they are cheaper to buy than stocks with a higher PE."
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Growth and value',
  title: 'Price beside profit',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Price and profit',
        artKey: ART,
        footer: 'Example companies and numbers.',
        states: [
          {
            chip: 'Bakery',
            frame: 'boards',
            // Dollars in words, as lesson 13's yield toggle, so the pills can carry the $ figures (say it once).
            caption: `A bakery share costs ${String(BAKERY_PRICE)} dollars and makes ${String(BAKERY_PROFIT)} dollars of profit a year: ${String(BAKERY_EACH)} dollars for each dollar of profit.`,
            a11y: 'On the left board, 20 gold coins: the price of one bakery share. On the right board, 2 coins: the profit that share makes in a year.',
            labels: [leftLabel(`Price ${usd(BAKERY_PRICE)}`, 'ink'), rightLabel(`Profit ${usd(BAKERY_PROFIT)} a year`, 'ink')],
            cast: [
              { actor: 'coin-s', do: 'count', at: LEFT_GRID, ...grid5(BAKERY_PRICE), derivedFrom: `costs ${String(BAKERY_PRICE)}` },
              { actor: 'coin-p', do: 'count', at: RIGHT_GRID, ...grid5(BAKERY_PROFIT), atMs: 1200, derivedFrom: `makes ${String(BAKERY_PROFIT)}` },
            ],
          },
          {
            chip: 'Game company',
            frame: 'boards',
            // "Not 10": the comparison is the point, so the caption names the bakery's number beside the new one.
            caption: `A game company share costs ${String(GAME_PRICE)} dollars and makes ${String(GAME_PROFIT)} dollar of profit a year: ${String(GAME_EACH)} for each dollar, not ${String(BAKERY_EACH)}.`,
            a11y: 'On the left board, 25 gold coins: the price of one game company share. On the right board, just 1 coin: its profit for a year.',
            labels: [leftLabel(`Price ${usd(GAME_PRICE)}`, 'ink'), rightLabel(`Profit ${usd(GAME_PROFIT)} a year`, 'warn')],
            cast: [
              { actor: 'coin-s', do: 'count', at: LEFT_GRID, ...grid5(GAME_PRICE), derivedFrom: `costs ${String(GAME_PRICE)}` },
              { actor: 'coin-p', do: 'count', at: RIGHT_GRID, ...grid5(GAME_PROFIT), atMs: 1400, derivedFrom: `makes ${String(GAME_PROFIT)}` },
            ],
          },
          {
            chip: 'Why pay more?',
            frame: 'boards',
            // IF16's contract sentence, word for word: "buyers pay a lot today for the profit they expect later".
            caption: "Buyers expect the game company's profit to grow fast. They pay a lot today for the profit they expect later.",
            a11y: 'The same 25 coins and 1 coin. Below the 1 coin, two rows of hollow gold rings fade in: profit buyers hope the game company will make later.',
            labels: [leftLabel(`Price ${usd(GAME_PRICE)}`, 'ink'), rightLabel('Expected later', 'accent')],
            cast: [
              { actor: 'coin-s', do: 'count', instant: true, at: LEFT_GRID, ...grid5(GAME_PRICE) },
              { actor: 'coin-p', do: 'count', instant: true, at: RIGHT_GRID, ...grid5(GAME_PROFIT) },
              { actor: 'later', do: 'enter', at: LATER_AT, atMs: 400, ms: 600 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The names, once, beside the worked example. "Like the bakery": an example, never "value stocks pay dividends".
      // A story still's `explain` is VoiceOver only (PixelScene joins it to the image label; the card shows title
      // and body), so nothing the practice asks lives only there.
      title: 'Growth stocks and value stocks',
      body: `Growth stocks cost a lot for each ${usd(UNIT)} of profit. Value stocks, like the bakery, cost less.`,
      scene: {
        archetype: 'scale',
        accent: 'green',
        explain: 'The game company is a growth stock: buyers expect its profit to grow fast, so they pay more for each dollar.',
        story: { artKey: ART, still: 'pricey' },
      },
    },
    {
      kind: 'idea',
      // Sid's question from the story, answered in the visible body, with its catch. FINRA "Stocks": "If the stock
      // fulfills expectations, even investors who pay high prices might realize a profit. If not, the stock's price
      // might decline dramatically." investor.gov "Stocks": growth stocks are bought "in the hope of capital
      // appreciation". Lesson 1's idea (a share is worth more when its company earns more), which IF19 recalls from
      // here, is the first sentence, and word for word in the VoiceOver line. "Swing", lesson 2's word: "volatile"
      // is on the jargon list (FINRA: "Generally, growth stocks tend to be more volatile than value stocks").
      title: "Sid's answer, and the catch",
      body: "If a growth company's profit grows, its share price can rise. If not, it can fall a lot.",
      scene: {
        archetype: 'swing',
        accent: 'green',
        explain: 'Lesson 1: a share is worth more when its company earns more. Growth stocks tend to swing more than value stocks.',
        story: { artKey: ART, still: 'hopes' },
      },
    },
  ],
};

/* ── Screen 3: taking turns ──────────────────────────────────────────────────────────────────── */
// One real pair of years. The blocks stay; only the arrows change, and each state's arrows fade in after 300ms, so
// the last state's arrows have faded (ACTOR_EXIT_MS 260) before anything appears on the same spot. Arrow lengths are
// ORDER, never amounts: the pills carry the real percents. "Total returns" is lesson 13's word (worth plus cash),
// and lesson 6 taught that an index is a list. No cause is given for either year.
// FTSE Russell Spotlight, January 2023 and January 2024, Chart 1 (URLs above). FINRA "Stocks": growth and value
// returns "tend to follow a cycle of strength and weakness".
const BLOCKS: StoryCue[] = [still('atlas', ATLAS_BENCH), still('growth', GROWTH_AT), still('value', VALUE_AT)];
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Taking turns',
  title: 'Taking turns',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Who did better?',
        artKey: ART,
        footer: "Real total returns of FTSE Russell's lists of big US growth and value stocks.",
        states: [
          {
            chip: '2022',
            frame: 'bench',
            caption: 'In 2022, both kinds fell. Growth stocks fell far more than value stocks.',
            a11y: 'Two blocks of small company tiles: growth stocks in cool colours, value stocks in warm ones. A long amber down arrow by growth, a short one by value.',
            labels: [yearLeft(`Growth −${G_2022}`, 'warn'), yearRight(`Value −${V_2022}`, 'warn')],
            cast: [
              ...BLOCKS,
              { actor: 'down-long', do: 'enter', at: G_ARROW, atMs: 300, ms: 400 },
              { actor: 'down-short', do: 'enter', at: V_ARROW, atMs: 300, ms: 400 },
            ],
          },
          {
            chip: '2023',
            frame: 'bench',
            caption: 'In 2023, the lead switched. Growth stocks rose far more than value stocks.',
            a11y: 'The same two blocks of tiles. A long green up arrow by the growth stocks, and a short one by the value stocks.',
            labels: [yearLeft(`Growth +${G_2023}`, 'accent'), yearRight(`Value +${V_2023}`, 'ink')],
            cast: [
              ...BLOCKS,
              { actor: 'up-long', do: 'enter', at: G_ARROW, atMs: 300, ms: 400 },
              { actor: 'up-short', do: 'enter', at: V_ARROW_UP, atMs: 300, ms: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // Lesson 15 (being rebuilt) recalls this line. Lesson 8's market timing, recalled in the explain.
      body: 'The lead keeps switching between growth and value, and nobody knows ahead of time when.',
      scene: {
        archetype: 'cycle',
        accent: 'green',
        explain: "Lesson 8: past prices don't tell you future ones.",
        story: { artKey: ART, still: 'turns' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 6) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each fits under its full-size picture on an iPhone 17
// (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: screen 2's worked example (20 and 2 make 10) faded to new numbers, so copying 10 is not possible.
// Each wrong option is a real slip: multiplying ($48), subtracting ($22), adding ($26).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a share costs ${usd(P1_PRICE)} and makes ${usd(P1_PROFIT)} of profit a year. How much do buyers pay for each ${usd(UNIT)} of profit?`,
  options: [usd(P1_EACH), usd(P1_TIMES), usd(P1_MINUS), usd(P1_PLUS)],
  correct: 0,
  explanation: `Divide the price by the profit, like the bakery's 20 and 2. ${usd(P1_PRICE)} for ${usd(P1_PROFIT)} of profit is ${usd(P1_EACH)} for each ${usd(UNIT)}.`,
  explainWhenRight: true,
  // The boards with this question's own numbers counted in, and no labels: the learner works out the ratio.
  scene: {
    artKey: ART,
    frame: 'boards',
    band: [6, 38],
    a11y: "On the left felt board, 24 gold coins: one share's price. On the right board, 2 coins: the profit it makes in a year.",
    cast: [
      { actor: 'coin-s', do: 'count', instant: true, at: LEFT_GRID, ...grid5(P1_PRICE) },
      { actor: 'coin-p', do: 'count', instant: true, at: RIGHT_GRID, ...grid5(P1_PROFIT) },
    ],
  },
};

// Apply rung: chips 2 and 3 on a new pair. The same price hides the difference; the learner has to divide, then use
// the reason ("They pay a lot today for the profit they expect later"). The wrong options are real beliefs: same
// price, same thing (Both equally); more profit now means faster growth (Company B). No "growth stock" in the
// prompt, so it can't be answered by matching a word.
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: shares of A and B both cost ${usd(P2_PRICE)}. A makes ${usd(P2_A)} of profit a year, B makes ${usd(P2_B)}. Which do buyers expect to grow faster?`,
  // 12 characters at most, so the three sit in one row and the picture keeps its full size (answer-layout ROW_MAX_CHARS).
  options: ['Company A', 'Company B', 'Both equally'],
  correct: 0,
  explanation: `Buyers pay ${usd(P2_A_EACH)} for each ${usd(UNIT)} of A's profit, but only ${usd(P2_B_EACH)} for B's. Paying that much means they expect A's profit to grow fast.`,
  explainWhenRight: true,
  // Two plain cards, one per company, before anything happens: no prices or coins, which would answer it.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: 'Two plain company cards on the workbench: a blue one marked A and an orange one marked B.',
    cast: [still('card-a', CARD_A), still('card-b', CARD_B)],
  },
};

// Whole-lesson retrieval with lessons 13 and 8 in it: keep it or pay it out (statement 1, lesson 13 and the game
// company), the catch (2, as the belief it corrects, not the card's words), the real year (3) and nobody knows (4),
// balanced 2 true and 2 false, each explaining itself. FINRA and investor.gov "Stocks"; FTSE Russell 2022 (above).
const s6: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: both blocks, a question mark over each.
  scene: {
    artKey: ART,
    frame: 'turns',
    band: [14, 46],
    a11y: 'Two blocks of small company tiles on the workbench, growth stocks and value stocks, with a white question mark over each.',
  },
  statements: [
    {
      s: 'A company can make a profit and still pay no dividend.',
      a: true,
      // investor.gov "Stocks": growth stocks "rarely pay dividends".
      explanation: 'It can keep all its profit to grow, like the game company. Growth companies rarely pay dividends.',
    },
    {
      s: "Once buyers expect a company's profit to grow fast, its share price can't fall much.",
      a: false,
      explanation: "If that growth doesn't come, the price can fall a lot. Growth stocks tend to swing more than value stocks.",
    },
    {
      s: 'In 2022, big US growth stocks fell more than big US value stocks.',
      a: true,
      explanation: `Growth stocks fell ${G_2022} and value stocks ${V_2022}, counting dividends. Both fell, but growth fell far more.`,
    },
    {
      s: "Growth stocks did better in 2023, so they'll do better next year too.",
      a: false,
      explanation: "The lead keeps switching. Past prices don't tell you future ones, so nobody knows which kind leads next.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers. $135 multiplied, $42 subtracted, $48 added.
    question: `Example: a share costs ${usd(C1_PRICE)} and makes ${usd(C1_PROFIT)} of profit a year. How much do buyers pay for each ${usd(UNIT)} of profit?`,
    options: [usd(C1_EACH), usd(C1_TIMES), usd(C1_MINUS), usd(C1_PLUS)],
    correct: 0,
    explanation: `Divide the price by the profit: ${usd(C1_PRICE)} for ${usd(C1_PROFIT)} of profit is ${usd(C1_EACH)} for each ${usd(UNIT)}.`,
  },
  {
    // The reason, in the words lesson 16 recalls. Each wrong option is a belief: dividends, a promise, profit today.
    question: `Buyers often pay a lot for each ${usd(UNIT)} of a growth company's profit. Why?`,
    options: ['They expect its profit to grow fast', 'It pays the biggest dividends', 'Its price is promised never to fall', 'It makes the most profit right now'],
    correct: 0,
    explanation: "They pay a lot today for the profit they expect later. Most growth companies keep their profit to grow, and nothing promises the growth will come.",
  },
  {
    // Taking turns and lesson 8, together. The wrong options are the two ways of reading a pattern into it.
    question: 'Value stocks did better than growth stocks last year. Which kind will do better next year?',
    options: ['Nobody knows ahead of time', 'Value stocks, since they just led', "Growth stocks, since it's their turn"],
    correct: 0,
    explanation: "The lead keeps switching, and past prices don't tell you future ones. Either kind could do better next year.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The four real ones are FTSE Russell's
 * total returns for 2022 and 2023. Every other figure is a made-up example on a screen tagged "Example" (the
 * toggle's footer, or a question that starts "Example:"), except $1, the unit every ratio is counted in ("for each
 * $1 of profit").
 */
export const figures: NativeFigures = {
  real: [
    { figure: G_2022, source: RUSSELL_2022 },
    { figure: V_2022, source: RUSSELL_2022 },
    { figure: G_2023, source: RUSSELL_2023 },
    { figure: V_2023, source: RUSSELL_2023 },
  ],
  examples: [
    usd(UNIT),
    usd(BAKERY_PRICE),
    usd(BAKERY_PROFIT),
    usd(GAME_PRICE),
    usd(P1_PRICE),
    usd(P1_EACH),
    usd(P1_TIMES),
    usd(P1_MINUS),
    usd(P1_PLUS),
    usd(P2_B),
    usd(P2_B_EACH),
    usd(C1_PRICE),
    usd(C1_PROFIT),
    usd(C1_EACH),
    usd(C1_TIMES),
    usd(C1_MINUS),
    usd(C1_PLUS),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:14',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '6b39b4ac', title: 'Why Pay $25 for $1 of Profit?', reviewedAt: '2026-12-23' },
  num: 14,
  title: 'Why Pay $25 for $1 of Profit?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6],
  challenge,
};

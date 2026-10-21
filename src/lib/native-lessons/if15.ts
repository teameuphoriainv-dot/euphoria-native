/**
 * Investing Fundamentals lesson 15, "International Investing", rewritten for the phone as a SHORT lesson
 * ("A printer from Japan"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." And for the whole course (again on 2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is rewritten
 * IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 14 and plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money
 * (3.3); no em or en dashes (section 4). Build spec: scratchpad short/if15/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSONS 13, 14, 9 AND 5. It opens where lesson 13's story left Moon Tees: the profit Deon kept
 * "to save for a second printer" (lesson 13's dashed outline, replayed in lesson 14) has bought it, and a company
 * in Japan made it. Sid wants a piece of that company; Deon's fund of other countries (lesson 9's globe fund)
 * already holds pieces of companies like it; Sid asks why not own only US companies. The answer is two real
 * stretches on one felt board, drawn to scale from their data: Japan's stock prices, which took 34 years to get
 * back to their 1989 high, and US stocks, which lost money from 2000 to 2009 even counting dividends (lesson 13's
 * total return). So any country can slump, and, as with lesson 14's growth and value, nobody knows ahead of time
 * which: lesson 5's spreading, one step further, across countries. Then the one new thing a country brings, on
 * lesson 13's two boards (price left, what it is worth right): Sid's shares are priced in yen, and the dollars
 * each yen buys can shrink or grow what they are worth to him, even when their price in yen rises. The word
 * "international" is named once, in the last takeaway. A story still's `explain` is VoiceOver only, so every
 * idea the practice asks is in a caption or a card body.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 16's "No set time to climb back" card recalls
 * "Lesson 15: Japan's stocks took 34 years to get back to their 1989 high." (screen 2's Japan chip, with "Not
 * counting dividends", the qualifier lesson 16 puts on its own 1929 line). Lesson 16 is the first to define
 * "economy" on screen; this lesson never uses the word. Lessons 18 and 24 (rebuilt later) can read "international
 * stock fund" as lesson 9's fund of other countries, named here; this lesson no longer teaches fund names, fund
 * counts (8,000), the US share of world stock value, developed and emerging markets, ADRs or country risk.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "International Investing": "Diversification. International investing may help U.S.
 *    investors to spread their investment risk among foreign companies and markets in addition to U.S. companies
 *    and markets."; "When the exchange rate between the U.S. dollar and the currency of an international
 *    investment changes, it can increase or reduce your investment return."; "All securities markets, including
 *    those outside the U.S., can experience dramatic changes in value."; ways to invest abroad include ADRs,
 *    U.S.-traded foreign stocks and "International funds" that "generally limit their investments to companies
 *    outside the U.S". https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing
 *  - SEC investor.gov, "Investor Bulletin: International Investing" (Dec. 8, 2016): "it is possible that a foreign
 *    investment may increase in value in its home market but, because of changing exchange rates, the value of
 *    that investment in U.S. dollars is actually lower."
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/international-investing
 *  - Federal Reserve Bank of St. Louis, FRED series NIKKEI225 (fetched 2026-10-21): the Nikkei 225 closed at a
 *    record 38,915.87 on 29 December 1989; no close from 4 January 1990 to 21 February 2024 reached it; it closed
 *    at 39,098.68 on 22 February 2024, 34 years later. FRED's notes: "225 highly liquid stocks of the Tokyo Stock
 *    Exchange". The line on screen 2 is traced from its year-end closes (if15-props.ts ships the drawn points,
 *    not the data). https://fred.stlouisfed.org/series/NIKKEI225
 *  - Nikkei Indexes, "Nikkei Stock Average (Nikkei 225)": "a price-weighted equity index, which consists of 225 stocks
 *    in the Prime Market of the Tokyo Stock Exchange"; a separate "Nikkei 225 Total Return Index" adds the
 *    "reinvestment of dividend incomes", so the Nikkei 225 itself leaves dividends out: "Not counting dividends".
 *    https://indexes.nikkei.co.jp/en/nkave/index/profile?idx=nk225
 *  - NYU Stern (Damodaran), histretSP, "S&P 500 (includes dividends)": $100 at the start of 2000 (the end of 1999)
 *    was worth $90.86 at the end of 2009 (156,658.05 to 142,344.87 in its "Value of $100" column), hence "about
 *    $91". https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - Recalled, not re-sourced: lesson 5's diversification and its limit (native-lessons/if5.ts), lesson 6's index
 *    as a list (if6.ts), lesson 8's "Past prices don't tell you future ones" (if8.ts), lesson 9's three funds and
 *    "In a big drop, both stock funds may fall" (if9.ts), lesson 13's profit kept for a second printer and total
 *    return (if13.ts), lesson 14's "nobody knows ahead of time" (if14.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing, Rec. 7 deep explanatory questions); Fyfe et al. on concreteness fading (scratchpad
 *    if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): home bias (the idea is here, the name is not), the US share of world
 * stock value (60%, 40%), developed and emerging markets and their growth rates, GDP and "economy" (lesson 16),
 * country risk and currency controls, ADRs, international ETFs and every ticker (VXUS, VWO, HEFA, MSCI EAFE),
 * currency-hedged funds, Japan's 1989 share of world stock value, the 1970s and 1980s comparisons, any figure for
 * stocks outside the US from 2000 to 2009, a "recommended" share abroad (3.3), and the strong-dollar buying claim
 * (timing, against lesson 8).
 *
 * ONE WORD PER IDEA: "share" and "piece" (lesson 6: the same thing), "price" in yen and "worth" in dollars (lesson
 * 1's word), "yen" for Japan's money (never "currency" or "exchange rate"), "slump" for a long stretch of doing badly,
 * "spreading" (lesson 5's), "country" (never "market" for one), "international" named once.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF5. Its pictures reuse IF13's and IF9's
 * frames (if15-story.ts), so their art modules must stay in the repo whenever IF15 is registered.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if15-story.ts (Deon is drawn INTO IF13's garage and driveway frames at (33, 22)). The outer
 * 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests there. Pure
 * data: no React Native imports and no art imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if15';
const deckId = (screen: number) => `native:investing-fundamentals:15:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;
const pct = (n: number) => `${String(n)}%`;
/** n changed by p percent, up or down: every dollar figure the yen screens state is computed here. */
const moved = (n: number, p: number) => Math.round(n * (100 + p)) / 100;

/*
 * THE REAL FIGURES (sources above). The US decade: $100 at the start of 2000, about $91 at the end of 2009, with
 * dividends (NYU Stern, $90.86). Japan's 1989 high and its 34 years are words, not $ or % figures.
 */
const US_START = 100;
const US_END = 91;
const NYU_STERN = 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html';

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every dollar
 * figure is computed from a start and a percent, so a changed number can never leave a sum that no longer adds up.
 */
/** Screen 3: Sid's shares, worth $100 to him; each yen buys 10% fewer, or 10% more, dollars. A gold coin is $10. */
const SID_WORTH = 100;
const SWING = 10;
const SID_LESS = moved(SID_WORTH, -SWING); // 90
const SID_MORE = moved(SID_WORTH, SWING); // 110
/** Screen 3's idea: the price rises 5% in yen while each yen buys 10% fewer dollars (105 x 0.9 = 94.5, a fall). */
const YEN_RISE = 5;
/** Practice 1: Ana's $50, 20% fewer dollars per yen. The slips: no change, the wrong way, the change itself. */
const ANA_WORTH = 50;
const ANA_DROP = 20;
const ANA_NOW = moved(ANA_WORTH, -ANA_DROP); // 40, the answer
const ANA_UP = moved(ANA_WORTH, ANA_DROP); // 60
const ANA_CHANGE = ANA_WORTH - ANA_NOW; // 10
/** Challenge 1: $80, 25% MORE dollars per yen (screen 3's third chip, faded). $105 is 25 added as dollars. */
const C1_WORTH = 80;
const C1_RISE = 25;
const C1_NOW = moved(C1_WORTH, C1_RISE); // 100, the answer
const C1_DOWN = moved(C1_WORTH, -C1_RISE); // 60
const C1_ADDED = C1_WORTH + C1_RISE; // 105
const C1_CHANGE = C1_NOW - C1_WORTH; // 20
/** Each gold coin on the right board stands for this many dollars (screen 3's footer). */
const COIN = 10;

/*
 * THE STAGE. Lesson 13's (and lesson 4's), unchanged, so a learner who met them there knows them by side and
 * colour: Sriyan on the LEFT facing right (teal); Sid on the RIGHT facing left (orchid); Deon drawn into the frame
 * in the middle. Nobody walks across the stage and no hand-off crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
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
/** Pixel Atlas: in the garage by the window, outdoors right of the roof, on the funds' plain wall (IF9's). */
const ATLAS_IN = at(21, 6);
const ATLAS_OUT = at(62, 5);
const ATLAS_WALL = at(47, 4);
/** Lesson 13's garage: the first printer on the bench, the second printer's spot by it (its dashed outline). */
const PRINTER = at(35, 29);
const PRINTER_2 = at(61, 36);
/** IF9's glint over the other-countries fund's rim. */
const GLINT_ABROAD = at(39, 19);
/** Labels sit on the floor band (y 46), below every foot, fund and board. Pill widths from the motion pin's model. */
const FLOOR = 46;
/** IF9's fund labels, one under each fund (US 8.5, Abroad 17.5, Bonds 15.5 wide at 4x). */
const fundLabels = (): StoryLabel[] => [
  lbl('us', 'US', at(12, FLOOR), 'ink'),
  lbl('abroad', 'Abroad', at(31, FLOOR), 'ink'),
  lbl('bonds', 'Bonds', at(56, FLOOR), 'ink'),
];
/*
 * THE WIDE BOARD (if15-props.ts PLOT): x 10..69, zero on row 32. Each chart (its line with its dashed reference
 * line drawn in) rests at the corner of its own ink (JAPAN_AT and US_AT there); these are the same numbers, so
 * the data stays pure. A year label (14.5 wide at 4x) sits under its year: 1989 is column 22, the end of each
 * line column 69 (its label ends at 74.5, inside the right fade at 75).
 */
const JAPAN_AT = at(10, 15);
const US_AT = at(10, 16);
/**
 * IF13's boards: the yen grid from (11, 9), the dollar grid from (49, 9). The dollars are a row of five, a row of
 * four from (49, 14), the 10th coin at (65, 14) and an 11th at (49, 19): separate actors whose boxes never meet.
 */
const YEN_AT = at(11, 9);
const USD_AT = at(49, 9);
const ROW_2 = at(49, 14);
const TENTH = at(65, 14);
const ELEVENTH = at(49, 19);
/** "Price in yen" is 25.5 wide at 4x, "In dollars" 20.8: one under each board, both clear of the fades. */
const boardLabels = (): StoryLabel[] => [lbl('yen', 'Price in yen', at(8, FLOOR), 'ink'), lbl('usd', 'In dollars', at(49, FLOOR), 'ink')];
/** IF13's count layout: 5 to a row, gap 1 (3x4 coins, 4 across and 5 down). */
const grid5 = (n: number) => ({ n, perRow: 5, gap: 1 });
/** The two funds (if15-places.ts FUND_ONE (14, 22), FUND_MANY (46, 22)); their labels at 3x, under each. */
const LEO_LABEL = at(17, 38);
const ZOE_LABEL = at(49, 38);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 pays off lesson 13's saved profit
// (its dashed second printer, replayed in lesson 14). Beat 2 is lesson 14's walk-in. Beat 3 is lesson 9's three
// funds, and Sid's question, which screen 2 answers. No new word.
// investor.gov "International Investing": U.S. investors can buy ADRs, U.S.-traded foreign stocks, and
// "International funds" that "generally limit their investments to companies outside the U.S". (URL above.)
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'A printer from Japan',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'A printer from Japan',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            // Lesson 13's "keeps part of what's left, to save for a second printer", paid off.
            caption: "Moon Tees' saved profit bought its second printer. A company in Japan made it.",
            a11y: 'In the garage, the dashed outline of a second printer by the bench fades, and a clean white printer stands in its place. Atlas hops.',
            labels: [lbl('japan', 'From Japan', at(48, FLOOR), 'accent')],
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              still('printer-ghost', PRINTER_2),
              // The outline leaves before the printer arrives on its spot (ACTOR_EXIT_MS 260), so they never overlap.
              { actor: 'printer-ghost', do: 'exit', atMs: 300 },
              { actor: 'printer-2', do: 'enter', at: PRINTER_2, atMs: 600, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1300 },
            ],
          },
          {
            frame: 'driveway',
            // Lesson 4's piece and lesson 6's share. investor.gov: ADRs and U.S.-traded foreign stocks; the Investor
            // Bulletin: a foreign investment's value "in its home market" and its value "in U.S. dollars". The yen sets up
            // screen 3.
            caption: "Sid asks: could he own a piece of that company? Sriyan says yes. Its shares are priced in yen, Japan's money.",
            a11y: 'On the driveway at night, Sriyan walks up with his teal loan paper and Sid with his purple card. Atlas blinks above the roof.',
            cast: [
              still('atlas', ATLAS_OUT),
              // Each friend carries his item on the same start, length and gait as his walk (lesson 14's beat 2).
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'note', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'funds',
            // Lesson 9's beat 3 ("One spreads his money to companies in other countries"), recalled in its picture. The
            // careful friend asks the question screen 2 answers (Sid has just asked to own a piece of a company in Japan).
            caption: "Deon's fund of other countries already holds pieces of companies like it. Sriyan asks: why not only US companies?",
            a11y: "Deon's three wooden funds on the workbench: US companies, companies from other countries with a globe, and bonds. The globe fund glints. Atlas hops.",
            labels: fundLabels(),
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'glint', do: 'play', at: GLINT_ABROAD, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 1000 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: one country can slump ─────────────────────────────────────────────────────────── */
// Two real stretches on one board, each line drawn to scale from its data with zero on the board's last plot row
// (if15-props.ts), each with its own dashed reference line. Each state's lines enter after 300ms, so the last
// state's have faded (ACTOR_EXIT_MS 260) before anything appears on the same board. No cause is given for either.
// FRED NIKKEI225 (Japan); NYU Stern histretSP (the US decade, with dividends: lesson 13's total return). Lesson 6:
// an index is a list. Lesson 5 named "a group of 500 big US companies".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'One country',
  title: 'One country can slump',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'When one country slumps',
        artKey: ART,
        footer: "Real data: Japan's list of 225 big companies, and the group of 500 big US companies.",
        states: [
          {
            chip: 'Japan',
            frame: 'board',
            // IF16's recall, in its words: "Japan's stocks took 34 years to get back to their 1989 high." "Not
            // counting dividends": the Nikkei 225 is a price index (FRED), as IF16 says of its 1929 line.
            caption: "Japan's stock prices hit a record high in 1989. Not counting dividends, they took 34 years to get back to it.",
            a11y: "On the felt board, a white line climbs steeply to a record in 1989, marked by a dashed gold line. It drops far below and only reaches it again in 2024.",
            labels: [lbl('jp-from', '1989', at(15, FLOOR), 'ink'), lbl('jp-to', '2024', at(60, FLOOR), 'accent')],
            cast: [{ actor: 'japan-chart', do: 'enter', at: JAPAN_AT, atMs: 300, ms: 600 }],
          },
          {
            chip: 'The US',
            frame: 'board',
            // NYU Stern: $100 at the start of 2000 was $90.86 at the end of 2009, dividends counted.
            caption: `US stocks lost money from 2000 to 2009, even counting dividends: ${usd(US_START)} put in became about ${usd(US_END)}.`,
            a11y: 'The same board. A dashed gold line marks where the money started in 2000. A white line dips, climbs above it, falls again, and ends just below it in 2009.',
            labels: [lbl('us-from', '2000', at(6, FLOOR), 'ink'), lbl('us-to', '2009', at(60, FLOOR), 'warn')],
            cast: [{ actor: 'us-chart', do: 'enter', at: US_AT, atMs: 300, ms: 600 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Lesson 14's takeaway ("nobody knows ahead of time when") and lesson 8 ("Past prices don't tell you future
      // ones"), carried from growth and value to countries. investor.gov: "All securities markets, including those
      // outside the U.S., can experience dramatic changes in value."
      title: 'Any country can slump',
      body: "Like growth and value, nobody knows ahead of time which country's stocks will slump next.",
      scene: {
        archetype: 'patience',
        accent: 'green',
        explain: "Japan's stock prices took 34 years to get back to their high. Lesson 8: past prices don't tell you future ones.",
        story: { artKey: ART, still: 'long-wait' },
      },
    },
    {
      kind: 'takeaway',
      // Lesson 5's word, one step further (IF5's contract: lesson 15 recalls "diversification" and "spreading money
      // over many companies"). investor.gov: international investing "may help U.S. investors to spread their
      // investment risk among foreign companies and markets in addition to U.S. companies and markets."
      body: "Diversifying across countries means one country's long slump hits only part of the money.",
      scene: {
        archetype: 'spread',
        accent: 'green',
        explain: "Lesson 5: spreading money over many companies is called diversification. Deon's fund of other countries spreads it further.",
        story: { artKey: ART, still: 'spread' },
      },
    },
  ],
};

/* ── Screen 3: yen and dollars ───────────────────────────────────────────────────────────────── */
// The worked example on lesson 13's two boards: the LEFT board the shares' price (ten yen coins, which never change),
// the RIGHT board what they are worth to Sid (gold dollar coins, $10 each). Each state's new piece arrives after
// 300ms. investor.gov "International Investing": when the exchange rate changes, "it can increase or reduce your
// investment return". Investor Bulletin (Dec. 8, 2016): a foreign investment "may increase in value in its home
// market but ... the value of that investment in U.S. dollars is actually lower."
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Yen and dollars',
  title: 'Yen and dollars',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's shares, in dollars",
        artKey: ART,
        footer: 'Example numbers. Silver coins are yen. Each gold coin stands for ten dollars.',
        states: [
          {
            chip: 'Today',
            frame: 'boards',
            caption: `Say Sid owns shares of the printer company. Changed into dollars today, the shares are worth ${usd(SID_WORTH)}.`,
            a11y: 'On the left felt board, ten silver yen coins with holes: the price in yen. On the right board, ten gold dollar coins: what that is worth to Sid.',
            labels: boardLabels(),
            cast: [
              { actor: 'yen-10', do: 'enter', at: YEN_AT, atMs: 300, ms: 400 },
              { actor: 'usd-5', do: 'enter', at: USD_AT, atMs: 800, ms: 400 },
              { actor: 'usd-4', do: 'enter', at: ROW_2, atMs: 800, ms: 400 },
              { actor: 'usd-10th', do: 'enter', at: TENTH, atMs: 800, ms: 400 },
            ],
          },
          {
            chip: 'Yen buys less',
            frame: 'boards',
            caption: `Their price in yen stays the same. But each yen now buys ${pct(SWING)} fewer dollars, so the shares are worth ${usd(SID_LESS)}.`,
            a11y: 'The same ten yen coins. On the right, the tenth gold coin fades to a grey ring: nine gold coins left.',
            labels: boardLabels(),
            cast: [
              still('yen-10', YEN_AT),
              still('usd-5', USD_AT),
              still('usd-4', ROW_2),
              still('usd-10th', TENTH),
              { actor: 'usd-10th', do: 'ghost', ghostSprite: 'usd-gone', atMs: 300 },
            ],
          },
          {
            chip: 'Yen buys more',
            frame: 'boards',
            caption: `If each yen bought ${pct(SWING)} more dollars instead, the same shares would be worth ${usd(SID_MORE)}.`,
            a11y: 'The same ten yen coins. On the right, the ten gold coins and an eleventh that arrives below them.',
            labels: boardLabels(),
            cast: [
              still('yen-10', YEN_AT),
              still('usd-5', USD_AT),
              still('usd-4', ROW_2),
              still('usd-10th', TENTH),
              { actor: 'usd-11th', do: 'enter', at: ELEVENTH, atMs: 300, ms: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Investor Bulletin (Dec. 8, 2016), above. 105 in yen terms times 0.9 is 94.5: less than the 100 it started at.
      title: 'Up in yen, down in dollars',
      body: `Example: a share rises ${pct(YEN_RISE)} in yen, but each yen buys ${pct(SWING)} fewer dollars. In dollars it fell.`,
      scene: {
        archetype: 'gap',
        accent: 'green',
        explain: 'A rise in yen can still be a fall in dollars, when the yen loses more worth than the share gains.',
        story: { artKey: ART, still: 'yen-down' },
      },
    },
    {
      kind: 'takeaway',
      // The lesson's name, once. investor.gov: the exchange rate "can increase or reduce your investment return".
      body: "International investing adds a new swing: how many dollars the other country's money buys.",
      scene: {
        archetype: 'swing',
        accent: 'green',
        explain: "It can hurt or help, as Sid's shares showed when each yen bought fewer or more dollars.",
        story: { artKey: ART, still: 'swing' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 6) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each fits under its full-size picture on an iPhone 17
// (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: screen 3's "Yen buys less" faded to new numbers (20% of $50), so copying $90 is not possible. Each
// wrong option is a real slip: the yen doesn't matter ($50), the wrong way ($60), the change read as the worth ($10).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Ana's shares in Japan are worth ${usd(ANA_WORTH)}. Their yen price stays the same, but each yen buys ${pct(ANA_DROP)} fewer dollars. Worth now?`,
  options: [usd(ANA_NOW), usd(ANA_WORTH), usd(ANA_UP), usd(ANA_CHANGE)],
  correct: 0,
  explanation: `${pct(ANA_DROP)} of ${usd(ANA_WORTH)} is ${usd(ANA_CHANGE)}. Each yen buys ${pct(ANA_DROP)} fewer dollars, so the same shares are worth ${usd(ANA_CHANGE)} less: ${usd(ANA_NOW)}.`,
  explainWhenRight: true,
  // Lesson 13's boards with this question's own coins (5 yen, 5 gold at $10 each) and no labels.
  scene: {
    artKey: ART,
    frame: 'boards',
    band: [6, 38],
    a11y: "On the left felt board, five silver yen coins: the shares' price in yen. On the right board, five gold coins: their worth in dollars to Ana.",
    cast: [
      { actor: 'yen', do: 'count', instant: true, at: YEN_AT, ...grid5(ANA_WORTH / COIN) },
      { actor: 'usd', do: 'count', instant: true, at: USD_AT, ...grid5(ANA_WORTH / COIN) },
    ],
  },
};

// Apply rung: lesson 5's limit ("Some drops hit nearly every company at once ... Owning many can't stop that"),
// now inside one country, against screen 2's takeaway. The wrong options are real beliefs: many companies is
// enough (The same), spreading out is what gets hit (Zoe's). No "diversify" in the prompt, so no word matching.
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: "Leo owns pieces of 500 companies, all in Japan. Zoe's 500 are in many countries. Japan's stocks slump for years. Who's hit harder?",
  // 12 characters at most, so the three sit in one row and the picture keeps its full size.
  options: ['Leo', 'Zoe', 'The same'],
  correct: 0,
  explanation: "Owning many companies in one country can't stop a slump that hits nearly all of them. Japan is only part of Zoe's money.",
  explainWhenRight: true,
  // The two funds, labelled by owner: one with Japan's flag, one with the globe.
  scene: {
    artKey: ART,
    frame: 'two-funds',
    a11y: "Two wooden funds on the workbench: Leo's, with a small flag of Japan on its front, and Zoe's, with a globe for many countries.",
    labels: [lbl('leo', 'Leo', LEO_LABEL, 'ink'), lbl('zoe', 'Zoe', ZOE_LABEL, 'ink')],
  },
};

// Whole-lesson retrieval: Japan (statement 1), the US decade as the belief it corrects (2), the yen idea card (3)
// and lesson 9's limit (4), balanced 2 true and 2 false, each explaining itself. FRED, NYU Stern, the Investor
// Bulletin and investor.gov (above).
const s6: NativeTrueFalseStep = {
  type: 'trueFalse',
  // Screen 2's Japan picture: the board from its top lip to the bench top.
  scene: {
    artKey: ART,
    frame: 'long-wait',
    band: [10, 37],
    a11y: "On the felt board, Japan's price line climbs to a dashed gold line, drops far below it, and reaches it again only at the far right.",
  },
  statements: [
    {
      s: "After their 1989 high, Japan's stock prices didn't get back above it until 2024.",
      a: true,
      explanation: 'Not counting dividends, they took 34 years. One country can slump for a very long time.',
    },
    {
      s: 'US stocks have always made money over any 10 years in a row.',
      a: false,
      explanation: `From 2000 to 2009, they lost money even counting dividends: ${usd(US_START)} became about ${usd(US_END)}.`,
    },
    {
      s: 'A share can rise in yen and still be worth fewer dollars.',
      a: true,
      explanation: 'If each yen buys fewer dollars by more than the share rose, its worth in dollars falls.',
    },
    {
      s: "Owning companies in many countries means your money can't fall.",
      a: false,
      explanation: "In a big drop, stocks in many countries can fall at once, like both of Deon's stock funds in lesson 9.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Screen 3's third chip on new numbers. $80 the yen doesn't matter, $60 the wrong way, $105 the 25 added as dollars.
    question: `Example: Kai's shares in Japan are worth ${usd(C1_WORTH)}. Their yen price stays the same, but each yen buys ${pct(C1_RISE)} more dollars. Worth now?`,
    options: [usd(C1_NOW), usd(C1_WORTH), usd(C1_DOWN), usd(C1_ADDED)],
    correct: 0,
    explanation: `${pct(C1_RISE)} of ${usd(C1_WORTH)} is ${usd(C1_CHANGE)}. Each yen buys ${pct(C1_RISE)} more dollars, so the same shares are worth ${usd(C1_CHANGE)} more: ${usd(C1_NOW)}.`,
  },
  {
    // Japan, and what it shows. The wrong options read too much into it: Japan always loses, prices never come
    // back (they did, in 2024), every country waits 34 years.
    question: "Japan's stock prices hit a record high in 1989 and took 34 years to get back to it. What does that show?",
    options: ['One country can slump for a long time', "Japan's stocks always lose money", 'Stocks never climb back after a big drop', 'Every country slumps for 34 years'],
    correct: 0,
    explanation: "A country's stocks can slump for decades, so owning only one country is a bet on one place. Japan's did climb back, in 2024.",
  },
  {
    // The yen idea card, as a question. Each wrong option is a belief: yen and dollars move together, the yen
    // never changes, only a shutdown loses money.
    question: "A US owner's shares in Japan rose in yen this year. Could they still be worth fewer dollars?",
    options: ['Yes, if each yen buys fewer dollars', 'No, a rise in yen is a rise in dollars', "No, the yen's worth never changes", 'Yes, but only if the company shuts down'],
    correct: 0,
    explanation: 'If each yen buys fewer dollars by more than the shares rose, they are worth fewer dollars. A rise in yen is not always a rise in dollars.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The real ones are the US decade's,
 * from NYU Stern. Every other figure is a made-up example on a screen tagged "Example" (screen 3's footer, its
 * idea card's "Example:", or a question that starts "Example:"); the practice and challenge explanations follow
 * their Example questions.
 */
export const figures: NativeFigures = {
  real: [
    { figure: usd(US_START), source: NYU_STERN },
    { figure: usd(US_END), source: NYU_STERN },
  ],
  examples: [
    ...new Set([
      usd(SID_WORTH),
      usd(SID_LESS),
      usd(SID_MORE),
      pct(SWING),
      pct(YEN_RISE),
      usd(ANA_WORTH),
      pct(ANA_DROP),
      usd(ANA_NOW),
      usd(ANA_UP),
      usd(ANA_CHANGE),
      usd(C1_WORTH),
      pct(C1_RISE),
      usd(C1_NOW),
      usd(C1_DOWN),
      usd(C1_ADDED),
      usd(C1_CHANGE),
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:15',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '88859111', title: 'International Investing', reviewedAt: '2026-10-21' },
  num: 15,
  title: 'International Investing',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6],
  challenge,
};

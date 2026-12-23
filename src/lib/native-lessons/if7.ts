/**
 * Investing Fundamentals lesson 7, "Mutual Funds & Fund Types", rewritten for the phone as a SHORT lesson ("One
 * price a day"): a short Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." He approved lesson 5 built this way and asked for the rest. For the whole
 * course (2026-10-20): "finish IF and polish it to perfection (the non story lessons) to ensure they build up
 * properly and make sense." Pictures on questions stay full size and their words are cut to fit an iPhone 17
 * (2026-10-18). This lesson is rewritten IN THE APP ONLY: the website keeps its own (courseIndex.ts, the raw
 * loader, is untouched). It assumes nothing beyond lessons 1 to 6 and plain teen language; every made-up number
 * is tagged as an example (CONSTITUTION 3.1); nothing says what to buy or do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad short/if7/spec.md (2026-10-20); review and fixes: short/if7/review.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSON 6. Lesson 6 ended on two ideas this lesson finishes: "ETF says how you buy it. Index
 * fund says what it holds." Its story recalled in a picture and a line (Sid's ETF, bought any time of day at a
 * price that can change, under lesson 6's own wall clock), then Deon, who already owns a piece of "a fund that
 * holds 500 companies" (lesson 6, screen 3), turns out to own a MUTUAL fund: the other way to buy one. Screen 2
 * answers the story's question (what price will he pay at 10 am?) with one price a day, set after the market
 * closes, and turns money into shares by lesson 6's own word. Screen 3 answers lesson 6's on-screen promise
 * ("Funds that pay people to pick companies come in lesson 7") and adds the target-date fund, named for the year
 * you'll retire, whose shift toward bonds recalls lesson 2's "time horizon" in three words. Its idea card is
 * lesson 6's fee lesson again ("a fee lowers the percent it grows each year"), now as the bar an active fund must
 * clear: beat the list by more than its extra fee. The takeaway names the two questions any fund answers.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 8 says "Like lesson 7: divide the money by the
 * price of one share", the words of screen 2's last chip; lesson 10 says a 401(k) "buys funds he picks, often a
 * target-date fund" (screen 3's last chip, challenge 3). NAV, loads, the stock / bond / balanced / money market
 * ranking, the 401(k) scenarios and the "92%" are no longer here. The load is the one gap: native lesson 20 teaches
 * yearly fees added up and leaves the load out too, so as of 2026-10-21 no app lesson teaches it (the old
 * fixes/if20.ts that recalled it from here was deleted at registration). Lesson 8's comments that
 * point at a bond fund and a load in lesson 7 are comment-only.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC, "Mutual Funds and ETFs: A Guide for Investors" (Pub. 182): mutual funds "are required by law to price
 *    their shares each business day and they typically do so after the major U.S. exchanges close"; they "must
 *    sell and redeem their shares at the NAV that is calculated after the investor places a purchase or
 *    redemption order. This means that, when an investor places a purchase order for mutual fund shares during
 *    the day, the investor won't know what the purchase price is until the next NAV is calculated"; "ETF shares
 *    are traded throughout the day on national stock exchanges and at market prices"; "Index-based mutual funds
 *    and ETFs seek to track an underlying securities index"; "passively managed mutual funds are typically called
 *    index funds"; "An active investment strategy relies on the skill of an investment manager ... in an effort
 *    to ... outperform an investment benchmark or index. An actively managed fund has the potential to
 *    outperform the market, but its performance is dependent on the skill of the manager. Also, actively managed
 *    funds historically have had higher management fees"; target date funds "typically shift over time from a
 *    mix with a lot of stock investments in the beginning to a mix weighted more toward bonds", with names "such
 *    as ... 'Target 2050'", and "investors can lose money".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
 *  - SEC investor.gov, "Mutual Funds": "Index funds follow a passive investment strategy that is designed to
 *    achieve approximately the same return as a particular index before fees"; passive management usually means
 *    "lower fees than actively managed funds"; "a fund with high costs must perform better than a low-cost fund
 *    to generate the same returns for you"; "Mutual funds are not guaranteed or insured by the FDIC".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
 *  - SEC investor.gov, "Target Date Funds: Investor Bulletin" (March 25, 2025): the adviser "typically shifts the
 *    fund's investment mix from being more heavily focused on stocks (generally a higher risk of loss) in the
 *    beginning to being more weighted toward bonds (generally a lower risk of loss) as the target date nears";
 *    "The longer investors have to invest, the more risk they can generally afford to take because their
 *    investments have more time to recover from market dips"; "The year in the name of a target date fund
 *    typically refers to the fund's target date. For target date retirement funds, this date would be the year
 *    you expect to retire."
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/target-date-funds-investor-bulletin
 *  - FINRA, "Active vs. Passive Investing" (May 20, 2025, updated Aug 20, 2026): active investing is "trying to
 *    beat the market" (FINRA's words; the lesson says "grow more than a list", since "beat the market" reads as a
 *    promise, CONSTITUTION 3.3),
 *    through funds "where a professional manager makes those calls on your behalf"; "the lower fees for passive
 *    investors are often matched with higher fees for active investors".
 *    https://www.finra.org/investors/insights/active-passive-investing
 *  - Recalled, not re-sourced: lesson 2's "more bonds: smaller drops" and its time horizon, "how long you plan to
 *    keep your money invested before you need to use it", with "a longer time horizon gives your money more time
 *    to climb back after a drop" (native-lessons/if2.ts); lesson 6's fund, share, index fund, ETF bought any
 *    time of day, the S&P 500, the yearly fee, "a fee lowers ... the percent it grows each year" with its method
 *    ("growing 10% a year, then the fee comes out") and "the lower fee usually leaves more" (native-lessons/if6.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing, Rec. 7 deep explanatory questions).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): NAV as a word and its formula (owns minus owes over shares),
 * loads and no-load funds, stock / bond / balanced / money market funds as a ranking, equity funds, the "$23
 * trillion" hook, every real fund, ticker and manager (VFIAX, VTSAX, Magellan, Peter Lynch: picks, 3.3), the
 * "92% of active funds trail the index" figure (its SPIVA source refuses fetches, so it could not be checked; the
 * SEC's own words carry the point), 401(k)s and "best fund at 22" scenarios (lesson 10; advice-shaped).
 *
 * ONE WORD PER IDEA: "fund" and "share" (lesson 6's), "piece" for what Deon already owns; "mutual fund" and "ETF"
 * for how you buy; "index fund", "active fund", "target-date fund" for what is inside; "the close" only after
 * "the market closes" has been said; "price" for one share's price; "fee" for the yearly fee (lesson 6).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Every picture reuses IF6's frames
 * and props (if7-story.ts), so IF6's art must stay where it is whenever IF7 is registered.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if7-story.ts (Deon is drawn INTO IF4's `driveway` frame at DEON_AT (33, 22), 14x15).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if7';
const deckId = (screen: number) => `native:investing-fundamentals:7:s${String(screen)}`;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each share
 * count the lesson states is computed here, so a changed number can never leave a sum that no longer works.
 */
/** Screen 2: Deon asks for $90 at 10 am; after the close the price is $30, so 3 shares. */
const DEON_ASK = 90;
const DEON_PRICE = 30;
const DEON_SHARES = DEON_ASK / DEON_PRICE; // 3
/** Practice 1: Mia's $100 at $25 a share. Each wrong option is a real slip: the price, a minus, a times. */
const MIA_ASK = 100;
const MIA_PRICE = 25;
const MIA_SHARES = MIA_ASK / MIA_PRICE; // 4, the answer
/** Challenge 1, the same rule with no story names. */
const C1_ASK = 120;
const C1_PRICE = 20;
const C1_SHARES = C1_ASK / C1_PRICE; // 6, the answer
/**
 * Practice 2: a list's year, an active fund that beats it a little, and two yearly fees, as lesson 6 showed fees
 * (a percent of the money in the fund each year). The list grows lesson 6's own Example 10%. The beat and the fee
 * gap are computed (rounded to cents of a percent), so the explanation can never disagree with the question.
 */
const LIST_GROWTH = 10;
const ACTIVE_GROWTH = 10.5;
const ACTIVE_FEE = 1;
const INDEX_FEE = 0.05;
const pts = (n: number) => Math.round(n * 100) / 100;
const BEAT_BY = pts(ACTIVE_GROWTH - LIST_GROWTH); // 0.5, smaller than the fee gap: the index fund leaves more
const FEE_GAP = pts(ACTIVE_FEE - INDEX_FEE); // 0.95
/** The year in the target-date fund's name (the SEC's own examples are "Target 2050", "Lifecycle 2060"). */
const TARGET_YEAR = 2070;
const shares = (n: number) => `${n.toLocaleString('en-US')} shares`;

/*
 * THE STAGE. IF6's, unchanged: the bench clock's hands on its pin, a big card where lesson 6 stood Sid's,
 * Deon at his table in the driveway with his small card on the table's right end (lesson 6, screen 3).
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The bench clock's face pin: IF6's CLOCK (8, 7) plus (1, 1). */
const HANDS = at(9, 8);
/** A big card on the bench (bench top row 36), where IF6's toggle stood Sid's. */
const CARD = at(35, 24);
/** Deon's small card on the right end of his table (x 49..53), clear of him (x 33..46): IF6's DEON_CARD. */
const DEON_CARD = at(49, 31);
/** Pixel Atlas: outdoors right of the roof (IF4, IF6), and on the bench clock's plain wall right of the card. */
const ATLAS_OUT = at(62, 5);
const ATLAS_CLOCK = at(52, 9);
/**
 * Labels: the floor band (y 46, rows 46 to 52.5 at 4x) below every foot and card, and the sky (IF6's price spot
 * at (28, 12), right of the clock). Each right edge clears the right feather (x 75).
 */
const FLOOR = 46;
const PRICE_AT = at(28, 12);
/** Screen 2's three new shares, on the bench right of Deon's card: 3 cards 5 wide, 2 apart (x 50..68). */
const SHARES_AT = at(50, 30);
/** Screen 3 on the bench close up: the list on the wall, one box right of it, the stacks between the two. */
const LIST = at(8, 8);
const BOX = at(46, 22);
const LENS = at(37, 12);
const STOCKS = at(29, 22);
const BONDS = at(39, 22);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lesson 6's screen 6 in a
// picture and one line; beats 2 and 3 meet Deon's fund and turn it into the question screen 2 answers. No new
// rule yet: the question comes before the answer.
// ETFs "traded throughout the day ... at market prices" (beat 1): SEC Pub. 182, above.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Deon's fund",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        // Not "One price a day": the title shows on every beat and would answer beat 3's question.
        title: "Deon's fund",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'bench-clock',
            // Lesson 6's own words ("any time during the day, at a price that can change while you wait"), with
            // "the market is open" for "the day", so screen 2's "after the market closes" has its other half. The
            // hands move from 10 to 2 as they did on lesson 6's screen 6.
            caption: "Sid's fund is an ETF. He can buy it any time the market is open, at a price that can change.",
            a11y: "Sid's purple-edged fund card on the workbench under the wall clock. The clock's hands move from 10 o'clock to 2 o'clock. Atlas blinks.",
            labels: [{ id: 'who', text: "Sid's ETF", at: at(33, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_CLOCK),
              still('fp-big', CARD),
              still('hands', HANDS),
              { actor: 'hands', do: 'ghost', ghostSprite: 'hands-2', atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_CLOCK, atMs: 900 },
            ],
          },
          {
            frame: 'driveway',
            // Deon's "1 piece of a fund that holds 500 companies" is lesson 6's (screen 3); here it gets its kind.
            caption: "Deon owns a piece of a fund too. His is a mutual fund, and it's bought a different way.",
            a11y: "Deon at his Moon Tees table at night. His small white-edged fund card appears on the table's end, with a glint. Atlas blinks.",
            labels: [{ id: 'tag', text: 'Mutual fund', at: at(39, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'fp-deon', do: 'stamp', at: DEON_CARD, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(48, 30), atMs: 700 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'driveway',
            // The question screen 2 answers. Pub. 182: an investor who orders during the day "won't know what the
            // purchase price is until the next NAV is calculated".
            caption: 'Atlas asks: if Deon wants more at 10 am, what price will he pay?',
            a11y: "Deon at his table, his fund card beside him. A label reads Price, question mark. Atlas does a little hop.",
            labels: [{ id: 'tag', text: 'Price: ?', at: at(39, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_OUT),
              still('fp-deon', DEON_CARD),
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 300 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: one price a day ───────────────────────────────────────────────────────────────── */
// The worked example on lesson 6's bench clock, its title in lesson 6's own shape ("Sid's fund, through the
// day"). The hands are ONE actor with ghost twins (10, then 4), so a re-tap crossfades one set of hands. The last
// chip states, in the words lesson 8 recalls, how money becomes shares.
// SEC Pub. 182: mutual funds price "each business day ... after the major U.S. exchanges close", and an order
// placed during the day gets "the NAV that is calculated after the investor places" it.
// https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Its price',
  title: 'When a mutual fund gets its price',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Deon's fund, through the day",
        artKey: ART,
        footer: 'Example price. Source: SEC (investor.gov).',
        states: [
          {
            chip: '10 am',
            frame: 'bench-clock',
            caption: `At 10 am, Deon asks to buy ${usd(DEON_ASK)} more of his fund. Today's price isn't set yet.`,
            a11y: "Deon's white-edged fund card on the workbench under the wall clock at 10 o'clock. A label reads Price, question mark.",
            labels: [{ id: 'price', text: 'Price: ?', at: PRICE_AT, tone: 'warn' }],
            cast: [still('fp-deon-big', CARD), still('hands', HANDS)],
          },
          {
            chip: 'After close',
            frame: 'bench-clock',
            // "Before then": an order placed after the close gets the next day's price.
            caption: 'After the market closes, his fund sets one price for today. Everyone who asked to buy before then pays it.',
            a11y: "The clock's hands move to 4 o'clock, after the market closes. The label now reads Price: 30 dollars.",
            labels: [{ id: 'price', text: `Price: ${usd(DEON_PRICE)}`, at: PRICE_AT, tone: 'accent' }],
            cast: [still('fp-deon-big', CARD), still('hands', HANDS), { actor: 'hands', do: 'ghost', ghostSprite: 'hands-4' }],
          },
          {
            chip: 'His shares',
            frame: 'bench-clock',
            // Lesson 8: "Like lesson 7: divide the money by the price of one share." Lesson 6 named "share".
            caption: `Divide the money by the price of one share: his ${usd(DEON_ASK)} buys ${shares(DEON_SHARES)}.`,
            a11y: "Under the clock at 4, three small white-edged share cards appear one by one beside Deon's card: his 3 new shares.",
            labels: [{ id: 'price', text: `Price: ${usd(DEON_PRICE)}`, at: PRICE_AT, tone: 'accent' }],
            cast: [
              still('fp-deon-big', CARD),
              still('hands', HANDS),
              { actor: 'hands', do: 'ghost', instant: true, ghostSprite: 'hands-4' },
              { actor: 'share', do: 'count', n: DEON_SHARES, perRow: DEON_SHARES, gap: 2, at: SHARES_AT, atMs: 300, derivedFrom: shares(DEON_SHARES) },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // Lesson 6's ETF beside today's mutual fund, in one line each (Pub. 182, both quoted above).
      body: "A mutual fund has one price a day, set after the close. An ETF's price moves all day.",
      scene: {
        archetype: 'anchor',
        accent: 'green',
        explain: "So Deon learns his price only after the close. Sid's ETF has its price right as he buys.",
        story: { artKey: ART, still: 'one-price' },
      },
    },
  ],
};

/* ── Screen 3: what is inside, and who picks ─────────────────────────────────────────────────── */
// Lesson 6's second question ("index fund says what it holds") with two new answers. Chip 1 recalls lesson 6 on
// both ways to buy; chip 2 keeps lesson 6's on-screen promise ("Funds that pay people to pick companies come in
// lesson 7") in its own words; chip 3 is the target-date fund with lesson 2's reason in a clause. The stacks
// stand between the list and the box, so nothing on one chip ever lies on another chip's picture.
// SEC Pub. 182 ("Index-based mutual funds and ETFs"; "passively managed mutual funds are typically called index
// funds"; active funds try to "outperform an investment benchmark or index" and "historically have had higher
// management fees"); FINRA "Active vs. Passive Investing" ("higher fees for active investors"); SEC "Target Date
// Funds" bulletin (stocks "generally a higher risk of loss", bonds "generally a lower risk of loss"; "more time
// to recover from market dips"). URLs in the header.
// The idea card: investor.gov "Mutual Funds", "a fund with high costs must perform better than a low-cost fund to
// generate the same returns for you"; Pub. 182, an active fund "has the potential to outperform the market, but
// its performance is dependent on the skill of the manager" ("can beat a list or trail it").
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: "What's inside",
  title: "What's inside, and who picks",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "What's inside",
        artKey: ART,
        footer: 'Example funds. Sources: SEC (investor.gov) and FINRA.',
        states: [
          {
            chip: 'A list',
            frame: 'bench',
            // Deon's fund "holds 500 companies" (lesson 6, screen 3); here it copies lesson 6's list.
            caption: "Deon's mutual fund copies the S&P 500, just like Sid's ETF. So both are index funds.",
            a11y: 'The S&P 500 list on the workshop wall, and a fund box on the bench holding the same companies. A tiny coin floats up out of it: a small yearly fee.',
            labels: [
              { id: 'list', text: 'S&P 500', at: at(8, FLOOR), tone: 'accent' },
              { id: 'kind', text: 'Index fund', at: at(41, FLOOR), tone: 'accent' },
            ],
            cast: [
              still('list-big-named', LIST),
              still('box-big', BOX),
              // Rises out of the box and fades, as lesson 6 drew a yearly fee: no coin is left in mid-air.
              { actor: 'fee-s', do: 'enter', from: at(57, 19), at: at(57, 16), atMs: 300, ms: 500 },
              { actor: 'fee-s', do: 'exit', atMs: 850 },
            ],
          },
          {
            chip: 'People pick',
            frame: 'bench',
            // "Grow more than a list": lesson 6's own words for an index fund were "grow a bit less than their list".
            // "Often": FINRA, "the lower fees for passive investors are often matched with higher fees for active
            // investors"; Pub. 182, active funds "historically have had higher management fees".
            caption: 'Active funds pay people to pick companies, trying to grow more than a list. Their yearly fee is often bigger.',
            a11y: 'The box now holds a different mix of companies, a magnifier over the bench beside it. A bigger coin floats up out of the box.',
            labels: [
              { id: 'list', text: 'S&P 500', at: at(8, FLOOR), tone: 'accent' },
              { id: 'kind', text: 'Active fund', at: at(41, FLOOR), tone: 'accent' },
            ],
            cast: [
              still('list-big-named', LIST),
              still('box-big', BOX),
              { actor: 'box-big', do: 'ghost', ghostSprite: 'box-picked', atMs: 300 },
              // 300ms: the last chip's stacks have faded (260ms) before the lens appears near where they stood.
              { actor: 'magnifier', do: 'enter', at: LENS, atMs: 300, ms: 400 },
              { actor: 'fee-l', do: 'enter', from: at(56, 18), at: at(56, 15), atMs: 800, ms: 500 },
              { actor: 'fee-l', do: 'exit', atMs: 1350 },
            ],
          },
          {
            chip: 'A target year',
            frame: 'bench',
            // What the year means comes first (review, 2026-10-21: without it, "less time is left" had no "before
            // what"). Bulletin: the year "would be the year you expect to retire"; the mix shifts from stocks
            // ("generally a higher risk of loss") toward bonds ("generally a lower risk of loss") "as the target
            // date nears"; "more time to recover from market dips". The why is lesson 2's own term, recalled in
            // three words: "Time horizon: how long you plan to keep your money invested before you need to use
            // it", and "a longer time horizon gives your money more time to climb back after a drop". The stacks
            // swap heights: ORDER, not amounts.
            caption: "A target-date fund is named for the year you'll retire. As your time horizon shrinks, it shifts toward bonds.",
            a11y: 'A stack of company cards, stocks, beside a short stack of loan papers, bonds. As the year nears, the stocks stack shrinks and the bonds stack grows.',
            labels: [
              { id: 'year', text: `${String(TARGET_YEAR)} fund`, at: at(29, 12), tone: 'accent' },
              { id: 'stocks', text: 'Stocks', at: at(22, FLOOR), tone: 'ink' },
              { id: 'bonds', text: 'Bonds', at: at(40, FLOOR), tone: 'ink' },
            ],
            cast: [
              { actor: 'stocks', do: 'enter', at: STOCKS, atMs: 300, ms: 400 },
              { actor: 'bonds', do: 'enter', at: BONDS, atMs: 300, ms: 400 },
              { actor: 'stocks', do: 'ghost', ghostSprite: 'stocks-few', atMs: 1100 },
              { actor: 'bonds', do: 'ghost', ghostSprite: 'bonds-many', atMs: 1100 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'A bigger fee to beat',
      // investor.gov's "a fund with high costs must perform better than a low-cost fund to generate the same
      // returns for you", made exact enough to use: its picks must beat the list by MORE than the gap in fees
      // (review, 2026-10-21: "must grow more" alone let practice 2 be answered by matching the card's words).
      body: 'An active fund must beat the list by more than its extra fee to leave you more.',
      scene: {
        archetype: 'fee',
        accent: 'green',
        // Lesson 6's Year 10 caption, in its own words: "A fee lowers ... the percent it grows each year".
        explain: 'Picking can beat the list or trail it. Lesson 6: a fee lowers the percent it grows each year.',
        story: { artKey: ART, still: 'fee-gap' },
      },
    },
    {
      kind: 'takeaway',
      // Lesson 6's "ETF says how you buy it. Index fund says what it holds", finished.
      body: "ETF or mutual fund says how you buy it. Index, active or target-date says what's inside.",
      scene: {
        archetype: 'fork',
        accent: 'green',
        explain: "Sid's fund is an ETF that copies a list. Deon's is a mutual fund that copies one too.",
        story: { artKey: ART, still: 'two-ways' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 6) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: screen 2's worked example ($90 at $30) faded into new numbers, so copying 3 is not possible, with
// the timing in it (asked at 11 am, priced after the close). Each wrong option is a real slip: the price read as
// the answer (25), a minus (75), a times (2,500). Pub. 182 (above).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia asks to buy ${usd(MIA_ASK)} of a mutual fund at 11 am. After the close, its price is set at ${usd(MIA_PRICE)}. How many shares?`,
  options: [shares(MIA_SHARES), shares(MIA_PRICE), shares(MIA_ASK - MIA_PRICE), shares(MIA_ASK * MIA_PRICE)],
  correct: 0,
  explanation: `Divide the money by the price of one share: ${usd(MIA_ASK)} divided by ${usd(MIA_PRICE)} is ${String(MIA_SHARES)}. She learns that price only after the close.`,
  explainWhenRight: true,
  // The clock after the close and a fund on the bench, with no price and no shares: those are the question.
  // Band [6, 38]: the whole clock (rows 7..28) and the box (rows 22..35), clear of the 2px feather.
  scene: {
    artKey: ART,
    frame: 'bench-clock',
    band: [6, 38],
    a11y: "The wall clock over the workbench at 4 o'clock, just after the market closes, and a fund box on the bench.",
    cast: [still('hands-4', HANDS), still('box-big', at(40, 22))],
  },
};

// Deep rung (IES Rec. 7): the idea card applied to a case where the active fund DID beat the list, just not by
// enough, so the card's words alone cannot answer it (review, 2026-10-21: the first draft asked "to leave you as
// much, the active fund must..." and its answer was the card's own sentence). It needs lesson 6's method ("growing
// 10% a year, then the fee comes out", its 30-year footer, and the same 10%) and today's bar. Either way of doing
// it agrees: 10.5% less 1% (9.5%; 9.4% by lesson 6's method) trails 10% less 0.05% (9.95%; 9.9%). Wrong options:
// "beating the list wins" (the active fund), "a small fee gap leaves no difference" (both the same). The right
// option is the shortest, so it is never the unique longest. The exact condition (lesson 6's method) is to beat
// the list by over 1.06% here, more than the 0.95% fee gap, so "more than its extra fee" is a true necessary
// condition, never a sufficient one, and the idea card says "must". investor.gov "Mutual Funds" ("a fund with
// high costs must perform better than a low-cost fund to generate the same returns for you").
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a list grows ${pct(LIST_GROWTH)}. An active fund grows ${pct(ACTIVE_GROWTH)} before a ${pct(ACTIVE_FEE)} fee. An index fund copying it takes ${pct(INDEX_FEE)}. Which leaves more?`,
  // "Both leave the same", never "About the same": a 0.45% gap in one year could be argued "about the same", while
  // lesson 6 (its challenge 5) used this exact-tie belief as the wrong option.
  options: ['The index fund', 'The active fund', 'Both leave the same'],
  correct: 0,
  explanation: `The active fund beat the list by ${pct(BEAT_BY)}, but its fee is ${pct(FEE_GAP)} bigger than the index fund's. So after fees, it leaves less.`,
  explainWhenRight: true,
  // The idea card's two boxes without their coins: the picked one under its lens, the one that copies a list.
  // Band [8, 40] keeps the lens (rows 11..19) clear of the 2px feather.
  scene: {
    artKey: ART,
    frame: 'bench',
    band: [8, 40],
    a11y: 'Two fund boxes on the workbench: on the left a picked mix under a magnifier, on the right a box that copies a list.',
    cast: [still('box-picked', at(6, 22)), still('magnifier', at(19, 11)), still('box-big', BOX)],
  },
};

// Whole-lesson retrieval, balanced 2 true and 2 false, each a new case rather than a sentence seen on a card:
// screen 2 (one price for everyone that day), active funds (can trail), screen 3's two questions (a mutual fund
// can also be an index fund), and the target-date shift applied to two years. Sources as screens 2 and 3.
const s6: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The second takeaway's picture: Sid's and Deon's cards under the clock, the lesson's two friends' funds.
  scene: {
    artKey: ART,
    frame: 'two-ways',
    band: [6, 38],
    a11y: "Under the wall clock, Sid's purple-edged fund card and Deon's white-edged one stand side by side on the workbench.",
  },
  statements: [
    {
      s: 'Ana and Ben buy the same mutual fund on the same day, at 10 am and 3 pm. Ben pays a different price.',
      a: false,
      explanation: 'A mutual fund sets one price a day, after the market closes. Everyone who asked to buy before then pays that same price.',
    },
    {
      s: 'An active fund can end up growing less than the list it tries to beat.',
      a: true,
      // "Its yearly fee", not "its bigger yearly fee": the lesson says active fees are OFTEN bigger, not always.
      explanation: 'Picking can beat the list or trail it. And its yearly fee comes out either way.',
    },
    {
      // Lesson 6's two questions apart: how you buy it, and what it holds.
      s: "Deon's fund is a mutual fund, so it can't be an index fund.",
      a: false,
      explanation: "Mutual fund says how you buy it; index fund says what it holds. Deon's mutual fund copies the S&P 500.",
    },
    {
      s: `A ${String(TARGET_YEAR)} target-date fund holds more bonds in 2068 than in 2030.`,
      a: true,
      // Lesson 2: "more bonds: smaller drops"; the bulletin: bonds "generally a lower risk of loss".
      explanation: `It shifts toward bonds as ${String(TARGET_YEAR)} nears. Bonds tend to drop less, and by 2068 little time is left to climb back from a drop.`,
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF8 to IF11 warmup recall ─ */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met. Lesson 8
// recalls challenge 1's rule, lessons 9 and 10 the target-date fund.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers: 20 is the price read as the answer, 100 a minus, 2,400 a times.
    question: `Example: Kai asks to buy ${usd(C1_ASK)} of a mutual fund at noon. After the close, its price is set at ${usd(C1_PRICE)}. How many shares does Kai get?`,
    options: [shares(C1_SHARES), shares(C1_PRICE), shares(C1_ASK - C1_PRICE), shares(C1_ASK * C1_PRICE)],
    correct: 0,
    explanation: `Divide the money by the price of one share: ${usd(C1_ASK)} divided by ${usd(C1_PRICE)} is ${String(C1_SHARES)}. The price is set after the close.`,
  },
  {
    // The lesson's core fact. "The moment they ask" is the ETF belief carried over.
    question: 'Someone asks to buy a mutual fund at 10 am. When is the price they pay set?',
    options: ['After the market closes', 'The moment they ask, at 10 am', 'At 10 am the next day', 'Only when they sell it'],
    correct: 0,
    explanation: 'A mutual fund sets one price a day, after the market closes. Everyone who asked to buy before then pays that price.',
  },
  {
    // The target-date fund with its reason (lesson 2 and the SEC bulletin). "Bonds always grow more" is false by
    // lesson 2 (more stocks meant more growth over long waits).
    question: 'Why does a target-date fund shift toward bonds as the year in its name gets closer?',
    options: ['Less time is left to climb back from a drop', 'Bonds always grow more than stocks do', 'Stocks stop growing once people near retiring age', 'Its yearly fee goes away when it holds bonds'],
    correct: 0,
    explanation: 'Bonds tend to drop less than stocks. Near its year, little time is left to climb back from a big drop, so it holds more bonds.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is
 * a made-up example on a screen tagged "Example" (the story's pill, a toggle footer, or a question that starts
 * "Example:"). Share counts and years are not $ or % figures.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(DEON_ASK),
    usd(DEON_PRICE),
    usd(MIA_ASK),
    usd(MIA_PRICE),
    usd(C1_ASK),
    usd(C1_PRICE),
    pct(LIST_GROWTH),
    pct(ACTIVE_GROWTH),
    pct(ACTIVE_FEE),
    pct(INDEX_FEE),
    pct(BEAT_BY),
    pct(FEE_GAP),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:7',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'bd9d5575', title: 'The Fund With One Price a Day', reviewedAt: '2026-12-23' },
  num: 7,
  title: 'The Fund With One Price a Day',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6],
  challenge,
};

/**
 * Investing Fundamentals lesson 13, "Dividends & Dividend Investing", rewritten for the phone ("Moon Tees' great year").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 12 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad factory/if13/lesson-spec.md (2026-10-17), data ported from its
 * final/lesson.mjs.
 *
 * THE STORY. A year after lesson 4, Moon Tees has a great year. Atlas helps Deon add up the money: what is
 * left after the costs (blank shirts, ink and the interest Moon Tees owes Sriyan) is the PROFIT. Deon keeps
 * part for a second printer and pays the rest to the owners, $1 for each share. Sid owns 20 shares (his $300
 * from lesson 4 bought 20 of them; a share and a piece are one thing, lesson 6), so he gets $20 and uses it to
 * buy 1 more share. Then two felt boards over Deon's bench: Sid's share cards
 * on the left, one coin per share on the right (paid per share); the cash going back in as share 21 and the
 * next payday bringing 21 coins (REINVEST, DRIP); a share's price as 20 coins beside the 1 coin it pays a
 * year (DIVIDEND YIELD); and back on the driveway, Sid's change in worth plus his dividend (TOTAL RETURN),
 * in a good year and a bad one. Four new words, one per card, each shown in a picture before it is named.
 *
 * WHAT IT BUILDS ON, each recalled in one line and never re-taught: dividend, owner, lender, interest and
 * "lenders are paid before owners" (lesson 4); share (lessons 6 and 8; lesson 1's equal pieces); buying
 * shares at a price (lessons 7, 8, 11, 12); compound growth and return (lesson 1); percent (lesson 1 on).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it (every
 * quote checked verbatim in scratchpad factory/if13/facts.json):
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "The company makes profits, meaning
 *    they make enough money to pay you interest for your bond, or maybe dividends on your stock."; compounding.
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov glossary, "Profit": "Revenue minus cost; money made on a transaction."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/profit
 *  - SEC investor.gov glossary, "Net Income": "minus the cost to make and sell the widgets, other expenses and
 *    any interest or taxes" (interest is a cost, taken out before profit).
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/net-income
 *  - SEC investor.gov glossary, "Dividend": "A portion of a company's profit paid to shareholders."; "Public
 *    companies that pay dividends usually do so on a fixed schedule although they can issue them at any time."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend
 *  - FINRA, "Stocks": "When companies are profitable, they can choose to distribute some of those earnings to
 *    shareholders by paying a dividend."; "Most growth stock companies tend to plow gains directly back into the
 *    company rather than pay dividends."; "You can either take the dividends in cash or reinvest them to purchase
 *    more shares in the company."; "DRIPs automatically reinvest any dividends a company pays out, instead of
 *    paying you the dividend in cash."; a dividend "isn't guaranteed", "the company can cut the amount of the
 *    dividend or eliminate it altogether". https://www.finra.org/investors/investing/investment-products/stocks
 *  - FINRA, "Corporate Actions by Public Companies: What You Should Know" (2022-04-08): "A cash dividend gives
 *    you a sum of money for each share owned".
 *    https://www.finra.org/investors/insights/corporate-actions-public-companies-what-you-should-know
 *  - SEC investor.gov, "Mutual Funds": a stock is "a proportional share in the company's assets and profits".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
 *  - SEC investor.gov, "Stocks": "Dividend reinvestment plans. These plans allow you to buy more shares of a stock
 *    you already own by reinvesting dividend payments into the company." and "You must sign an agreement with the
 *    company to have this done."; "Capital appreciation, which occurs when a stock rises in price" and "Dividend
 *    payments, which come when the company distributes some of its earnings to stockholders"; "But stock prices
 *    move down as well as up."; "you can lose money you invest in stocks".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - FINRA, "Evaluating Performance": "For stocks, yield is calculated by dividing the year's dividend by the
 *    stock's market price."; "Yield is typically expressed as a percentage."; "Of course, if a stock doesn't pay
 *    a dividend, it has no yield."; total return: "you add the change in value" (up or down) "from the time you
 *    purchased the investment to all of the income you collected from that investment in interest or dividends"
 *    (the page's own dashes are not pasted). https://www.finra.org/investors/investing/investing-basics/evaluating-performance
 *  - IRS, Publication 550: reinvested dividends are still income. NOT SHOWN (taxes are lesson 18's), cited so no
 *    screen ever says reinvesting avoids tax. https://www.irs.gov/publications/p550
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect); IES practice guide
 *    "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete
 *    then abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions); Fyfe et al. on concreteness fading
 *    (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid" and the map's cut list): payout ratio and earnings per share (lesson
 * 14), the ex-dividend and record dates (official pages disagree on timing), taxes (lesson 18), every real
 * company, every current or typical yield, "quarterly" as a fact (the footer says "a regular schedule"), DRIP
 * fees and sign-up steps, fractional shares (every example buys whole shares), and hype ("fortune", "paid just
 * for owning").
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "share" (never "stock" for
 * the pieces), "profit" (bridged once from lesson 4's "what it earned"), "reinvest", "dividend yield" (never a
 * bare "yield" before it is named), "total return", "worth" (lesson 1's word, never "value"), "cash", "lender"
 * and "owner".
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1 and IF4.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if13-story.ts (IF4's garage and driveway frames, Deon drawn INTO them at (33, 22), and
 * the new `boards` frame in if13-places.ts). Pure data: no React Native imports and no art imports, so the pins
 * load it under node and the lesson data never pulls the art into its chunk.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if13';
const deckId = (screen: number) => `native:investing-fundamentals:13:s${String(screen)}`;
/**
 * "$1,000", with the comma written by hand: toLocaleString depends on the engine's Intl data, and a phone that
 * printed "$1000" while the pin (under node) checked "$1,000" would show a figure the allowlist never saw.
 */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up. Each
 * dividend buys a WHOLE number of shares (20 / 20 and 21 / 21): fractional shares are on the avoid list.
 */
/** Moon Tees' year (screen 2): money in, costs out, what's left. */
export const SALES = 1000;
export const COSTS = 700;
export const PROFIT = SALES - COSTS; // 300
/**
 * Screen 3, the profit check: the same $1,000 in (so the scene's full 10-coin stack, $100 a coin on screen 2, is
 * the question's own number) with different costs.
 */
export const CHECK_SALES = SALES;
export const CHECK_COSTS = 850;
export const CHECK_PROFIT = CHECK_SALES - CHECK_COSTS; // 150, the answer
export const CHECK_ADDED = CHECK_SALES + CHECK_COSTS; // 1,850, the slip of adding the costs
/**
 * Sid's $300 from lesson 4 bought him 20 shares. Lesson 4's own $300, so the learner meets a number they know. On
 * screen "piece" only ever means one share (lesson 6: a share and a piece are the same thing).
 */
export const SHARES = 20;
export const PAID = 300;
/** The dividend: $1 for each share. 20 x $1 is lesson 4's own "+$20". */
export const PER_SHARE = 1;
export const DIVIDEND = SHARES * PER_SHARE; // 20
/** This year a share sells for $20, so the $20 buys exactly 1 more share. */
export const PRICE = 20;
export const BOUGHT = DIVIDEND / PRICE; // 1
export const SHARES_2 = SHARES + BOUGHT; // 21
export const DIVIDEND_2 = SHARES_2 * PER_SHARE; // 21
/** Screen 6, the faded round: $1 a share again and a $21 share, so the $21 buys exactly 1 more. */
export const LOOP_PRICE = 21;
export const SHARES_3 = SHARES_2 + (SHARES_2 * PER_SHARE) / LOOP_PRICE; // 22, the answer
/** Screen 7, dividend yield: $1 a year on a $20 share (1 coin beside 20), then on a $10 share, then skipped. */
export const YIELD = (PER_SHARE / PRICE) * 100; // 5
export const LOW_PRICE = 10;
export const YIELD_LOW = (PER_SHARE / LOW_PRICE) * 100; // 10
/** Screen 8, total return: Sid's 20 shares, bought for $300, worth $400 (at $20) or $240 (at $12), plus $20. */
export const WORTH_UP = SHARES * PRICE; // 400
export const GAIN = WORTH_UP - PAID; // 100
export const TOTAL_UP = GAIN + DIVIDEND; // 120
export const WORTH_DOWN = SHARES * 12; // 240, lesson 4's own slow-year worth
export const DROP = PAID - WORTH_DOWN; // 60
export const TOTAL_DOWN = DROP - DIVIDEND; // 40, a loss
/** Practice 2 (screen 11): Sriyan's 15 shares of a bike shop at $2 a share. */
export const P1_SHARES = 15;
export const P1_PER = 2;
export const P1_CASH = P1_SHARES * P1_PER; // 30
/** Practice 3 (screen 12): a $25 share paying $1 a year (25 coins beside 1). */
export const P2_PRICE = 25;
export const P2_YIELD = (PER_SHARE / P2_PRICE) * 100; // 4
/**
 * Practice 4 (screen 13): what Sid paid ($300, screen 8) down to $260, plus $20 of dividends. Counted from what he
 * paid, as the Total return card says ("since you bought them") and lesson 1's Return card ("compared with what you
 * put in").
 */
export const P3_FROM = PAID;
export const P3_TO = 260;
export const P3_FALL = P3_FROM - P3_TO; // 40
export const P3_LOSS = P3_FALL - DIVIDEND; // 20, a loss
/** The "adds both as gains" slip on screen 13: the fall and the dividends added. */
const P3_BOTH_GAIN = P3_FALL + DIVIDEND; // 60
/** Challenge, the same ideas with no story names. */
export const C1_SALES = 5000;
export const C1_COSTS = 4200;
export const C3_PRICE = 40;
export const C3_PER = 2;
export const C4_DROP = 50;
export const C4_DIV = 20;
export const C5_PER = 3;
export const C5_SHARES = 12;

/*
 * THE STAGE (IF4's, lesson-spec.md section 3.2). Sriyan, the lender, always on the LEFT facing right; Sid, the
 * owner, always on the RIGHT facing left; Deon drawn into the frame in the middle. A held thing rests just
 * OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body and story-motion-pin lists 0
 * deliberate contacts for this lesson.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33); // a 5-wide note or piece
/** Deon's right hand, where things leave him: Deon is frame art at (33, 22), so props may start against him. */
const DEON_R = at(45, 34);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** The printer, 12x8, on the bench in front of Deon. */
const PRINTER = at(35, 29);
/** Pixel Atlas: in the garage between the window and the lamp, outside in the open sky right of the roof. */
const ATLAS_IN = at(21, 6);
const ATLAS_OUT = at(62, 5);
/*
 * Labels live in three places so a pill never sits on an actor: the floor band (y 46, rows 46 to 53), the sky
 * (y 13) over the driveway on screen 8, and the percent pill on the right board's felt (screen 7). All 21 label
 * positions clear the feather and each other at 4x, the only phone scale (lesson-spec.md section 4.1).
 */
const FLOOR_LABEL_Y = 46;
const SKY_LABEL_Y = 13;
/*
 * The year's money on Deon's bench (garage): ONE stack of 10 edge-on coins, built from three actors flush on top
 * of each other, so the costs can fade where they stand and the paid part can leave without a seam showing.
 * One edge coin is $100 here; the labels carry the amounts and nothing asks the learner to count a stack.
 */
const TOP = at(50, 17); // 7 coins, rows 17..30: the costs
const PAY = at(50, 31); // 1 coin, rows 31..32: paid to owners
const KEEP = at(50, 33); // 2 coins, rows 33..36: kept, its bottom row on the bench top (row 37)
/** The second printer's space, a dashed outline on the floor right of the bench. */
const GHOST_PRINTER = at(61, 36);
/** Where the dividend lands on the driveway: on the ground in front of Sid, clear of his hand and his card. */
const SID_FEET = at(49, 48);
/** Where the dividend lies on Deon's table on screen 8 and in screen 13's scene. */
const TABLE_COIN = at(49, 33);
/*
 * THE BOARDS (if13-places.ts). The left board is always "what Sid owns" or "the price"; the right board is
 * always "the cash paid". That split never changes, which is what lets screens 4, 5 and 7 read as one picture
 * that keeps changing. Copies are 3x4 sprites counted 5 to a row with gap 1 (4 px across, 5 px down), so 25
 * copies from either origin stay on the felt. These equal SHARES_AT and COINS_AT in if13-places.ts; they are
 * repeated rather than imported so this data module never loads the art (story-cards-pin and story-motion-pin
 * check them against the art's stills and feather).
 */
const LEFT_GRID = at(11, 9);
const RIGHT_GRID = at(49, 9);
/** Copy 21 of the share grid: the first slot of the fifth row. */
const SLOT_21 = at(11, 29);
const grid5 = (n: number) => ({ n, perRow: 5, gap: 1 });
/** The percent pill, right beside the one coin on the right board, so it points at the coin it describes. */
const PCT_AT = at(54, 8);
const leftLabel = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'left', text, at: at(8, FLOOR_LABEL_Y), tone });
const rightLabel = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'right', text, at: at(44, FLOOR_LABEL_Y), tone });

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a problem and
// money you can see come before any word (concreteness fading): profit, share and reinvest all happen here before
// they are named. Spacing (IES Rec. 1): nine lessons after lesson 4, beat 1 brings back Moon Tees, the lender and
// the owner, and "a dividend is never promised", with lesson 4's own labels and colours (teal lends, orchid owns,
// gold is money). Atlas has a job: he helps Deon add up the year.
// SEC "Saving and Investing": "The company makes profits, meaning they make enough money to pay you interest for
// your bond, or maybe dividends on your stock." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// investor.gov "Net Income" (interest is taken out before profit):
// https://www.investor.gov/introduction-investing/investing-basics/glossary/net-income
// FINRA "Stocks": "When companies are profitable, they can choose to distribute some of those earnings to
// shareholders by paying a dividend."; "You can either take the dividends in cash or reinvest them to purchase
// more shares in the company." https://www.finra.org/investors/investing/investment-products/stocks
// FINRA "Corporate Actions": "A cash dividend gives you a sum of money for each share owned".
// https://www.finra.org/investors/insights/corporate-actions-public-companies-what-you-should-know
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Moon Tees' great year",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Moon Tees' great year",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway-busy',
            // "Its best year yet", not "A year later ... a great year": "year" twice in five words, and lesson 4 was
            // nine lessons ago, so "later than what?". The question is what the learner wants answered; "never
            // promised" is lesson 4's Dividend card in three words (recall, not re-teaching).
            caption: "Moon Tees has its best year yet. Will owners like Sid get a dividend? It's never promised.",
            a11y: 'Moon Tees on a busy night. Sriyan walks up with his teal loan paper and Sid with his purple card. Atlas blinks above them.',
            // Lesson 4's own role words and pill spots, recalled.
            labels: [
              { id: 'sriyan', text: 'Lender', at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'sid', text: 'Owner', at: at(53, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_OUT),
              // Each friend carries his item on the same start, length and gait as his walk (`walk: true`, and the
              // item's `-walk` twin), so it rides his walk clock and arrival bob instead of floating beside him.
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'note', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              // From the right, so his card never crosses Sriyan or Deon.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'garage',
            // In and out side by side, and Atlas is part of the story, not only a blink. Interest is named among the
            // costs here, which is why a lender is paid in a year with no profit (screen 14, statement 2).
            caption: "Atlas helps Deon add up the year: money in from shirts sold, money out for costs like Sriyan's interest.",
            a11y: "In the garage, a tall stack of coins appears on Deon's bench. Atlas blinks as the top of the stack fades away, leaving a short stack.",
            // No labels: the amounts are screen 2's, where the learner works through them one chip at a time.
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              { actor: 'stack-top', do: 'enter', at: TOP, atMs: 200 },
              { actor: 'stack-pay', do: 'enter', at: PAY, atMs: 200 },
              { actor: 'stack-keep', do: 'enter', at: KEEP, atMs: 200 },
              // The costs fade where they stand: nothing slides off, because spent money does not go anywhere you
              // could follow.
              { actor: 'stack-top', do: 'exit', atMs: 1400, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1500 },
            ],
          },
          {
            frame: 'garage',
            caption: "Deon keeps part of what's left, to save for a second printer. The rest goes to Moon Tees' owners.",
            a11y: 'A dashed outline of a second printer appears on the floor by the bench. Two coins stay; the top coin slides away toward the owners.',
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              still('stack-keep', KEEP),
              still('stack-pay', PAY),
              // The growth Deon saves for, as lesson 4's dashed "printer he needs" outline.
              { actor: 'printer-ghost', do: 'stamp', at: GHOST_PRINTER, atMs: 300 },
              // Right, toward the driveway door and the owners; on row 31 it passes over the ghost printer's top
              // (row 36 down) without touching it.
              { actor: 'stack-pay', do: 'slide', at: at(76, 31), atMs: 1200, ms: 700 },
              { actor: 'stack-pay', do: 'exit', atMs: 1700, ms: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 2000 },
            ],
          },
          {
            frame: 'driveway-busy',
            // "For each share", the word lessons 6 and 8 taught: "equal pieces" here left "21 what?" on beat 5. Never
            // "Sid's piece is 20 shares": lesson 6 taught a piece and a share are one thing, so a piece is one share.
            caption: `Moon Tees pays ${usd(PER_SHARE)} for each share. Sid owns ${String(SHARES)} shares, so he gets ${usd(DIVIDEND)}.`,
            a11y: 'Back on the driveway, Deon slides a small gold coin onto the ground in front of Sid, who holds his purple card. Sriyan watches.',
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              // Lesson 4's dividend path: from Deon's right hand to the ground in front of Sid, never into his body.
              { actor: 'coin-div', do: 'slide', from: DEON_R, at: SID_FEET, atMs: 300, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 900 },
            ],
          },
          {
            frame: 'driveway-busy',
            // "Could take the cash": both choices are his to make, and nobody in the story is right (CONSTITUTION 3.3).
            caption: `Sid could take the cash. Instead, he uses it to buy 1 more share. Now he owns ${String(SHARES_2)} shares.`,
            a11y: "The coin slides back to Deon, and a small purple card, one more share of Moon Tees, slides onto the ground at Sid's feet. Atlas hops.",
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              still('coin-div', SID_FEET),
              // The cash goes back to Moon Tees and comes out as a share: the swap the word "reinvest" names on screen 5.
              // The coin has faded (750 to 950ms) before the card leaves the same hand at 1050ms, so they never touch.
              { actor: 'coin-div', do: 'slide', at: DEON_R, atMs: 200, ms: 500 },
              { actor: 'coin-div', do: 'exit', atMs: 750, ms: 200 },
              { actor: 'share-new', do: 'slide', from: at(45, 35), at: SID_FEET, atMs: 1050, ms: 500 },
              { actor: 'glint', do: 'play', at: at(49, 46), atMs: 1650 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1650 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: profit ────────────────────────────────────────────────────────────────────────── */
// Shown, then named, then used: the stack shrinks before the word "profit" appears, and the Term card names it with
// the definition lesson 14's card 1 already quotes back ("Profit is the money a company keeps after paying its
// costs"), so the course has one meaning. The bridge to lesson 4 ("what Moon Tees earned") is said once, in the third
// chip. The idea card is the company's choice; growth and value as named kinds stay for lesson 14.
// investor.gov "Profit": "Revenue minus cost; money made on a transaction."
// https://www.investor.gov/introduction-investing/investing-basics/glossary/profit
// investor.gov "Net Income" (interest is an expense before profit):
// https://www.investor.gov/introduction-investing/investing-basics/glossary/net-income
// investor.gov "Dividend": "A portion of a company's profit paid to shareholders."
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend
// FINRA "Stocks": companies "can choose to distribute some of those earnings"; "Most growth stock companies tend to
// plow gains directly back into the company rather than pay dividends." (hence "Many growing companies pay none").
// https://www.finra.org/investors/investing/investment-products/stocks
const STACK_LEFT: StoryCue[] = [still('stack-pay', PAY), still('stack-keep', KEEP)];
/** The two floor pills: the money in (then what is left) on the right of the bench, the costs on the left. */
const MONEY_AT = at(42, FLOOR_LABEL_Y);
const COSTS_AT = at(8, FLOOR_LABEL_Y);
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Profit',
  title: 'What the company keeps',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Moon Tees' year",
        artKey: ART,
        footer: 'Example company and numbers.',
        states: [
          {
            chip: 'Money in',
            frame: 'garage',
            caption: 'Moon Tees sold lots of shirts this year. This stack is all the money it took in.',
            a11y: "A tall stack of gold coins on Deon's bench, beside the printer: 1,000 dollars from shirts sold.",
            labels: [{ id: 'money', text: `${usd(SALES)} in`, at: MONEY_AT, tone: 'accent' }],
            // `enter`, not instant: on a re-tap after "Costs" the stack fades back in rather than popping.
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              { actor: 'stack-top', do: 'enter', at: TOP },
              { actor: 'stack-pay', do: 'enter', at: PAY },
              { actor: 'stack-keep', do: 'enter', at: KEEP },
            ],
          },
          {
            chip: 'Costs',
            frame: 'garage',
            // "Running Moon Tees", not "making and selling shirts": interest is a cost of borrowing, not of making a
            // shirt, and a 13 year old would ask how a loan goes into a T-shirt.
            caption: 'Running Moon Tees costs money: blank shirts, ink, and the interest it owes Sriyan. That money is spent.',
            a11y: 'The top seven coins of the stack fade away: 700 dollars of costs. Three coins are left. Atlas blinks.',
            labels: [
              { id: 'money', text: `${usd(SALES)} in`, at: MONEY_AT, tone: 'ink' },
              { id: 'costs', text: `${usd(COSTS)} out`, at: COSTS_AT, tone: 'warn' },
            ],
            // stack-top is NOT listed: StoryStage fades it where it stood (the `gone` path), so a re-tap from "What's
            // left" never flashes it back in. Atlas's blink holds the labels until it has gone.
            cast: [still('atlas', ATLAS_IN), still('printer-new', PRINTER), ...STACK_LEFT, { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 300 }],
          },
          {
            chip: "What's left",
            frame: 'garage',
            // The one bridge to lesson 4, which never said "profit" (it said "what it earned").
            caption: 'This is what Moon Tees keeps after paying all its costs. Lesson 4 called it what Moon Tees earned.',
            a11y: "Three coins are left on Deon's bench and glint: 300 dollars left after 700 dollars of costs. Atlas hops.",
            labels: [
              { id: 'money', text: `${usd(PROFIT)} left`, at: MONEY_AT, tone: 'accent' },
              { id: 'costs', text: `${usd(COSTS)} out`, at: COSTS_AT, tone: 'muted' },
            ],
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              ...STACK_LEFT,
              { actor: 'glint', do: 'play', at: at(52, 29), atMs: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Profit',
      // "Example:" and "of costs": an untagged sum broke 3.1, and a bare "$700" left "$700 of what?".
      plain: `The money a company keeps after paying its costs. Example: ${usd(SALES)} minus ${usd(COSTS)} of costs is ${usd(PROFIT)}.`,
      scene: { archetype: 'income', accent: 'green', explain: 'A dividend is paid out of profit. Lesson 4 called it what a company earned.', story: { artKey: ART, still: 'profit' } },
    },
    {
      kind: 'idea',
      title: 'Keep it or pay it out',
      // "Many growing companies", not "Many growing ones": "ones" sent the learner looking back for the noun.
      body: 'Profit can pay for growth, or go to owners as a dividend. Many growing companies pay none.',
      scene: { archetype: 'split', accent: 'green', explain: 'Deon kept part of the profit for a second printer and paid the rest to the owners.', story: { artKey: ART, still: 'choice' } },
    },
  ],
};

/* ── Screen 3: quick check, profit ───────────────────────────────────────────────────────────── */
// Worked example, then the same step on new numbers (IES Rec. 2): the same money in as screen 2, so the scene's full
// stack (10 coins, $100 a coin there) is the question's own $1,000, with new costs. The wrong options are the two
// halves of the "profit is all the money in" misconception ($1,000, the money in; $850, the costs) and adding
// instead of subtracting ($1,850). investor.gov "Profit", https://www.investor.gov/introduction-investing/investing-basics/glossary/profit
const s3: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: what if Moon Tees had sold the same ${usd(CHECK_SALES)} of shirts, but its costs were ${usd(CHECK_COSTS)}? What would its profit be?`,
  options: [usd(CHECK_PROFIT), usd(CHECK_SALES), usd(CHECK_COSTS), usd(CHECK_ADDED)],
  correct: 0,
  explanationCorrect: `Right. Profit is what's left after the costs: ${usd(CHECK_SALES)} minus ${usd(CHECK_COSTS)} is ${usd(CHECK_PROFIT)}.`,
  explanationWrong: `Profit isn't all the money that came in. Take away the costs: ${usd(CHECK_SALES)} minus ${usd(CHECK_COSTS)} is ${usd(CHECK_PROFIT)}.`,
  explainWhenRight: true,
  // The FULL stack, the money in, and no labels: the costs and what is left are what the learner works out.
  scene: {
    artKey: ART,
    frame: 'garage',
    band: [14, 46],
    a11y: 'Deon behind his bench in the Moon Tees garage, a tall stack of coins beside his printer: the money shirts brought in.',
    cast: [still('printer-new', PRINTER), still('stack-top', TOP), still('stack-pay', PAY), still('stack-keep', KEEP)],
  },
};

/* ── Screen 4: shares (recalled, not re-taught), and paid per share ──────────────────────────── */
// "Share" was named in lessons 6 and 8 (and used in 7, 11 and 12), so a "Share" term card would say "you don't
// know this yet". One on-screen line recalls it instead, so the lesson also stands for a learner who skipped those,
// and lesson 1's 10 equal pieces come back as Sid's 20. The picture IS the rule: one coin lands opposite each share
// card. The idea card gives the worked sum (amount per share x shares), the example screen 6 fades.
// FINRA "Corporate Actions": "A cash dividend gives you a sum of money for each share owned".
// https://www.finra.org/investors/insights/corporate-actions-public-companies-what-you-should-know
// investor.gov "Mutual Funds": a stock is "a proportional share in the company's assets and profits".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
// investor.gov "Dividend": "Public companies that pay dividends usually do so on a fixed schedule although they can
// issue them at any time." (the footer's "usually ... on a regular schedule", with no "quarterly").
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dividend
// FINRA "Stocks" (owning stock is owning shares): https://www.finra.org/investors/investing/investment-products/stocks
/** Sid's 20 shares, already on the left board. */
const SHARES_20: StoryCue = { actor: 'share', do: 'count', instant: true, at: LEFT_GRID, ...grid5(SHARES) };
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Shares',
  title: 'Paid for each share',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        // "Shares", not "piece": a piece is one share (lesson 6), so "Sid's piece is 20 shares" said 1 = 20.
        title: "Sid's shares, up close",
        artKey: ART,
        footer: 'Example numbers. Companies that pay dividends usually pay on a regular schedule.',
        states: [
          {
            chip: 'His 20 shares',
            frame: 'boards',
            // A reminder of lesson 6's word, not a second first meeting, and lesson 4's $300 as the bridge.
            caption: `Lesson 6 called one equal piece of a company a share. Sid's ${usd(PAID)} bought him ${String(SHARES)} shares.`,
            a11y: "Sid's big purple card fades, and 20 small purple cards, his shares, appear on the left board in four rows of five.",
            labels: [leftLabel("Sid's shares", 'accent')],
            // Lesson 4's big card becomes the 20 small ones: the same $300, seen up close. It has faded (300 to
            // 560ms) before the first share lands at 700ms, so the two never overlap.
            cast: [
              still('piece-big', at(16, 13)),
              { actor: 'piece-big', do: 'exit', atMs: 300, ms: 260 },
              { actor: 'share', do: 'count', at: LEFT_GRID, ...grid5(SHARES), atMs: 700, derivedFrom: `${String(SHARES)} shares` },
            ],
          },
          {
            chip: 'Payday',
            frame: 'boards',
            // Says what the picture is doing while it does it ("so he gets 20 coins: $20" said only the result).
            caption: `Each share is paid ${usd(PER_SHARE)}. One coin lands on the board for each of Sid's ${String(SHARES)} shares.`,
            a11y: "One small gold coin appears on the right board for each of Sid's 20 shares: 20 coins, 20 dollars.",
            labels: [leftLabel("Sid's shares", 'ink'), rightLabel(`${usd(DIVIDEND)} in all`, 'accent')],
            // Each coin lands at the same grid slot as its share on the other board, so "the same for each share"
            // is the picture. Counted copy by copy: no number grows like a price (AGENTS.md).
            cast: [SHARES_20, { actor: 'coin-s', do: 'count', at: RIGHT_GRID, ...grid5(DIVIDEND), derivedFrom: `${String(SHARES)} shares` }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'More shares, more cash',
      body: `A dividend pays the same for each share. Example: ${usd(PER_SHARE)} a share times ${String(SHARES)} shares is ${usd(DIVIDEND)}.`,
      scene: { archetype: 'compound', accent: 'green', explain: 'Own more shares, and the same dividend brings you more cash.', story: { artKey: ART, still: 'per-share' } },
    },
  ],
};

/* ── Screen 5: take the cash, or reinvest it ─────────────────────────────────────────────────── */
// Both choices get a chip, the same size and tone, and the footer says owners may choose either (CONSTITUTION 3.3).
// One full round of the loop is worked on screen (the worked example effect, CESE 2017): $20 buys 1 share at $20;
// the next payday 21 shares bring 21 coins. "He added no new money" is the observation screens 6, 10 and 14 ask
// about. The Term card names the action; the idea card names the plan (DRIP) in one plain sentence.
// FINRA "Stocks": "You can either take the dividends in cash or reinvest them to purchase more shares in the
// company." and "DRIPs automatically reinvest any dividends a company pays out, instead of paying you the dividend
// in cash." https://www.finra.org/investors/investing/investment-products/stocks
// investor.gov "Stocks": "Dividend reinvestment plans. These plans allow you to buy more shares of a stock you already
// own by reinvesting dividend payments into the company." and "You must sign an agreement with the company to have
// this done." (the DRIP card's VoiceOver "You sign up once").
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// Not shown, so no screen contradicts it: reinvested dividends are still income for tax (IRS Pub 550),
// https://www.irs.gov/publications/p550
/** Where the cash coin rests on the right board, and the corner it turns on its way under the boards. */
const CASH_AT = at(56, 17);
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Reinvesting',
  title: 'Cash, or more shares',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Cash or more shares?',
        artKey: ART,
        footer: 'Example numbers. Owners may choose either one.',
        states: [
          {
            chip: 'Take the cash',
            frame: 'boards',
            caption: `Sid can take his dividend as cash, to spend or to save. He still owns ${String(SHARES)} shares.`,
            a11y: "Sid's 20 shares on the left board. On the right board, one big gold coin: his 20 dollars in cash.",
            labels: [leftLabel("Sid's shares", 'ink'), rightLabel(`Cash ${usd(DIVIDEND)}`, 'accent')],
            cast: [SHARES_20, { actor: 'coin-b', do: 'enter', at: CASH_AT }],
          },
          {
            chip: 'Buy more shares',
            frame: 'boards',
            // "At this price", the price on the right pill: lessons 7, 8, 11 and 12 bought shares at a price.
            caption: 'Or he can use the cash to buy more shares of Moon Tees. At this price, it buys 1 more.',
            a11y: 'The gold coin moves to the left board and becomes one new purple card under the others. Sid now has 21 shares.',
            labels: [leftLabel("Sid's shares", 'accent'), rightLabel(`Price ${usd(PRICE)}`, 'ink')],
            // Down below the coin grid, then across under the share grid's bottom row (rows 29 to 34), so it never
            // passes over a share card; it fades before share 21 stamps into the slot it crossed.
            cast: [
              SHARES_20,
              { actor: 'coin-b', do: 'slide', from: CASH_AT, at: at(56, 29), ms: 400 },
              { actor: 'coin-b', do: 'slide', at: at(16, 29), atMs: 400, ms: 900 },
              { actor: 'coin-b', do: 'exit', atMs: 1350, ms: 260 },
              { actor: 'share-new', do: 'stamp', at: SLOT_21, atMs: 1650 },
            ],
          },
          {
            chip: 'Next payday',
            frame: 'boards',
            caption: `If Moon Tees pays ${usd(PER_SHARE)} a share again, his ${String(SHARES_2)} shares bring ${String(DIVIDEND_2)} coins. He added no new money.`,
            a11y: '21 shares on the left board, and 21 gold coins appear on the right board, one more than last time.',
            labels: [leftLabel("Sid's shares", 'ink'), rightLabel(`${usd(DIVIDEND_2)} in all`, 'accent')],
            cast: [
              SHARES_20,
              still('share-new', SLOT_21),
              { actor: 'coin-s', do: 'count', at: RIGHT_GRID, ...grid5(DIVIDEND_2), derivedFrom: `${String(DIVIDEND_2)} coins` },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Reinvest',
      plain: `Use the cash a company pays you to buy more of its shares. Example: Sid's ${usd(DIVIDEND)} bought 1 more share.`,
      scene: { archetype: 'cycle', accent: 'green', explain: 'Reinvesting turns a dividend back into shares of the same company.', story: { artKey: ART, still: 'reinvest' } },
    },
    {
      kind: 'idea',
      title: 'It can happen by itself',
      // Spelled out once, because the learner will meet the letters. Fees and sign-up steps stay out.
      body: 'A dividend reinvestment plan, or DRIP, reinvests each dividend for you, automatically.',
      scene: { archetype: 'compound', accent: 'green', explain: 'You sign up once, and each dividend buys more shares of the same company.', story: { artKey: ART, still: 'drip' } },
    },
  ],
};

/* ── Screen 6: quick check, the next round (the worked round, faded) ─────────────────────────── */
// Worked, then faded (IES Rec. 2): screen 5 did one round; here the learner does both steps alone (21 x $1, then
// $21 / $21). The price is $21 so the answer is a whole share (no fractions). The right explanation names lesson 1's
// idea instead of re-teaching it. "42" is the slip of adding the dollars to the shares; "1" counts only the new share;
// "21" forgets to reinvest. SEC "Saving and Investing" (compounding):
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
const s6: NativeChoiceStep = {
  type: 'microCheck',
  // States the givens and asks for the end: "Sid's 21 shares bring him $21" handed over step 1.
  question: `Example: Moon Tees pays ${usd(PER_SHARE)} a share again, and a share costs ${usd(LOOP_PRICE)}. Sid owns ${String(SHARES_2)} shares. If he reinvests, how many will he own?`,
  options: [String(SHARES_3), String(SHARES_2), String(SHARES_2 + DIVIDEND_2), String(BOUGHT)],
  correct: 0,
  explanationCorrect: `Right. ${String(SHARES_2)} shares at ${usd(PER_SHARE)} bring ${usd(DIVIDEND_2)}, which buys 1 more share. Like lesson 1's compound growth, what he gained grows too.`,
  explanationWrong: `${String(SHARES_2)} shares at ${usd(PER_SHARE)} bring ${usd(DIVIDEND_2)}. At ${usd(LOOP_PRICE)} a share, that buys exactly 1 more, so he owns ${String(SHARES_2)} plus 1: ${String(SHARES_3)}.`,
  explainWhenRight: true,
  // His 21 shares only, no labels: the coins would do the first step (21 x $1) for the learner.
  scene: {
    artKey: ART,
    frame: 'boards',
    band: [6, 38],
    a11y: "Sid's 21 small purple share cards on the left felt board, and an empty board beside them.",
    cast: [SHARES_20, still('share-new', SLOT_21)],
  },
};

/* ── Screen 7: dividend yield (the price as coins, beside the one coin it pays) ──────────────── */
// Proportion you can see: 1 coin beside 20 coins is "1 for every 20"; the caption turns it into lesson 1's percent
// ("like 5 for every 100"); the pill says 5%. Halving the price halves the lit coins and doubles the percent while the
// one coin does not move. The left-board coins are the same dollars that bought Sid's share on screen 5 ("Price
// $20"). The third chip joins lesson 4's "may pay, cut or skip" to the new word: a high percent can come from a
// falling price, and the cash itself can stop. No real yield, no company, no "trap". A bar for the price was cut: it
// never looked like 20 of anything, and the coins were already counted on screen 4.
// FINRA "Evaluating Performance": "For stocks, yield is calculated by dividing the year's dividend by the stock's
// market price."; "Yield is typically expressed as a percentage."; "Of course, if a stock doesn't pay a dividend, it
// has no yield." https://www.finra.org/investors/investing/investing-basics/evaluating-performance
// FINRA "Stocks": a dividend "isn't guaranteed"; "the company can cut the amount of the dividend or eliminate it
// altogether". https://www.finra.org/investors/investing/investment-products/stocks
/** The price of one share as 20 coins, already on the left board. */
const PRICE_20: StoryCue = { actor: 'coin-s', do: 'count', instant: true, at: LEFT_GRID, ...grid5(PRICE) };
/**
 * Price falls: the last 10 of the 20 coins turn to outlines one after another from the bottom, so the 10 left lit are
 * the top two rows, the shape "half the price" has to read as. Indexed ghosts, each with `derivedFrom` so the pin
 * recomputes what stays lit against the caption's "every 10".
 */
const FALL: StoryCue[] = Array.from({ length: PRICE - LOW_PRICE }, (_, k) => ({
  actor: 'coin-s',
  do: 'ghost',
  index: PRICE - 1 - k,
  ghostSprite: 'coin-s-ghost',
  atMs: k * 60,
  derivedFrom: `every ${String(LOW_PRICE)}`,
}));
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Dividend yield',
  title: 'Cash compared with price',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same cash, two prices',
        artKey: ART,
        footer: 'Example numbers for one Moon Tees share.',
        states: [
          {
            chip: 'Today',
            frame: 'boards',
            // Dollars in words so the sentence reads as counting coins; the pills carry the $ figures.
            caption: `A share costs ${String(PRICE)} dollars and pays ${String(PER_SHARE)} dollar a year: 1 for every ${String(PRICE)}, like ${String(YIELD)} for every 100.`,
            a11y: 'On the left board, 20 gold coins: the price of one share, 20 dollars. On the right board, 1 coin: 1 dollar a year, 5 percent of the price.',
            labels: [
              leftLabel(`Price ${usd(PRICE)}`, 'ink'),
              rightLabel(`${usd(PER_SHARE)} a year`, 'ink'),
              { id: 'pct', text: pct(YIELD), at: PCT_AT, tone: 'accent' },
            ],
            cast: [
              { actor: 'coin-s', do: 'count', at: LEFT_GRID, ...grid5(PRICE), derivedFrom: `every ${String(PRICE)}` },
              { actor: 'coin-one', do: 'enter', at: RIGHT_GRID, atMs: 1200 },
              { actor: 'glint', do: 'play', at: at(49, 8), atMs: 1900 },
            ],
          },
          {
            chip: 'Price falls',
            frame: 'boards',
            // "Let's say": lesson 1's phrase for a made-up what-if; a bare "Say" reads as an instruction.
            caption: `Let's say the price falls, but the cash stays the same. Now it's 1 dollar for every ${String(LOW_PRICE)}.`,
            a11y: 'Half of the 20 coins on the left board fade to outlines: the price is now 10 dollars. The same 1 coin is 10 percent of it.',
            labels: [
              leftLabel(`Price ${usd(LOW_PRICE)}`, 'accent'),
              rightLabel(`${usd(PER_SHARE)} a year`, 'ink'),
              { id: 'pct', text: pct(YIELD_LOW), at: PCT_AT, tone: 'accent' },
            ],
            cast: [PRICE_20, still('coin-one', RIGHT_GRID), ...FALL],
          },
          {
            chip: 'Cash skipped',
            frame: 'boards',
            // "Never a promise": lesson 4's Dividend card ("may pay it, cut it or skip it") joined to the new percent.
            caption: 'Moon Tees can still cut that cash, or skip it. A high percent is never a promise.',
            a11y: 'The one coin on the right board fades to an outline: no cash this year. The price stays at 10 dollars.',
            labels: [
              leftLabel(`Price ${usd(LOW_PRICE)}`, 'ink'),
              rightLabel('$0 a year', 'warn'),
              { id: 'pct', text: '0%', at: PCT_AT, tone: 'warn' },
            ],
            // The 10 lit coins as a count of 10 (not 20 with ghosts): this chip can follow "Today" directly, and a
            // count of 10 is the price it states whichever chip came before.
            cast: [
              { actor: 'coin-s', do: 'count', instant: true, at: LEFT_GRID, ...grid5(LOW_PRICE) },
              still('coin-one', RIGHT_GRID),
              { actor: 'coin-one', do: 'ghost', ghostSprite: 'coin-one-ghost', atMs: 200 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Dividend yield',
      // "No dividend, no yield": FINRA's "if a stock doesn't pay a dividend, it has no yield".
      plain: "Cash paid on one share in a year, divided by the share's price, as a percent. No dividend, no yield.",
      scene: {
        archetype: 'scale',
        accent: 'green',
        explain: `Example: ${usd(PER_SHARE)} a year on a ${usd(PRICE)} share is a dividend yield of ${pct(YIELD)}.`,
        story: { artKey: ART, still: 'yield' },
      },
    },
  ],
};

/* ── Screen 8: total return ──────────────────────────────────────────────────────────────────── */
// Joins two ideas the learner already has: lesson 1's return (a gain or a loss compared with what you put in) and
// lesson 4's two ways an owner earns. The second chip is the misconception "dividends mean I can't lose": the same
// $20 dividend, and still a loss. Worth is a label that crossfades after the picture lands: nothing grows like a
// price (AGENTS.md).
// FINRA "Evaluating Performance": "To find your total return, generally considered the most accurate measure of
// return, you add the change in value" (up or down) "from the time you purchased the investment to all of the income
// you collected from that investment in interest or dividends." (the page's dashes are not pasted)
// https://www.finra.org/investors/investing/investing-basics/evaluating-performance
// investor.gov "Stocks": "Capital appreciation, which occurs when a stock rises in price" and "Dividend payments, which
// come when the company distributes some of its earnings to stockholders"; "But stock prices move down as well as up."
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
const TR_CAST: StoryCue[] = [still('sid', SID), still('piece', SID_HAND5)];
/** The worth pill in the sky band over the driveway: the floor holds the cash and the total. */
const WORTH_AT = at(36, SKY_LABEL_Y);
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Total return',
  title: 'Count both ways',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Add it all up',
        artKey: ART,
        footer: 'Example numbers.',
        states: [
          {
            chip: 'Worth went up',
            frame: 'driveway-busy',
            // The caption gives the givens ($300 paid, worth $400), so the three pills are a worked sum the learner
            // can check: "Worth +$100" with no starting point was a number from nowhere. "Took the cash instead": in
            // the story Sid spent his $20 on share 21, and this picture has the $20 as a coin on the table, so the
            // what-if says which choice it shows (and nobody asks whether share 21 is in the 20, or counts it twice).
            caption: `Let's say Sid took the cash instead. He paid ${usd(PAID)} for ${String(SHARES)} shares, and now they're worth ${usd(WORTH_UP)}. Count both.`,
            a11y: 'Sid holds his purple card, marked up 100 dollars in worth. A gold coin, his 20 dollar dividend, lands on the table. In all, up 120 dollars.',
            labels: [
              { id: 'worth', text: `Worth +${usd(GAIN)}`, at: WORTH_AT, tone: 'ink' },
              { id: 'cash', text: `+${usd(DIVIDEND)} cash`, at: at(43, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'total', text: `Total +${usd(TOTAL_UP)}`, at: at(5, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            // Onto the table edge in front of Deon, clear of Sid's card (x 54): never into his hand.
            cast: [...TR_CAST, { actor: 'coin-div', do: 'slide', from: DEON_R, at: TABLE_COIN, ms: 400 }, { actor: 'glint', do: 'play', at: at(55, 32), atMs: 500 }],
          },
          {
            chip: 'Worth went down',
            frame: 'driveway-slow',
            // The minus sign is U+2212 (DM Sans draws it), not a hyphen or a dash: shorter than words, and next to an
            // amber pill it reads as a loss.
            caption: `Let's say they had dropped to ${usd(WORTH_DOWN)} instead. Even with the dividend, his total is a loss.`,
            a11y: 'A slow night. Sid holds his purple card, marked down 60 dollars in worth. The 20 dollar coin is still on the table. In all, down 40 dollars.',
            labels: [
              { id: 'worth', text: `Worth −${usd(DROP)}`, at: WORTH_AT, tone: 'warn' },
              { id: 'cash', text: `+${usd(DIVIDEND)} cash`, at: at(43, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'total', text: `Total −${usd(TOTAL_DOWN)}`, at: at(5, FLOOR_LABEL_Y), tone: 'warn' },
            ],
            cast: [...TR_CAST, still('coin-div', TABLE_COIN)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Total return',
      plain: "How much your shares' worth changed since you bought them, plus the cash they paid you. It can be a loss.",
      scene: { archetype: 'growth', accent: 'green', explain: 'Lesson 1 called a gain or loss your return. This one counts both ways an owner earns.', story: { artKey: ART, still: 'total' } },
    },
    {
      kind: 'takeaway',
      // The lesson in one line, and nobody in it is told what to choose (CONSTITUTION 3.3). "The same amount for each
      // share", never "from profit, per share": that read as "profit per share", lesson 14's new term.
      body: 'Dividends come out of profit, the same amount for each share, and are never promised.',
      scene: { archetype: 'tradeoff', accent: 'green', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named in Learn, and the definitions are
// the Learn cards' own words (one meaning, not two). With 4 terms the quiz asks all 4. Every `ask` is a NEW situation
// (a bike shop, Ana) with no term word in it, so the quiz tests the idea, not a keyword match; the three with numbers
// say "this example" (3.1). "Share" is not a vocab term: it is lesson 6's and 8's word, recalled on screen 4.
// Sources as screens 2, 5, 7 and 8 (the URLs above).
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Profit',
      definition: 'The money a company keeps after paying its costs.',
      example: `Example: Moon Tees took in ${usd(SALES)} and paid ${usd(COSTS)} in costs, so its profit was ${usd(PROFIT)}.`,
      sentence: "It's what is left after the costs, not all the money that came in.",
      ask: 'Which word fits this example? A bike shop took in $900 this year. After paying for bikes, parts and rent, it kept $150.',
    },
    {
      term: 'Reinvest',
      definition: 'Use the cash a company pays you to buy more of its shares.',
      example: `Example: Sid used his ${usd(DIVIDEND)} dividend to buy 1 more share of Moon Tees.`,
      sentence: 'A DRIP does it for you every time a dividend is paid.',
      // Not "pays Ana cash for her shares" (that reads as the company buying them from her) and not the definition's
      // own words ("cash", "buy more of its shares"), so it can't be answered by matching words. "Pays its owners", not
      // "pays Ana a dividend": "dividend" is a term word here (Dividend yield), and lesson 4 taught that owners get paid.
      ask: 'Which word fits? Ana owns part of a bike shop. Each time the shop pays its owners, she spends all she gets on more pieces of it.',
    },
    {
      term: 'Dividend yield',
      definition: "Cash paid on one share in a year, divided by the share's price, as a percent.",
      example: `Example: a ${usd(PRICE)} share that pays ${usd(PER_SHARE)} a year has a dividend yield of ${pct(YIELD)}.`,
      sentence: 'Same cash and a lower price make it higher. It is not a promise.',
      ask: "Which word fits this example? A share costs $50 and pays $2 a year. That's 4% of its price.",
    },
    {
      term: 'Total return',
      definition: "How much your shares' worth changed since you bought them, plus the cash they paid you.",
      example: `Example: Sid's shares gained ${usd(GAIN)} in worth and paid him ${usd(DIVIDEND)}, a total return of ${usd(TOTAL_UP)}.`,
      sentence: 'It counts both ways an owner earns, and it can still be a loss.',
      ask: "Which word fits this example? Ana's shares lost $10 in worth but paid her $25 in cash. Counting both, she's up $15.",
    },
  ],
};

/* ── Practice (screens 10 to 14) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. The ladder climbs: recall and explain why (10),
// apply on a new company (11), apply on new numbers (12), combine a gain and a loss (13), the whole lesson (14).

// A deep "why" question (IES Rec. 7), asked after a delay. The right option paraphrases screen 5 instead of copying
// it; the wrong options are facts.json misconceptions: a promise, interest, a price change. Short options make a 2x2
// grid, so the picture keeps its full size.
// FINRA "Corporate Actions" (per share), FINRA "Stocks" (not guaranteed), SEC "Saving and Investing" (compounding):
// the URLs above.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `In the example, Sid's next dividend was ${usd(DIVIDEND_2)}, not ${usd(DIVIDEND)}, though he added no new money. Why?`,
  options: ['More shares', 'A promise', 'Interest', 'A lower price'],
  correct: 0,
  explanation: "Each share gets the same amount, and reinvesting gave him more shares. That's compound growth, in shares. Nothing was promised, though.",
  explainWhenRight: true,
  // Sid on the busy night, holding his card. No new share at his feet: it would point at the answer.
  scene: {
    artKey: ART,
    frame: 'driveway-busy',
    a11y: 'Sid on a busy night at Moon Tees, holding his purple card, with Deon at his table.',
    cast: [still('sid', SID), still('piece', SID_HAND5)],
  },
};

// Apply, new situation: a different company, a different owner, a different amount per share. Sriyan, the lender,
// owning shares elsewhere shows the roles are things people do, not who they are. Each wrong option is a real slip:
// one share's $2, adding ($17), or counting shares as dollars ($15).
// FINRA "Corporate Actions": https://www.finra.org/investors/insights/corporate-actions-public-companies-what-you-should-know
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sriyan owns ${String(P1_SHARES)} shares of a bike shop. It pays a dividend of ${usd(P1_PER)} for each share. How much cash does he get?`,
  options: [usd(P1_CASH), usd(P1_PER), usd(P1_SHARES + P1_PER), usd(P1_SHARES)],
  correct: 0,
  explanation: `Each share gets the same ${usd(P1_PER)}. ${String(P1_SHARES)} shares times ${usd(P1_PER)} is ${usd(P1_CASH)}.`,
  explainWhenRight: true,
  // His 15 shares, drawn the way Sid's were: the count is the question's own number, and the cash is left out.
  scene: {
    artKey: ART,
    frame: 'boards',
    band: [6, 38],
    a11y: "15 small purple share cards on the left felt board, Sriyan's shares of a bike shop, and an empty board beside them.",
    cast: [{ actor: 'share', do: 'count', instant: true, at: LEFT_GRID, ...grid5(P1_SHARES) }],
  },
};

// Apply: screen 7's picture with this question's numbers, so the learner sees "1 for every 25" and does the percent.
// "$1" is the dollars-not-percent misconception; "25%" and "1%" are the two halves of the division read as percents.
// FINRA "Evaluating Performance": https://www.finra.org/investors/investing/investing-basics/evaluating-performance
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a share of Moon Tees costs ${usd(P2_PRICE)} and pays ${usd(PER_SHARE)} a year. What's its dividend yield?`,
  options: [pct(P2_YIELD), pct(P2_PRICE), pct(PER_SHARE), usd(PER_SHARE)],
  correct: 0,
  explanation: `${usd(PER_SHARE)} out of every ${usd(P2_PRICE)} is the same as ${String(P2_YIELD)} out of every 100, so ${pct(P2_YIELD)}. It's a percent of the price, not dollars.`,
  explainWhenRight: true,
  // 25 price coins beside the 1 it pays. No labels: a "4%" pill would be the answer.
  scene: {
    artKey: ART,
    frame: 'boards',
    band: [6, 38],
    a11y: 'On the left felt board, 25 small gold coins: the price of one share. On the right board, 1 coin: what it pays in a year.',
    cast: [{ actor: 'coin-s', do: 'count', instant: true, at: LEFT_GRID, ...grid5(P2_PRICE) }, still('coin-one', RIGHT_GRID)],
  },
};

// Combine and compare: a $40 fall against $20 of dividends, the fall counted from what Sid PAID ($300, screen 8), as
// the Total return card says ("since you bought them"). "A $40 loss" forgets the dividends, "A $20 gain" forgets the
// sign, "A $60 gain" adds both as gains. The reason never says "dividends don't stop a loss": Ana's vocab ask shows
// they can (lost $10, paid $25, up $15). FINRA "Evaluating Performance" ("from the time you purchased the
// investment") and investor.gov "Stocks" (the URLs above).
const s13: NativeChoiceStep = {
  type: 'quiz',
  // "For 20 shares", screen 8's own words: "his shares" left share 21 (bought with his dividend) in doubt.
  question: `Example: Sid paid ${usd(P3_FROM)} for ${String(SHARES)} shares. Let's say they're worth ${usd(P3_TO)} now. They paid him ${usd(DIVIDEND)} in dividends. What's his total return?`,
  options: [`A ${usd(P3_LOSS)} loss`, `A ${usd(P3_FALL)} loss`, `A ${usd(DIVIDEND)} gain`, `A ${usd(P3_BOTH_GAIN)} gain`],
  correct: 0,
  explanation: `Since he bought them, his shares' worth fell ${usd(P3_FALL)}, from ${usd(P3_FROM)} to ${usd(P3_TO)}. Dividends added ${usd(DIVIDEND)}. Together that's a ${usd(P3_LOSS)} loss: the dividends shrank it but didn't cover it.`,
  explainWhenRight: true,
  // Screen 8's slow night (worth down), the dividend on the table. No labels: a total pill would be the answer.
  scene: {
    artKey: ART,
    frame: 'driveway-slow',
    a11y: 'A slow night at Moon Tees. Sid holds his purple card, and a small gold coin lies on the table in front of Deon.',
    cast: [still('sid', SID), still('piece', SID_HAND5), still('coin-div', TABLE_COIN)],
  },
};

// Whole-lesson retrieval: statements from screens 2, 5 and 7 and from lesson 4, balanced 2 true and 2 false, each
// with its reason. Statement 2 is the one place the lesson tests lesson 4's promised interest and profit together.
// Statement 3 is the facts.json misconception that reinvesting needs new money of your own ("he gets nothing for it"
// was a belief nobody holds).
// FINRA "Stocks" (growth companies; not guaranteed); investor.gov "Net Income" (interest before profit); FINRA
// "Evaluating Performance" (yield): the URLs above.
const s14: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'friends', a11y: 'Sriyan with his loan paper and Sid with his purple card on either side of Deon at the Moon Tees table.' },
  statements: [
    { s: 'Every company pays its owners a dividend.', a: false, explanation: 'Many growing companies keep all their profit to grow, and pay no dividend at all.' },
    { s: "Moon Tees must still pay Sriyan's interest, even in a year with no profit.", a: true, explanation: "His interest was promised the day he lent. It's a cost, paid before any profit is left." },
    { s: 'Reinvesting a dividend means adding new money of your own.', a: false, explanation: 'The dividend itself buys the new shares. Sid added no new money, and his next dividend still grew.' },
    { s: "A high dividend yield can mean the share's price fell.", a: true, explanation: 'The same cash on a lower price is a higher percent. And the cash can still be cut.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF14 to IF17 warmup recall ─── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are facts.json misconceptions or real slips.
const challenge: ChallengeQuestion[] = [
  {
    // "All the money in" ($5,000), "the costs" ($4,200) and adding ($9,200).
    question: `Example: a company sells ${usd(C1_SALES)} of goods. Making and selling them costs ${usd(C1_COSTS)}. What's its profit?`,
    options: [usd(C1_SALES - C1_COSTS), usd(C1_SALES), usd(C1_COSTS), usd(C1_SALES + C1_COSTS)],
    correct: 0,
    explanation: `Profit is what's left after the costs: ${usd(C1_SALES)} minus ${usd(C1_COSTS)} is ${usd(C1_SALES - C1_COSTS)}, not all the money that came in.`,
  },
  {
    // "Reinvesting only helps once", "the company keeps some", "it's promised": each a facts.json misconception. The
    // reason keeps the condition ("while the company keeps paying"), so it stays true out of context. "The same amount"
    // and "the cash you get", never "dividend" for both: "the same dividend for each share" then "what happens to
    // each new dividend?" made "It stays the same" a fair literal reading.
    question: 'A company keeps paying the same amount for each share, and you reinvest all the cash. What happens to the cash you get each time?',
    options: ['It grows, because you own more shares', 'It stays the same, since the amount is set', 'It shrinks, as the company keeps some', "It doubles, because it's promised"],
    correct: 0,
    explanation: 'Each payment buys more shares, and every share is paid, so the next payment is bigger. That only lasts while the company keeps paying.',
  },
  {
    // "$2" is the dollars-not-percent misconception; "20%" and "2%" read the division's parts as percents.
    question: `Example: a share costs ${usd(C3_PRICE)} and pays ${usd(C3_PER)} a year in dividends. What's its dividend yield?`,
    options: [pct((C3_PER / C3_PRICE) * 100), pct(C3_PRICE / C3_PER), pct(C3_PER), usd(C3_PER)],
    correct: 0,
    explanation: `${usd(C3_PER)} out of every ${usd(C3_PRICE)} is ${String((C3_PER / C3_PRICE) * 100)} out of every 100, so ${pct((C3_PER / C3_PRICE) * 100)}. It's a percent of the price, not dollars.`,
  },
  {
    // "My return is just the change in price" ($50 loss) and "dividends mean I can't lose" (the gains).
    question: `Example: your shares lost ${usd(C4_DROP)} in worth, but they paid you ${usd(C4_DIV)} in dividends. What's your total return?`,
    options: [`A ${usd(C4_DROP - C4_DIV)} loss`, `A ${usd(C4_DROP)} loss`, `A ${usd(C4_DIV)} gain`, `A ${usd(C4_DROP + C4_DIV)} gain`],
    correct: 0,
    // Never the rule "dividends don't stop a loss": it is false (paid more than was lost, they do), and this reason is
    // recalled out of context in the IF14 to IF17 warmups.
    explanation: `Total return counts both: ${usd(C4_DROP)} lost and ${usd(C4_DIV)} paid is a ${usd(C4_DROP - C4_DIV)} loss. The dividends shrank the loss but didn't cover it.`,
  },
  {
    // Warmup recall pool only (the first 4 are asked). "The same however many shares I own" ($3), adding ($15),
    // shares read as dollars ($12).
    question: `Example: a company pays a dividend of ${usd(C5_PER)} for each share. You own ${String(C5_SHARES)} shares. How much cash do you get?`,
    options: [usd(C5_PER * C5_SHARES), usd(C5_PER), usd(C5_PER + C5_SHARES), usd(C5_SHARES)],
    correct: 0,
    explanation: `Each share gets the same ${usd(C5_PER)}, so ${String(C5_SHARES)} shares get ${usd(C5_PER * C5_SHARES)}.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: the lesson's real
 * facts have no number ("usually on a regular schedule", the definitions, "many growing companies pay none"). Every
 * made-up one appears only on a screen tagged "Example" (a tag, a footer, a question starting "Example:" or "In the
 * example", or a vocab ask that says "this example").
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    // Screen 2 and the profit vocab: money in, costs, what's left.
    usd(SALES),
    usd(COSTS),
    usd(PROFIT),
    // Screen 3: the same $1,000 in (listed above), $850 of costs, and its slips.
    usd(CHECK_COSTS),
    usd(CHECK_PROFIT),
    usd(CHECK_ADDED),
    // The dividend: $1 a share, Sid's $20 (also the $20 price), the next $21 (also the $21 price).
    usd(PER_SHARE),
    usd(DIVIDEND),
    usd(DIVIDEND_2),
    // Dividend yield: 5% at $20, 10% at $10, $0 and 0% when skipped.
    pct(YIELD),
    usd(LOW_PRICE),
    pct(YIELD_LOW),
    '$0',
    '0%',
    // Total return: $300 paid, worth $400 (+$100, total +$120) or $240 (minus $60, total minus $40).
    usd(PAID),
    usd(WORTH_UP),
    usd(GAIN),
    usd(TOTAL_UP),
    usd(WORTH_DOWN),
    usd(DROP),
    usd(TOTAL_DOWN),
    // Practice 2: 15 shares at $2 is $30; slips $17 and $15 (and $2).
    usd(P1_PER),
    usd(P1_CASH),
    usd(P1_SHARES + P1_PER),
    usd(P1_SHARES),
    // Practice 3: a $25 share paying $1 is 4%; slips 25% and 1%.
    usd(P2_PRICE),
    pct(P2_YIELD),
    pct(P2_PRICE),
    pct(PER_SHARE),
    // Practice 4: $300 to $260 ($40 fall) and $20 paid, a $20 loss; slip $60.
    usd(P3_TO),
    usd(P3_FALL),
    // Vocab asks: the bike shop's $900 and $150, the $50 share paying $2 (4%), Ana's $10 and $25 (up $15).
    '$900',
    '$150',
    '$50',
    '$25',
    '$15',
    // Challenge.
    usd(C1_SALES),
    usd(C1_COSTS),
    usd(C1_SALES - C1_COSTS),
    usd(C1_SALES + C1_COSTS),
    usd(C3_PRICE),
    pct(C3_PRICE / C3_PER),
    pct(C3_PER),
    usd(C4_DROP - C4_DIV),
    usd(C4_DROP + C4_DIV),
    usd(C5_PER),
    usd(C5_PER * C5_SHARES),
    usd(C5_PER + C5_SHARES),
    usd(C5_SHARES),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:13',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '42cb43e2', title: 'Dividends & Dividend Investing', reviewedAt: '2026-10-17' },
  num: 13,
  title: 'Dividends & Dividend Investing',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14],
  challenge,
};

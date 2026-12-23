/**
 * Investing Fundamentals lesson 8, "Dollar Cost Averaging", rewritten for the phone ("Deon's Friday plan").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 7 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad factory/if8/lesson-spec.md (final, 2026-10-17).
 *
 * THE NEW ANGLE. Lesson 4 ended with Moon Tees buying its new printer; lesson 6 showed a fund as a wooden
 * box of many companies' pieces; lesson 7 divided money by the price of one share. Here Deon puts the SAME
 * $20 of his own money into a fund every Friday while the price changes, and Sid, with $60 saved,
 * waits to guess the cheapest Friday. One run of numbers carries the lesson ($20 at $4, $2, $4: 5, 10 and 5
 * shares, 20 for $60, $3.00 each against a plain average of about $3.33), so the learner holds one set of
 * numbers, not two. Words, one per card, each shown in a picture before it is named: dollar cost averaging,
 * average cost per share, market timing. "Share" is recalled from lesson 6 in story beat 2, not re-taught.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the screen that uses it:
 *  - SEC investor.gov glossary, "Dollar Cost Averaging": "investing your money in equal portions, at regular
 *    intervals, regardless of the ups and downs in the market"; "you will buy more of an investment when its
 *    price is low and less of the investment when its price is high"; "This investment strategy can help you
 *    manage risk by following a consistent pattern of adding new money".
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
 *  - FINRA, "The Benefits and Limitations of Dollar-Cost Averaging" (page dated May 19, 2026): "you'll buy
 *    more shares of an investment when the price is low and fewer shares when the price is high"; "This
 *    sometimes results in paying a lower average price per share over time"; spreading out "has lower risk
 *    but often produces lower returns than lump sum investing, especially over longer periods of time"; the
 *    lump-sum point "doesn't apply when ... you're investing the money as you earn it"; "If you pay
 *    commissions or other fees for each transaction, dollar-cost averaging might result in higher fees than
 *    lump sum investing"; investors "get fearful and sell when markets go down ... Or they might be tempted
 *    to rush in when markets go up"; it "can remove some of the emotion from investing".
 *    https://www.finra.org/investors/insights/dollar-cost-averaging
 *  - SunAmerica Series, Inc. prospectus (Form N-1A, May 1, 2014) on SEC EDGAR: "Dollar cost averaging does
 *    not assure profit or protect against a loss in a declining market." A fund company's own disclosure in
 *    the standard wording of SEC-registered fund documents, not SEC staff guidance; investor.gov "Mutual
 *    Funds" ("You may lose some or all") carries the same point on its own.
 *    https://www.sec.gov/Archives/edgar/data/1020861/000119312514172966/d651971d485bpos.htm
 *  - SEC investor.gov, "Mutual Funds": "Each mutual fund share represents an investor's part ownership of the
 *    mutual fund's portfolio"; "You may lose some or all of the money you invest"; "Mutual funds are not
 *    guaranteed or insured by the FDIC or any other government agency"; "past performance does not predict
 *    future returns"; "Many mutual funds set a relatively low dollar amount for initial investment and
 *    subsequent purchases".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
 *  - SEC investor.gov, "Exchange-Traded Funds (ETFs)": shares trade "at the market price whenever the market
 *    is open" (a fund's price per share changes).
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "Investors can buy shares of the
 *    fund"; "Any time you have automatic deductions made from your paycheck or bank account, you'll increase
 *    the chances of being able to stick to your plan" (said here as "goes in by itself", never "paycheck":
 *    Deon is not paid one). https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov Director's Take, "Don't Panic, Plan It!" (no longer updated): a section headed "Don't
 *    Try to Time the Market". Support for the FACT that picking the moment is hard; never shown as advice.
 *    https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/dont-panic-plan-it
 *  - Recalled, not re-sourced: lesson 1's return and insured bank savings (FDIC, cited in if1.ts), lesson 3's
 *    "more time to grow" (native-lessons/if3.ts, its takeaway), lesson 7's dollars divided by the price of one share
 *    (native-lessons/if7.ts, screen 2).
 *  - Arithmetic, no source needed and none claimed: with the same money each time, the average cost per
 *    share lands below the plain average of the prices whenever the prices differ (facts.json
 *    why-below-average).
 *  - Design: Mayer (2021) pre-training, segmenting, signaling; CESE 2017 (worked example effect, about four
 *    chunks); IES practice guide "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples
 *    then problems, Rec. 4 concrete and abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions); Fyfe
 *    et al. 2014 on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): the old hook's "68%", "builds more wealth for most real people"
 * and the "3.6% vs 10%" chart; "Time-Weighted Return" and "Average Cost Basis" (a tax word no lesson needs); the
 * "$500 a month for 20 years" totals and every long-run compounding figure (IF3's job); the word
 * "volatility" (the pin refuses it; IF2 says "swing"); the "market just dropped 35%, what do you do?" scenario (advice-shaped, 3.3);
 * real fund names and tickers; account words (401(k), IRA, brokerage); order types (IF12) and fractional shares
 * (taught nowhere: every example price divides $20 into whole shares, so the question never comes up).
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "share" (recalled in beat
 * 2; vocab definitions say "pieces", lesson 6's own word, because a definition may not hold a term word and
 * "share" is in "Average cost per share"); "fund" (a "wooden box" in VoiceOver, never basket or crate,
 * IF6's rule); "price" for one share's price and "worth" for what you own; "return" as lesson 1 defined it;
 * "all at once" never "lump sum"; never "profit", "volatility", "portfolio" or "cost basis". The spelling is
 * "dollar cost averaging", no hyphen, everywhere (the investor.gov glossary page's own title).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/if8-story.ts (Deon is drawn INTO the friday, friday-busy and garage frames at
 * (33, 22), so story-motion-pin guards him as a figure; the fund box on his table is frame art too). Pure
 * data: only `import type`, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if8';
const deckId = (screen: number) => `native:investing-fundamentals:8:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;
const usd2 = (n: number) => `$${n.toFixed(2)}`;
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every sum
 * the lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Deon's weekly buy and the three Friday prices: the worked example (facts.json average-cost-3-weeks). */
const WEEKLY = 20;
const PRICES = [4, 2, 4] as const;
const SHARES = PRICES.map((p) => WEEKLY / p); // [5, 10, 5]
const PUT_IN = WEEKLY * PRICES.length; // 60
const TOTAL = sum(SHARES); // 20
/** A whole-number average cost ($3.00): one cheap Friday bought as many shares as the two pricey ones. */
const AVG_COST = PUT_IN / TOTAL; // 3.00
const PLAIN_AVG = sum(PRICES) / PRICES.length; // 3.333..., shown as "about $3.33"
const PRICEY = 4;
const CHEAP = 2;
const AT_PRICEY = SHARES[0] + SHARES[2]; // 10 shares bought at $4
const AT_CHEAP = SHARES[1]; // 10 shares bought at $2
/** Screen 3: a what-if price the board never showed, so copying a row cannot answer it. */
const WHAT_IF = 5;
const WHAT_IF_SHARES = WEEKLY / WHAT_IF; // 4
/** Screen 6: today's price, up or down. */
const UP = 5;
const DOWN = 2;
const WORTH_UP = TOTAL * UP; // 100
const WORTH_DOWN = TOTAL * DOWN; // 40
/** Sid's pile: the same $60 Deon puts in over three Fridays, all at once on one Friday. */
const PILE = PUT_IN;
const SID_RIGHT = PILE / CHEAP; // 30
const SID_WRONG = PILE / PRICEY; // 15
/** Screen 5 (the worked example, faded): Sriyan, two Fridays. */
const S5_EACH = 30;
const S5_P = [6, 3] as const;
const S5_SH = S5_P.map((p) => S5_EACH / p); // [5, 10]
const S5_IN = S5_EACH * S5_P.length; // 60
const S5_TOTAL = sum(S5_SH); // 15
const S5_AVG = S5_IN / S5_TOTAL; // 4.00
const S5_PLAIN = sum(S5_P) / S5_P.length; // 4.50
/** Screen 11: Mia, the same $30 a month. */
const MIA = 30;
/** Screen 12 (facts.json falling-prices-still-lose): $20 a Friday while the price falls. */
const FALL_P = [5, 4, 2, 2] as const;
const FALL_SH = sum(FALL_P.map((p) => WEEKLY / p)); // 29
const FALL_IN = WEEKLY * FALL_P.length; // 80
const FALL_NOW = 2;
const FALL_WORTH = FALL_SH * FALL_NOW; // 58
const FALL_LOSS = FALL_IN - FALL_WORTH; // 22
/** Challenge, the same ideas with no story names (IF9 to IF12 warmups recall them out of context). */
const C1_EACH = 30;
const C1_P = [10, 5] as const;
const C1_SH = C1_P.map((p) => C1_EACH / p); // [3, 6]
const C2_EACH = 24;
const C2_P = [6, 12] as const;
const C2_SH = C2_P.map((p) => C2_EACH / p); // [4, 2]
const C2_IN = C2_EACH * C2_P.length; // 48
const C2_AVG = C2_IN / sum(C2_SH); // 8.00
const C2_PLAIN = sum(C2_P) / C2_P.length; // 9.00
const C3_IN = 100;
const C3_SH = 20;
const C3_PRICE = 4;
const C3_WORTH = C3_SH * C3_PRICE; // 80

/*
 * THE STAGE (lesson-spec.md section 4). Sriyan, the careful one, always on the LEFT facing right; Sid, the
 * bold one, always on the RIGHT facing left; Deon, the steady maker, drawn into the frame behind his table.
 * Nobody walks across a body, both friends stay on stage once they arrive, and no prop ever overlaps a
 * person: the motion pin lists 0 deliberate contacts for this lesson.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const counted = (actor: string, n: number, p: ScenePoint, perRow: number): StoryCue => ({ actor, do: 'count', instant: true, n, perRow, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
/** The friends' top row (feet on row 43, the floor line row 44). Sriyan left, Sid right, as in IF4. */
const SRI = at(7, 23);
/** Two pixels right of IF4's 59, so the jar in his hand clears the fund box on the table. */
const SID = at(61, 23);
/** A held thing rests just OUTSIDE a hand, edge to edge: Sriyan's 6-wide coin, Sid's 5-wide jar. */
const SRI_COIN = at(21, 33);
const JAR_HELD = at(56, 33);
/*
 * Deon is frame art at (33, 22); his right hand is x 45..46, rows 34..36. The fund box is frame art at
 * (48, 30), 8x7, on the table's right end. A coin may meet a FIGURE and frame art (it is handed over and
 * dropped in); it never meets a cast sprite, so the box needs no CONTAINERS entry.
 */
const DEON_HAND = at(41, 31);
const INTO_BOX = at(48, 26);
const BOX_GLINT = at(49, 28);
/** Pixel Atlas outdoors, in the plain sky band right of the roof (the art keeps x 62..73, rows 5..16 clear). */
const ATLAS_OUT = at(62, 5);
/** Beat 2, the fund up close: lesson 6's wooden box drawn big (x 17..41, rows 18..35); Atlas over the bench. */
const ATLAS_BENCH = at(58, 23);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Deon's shares on the driveway in front of his table (story beat 3 onward), clear of his figure. */
const DRIVE_SHARES = at(28, 46);
/** The board: Friday k's coin socket at (6, ROW_Y[k]), its shares from (15, ROW_Y[k] + 1) on the shelf, 10 to a row. */
const ROW_Y = [13, 22, 31] as const;
const COIN_AT = (k: number) => at(6, ROW_Y[k]);
const ROW_AT = (k: number) => at(15, ROW_Y[k] + 1);
/*
 * Floor labels on the bench front under the board, one left and one right. The right slot is x 38 because
 * the widest right pill ("Worth: $100", 37 px at 3x) must end by x 75, the feather's edge, and the widest
 * left pills ("$4 a share", 31 px at 3x) end at x 36: the two never touch, at 4x or at 3x.
 */
const FLOOR_L = at(5, 46);
const FLOOR_R = at(38, 46);
/** Screen 6's arrow, on the cork right of the rows: ordinal (up or down), never an amount. */
const ARROW_AT = at(68, 13);
/** Screen 7: Deon's 20 and Sid's shares as two columns of 5, hanging from the same top row, so they compare by height. */
const DEON_COL = at(10, 12);
const SID_COL = at(38, 12);
const JAR_ON_BENCH = at(47, 35);
/** Atlas on the bare board's peg shelf (x 64..73, row 32), clear of both columns. */
const ATLAS_BOARD = at(63, 20);
const coinsIn = (n: number): StoryCue[] => [0, 1, 2].slice(0, n).map((k) => still(`coin-w${String(k + 1)}`, COIN_AT(k)));
const countsIn = (n: number): StoryCue[] => [0, 1, 2].slice(0, n).map((k) => counted(`shares-w${String(k + 1)}`, SHARES[k], ROW_AT(k), 10));
/** Glints one after another (effects: light on a thing, they touch nothing). */
const glints = (spots: ScenePoint[], gap = 200): StoryCue[] => spots.map((p, k) => ({ actor: k ? `glint-${String(k + 1)}` : 'glint', do: 'play', at: p, atMs: 100 + k * gap }));
/** A whole Friday's shares as ONE sprite (5 or 10 cards), so a pricey row can dim at once on screen 4. */
const rowsIn = (): StoryCue[] => [0, 1, 2].map((k) => still(`row-w${String(k + 1)}`, ROW_AT(k)));

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1): Moon Tees' earnings,
// the $20, the $4 and Sid's $60. A person and a coin come before any word for the habit (concreteness
// fading). Gold always means money, a white card always one share, teal is Sriyan and orchid is Sid.
// A share is part ownership of everything the fund holds: investor.gov "Mutual Funds" ("Each mutual fund share
// represents an investor's part ownership of the mutual fund's portfolio"); SEC "Saving and Investing"
// ("Investors can buy shares of the fund"). A fund's price per share changes: investor.gov "ETFs" (trade "at
// the market price whenever the market is open").
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Deon's Friday plan",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Deon's Friday plan",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            // IF4's busy driveway says "busy every week" without a word. "With its new printer": lesson 4 ended
            // on that printer, so "now" since when? never comes up. "His own money", never "what Moon Tees
            // earns": Sid owns part of Moon Tees (lesson 4) and an owner is promised nothing, so the company's
            // money is not Deon's to invest (fix round, 2026-10-17).
            frame: 'friday-busy',
            caption: `With its new printer, Moon Tees is busy every week. Each Friday, Deon puts ${usd(WEEKLY)} of his own money into a fund.`,
            a11y: "A busy Friday night at Moon Tees. A gold coin appears in Deon's hand and drops into the small fund box on his table. Atlas blinks.",
            // The coin appears at his hand and drops over the box's top, then fades: it meets only frame art.
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'coin-20', do: 'enter', at: DEON_HAND, atMs: 300, ms: 400 },
              { actor: 'coin-20', do: 'slide', at: INTO_BOX, atMs: 1000, ms: 450 },
              { actor: 'coin-20', do: 'exit', atMs: 1500 },
              { actor: 'glint', do: 'play', at: BOX_GLINT, atMs: 1500 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1900 },
            ],
          },
          {
            frame: 'fund-close',
            // A recall of lesson 6, which names "share" on its own card ("Another word for one piece of a
            // company or of a fund"): "also called" says this is a word they have met, not a new one, and the
            // sentence still names it plainly for a learner who skipped lesson 6. Shown as it is said: one
            // share rises out of the box, holding a dot of each company's colour. "Deon's fund", not "a fund":
            // some funds hold mostly bonds (lesson 7's target-date fund shifts toward them), and the art draws his fund's four company compartments.
            caption: "Remember, Deon's fund holds pieces of many companies. One piece of a fund is also called a share.",
            a11y: 'The fund up close: a wooden box with four compartments, each full of small pieces of one company. One share rises out, holding a bit of each. Atlas hops.',
            labels: [lbl('sky', '1 share', at(34, 8), 'accent')],
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'share-big', do: 'enter', from: at(26, 20), at: at(24, 6), atMs: 300, ms: 700 },
              { actor: 'glint', do: 'play', at: at(26, 7), atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 1200 },
            ],
          },
          {
            frame: 'friday',
            // Lesson 7's rule, unnamed here ($20 at $4 is 5); screen 2 names it. The new step is only that the
            // price changes.
            caption: `This Friday, his ${usd(WEEKLY)} buys ${String(SHARES[0])} shares. But a share's price changes from week to week.`,
            a11y: "Five small share cards appear on the driveway in front of Deon's table. A tag in the sky says a share costs 4 dollars this week.",
            labels: [lbl('sky', `${usd(PRICES[0])} a share`, at(20, 12), 'accent')],
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'shares-f1', do: 'count', n: SHARES[0], perRow: 5, at: DRIVE_SHARES, atMs: 300, derivedFrom: `${String(SHARES[0])} shares` },
            ],
          },
          {
            frame: 'friday',
            caption: `Sid has ${usd(PILE)} saved. He'll wait for the cheapest Friday, then put it all in at once.`,
            a11y: 'Sid walks up the driveway from the right, holding a glass jar of coins: his 60 dollars, saved. He stops beside the table.',
            // The jar walks with him: the same start offset, length and 900ms, so it rides his walk clock and is
            // never left behind or pushed through his hand.
            cast: [
              still('atlas', ATLAS_OUT),
              counted('shares-f1', SHARES[0], DRIVE_SHARES, 5),
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, SID.y), at: SID, ms: 900 },
              { actor: 'jar', do: 'enter', walk: true, from: at(OFF_R - 5, JAR_HELD.y), at: JAR_HELD, ms: 900 },
            ],
          },
          {
            frame: 'friday',
            // "Asks Sid", not "asks him": "him" could be Deon. The story ends on a question so the lesson has
            // something to answer; screen 7 answers it by name ("Sriyan was right to ask").
            caption: 'Sriyan asks Sid: how will you know which Friday will be the cheapest?',
            a11y: 'Sriyan walks up from the left and stops across the table from Sid, who holds his jar. Atlas blinks, then hops.',
            cast: [
              still('atlas', ATLAS_OUT),
              counted('shares-f1', SHARES[0], DRIVE_SHARES, 5),
              still('sid', SID),
              still('jar', JAR_HELD),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, SRI.y), at: SRI, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: three Fridays, the same $20 ───────────────────────────────────────────────────── */
// Shown, then named, then used: the board shows the habit, the idea card states the pattern, the term card
// names it. The misconception "the same number of shares" is answered in the picture itself: the coin is
// identical in every row (same dollars) while the rows are different lengths (different shares). Prices are
// pills that crossfade; nothing slides or counts up like a chart (AGENTS.md).
// investor.gov glossary, "Dollar Cost Averaging": "investing your money in equal portions, at regular
// intervals, regardless of the ups and downs in the market"; "you will buy more of an investment when its
// price is low and less of the investment when its price is high". FINRA: "you'll buy more shares of an
// investment when the price is low and fewer shares when the price is high".
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
// https://www.finra.org/investors/insights/dollar-cost-averaging
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Fridays',
  title: 'Same money, different prices',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Every Friday, the same coin',
        artKey: ART,
        footer: 'Example fund and prices.',
        states: [
          {
            chip: 'Friday 1',
            frame: 'board',
            // Retrieval, not re-teaching: the recall comes first, so the rule reads as one they already know.
            caption: `Like lesson 7: divide the money by the price of one share. His ${usd(WEEKLY)} buys ${String(SHARES[0])} shares.`,
            a11y: "Deon's board. A gold coin lands at the start of the first row, then 5 share cards appear beside it. A tag says 4 dollars a share.",
            labels: [lbl('price', `${usd(PRICES[0])} a share`, FLOOR_L, 'accent')],
            cast: [
              { actor: 'coin-w1', do: 'stamp', at: COIN_AT(0) },
              { actor: 'shares-w1', do: 'count', n: SHARES[0], perRow: 10, at: ROW_AT(0), atMs: 500, derivedFrom: `${String(SHARES[0])} shares` },
            ],
          },
          {
            chip: 'Friday 2',
            frame: 'board',
            caption: `The price drops to half. The same ${usd(WEEKLY)} buys ${String(SHARES[1])} shares, twice as many.`,
            a11y: 'The same gold coin lands in the second row, and 10 share cards appear beside it, twice the row above. A tag says 2 dollars a share.',
            labels: [lbl('price', `${usd(PRICES[1])} a share`, FLOOR_L, 'accent')],
            cast: [
              ...coinsIn(1),
              ...countsIn(1),
              { actor: 'coin-w2', do: 'stamp', at: COIN_AT(1) },
              { actor: 'shares-w2', do: 'count', n: SHARES[1], perRow: 10, at: ROW_AT(1), atMs: 500, derivedFrom: `${String(SHARES[1])} shares` },
            ],
          },
          {
            chip: 'Friday 3',
            frame: 'board',
            caption: `The price is back up, so ${String(SHARES[2])} shares again. The same ${usd(WEEKLY)} went in every Friday, ${usd(PUT_IN)} in all.`,
            a11y: 'The same gold coin lands in the last row with 5 share cards beside it. Three rows: 5, 10 and 5 shares, 20 in all.',
            labels: [lbl('price', `${usd(PRICES[2])} a share`, FLOOR_L, 'ink'), lbl('total', `${String(TOTAL)} shares`, FLOOR_R, 'accent')],
            cast: [
              ...coinsIn(2),
              ...countsIn(2),
              { actor: 'coin-w3', do: 'stamp', at: COIN_AT(2) },
              { actor: 'shares-w3', do: 'count', n: SHARES[2], perRow: 10, at: ROW_AT(2), atMs: 500, derivedFrom: `${String(SHARES[2])} shares` },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Same dollars, different shares',
      // No figure on an idea card: a figure off an Example-tagged screen would break CONSTITUTION 3.1.
      body: 'The money stays the same. A low price buys more shares, and a high price buys fewer.',
      scene: { archetype: 'gap', accent: 'green', explain: 'That is why Friday 2, at half the price, bought twice as many.', story: { artKey: ART, still: 'board-two' } },
    },
    {
      kind: 'term',
      term: 'Dollar cost averaging',
      // investor.gov glossary, said plainly: "equal portions" is "the same amount of money", "regular intervals"
      // is "a regular schedule", "regardless of the ups and downs" is "whatever the price is".
      plain: 'Putting the same amount of money in on a regular schedule, whatever the price is.',
      scene: { archetype: 'cycle', accent: 'green', explain: 'It is the same dollars each time, not the same number of shares.', story: { artKey: ART, still: 'board-all' } },
    },
  ],
};

/* ── Screen 3: quick check, the rule on a new price ──────────────────────────────────────────── */
// Retrieval right after the toggle, on a price the board never showed, so copying a row is not possible.
// Every wrong option is a real slip: 5 (the price read as the answer), 15 ($20 minus $5), 100 ($20 times $5).
// Lesson 7's rule (native-lessons/if7.ts, screen 2: dollars divided by the price of one share); investor.gov glossary as screen 2.
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
const s3: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: what if a share cost ${usd(WHAT_IF)} one Friday? How many shares would Deon's ${usd(WEEKLY)} buy?`,
  options: [`${String(WHAT_IF_SHARES)} shares`, `${String(WHAT_IF)} shares`, `${String(WEEKLY - WHAT_IF)} shares`, `${String(WEEKLY * WHAT_IF)} shares`],
  correct: 0,
  // The explanation adds the pattern from the other side: a pricier Friday buys fewer.
  explanationCorrect: `Right. ${usd(WEEKLY)} divided by ${usd(WHAT_IF)} is ${String(WHAT_IF_SHARES)} shares. A pricier Friday buys fewer.`,
  explanationWrong: `Divide the money by the price: ${usd(WEEKLY)} divided by ${usd(WHAT_IF)} is ${String(WHAT_IF_SHARES)} shares. A pricier Friday buys fewer.`,
  explainWhenRight: true,
  // Deon with the coin in his hand and the fund box beside him. No price tag (the price is in the question)
  // and no share cards (they would be the answer).
  scene: {
    artKey: ART,
    frame: 'friday',
    a11y: 'Deon at his Moon Tees table on a Friday night, a gold coin in his hand and the fund box beside him.',
    cast: [still('coin-20', DEON_HAND)],
  },
};

/* ── Screen 4: what each share cost ──────────────────────────────────────────────────────────── */
// Worked example first (CESE worked example effect; IES Rec. 2): both averages are computed with every step
// on screen, and screen 5 fades it. The why is a picture, not algebra: one cheap Friday bought as many shares
// as the two pricey Fridays together, so half his shares cost $2 and half cost $4, while the plain average
// counts $4 twice. Honest both ways: it is arithmetic, true whenever the same money buys at prices that
// differ, and it says nothing about beating all at once (screen 7 covers that).
// FINRA: "This sometimes results in paying a lower average price per share over time."
// https://www.finra.org/investors/insights/dollar-cost-averaging
// Below the plain average whenever the prices differ: arithmetic (facts.json why-below-average), no source claimed.
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Average cost',
  title: 'What each share cost',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What did each share cost?',
        artKey: ART,
        footer: 'Example prices.',
        states: [
          {
            chip: 'Plain average',
            frame: 'board',
            caption: `Add the three prices, then divide by 3. The plain average price is about ${usd2(PLAIN_AVG)}.`,
            a11y: "Deon's board, all three rows filled. Two Fridays cost 4 dollars a share and one cost 2.",
            // "$4 twice" and "$2 once", not "2 Fridays: $4": both pills fit side by side on a small phone, and
            // the words match "add the three prices".
            labels: [lbl('left', `${usd(PRICEY)} twice`, FLOOR_L, 'ink'), lbl('right', `${usd(CHEAP)} once`, FLOOR_R, 'ink')],
            // One glint per Friday's row, top to bottom: three prices, one per row.
            cast: [...coinsIn(3), ...rowsIn(), ...glints([0, 1, 2].map((k) => at(14, ROW_Y[k])))],
          },
          {
            chip: 'His cost',
            frame: 'board',
            caption: `Now divide all the money he put in by all his shares. Each share cost him ${usd2(AVG_COST)} on average.`,
            a11y: "Deon's board, all three rows filled. He put in 60 dollars and has 20 shares.",
            labels: [lbl('left', `${usd(PUT_IN)} in`, FLOOR_L, 'ink'), lbl('right', `${String(TOTAL)} shares`, FLOOR_R, 'accent')],
            // The three coins glint, top to bottom: all the money he put in.
            cast: [...coinsIn(3), ...rowsIn(), ...glints([0, 1, 2].map((k) => at(7, ROW_Y[k] + 1)))],
          },
          {
            chip: 'Why lower?',
            frame: 'board',
            // The missing step, said outright: half his shares were the cheap ones, but the plain average counts
            // the cheap price only once out of three. The two pills carry the halves' prices ("10 at $4", "10 at
            // $2"), so the caption names no price twice on the view (fix round, 2026-10-17).
            caption: `Half his shares were cheap, so each cost ${usd2(AVG_COST)} on average. The plain average counts the cheap price just once.`,
            a11y: "The two 4 dollar rows dim. The cheap Friday's row stays lit: 10 shares at 2 dollars, half of his 20. The other half cost 4 dollars each.",
            labels: [lbl('left', `${String(AT_PRICEY)} at ${usd(PRICEY)}`, FLOOR_L, 'muted'), lbl('right', `${String(AT_CHEAP)} at ${usd(CHEAP)}`, FLOOR_R, 'accent')],
            cast: [
              ...coinsIn(3),
              ...rowsIn(),
              { actor: 'row-w1', do: 'ghost', ghostSprite: 'row-5-dim' },
              { actor: 'row-w3', do: 'ghost', ghostSprite: 'row-5-dim', atMs: 150 },
              { actor: 'glint', do: 'play', at: at(40, ROW_Y[1]), atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Average cost per share',
      // "Pieces", not "shares": a definition may not hold a term word, and "pieces" is beat 2's own word.
      plain: 'All the money you put in, divided by the number of pieces you bought.',
      scene: { archetype: 'anchor', accent: 'green', explain: 'With the same money each time, it lands below the plain average of the prices whenever the prices change.', story: { artKey: ART, still: 'board-cheap' } },
    },
  ],
};

/* ── Screen 5: quick check, the worked example faded ─────────────────────────────────────────── */
// Fading (IES Rec. 2): new numbers, the same two steps, and now the learner counts the shares ($30 at $6 is
// 5, at $3 is 10) before dividing ($60 by 15 is $4.00). The wrong options are the slips the toggle warned
// about: $4.50 (the plain average), $3.00 and $6.00 (one Friday's price). Sources as screen 4.
// https://www.finra.org/investors/insights/dollar-cost-averaging
const s5: NativeChoiceStep = {
  type: 'microCheck',
  // "$30 each Friday for two Fridays", not "$30 on two Fridays", which read as $30 in total.
  question: `Example: Sriyan tries it with ${usd(S5_EACH)} each Friday for two Fridays. A share costs ${usd(S5_P[0])}, then ${usd(S5_P[1])}. What's his average cost per share?`,
  options: [usd2(S5_AVG), usd2(S5_PLAIN), usd2(S5_P[1]), usd2(S5_P[0])],
  correct: 0,
  explanationCorrect: `Yes. ${usd(S5_EACH)} buys ${String(S5_SH[0])} shares, then ${String(S5_SH[1])}. That's ${usd(S5_IN)} for ${String(S5_TOTAL)} shares, ${usd2(S5_AVG)} each, below the ${usd2(S5_PLAIN)} plain average.`,
  explanationWrong: `Count the shares first: ${usd(S5_EACH)} buys ${String(S5_SH[0])}, then ${String(S5_SH[1])}. ${usd(S5_IN)} divided by ${String(S5_TOTAL)} shares is ${usd2(S5_AVG)} each.`,
  explainWhenRight: true,
  // Sriyan, the careful one, joins in with a coin in his hand. No numbers on the picture.
  scene: {
    artKey: ART,
    frame: 'friday',
    a11y: "Sriyan at Deon's table on a Friday night with a gold coin in his hand, ready to try the plan himself.",
    cast: [still('sriyan', SRI), still('coin-s', SRI_COIN)],
  },
};

/* ── Screen 6: what his shares are worth, and no promise ─────────────────────────────────────── */
// Combines with lesson 1's return ("how much you gain or lose, compared with what you put in") instead of
// re-teaching it. The honest limit is shown on the same 20 shares the learner just watched cost $3.00 each:
// a low average cost and still a loss. The idea card then says it in general and adds lesson 1's insured
// savings. Arrows are ordinal, never an amount; green up and amber down, never red.
// SunAmerica Series, Inc. prospectus (Form N-1A, May 1, 2014), SEC EDGAR: "Dollar cost averaging does not
// assure profit or protect against a loss in a declining market."
// https://www.sec.gov/Archives/edgar/data/1020861/000119312514172966/d651971d485bpos.htm
// investor.gov "Mutual Funds": "Mutual funds are not guaranteed or insured by the FDIC or any other government
// agency."; "You may lose some or all of the money you invest".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Worth',
  title: 'What are they worth?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What are his shares worth?',
        artKey: ART,
        footer: 'Example prices.',
        states: [
          {
            chip: 'Price rises',
            frame: 'board',
            // Starts with the thing on the board (his 20 shares), then lesson 1's return.
            caption: `His ${String(TOTAL)} shares times today's price is what they're worth. He put in ${usd(PUT_IN)}, so his return is ${usd(WORTH_UP - PUT_IN)}.`,
            a11y: "Deon's board with his 20 shares. A green up arrow appears. A share now costs 5 dollars, so they are worth 100 dollars.",
            labels: [lbl('price', `${usd(UP)} a share`, FLOOR_L, 'accent'), lbl('worth', `Worth: ${usd(WORTH_UP)}`, FLOOR_R, 'accent')],
            cast: [...coinsIn(3), ...rowsIn(), { actor: 'up-l', do: 'stamp', at: ARROW_AT, atMs: 300 }],
          },
          {
            chip: 'Price falls',
            frame: 'board',
            caption: `Now they're worth less than the ${usd(PUT_IN)} he put in. He's down ${usd(PUT_IN - WORTH_DOWN)}, even with his low average cost.`,
            a11y: "Deon's board with his 20 shares. An amber down arrow appears. A share now costs 2 dollars, so they are worth 40 dollars.",
            labels: [lbl('price', `${usd(DOWN)} a share`, FLOOR_L, 'warn'), lbl('worth', `Worth: ${usd(WORTH_DOWN)}`, FLOOR_R, 'warn')],
            // The two arrows share one spot: the incoming one stamps at 300ms, after the outgoing one has faded.
            cast: [...coinsIn(3), ...rowsIn(), { actor: 'down-l', do: 'stamp', at: ARROW_AT, atMs: 300 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'No promise of a gain',
      // The prospectus point, said by the condition this lesson built (worth is shares times today's price,
      // money in is shares times his average cost), not "if prices keep falling": the toggle just above loses
      // on $4, $2, $4, then $2, which never keeps falling. The explain keeps lesson 1's own scope ("if the bank
      // runs out of money") plus investor.gov's not insured. No figure: an idea card is not Example-tagged.
      body: "If the price drops below his average cost, he's down. Buying every week can't stop that.",
      scene: { archetype: 'swing', accent: 'green', explain: "Lesson 1: savings at an insured bank are protected if the bank runs out of money. Funds aren't insured.", story: { artKey: ART, still: 'board-down' } },
    },
  ],
};

/* ── Screen 7: Sid's big guess ───────────────────────────────────────────────────────────────── */
// Fair both ways (facts.json: "do not stack the story so Sid always loses"): the right guess beats Deon, the
// wrong one trails him, and the last chip names the real problem, which is not knowing ahead. It closes the
// story's open question by name. The pile card keeps Sid honest too: with a pile in hand, putting it all in at
// once has often done better over long periods; his mistake is the waiting, not the pile (3.3: said as a fact
// about piles, never as what the learner ought to do).
// investor.gov "Mutual Funds": "past performance does not predict future returns".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
// investor.gov Director's Take, "Don't Panic, Plan It!": "Don't Try to Time the Market" (support that picking
// the moment is hard; never quoted on screen, never used as advice).
// https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/dont-panic-plan-it
// FINRA: spreading out "has lower risk but often produces lower returns than lump sum investing, especially
// over longer periods of time". https://www.finra.org/investors/insights/dollar-cost-averaging
// investor.gov glossary: "can help you manage risk by following a consistent pattern of adding new money".
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Guessing',
  title: "Sid's big guess",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's big guess",
        artKey: ART,
        footer: 'Example prices. Nobody knows real prices ahead of time.',
        // Sid's 30 and 15 are separate actors in one spot: each incoming column starts at 300ms, after the
        // outgoing one has faded (260ms), so two columns never stand on each other when a chip is re-tapped.
        states: [
          {
            chip: 'Right guess',
            frame: 'board-bare',
            caption: `If Sid guesses right and buys all at ${usd(CHEAP)}, his ${usd(PILE)} gets ${String(SID_RIGHT)} shares. That beats Deon's ${String(TOTAL)}.`,
            a11y: "Sid's column of shares builds down the board, 30 shares, longer than Deon's column of 20 beside it. Atlas hops.",
            labels: [lbl('deon', 'Deon', at(15, 46), 'ink'), lbl('sid', 'Sid', at(45, 46), 'accent')],
            cast: [
              counted('deon-20', TOTAL, DEON_COL, 5),
              still('atlas', ATLAS_BOARD),
              { actor: 'sid-30', do: 'count', n: SID_RIGHT, perRow: 5, at: SID_COL, atMs: 300, derivedFrom: `${String(SID_RIGHT)} shares` },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 200 },
            ],
          },
          {
            chip: 'Wrong guess',
            frame: 'board-bare',
            caption: `If he waits too long and buys at ${usd(PRICEY)} instead, his ${usd(PILE)} gets only ${String(SID_WRONG)} shares, fewer than Deon's.`,
            a11y: "Sid's column is only 15 shares, shorter than Deon's column of 20 beside it. Atlas blinks.",
            labels: [lbl('deon', 'Deon', at(15, 46), 'ink'), lbl('sid', 'Sid', at(45, 46), 'warn')],
            cast: [
              counted('deon-20', TOTAL, DEON_COL, 5),
              still('atlas', ATLAS_BOARD),
              { actor: 'sid-15', do: 'count', n: SID_WRONG, perRow: 5, at: SID_COL, atMs: 300, derivedFrom: `${String(SID_WRONG)} shares` },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 200 },
            ],
          },
          {
            chip: 'Can he know?',
            frame: 'board-bare',
            caption: "Sriyan was right to ask. Nobody knows ahead which Friday will be cheapest, but Deon's plan needs no guess.",
            a11y: "Sid's jar of coins waits unspent on the bench under an empty space. Deon's column of 20 shares hangs beside it. Atlas hops.",
            labels: [lbl('deon', 'Deon', at(15, 46), 'accent'), lbl('sid', 'Sid: ?', at(43, 46), 'ink')],
            // The jar waits 300ms for the same reason as the columns: it fades in under where they stood.
            cast: [
              counted('deon-20', TOTAL, DEON_COL, 5),
              still('atlas', ATLAS_BOARD),
              { actor: 'jar', do: 'enter', at: JAR_ON_BENCH, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Market timing',
      // Named because IF14, IF15, IF19 and IF23 lean on it. Defined plainly, with no quote and no claim that
      // "almost nobody succeeds".
      plain: 'Trying to guess the best moment to buy or sell, like waiting for the cheapest week.',
      scene: { archetype: 'fork', accent: 'green', explain: "Past prices don't tell you future ones, so nobody knows the best moment ahead.", story: { artKey: ART, still: 'sid-waits' } },
    },
    {
      kind: 'idea',
      // About Sid, in the story's third person, never a question to the reader about their own money (3.3).
      // "Now" separates FINRA's point (a pile put in now instead of spread out) from Sid's waiting. Seven
      // words, so title and body stay inside the 25-word view.
      title: "What if Sid's pile went in now?",
      // "Putting it all in at once" as the subject, not a bare "All at once": the spec's line read as a
      // compressed phrase to a 13 year old (phone-view read, 2026-10-17). "Often" and "over time" keep FINRA's
      // hedge ("often produces lower returns ... especially over longer periods"); the body budget is 90.
      body: 'Putting it all in at once has often done better over time. Spreading it out is lower risk.',
      // The explain says why this does not undo the toggle above (all at once at $4 got fewer shares): Sid's
      // mistake there was the waiting, not the pile.
      scene: { archetype: 'tradeoff', accent: 'green', explain: "Sid's problem is the waiting, not the pile. Lesson 3: money put in sooner has more time to grow.", story: { artKey: ART, still: 'pile' } },
    },
  ],
};

/* ── Screen 8: Deon's schedule: calmer, automatic, and a fee on every buy ──────────────────────── */
// What a schedule does, after screen 7 showed what guessing does. "Set it once" says Deon invests as he earns
// (the VoiceOver line says it outright), which is why the pile card does not apply to him (FINRA's own
// reasoning, without its retirement-plan words). No figure on any card here: none is Example-tagged.
// FINRA: investors "get fearful and sell when markets go down ... Or they might be tempted to rush in when
// markets go up"; it "can remove some of the emotion from investing"; the lump-sum point "doesn't apply when
// ... you're investing the money as you earn it"; "If you pay commissions or other fees for each transaction,
// dollar-cost averaging might result in higher fees than lump sum investing".
// https://www.finra.org/investors/insights/dollar-cost-averaging
// SEC "Saving and Investing": "Any time you have automatic deductions made from your paycheck or bank account,
// you'll increase the chances of being able to stick to your plan".
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// investor.gov "Mutual Funds": "Many mutual funds set a relatively low dollar amount for initial investment
// and subsequent purchases" (the fee card's VoiceOver line).
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Schedule',
  title: "Deon's schedule",
  cards: [
    {
      kind: 'idea',
      title: 'A schedule can calm feelings',
      body: 'Fear can push people to sell after a drop, and excitement to rush in after a rise.',
      scene: { archetype: 'crowd', accent: 'green', explain: 'A set schedule can take some of the emotion out of investing.', story: { artKey: ART, still: 'ups-downs' } },
    },
    {
      kind: 'idea',
      title: 'Set it once',
      // "Goes in by itself", never "paycheck": Deon is not paid one. "His money", never "what Moon Tees
      // earns" (beat 1's note). The explain squares beat 1's hand drop with "by itself": he set it up once.
      body: 'His money goes in by itself each Friday, so the plan is easier to keep.',
      scene: { archetype: 'cycle', accent: 'green', explain: 'Deon set it up once. He never has a pile to put in at once: he invests as he earns.', story: { artKey: ART, still: 'auto' } },
    },
    {
      kind: 'idea',
      // A SET fee (the same amount on every buy, as FINRA's "commissions or other fees for each transaction"):
      // a percent fee costs the same on three $20 buys as on one $60 buy, so only a set fee makes many small
      // buys cost more. Not "like a load": a load is a percent of each buy, not a set fee (no app lesson teaches the load).
      title: 'A set fee on every buy?',
      body: 'If every buy costs the same set fee, buying every Friday pays it every Friday.',
      scene: { archetype: 'fee', accent: 'green', explain: 'So many small buys can cost more in fees than one big one. Many funds let you add small amounts.', story: { artKey: ART, still: 'fees' } },
    },
    {
      kind: 'takeaway',
      // The mechanism, the benefit and the limit in one line.
      body: 'Same money each week buys more shares when cheap. No guessing, but no promise of a gain.',
      scene: { archetype: 'patience', accent: 'green', story: { artKey: ART, still: 'three-friends' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation; all three terms are asked) ─────────────────────────────
 * Three terms, the three words this lesson names, each defined word for word as on its Learn card so the
 * learner meets one meaning, not two. "Share" is NOT a term here: lesson 6 names it on its own card and asks
 * it in its vocab, so asking it again would re-teach it; beat 2 recalls it in a line. The definitions say
 * "pieces" (lesson 6's own word for shares) because a definition may not contain a term word, and "share" is
 * in "Average cost per share". Every `ask` is a new person and situation (Ben, Ana, Kai) with no term word,
 * so the quiz tests the idea, not matching a phrase read seconds earlier. Sources as screens 2, 4 and 7. */
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Dollar cost averaging',
      definition: 'Putting the same amount of money in on a regular schedule, whatever the price is.',
      example: `Example: Deon puts ${usd(WEEKLY)} into a fund every Friday, whatever the price.`,
      sentence: 'The dollars stay the same. The number of shares changes with the price.',
      ask: 'Which word fits? Every payday, Ben puts the same amount into a fund, whether its price is high or low.',
    },
    {
      term: 'Average cost per share',
      definition: 'All the money you put in, divided by the number of pieces you bought.',
      example: `Example: Deon's ${usd(PUT_IN)} bought ${String(TOTAL)} shares, so each cost him ${usd2(AVG_COST)} on average.`,
      sentence: 'Cheap weeks buy more shares, which pulls it below the plain average of the prices.',
      // A use of the idea, not its definition read back step by step.
      ask: 'Which word fits? Ana bought pieces of a fund at three prices. She wants to know what she paid for each piece, overall.',
    },
    {
      term: 'Market timing',
      definition: 'Trying to guess the best moment to buy or sell, like waiting for the cheapest week.',
      example: `Example: Sid waits to put his ${usd(PILE)} in on the Friday he hopes is cheapest.`,
      sentence: 'Nobody knows ahead of time which week will be the cheapest.',
      ask: 'Which word fits? Kai keeps his money out, hoping to jump in on the day prices are lowest.',
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too.

// Screen 10, recall and compare: the lesson's first misconception (the same shares) as a choice between two
// people the learner knows. Wrong options: the misconception itself, a schedule without the same dollars
// ("both"), and prices changing read as a disqualifier ("neither").
// investor.gov glossary and FINRA, as screen 2.
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
// https://www.finra.org/investors/insights/dollar-cost-averaging
const s10: NativeChoiceStep = {
  type: 'quiz',
  // "What if" (screen 3's pattern): the story left Sid waiting with his $60, so a plain "Sid buys 5 shares
  // every Friday" would contradict it; this is a made-up second plan, said as one.
  question: `Example: Deon puts in ${usd(WEEKLY)} each Friday. What if Sid bought ${String(SHARES[0])} shares each Friday, at any price? Whose plan is dollar cost averaging?`,
  // Just the names (a 2x2 grid, so the picture keeps its full size): no reason in the options, so no word like
  // "dollars" (the term's own name) can pick the answer.
  options: ["Deon's", "Sid's", 'Both', 'Neither'],
  correct: 0,
  explanation: "Dollar cost averaging keeps the dollars the same. Sid's plan keeps the shares the same, so the money he'd spend changes with the price.",
  explainWhenRight: true,
  // Deon at his table and Sid beside it, each about to buy. No shares and no numbers.
  scene: { artKey: ART, frame: 'friday', a11y: 'Deon at his Moon Tees table with the fund box, and Sid beside it on a Friday night, each about to buy.', cast: [still('sid', SID)] },
};
// Screen 11, explain why (IES Rec. 7): a new person with no numbers to divide, so only the reason answers it.
// The right option paraphrases screen 4's "Why lower?" rather than copying it; each wrong option is a facts.json
// misconception: less money in cheap months, shares getting cheaper later (worth, not cost). Three one-line options,
// so the question fits on the phone with its picture at full size.
// FINRA, as screen 4; arithmetic. https://www.finra.org/investors/insights/dollar-cost-averaging
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia puts ${usd(MIA)} in a fund each month as the price changes. Why is her average cost per share below the plain average price?`,
  options: ['Low prices got her more shares', 'She put in less when it was cheap', 'Her shares got cheaper later'],
  correct: 0,
  explanation: `The same ${usd(MIA)} buys more shares when the price is low, so more of her shares were bought cheap. That pulls her average cost down.`,
  explainWhenRight: true,
  // The board with the same coin in every row and no shares: the shares would be the answer.
  scene: { artKey: ART, frame: 'board-coins', band: [10, 42], a11y: 'A cork board with the same gold coin pinned at the start of each of three rows, one for each time money went in.' },
};
// Screen 12, apply and combine: worth (screen 6) and lesson 1's return on a run where every buy happened as
// prices fell, the exact "declining market" case of the source. Traps: the right size with the wrong sign
// ("up $22"), what went in read as what it is worth ("even at $80"), the worth read as a gain ("up $58").
// SunAmerica N-1A ("does not assure profit or protect against a loss in a declining market"); investor.gov
// "Mutual Funds" ("You may lose some or all of the money you invest").
// https://www.sec.gov/Archives/edgar/data/1020861/000119312514172966/d651971d485bpos.htm
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
const s12: NativeChoiceStep = {
  type: 'quiz',
  // "At $2 a share", not "now": the question has to say the price the return is worked at.
  question: `Example: Sriyan puts ${usd(WEEKLY)} in each Friday as the price falls: ${FALL_P.map(usd).join(', ')}. He gets ${String(FALL_SH)} shares. What's his return at ${usd(FALL_NOW)} a share?`,
  options: [`Down ${usd(FALL_LOSS)}`, `Up ${usd(FALL_LOSS)}`, `Even at ${usd(FALL_IN)}`, `Up ${usd(FALL_WORTH)}`],
  correct: 0,
  explanation: `${String(FALL_SH)} shares at ${usd(FALL_NOW)} are worth ${usd(FALL_WORTH)}. He put in ${usd(FALL_IN)}, so he's down ${usd(FALL_LOSS)}. A low average cost is not a gain.`,
  explainWhenRight: true,
  // The garage, Sriyan inside and Deon at his workbench. No arrow (the question says the price falls) and no numbers.
  scene: { artKey: ART, frame: 'garage', a11y: 'Sriyan inside the Moon Tees garage at night, Deon at his workbench behind him.', cast: [still('sriyan', SRI)] },
};
// Screen 13, whole-lesson retrieval from screens 2, 6 and 7, balanced 2 true and 2 false, each with its reason.
// Statement 1: investor.gov glossary. Statement 2: SunAmerica N-1A and investor.gov "Mutual Funds" (not FDIC
// insured). Statement 3: investor.gov "Mutual Funds" (past does not predict). Statement 4: FINRA (all at once
// often higher over longer periods, spreading out lower risk), tied to lesson 3's more time to grow.
// https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging
// https://www.sec.gov/Archives/edgar/data/1020861/000119312514172966/d651971d485bpos.htm
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-funds-etfs/mutual-funds
// https://www.finra.org/investors/insights/dollar-cost-averaging
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'three-friends', a11y: 'Sriyan, Deon and Sid at the Moon Tees table under the moon. Sid holds his jar of coins.' },
  statements: [
    // No dollar figure: a trueFalse step has no tag or footer, so an untagged $20 would break 3.1. A general
    // rule also suits a recap of the whole lesson.
    { s: "When a share's price drops, the same money buys more shares.", a: true, explanation: 'The same money divided by a lower price gives more shares.' },
    // The loss condition screen 6 built (today's price below the average cost), not "if prices keep falling".
    { s: "Buying every week means you can't lose money.", a: false, explanation: 'If the price ends below your average cost, your shares are worth less than you put in. Funds are not insured.' },
    { s: "Last week's price tells you which week will be cheapest.", a: false, explanation: "Past prices don't predict future ones. Nobody knows ahead which week will be cheapest." },
    // The honest limit, said as a fact about piles, never as what to do (3.3). "More than spreading it out"
    // says more than what; "already have a pile" ties it to the pile card, not to screen 7's wrong guess.
    { s: 'If you already have a pile, putting it all in at once has often ended with more than spreading it out over time.', a: true, explanation: 'Money put in sooner has had more time to grow. Spreading it out is lower risk.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF9 to IF12 warmup recall ───── */
// No story names: the warmups recall these out of context, so each question is a self-contained situation and
// every made-up number sits behind "Example:". The correct option is never the unique longest. Wrong options
// are facts.json misconceptions: the same shares each month (C1), the plain average (C2), a loss read as a gain
// (C3), "waiting always loses" or "the past shows when" (C4).
// Sources: investor.gov glossary; FINRA; SunAmerica N-1A; investor.gov "Mutual Funds" (URLs above).
const challenge: ChallengeQuestion[] = [
  {
    question: `Example: someone puts ${usd(C1_EACH)} into a fund each month. A share costs ${usd(C1_P[0])} one month and ${usd(C1_P[1])} the next. How many shares is that in all?`,
    options: [`${String(C1_SH[0] + C1_SH[1])} shares`, `${String(C1_SH[0] * 2)} shares`, `${String(C1_SH[1] * 2)} shares`, `${String((C1_EACH * 2) / (C1_P[0] + C1_P[1]))} shares`],
    correct: 0,
    explanation: `${usd(C1_EACH)} at ${usd(C1_P[0])} buys ${String(C1_SH[0])} shares, and at ${usd(C1_P[1])} it buys ${String(C1_SH[1])}. That's ${String(C1_SH[0] + C1_SH[1])} in all: the cheaper month bought more.`,
  },
  {
    question: `Example: someone puts ${usd(C2_EACH)} into a fund two months in a row. A share costs ${usd(C2_P[0])}, then ${usd(C2_P[1])}. What's their average cost per share?`,
    options: [usd2(C2_AVG), usd2(C2_PLAIN), usd2(C2_P[0]), usd2(C2_P[1])],
    correct: 0,
    explanation: `${usd(C2_EACH)} buys ${String(C2_SH[0])} shares, then ${String(C2_SH[1])}. That's ${usd(C2_IN)} for ${String(sum(C2_SH))} shares, or ${usd2(C2_AVG)} each, below the ${usd2(C2_PLAIN)} plain average.`,
  },
  {
    question: `Example: someone put ${usd(C3_IN)} in all into a fund and has ${String(C3_SH)} shares. A share now costs ${usd(C3_PRICE)}. What are they worth, and what's the return?`,
    options: [`Worth ${usd(C3_WORTH)}, a ${usd(C3_IN - C3_WORTH)} loss`, `Worth ${usd(C3_IN)}, no loss`, `Worth ${usd(C3_WORTH)}, a ${usd(C3_IN - C3_WORTH)} gain`, `Worth ${usd(C3_IN + (C3_IN - C3_WORTH))}, a ${usd(C3_IN - C3_WORTH)} gain`],
    correct: 0,
    explanation: `${String(C3_SH)} shares at ${usd(C3_PRICE)} are worth ${usd(C3_WORTH)}. Compared with the ${usd(C3_IN)} put in, that's a ${usd(C3_IN - C3_WORTH)} loss. Buying over time doesn't promise a gain.`,
  },
  {
    question: "Someone plans to wait for the week a fund's price is lowest, then put all their money in. What's the main problem?",
    options: ['Nobody knows ahead which week that is', 'Waiting always ends with fewer shares', 'Fund prices only ever go up', "Last week's price shows when it will be"],
    correct: 0,
    explanation: "Past prices don't predict future ones. A right guess gets more shares and a wrong one fewer, and nobody knows ahead which it will be.",
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: 'Which describes dollar cost averaging?',
    options: ['The same money on a schedule, whatever the price', 'The same number of shares every time', "Buying only in the weeks when a share's price is low", 'Putting all your money in at once'],
    correct: 0,
    explanation: "It's the same dollars on a regular schedule, so cheap weeks buy more shares and pricey weeks fewer.",
  },
];

/** Every figure the lesson shows (NativeFigures). No real $ or % figure: every one is a labelled example. */
export const figures: NativeFigures = {
  real: [],
  examples: [...new Set([
    ...[
      // The story and its toggles: $20 a Friday at $4, $2, $4; $60 in; today's $5 or $2; worth $100 or $40; +$40 / -$20.
      WEEKLY, PRICEY, CHEAP, PUT_IN, WHAT_IF, UP, DOWN, WORTH_UP, WORTH_DOWN, WORTH_UP - PUT_IN, PUT_IN - WORTH_DOWN,
      // Screen 5 (Sriyan, $30 at $6 then $3, $60 in) and screen 11 (Mia's $30).
      S5_EACH, S5_P[0], S5_P[1], S5_IN, MIA,
      // Screen 12 (the falling run): $5, $4, $2, $2; $80 in; worth $58; down $22.
      ...FALL_P, FALL_IN, FALL_WORTH, FALL_LOSS,
      // Challenge.
      C1_EACH, C1_P[0], C1_P[1], C2_EACH, C2_P[0], C2_P[1], C2_IN, C3_IN, C3_PRICE, C3_WORTH, C3_IN - C3_WORTH, C3_IN + (C3_IN - C3_WORTH),
    ].map(usd),
    // Two-decimal figures: averages, and the option prices of screen 5 and challenge 2.
    ...[AVG_COST, PLAIN_AVG, S5_AVG, S5_PLAIN, S5_P[0], S5_P[1], C2_AVG, C2_PLAIN, C2_P[0], C2_P[1]].map(usd2),
  ])],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:8',
  // The raw courseIndex lesson this replaces (fingerprint recomputed 2026-10-17). If the web lesson changes, the
  // fingerprint stops matching, the app falls back to the synced lesson and native-lesson-pin fails printing
  // the new value.
  source: { fingerprint: '74da32d0', title: '$20 Every Friday, No Matter What', reviewedAt: '2026-12-23' },
  num: 8,
  title: '$20 Every Friday, No Matter What',
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

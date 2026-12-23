/**
 * Investing Fundamentals lesson 4, "Stocks vs. Bonds", rewritten for the phone ("Moon Tees needs a printer").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 3 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad if4/lesson-spec.md (2026-10-16), the "Quest" draft, with the
 * ensemble draft's compare question, its "Same dollars, rising prices" card and its "With most bonds" hedge.
 *
 * REVIEW ROUND (2026-10-16): a fact check, a 13 year old's read and a check against what lessons 1 to 3 now
 * teach in the app moved these strings off the spec, each for the reason noted beside it: screen 2 opens
 * "Example:"; screen 3's footer says "Many real bonds"; the Interest card is a recall of lesson 3's word; screen
 * 5 asks which payment it is "allowed to stop" (not "skip", the Dividend card's own word); screen 7 uses NYU
 * Stern's 1 year in 4 (lesson 2's number) instead of the SEC's undated 1 in 3, recalls lesson 2's order, and the
 * bank has no down arrow (insured savings don't drop); the Maturity date example keeps the payback a promise;
 * screen 12's statement 2 is about the higher worth, not the stock, and statement 4 names the going-broke example.
 *
 * FIX ROUND (2026-10-17), from a second read: screen 10 says Moon Tees shut down and asks what owners get "in
 * all" (a still-open company may keep the cash, so "$0" was defensible); screen 12's statement 2 names Sid's gain
 * and selling (a dividend is cash without selling, so "only ... cash" read as false); the Interest card is an
 * idea card, "Recall: interest" (a term card always prints "New word"); beat 5 says both deals "work like" a stock
 * and a bond; screen 7 scopes savings and bonds to "over long periods" (NYU Stern: bills were lowest in only 39
 * of 98 single years, but in 57 of 79 twenty-year windows) and ties "lose less" to being paid first; challenge 1
 * says the company never PROMISES to pay owners back; challenge 2's reason holds for every bond.
 *
 * THE NEW ANGLE. IF1 taught stock (a piece you own) and bond (a loan you give) from the learner's side.
 * This lesson stands on the COMPANY's side of the same two deals: Deon's Moon Tees needs a $600 printer,
 * Sriyan lends half and Sid buys a piece for the other half, and each screen follows one of them. Words,
 * one per card, each shown in a picture before it is named: interest (recalled from lessons 1 and 3, with
 * one new fact), then the new maturity date and dividend.
 * Then who is paid first if the company goes broke, and the order of savings, bonds and stocks.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "Many companies offer investors the
 *    opportunity to buy either stocks or bonds"; the comparison table ("promises to return money plus
 *    interest"); to get cash from a stock "you sell it, hoping someone else will pay you more for it".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov, "Stocks": why companies issue stock; capital appreciation and dividends; growth
 *    stocks "rarely pay dividends"; "bondholders will be paid first", common stockholders "last in line",
 *    "you get whatever is left, which may be nothing"; long holders, "say 15 years", "generally have been
 *    rewarded". https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - NYU Stern (Damodaran), histretSP, updated 2026-01-05: the S&P 500 including dividends was negative in 26
 *    of 98 years, 1928 to 2025 (1929, 1930, 1931, 1932, 1934, 1937, 1939, 1940, 1941, 1946, 1953, 1957, 1962,
 *    1966, 1969, 1973, 1974, 1977, 1981, 1990, 2000, 2001, 2002, 2008, 2018, 2022), about 1 year in 4. It
 *    matches IF2's 26 of 98 years (native-lessons/if2.ts). The SEC's undated "about one out of every three years"
 *    is NOT used: the full history does not support it, and it contradicted what lesson 2 showed this learner.
 *    https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - SEC investor.gov, "What is Risk?": "With a stock, you are purchasing a piece of ownership in a company.
 *    With a bond, you are loaning money to a company"; both "require that that the company stays in business".
 *    https://www.investor.gov/introduction-investing/investing-basics/what-risk
 *  - SEC investor.gov, "Bonds": a "specified rate of interest during the life of the bond", the principal
 *    repaid when it "matures" after "a set period of time"; interest "on a regular schedule, such as every
 *    six months"; the issuer "may be a government, municipality, or corporation"; cities borrow for
 *    "schools, highways, hospitals"; default ("may fail to timely make interest or principal payments");
 *    "Inflation reduces purchasing power, which is a risk for investors receiving a fixed rate of interest."
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
 *  - FINRA, "Bonds": "The vast majority of bonds have a maturity date that's set when the bond is issued"
 *    (hence "With most bonds"). https://www.finra.org/investors/investing/investment-products/bonds
 *  - TreasuryDirect, "Treasury Bonds": "The rate is fixed at auction. It does not vary over the life of the
 *    bond." https://www.treasurydirect.gov/marketable-securities/treasury-bonds/
 *  - FINRA, "Stocks": "The issuing company may pay dividends, but it doesn't have to."
 *    https://www.finra.org/investors/investing/investment-products/stocks
 *  - SEC investor.gov, "Beginners' Guide to Asset Allocation": cash is "the safest" with "the lowest return
 *    of the three major asset categories"; "Bonds are generally less volatile than stocks but offer more
 *    modest returns"; "Stocks have historically had the greatest risk and highest returns".
 *    https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
 *  - FDIC deposit insurance (insured bank savings), taught and cited in IF1 screen 8.
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect); IES practice guide
 *    "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4
 *    concrete then abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions); Fyfe et al. on
 *    concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): why a bond's price moves and selling a bond early (interest-rate
 * risk is not taught yet), mixing (IF2) and stock and bond mixes (IF9), current rates, preferred stock, high-yield and Treasury
 * types, real company names, long-run dollar totals, every old IF4 number, and the old challenge Q5 ("a
 * 60-year-old should shift to bonds"), which is advice-shaped (3.3).
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "stock" (never share or
 * equity), "lender" and "owner", "interest" once it is named (never coupon), "maturity date" once named
 * (shown as "End date" and "a set day" first), "grow" and "lose" (IF1's words, never swing or volatile),
 * "what it earned" (never profit), "the borrower" (never issuer).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/if4-story.ts (Deon is drawn INTO the garage and driveway frames at DEON_AT,
 * if4-places.ts). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if4';
const deckId = (screen: number) => `native:investing-fundamentals:4:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The printer, and each friend's half of it. */
const PRINTER_COST = 600;
const EACH = PRINTER_COST / 2; // 300: Sriyan's loan, and Sid's piece
/** Sriyan's loan: interest every six months for 2 years. */
const LOAN_YEARS = 2;
const PAY = 15;
const PAYMENTS = LOAN_YEARS * 2; // 4
const INTEREST_TOTAL = PAY * PAYMENTS; // 60
/** Sid's piece after a great or a slow year: IF1's own 120 and 80 for every 100, so the size is familiar. */
const PIECE_GREAT = (EACH * 120) / 100; // 360
const PIECE_SLOW = (EACH * 80) / 100; // 240
const DIVIDEND = 20;
/** Screen 6: the printer sells for less than the loan, so the lender is short too and the owner gets nothing. */
const SOLD_FOR = 200;
/** Screen 9: a city loan. 3 years of payments every six months. */
const CITY_LOAN = 400;
const CITY_PAY = 12;
const CITY_YEARS = 3;
const CITY_TOTAL = CITY_PAY * CITY_YEARS * 2; // 72, the answer
const CITY_ONCE_A_YEAR = CITY_PAY * CITY_YEARS; // 36, the slip of paying once a year
const CITY_WITH_LOAN = CITY_LOAN + CITY_TOTAL; // 472, the slip of adding the money lent back in
/** Screen 10: the printer sells for more than the loan this time, so the owner does get something. */
const SOLD_HIGH = 500;
const LEFT_FOR_OWNERS = SOLD_HIGH - EACH; // 200, the answer
const EVEN_SPLIT = SOLD_HIGH / 2; // 250, the "everyone splits it" slip
/** Challenge 3, the same rule with no story names. */
const C3_SALE = 900;
const C3_OWED = 600;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE STAGE (lesson-spec.md section 4). Sriyan, the lender, always on the LEFT facing right; Sid, the owner,
 * always on the RIGHT facing left; Deon, the company, drawn into the frame in the middle. Lending comes from
 * one side and owning from the other, so no hand-off ever crosses a body and both friends stay on stage
 * once they arrive.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..21, his hand the two columns at x 19..20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..71, his hand the two columns at x 59..60 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body and the
 * motion pin needs no allowance at all (it lists 0 deliberate contacts).
 */
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33); // a 5-wide note or piece
const SID_HAND6 = at(53, 33); // a 6-wide coin
/* Deon is frame art at (33, 22), 14x15, his hands on the table's two ends: money handed to him lands there. */
const DEON_L = at(28, 33);
const DEON_R = at(45, 33);
/** The printer, 12x8, on the bench or table in front of Deon. */
const PRINTER = at(35, 29);
/** Pixel Atlas: in the garage between the window and the lamp, outside in the open sky right of the roof. */
const ATLAS_IN = at(21, 6);
const ATLAS_OUT = at(62, 5);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/*
 * Labels live in two bands so a pill never sits on an actor: the floor (y 46, rows 46 to 53) and the sky
 * (y 13, rows 13 to 20), the sky one on toggles that put coins on the floor. Checked at 4x and 3x.
 */
const FLOOR_LABEL_Y = 46;
const SKY_LABEL_Y = 13;

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a problem
// comes before any word (concreteness fading). One made-up company carries every example after this (IES
// Rec. 4). Teal always means lending, orchid always means owning, gold always means money.
// "Many companies offer investors the opportunity to buy either stocks or bonds": SEC "Saving and Investing",
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// "Companies issue stock to get money for various things": investor.gov "Stocks",
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// "With a stock, you are purchasing a piece of ownership in a company. With a bond, you are loaning money to
// a company.": investor.gov "What is Risk?", https://www.investor.gov/introduction-investing/investing-basics/what-risk
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Moon Tees needs a printer',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Moon Tees needs a printer',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            caption: 'Deon runs Moon Tees, a T-shirt company in his garage. His printer just broke, and orders keep coming.',
            a11y: 'Deon at his workbench. His shirt printer puffs smoke and stops, and a stack of order boxes appears in front of the bench. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-old', PRINTER),
              // The smoke is an EFFECT (an empty still), so nothing is left once it has puffed.
              { actor: 'smoke', do: 'play', at: at(46, 22), atMs: 300, times: 2 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 600 },
              // Row 38, a pixel under the printer: a stamp swells 1.08, and at row 37 it touched the printer.
              { actor: 'orders', do: 'stamp', at: at(36, 38), atMs: 1400 },
            ],
          },
          {
            frame: 'garage',
            // "Let's say": IF1's own phrasing for a made-up number; a bare "Say" reads as an instruction.
            caption: `Let's say a new printer costs ${usd(PRINTER_COST)}. Deon can sell pieces of Moon Tees, or borrow the money.`,
            a11y: 'The broken printer fades to a dashed outline: the printer Deon needs. Atlas blinks at the empty spot.',
            cast: [
              still('atlas', ATLAS_IN),
              still('orders', at(36, 38)),
              still('printer-old', PRINTER),
              { actor: 'printer-old', do: 'ghost', ghostSprite: 'printer-ghost', atMs: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 800 },
            ],
          },
          {
            frame: 'driveway',
            caption: `His friend Sriyan lends Moon Tees ${usd(EACH)}. Moon Tees will pay it back later, plus extra.`,
            a11y: "Sriyan walks up the driveway to Deon's table with a gold coin. He hands it over, and Deon hands back a teal loan paper.",
            // IF1's own role word, recalled, not re-taught.
            labels: [{ id: 'sriyan', text: 'Lender', at: at(5, FLOOR_LABEL_Y), tone: 'ink' }],
            cast: [
              still('atlas', ATLAS_OUT),
              // The coin rides his hand on the walk: the same start, length, gait and offset as his walk, so
              // it is "carried" (and the coin's walk twin gives it his walk clock and 1px bob).
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'coin-a', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              { actor: 'coin-a', do: 'slide', at: DEON_L, atMs: 1300, ms: 450 },
              { actor: 'coin-a', do: 'exit', atMs: 1800 },
              { actor: 'note', do: 'slide', from: DEON_L, at: SRI_HAND, atMs: 2100, ms: 450 },
            ],
          },
          {
            frame: 'driveway',
            caption: `Then his friend Sid pays ${usd(EACH)} for a piece of Moon Tees. Now he owns part of it.`,
            a11y: 'Sid walks up from the other side with a gold coin. He hands it to Deon, and Deon hands back a purple card: a piece of Moon Tees.',
            labels: [
              { id: 'sriyan', text: 'Lender', at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'sid', text: 'Owner', at: at(53, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              // From the right, so his coin and his card never cross Sriyan or Deon's body.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'coin-b', do: 'enter', walk: true, from: at(OFF_R - 6, Y + 10), at: SID_HAND6, ms: 900 },
              { actor: 'coin-b', do: 'slide', at: DEON_R, atMs: 1300, ms: 450 },
              { actor: 'coin-b', do: 'exit', atMs: 1800 },
              { actor: 'piece', do: 'slide', from: DEON_R, at: SID_HAND5, atMs: 2100, ms: 450 },
            ],
          },
          {
            frame: 'garage',
            // Retrieval, not re-teaching: IF1's stock and bond in one line. "Works like" for BOTH: a piece of a
            // friend's company and a loan from a friend are the same deals as a stock and a bond, and one wording
            // for the two never leaves a learner asking why only one of them is the real thing.
            caption: "Deon buys the new printer. Sid's piece works like a stock, and Sriyan's loan works like a bond.",
            a11y: 'Back in the garage, a new printer lands on the bench and glints. Sriyan holds his teal paper, Sid his purple card. Atlas does a happy hop.',
            labels: [
              { id: 'sriyan', text: 'Lender', at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'sid', text: 'Owner', at: at(53, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_IN),
              still('orders', at(36, 38)),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              { actor: 'printer-new', do: 'stamp', at: PRINTER, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(44, 28), atMs: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, the company's side ───────────────────────────────────────────────── */
// IF1's own versus lend, turned to the company's side (this lesson's new angle). The wrong options are real
// beliefs: an owner gets repaid; both get repaid with extra.
// investor.gov "What is Risk?" (piece of ownership versus a loan); SEC "Saving and Investing" comparison table:
// with bonds "The company promises to return money plus interest".
// https://www.investor.gov/introduction-investing/investing-basics/what-risk
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: Moon Tees got ${usd(EACH)} from each friend. Which money does it have to pay back?`,
  options: ["Sriyan's, because it was a loan", "Sid's, because he bought a piece", 'Both, plus extra on top'],
  correct: 0,
  explanationCorrect: "Right. A loan gets paid back, plus extra. Sid bought a piece, so he's an owner, not a lender.",
  // "It never promised": the promise IS the reason, so the feedback gives the reason, not a bare rule.
  explanationWrong: "It's Sriyan's. He lent his money, so Moon Tees must pay it back. It never promised to pay back an owner like Sid.",
  explainWhenRight: true,
  // Both friends, empty-handed: the teal paper and the purple card would hint at the answer. No labels.
  scene: {
    artKey: ART,
    frame: 'garage',
    a11y: 'Sriyan and Sid stand on either side of Deon in the Moon Tees garage, the new printer on his bench.',
    cast: [still('sriyan', SRI), still('sid', SID), still('printer-new', PRINTER)],
  },
};

/* ── Screen 3: the lender's deal ─────────────────────────────────────────────────────────────── */
// Shown, then named, then used: the toggle shows the extra and the end day, the next two cards name them.
// Builds on IF1's "+$5 a year, then $100 back"; new here are the schedule, the set end day, and that the
// amount is agreed on day 1. The worked example ($15 x 4 = $60) is the one screen 9 fades into a problem.
// investor.gov "Bonds": the issuer "promises to pay you a specified rate of interest during the life of the bond
// and to repay the principal ... when it 'matures,' or comes due after a set period of time"; "Typically, bonds
// pay interest on a regular schedule, such as every six months"; the issuer "may be a government, municipality,
// or corporation"; "Inflation reduces purchasing power, which is a risk for investors receiving a fixed rate of
// interest." https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
// FINRA "Bonds": "The vast majority of bonds have a maturity date that's set when the bond is issued" (hence
// "With most bonds"). https://www.finra.org/investors/investing/investment-products/bonds
// TreasuryDirect: "The rate is fixed at auction. It does not vary over the life of the bond."
// https://www.treasurydirect.gov/marketable-securities/treasury-bonds/
/** The interest coins stack straight down on the driveway beside Sriyan (6x2 coins, bottom up), so none sweeps over another. */
const STACK = [at(27, 50), at(27, 48), at(27, 46), at(27, 44)];
const PAY_IDS = ['pay-1', 'pay-2', 'pay-3', 'pay-4'];
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Lending',
  title: "The lender's deal",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's loan",
        artKey: ART,
        // "Companies and governments": a bond borrower can be either (the "only companies sell bonds" myth).
        // "Many", not all: FINRA "Bonds" names zero-coupon and floating-rate bonds and bonds that never reach
        // maturity, and investor.gov "Bonds" names TIPS and called bonds, none of which follow this exact deal.
        footer: 'Example deal. Many real bonds from companies and governments work this way.',
        states: [
          {
            chip: 'The loan',
            frame: 'driveway',
            caption: `Sriyan lends Moon Tees money for ${String(LOAN_YEARS)} years. In return, Moon Tees makes him two promises.`,
            a11y: 'Sriyan hands Deon a gold coin, his 300 dollar loan, and Deon hands back a teal loan paper.',
            // A sky pill over Sriyan: the next state's coin stack owns the floor beside him.
            labels: [{ id: 'loan', text: `${usd(EACH)} loan`, at: at(5, SKY_LABEL_Y), tone: 'accent' }],
            cast: [
              still('sriyan', SRI),
              still('coin-a', SRI_HAND),
              { actor: 'coin-a', do: 'slide', at: DEON_L, ms: 450 },
              { actor: 'coin-a', do: 'exit', atMs: 500 },
              // An `enter`, not a slide: on a re-tap from "End date" the paper hides at once instead of
              // showing where it was, under the coin.
              { actor: 'note', do: 'enter', from: DEON_L, at: SRI_HAND, atMs: 850, ms: 450 },
            ],
          },
          {
            chip: 'Every 6 months',
            frame: 'driveway',
            // "The same extra for using his money": IF1's word for interest and why a lender gets it. It is
            // named on the next card. 4 x $15 is the worked example screen 9 fades.
            caption: `Promise 1: every six months, Moon Tees pays him the same extra for using his money. ${String(PAYMENTS)} payments, ${usd(INTEREST_TOTAL)} in all.`,
            a11y: 'Four small coins come from Deon one at a time and stack up on the ground beside Sriyan, 15 dollars each. Sriyan still holds his loan paper.',
            labels: [{ id: 'each', text: `${usd(PAY)} each`, at: at(35, FLOOR_LABEL_Y), tone: 'ink' }],
            cast: [
              still('sriyan', SRI),
              still('note', SRI_HAND),
              // 300ms in, so the $300 coin carried over from "End date" has faded before the first one moves.
              ...PAY_IDS.map((id, k): StoryCue => ({ actor: id, do: 'enter', from: at(29, 34), at: STACK[k], atMs: 300 + k * 450, ms: 400 })),
            ],
          },
          {
            chip: 'End date',
            frame: 'driveway',
            // "A set day": the idea before its name ("Maturity date" is the next term card).
            caption: `Promise 2: on a set day ${String(LOAN_YEARS)} years from now, Moon Tees pays back all the money Sriyan lent.`,
            a11y: 'Sriyan hands the loan paper back, and his gold coin comes back to him, landing on top of his four small coins.',
            labels: [{ id: 'loan', text: `${usd(EACH)} back`, at: at(5, SKY_LABEL_Y), tone: 'accent' }],
            cast: [
              still('sriyan', SRI),
              ...PAY_IDS.map((id, k) => still(id, STACK[k])),
              still('note', SRI_HAND),
              { actor: 'note', do: 'slide', at: DEON_L, ms: 450 },
              { actor: 'note', do: 'exit', atMs: 450 },
              // On top of the stack: his money back plus his interest, one pile.
              { actor: 'coin-a', do: 'slide', from: DEON_L, at: at(27, 38), atMs: 800, ms: 450 },
            ],
          },
        ],
      },
    },
    {
      // A RECALL, so an idea card: a term card always prints "New word" (cards.tsx TermCard), and interest is not
      // new. Lesson 1 named it in the Bond card's explain line (if1.ts, "is called interest") and lesson 3's story
      // beat 2 says what it is, "the extra paid for using your money" (native-lessons/if3.ts). New here: set on
      // day 1 (screen 3 shows it paid on a schedule).
      // Interest stays in screen 8's vocab review; native-lesson-pin asks no term card for a vocab word.
      // "With most bonds": FINRA, the vast majority have terms set at issue; some (inflation-protected ones,
      // on the avoid list) adjust, so the plain "the amount is set" would be untrue.
      kind: 'idea',
      title: 'Recall: interest',
      body: 'The extra a borrower pays you. With most bonds, the amount is set the day you lend.',
      scene: { archetype: 'income', accent: 'green', explain: "Maya's extra from Sunny Juice in lesson 1 was interest too.", story: { artKey: ART, still: 'interest' } },
    },
    {
      kind: 'term',
      term: 'Maturity date',
      // Defined without "mature": the "maturity means getting older" misconception would make that circular.
      plain: 'The set day a borrower must pay back all the money you lent. You usually know it from the start.',
      scene: { archetype: 'patience', accent: 'green', explain: 'It is the day the loan ends and the money comes back.', story: { artKey: ART, still: 'payback' } },
    },
    {
      kind: 'idea',
      // Spacing (IES Rec. 1): IF1's inflation, now joined to fixed interest. Its picture is IF1's ticket window,
      // kept on purpose as a memory cue (investor.gov "Bonds", inflation risk for a fixed rate of interest).
      title: 'Same dollars, rising prices',
      body: "Sriyan's interest is the same dollars every time. If prices rise, those dollars buy less.",
      scene: { archetype: 'leak', accent: 'green', explain: 'Lesson 1 showed this with movie tickets.', story: { artKey: ART, still: 'booth-coin' } },
    },
  ],
};

/* ── Screen 4: the owner's deal ──────────────────────────────────────────────────────────────── */
// The same shape as screen 3 on purpose, so the learner compares a promise (lending) with no promise (owning).
// Builds on IF1's "what it's worth can go up or down" and adds the two catches: a higher worth is cash only when
// sold, and a dividend is optional. The worth is a label that crossfades after the picture lands: no tile grows
// and no number counts, so nothing moves like a price (AGENTS.md).
// investor.gov "Stocks": "Capital appreciation, which occurs when a stock rises in price" and "Dividend payments,
// which come when the company distributes some of its earnings to stockholders"; growth stocks "rarely pay
// dividends". https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// SEC "Saving and Investing": "When you need your money back, you sell it, hoping someone else will pay you more
// for it." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// FINRA "Stocks": "The issuing company may pay dividends, but it doesn't have to."
// https://www.finra.org/investors/investing/investment-products/stocks
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Owning',
  title: "The owner's deal",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's piece",
        artKey: ART,
        footer: 'Example company and numbers.',
        states: [
          {
            chip: 'Great year',
            frame: 'driveway-busy',
            // "Someone might now pay Sid more": IF1 defined worth as what someone would pay for it.
            caption: 'A great year! Someone might now pay Sid more for his piece. But it only turns into cash if he sells it.',
            a11y: "Moon Tees on a busy night, string lights and a full rack of shirts. Sid's purple card glints, marked as worth 360 dollars.",
            labels: [{ id: 'worth', text: `Piece: ${usd(PIECE_GREAT)}`, at: at(40, SKY_LABEL_Y), tone: 'accent' }],
            cast: [still('sid', SID), still('piece', SID_HAND5), { actor: 'glint', do: 'play', at: at(55, 32), atMs: 200 }],
          },
          {
            chip: 'Cash for owners',
            frame: 'driveway-busy',
            // "Some of what it earned", never "profit" (a word lessons 1 to 3 never taught).
            caption: "Moon Tees may also pay its owners some of what it earned, in cash. It can choose to, but it doesn't have to.",
            a11y: 'Deon slides a small gold coin, 20 dollars, onto the ground in front of Sid. Sid still holds his purple card.',
            labels: [
              { id: 'worth', text: `Piece: ${usd(PIECE_GREAT)}`, at: at(40, SKY_LABEL_Y), tone: 'accent' },
              // x 55, not further right: at 3x a pill at 57 reached the right feather.
              { id: 'cash', text: `+${usd(DIVIDEND)}`, at: at(55, FLOOR_LABEL_Y), tone: 'ink' },
            ],
            // From Deon's right hand to the ground in front of Sid, never into Sid's body.
            cast: [still('sid', SID), still('piece', SID_HAND5), { actor: 'coin-div', do: 'slide', from: at(45, 34), at: at(49, 48), ms: 500 }],
          },
          {
            chip: 'Slow year',
            frame: 'driveway-slow',
            caption: "A slow year. Sid's piece is worth less now, and owners get no cash. Nobody promised Sid anything.",
            a11y: "The rack is nearly empty and the lamp burns low. Sid's purple card is marked as worth 240 dollars.",
            labels: [{ id: 'worth', text: `Piece: ${usd(PIECE_SLOW)}`, at: at(40, SKY_LABEL_Y), tone: 'warn' }],
            cast: [still('sid', SID), still('piece', SID_HAND5)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Dividend',
      // "May pay it, cut it or skip it": FINRA, "may pay dividends, but it doesn't have to". The VoiceOver line
      // keeps to what investor.gov says ("rarely"), not "many companies pay none".
      plain: 'Cash a company pays its owners from what it earned. The company may pay it, cut it or skip it.',
      scene: { archetype: 'split', accent: 'green', explain: 'Some companies rarely pay one at all.', story: { artKey: ART, still: 'dividend' } },
    },
  ],
};

/* ── Screen 5: quick check, compare the two payments ─────────────────────────────────────────── */
// Compare rung: screen 3's interest and screen 4's dividend in one decision, a promise versus a choice. The
// wrong options are the "dividends and interest are the same" misconception in both directions. It replaces
// a "best year" check that was IF1's screen 6 again.
// FINRA "Stocks", https://www.finra.org/investors/investing/investment-products/stocks
// investor.gov "Bonds", https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
const s5: NativeChoiceStep = {
  type: 'microCheck',
  // "Allowed to stop", not "skip": the Dividend card one screen earlier says "skip it", so "skip" here would
  // point at the answer by word match instead of making the learner think about which payment was promised.
  question: 'Moon Tees has a slow year and is low on cash. Which payment is it allowed to stop?',
  options: ['The dividend', 'The interest', 'Both', 'Neither'],
  correct: 0,
  explanationCorrect: "Right. A dividend is never promised. Sriyan's interest was promised the day he lent, in good years and slow ones.",
  explanationWrong: "Only the dividend. It's never promised, but Moon Tees promised Sriyan his interest the day he lent.",
  explainWhenRight: true,
  // The slow night the question names, both friends holding what they got. No labels, no coin: either would hint.
  scene: {
    artKey: ART,
    frame: 'driveway-slow',
    a11y: 'A slow night at Moon Tees, the rack nearly empty. Sriyan holds his teal loan paper and Sid his purple card.',
    cast: [still('sriyan', SRI), still('note', SRI_HAND), still('sid', SID), still('piece', SID_HAND5)],
  },
};

/* ── Screen 6: who gets paid first ───────────────────────────────────────────────────────────── */
// Cause, then effect: the toggle shows the order of payment, the idea card says what that order means for risk
// (it sets up screen 11's "why", IES Rec. 7). A bond can lose too: Sriyan gets back $200 of his $300, with no
// market data needed. Builds on IF1's "it might not pay her back" and "could even drop to $0", and IF2's risk.
// investor.gov "Stocks": "If a company goes bankrupt and its assets are liquidated, common stockholders are the
// last in line to share in the proceeds"; "The company's bondholders will be paid first ... you get whatever is
// left, which may be nothing." https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// investor.gov "Bonds": the issuer "may fail to timely make interest or principal payments and thus default".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
// investor.gov "What is Risk?": "Returns from both of these investments require that that the company stays in
// business." (the doubled "that" is the SEC's own). https://www.investor.gov/introduction-investing/investing-basics/what-risk
// Beginners' Guide: "Bonds are generally less volatile than stocks but offer more modest returns."
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
/** Where the sale money lands: on the ground in front of Sriyan, clear of his paper's corner. */
const SRI_FEET = at(24, 47);
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Going broke',
  title: 'Who gets paid first',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'If Moon Tees goes broke',
        artKey: ART,
        // The footer separates the made-up numbers from the real rule.
        footer: 'Example company and numbers. The order is real: lenders are paid before owners.',
        states: [
          {
            chip: 'It closes',
            frame: 'driveway-closed',
            // "So Deon sells the printer": the "so" says why he sells; no "a year later" (than what?).
            caption: "Let's say sales stop. Moon Tees runs out of money and shuts down, so Deon sells the printer.",
            a11y: "The garage door is down and the lamp is out. The printer on the table fades away, and a gold coin appears in Deon's hand.",
            labels: [{ id: 'sold', text: `Sold: ${usd(SOLD_FOR)}`, at: at(24, SKY_LABEL_Y), tone: 'ink' }],
            cast: [
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              still('printer-new', PRINTER),
              { actor: 'printer-new', do: 'exit', atMs: 300 },
              // An `enter`, so on a re-tap from a later chip the coin hides at once rather than sliding back.
              { actor: 'coin-c', do: 'enter', from: at(28, 32), at: DEON_L, atMs: 700, ms: 300 },
            ],
          },
          {
            chip: 'Lenders first',
            frame: 'driveway-closed',
            caption: `Lenders get paid first, so it all goes to Sriyan. He still gets back less than the ${usd(EACH)} he lent.`,
            a11y: 'The gold coin slides from Deon to the ground in front of Sriyan. Sid waits and gets nothing.',
            labels: [{ id: 'sriyan', text: `Gets ${usd(SOLD_FOR)}`, at: at(5, SKY_LABEL_Y), tone: 'ink' }],
            // Nothing ever travels toward Sid, so no coin crosses a body.
            cast: [
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              { actor: 'coin-c', do: 'slide', from: DEON_L, at: SRI_FEET, ms: 500 },
            ],
          },
          {
            chip: 'Owners last',
            frame: 'driveway-closed',
            caption: "Owners get whatever is left. Nothing is left, so Sid's piece is now worth nothing.",
            a11y: "Sid's purple card fades to a dashed outline. Sriyan's coin lies at his feet, 200 dollars, and Sid gets 0 dollars.",
            labels: [
              { id: 'sriyan', text: `Gets ${usd(SOLD_FOR)}`, at: at(5, SKY_LABEL_Y), tone: 'ink' },
              { id: 'sid', text: 'Gets $0', at: at(50, SKY_LABEL_Y), tone: 'warn' },
            ],
            cast: [
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              still('coin-c', SRI_FEET),
              { actor: 'piece', do: 'ghost', ghostSprite: 'piece-ghost', atMs: 200 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Who takes the bigger risk?',
      // "Gain and lose less", IF1's words: the lesson never says a bond has a price that "goes up and down".
      body: 'Owners. Lenders are promised payments and paid first, so they usually gain and lose less.',
      scene: { archetype: 'sequence', accent: 'green', explain: 'Owners are promised nothing, so they can gain more, or lose more.', story: { artKey: ART, still: 'paid-first' } },
    },
  ],
};

/* ── Screen 7: three places for money (pixel Atlas presents) ─────────────────────────────────── */
// Schema building (CESE): IF1's insured savings, this lesson's bonds and IF1's stocks join into one ordered
// picture. It is a RECALL: lesson 2 already showed this order (insured savings don't drop, then bonds, a mix
// and stocks in real years, native-lessons/if2.ts), so the first caption says so. Arrow sizes are ORDINAL (least,
// middle, most), never amounts, and no figure is drawn. The bank has an up arrow and NO down arrow: lessons 1
// and 2 taught that insured savings don't drop (IF1 screen 8, FDIC; IF2 beat 3, "Money in an insured bank doesn't drop like that"). This
// toggle hides the floating Atlas, so pixel Atlas glides along the sky band as the one mascot on screen.
// Beginners' Guide: cash is "the safest" with "the lowest return of the three major asset categories" (a long-run
// average, hence "Over long periods" on every state: NYU Stern has 3-month bills at +2.09% in 2022, when 10-year
// bonds were -17.83% and the S&P 500 -18.04%); "Bonds are generally less volatile than stocks but offer more modest returns"; "Stocks
// have historically had the greatest risk and highest returns among the three major asset categories."
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
// THE ONE REAL STATISTIC in the lesson, "about 1 of every 4 years": NYU Stern (Damodaran) histretSP, the S&P 500
// including dividends negative in 26 of 98 years, 1928 to 2025, which is IF2's own count and its words ("big US
// stocks"). https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
// The SEC's undated "about one out of every three years" (investor.gov "Stocks") was dropped: the full history
// does not support it, and lesson 2 showed this learner 1 in 4. It is not a $ or % figure, so native-lesson-pin
// cannot see it: reviewed by hand. "Over long periods" pairs with "The past is not a promise" (investor.gov
// "Stocks": long holders, "say 15 years", "generally have been rewarded").
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
const ITEMS = { bank: at(6, 24), bond: at(30, 24), stock: at(54, 24) };
const ARROWS: Record<string, ScenePoint> = {
  'up-s': at(17, 28),
  'up-m': at(41, 27),
  'down-m': at(41, 32),
  'up-l': at(65, 24),
  'down-l': at(65, 31),
};
/** The three names on the bench front; the one being described is the accent. */
const shelfLabels = (lit: 'bank' | 'bond' | 'stock') => [
  { id: 'bank', text: 'Savings', at: at(5, FLOOR_LABEL_Y), tone: lit === 'bank' ? ('accent' as const) : ('ink' as const) },
  { id: 'bond', text: 'Bonds', at: at(31, FLOOR_LABEL_Y), tone: lit === 'bond' ? ('accent' as const) : ('ink' as const) },
  { id: 'stock', text: 'Stocks', at: at(53, FLOOR_LABEL_Y), tone: lit === 'stock' ? ('accent' as const) : ('ink' as const) },
];
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The order',
  title: 'Three places for money',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Savings, bonds and stocks',
        artKey: ART,
        footer: 'Sources: SEC (investor.gov) and NYU Stern, 1928 to 2025. The past is not a promise.',
        // Cumulative: each chip lights one more item, so the last state is the whole order. A lit item and its
        // dim twin are ONE actor with a `ghost`, never two actors swapping at one spot.
        states: [
          {
            chip: 'Savings',
            frame: 'bench',
            // "Lesson 2 put these in order": a recall, not a new idea. "Insured savings" and "don't drop": IF1
            // screen 8 (FDIC) and IF2's own words. "Over long periods", as the Stocks state says it: the Beginners'
            // Guide's "lowest return" is a long-run average, and a bare "usually grows" reads as most single years,
            // which is false. NYU Stern histretSP, 1928 to 2025: 3-month bills (the cash stand-in) were the lowest
            // of bills, 10-year bonds and the S&P 500 in only 39 of 98 years, but in 57 of 79 twenty-year windows.
            caption: "Lesson 2 put these in order. Over long periods, insured savings have grown the least, but they don't drop.",
            a11y: 'On the bench, a small bank with the smallest up arrow and no down arrow. A loan paper and a purple card wait, dimmed. Atlas floats over the bank.',
            labels: shelfLabels('bank'),
            cast: [
              { actor: 'atlas', do: 'slide', at: at(6, 8) },
              { actor: 'bank-mini', do: 'stamp', at: ITEMS.bank },
              { actor: 'up-s', do: 'stamp', at: ARROWS['up-s'], atMs: 400 },
              still('note-big', ITEMS.bond),
              { actor: 'note-big', do: 'ghost', instant: true, ghostSprite: 'note-big-dim' },
              still('piece-big', ITEMS.stock),
              { actor: 'piece-big', do: 'ghost', instant: true, ghostSprite: 'piece-big-dim' },
            ],
          },
          {
            chip: 'Bonds',
            frame: 'bench',
            // Two review fixes in one 110-char caption: "Over long periods" (10-year bonds beat bills in only 56 of
            // 98 single years, but in 57 of 79 twenty-year windows; NYU Stern, above) and a reason from THIS lesson,
            // screen 6's paid-first order, so the order is explained, not lesson 2 again. "Helps": being paid first
            // is one reason, not the only one. Stocks beat bonds in 78 of 79 windows, and in all 26 losing stock
            // years bonds did better, so both halves hold. "Grew", not "have grown": the scope and the reason
            // together only fit the budget this way.
            caption: 'Over long periods, bonds grew more than savings, less than stocks. Being paid first helps them lose less.',
            a11y: "The loan paper lights up with medium up and down arrows, bigger than the bank's. Atlas floats over it.",
            labels: shelfLabels('bond'),
            cast: [
              { actor: 'atlas', do: 'slide', at: at(29, 8) },
              still('bank-mini', ITEMS.bank),
              still('up-s', ARROWS['up-s']),
              still('note-big', ITEMS.bond),
              { actor: 'up-m', do: 'stamp', at: ARROWS['up-m'], atMs: 400 },
              { actor: 'down-m', do: 'stamp', at: ARROWS['down-m'], atMs: 400 },
              still('piece-big', ITEMS.stock),
              { actor: 'piece-big', do: 'ghost', instant: true, ghostSprite: 'piece-big-dim' },
            ],
          },
          {
            chip: 'Stocks',
            frame: 'bench',
            // "Big US stocks": IF2's own words for the same group, so one phrase stands for one idea. "About 1 of
            // every 4 years": NYU Stern, 26 of 98 years (above), lesson 2's own number. "Lost money in", a record
            // of the past (the footer says the past is not a promise). 25 words with the title, the cap.
            caption: 'Over long periods, stocks have grown the most. But big US stocks lost money in about 1 of every 4 years.',
            a11y: 'The purple card lights up with the biggest up and down arrows. All three sit in a row, smallest arrows to biggest. Atlas floats over the card.',
            labels: shelfLabels('stock'),
            cast: [
              { actor: 'atlas', do: 'slide', at: at(53, 8) },
              still('bank-mini', ITEMS.bank),
              still('up-s', ARROWS['up-s']),
              still('note-big', ITEMS.bond),
              still('up-m', ARROWS['up-m']),
              still('down-m', ARROWS['down-m']),
              still('piece-big', ITEMS.stock),
              { actor: 'up-l', do: 'stamp', at: ARROWS['up-l'], atMs: 400 },
              { actor: 'down-l', do: 'stamp', at: ARROWS['down-l'], atMs: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // The lesson's one trade in a sentence, and nobody in it is right (CONSTITUTION 3.3: no "should", no "safe").
      body: 'A lender gets a promise and is paid first. An owner gets no promise, but can gain more.',
      scene: { archetype: 'tradeoff', accent: 'green', story: { artKey: ART, still: 'three' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all three words were shown in a picture and named in Learn, and the definitions
// say what the Learn cards say, so there is one meaning, not two (Interest's Learn card is a "Recall: interest"
// idea card with the same two facts; the definition adds "for using your money", lesson 3's words). Every `ask` is a NEW
// situation (Deon lends his town money; a shop shares cash) with no term word in it, so the quiz tests the
// idea, not a keyword match.
// Stock and bond are IF1's words, recalled in the story, not re-taught here.
// investor.gov "Bonds", https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
// FINRA "Bonds", https://www.finra.org/investors/investing/investment-products/bonds
// investor.gov "Stocks", https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// FINRA "Stocks", https://www.finra.org/investors/investing/investment-products/stocks
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Interest',
      definition: 'The extra a borrower pays you for using your money. With most bonds, the amount is set the day you lend.',
      example: `Example: Moon Tees paid Sriyan ${usd(PAY)} every six months for his loan.`,
      sentence: 'A lender earns it for letting someone else use their money.',
      ask: 'Which word fits? The town pays Deon a little extra every six months for using the money he lent it.',
    },
    {
      term: 'Maturity date',
      definition: 'The set day a borrower must pay back all the money you lent. You usually know it from the start.',
      // "Must pay", not "paid": screen 6 is a what-if in which Moon Tees goes broke, so the payback stays a
      // promise, as screen 3 told it ("on a set day 2 years from now").
      example: `Example: Moon Tees must pay Sriyan back all ${usd(EACH)} on a set day, ${String(LOAN_YEARS)} years after his loan.`,
      sentence: 'On that day the loan ends and the money comes back.',
      ask: 'Which word fits? The day the town must hand back every dollar Deon lent it.',
    },
    {
      term: 'Dividend',
      definition: 'Cash a company pays its owners from what it earned. The company may pay it, cut it or skip it.',
      example: `Example: after a great year, Moon Tees paid Sid ${usd(DIVIDEND)} in cash.`,
      sentence: 'The company chooses whether to pay it. Nobody promises it.',
      ask: 'Which word fits? A shop had a great year, so it sent each of its owners some cash.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers
// starts "Example:" (CONSTITUTION 3.1), as IF1 did.

// Compute rung: screen 3's worked example ($15 x 4 = $60) faded into a problem, with a new borrower (a city,
// which IF1 said can borrow) and new numbers, so copying $60 is not possible. Each wrong option is a real slip:
// once a year, one payment, the money lent added back in.
// investor.gov "Bonds": cities borrow for "schools, highways, hospitals, and other projects"; interest "such as
// every six months". https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid lends his city ${usd(CITY_LOAN)} to build a school. It pays him ${usd(CITY_PAY)} every six months for ${String(CITY_YEARS)} years. What's his total interest?`,
  options: [usd(CITY_TOTAL), usd(CITY_ONCE_A_YEAR), usd(CITY_PAY), usd(CITY_WITH_LOAN)],
  correct: 0,
  explanation: `${String(CITY_YEARS)} years is ${String(CITY_YEARS * 2)} payments of ${usd(CITY_PAY)}, which is ${usd(CITY_TOTAL)}. The ${usd(CITY_LOAN)} he gets back on the maturity date is his own money, not interest.`,
  explainWhenRight: true,
  // The school his loan builds, Sid holding a loan paper. No labels: a figure would hint at the count.
  scene: {
    artKey: ART,
    frame: 'school',
    a11y: 'Sid holds a teal loan paper in front of a half-built school with scaffolding and a city flag, under the moon.',
    cast: [still('sid', SID), still('note', SID_HAND5)],
  },
};

// Combine rung: screen 6's order of payment, with the numbers changed so the owner does get something. "$0" is
// now the trap for a learner who memorised screen 6 instead of the rule; $250 is "everyone splits it", $500 is
// "owners get it all". "Had shut down" in the words, not only the picture: a company still open may keep its
// cash (screen 4: owners get cash only if it chooses), which would make "$0" defensible. "In all": every owner
// together, not Sid alone. investor.gov "Stocks", https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: what if Moon Tees had shut down and sold its printer for ${usd(SOLD_HIGH)}? It owes Sriyan ${usd(EACH)}. What do owners like Sid get in all?`,
  options: [usd(LEFT_FOR_OWNERS), '$0', usd(EVEN_SPLIT), usd(SOLD_HIGH)],
  correct: 0,
  explanation: `Lenders get paid first, so Sriyan gets his ${usd(EACH)}. Owners get what's left: ${usd(SOLD_HIGH)} minus ${usd(EACH)} is ${usd(LEFT_FOR_OWNERS)}.`,
  explainWhenRight: true,
  // Moon Tees shut, the printer still on the table for sale, both friends waiting. No coin and no labels.
  scene: {
    artKey: ART,
    frame: 'driveway-closed',
    a11y: 'Moon Tees is shut. Deon stands at his table with the printer for sale, Sriyan on one side and Sid on the other.',
    cast: [still('sriyan', SRI), still('note', SRI_HAND), still('sid', SID), still('piece', SID_HAND5), still('printer-new', PRINTER)],
  },
};

// Deep explanatory question (IES Rec. 7): it needs screens 3, 5 and 6 together. The correct option paraphrases
// the screen 6 idea card rather than copying it, so it cannot be matched by keyword, and it is not the unique
// longest (option 2 is as long). Each distractor is a facts.json misconception: interest tied to what the
// company earns; a loan that cannot lose.
// Beginners' Guide, https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
// investor.gov "Stocks" and "Bonds" (above).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Why do lenders usually gain and lose less than owners?',
  options: ["Their payments are set, and they're paid before owners", 'Their interest goes up whenever the company earns more', 'A loan can never lose any money'],
  correct: 0,
  explanation: "A lender is promised set payments and is paid before owners, while an owner's piece rises and falls with the company.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'garage',
    a11y: 'In the garage, Sriyan holds his teal loan paper and Sid his purple card, with Deon at the new printer between them.',
    cast: [still('sriyan', SRI), still('note', SRI_HAND), still('sid', SID), still('piece', SID_HAND5), still('printer-new', PRINTER)],
  },
};

// Whole-lesson retrieval: statements from screen 3 (with IF1's inflation), screen 4 (twice) and screen 6,
// balanced 2 true and 2 false, each explaining itself. Statement 1 names Sriyan's own fixed loan, so it is
// exactly false (some bonds DO adjust for prices, and those are on the avoid list).
// investor.gov "Bonds" (inflation; default); SEC "Saving and Investing" (sell to get cash); FINRA "Stocks"
// (dividends): the URLs above.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'three', a11y: 'Sriyan and Sid stand on either side of Deon at the Moon Tees table, under the moon.' },
  statements: [
    { s: "Sriyan's interest goes up when prices go up.", a: false, explanation: 'It was set the day he lent. When prices rise, the same interest buys less.' },
    // Sid's gain, named in story words: screen 4's dividend is cash from a stock with no sale, so a bare "only
    // turns into cash once you sell" read as false to a learner who just saw Sid's $20, and "higher worth" was
    // too abstract to carry the difference. The reason still says a dividend is a different thing. "That gain",
    // not "that extra": in this lesson "the extra" is interest (screen 3, the Recall card), and "gain" is its word
    // for what an owner can make (screen 6, the takeaway, challenge 2).
    {
      s: "Sid's piece is worth more after a great year. He only gets that gain as cash if he sells his piece.",
      a: true,
      explanation: 'Until someone pays that higher price, it is not cash, and it can drop again. A dividend is different: cash the company chooses to pay.',
    },
    { s: 'A company has to pay dividends to its owners.', a: false, explanation: 'A company may pay a dividend, cut it or skip it. Owners are promised nothing.' },
    // "In the going-broke example": screen 6 was a what-if, so it never "really happened" to Sriyan.
    { s: 'A bond can lose money too.', a: true, explanation: 'If the borrower runs out of money, a lender may get back less than they lent, like Sriyan in the going-broke example.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF5 to IF8 warmup recall ───── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are facts.json misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    // "Borrowing it (a bond)" from the company's side, the pattern IF1 challenge 2 used ("Selling bonds" from the
    // company's side was never taught).
    question: 'A company needs money for a new machine. Which way means it must pay the money back later?',
    options: ['Borrowing it (a bond)', 'Selling pieces of itself (stock)', 'Both ways, plus extra on top', 'Neither way, the money is a gift'],
    correct: 0,
    // "Never promises", not "are not paid back": screen 10 and challenge 3 show owners getting money when a
    // company closes, so the true point is the missing promise (screen 2's own reason).
    explanation: 'A bond is a loan the company must pay back, plus interest. People who buy stock become owners, and the company never promises to pay owners back.',
  },
  {
    // "If the company does really well, my bond pays more": the misconception screen 3 and screen 11 answer.
    question: "Example: a company's bond pays $25 every six months. Then the company has its best year ever. What does the bond pay now?",
    options: ['Still $25 every six months', 'More, because sales went up', 'Part of what it earned, like owners get', 'Nothing until the bond ends'],
    correct: 0,
    // The warmups recall this out of context, so the reason holds for EVERY bond: floating-rate and zero-coupon
    // bonds exist (FINRA "Bonds"), but none pays more because the company earned more. "With most bonds" keeps
    // the set-on-day-1 fact as true as the Recall card says it. The question stays: "a set $25" would hint.
    explanation: "A bond's interest doesn't grow when the company earns more. With most bonds, it is set when the money is lent. Owners can gain in a great year, but lenders get the same.",
  },
  {
    // Screen 10's rule on new numbers: the sale minus what is owed. $900 is "owners get it all", $450 the even split.
    question: `Example: a company shuts down and sells everything for ${usd(C3_SALE)}. It owes its lenders ${usd(C3_OWED)}. What do its stock owners get in all?`,
    options: [usd(C3_SALE - C3_OWED), usd(C3_SALE), usd(C3_SALE / 2), '$0'],
    correct: 0,
    explanation: `Lenders are paid their ${usd(C3_OWED)} first, so owners get what's left: ${usd(C3_SALE)} minus ${usd(C3_OWED)} is ${usd(C3_SALE - C3_OWED)}.`,
  },
  {
    // Screen 7's order, with the SEC's past-performance caveat in the reason.
    question: 'Compared with bonds, how have stocks usually done over long periods?',
    options: ['Grown more, but lost more in bad years', 'Grown more, and never lost money', 'Grown less, and lost more in bad years too', 'About the same as bonds every year'],
    correct: 0,
    explanation: 'In the past, stocks grew the most and also lost the most in bad years. Bonds grew less and lost less. The past is not a promise.',
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: 'Which is true about dividends?',
    options: ['A company can pay, cut or skip them', 'Every company must pay them each year', "They're the interest paid to lenders", "They're set the day you buy a stock"],
    correct: 0,
    explanation: 'A dividend is cash a company pays its owners from what it earned, and the company chooses whether to pay it, cut it or skip it.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is
 * a made-up example on a screen tagged "Example". NYU Stern's "about 1 of every 4 years" (screen 7, 26 of 98
 * years 1928 to 2025, lesson 2's own number) is the one real statistic, and it is not a $ or % figure, so it is
 * cited above and reviewed by hand.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(PRINTER_COST),
    usd(EACH),
    usd(PAY),
    usd(INTEREST_TOTAL),
    usd(PIECE_GREAT),
    usd(DIVIDEND),
    usd(PIECE_SLOW),
    usd(SOLD_FOR),
    '$0',
    usd(CITY_LOAN),
    usd(CITY_PAY),
    usd(CITY_TOTAL),
    usd(CITY_ONCE_A_YEAR),
    usd(CITY_WITH_LOAN),
    usd(SOLD_HIGH),
    usd(EVEN_SPLIT),
    '$25',
    usd(C3_SALE),
    usd(C3_SALE / 2),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:4',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '2610ac9d', title: 'Own a Piece, or Lend the Money?', reviewedAt: '2026-12-23' },
  num: 4,
  title: 'Own a Piece, or Lend the Money?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

/**
 * Investing Fundamentals lesson 22, "Investment Research & Due Diligence", rewritten for the phone
 * ("The Glow Boards pitch").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 21 as the app now teaches them, in plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do
 * with money and nobody in the story decides (3.3); no em or en dashes (section 4). Build spec:
 * scratchpad factory/if22/lesson-spec.md (2026-10-17), ported from its data file factory/if22/work/
 * lesson.mjs, whose strings and coordinates passed the pins against the real art.
 *
 * THE NEW ANGLE. IF4 taught the two deals from the company's side (Sriyan lent Moon Tees $300, Sid bought
 * a piece). Here a NEW made-up company, Glow Boards (light-up skateboards), pitches loudly for the same
 * $600, and the same two roles come back with question marks: Sriyan could lend, Sid could buy a piece.
 * Before anyone decides, they check. Deon (who bought a hot stock without checking in IF19) says to check
 * the facts, Glow Boards shows its numbers when asked, and Atlas lays out FINRA's own starting questions as
 * three checks. Every later Learn screen returns to that pitch: the numbers become coin piles (check 2),
 * the stall gets its stack of loans beside Moon Tees' one printer loan (check 3), and the poster's three
 * slogans become the red flags. Nobody decides: the last picture shows both friends still holding their
 * dashed paper and card.
 *
 * NEW WORDS, each shown in a picture, then named on a card, then used: due diligence, loss, debt, 10-K,
 * red flag. Named on Learn cards without a vocab entry: sales (visible for the first time) and the SEC
 * (defined the first time it is named). RECALLED, never re-taught: profit (IF13's Profit card, "The money
 * a company keeps after paying its costs"); the lender and the owner, the printer loan, interest and
 * "lenders are paid first if it goes broke" (IF4); a lender may not be paid back (IF1); what can grow more
 * can also drop more (IF2); owning many companies (IF5); a chart shows the past (IF11); a whole-market
 * drop (IF16); Deon and the bragging crowd (IF19).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. Every
 * quote is a verified substring of the fetched page (factory/if22/facts.json, verbatimVerified):
 *  - FINRA, "Stock Investing and Due Diligence": "Gathering the information necessary to make an informed
 *    decision about an investment is a process commonly known as due diligence."
 *    https://www.finra.org/investors/insights/stock-investing-due-diligence
 *  - FINRA, "Evaluating Stocks": "How does the company make money? Are its products or services in demand,
 *    and why? ... How much debt does the company have?"; posts "might not disclose if the publisher or
 *    promoter of that research has a financial stake"; evaluate a stock "as part of your overall portfolio".
 *    https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks
 *  - SEC, "Beginners' Guide to Financial Statements": "the total amount of money brought in from sales ...
 *    often referred to as gross revenues or sales"; "the costs and expenses associated with earning that
 *    revenue"; "Did the company make a profit or did it lose money?"; "Liabilities are amounts of money that
 *    a company owes to others ... like money borrowed from a bank to launch a new product".
 *    https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
 *  - FINRA, "Using Financial Statements to Evaluate Investment Opportunities": "even a profitable company
 *    can run into liquidity problems if it doesn't generate enough cash to pay its bills."
 *    https://www.finra.org/investors/insights/financial-statements-investment-opportunities
 *  - SEC, "Saving and Investing": "If the company goes bankrupt, your money may be lost. But if there is
 *    any money left, you will be paid before stockholders."; the risk of "losing a portion or all of your
 *    initial investment if the company does poorly or the stock market drops in value."
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - investor.gov, "Bonds": "The issuer may fail to timely make interest or principal payments".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
 *  - SEC, "Mission": "protecting investors". https://www.sec.gov/about/mission
 *  - investor.gov glossary, "Form 10-K": companies "must submit annual reports on Form 10-K".
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/form-10-k
 *  - investor.gov, "How to Read a 10-K": "'Business' describes the company's main products and services.
 *    This is a good place to start to understand the company."; Risk Factors, generally in order of
 *    importance; the company's financial report.
 *    https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k
 *  - SEC Investor Bulletin, "How to Read a 10-K": "The company writes the 10-K and files it with the SEC.
 *    Laws and regulations prohibit companies from making materially false or misleading statements";
 *    "An independent accountant audits the company's financial statements."; "Most U.S. public companies
 *    are required to produce a 10-K each year"; "The SEC neither writes the 10-K nor vouches for its
 *    accuracy." https://www.sec.gov/files/reada10k.pdf
 *  - investor.gov, "Using EDGAR to Research Investments": "free public access to corporate information".
 *    https://www.investor.gov/introduction-investing/getting-started/researching-investments/using-edgar-research-investments
 *  - investor.gov, "Public Companies": "Investing in these companies is riskier as there can be little
 *    public information to allow investors to make an informed investment decision."
 *    https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/public-companies
 *  - investor.gov, "Five Questions to Ask Before You Invest": "Never invest in something you don't
 *    understand"; "The potential for greater returns comes with greater risk."; frauds "pitched as high
 *    return opportunities with little or no risk."
 *    https://www.investor.gov/introduction-investing/getting-started/five-questions-ask-you-invest
 *  - investor.gov, "Red Flags of Investment Fraud Checklist": "'Risk-free' investment opportunities",
 *    "'Everyone is buying it' pitches", "Pressure to invest right now".
 *    https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud/red-flags-investment-fraud-checklist
 *  - investor.gov, "Microcap Fraud": "Be wary if the company's stock seems to be more heavily promoted than
 *    its products or services." https://www.investor.gov/additional-resources/spotlight/microcap-fraud
 *  - investor.gov, "Researching Investments": due diligence, and an unregistered company as a red flag.
 *    https://www.investor.gov/introduction-investing/getting-started/researching-investments
 *  - SEC, "Analyzing Analyst Recommendations": investors "should not rely solely on an analyst's
 *    recommendation when deciding whether to buy, hold, or sell a stock"; "potential conflicts of interest".
 *    https://www.sec.gov/investor/pubs/analysts.htm
 *  - FINRA, "Following the Crowd: Investing and Social Media": "don't rely solely on social media for your
 *    investment advice." https://www.finra.org/investors/insights/following-crowd-investing-and-social-media
 *  - Design: CESE 2017 (worked examples, about four chunks); IES practice guide "Organizing Instruction and
 *    Study" (Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5 quizzing, Rec. 7
 *    deep questions); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * REVIEW ROUND (2026-10-17, the port): a 13 year old's read of the phone view moved these strings off the
 * spec, each for the reason beside it: the money pages chip says "its sales and costs" (one word per idea;
 * "what it made" also reads as the boards it made); the posts card says "gain", not "profit", for what a
 * poster may get, as screen 10's reason does (in this lesson profit is the company's sales minus costs);
 * challenge 3's answer carries the condition "if it goes broke", as screen 5 and IF4 teach the order.
 *
 * FIX ROUND (2026-10-17, a second 13 year old read plus a fact check): check 2 says "make a profit", never
 * "earn more than it spends" (IF13 taught "earned" as profit); the Red flag definition names the poster's
 * three chips (a no-risk promise, "everyone's buying", a push to buy now) and the missing-numbers flag moves
 * to its explain line; the yearly report is tied to selling stock to the public, never to company size; the
 * outside accountant checks the money pages, never "its numbers" (the rest of a 10-K is unaudited); the
 * ratings card became a posts card (ratings were in no picture or question); Moon Tees "can likely" pay
 * Sriyan back (FINRA: even a profitable company can fail to pay its bills); Loss is narrowed "For a
 * company:" (IF18 already used it for an investment); screen 12 asks about a new loan, so "Both the same"
 * is no longer defensible.
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): every ratio (P/E, ROE, debt-to-equity, P/S, PEG, EPS, margins,
 * FCF yield), named cash-flow terms, the four-pillars frame and "moat", Enron and every real company or real
 * company figure, the 10-Q, 8-K, S-1, MD&A, GAAP and audit opinions, analyst conflicts through investment
 * banking, any "good number" benchmark (FINRA: ratio averages vary a lot by industry), any line that says
 * what to do with money, and the FINRA Foundation's 60% social media figure (it would be the one real
 * number and teaches nothing the checks need).
 *
 * ONE WORD PER IDEA: "sales" (never revenue, except one VoiceOver line that says reports call it that),
 * "costs", "profit" and "loss" (never earnings or bottom line), "owes" and "debt" (never liabilities), "the
 * yearly report" named once as "10-K", "checking" once due diligence is named, "red flag" named as a warning
 * sign, and IF4's "stock", "piece", "lender" and "owner" (never share or shareholder).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/if22-story.ts: the seller is drawn INTO the skatepark frame at SELLER_AT (33, 22)
 * (if22-places.ts) and Deon into IF4's garage at DEON_AT, both figures no character or label may touch.
 * Columns 0 to 4 and 75 to 79, rows 0 to 4 and 55 to 59 are the 5 px feather: nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if22';
const deckId = (screen: number) => `native:investing-fundamentals:22:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every
 * label, caption, VoiceOver line and answer that states a sum is computed from these, so a changed number
 * can never leave a total that no longer adds up, or a VoiceOver line that disagrees with its label.
 */
/** Glow Boards wants $600 (beat 2): the same sum Moon Tees needed for its printer in IF4, a quiet echo. */
const ASK = 600;
/*
 * The worked example (screen 3) and its faded step (screen 4). Three-digit amounts on purpose: two floor
 * labels must sit side by side between the feathers. Sales grow every year (500, 700, 800) while the result
 * goes +100, -200, -300: the "growing sales means a healthier company" misconception, made exact.
 */
const LAST = { sales: 500, costs: 400 };
const NOW = { sales: 700, costs: 900 };
const NEXT = { sales: 800, costs: 1100 };
/** IF4: Sriyan lent Moon Tees $300 for its printer. */
const MOON_OWES = 300;
const GLOW_OWES = 2000;
/** One coin on the bench piles. Never said: the piles are drawn to scale, one coin a hundred. */
const COIN = 100;
/** Screen 11, Sunny Juice (IF1's company): last year and this year. */
const JUICE = { s0: 800, s1: 1200, c0: 700, c1: 1500 };
/** Screen 12, two shops that can pay back the same amount a month, with different debts. */
const SHOPS = { repay: 100, a: 200, b: 5000 };
/** Challenge 1, no story names. */
const C1 = { s0: 2000, s1: 3000, c0: 1500, c1: 3400 };

/** Sales minus costs: positive is a profit, negative a loss. */
const result = (y: { sales: number; costs: number }) => y.sales - y.costs;
/*
 * Thousands separators by hand, not toLocaleString: the same string under node (the pins) and Hermes (the
 * app), whatever Intl data the engine ships.
 */
const grouped = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const usd = (n: number) => `$${grouped(n)}`;
/** An amount as VoiceOver reads it, derived like the labels so the two never drift. */
const said = (n: number) => `${grouped(n)} dollars`;

/*
 * THE STAGE (lesson-spec.md section 4, IF4's grid). Sriyan, who could LEND, always on the LEFT facing right
 * (teal); Sid, who could BUY A PIECE, always on the RIGHT facing left (orchid); the seller or Deon drawn into
 * the frame in the middle. Nothing is ever handed across a body, so the motion pin lists 0 deliberate
 * contacts for this lesson.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..21. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..71, right of the counter (any nearer and he stood on the seller). */
const SID = at(59, Y);
/** A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop overlaps a body. */
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33); // a 5-wide paper or card
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas: in the skatepark's open sky right of the top board; in the garage between window and lamp. */
const ATLAS_OUT = at(63, 5);
const ATLAS_IN = at(21, 6);
/** Moon Tees' printer, 12x8, on Deon's bench (IF4's own spot). */
const PRINTER = at(35, 29);
/** On the stall counter in front of the seller (props may meet a drawn-in figure, never a character). */
const ON_COUNTER = at(35, 29);
/** The numbers sheet, a 9x8 clipboard at x 36 to 44: centred on the counter (x 25 to 55). */
const SHEET = at(36, 29);
/** The bench close-up's three spots and Atlas over each (IF4 screen 7's own coordinates): 14 px apart. */
const SPOT = [at(6, 24), at(30, 24), at(54, 24)];
const OVER = [at(6, 8), at(29, 8), at(53, 8)];
/** Floor labels sit at y 46 (rows 46 to 53), clear of the feet (row 43) and the bottom feather (row 55). */
const FLOOR_LABEL_Y = 46;
/** The roles from IF4, now with question marks: what each friend COULD do. */
const ROLE_LABELS: StoryLabel[] = [
  { id: 'lender', text: 'Lender?', at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
  // x 50: its right end clears the right feather (x 75).
  { id: 'owner', text: 'Owner?', at: at(50, FLOOR_LABEL_Y), tone: 'accent' },
];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story, Glow Boards, its seller and $600 are made up, and "Example story" shows on every beat
// (CONSTITUTION 3.1). A loud promise sits beside a decision with money on it before any word is named
// (concreteness fading). The three checks are FINRA's own starting questions, cut to the three a beginner
// can do: "How does the company make money? Are its products or services in demand, and why? ... How much
// debt does the company have?" (FINRA "Evaluating Stocks",
// https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks). Checking first is
// due diligence (FINRA "Stock Investing and Due Diligence",
// https://www.finra.org/investors/insights/stock-investing-due-diligence).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'The Glow Boards pitch',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'The Glow Boards pitch',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'skatepark',
            // The poster's three slogans are the three red flags screen 8 lights up, in the SEC's own kinds:
            // "Risk-free", "Everyone is buying it" and "Pressure to invest right now" (Red Flags checklist).
            caption: "A new company, Glow Boards, sells light-up skateboards. Its poster says: 'Buy a piece now! No risk! Everyone's in!'",
            a11y: 'Night at a skatepark. Sriyan and Sid walk up to the Glow Boards stall under a huge flashing poster. Atlas blinks at it.',
            // Both walk in carrying nothing, from opposite sides, so neither crosses the counter or the other.
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'skatepark',
            // Recall, not re-teaching: IF4's two roles and its company, with question marks. "Like with Moon
            // Tees" is the bridge; "could" keeps both choices open (3.3).
            caption: `Glow Boards wants ${usd(ASK)} to make more boards. Like with Moon Tees, Sriyan could lend, or Sid could buy a piece.`,
            a11y: "A dashed teal loan paper appears in Sriyan's hand and a dashed purple piece card in Sid's: what each of them could do.",
            labels: ROLE_LABELS,
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('sid', SID),
              // Dashed outlines, not IF4's solid paper and card: a loan he COULD make, a piece he COULD buy.
              { actor: 'note-maybe', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'piece-maybe', do: 'enter', at: SID_HAND5, atMs: 700, ms: 300 },
            ],
          },
          {
            frame: 'garage',
            // Deon runs a company, so he knows its money pages; in lesson 19 he bought a hot stock without
            // checking the company. His line carries that lesson without restating it.
            caption: "First they ask Deon, who runs Moon Tees. He says: 'Check the facts before you put money in.'",
            a11y: 'In the Moon Tees garage, Sriyan and Sid stand on either side of Deon at his bench, holding their dashed papers. Atlas blinks.',
            labels: ROLE_LABELS,
            cast: [
              still('atlas', ATLAS_IN),
              still('printer-new', PRINTER),
              still('sriyan', SRI),
              still('note-maybe', SRI_HAND),
              still('sid', SID),
              still('piece-maybe', SID_HAND5),
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 600 },
            ],
          },
          {
            frame: 'skatepark',
            // Where screen 3's numbers come from. Glow Boards posts no yearly report, so it shows its numbers only
            // when asked; the flip side, a company that won't, is named in the Red flag card's explain line.
            // investor.gov "Public Companies": "Investing in these companies is riskier as there can be little
            // public information". https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/public-companies
            caption: 'So they ask Glow Boards to show its numbers. The seller lays a sheet on the counter.',
            a11y: 'Back at the Glow Boards stall, the seller sets a sheet of numbers on the counter between Sriyan and Sid. Atlas blinks at it.',
            labels: ROLE_LABELS,
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note-maybe', SRI_HAND),
              still('sid', SID),
              still('piece-maybe', SID_HAND5),
              // Stamps in place on the counter top (row 37), in front of the seller: it may meet him (frame art).
              { actor: 'sheet', do: 'stamp', at: SHEET, atMs: 300, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1000 },
            ],
          },
          {
            frame: 'bench',
            // The three cards stand at the three spots the 10-K's three parts take on screen 6, so the report
            // maps onto the checks with no sentence doing the work.
            // Check 2 says "profit", IF13's word: in the app "earned" means profit (IF13: "Lesson 4 called it what
            // Moon Tees earned"), so "earn more than it spends" read as "profit bigger than spending".
            caption: 'Atlas lists three checks: What does it sell? Does it make a profit? What does it owe?',
            a11y: "Close up on Deon's bench, three cards appear as Atlas floats over each: a skateboard, two coin piles, a loan paper.",
            cast: [
              still('atlas', OVER[0]),
              { actor: 'card-sell', do: 'stamp', at: SPOT[0], atMs: 400, ms: 500 },
              { actor: 'atlas', do: 'slide', at: OVER[1], atMs: 900, ms: 450 },
              { actor: 'card-earn', do: 'stamp', at: SPOT[1], atMs: 1350, ms: 500 },
              { actor: 'atlas', do: 'slide', at: OVER[2], atMs: 1850, ms: 450 },
              { actor: 'card-owe', do: 'stamp', at: SPOT[2], atMs: 2300, ms: 500 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: checking has a name, and check 1 ──────────────────────────────────────────────── */
// FINRA "Stock Investing and Due Diligence": "Gathering the information necessary to make an informed decision
// about an investment is a process commonly known as due diligence."
// https://www.finra.org/investors/insights/stock-investing-due-diligence
// FINRA "Evaluating Stocks": "How does the company make money? Are its products or services in demand, and
// why?" https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks
// The SEC's rule of thumb waits for screen 6, where the SEC has been defined.
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Checking',
  title: 'Check before you put money in',
  cards: [
    {
      kind: 'term',
      term: 'Due diligence',
      // Defined without "due" or "diligence"; named once, then the lesson says "checking" (the VoiceOver line
      // says so). "Lenders and owners both do it": both of IF4's roles are on stage.
      plain: 'Checking the facts about an investment before you put money in. Lenders and owners both do it.',
      scene: { archetype: 'fork', accent: 'green', explain: 'This lesson calls it checking, for short.', story: { artKey: ART, still: 'checks' } },
    },
    {
      kind: 'idea',
      // Two things a 13 year old can answer about any company: do people want it, and how does it make money?
      // The body answers only the second: nothing on screen yet shows skaters want the boards (the poster's
      // "Everyone's in!" is a red flag, not evidence), so the explain line points to the sales on screen 3.
      title: 'Check 1: What does it sell?',
      body: 'Do people want it? Can you say how it makes money? Glow Boards makes money selling boards.',
      scene: { archetype: 'target', accent: 'green', explain: 'Each board it sells brings money in. Its sales, on the next screen, show if skaters buy them.', story: { artKey: ART, still: 'stall' } },
    },
  ],
};

/* ── Screen 3: check 2, the worked example ───────────────────────────────────────────────────── */
// A worked example the learner watches build (IES Rec. 2), faded into a problem on screen 4. Only "sales" is
// new: "costs" and "profit" are IF13's ("The money a company keeps after paying its costs"). The
// misconception lives in the second chip: sales went up and the result went from a profit to a loss.
// SEC "Beginners' Guide to Financial Statements": "At the top of the income statement is the total amount of
// money brought in from sales of products or services. This top line is often referred to as gross revenues
// or sales."; "An income statement also shows the costs and expenses associated with earning that revenue.";
// "Did the company make a profit or did it lose money?"
// https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
/** Coin piles on the bench: coin k (1 at the bottom) at y 36 - 2k, 6x2 each, bright sales and darker costs. */
const PILE = { sales: 12, costs: 56 };
const slot = (k: number) => 36 - 2 * k;
const coinsFor = (n: number) => n / COIN;
const coinId = (pile: keyof typeof PILE, k: number) => `${pile === 'sales' ? 'in' : 'out'}-${String(k)}`;
/** A coin drops 2px into its place as it fades in (an `enter`), so a re-tap from the other chip never slides it. */
const coinDrops = (pile: keyof typeof PILE, k: number, atMs: number): StoryCue => ({
  actor: coinId(pile, k),
  do: 'enter',
  from: at(PILE[pile], slot(k) - 2),
  at: at(PILE[pile], slot(k)),
  atMs,
  ms: 250,
});
const coinHere = (pile: keyof typeof PILE, k: number): StoryCue => still(coinId(pile, k), at(PILE[pile], slot(k)));
const LAST_SALES = coinsFor(LAST.sales); // 5
const LAST_COSTS = coinsFor(LAST.costs); // 4
const NOW_SALES = coinsFor(NOW.sales); // 7
const NOW_COSTS = coinsFor(NOW.costs); // 9
/** The dotted line across the top of the shorter pile, 37 wide from x 19 (between the piles' inner edges). */
const LEVEL_X = 19;
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Profit or loss',
  title: 'Check 2: Does it make a profit?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Glow Boards' money",
        artKey: ART,
        footer: 'Example company and numbers.',
        states: [
          {
            chip: 'Last year',
            frame: 'bench',
            // Names three words at once, but only sales is new: costs and profit are IF13's.
            caption: "Money in from selling boards is sales. Money out, for parts and rent, is costs. What's left is profit.",
            a11y: `Two coin piles on Deon's bench: sales, ${said(LAST.sales)}, and costs, ${said(LAST.costs)}. A dotted line shows the sales pile is ${String(coinsFor(result(LAST)))} coin taller: ${said(result(LAST))} of profit.`,
            labels: [
              { id: 'sales', text: `Sales ${usd(LAST.sales)}`, at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'costs', text: `Costs ${usd(LAST.costs)}`, at: at(40, FLOOR_LABEL_Y), tone: 'ink' },
              // Above the dotted line (row 28), between the piles (x 18 to 56): it never covers a coin.
              { id: 'result', text: `Profit ${usd(result(LAST))}`, at: at(20, 19), tone: 'accent' },
            ],
            cast: [
              ...Array.from({ length: LAST_SALES }, (_, i) => coinDrops('sales', i + 1, i * 130)),
              ...Array.from({ length: LAST_COSTS }, (_, i) => coinDrops('costs', i + 1, 850 + i * 130)),
              { actor: 'level', do: 'enter', at: at(LEVEL_X, slot(LAST_COSTS)), atMs: 1550, ms: 300 },
              // The one sales coin above the line turns green: kept, the profit. One actor with a ghost sprite,
              // never two actors swapping at one spot.
              { actor: coinId('sales', LAST_SALES), do: 'ghost', ghostSprite: 'coin-kept', atMs: 1850 },
            ],
          },
          {
            chip: 'This year',
            frame: 'bench',
            caption: 'Sales grew, but costs grew even more. Costs are now bigger than sales, so it lost money: a loss.',
            a11y: `The sales pile grows to ${said(NOW.sales)}, but the costs pile grows taller, to ${said(NOW.costs)}. Its top ${String(NOW_COSTS - NOW_SALES)} coins turn amber: a loss of ${said(-result(NOW))}.`,
            labels: [
              { id: 'sales', text: `Sales ${usd(NOW.sales)}`, at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'costs', text: `Costs ${usd(NOW.costs)}`, at: at(40, FLOOR_LABEL_Y), tone: 'ink' },
              // Its foot clears the dotted line, now at row 22.
              { id: 'result', text: `Loss ${usd(-result(NOW))}`, at: at(22, 13), tone: 'warn' },
            ],
            // The bottom coins stay (instant) and only the new ones drop, so "Last year" to "This year" grows the
            // piles and going back shrinks them. Nothing grows like a price: whole coins only (AGENTS.md).
            cast: [
              ...Array.from({ length: LAST_SALES }, (_, i) => coinHere('sales', i + 1)),
              ...Array.from({ length: NOW_SALES - LAST_SALES }, (_, i) => coinDrops('sales', LAST_SALES + i + 1, 300 + i * 130)),
              ...Array.from({ length: LAST_COSTS }, (_, i) => coinHere('costs', i + 1)),
              ...Array.from({ length: NOW_COSTS - LAST_COSTS }, (_, i) => coinDrops('costs', LAST_COSTS + i + 1, 760 + i * 130)),
              { actor: 'level', do: 'slide', from: at(LEVEL_X, slot(LAST_COSTS)), at: at(LEVEL_X, slot(NOW_SALES)), atMs: 1600, ms: 400 },
              // The costs coins above the line turn to amber outlines: costs that sales did not cover, the loss.
              ...Array.from({ length: NOW_COSTS - NOW_SALES }, (_, i): StoryCue => ({ actor: coinId('costs', NOW_SALES + i + 1), do: 'ghost', ghostSprite: 'coin-short', atMs: 2000 })),
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Loss',
      // SEC Beginners' Guide: "how much the company actually earned or lost during the accounting period".
      // "For a company:" because the app's IF18 already used loss for selling an investment for less than you
      // paid (a capital loss); this narrows the word to the company's year without contradicting that.
      plain: 'For a company: when its costs are bigger than its sales. It spent more than it took in that year.',
      scene: { archetype: 'gap', accent: 'green', explain: 'The opposite of a profit. The costs pile is taller than the sales pile, and the extra is the loss.', story: { artKey: ART, still: 'piles-loss' } },
    },
    {
      // Profit is a RECALL (IF13 names it on a term card), so this is an idea, not a second definition that
      // would say "this is new". The new step is the misconception: more sales is not more profit. The
      // VoiceOver line names "revenue" once, the word company reports use (SEC Beginners' Guide).
      kind: 'idea',
      title: "Sales aren't profit",
      body: "Profit is what's left after costs (lesson 13). Sales can grow while a company loses money.",
      scene: { archetype: 'income', accent: 'green', explain: 'Company reports often call sales revenue. Glow Boards sold more this year, but its costs grew faster.', story: { artKey: ART, still: 'two-years' } },
    },
  ],
};

/* ── Screen 4: quick check, the faded step ───────────────────────────────────────────────────── */
// The same subtraction on a third year, numbers not on screen 3: sales grew again and the loss grew again.
// Each wrong option is a real slip: sales taken as profit, the right size with the wrong sign, costs taken as
// the loss. SEC Beginners' Guide (above).
const s4: NativeChoiceStep = {
  type: 'microCheck',
  // "Let's say": IF1 and IF4's phrase for a made-up number, after the "Example:" every such question opens with.
  question: `Example: let's say next year Glow Boards' sales are ${usd(NEXT.sales)} and its costs are ${usd(NEXT.costs)}. Is that a profit or a loss, and how much?`,
  // 14 characters or less, so the four sit in a 2x2 grid and the question fits with its picture (2026-10-18).
  options: [`Loss of ${usd(-result(NEXT))}`, `Profit of ${usd(NEXT.sales)}`, `Profit of ${usd(-result(NEXT))}`, `Loss of ${usd(NEXT.costs)}`],
  correct: 0,
  explanationCorrect: `Right. Sales minus costs: ${usd(NEXT.sales)} minus ${usd(NEXT.costs)} leaves it ${usd(-result(NEXT))} short. Costs are bigger, so it's a loss.`,
  explanationWrong: `Sales minus costs: ${usd(NEXT.sales)} minus ${usd(NEXT.costs)}. Costs are ${usd(-result(NEXT))} bigger than sales, so it's a loss of ${usd(-result(NEXT))}.`,
  explainWhenRight: true,
  // The stall on an ordinary night, a skater buying a board. No coin piles and no labels: either would show the
  // answer. The skater stands where Sid stands, right of the counter, clear of the seller.
  scene: {
    artKey: ART,
    frame: 'skatepark',
    a11y: 'The Glow Boards stall at night, a skater at the counter buying a board.',
    cast: [still('customer', SID)],
  },
};

/* ── Screen 5: check 3, what it owes ─────────────────────────────────────────────────────────── */
// Borrowing is shown as normal first, in the loan the learner already understands (IF4's printer), so the
// check is never "debt is bad" but "can what it earns cover the payments?". The lender's risk is IF1's "it
// might not pay her back", now a reason to check; the owner's side is IF4's lenders-first rule, with its
// condition. The Debt card's VoiceOver line ties interest to IF13's costs.
// SEC Beginners' Guide: "Liabilities are amounts of money that a company owes to others. This can include ...
// money borrowed from a bank to launch a new product".
// https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
// FINRA "Using Financial Statements": "even a profitable company can run into liquidity problems if it doesn't
// generate enough cash to pay its bills." https://www.finra.org/investors/insights/financial-statements-investment-opportunities
// SEC "Saving and Investing": "If the company goes bankrupt, your money may be lost. But if there is any money
// left, you will be paid before stockholders." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// investor.gov "Bonds": "The issuer may fail to timely make interest or principal payments".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Owes',
  title: 'Check 3: What does it owe?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Who owes what',
        artKey: ART,
        footer: 'Example companies and numbers.',
        states: [
          {
            chip: 'Moon Tees',
            frame: 'garage',
            // "It makes a profit": IF13's word and IF13's company. Ties check 3 back to check 2. "Likely": FINRA
            // says even a profitable company can fail to pay its bills, and IF1 taught a lender may not be paid
            // back, so repayment is never stated as certain.
            caption: "Moon Tees borrowed for its printer. That's normal. It makes a profit, so it can likely pay Sriyan back.",
            a11y: `In the Moon Tees garage, the printer the loan paid for glints on the bench. Sriyan holds his teal loan paper. Moon Tees owes ${said(MOON_OWES)}.`,
            labels: [{ id: 'owes', text: `Owes ${usd(MOON_OWES)}`, at: at(27, FLOOR_LABEL_Y), tone: 'ink' }],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              // IF4's own solid paper and card: the loan he made, the piece he bought. They ENTER after 300ms, not
              // instant: back from "Glow Boards", that chip's loan stack and dashed papers fade where they stood
              // (260ms), on these same spots, so two things never show at one spot.
              { actor: 'printer-new', do: 'enter', at: PRINTER, atMs: 300, ms: 300 },
              { actor: 'note', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'piece', do: 'enter', at: SID_HAND5, atMs: 300, ms: 300 },
              { actor: 'glint', do: 'play', at: at(44, 28), atMs: 700 },
            ],
          },
          {
            chip: 'Glow Boards',
            frame: 'skatepark',
            // "It's losing money": screen 3's "This year". "Might not get paid back": IF1's lender risk.
            caption: "Glow Boards already owes a lot, and it's losing money. A new lender like Sriyan might not get paid back.",
            a11y: `At the Glow Boards stall, a fat stack of teal loan papers lands on the counter: it owes ${said(GLOW_OWES)}. Sriyan holds a dashed loan paper.`,
            labels: [{ id: 'owes', text: `Owes ${usd(GLOW_OWES)}`, at: at(25, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'note-maybe', do: 'enter', at: SRI_HAND, atMs: 500, ms: 300 },
              { actor: 'piece-maybe', do: 'enter', at: SID_HAND5, atMs: 500, ms: 300 },
              // Teal, the course's colour for a loan: a pile of IF4's loan papers.
              { actor: 'loans', do: 'stamp', at: ON_COUNTER, atMs: 900, ms: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Debt',
      // "Can what it earns cover the payments?": FINRA, enough cash "to pay its bills". Interest is IF3's and
      // IF4's word, recalled in the VoiceOver line, where IF13 counted Sriyan's interest among Moon Tees' costs.
      plain: 'Money a company borrowed and must pay back, with interest. The check: can what it earns cover the payments?',
      scene: { archetype: 'debt', accent: 'green', explain: "Interest is the extra a borrower pays for using someone's money (lesson 4). It is one of a company's costs.", story: { artKey: ART, still: 'printer-loan' } },
    },
    {
      // IF4 taught the order WITH its condition: lenders come first only when a company goes broke. Owners are
      // not paid after lenders every month. New here is only what it implies: more debt can leave less.
      kind: 'idea',
      title: 'Owners care what it owes, too',
      body: 'If it goes broke, lenders are paid first. More debt can leave less for owners.',
      scene: { archetype: 'sequence', accent: 'green', explain: "Lesson 4 showed it: if a company goes broke, lenders are paid first and owners get what's left, maybe nothing.", story: { artKey: ART, still: 'behind' } },
    },
  ],
};

/* ── Screen 6: where the facts live (pixel Atlas presents) ───────────────────────────────────── */
// The three pages stand at the three spots where beat 5's three checks stood, so each report part maps onto a
// check without a sentence doing the work. This toggle shows pixel Atlas, so it hides the floating one.
// SEC "Mission": "protecting investors". https://www.sec.gov/about/mission
// investor.gov "Form 10-K": companies "must submit annual reports on Form 10-K".
// https://www.investor.gov/introduction-investing/investing-basics/glossary/form-10-k
// SEC reada10k.pdf: "Most U.S. public companies are required to produce a 10-K each year" (hence "most");
// "The company writes the 10-K"; "An independent accountant audits the company's financial statements";
// "Laws and regulations prohibit companies from making materially false or misleading statements"; "The SEC
// neither writes the 10-K nor vouches for its accuracy." https://www.sec.gov/files/reada10k.pdf
// investor.gov "Using EDGAR": "free public access to corporate information".
// https://www.investor.gov/introduction-investing/getting-started/researching-investments/using-edgar-research-investments
// investor.gov "Public Companies": the SEC makes these documents "publicly available without charge".
// https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/public-companies
/** A report page at its spot, lit or showing its dim twin (one actor with a ghost, IF4's dim-twin rule). */
const page = (id: string, i: number, lit: boolean): StoryCue[] => {
  const cues: StoryCue[] = [still(id, SPOT[i])];
  if (!lit) cues.push({ actor: id, do: 'ghost', instant: true, ghostSprite: `${id}-dim` });
  return cues;
};
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Where facts live',
  // Not "big companies": size does not decide who posts. investor.gov "Public Companies": reporting applies when
  // a company sells securities in a public offering, lets its investor base reach a certain size, or registers.
  title: 'Where companies post their facts',
  cards: [
    {
      kind: 'idea',
      // The SEC is defined in plain words the first time it is named. "To the public" matches the 10-K card.
      title: 'Companies that sell stock to the public',
      body: 'The SEC, a US government agency that protects investors, makes them post a yearly report.',
      // Glow Boards posts no yearly report, so the friends had to ask (beat 4). Never "because it is small": that
      // told a 13 year old a small company may advertise its stock to anyone and disclose nothing. The riskier
      // half of investor.gov "Public Companies" is said once, on the Red flag card (screen 8).
      scene: { archetype: 'rulebook', accent: 'green', explain: 'Glow Boards posts no yearly report, so the friends had to ask for its numbers. With no report, a company is harder to check.', story: { artKey: ART, still: 'report' } },
    },
    {
      kind: 'term',
      term: '10-K',
      plain: "The yearly report most companies that sell stock to the public must post. It's free on the SEC's website.",
      // reada10k.pdf: "Most public companies also post their 10-Ks on their own websites" (facts.json fact 12).
      scene: { archetype: 'split', accent: 'green', explain: 'Most companies also post their 10-K on their own websites.', story: { artKey: ART, still: 'pages' } },
    },
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Inside a 10-K',
        artKey: ART,
        // The one footer with no Example tag: this toggle shows no figure.
        footer: 'Source: SEC (investor.gov).',
        // Cumulative: each chip lights one more page, so the last state is the whole report.
        states: [
          {
            chip: 'Business',
            frame: 'bench',
            // investor.gov "How to Read a 10-K": "'Business' describes the company's main products and services.
            // This is a good place to start to understand the company." The rule of thumb is the SEC's, quoted as
            // the SEC's ("Many successful investors follow this rule of thumb: Never invest in something you don't
            // understand", investor.gov "Five Questions"), never Euphoria advice (3.3).
            caption: "Business says what it sells: check 1. A rule the SEC shares: never invest in something you don't understand.",
            a11y: 'On the bench, the first of three report pages lights up: a page with a skateboard on it. Atlas floats over it. The other two wait, dimmed.',
            cast: [
              { actor: 'atlas', do: 'slide', at: OVER[0] },
              { actor: 'page-business', do: 'stamp', at: SPOT[0] },
              ...page('page-money', 1, false),
              ...page('page-risks', 2, false),
            ],
          },
          {
            chip: 'Money pages',
            frame: 'bench',
            // SEC Beginners' Guide: "Balance sheets show what a company owns and what it owes ... Income statements
            // show how much money a company made and spent". "Its sales and costs", not "what it made and spent":
            // the lesson's own two words (one word per idea), and "what it made" also reads as the boards it made.
            caption: 'The money pages show its sales and costs, and what it owns and owes: checks 2 and 3.',
            a11y: 'The middle page lights up with coin piles and a loan paper. Atlas floats over it.',
            cast: [
              { actor: 'atlas', do: 'slide', at: OVER[1] },
              ...page('page-business', 0, true),
              ...page('page-money', 1, true),
              ...page('page-risks', 2, false),
            ],
          },
          {
            chip: 'Risk Factors',
            frame: 'bench',
            // investor.gov "How to Read a 10-K": Risk Factors are generally listed in order of importance (hence
            // "usually").
            caption: 'Risk Factors lists what could go wrong for the company, usually the most important first.',
            a11y: 'The last page lights up with an amber warning sign. All three pages are lit, and Atlas floats over the last.',
            cast: [
              { actor: 'atlas', do: 'slide', at: OVER[2] },
              ...page('page-business', 0, true),
              ...page('page-money', 1, true),
              ...page('page-risks', 2, true),
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // reada10k.pdf: "The SEC neither writes the 10-K nor vouches for its accuracy." "Doesn't promise it's right"
      // is the plain form of "vouch for its accuracy"; "approve" left the reader asking: approve what? The body
      // answers the misconception before it forms: the company writes it, an independent accountant audits its
      // financial statements (the money pages, NOT every number in the 10-K: the rest is unaudited), and false
      // statements are prohibited.
      title: "The SEC doesn't promise it's right",
      body: 'The company writes it. An outside accountant checks the money pages. Lying is illegal.',
      scene: { archetype: 'shield', accent: 'green', explain: "Posted with the SEC doesn't mean the SEC checked every number or thinks the company is good.", story: { artKey: ART, still: 'audited' } },
    },
  ],
};

/* ── Screen 7: quick check, check 1 in a 10-K ────────────────────────────────────────────────── */
// Recall in a new place: check 1 (screen 2) meets the report's parts (screen 6). The options are the report's
// three parts plus a stock chart, so a learner who thinks "check the stock price" meets IF11's own line, "a
// chart shows the past", in the reason. The question never echoes the toggle's "says what it sells", so it is
// answered by knowing where to start, not by matching words. investor.gov "How to Read a 10-K" (Business):
// "This is a good place to start to understand the company."
// https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k
const s7: NativeChoiceStep = {
  type: 'microCheck',
  question: "Sid has heard of a big company, but he can't say what it does. Which part of its 10-K is the place to start?",
  // The toggle's own chip names, short enough for a 2x2 grid; the question already says "part of its 10-K".
  options: ['Business', 'Risk Factors', 'Money pages', 'A price chart'],
  correct: 0,
  explanationCorrect: "Right. The Business part says what a company sells and how it makes money. That's check 1, and the place to start.",
  explanationWrong: "It's the Business part, which says what the company sells. The money pages show its sales, costs and debts, and a chart shows only past prices.",
  explainWhenRight: true,
  // The report lies closed, so the scene does not point at any one part. A still: no cast, no labels.
  scene: { artKey: ART, frame: 'report', a11y: "A thick yearly report lying closed on Deon's bench under the lamp." },
};

/* ── Screen 8: facts, opinions and warning signs ─────────────────────────────────────────────── */
// Each slogan is one of the SEC's red flags, paired with a reason the learner already owns: IF2's "what can
// grow more can also drop more", IF19's Deon and the bragging crowd, and a rush that leaves no time to check.
// A red flag is a reason to stop and check, not proof of a scam (the vocab sentence says so too).
// investor.gov "Red Flags of Investment Fraud Checklist": "'Risk-free' investment opportunities",
// "'Everyone is buying it' pitches", "Pressure to invest right now".
// https://www.investor.gov/protect-your-investments/fraud/how-avoid-fraud/red-flags-investment-fraud-checklist
// investor.gov "Five Questions": "The potential for greater returns comes with greater risk."; frauds are
// "pitched as high return opportunities with little or no risk."
// https://www.investor.gov/introduction-investing/getting-started/five-questions-ask-you-invest
// investor.gov "Microcap Fraud": "Be wary if the company's stock seems to be more heavily promoted than its
// products or services." https://www.investor.gov/additional-resources/spotlight/microcap-fraud
// investor.gov "Researching Investments" and "Public Companies": little public information, a red flag.
// https://www.investor.gov/introduction-investing/getting-started/researching-investments
// FINRA "Evaluating Stocks": posts "might not disclose if the publisher or promoter of that research has a
// financial stake"; evaluate each stock "as part of your overall portfolio" (IF5's owning many).
// https://www.finra.org/investors/investing/investment-products/stocks/evaluating-stocks
// FINRA "Following the Crowd": "don't rely solely on social media for your investment advice."
// https://www.finra.org/investors/insights/following-crowd-investing-and-social-media
// SEC "Saving and Investing": losing "a portion or all of your initial investment if the company does poorly
// or the stock market drops in value" (the takeaway's VoiceOver line, with IF16's whole-market drop).
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
/*
 * The poster's three slogan slots, an arc on its three boards that clears the seller's head (x 33 to 47 from
 * row 22) and the friends' heads (rows 23 and 24): the long one on the top board, the short two on the side
 * banners below it. Each is at most 14 characters (the label budget is 16).
 */
const CLAIM: Record<'promise' | 'crowd' | 'rush', StoryLabel> = {
  promise: { id: 'promise', text: 'No risk!', at: at(6, 14), tone: 'warn' },
  crowd: { id: 'crowd', text: "Everyone's in!", at: at(20, 5), tone: 'warn' },
  rush: { id: 'rush', text: 'Buy now!', at: at(47, 14), tone: 'warn' },
};
/** The red flags stand on the ground in front of the stall, 4 px apart, their feet clear of the feather. */
const FLAG = [at(30, 45), at(38, 45), at(46, 45)];
const flagId = (k: number) => `flag-${String(k)}`;
const flagHere = (k: number): StoryCue => still(flagId(k), FLAG[k - 1]);
const flagUp = (k: number): StoryCue => ({ actor: flagId(k), do: 'stamp', at: FLAG[k - 1], atMs: 200, ms: 500 });
const FRIENDS: StoryCue[] = [still('sriyan', SRI), still('sid', SID)];
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Warning signs',
  title: 'Facts, opinions and warning signs',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Glow Boards' poster",
        artKey: ART,
        footer: "Example company. These warning signs are on the SEC's list.",
        // Cumulative: each chip lights one more slogan and stands up one more flag.
        states: [
          {
            chip: 'A promise',
            frame: 'skatepark',
            caption: 'No one can promise a gain with no risk. Lesson 2: what can grow more can also drop more.',
            a11y: "The poster's words No risk light up, and a small amber flag pops up on the ground in front of the stall.",
            labels: [CLAIM.promise],
            cast: [...FRIENDS, flagUp(1)],
          },
          {
            chip: 'A crowd',
            frame: 'skatepark',
            // IF19's story (Deon bought Skyhop "without checking the company" after friends bragged), in one line.
            caption: "A crowd buying isn't a fact about the company. In lesson 19, Deon bought a hot stock because everyone bragged.",
            a11y: "The poster's words Everyone's in light up, and a second amber flag pops up beside the first.",
            labels: [CLAIM.promise, CLAIM.crowd],
            cast: [...FRIENDS, flagHere(1), flagUp(2)],
          },
          {
            chip: 'A rush',
            frame: 'skatepark',
            // The second sentence is the SEC's microcap warning: stock "more heavily promoted than its products",
            // and it says why that matters (a warning sign), not just that it happens.
            caption: 'A rush leaves no time to check. And the poster sells pieces, not boards: another SEC warning sign.',
            a11y: "The poster's words Buy now light up, and a third amber flag pops up. Three flags stand in front of the stall.",
            labels: [CLAIM.promise, CLAIM.crowd, CLAIM.rush],
            cast: [...FRIENDS, flagHere(1), flagHere(2), flagUp(3)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Red flag',
      // A reason to stop and check, not proof of a scam. The three signs are the toggle's three chips, in order
      // (the poster's promise, crowd and rush), so the definition names exactly what the learner just saw. Not
      // "a promised gain": IF4's lender IS promised payments, and that is normal; the SEC's flag is a gain
      // promised with no risk. "A company that won't show its numbers", the flip side of beat 4, moves to the
      // explain line (investor.gov "Public Companies", little public information is riskier).
      plain: "A warning sign to stop and check: a promise of no risk, 'everyone's buying', or a push to buy now.",
      scene: { archetype: 'threshold', accent: 'green', explain: "A company that won't show its numbers is one too. It's harder to check, and riskier, says the SEC.", story: { artKey: ART, still: 'flags' } },
    },
    {
      kind: 'idea',
      // Posts, not stock ratings: ratings appeared in no picture and no question, and IF19 already gave the
      // learner the phone and the bragging posts. "Own the stock and gain if you buy" says HOW the writer gains
      // (FINRA "Evaluating Stocks": a post's publisher may have "a financial stake"). "Gain", not "profit": in
      // this lesson profit is a company's sales minus costs. FINRA "Following the Crowd": "don't rely solely on
      // social media for your investment advice."
      title: 'Posts are opinions, not facts',
      body: "A post saying buy is just someone's opinion. They may own the stock and gain if you buy.",
      scene: { archetype: 'crowd', accent: 'green', explain: 'FINRA says a post may not tell you its writer owns the stock, and not to rely only on social media.', story: { artKey: ART, still: 'post' } },
    },
    {
      kind: 'takeaway',
      // What checking cannot do (3.3: no promise, nobody shown right). The VoiceOver line recalls IF1, IF16 and
      // IF5: a checked company can still lose money or fall with the whole market (SEC "Saving and Investing"),
      // and owning many still matters (FINRA "Evaluating Stocks", "overall portfolio").
      body: "Checking helps you understand a company and spot warning signs. It can't promise a gain.",
      scene: { archetype: 'tradeoff', accent: 'green', explain: 'Even a company that passes every check can lose money or fall with the whole market. Owning many companies still matters.', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition is
// word for word its Learn card, so there is one meaning, not two. With 5 terms VocabConversation asks indices
// [1, 4, 3, 0]: Debt, Red flag, Loss, Due diligence. The 10-K is taught here and tested on screen 7, screen 13
// (statement 3) and challenge 2. Every `ask` is a NEW situation that names no term word (Ana and a shop, a
// bakery's oven, a big company online, a shop's bad year, a midnight ad), so the quiz tests the idea.
// Sources: the union of screens 2 to 8 (above).
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Due diligence',
      definition: 'Checking the facts about an investment before you put money in. Lenders and owners both do it.',
      // The three checks in the lesson's own words (sells, profit or loss, owes): never "earns and spends".
      example: 'Example: before deciding, Sriyan and Sid checked what Glow Boards sells, its profit or loss, and what it owes.',
      sentence: 'It means checking first, whether you lend or buy a piece.',
      ask: 'Which word fits? Before lending a shop money, Ana asks what it sells, whether it makes a profit, and what it owes.',
    },
    {
      term: 'Debt',
      definition: 'Money a company borrowed and must pay back, with interest. The check: can what it earns cover the payments?',
      example: `Example: Moon Tees owes ${usd(MOON_OWES)} for its printer. Glow Boards owes ${usd(GLOW_OWES)}.`,
      // The "any debt is bad" misconception, answered in the term's own sentence.
      sentence: 'Borrowing is normal. What matters is whether what it earns can cover the payments.',
      ask: 'Which word fits? A bakery borrowed money for a new oven and has to pay it back, plus interest.',
    },
    {
      term: '10-K',
      definition: "The yearly report most companies that sell stock to the public must post. It's free on the SEC's website.",
      example: "Example: a big shoe company's 10-K has a Business part, money pages and Risk Factors.",
      sentence: 'The company writes it, and an outside accountant checks its money pages.',
      ask: 'Which word fits? Every year, a big company that sells stock to anyone posts its facts online, free to read.',
    },
    {
      term: 'Loss',
      definition: 'For a company: when its costs are bigger than its sales. It spent more than it took in that year.',
      example: `Example: this year Glow Boards sold ${usd(NOW.sales)} of boards, but its costs were ${usd(NOW.costs)}.`,
      sentence: 'Sales can grow while a company still loses money.',
      ask: 'Which word fits? A shop took in less from selling than it paid out for rent and supplies.',
    },
    {
      term: 'Red flag',
      definition: "A warning sign to stop and check: a promise of no risk, 'everyone's buying', or a push to buy now.",
      example: "Example: Glow Boards' poster said 'No risk!' and 'Buy now!'",
      sentence: "It isn't proof of a scam. It's a reason to check the facts.",
      ask: "Which word fits? An ad says 'Can't lose! Buy before midnight!'",
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// A ladder that climbs: recognize (a post), apply (a new company's two years), compare (two borrowers), then
// the whole lesson. Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the
// reason either way; `explainWhenRight` offers it behind Why? after a right answer too. Every question with
// made-up numbers starts "Example:" (CONSTITUTION 3.1).

// Recognize: a NEW hype post (not the poster) with the same three kinds of red flag. The distractors are the
// misconceptions: the company's own facts and proof the price will rise. Three options, so the question fits
// on the phone with its picture (2026-10-18: "a promise checked by the SEC" was cut).
// FINRA "Evaluating Stocks" (a post's financial stake); investor.gov Red Flags checklist (URLs above).
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: "Sid sees a post: 'This stock will double! Everyone's buying! Buy before midnight!' What is the post?",
  options: ['An opinion full of red flags', "The company's own facts", 'Proof that the price will rise'],
  correct: 0,
  // "May gain", as the posts card says it: profit is a company's word in this lesson.
  explanation: "A post is someone's opinion, and they may gain if you buy. 'Will double', 'everyone's buying' and 'buy before midnight' are all red flags.",
  explainWhenRight: true,
  // Sid reading a glowing phone at the stall. The post's words are not drawn, and there are no labels.
  scene: { artKey: ART, frame: 'post', a11y: 'Sid at the skatepark at night, reading a post on his glowing phone.' },
};

// Apply: the same skill on a different company, whose numbers the learner works out twice: profit to loss
// while sales grew. "Its profit grew along with sales" is the misconception, named. The company is IF1's, so
// the scene is IF1's own stand (art 'if1'), a memory cue that needs no new art. SEC Beginners' Guide (above).
// Three options, so the question fits on the phone with its picture ("the same profit both years" was cut).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sunny Juice's sales grew from ${usd(JUICE.s0)} to ${usd(JUICE.s1)} this year. Its costs grew from ${usd(JUICE.c0)} to ${usd(JUICE.c1)}. What happened to its profit?`,
  options: ['It went from a profit to a loss', 'Its profit grew along with sales', 'It went from a loss to a profit'],
  correct: 0,
  explanation: `Last year: ${usd(JUICE.s0)} minus ${usd(JUICE.c0)} is a ${usd(JUICE.s0 - JUICE.c0)} profit. This year: ${usd(JUICE.s1)} minus ${usd(JUICE.c1)} is a ${usd(JUICE.c1 - JUICE.s1)} loss. Sales grew, but costs grew more.`,
  explainWhenRight: true,
  // IF1's own stand and its own customer spot (if1.ts screen 6), right of the counter, clear of the keeper.
  scene: {
    artKey: 'if1',
    frame: 'stand',
    a11y: 'The Sunny Juice stand from lesson 1 at night, a customer at the counter.',
    cast: [still('customer-a', at(62, 27))],
  },
};

// Compare: both shops can pay back the same amount a month, so the only difference is debt, the variable screen
// 5 taught (lender side). The question asks about a NEW loan: "Each earns $100 a month more than it spends.
// Which can more easily pay back a loan?" let a careful reader count the old repayments inside "spends", which
// left both shops the same $100 free and made "Both the same" defensible (and "earns" meant money in, where
// IF13 taught it as profit).
// SEC Beginners' Guide (liabilities); FINRA "Using Financial Statements" (cash to pay its bills); investor.gov
// "Bonds" (the borrower may fail to pay) (URLs above).
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Shop A owes ${usd(SHOPS.a)}. Shop B owes ${usd(SHOPS.b)}. Each can pay back ${usd(SHOPS.repay)} a month. Which could more easily take on a new loan?`,
  options: ['Shop A', 'Shop B', 'Both the same', 'Neither can'],
  correct: 0,
  explanation: `Each pays back ${usd(SHOPS.repay)} a month. Shop A clears its ${usd(SHOPS.a)} fast, but Shop B still has ${usd(SHOPS.b)} to go. A new loan is easier for Shop A.`,
  explainWhenRight: true,
  // Two equally kept shops: nothing in the picture says which owes more. The pills are the question's own words.
  scene: {
    artKey: ART,
    frame: 'market',
    a11y: 'Two small shops side by side on a street at night, a bakery and a bike shop, labelled Shop A and Shop B.',
    labels: [
      { id: 'a', text: 'Shop A', at: at(12, 37), tone: 'ink' },
      { id: 'b', text: 'Shop B', at: at(52, 37), tone: 'ink' },
    ],
  },
};

// Whole-lesson retrieval: screen 3 (sales vs profit), screen 5 (debt and owners), screen 6 (who checks the
// money pages) and screen 8 (the takeaway), balanced 2 true and 2 false, each reason explaining itself.
// Statement 3 says "the money pages", never "the numbers": the accountant audits only the financial statements
// (reada10k.pdf), and a 10-K carries other numbers nobody audits.
// SEC Beginners' Guide; SEC "Saving and Investing"; SEC reada10k.pdf; FINRA "Evaluating Stocks" (URLs above).
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: both friends still undecided, so the recap ends where the story did.
  scene: { artKey: ART, frame: 'friends', a11y: 'Sriyan and Sid in the Moon Tees garage with Deon, still holding their dashed loan paper and piece card.' },
  statements: [
    { s: 'A company whose sales grow every year always makes a profit.', a: false, explanation: 'Costs can grow faster than sales. Then the company has a loss, even while its sales grow.' },
    { s: 'How much a company owes matters to its owners, not just its lenders.', a: true, explanation: 'If a company goes broke, lenders are paid before owners. So the more it owes, the less may be left for its owners.' },
    { s: "An outside accountant checks the money pages in a big company's 10-K.", a: true, explanation: 'The company writes its 10-K, and an outside accountant checks its money pages. Lying in it is illegal.' },
    { s: "If a company passes every check, its stock can't lose money.", a: false, explanation: "Checking helps you spot warning signs, but it can't promise a gain. A checked company's stock can still drop, like when the whole market falls." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF23 to IF26 warmup recall ─── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are facts.json misconceptions or named slips.
const challenge: ChallengeQuestion[] = [
  {
    // Screen 3's subtraction on new numbers, sales up and the result a loss. $1,000 is "sales growth is profit",
    // $3,000 "sales are profit", $3,400 "costs are the loss".
    question: `Example: a company's sales rose from ${usd(C1.s0)} to ${usd(C1.s1)} this year. Its costs rose from ${usd(C1.c0)} to ${usd(C1.c1)}. How did it do this year?`,
    options: [`A loss of ${usd(C1.c1 - C1.s1)}`, `A profit of ${usd(C1.s1 - C1.s0)}`, `A profit of ${usd(C1.s1)}`, `A loss of ${usd(C1.c1)}`],
    correct: 0,
    explanation: `Sales minus costs: ${usd(C1.s1)} minus ${usd(C1.c1)} is a ${usd(C1.c1 - C1.s1)} loss. Sales grew by ${usd(C1.s1 - C1.s0)}, but costs grew by ${usd(C1.c1 - C1.c0)}.`,
  },
  {
    // Tests who writes it and that the SEC does not vouch for it (reada10k.pdf), not just "it's online".
    question: "A big company's yearly report, its 10-K, is posted on the SEC's website. Which is true?",
    options: ['The company wrote it, and anyone can read it', 'The SEC wrote it and checked all its numbers', 'The SEC says the company is a good one', 'Its stock price is now sure to go up'],
    correct: 0,
    explanation: "The company writes its 10-K, and anyone can read it free. The SEC doesn't promise every number is right, or that the company is good.",
  },
  {
    // "If it goes broke": the order holds only then (screen 5, IF4), so the answer carries its condition. The
    // first distractor is as long, so the answer is not the unique longest.
    question: "Why does a company's debt matter to someone who owns a piece of it?",
    options: ['If it goes broke, lenders are paid first', 'Owners must pay back the money it borrowed', 'Owners get the interest it pays lenders', "It only matters to the company's lenders"],
    correct: 0,
    explanation: "If the company runs out of money, lenders are paid first and owners get what's left, maybe nothing. More debt means less may be left for owners.",
  },
  {
    // A new pitch with screen 8's three flags. "Returns" is IF1's word (Return).
    question: "A pitch says: 'Guaranteed returns, no risk, buy today!' What are these?",
    options: ['Warning signs to stop and check', "Proof it's a great deal", "Facts from the company's yearly report", 'A promise from the government'],
    correct: 0,
    explanation: "Promised gains with no risk, and pressure to buy now, are on the SEC's list of red flags. The chance of bigger gains comes with more risk.",
  },
  {
    // Warmup recall pool only (the first 4 are asked): the takeaway, what checking cannot do.
    question: "Someone checks a company's sales, costs and debt before buying a piece. What is still true?",
    options: ['The stock can still lose money', 'The stock is sure to go up now', 'Nothing can go wrong with it', "Owning many companies won't matter"],
    correct: 0,
    explanation: 'Checking helps you understand a company and spot warning signs. Its stock can still fall, even with the whole market, so owning many still matters.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one
 * is a made-up example on a view tagged "Example" (the story's pill, a toggle footer, a question or a vocab
 * example that starts "Example:"). Computed, never typed, so the allowlist cannot drift from the copy.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(ASK),
    ...[LAST, NOW, NEXT].flatMap((y) => [usd(y.sales), usd(y.costs), usd(Math.abs(result(y)))]),
    usd(MOON_OWES),
    usd(GLOW_OWES),
    ...[JUICE.s0, JUICE.s1, JUICE.c0, JUICE.c1, JUICE.s0 - JUICE.c0, JUICE.c1 - JUICE.s1].map(usd),
    ...[SHOPS.repay, SHOPS.a, SHOPS.b].map(usd),
    ...[C1.s0, C1.s1, C1.c0, C1.c1, C1.c1 - C1.s1, C1.s1 - C1.s0, C1.c1 - C1.c0].map(usd),
  ].filter((v, i, all) => all.indexOf(v) === i),
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:22',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'd2841e39', title: 'Investment Research & Due Diligence', reviewedAt: '2026-10-17' },
  num: 22,
  title: 'Investment Research & Due Diligence',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

/**
 * Corporate Finance lesson 1, "What Is Corporate Finance?", rewritten for the phone ("Moon Tees grows up").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways ... make sure that you do like 5 pathways by end of the night". Lesson 1 of each of the next five
 * pathways becomes an interactive pixel story lesson in the Investing Fundamentals style. His standing words
 * for those stories (2026-10-15): "Use our names Sid and Sriyan and Deon and make short stories while including
 * Atlas. Make them super quality though, and blend better in the screen rather than just like a square
 * floating." "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make
 * sure the questions make sense and actually build up knowledge throughout." On quiz pictures (2026-10-18):
 * "rather keep pics", then "cut the dialogue". This lesson is rewritten IN THE APP ONLY: it replaces the synced
 * lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched).
 * Plain teen language; every made-up number tagged as an example (CONSTITUTION 3.1); nothing says what anyone
 * should do with money, only what happens (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * stories/cf1/spec.md (2026-10-28).
 *
 * STANDS ALONE. It is the first lesson of its pathway, and a learner may open this pathway first: the friends
 * are introduced in one line (story beat 3), nothing refers to an Investing Fundamentals lesson, and nothing is
 * asked that this lesson has not shown. The canon is kept: Deon runs Moon Tees, a T-shirt shop on Elm Street;
 * Sriyan, the careful one, lends; Sid, the bold one, buys a piece and owns it.
 *
 * THE IDEA. The raw lesson's spine, "corporate finance comes down to three questions about cash" (lesson 2
 * opens with "Lesson 1 said corporate finance is three decisions about cash"), told as one shop's year: Moon
 * Tees needs a second printer (invest: what to buy), gets the money from a loan and from selling a piece
 * (raise: where the money comes from), then has extra cash (return: what to do with it). Each decision is shown
 * in the story, named on the screen 3 board, then gone into: raising (borrow or sell a piece, with debt and
 * shareholder named and the cost of a loan), and returning (bills first, keep some, pay owners).
 *
 * WHAT LATER LESSONS NEED FROM THIS ONE (grep of courses/corporateFinance.ts): the three decisions (L2), CFO
 * (L2, L10 to L25 say "the CFO"), shareholder (L4 to L25), debt (L2, L4 onward), interest, and L8's "after a
 * company funds every worthwhile investment, it can return spare cash to shareholders". Cost of capital is named
 * in L3 and L12; here only its idea, in plain words (screen 4's idea card, screen 9, challenge 4).
 *
 * CUT FROM THE RAW LESSON: Apple's $118 billion and $324 million a day, Apple's $110 billion of buybacks,
 * Microsoft's market values, Netflix's $17 billion, Amazon's $48 billion, the Warren Buffett line, capital
 * allocation and shareholder value as terms (only L25 uses the first), cost of capital as a term, buybacks
 * (L8 teaches them), and the scenario's "risk-free 9%" and "highest-value move" (advice-shaped, 3.3).
 * "Equity" is never used (native-lesson-pin's jargon list); "sell a piece" carries the idea, as L4 does.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "Stocks": stock "gives stockholders a share of ownership in a company"; "Dividend
 *    payments, which come when the company distributes some of its earnings to stockholders"; "Companies
 *    issue stock to get money for various things, which may include: Paying off debt ... Enlarging facilities
 *    or building new ones". https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - SEC investor.gov, "Bonds": "Borrowers issue bonds to raise money from investors willing to lend them
 *    money"; the borrower "promises to pay you a specified rate of interest ... and to repay" what was lent;
 *    a borrower may be a "corporation". https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
 *  - SEC investor.gov, "What is Risk?": "With a stock, you are purchasing a piece of ownership in a company.
 *    With a bond, you are loaning money to a company." https://www.investor.gov/introduction-investing/investing-basics/what-risk
 *  - SEC, "Stocks vs. Bonds": "When you buy a bond, you are loaning money to the company"; "The issuer of the
 *    bond promises to return your money, plus pay you interest"; "If you buy stock, you become an 'owner' of the
 *    company"; common stocks carry "no guarantee of dividend payments"; "If the company does well, it may make
 *    enough profits to pay you and the other stockholders dividend payments". Added at the 2026-10-28 check,
 *    because investor.gov refused the checker's fetch. https://www.sec.gov/rss/your_money/stocks_vs_bonds.htm
 *  - Aswath Damodaran (NYU Stern), Applied Corporate Finance, preface: "It classifies all decisions made by any
 *    business into three groups": where to invest (the investment decision), "where and how to raise funds"
 *    (the financing decision), and "how much and in what form to return funds back to the owners" (the
 *    dividend decision). The source of "every company, big or small, makes these three money decisions".
 *    https://pages.stern.nyu.edu/~adamodar/New_Home_Page/ACF4E/Preface.htm
 *  - FINRA, "Stocks": "The issuing company may pay dividends, but it doesn't have to"; "Most growth stock
 *    companies tend to plow gains directly back into the company rather than pay dividends."
 *    https://www.finra.org/investors/investing/investment-products/stocks
 *  - SBA, "Manage your finances": a cost-benefit analysis weighs a business decision, new benefits against new
 *    costs; buying with cash "means you'll have less cash available to cover operating expenses ... Make sure
 *    ... that you can actually afford to pay with cash"; with loans "you'll pay more in fees and interest".
 *    https://www.sba.gov/business-guide/manage-your-business/manage-your-finances
 *  - SBA, "Fund your business": "Specify whether you want debt or equity"; investors give money "in exchange
 *    for an ownership share", so "be prepared to give up some portion of both control and ownership of your
 *    company in exchange for funding". https://www.sba.gov/business-guide/plan-your-business/fund-your-business
 *  - BLS Occupational Outlook Handbook, "Financial Managers": they "direct investment activities" and "Help
 *    management make financial decisions"; "Experienced financial managers may advance to become chief
 *    financial officers (CFOs)"; treasurers "oversee investments and other plans to raise capital, such as
 *    issuing stocks or bonds". https://www.bls.gov/ooh/management/financial-managers.htm
 *  - BLS OOH, "Top Executives": "chief financial officers (CFOs) ... manage a specific part of the
 *    organization". https://www.bls.gov/ooh/management/top-executives.htm
 *  - Design: as IF4 (concreteness fading, one story carrying every example, worked example then problem, a
 *    deep "why" question), scratchpad if1-prev/research.json.
 *
 * ONE WORD PER IDEA: "decision" for the three (never "question" once named), Invest / Raise / Return (the cf
 * kit's three signs, L4's "raise money", L8's "return spare cash"), each glossed by its plain question; "lend"
 * and "borrow"; "a piece" and "owner" (shareholder once named); "interest", defined where first used; "extra
 * cash" (never profit or earnings); "bills" (rent and ink).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/cf1-story.ts (Deon is drawn INTO the workroom and shop frames at DEON_AT,
 * cf1-places.ts). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'cf1';
const deckId = (screen: number) => `native:corporate-finance:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums the
 * lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The second printer, and where its money comes from: Sriyan's loan and Sid's piece. */
const LOAN = 1200;
const PIECE = 800;
const PRINTER_COST = LOAN + PIECE; // 2,000
/** Screen 9: a shirt press bought with a loan that costs more interest than the press brings in. */
const PRESS_BRINGS = 60;
const PRESS_INTEREST = 100;
const PRESS_BEHIND = PRESS_INTEREST - PRESS_BRINGS; // 40, the answer
const PRESS_BOTH = PRESS_INTEREST + PRESS_BRINGS; // 160, the slip of adding the two
/** Challenge 4: the same rule with no story names, this time the buy brings in more than its loan costs. */
const OVEN_BRINGS = 80;
const OVEN_INTEREST = 50;
const OVEN_AHEAD = OVEN_BRINGS - OVEN_INTEREST; // 30, the answer
const OVEN_BOTH = OVEN_BRINGS + OVEN_INTEREST; // 130
/** $1,200 style, without toLocaleString (its output depends on the engine's Intl data). */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/*
 * THE STAGE (spec.md section 4). Sriyan, the lender, always on the LEFT facing right; Sid, the owner, always on
 * the RIGHT facing left; Deon drawn into the frame in the middle. Lending comes from one side and owning from
 * the other, so no hand-off ever crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand at x 19..20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand at x 59..60 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body and the
 * motion pin needs no allowance for it.
 */
const SRI_HAND = at(21, Y + 10);
const SID_HAND5 = at(54, Y + 10); // a 5-wide paper or card
const SID_HAND6 = at(53, Y + 10); // a 6-wide coin
const SID_COIN = at(55, Y + 10); // the 4-wide coin paid to him
/* Deon is frame art at (33, 22), 14x15, his hands on the counter's ends: money handed to him lands there. */
const DEON_L = at(28, 33);
const DEON_R = at(45, 33);
/**
 * On the counter: the bills by its left end, the kept cash beside them, in front of Deon's left hand. One pixel
 * apart, not touching: a stamp swells to 1.08, and touching boxes would meet mid-swell.
 */
const BILLS = at(22, 28);
const CASH = at(30, 31);
/** In the workroom: the empty bench spot right of Deon where printer 2 goes; the order boxes on the floor. */
const PRINTER_2 = at(50, 29);
const ORDERS = at(5, 37);
const SHIRTS = at(63, 30);
/** Pixel Atlas floats on clear wallpaper: left of the workroom lamp, right of the shop's sign. */
const ATLAS_WORK = at(23, 6);
const ATLAS_SHOP = at(43, 5);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Labels live on the floor lane (y 46, rows 46 to 52) so a pill never sits on an actor. Checked at 4x. */
const FLOOR = 46;
const label = (id: string, text: string, x: number, tone: StoryLabel['tone'] = 'ink'): StoryLabel => ({ id, text, at: at(x, FLOOR), tone });

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A shop with a problem comes before any
// word (concreteness fading), and the same shop carries every example after it. Each beat is one decision,
// in the order a company meets them: what to buy, where the money comes from, what to do with the extra.
// investor.gov "Stocks": "Companies issue stock to get money for various things, which may include ...
// Enlarging facilities or building new ones". https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// investor.gov "What is Risk?": a stock is "a piece of ownership in a company"; with a bond "you are loaning
// money to a company". https://www.investor.gov/introduction-investing/investing-basics/what-risk
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Moon Tees grows up',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Moon Tees grows up',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'workroom',
            caption: 'Deon runs Moon Tees, a T-shirt shop on Elm Street. Orders pile up, and his one printer is too slow.',
            a11y: "Deon at the print bench in Moon Tees' workroom. His one printer is busy, and a stack of order boxes appears on the floor. Atlas blinks.",
            cast: [
              still('atlas', ATLAS_WORK),
              { actor: 'atlas', do: 'play', at: ATLAS_WORK, atMs: 500 },
              { actor: 'orders', do: 'stamp', at: ORDERS, atMs: 1100 },
            ],
          },
          {
            frame: 'workroom',
            // "Let's say": a made-up number said as one, never a bare "Say", which reads as an instruction.
            caption: `Decision 1: what to buy? Let's say a second printer costs ${usd(PRINTER_COST)}. It could make more shirts.`,
            a11y: 'A dashed outline of a second printer fades in on the bench to the right of Deon, where a new one could go. Atlas blinks at it.',
            cast: [
              still('atlas', ATLAS_WORK),
              still('orders', ORDERS),
              { actor: 'printer-ghost', do: 'enter', at: PRINTER_2, atMs: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_WORK, atMs: 1000 },
            ],
          },
          {
            frame: 'shop',
            // The one line that introduces the friends. Both walk in at once from opposite sides, so neither
            // crosses the other or Deon; each coin rides its walker's hand (same start, length, gait, offset).
            caption: `Decision 2: where does the money come from? His friends help. Sriyan lends ${usd(LOAN)}. Sid pays ${usd(PIECE)} to own a piece.`,
            a11y: 'Sriyan walks in from the left and Sid from the right, each with a gold coin. Deon hands Sriyan a teal loan paper and Sid a purple card, a piece of Moon Tees.',
            labels: [label('sriyan', 'Lender', 5), label('sid', 'Owner', 53, 'accent')],
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'coin-a', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'coin-b', do: 'enter', walk: true, from: at(OFF_R - 6, Y + 10), at: SID_HAND6, ms: 900 },
              { actor: 'coin-a', do: 'slide', at: DEON_L, atMs: 1300, ms: 450 },
              { actor: 'coin-b', do: 'slide', at: DEON_R, atMs: 1300, ms: 450 },
              { actor: 'coin-a', do: 'exit', atMs: 1800 },
              { actor: 'coin-b', do: 'exit', atMs: 1800 },
              { actor: 'note', do: 'slide', from: DEON_L, at: SRI_HAND, atMs: 2100, ms: 450 },
              { actor: 'piece', do: 'slide', from: DEON_R, at: SID_HAND5, atMs: 2100, ms: 450 },
            ],
          },
          {
            frame: 'workroom',
            caption: 'Deon buys the second printer. Now Moon Tees can make more shirts, and it sells more too.',
            a11y: 'The second printer lands on the bench beside Deon and glints. The order boxes are gone, and a stack of folded shirts appears at the bench end. Atlas hops.',
            cast: [
              still('atlas', ATLAS_WORK),
              { actor: 'printer-2', do: 'stamp', at: PRINTER_2, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(58, 28), atMs: 1000 },
              { actor: 'shirts', do: 'stamp', at: SHIRTS, atMs: 1200 },
              { actor: 'atlas', do: 'play', at: ATLAS_WORK, atMs: 1500 },
            ],
          },
          {
            frame: 'shop',
            // "Deon keeps some": the kept cash stays on the counter; the coin to Sid is the payout. Sid's card is
            // not in his hand here, so the coin has a hand to land beside.
            caption: 'Extra cash piles up. Decision 3: what to do with it? Deon keeps some, and pays some to Sid, an owner.',
            a11y: "A stack of cash appears on the counter by Deon's left hand. A small gold coin slides from Deon to Sid. Sriyan holds his loan paper. Atlas hops.",
            labels: [label('sriyan', 'Lender', 5), label('kept', 'Kept', 27), label('sid', 'Owner', 53, 'accent')],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              { actor: 'cash', do: 'stamp', at: CASH, atMs: 200 },
              { actor: 'coin-own', do: 'enter', from: at(46, 33), at: SID_COIN, atMs: 1000, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1700 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, the story's middle decision ──────────────────────────────────────── */
// Recall rung. Each option is one of the story's three decisions in its plain words; the trap is "what to buy",
// because the $800 did end up in a printer. investor.gov "What is Risk?" (a piece of ownership).
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  // "Was that part of", not "did his money help with": his money did help pay for the printer, so "help
  // with" made "What to buy" defensible too.
  question: `Example: Sid paid ${usd(PIECE)} to own a piece of Moon Tees. Which decision was that part of?`,
  options: ['Where the money comes from', 'What to buy', 'What to do with extra cash'],
  correct: 0,
  explanationCorrect: `Right. Sid's ${usd(PIECE)} is part of where the money for the printer came from. The printer itself was what to buy.`,
  explanationWrong: `It's where the money comes from: Sid's ${usd(PIECE)} helped pay for the printer. The printer itself was what to buy.`,
  explainWhenRight: true,
  // Sid with his card, alone: the printer would point at "what to buy". No labels.
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Sid stands at the Moon Tees counter holding his purple card, a piece of Moon Tees, with Deon behind the counter.',
    cast: [still('sid', SID), still('piece', SID_HAND5)],
  },
};

/* ── Screen 3: the three decisions, named ────────────────────────────────────────────────────── */
// Shown (the story), now named and ordered: the board lights one plaque per chip, cumulatively, with the story's
// own thing under each (the printer; the loan paper and the card; a coin), so each name is tied to a picture the
// learner has already seen. The signs are the cf kit's (the three doors of this lesson's opener).
// The invest rule: SBA "Manage your finances", a cost-benefit analysis weighs new benefits against new costs.
// https://www.sba.gov/business-guide/manage-your-business/manage-your-finances
// "Borrow it, or sell pieces of itself": investor.gov "Bonds" (borrowers "raise money from investors willing to
// lend them money") and "Stocks" ("Companies issue stock to get money"); SBA "Fund your business" ("debt or
// equity"). The return decision: investor.gov "Stocks" (dividends), FINRA "Stocks" ("plow gains directly back
// into the company rather than pay dividends").
/** Pixel Atlas floats over the lit plaque; each label sits under its plaque's thing on the wainscot. */
const BOARD_ATLAS = [at(8, 5), at(34, 5), at(60, 5)];
const SIGNS = [at(11, 20), at(37, 20), at(63, 20)];
const LEDGE = { printer: at(8, 29), note: at(34, 31), piece: at(41, 31), coin: at(63, 31) };
const boardLabels = (lit: 0 | 1 | 2): StoryLabel[] =>
  (
    [
      ['invest', 'Invest', 6],
      ['raise', 'Raise', 33],
      ['return', 'Return', 58],
    ] as const
  ).map(([id, text, x], i) => label(id, text, x, i === lit ? 'accent' : i < lit ? 'ink' : 'muted'));
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'The big idea',
  title: 'Three money decisions',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Moon Tees' three decisions",
        artKey: ART,
        // No made-up figure on this card, so the footer is the claim the whole lesson rests on. Damodaran,
        // Applied Corporate Finance: "It classifies all decisions made by any business into three groups".
        // https://pages.stern.nyu.edu/~adamodar/New_Home_Page/ACF4E/Preface.htm
        footer: 'Every company, big or small, makes these three money decisions.',
        states: [
          {
            chip: 'Invest',
            frame: 'board',
            caption: 'Invest: decide what to buy. A printer is worth it if it brings back more money than it costs.',
            a11y: 'The first plaque lights up with a green sprout, and a printer appears on the ledge below it. Atlas floats above.',
            labels: boardLabels(0),
            cast: [
              { actor: 'atlas', do: 'slide', at: BOARD_ATLAS[0] },
              { actor: 'sign-invest', do: 'stamp', at: SIGNS[0] },
              { actor: 'printer-board', do: 'stamp', at: LEDGE.printer, atMs: 300 },
            ],
          },
          {
            chip: 'Raise',
            frame: 'board',
            caption: 'Raise: decide where the money comes from. A company can borrow it, or sell pieces of itself.',
            a11y: 'The middle plaque lights up with a blue bank, and a teal loan paper and a purple card appear below it. Atlas floats over.',
            labels: boardLabels(1),
            cast: [
              { actor: 'atlas', do: 'slide', at: BOARD_ATLAS[1] },
              still('sign-invest', SIGNS[0]),
              still('printer-board', LEDGE.printer),
              { actor: 'sign-raise', do: 'stamp', at: SIGNS[1] },
              { actor: 'note-board', do: 'stamp', at: LEDGE.note, atMs: 300 },
              { actor: 'piece-board', do: 'stamp', at: LEDGE.piece, atMs: 400 },
            ],
          },
          {
            chip: 'Return',
            frame: 'board',
            caption: 'Return: decide what to do with extra cash. Keep it to grow, or pay some to the owners.',
            a11y: 'The last plaque lights up with a gold coin and an arrow, and a gold coin appears below it. All three plaques are lit. Atlas floats over.',
            labels: boardLabels(2),
            cast: [
              { actor: 'atlas', do: 'slide', at: BOARD_ATLAS[2] },
              still('sign-invest', SIGNS[0]),
              still('printer-board', LEDGE.printer),
              still('sign-raise', SIGNS[1]),
              still('note-board', LEDGE.note),
              still('piece-board', LEDGE.piece),
              { actor: 'sign-return', do: 'stamp', at: SIGNS[2] },
              { actor: 'coin-board', do: 'stamp', at: LEDGE.coin, atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Corporate finance',
      // The raw lesson's own definition in plain words ("three questions about cash"), the one lesson 2 recalls.
      plain: 'How a company decides what to buy, where its money comes from, and what to do with extra cash.',
      scene: { archetype: 'fork', accent: 'green', explain: 'Invest, raise and return: three decisions.', story: { artKey: ART, still: 'three' } },
    },
    {
      kind: 'term',
      term: 'CFO',
      // BLS "Financial Managers": they "direct investment activities" and "Help management make financial
      // decisions"; the experienced ones "may advance to become chief financial officers (CFOs)"; treasurers plan
      // "to raise capital, such as issuing stocks or bonds". https://www.bls.gov/ooh/management/financial-managers.htm
      // BLS "Top Executives": CFOs "manage a specific part of the organization". https://www.bls.gov/ooh/management/top-executives.htm
      plain: "Short for chief financial officer: the person who leads a big company's money decisions.",
      // The picture is the course's CFO from the opener, a stranger, so the line says whose job it is at each.
      scene: { archetype: 'scale', accent: 'green', explain: "This is a big company's CFO. At Moon Tees, Deon does this job himself.", story: { artKey: ART, still: 'cfo' } },
    },
  ],
};

/* ── Screen 4: raising money ─────────────────────────────────────────────────────────────────── */
// The two ways in, one per chip, then side by side: a promise to pay back (lending) against no payback but a
// share of the company (owning). New here: interest, defined where it is first used, and "even in slow months"
// (screen 5 asks it). The idea card joins this screen to screen 3's invest rule: a loan's interest is a cost.
// investor.gov "Bonds": the borrower "promises to pay you a specified rate of interest ... and to repay";
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds
// investor.gov "Stocks": "a share of ownership in a company"; https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
// SBA "Fund your business": money "in exchange for an ownership share", giving up "some portion of both control
// and ownership". https://www.sba.gov/business-guide/plan-your-business/fund-your-business
// SBA "Manage your finances": with loans "you'll pay more in fees and interest".
// https://www.sba.gov/business-guide/manage-your-business/manage-your-finances
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Raise',
  title: 'Raising money',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two ways to raise money',
        artKey: ART,
        footer: 'Example company and numbers. Real companies borrow and sell pieces too.',
        states: [
          {
            chip: 'Borrow',
            frame: 'shop',
            caption: 'Borrow: Moon Tees must pay Sriyan back, plus interest (extra for using his money), even in slow months.',
            a11y: 'Sriyan hands Deon a gold coin, his 1,200 dollar loan, and Deon hands back a teal loan paper.',
            labels: [label('lent', `Lent ${usd(LOAN)}`, 5)],
            cast: [
              still('sriyan', SRI),
              still('coin-a', SRI_HAND),
              { actor: 'coin-a', do: 'slide', at: DEON_L, ms: 450 },
              { actor: 'coin-a', do: 'exit', atMs: 500 },
              // An `enter`, not a slide: on a re-tap the paper hides at once instead of showing under the coin.
              { actor: 'note', do: 'enter', from: DEON_L, at: SRI_HAND, atMs: 850, ms: 450 },
            ],
          },
          {
            chip: 'Sell a piece',
            frame: 'shop',
            // "Does not have to", never "never": a company promises to repay a loan, not an owner (SEC "Stocks
            // vs. Bonds"), yet it may still pay owners (beat 5) or buy pieces back (L8), so "never" would be false.
            caption: 'Sell a piece: Moon Tees does not have to pay Sid back. Instead, Sid now owns part of Moon Tees.',
            a11y: 'Sid hands Deon a gold coin, 800 dollars, and Deon hands back a purple card: a piece of Moon Tees.',
            labels: [label('paid', `Paid ${usd(PIECE)}`, 50)],
            cast: [
              still('sid', SID),
              still('coin-b', SID_HAND6),
              { actor: 'coin-b', do: 'slide', at: DEON_R, ms: 450 },
              { actor: 'coin-b', do: 'exit', atMs: 500 },
              { actor: 'piece', do: 'enter', from: DEON_R, at: SID_HAND5, atMs: 850, ms: 450 },
            ],
          },
          {
            chip: 'Side by side',
            frame: 'shop',
            // The promise is the difference: SEC "Stocks vs. Bonds", the issuer of a bond "promises to return your
            // money, plus pay you interest"; common stock carries "no guarantee of dividend payments", and "If the
            // company does well, it may make enough profits to pay you". https://www.sec.gov/rss/your_money/stocks_vs_bonds.htm
            caption: 'A lender is promised money back, plus interest. An owner gets no promise, but gains if Moon Tees does well.',
            a11y: 'Sriyan holds his teal loan paper on the left and Sid his purple card on the right, with Deon at the counter between them.',
            labels: [label('lent', 'Paid back', 5), label('paid', 'Part owner', 49, 'accent')],
            cast: [still('sriyan', SRI), still('note', SRI_HAND), still('sid', SID), still('piece', SID_HAND5)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Debt',
      plain: 'Money a company borrowed. It must pay it back, plus interest, on time.',
      scene: { archetype: 'debt', accent: 'green', explain: "Sriyan's loan is debt for Moon Tees.", story: { artKey: ART, still: 'loan' } },
    },
    {
      kind: 'term',
      term: 'Shareholder',
      // investor.gov "Stocks": stock "gives stockholders a share of ownership in a company".
      plain: 'Someone who owns a piece of a company. Each piece is called a share.',
      scene: { archetype: 'split', accent: 'green', explain: 'Sid is a shareholder in Moon Tees.', story: { artKey: ART, still: 'owner' } },
    },
    {
      kind: 'idea',
      // The setup for lesson 3's cost of capital, without the term: SBA's "you'll pay more in fees and interest"
      // joined to screen 3's "worth it if it brings back more than it costs".
      title: 'Borrowing has a cost',
      body: 'A printer bought with a loan is worth it only if it brings in more than the interest.',
      scene: { archetype: 'threshold', accent: 'green', explain: 'The interest is part of what the printer costs.', story: { artKey: ART, still: 'cost' } },
    },
  ],
};

/* ── Screen 5: quick check, compare the lender and the owner ─────────────────────────────────── */
// Compare rung: screen 4's promise against no promise, in the slow month the Borrow state named. The wrong
// options are the two halves of "owners get paid back too". investor.gov "Bonds" (the promise to pay).
const s5: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Moon Tees has a slow month and sells few shirts. Who must it still pay?',
  options: ['Sriyan, the lender', 'Sid, the owner', 'Both of them equally'],
  correct: 0,
  explanationCorrect: 'Right. A loan must be paid back, plus interest, in slow months too. Moon Tees never promised Sid any payment.',
  explanationWrong: "It's Sriyan, the lender. Moon Tees must pay its loan in slow months too, but it never promised Sid, an owner, anything.",
  explainWhenRight: true,
  // The slow night the question names, both friends holding what they got. No labels: they would hint.
  scene: {
    artKey: ART,
    frame: 'shop-slow',
    a11y: 'A slow, rainy night at Moon Tees. Sriyan holds his teal loan paper and Sid his purple card, with Deon at the counter.',
    cast: [still('sriyan', SRI), still('note', SRI_HAND), still('sid', SID), still('piece', SID_HAND5)],
  },
};

/* ── Screen 6: what to do with extra cash ────────────────────────────────────────────────────── */
// The return decision, cumulative: bills first, then keep some, then pay owners. Shown in the order a company
// meets them, so "pay it all out" is visibly the last and smallest step, never the only one.
// SBA "Manage your finances": spending cash leaves "less cash available to cover operating expenses ... Make
// sure ... that you can actually afford to pay with cash". https://www.sba.gov/business-guide/manage-your-business/manage-your-finances
// FINRA "Stocks": companies "plow gains directly back into the company rather than pay dividends", and a company
// "may pay dividends, but it doesn't have to". https://www.finra.org/investors/investing/investment-products/stocks
// investor.gov "Stocks": dividends "come when the company distributes some of its earnings to stockholders".
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Return',
  title: 'Extra cash',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What to do with extra cash',
        artKey: ART,
        footer: 'Example company. Companies choose how much cash to keep and how much to pay out.',
        states: [
          {
            chip: 'Bills first',
            frame: 'shop',
            // Sriyan's loan is among the bills, so this screen builds on screens 4 and 5 (a loan is paid in slow
            // months too) and the payout to Sid in beat 5 never looks like it skipped the lender.
            caption: "First, Moon Tees keeps enough cash to pay its bills, like rent, ink and Sriyan's loan.",
            a11y: "A clipboard of bills appears on the counter by Deon's left hand. Sid waits on the right.",
            labels: [label('bills', 'Bills', 19)],
            cast: [still('sid', SID), { actor: 'bills', do: 'stamp', at: BILLS, atMs: 200 }],
          },
          {
            chip: 'Keep some',
            frame: 'shop',
            caption: 'It can also keep some cash to grow later, like saving up for a bigger shop.',
            a11y: 'A stack of cash appears beside the bills on the counter. Sid waits on the right.',
            labels: [label('bills', 'Bills', 19), label('kept', 'Kept', 32)],
            cast: [still('sid', SID), still('bills', BILLS), { actor: 'cash', do: 'stamp', at: CASH, atMs: 200 }],
          },
          {
            chip: 'Pay owners',
            frame: 'shop',
            caption: 'Return: it can pay some to owners like Sid. Cash paid out leaves Moon Tees for good.',
            a11y: 'A small gold coin slides from Deon to Sid. The bills and the kept cash stay on the counter.',
            labels: [label('bills', 'Bills', 19), label('kept', 'Kept', 32), label('sid', 'To Sid', 52, 'accent')],
            cast: [
              still('sid', SID),
              still('bills', BILLS),
              still('cash', CASH),
              // 300ms in, so on a re-tap from another chip nothing it passes is still fading.
              { actor: 'coin-own', do: 'enter', from: at(46, 33), at: SID_COIN, atMs: 300, ms: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // The lesson in one sentence, and nobody in it is told what to do (CONSTITUTION 3.3).
      body: 'Every company decides what to buy, how to pay for it, and what to do with extra cash.',
      scene: { archetype: 'income', accent: 'green', story: { artKey: ART, still: 'payout' } },
    },
  ],
};

/* ── Screen 7: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition is the
// Learn card's own, so there is one meaning. Every `ask` is a NEW situation (a bakery, a toy company, the bakery
// next door) with no term word in it, so the quiz tests the idea, not a keyword match.
// Sources as on screens 3 and 4 (BLS, investor.gov, SBA).
const s7: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Corporate finance',
      definition: 'How a company decides what to buy, where its money comes from, and what to do with extra cash.',
      example: `Example: Moon Tees chose a printer, raised ${usd(PRINTER_COST)} for it, and paid some extra cash to Sid.`,
      sentence: 'Every company, big or small, makes these three decisions.',
      ask: "Which words fit? A bakery's three big money choices: a new oven, a bank loan to pay for it, and what to do with its extra cash.",
    },
    {
      term: 'CFO',
      definition: "Short for chief financial officer: the person who leads a big company's money decisions.",
      example: "Example: a big shoe company's CFO helps decide whether to borrow for a new factory.",
      sentence: 'At Moon Tees, Deon does this job himself.',
      ask: 'Which word fits? At a huge toy company, she leads every big choice about how its money is used.',
    },
    {
      term: 'Debt',
      definition: 'Money a company borrowed. It must pay it back, plus interest, on time.',
      example: `Example: Sriyan's ${usd(LOAN)} loan is money Moon Tees owes until it pays him back.`,
      sentence: 'A company must pay it back even in slow months.',
      ask: 'Which word fits? A bakery borrowed from a bank, and now it pays the bank back each month, plus a little extra.',
    },
    {
      term: 'Shareholder',
      definition: 'Someone who owns a piece of a company. Each piece is called a share.',
      example: `Example: Sid paid ${usd(PIECE)} for a piece of Moon Tees, so he owns part of it.`,
      sentence: 'A company never has to pay its owners back.',
      // A neighbour, not Deon: a vocab ask is no place to give the cast a new story fact.
      ask: 'Which word fits? A neighbor pays a bakery for a small piece of it, so now she owns part of the bakery.',
    },
  ],
};

/* ── Practice (screens 8 to 11) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). They climb: apply a name to a new purchase, compute and compare, explain why.

// Apply rung: a new thing bought with a new kind of loan, and the question asks about the loan, not the thing.
// The bike in the picture is the invest decision, the tempting wrong answer, so the picture shows the situation
// without giving the answer. Each option carries its plain question, so the names need not be remembered cold.
// investor.gov "Bonds" (borrowing raises money); SBA "Fund your business" (debt is one way to fund a business).
const s8: NativeChoiceStep = {
  type: 'quiz',
  question: 'Moon Tees takes a bank loan to buy a delivery bike. Taking the loan is which decision?',
  options: ['Raise: where money comes from', 'Invest: what to buy', 'Return: what to do with extra cash'],
  correct: 0,
  explanation: 'The loan is where the money comes from, so taking it is the raise decision. Buying the bike is the invest decision.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'A teal delivery bike with a Moon Tees crate is parked inside the shop by the counter, with Deon behind it.',
    cast: [still('bike', at(5, 32))],
  },
};

// Compute and compare rung: screen 4's idea card ("worth it only if it brings in more than the interest") on new
// numbers that come out the other way. $60 ahead ignores the interest; $160 ahead adds the cost to the gain.
// SBA "Manage your finances" (benefits against costs; loans cost interest).
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a shirt press would bring in ${usd(PRESS_BRINGS)} a year. Its loan costs ${usd(PRESS_INTEREST)} a year in interest. What happens each year?`,
  options: [`Moon Tees is ${usd(PRESS_BEHIND)} behind`, `Moon Tees is ${usd(PRESS_BRINGS)} ahead`, `Moon Tees is ${usd(PRESS_BOTH)} ahead`],
  correct: 0,
  explanation: `It brings in ${usd(PRESS_BRINGS)} but pays ${usd(PRESS_INTEREST)} in interest, so it ends up ${usd(PRESS_BEHIND)} behind each year. A buy with a loan is worth it only if it brings in more than the interest.`,
  explainWhenRight: true,
  // The workroom with both printers and the press on the bench's end; no labels: a figure would hint.
  scene: {
    artKey: ART,
    frame: 'workroom',
    a11y: "Moon Tees' workroom: Deon between his two printers, and a shirt press with a white shirt on it at the end of the bench.",
    cast: [still('printer-2', PRINTER_2), still('press', at(62, 28))],
  },
};

// Explain rung (IES Rec. 7, deep explanatory question): needs screen 6's three steps together. The wrong options
// are the lender and owner mix-up (screen 4: interest is what a lender gets, never an owner) and a made-up rule.
// "Owners can never get cash" was cut: beat 5 had just shown Sid paid, so it was no distractor at all.
// SBA "Manage your finances" (cash for operating expenses); FINRA "Stocks" (gains plowed back into the company).
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: 'Why might Moon Tees keep some extra cash instead of paying it all to its owners?',
  options: ['To pay bills and grow', 'To pay Sid interest', 'The law bans paying owners'],
  correct: 0,
  explanation: "Kept cash can pay next month's bills and help Moon Tees grow. Sid is an owner, not a lender, so he gets no interest. No law bans paying owners.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'At the Moon Tees counter, a stack of cash sits by Deon, and Sid, an owner, waits on the right.',
    cast: [still('cash', CASH), still('sid', SID)],
  },
};

// Whole-lesson retrieval: one statement per decision plus the lender and owner contrast, 2 true and 2 false, each
// explaining itself. Statement 1 is the raw lesson's own misconception ("which stocks the company should buy").
const s11: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The board with all three plaques lit: the four statements walk the whole board.
  // Rows 16 to 48, not the default 18 to 50: the plaques start on row 18, so the default band put their gold
  // frames' top rows in the question feather.
  scene: { artKey: ART, frame: 'three', band: [16, 48], a11y: "Moon Tees' wall with all three decision plaques lit, the printer, the loan paper, the card and a coin on the ledge." },
  statements: [
    { s: 'For a company, the invest decision means buying stocks.', a: false, explanation: "It means buying things the company uses to bring in more money, like Moon Tees' second printer." },
    { s: 'Borrowing means paying the money back later, plus interest.', a: true, explanation: 'A lender like Sriyan gets back what he lent, plus interest, in good months and slow ones.' },
    { s: 'If a company sells a piece of itself, it must pay that money back.', a: false, explanation: 'It does not have to. The buyer, like Sid, becomes an owner instead.' },
    { s: "Cash paid to owners can't be used later for bills or growing.", a: true, explanation: 'Cash paid out leaves the company for good, so Moon Tees cannot spend it later.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest.
const challenge: ChallengeQuestion[] = [
  {
    // The raw lesson's challenge 1 (issuing shares is a financing decision), in this lesson's words.
    question: 'A company sells pieces of itself to new owners to pay for a new factory. Selling the pieces is which decision?',
    options: ['Raising money', 'Investing', 'Returning cash'],
    correct: 0,
    explanation: 'Selling pieces of the company is one way to raise money. Building the factory with that money would be the invest decision.',
  },
  {
    // The raw lesson's challenge 2 (spending on warehouses is an investment decision), with no real company.
    question: 'A shoe company spends its cash on a machine that will make more shoes to sell. Which decision is that?',
    options: ['Investing', 'Raising money', 'Returning cash'],
    correct: 0,
    explanation: 'Spending now on something that can bring back more money later is the invest decision.',
  },
  {
    // The raw lesson's challenge 3 (paying cash to shareholders is the dividend decision).
    question: 'A company has extra cash and pays some of it to its owners. Which decision is that?',
    options: ['Returning cash', 'Raising money', 'Investing more'],
    correct: 0,
    explanation: 'Paying extra cash to owners is the return decision. That cash leaves the company for good.',
  },
  {
    // Screen 9's rule on new numbers that come out ahead this time, so the answer is not always "behind".
    question: `Example: a bakery borrows to buy an oven. The loan costs ${usd(OVEN_INTEREST)} a year in interest. The oven brings in ${usd(OVEN_BRINGS)} a year. What happens?`,
    options: [`It ends up ${usd(OVEN_AHEAD)} ahead`, `It ends up ${usd(OVEN_BRINGS)} ahead`, `It ends up ${usd(OVEN_BOTH)} ahead`, `It ends up ${usd(OVEN_INTEREST)} behind`],
    correct: 0,
    explanation: `${usd(OVEN_BRINGS)} in, minus ${usd(OVEN_INTEREST)} of interest, leaves it ${usd(OVEN_AHEAD)} ahead each year: the oven brings in more than its loan costs.`,
  },
  {
    // Warmup recall pool only (the first 4 are asked): screen 4 in one line.
    question: 'What is the main difference between borrowing money and selling a piece of a company?',
    options: ['Only the loan must be paid back', 'Only the piece must be paid back', 'Neither must be paid back', 'Both must be paid back, plus interest'],
    correct: 0,
    explanation: 'A loan must be paid back, plus interest. Money from selling a piece does not have to be paid back, and the buyer becomes an owner.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is a
 * made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(PRINTER_COST),
    usd(LOAN),
    usd(PIECE),
    usd(PRESS_BRINGS),
    usd(PRESS_INTEREST),
    usd(PRESS_BEHIND),
    usd(PRESS_BOTH),
    usd(OVEN_BRINGS),
    usd(OVEN_INTEREST),
    usd(OVEN_AHEAD),
    usd(OVEN_BOTH),
  ],
};

export const lesson: NativeLesson = {
  key: 'corporate-finance:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'f0f664ab', title: 'What Is Corporate Finance?', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'What Is Corporate Finance?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11],
  challenge,
};

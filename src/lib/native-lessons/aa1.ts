/**
 * Applied Accounting lesson 1, "The Language of Accounting", rewritten for the phone ("Deon's messy notebook").
 *
 * OWNER DECISION (Sriyan). On 2026-10-28 he asked to "finish doing the visual new types of story lessons for the
 * other pathways", set the goal "keep working until you finish all pathways", and that night said "Run euphoria
 * lessons workflow for Iphone app". Lesson 1 of each remaining pathway becomes an interactive pixel story lesson,
 * modelled on Investing Fundamentals (native-lessons/if1.ts to if25.ts). His words for those stories hold here:
 * "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make them super quality
 * though, and blend better in the screen rather than just like a square floating." "Make sure the stories are
 * clean and polished, and the animations don't have any overlaps. Make sure the questions make sense and
 * actually build up knowledge throughout. It should be building on each other, not just throwing concepts at
 * them." On quiz pictures: "rather keep pics", then "cut the dialogue": every question keeps its full picture
 * and its words fit an iPhone 17. This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside
 * the native app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should do
 * with money, only what happens (3.3); no em or en dashes (section 4). Build spec: scratchpad stories/aa1/spec.md
 * (2026-10-28).
 *
 * REVIEW ROUND (2026-10-29): a 13 year old's read through the phone view, a fresh fetch of every cited page and a
 * look at every beat, state and strip rendered with its cast moved these, each for the reason noted beside it:
 * beat 3 says Sriyan lent Moon Tees money (screen 2, the Liability card and the vocab lean on it, and a learner who
 * starts here met it nowhere); beat 5's owners' bar sweeps in from the board's edge and both ends glint (it had
 * nudged 10 pixels); "Pays a bill" leaves dashed outlines (the Double entry still's own picture); "Pays later"
 * glints at its 2-pixel slivers; screen 6 asks "What goes up" (its "which two things" ruled out "Only its cash" by
 * grammar); the Double entry card says "both sides always stay equal" (not "the books") and names Luca Pacioli
 * (lesson 10 recalls him); screen 9's strip keeps the Moon Tees sign whole and its street agrees with BS1's big
 * shop next door; screen 10 is a "shirt press" in CF1's workroom; screen 12 ends on the takeaway's office picture
 * (it was screen 2's shop strip again); the month's cash and bills stand clear of Deon; s12's debit reason drops
 * "entry". In the art, the bars' and chalk's W and N are drawn wider (the kit's read "OHnS" at 4x).
 *
 * CHECK ROUND (2026-10-29, a second reader, fact, art and canon pass; scratchpad stories/aa1/check.md): the Owners'
 * share card's figures say "Example"; the Liability vocab ask drops its untagged "$300"; the Pacioli line says "a
 * math book" (his treatise is a section of one) and drops the untaught "bookkeeping"; the month's profit "adds to
 * cash" only as this month's (profit and cash are not the same thing); Expense says "ink", not "supplies" (the
 * Asset card's word); the Asset vocab line shows cash swapped for a machine before screen 10 asks it; screen 12's
 * strip is the chalk T (it repeated screen 2's framing) and its first statement adds "even when it owes money";
 * challenge 2 asks about "each side"; the month's cash left is one bundle, not two (it is $200 of $900). Also: beat 3
 * reads "sorts each line into ... like his loan to the shop"; a bill is paid, not "paid back"; challenge 4 says
 * "errors", not "a slip"; screen 2's and 4's a11y lines name only what their strips show; and the board's two gold
 * dust specks moved off the chalk headings (one sat between N and S, so OWNS read "OWN'S").
 *
 * STANDS ALONE. It is lesson 1 of its pathway and a learner may open it first: the friends are introduced in one
 * line (story beat 1), nothing points at another course's lesson, and nothing is asked that this lesson has not
 * shown. The canon is kept: Deon runs Moon Tees, a T-shirt shop on Elm Street; Sriyan, the careful one, writes
 * things down and lent Moon Tees $1,200 (cf1.ts); Sid, the bold one, goes with a hunch; Moon Tees has two
 * printers (cf1.ts) and pays its helpers (pf1.ts: Sid and Sriyan work there). The shop and the workroom are CF1's
 * own drawings, and Elm Street is IF16's with BS1's big shop next door on the right (aa1-story.ts says why), so
 * Moon Tees and its street look the same as in every course.
 *
 * THE IDEA. Deon scribbles every sale and bill in one messy notebook, so nobody can tell how Moon Tees is doing.
 * Sriyan sorts it into what Moon Tees owns and what it owes, and draws both as two bars on the back office
 * board. Sid's hunch ("Moon Tees is rich!") meets the gap: part of what it owns was paid for with money it still
 * owes, and only the rest belongs to its owners. The owners' part slides into the gap and the bars match. Then,
 * one idea per screen, each shown in a picture before it is named: asset, liability and the owners' share; the
 * accounting equation and double entry (every change written twice, so the bars keep matching), with debit and
 * credit as the two sides' names; revenue and expense, and profit adding to the owners' share.
 *
 * WHAT LATER LESSONS ASSUME (lessons 2 to 25 stay synced; course data grep, 2026-10-28): lesson 2 opens "Lesson
 * 1 handed you three raw totals in Assets = Liabilities + Equity" (screens 1, 3, 5, 8); lesson 3 says net income
 * "lands in retained earnings, the equity side of the equation from lesson 1" (screen 7's Profit state); revenue
 * and expenses run through lessons 2 to 5 (screen 7; lesson 3 defines them in full); lesson 6 uses Dr. and Cr.
 * and T-accounts without defining them, and lesson 10 recalls "Pacioli's 1494 double-entry system" and "Debits =
 * Credits" (screen 5's Double entry card and Debit and credit card). Trial balance, general ledger, journal entry
 * and the accounting cycle are lesson 6's own terms, so they are left to it.
 *
 * PIN CONFLICT, FOR THE LEAD: native-lesson-pin's JARGON list refuses "equity" in any learner string, and equity
 * is the E of the equation lessons 2 to 25 use about 300 times. So the third part is taught as "owners' share",
 * the SEC's own description ("the money that would be left if a company sold all of its assets and paid off all
 * of its liabilities"). If the pin is told this lesson defines it, the Owners' share card and vocab term can be
 * renamed "Equity" with "the owners' share" in their plain lines, and the bridge to lesson 2 is complete.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. No real $ or %
 * figure is shown; the one real number is the year 1494.
 *  - SEC, "Beginners' Guide to Financial Statements" (published 2014-01-12, reviewed 2017-02-06): "Balance sheets
 *    show what a company owns and what it owes at a fixed point in time." "Assets are things that a company owns
 *    that have value." "Assets include physical property, such as plants, trucks, equipment and inventory." "And
 *    cash itself is an asset." "Liabilities are amounts of money that a company owes to others" (such as "money
 *    borrowed from a bank" and "money owed to suppliers for materials"). Shareholders' equity: "the money that
 *    would be left if a company sold all of its assets and paid off all of its liabilities"; "ASSETS = LIABILITIES
 *    + SHAREHOLDERS' EQUITY"; "A company's assets have to equal, or 'balance,' the sum of its liabilities and
 *    shareholders' equity." Revenue: "the total amount of money brought in from sales of products or services";
 *    "the costs and expenses associated with earning that revenue"; equity is "the amount owners invested ... plus
 *    or minus the company's earnings or losses since inception".
 *    https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
 *  - IRS, Publication 583 (12/2024), "Starting a Business and Keeping Records": "In the double-entry system, each
 *    account has a left side for debits and a right side for credits." "It is self-balancing because you record
 *    every transaction as a debit entry in one account and as a credit entry in another." "the total debits must
 *    equal the total credits" "If the amounts do not balance, you have made an error and you must find and correct
 *    it." https://www.irs.gov/publications/p583
 *  - OpenStax (Rice University), Principles of Accounting, Volume 1, 3.4: "the accounting equation must remain
 *    balanced, and assets need to equal liabilities plus equity"; owing a supplier "is a liability" (its $300
 *    utility bill is an expense paid on the spot, so it backs no screen). 3.2: "An increase in revenues will also
 *    contribute toward an increase in retained earnings." "An increase to expenses will contribute toward a
 *    decrease in retained earnings."; a net loss means "the expenses exceeded the revenues". 3.5: Transaction 8,
 *    paying for equipment bought on account (screen 5's "Pays a bill"): "Cash is decreasing because it was used to
 *    pay for the outstanding liability", "this will decrease Accounts Payable"; Transaction 10, one asset up and
 *    another down (screen 10, challenge 3, the Asset vocab line): "total assets change by $0, because the increase
 *    and decrease to assets in the same amount cancel each other out"; a T-account's "debit side (left side)" and
 *    "credit side (right side)".
 *    https://openstax.org/books/principles-financial-accounting/pages/3-4-analyze-business-transactions-using-the-accounting-equation-and-show-the-impact-of-business-transactions-on-financial-statements
 *    https://openstax.org/books/principles-financial-accounting/pages/3-2-define-and-describe-the-expanded-accounting-equation-and-its-relationship-to-analyzing-transactions
 *    https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts
 *  - Library of Congress, "History of Accounting: A Resource Guide", Early History: the first bookkeeping treatise
 *    "was published in Venice in 1494 by Fra Luca Pacioli, traditionally known as the 'Father of Accounting'", and
 *    accountancy "can be traced all the way back to the 13th century" (so the lesson never says he invented it); its
 *    print list names the 1494 work a "Treatise on Double-Entry Book-Keeping" (so "explained it" on the card), "the
 *    bookkeeping section of his book" Summa de Arithmetica, Geometria, Proportioni et Proportionalita (so "a math
 *    book", never "the first book on bookkeeping").
 *    https://guides.loc.gov/history-of-accounting/practice/early-history
 *  - Design: the IF lessons' research base (CESE 2017 schema building and worked examples; IES "Organizing
 *    Instruction and Study", Rec. 2, 4, 5, 7; Fyfe et al. on concreteness fading), as if1.ts and if4.ts record it:
 *    the notebook's things become the two lists, then the two bars, then the words.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's): Enron's $74 billion and $38 billion, WorldCom's $11 billion, "the Big
 * Four audit 99% of the S&P 500", Berkshire's "$900B" and "60+ years", Apple's ledger figures (none checked at a
 * primary source, and all far past day 1); the "record next quarter's revenue" scenario (lesson 24's ethics);
 * the "532 years" slider; which side raises which account (lesson 6); trial balance, general ledger, journal
 * entries and the accounting cycle sort (lesson 6's own terms); "Pacioli invented" (he described an older way).
 *
 * ONE WORD PER IDEA: "owns" and "asset", "owes" and "liability", "owners' share" (never equity, worth or capital),
 * "the accounting equation", "double entry" for writing every change twice, "debit" and "credit" only as the left
 * and right sides, "revenue" (shown first as sales), "expense" (shown first as costs), "profit" for revenue minus
 * expenses and "loss" when it is below zero, "bill" for money owed to a supplier, "loan" for Sriyan's.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. The lead registers it there and
 * its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/aa1-story.ts (Deon is drawn INTO the shop, workroom, office and street frames). Pure data: no React
 * Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'aa1';
const deckId = (screen: number) => `native:applied-accounting:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums the
 * lesson states are computed here, so a changed number can never leave a total that no longer adds up. The bars'
 * widths in aa1-props.ts (BAR_W, 2 scene pixels per $100) are these same amounts: OWNS 56 + cash 4 = 60 = $3,000;
 * OWNERS 32 + OWES 24 + bill 4 = 60.
 */
/** What Moon Tees owns: printers and shirts ($2,800, never itemised: the printers' worth is no lesson's canon), and cash. */
const CASH = 200;
const OWNS = 3000;
/** What it owes: Sriyan's loan (cf1.ts canon, $1,200) and the bill for blank shirts it has not paid yet. */
const LOAN = 1200;
const BILL = 200;
const OWES = LOAN + BILL; // 1,400
const SHARE = OWNS - OWES; // 1,600
/** Screen 5: it pays the shirt bill in cash; then, instead, it gets $100 more shirts and pays next week. */
const PAID_OWNS = OWNS - BILL; // 2,800
const PAID_OWES = OWES - BILL; // 1,200
const MORE = 100;
const MORE_OWNS = OWNS + MORE; // 3,100
const MORE_OWES = OWES + MORE; // 1,500
/** Screen 7: one month of sales and costs. */
const SALES = 900;
const COSTS = 700;
const PROFIT = SALES - COSTS; // 200
const MONTH_OWNS = OWNS + PROFIT; // 3,200
const MONTH_SHARE = SHARE + PROFIT; // 1,800
/** Screens 4 and 6. */
const PHONE_BILL = 50;
const BANK_LOAN = 500;
/** Screen 9: the bakery on Elm Street. */
const BAKERY_OWNS = 5000;
const BAKERY_OWES = 2000;
const BAKERY_SHARE = BAKERY_OWNS - BAKERY_OWES; // 3,000, the answer
const BAKERY_SUM = BAKERY_OWNS + BAKERY_OWES; // 7,000, the slip of adding the two sides
/** Screen 10: a shirt press bought with cash. */
const PRESS = 400;
/** Screen 11: a slow month. */
const SLOW_SALES = 500;
const SLOW_COSTS = 600;
const SLOW_LOSS = SLOW_COSTS - SLOW_SALES; // 100
/** The challenge, with no story names. */
const C1_OWNS = 8000;
const C1_OWES = 3000;
const C1_SHARE = C1_OWNS - C1_OWES; // 5,000
const C2_LOAN = 1000;
const C3_CHAIRS = 300;
const C5_REVENUE = 2000;
const C5_EXPENSES = 1500;
const C5_PROFIT = C5_REVENUE - C5_EXPENSES; // 500
/** $1,200 style, without toLocaleString (its output depends on the engine's Intl data). */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/*
 * THE STAGE (spec.md section 4). In the shop and the office, Sriyan on the LEFT facing right and Sid on the RIGHT
 * facing left, Deon drawn into the middle; things for Deon stand on the counter or desk in front of him. On the
 * board, the two bars: what it owns on top, the owners' share and what it owes below, with every change at the
 * right ends, so nothing has to slide past anything else.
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
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/**
 * Pixel Atlas: right of the shop's moon sign, and perched on the board's chalk tray at its right end, under the
 * bars and clear of every label (at the board's top right it sat on the chalk OWES).
 */
const ATLAS_SHOP = at(43, 5);
const ATLAS_BOARD = at(63, 43);
/*
 * On the counter (top row 37), left of Deon: the notebook, and the loose slips puffing up over it. In front of
 * him its white pages merged into his white tee at 4x, so it lies by his left hand, a column clear of Sriyan's.
 */
const NOTEBOOK = at(22, 30);
const SLIPS = at(23, 24);
/** In the office (desk top row 37): a clipboard of bills on the desk's right end. */
const DESK_BILL = at(52, 28);
/**
 * In CF1's workroom (bench top row 37), where CF1 puts them (cf1-places.ts PRINTER_2, cf1-story.ts SPOTS.press):
 * printer 2 right of Deon, the 10x9 shirt press at the bench's right end, x 62..71, clear of the feather.
 */
const WORK_PRINTER_2 = at(50, 29);
const WORK_PRESS = at(62, 28);
/**
 * On the shop counter for the month: the sales cash on its left end (x 22..31) and the clipboard of bills right of
 * Deon (x 48..54), each a column clear of him. Review 2026-10-29: the pile stood at x 29 and covered his left arm
 * and half his apron at 4x, so it read as clutter on the character, not cash on the counter.
 */
const PILE = at(22, 30);
const COUNTER_BILLS = at(48, 28);

/**
 * THE LISTS (story beat 3, and screen 12's strip): the chalk T's things, each standing on the slate under its word,
 * owned things left of the divider (x 40) and owed things right of it. Each drops 4 rows into place in beat 3.
 */
const LIST = { printer: at(8, 28), shirts: at(21, 29), cash: at(31, 30), bill: at(47, 27), note: at(58, 30) } as const;
const listCues = (): StoryCue[] => [
  still('list-printer', LIST.printer),
  still('list-shirts', LIST.shirts),
  still('list-cash', LIST.cash),
  still('list-bill', LIST.bill),
  still('list-note', LIST.note),
];
const drop = (actor: string, p: ScenePoint, atMs: number): StoryCue => ({ actor, do: 'enter', from: at(p.x, p.y - 4), at: p, atMs, ms: 450 });

/*
 * THE BARS (aa1-story.ts SPOTS.bars): rows 24..31 and 34..41, 2 pixels per $100, right ends at x 70. Labels name
 * the figures under or over each part (rows 15..21 and 42..48), never on a bar.
 */
const OWNS_AT = at(10, 24);
const CASH_AT = at(66, 24);
const OWNERS_AT = at(10, 34);
const OWES_AT = at(42, 34);
const BILL_AT = at(66, 34);
const END_TOP = at(70, 24); // the 2-wide extra shirts, or the 4-wide month's cash
const END_LOW = at(70, 34); // the 2-wide extra bill
const label = (id: string, text: string, x: number, y: number, tone: StoryLabel['tone'] = 'ink'): StoryLabel => ({ id, text, at: at(x, y), tone });
const ownsLabel = (n: number) => label('owns', usd(n), 10, 15);
const shareLabel = (n: number) => label('share', usd(n), 10, 42, 'accent');
const owesLabel = (n: number, x = 42) => label('owes', usd(n), x, 42);
const bars = (): StoryCue[] => [still('bar-owns', OWNS_AT), still('bar-cash', CASH_AT), still('bar-owners', OWNERS_AT), still('bar-owes', OWES_AT), still('bar-bill', BILL_AT)];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A shop with a problem comes before any
// word (concreteness fading): the notebook's things become two lists (beat 3), then two bars (beats 4 and 5), and
// the words come on screen 3. Beat 5 is the turning point, made big: the owners' part slides into the gap and
// the bars match.
// SEC "Beginners' Guide": "Balance sheets show what a company owns and what it owes"; equity is "the money that
// would be left if a company sold all of its assets and paid off all of its liabilities"; assets "have to equal,
// or 'balance,'" liabilities plus equity. https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Deon's messy notebook",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Deon's messy notebook",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line that introduces the friends. Both walk in at once from opposite sides, so neither crosses
            // the other or Deon.
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street.',
            a11y: 'Sriyan walks into Moon Tees from the left and Sid from the right. Deon waits behind the counter under the round moon sign. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1100 },
            ],
          },
          {
            frame: 'shop',
            caption: 'Deon writes every sale and every bill in one messy notebook. Is Moon Tees doing well? Nobody can tell.',
            a11y: 'A messy notebook lands on the counter by Deon\'s hand and loose slips of paper puff out of it. Sriyan and Sid look on.',
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'notebook', do: 'enter', from: at(NOTEBOOK.x, NOTEBOOK.y - 4), at: NOTEBOOK, atMs: 200, ms: 450 },
              // The slips are an EFFECT (an empty still), so nothing is left once they have puffed.
              { actor: 'slips', do: 'play', at: SLIPS, atMs: 700, times: 2 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1600 },
            ],
          },
          {
            frame: 'board-lists',
            // "The careful one": his role, said once. The things drop into the chalk T one by one, owned things left
            // and owed things right, the order the toggle and the vocab keep. "Like the money he lent it": a learner
            // who opens this pathway first has not met Sriyan's loan anywhere else, and screen 2, the Liability card
            // and the vocab all lean on it, so the story says it as his loan paper lands under OWES. No figure here:
            // the labels carry the totals, and a figure twice on one view is refused.
            // "Into what ... and what ...", "his loan to the shop", not "sorts each line: what ..., and what ..., like the
            // money he lent it": the colon and commas made two lists of one, and "lent it" left "it" to be worked out
            // (check 2026-10-29). "Loan" is the lesson's one word for Sriyan's money (top comment).
            caption: 'Sriyan, the careful one, sorts each line into what Moon Tees owns and what it owes, like his loan to the shop.',
            a11y: 'On the back office chalkboard, under OWNS: a printer, blank shirts and cash. Under OWES: an unpaid bill and Sriyan\'s loan paper.',
            labels: [label('owns', usd(OWNS), 14, 39), label('owes', usd(OWES), 45, 39)],
            cast: [
              still('atlas', ATLAS_BOARD),
              drop('list-printer', LIST.printer, 500),
              drop('list-shirts', LIST.shirts, 750),
              drop('list-cash', LIST.cash, 1000),
              drop('list-bill', LIST.bill, 1400),
              drop('list-note', LIST.note, 1650),
            ],
          },
          {
            frame: 'board-gap',
            // Sid's hunch is the misconception the bars answer: what a business owns is not all its owners'.
            caption: "Sid's hunch: Moon Tees is rich! But part of what it owns was paid for with money it still owes.",
            a11y: 'The lists become two bars. A long green bar for what it owns, and below it an amber bar for what it owes, with a dashed empty box beside it.',
            labels: [ownsLabel(OWNS), owesLabel(OWES)],
            cast: [
              still('atlas', ATLAS_BOARD),
              { actor: 'bar-owns', do: 'enter', from: at(OWNS_AT.x, OWNS_AT.y - 3), at: OWNS_AT, atMs: 500, ms: 500 },
              { actor: 'bar-cash', do: 'enter', from: at(CASH_AT.x, CASH_AT.y - 3), at: CASH_AT, atMs: 500, ms: 500 },
              // Rising 2 rows, not 3: from 3 rows down the bill's foot met Atlas's ear on the chalk tray.
              { actor: 'bar-owes', do: 'enter', from: at(OWES_AT.x, OWES_AT.y + 2), at: OWES_AT, atMs: 1100, ms: 500 },
              { actor: 'bar-bill', do: 'enter', from: at(BILL_AT.x, BILL_AT.y + 2), at: BILL_AT, atMs: 1100, ms: 500 },
            ],
          },
          {
            frame: 'board-gap',
            // THE TURNING POINT, big and slow: the purple bar sweeps in from the board's left edge (20 pixels, fading
            // in the whole way) and fills the dashed box, then light glints at BOTH ends, left and right, where the
            // two bars now line up, and Atlas hops. Review 2026-10-29: as a slide from x 0 the bar appeared already
            // over most of the box and nudged 10 pixels, too small a move for the story's one big moment.
            // Said as what happens in the picture, never as an instruction to the learner.
            caption: 'The rest belongs to the owners: their share. With it added, the two bars match. They always do.',
            a11y: 'A purple OWNERS bar sweeps in and fills the dashed box. Now the bottom bar is exactly as long as the top one. Both ends glint, and Atlas hops.',
            labels: [ownsLabel(OWNS), shareLabel(SHARE), owesLabel(OWES)],
            cast: [
              still('atlas', ATLAS_BOARD),
              still('bar-owns', OWNS_AT),
              still('bar-cash', CASH_AT),
              still('bar-owes', OWES_AT),
              still('bar-bill', BILL_AT),
              { actor: 'bar-owners', do: 'enter', from: at(OWNERS_AT.x - 20, OWNERS_AT.y), at: OWNERS_AT, atMs: 300, ms: 1100 },
              { actor: 'glint-b', do: 'play', at: at(9, 31), atMs: 1500 },
              { actor: 'glint', do: 'play', at: at(68, 31), atMs: 1500 },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 1600 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, the story's point ────────────────────────────────────────────────── */
// Recall rung: why Sid's hunch was wrong. The wrong options are real beliefs: a lender owns part of what it lent
// to (Sriyan only lent), and things count only once sold. SEC "Beginners' Guide" (liabilities, what is left).
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: Moon Tees owns ${usd(OWNS)} of things. Why doesn't all of it belong to its owners?`,
  options: ['It still owes some of that money', 'Lending made Sriyan an owner too', "Things only count once they're sold"],
  correct: 0,
  explanationCorrect: `Right. It owes ${usd(OWES)}. Only what's left after that, ${usd(SHARE)}, belongs to its owners.`,
  // One reason for both wrong options: the money owed is not the owners', and lending does not make an owner.
  explanationWrong: `It still owes ${usd(OWES)}, so that much isn't the owners'. Lending didn't make Sriyan an owner: he's just owed his money back.`,
  explainWhenRight: true,
  // The shop with both friends and the messy notebook: the picture of the question, none of the answer. No labels.
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: "Sriyan and Sid stand on either side of Deon's counter at Moon Tees, the messy notebook open on the counter beside him.",
    cast: [still('sriyan', SRI), still('sid', SID), still('notebook', NOTEBOOK)],
  },
};

/* ── Screen 3: the three parts, named ────────────────────────────────────────────────────────── */
// Shown (the lists and bars of the story), now named, one card each, every definition the SEC's in plain words.
// SEC "Beginners' Guide": "Assets are things that a company owns that have value" ("equipment and inventory",
// "cash itself is an asset"); "Liabilities are amounts of money that a company owes to others" ("money borrowed
// from a bank", "money owed to suppliers for materials"); equity, "the money that would be left if a company sold
// all of its assets and paid off all of its liabilities".
// https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'The three parts',
  title: 'Owns, owes and the rest',
  cards: [
    {
      kind: 'term',
      term: 'Asset',
      plain: 'Something a business owns that is worth money, like cash, supplies or machines.',
      scene: { archetype: 'split', accent: 'green', explain: "Moon Tees' cash, blank shirts and printers are all its assets.", story: { artKey: ART, still: 'asset' } },
    },
    {
      kind: 'term',
      term: 'Liability',
      plain: "Money a business owes to others, like a loan or a bill it hasn't paid yet.",
      scene: { archetype: 'debt', accent: 'green', explain: "Sriyan's loan and the unpaid shirt bill are Moon Tees' liabilities.", story: { artKey: ART, still: 'liability' } },
    },
    {
      kind: 'term',
      term: "Owners' share",
      // The SEC's "the money that would be left", in plain words. Never "equity" (native-lesson-pin's jargon list).
      plain: "What would be left for a business's owners if it sold all it owns and paid all it owes.",
      // "Example:", as IF13's explain lines: a term card has no tag or footer, and these are made-up (3.1, check 2026-10-29).
      scene: { archetype: 'gap', accent: 'green', explain: `Example: Moon Tees owns ${usd(OWNS)} and owes ${usd(OWES)}, so ${usd(SHARE)} is left.`, story: { artKey: ART, still: 'share' } },
    },
  ],
};

/* ── Screen 4: quick check, use the names ────────────────────────────────────────────────────── */
// Apply rung: a new kind of bill, not in the story, to file under a name. "Part of the owners' share" is the
// "a bill is spending, so it comes off the owners" slip. SEC (liabilities) and OpenStax 3.4 (owing a supplier
// "is a liability").
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Moon Tees gets a ${usd(PHONE_BILL)} phone bill and will pay it next week. Until then, what is that bill?`,
  options: ['A liability', 'An asset', "Part of the owners' share"],
  correct: 0,
  explanationCorrect: `Right. Until Moon Tees pays it, the ${usd(PHONE_BILL)} is money it owes, so it's a liability.`,
  explanationWrong: "It's a liability: money Moon Tees owes until it pays. An asset is something it owns.",
  explainWhenRight: true,
  // The back office, the new bill on the desk: the question's own thing, with no list or bar to hint at its name.
  scene: {
    artKey: ART,
    frame: 'office',
    // The lamp's shade hangs above row 8, so it is not named here (check 2026-10-29: the line promised a lamp the
    // strip does not show).
    a11y: "Deon at the back office desk between the night window and the ledger cabinet, a clipboard with a new bill on the desk's right end.",
    // Rows 8 to 40, not the default 18 to 50: the window's moon and the cabinet's tops in the picture, so this strip
    // is framed higher than the other rooms' strips.
    band: [8, 40],
    cast: [still('bill', DESK_BILL)],
  },
};

/* ── Screen 5: always in balance ─────────────────────────────────────────────────────────────── */
// The bars named as the accounting equation, then worked twice: each change touches two places, so the bars still
// match (double entry). Both changes happen at the bars' right ends, so the learner sees the two pieces move
// together. Then debit and credit, the two sides' names, as one idea card.
// SEC "Beginners' Guide" (the equation; "have to equal, or 'balance'"); OpenStax 3.4 ("must remain balanced"; owing
// a supplier "is a liability"); OpenStax 3.5, Transaction 8, paying for equipment bought on account ("Cash is
// decreasing because it was used to pay for the outstanding liability"; "paying off the debt it owes, this will
// decrease Accounts Payable"); IRS Publication 583 ("every transaction as a debit entry in one account and as a
// credit entry in another"; "a left side for debits and a right side for credits"; "the total debits must equal
// the total credits").
// https://www.irs.gov/publications/p583
// https://openstax.org/books/principles-financial-accounting/pages/3-4-analyze-business-transactions-using-the-accounting-equation-and-show-the-impact-of-business-transactions-on-financial-statements
// https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'The rule',
  title: 'Always in balance',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Owns = owes + owners' share",
        artKey: ART,
        footer: 'Example numbers. Each change is written in two places, so both sides stay equal.',
        states: [
          {
            chip: 'Balanced',
            frame: 'board',
            caption: "What it owns equals what it owes plus the owners' share. This is called the accounting equation.",
            a11y: 'The two bars on the board, the same length: green OWNS on top; purple OWNERS and amber OWES below. A glint where their ends meet.',
            labels: [ownsLabel(OWNS), shareLabel(SHARE), owesLabel(OWES)],
            cast: [...bars(), { actor: 'glint', do: 'play', at: at(68, 31), atMs: 300 }],
          },
          {
            chip: 'Pays a bill',
            frame: 'board',
            // OpenStax 3.5, Transaction 8: paying a bill it owed, cash goes down and so does what it owes (3.4's
            // $300 utility bill is an expense paid on the spot, so it is not cited here: check 2026-10-29). The cash
            // piece and the bill piece fade to dashed outlines together, in the same column: two changes, one event. Outlines, not gone (review 2026-10-29):
            // the picture at rest still shows what left, and it is the Double entry card's own still two cards on.
            caption: `It pays its ${usd(BILL)} shirt bill in cash. Cash and what it owes both drop. Both sides still match.`,
            a11y: 'The gold cash piece at the end of the top bar and the white bill piece at the end of the bottom bar fade to dashed outlines together. Both bars are still equal.',
            labels: [ownsLabel(PAID_OWNS), shareLabel(SHARE), owesLabel(PAID_OWES)],
            cast: [
              still('bar-owns', OWNS_AT),
              still('bar-owners', OWNERS_AT),
              still('bar-owes', OWES_AT),
              still('bar-cash', CASH_AT),
              still('bar-bill', BILL_AT),
              { actor: 'glint', do: 'play', at: at(68, 31), atMs: 200 },
              { actor: 'bar-cash', do: 'ghost', ghostSprite: 'ghost-cash', atMs: 700 },
              { actor: 'bar-bill', do: 'ghost', ghostSprite: 'ghost-bill', atMs: 700 },
            ],
          },
          {
            chip: 'Pays later',
            frame: 'board',
            // Buying on account (OpenStax 3.4: owing a supplier "is a liability"): the thing and the debt arrive together.
            caption: `It gets ${usd(MORE)} more blank shirts and pays next week. Shirts and what it owes both go up.`,
            a11y: 'A thin green piece joins the end of the top bar and a thin white bill piece joins the end of the bottom bar. Both bars grow, still equal.',
            labels: [ownsLabel(MORE_OWNS), shareLabel(SHARE), owesLabel(MORE_OWES)],
            cast: [
              ...bars(),
              { actor: 'bar-shirts-more', do: 'enter', from: at(END_TOP.x, END_TOP.y - 4), at: END_TOP, atMs: 300, ms: 500 },
              { actor: 'bar-bill-more', do: 'enter', from: at(END_LOW.x, END_LOW.y + 4), at: END_LOW, atMs: 300, ms: 500 },
              // $100 is 2 pixels: the glint where both new slivers meet points the eye at a small change.
              { actor: 'glint', do: 'play', at: at(70, 31), atMs: 900 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Accounting equation',
      plain: "What a business owns always equals what it owes plus the owners' share.",
      scene: { archetype: 'rulebook', accent: 'green', explain: "Assets equal liabilities plus the owners' share, for every business.", story: { artKey: ART, still: 'equation' } },
    },
    {
      kind: 'term',
      term: 'Double entry',
      // IRS Publication 583: "you record every transaction as a debit entry in one account and as a credit entry in
      // another", so the system is "self-balancing". "Both sides always stay equal", not "both sides of the books":
      // "the books" is a word for a business's records that a 13 year old has not met (review 2026-10-29).
      // The explain line names Luca Pacioli because lesson 10 recalls "Pacioli's 1494 double-entry system". Library
      // of Congress: "the first bookkeeping [treatise] was published in Venice in 1494 by Fra Luca Pacioli", and it
      // lists that 1494 treatise as one "on Double-Entry Book-Keeping", "the bookkeeping section of his book" Summa
      // de Arithmetica, Geometria, Proportioni et Proportionalita (top comment). "Explained", never "invented": the
      // same guide traces accountancy "back to the 13th century". "A math book", not "the first book on bookkeeping"
      // (check 2026-10-29): the treatise is one section of a book of arithmetic and geometry, and "bookkeeping" was a
      // word this lesson never explains.
      plain: 'Writing every change in at least two places, so both sides always stay equal.',
      scene: { archetype: 'tradeoff', accent: 'green', explain: 'Luca Pacioli explained it in a math book published in Venice, Italy, in 1494.', story: { artKey: ART, still: 'double' } },
    },
    {
      kind: 'idea',
      // IRS Publication 583: "each account has a left side for debits and a right side for credits"; "the total
      // debits must equal the total credits". Lesson 6 writes Dr. and Cr. without defining them, so the names are
      // given here, and only as sides: which side raises which account is lesson 6's.
      title: 'Debit and credit',
      // "Each change", the Double entry card's own word one card earlier, not "entry", a word a beginner has not met.
      body: 'Each change is written as debits on the left and credits on the right. Totals must match.',
      scene: { archetype: 'split', accent: 'green', explain: 'Neither word means good or bad news. A page drawn like this T is called a T-account.', story: { artKey: ART, still: 'tee' } },
    },
  ],
};

/* ── Screen 6: quick check, double entry ─────────────────────────────────────────────────────── */
// Apply rung on a new event: borrowing. The wrong options are "a loan makes the owners richer" and the single-entry
// slip of writing only the cash. SEC (money borrowed from a bank is a liability); IRS Publication 583 (two entries).
const s6: NativeChoiceStep = {
  type: 'microCheck',
  // "What goes up", not "Which two things go up": that wording ruled out "Only its cash" by grammar alone, and the
  // single-entry slip is the one this check is for (review 2026-10-29).
  question: `Example: Moon Tees borrows ${usd(BANK_LOAN)} from a bank. What goes up by ${usd(BANK_LOAN)}?`,
  options: ['Its cash and what it owes', "Its cash and the owners' share", 'Only its cash'],
  correct: 0,
  explanationCorrect: "Right. Cash comes in, and now Moon Tees owes the bank. Borrowing doesn't make the owners' share bigger.",
  explanationWrong: `Cash goes up ${usd(BANK_LOAN)}, and so does what it owes the bank. The owners' share stays the same: that money isn't theirs.`,
  explainWhenRight: true,
  // The two bars at rest with no figures: the model to reason with, not the answer. No labels.
  scene: {
    artKey: ART,
    frame: 'board',
    a11y: 'The two bars on the back office board: green OWNS on top, purple OWNERS and amber OWES below, the same length.',
    cast: bars(),
  },
};

/* ── Screen 7: money in and out ──────────────────────────────────────────────────────────────── */
// Revenue and expense, each shown on the counter before it is named, then the month's profit on the bars: cash
// and the owners' share both grow (double entry again). The board state moves OWES right to make room, inside
// one state, so the purple piece lands only after it has moved.
// SEC "Beginners' Guide": revenue, "the total amount of money brought in from sales of products or services";
// "the costs and expenses associated with earning that revenue"; equity "plus or minus the company's earnings or
// losses". OpenStax 3.2: revenues increase retained earnings, expenses decrease them.
// https://openstax.org/books/principles-financial-accounting/pages/3-2-define-and-describe-the-expanded-accounting-equation-and-its-relationship-to-analyzing-transactions
const MONTH_OWES_AT = at(OWES_AT.x + 4, OWES_AT.y);
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Money in and out',
  title: 'A month at Moon Tees',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Moon Tees' month",
        artKey: ART,
        footer: "Example month. Costs bigger than sales make a loss, and the owners' share shrinks.",
        states: [
          {
            chip: 'Sales',
            frame: 'shop',
            caption: 'This month, shoppers pay Moon Tees for shirts. Money a business earns from sales is revenue.',
            a11y: 'A tall pile of green cash lands on the Moon Tees counter beside Deon and glints: a month of sales.',
            labels: [label('sales', `Sales ${usd(SALES)}`, 5, 46)],
            cast: [
              { actor: 'cash-pile', do: 'enter', from: at(PILE.x, PILE.y - 4), at: PILE, atMs: 300, ms: 600 },
              { actor: 'glint', do: 'play', at: at(28, 27), atMs: 1000 },
            ],
          },
          {
            chip: 'Costs',
            frame: 'shop',
            caption: 'It also pays rent, ink and other costs of running the shop. These costs are its expenses.',
            a11y: 'A clipboard of bills lands on the counter on Deon\'s other side, and the tall pile of cash shrinks to one bundle.',
            labels: [label('sales', `Sales ${usd(SALES)}`, 5, 46), label('costs', `Costs ${usd(COSTS)}`, 40, 46)],
            cast: [
              still('cash-pile', PILE),
              { actor: 'bill', do: 'enter', from: at(COUNTER_BILLS.x, COUNTER_BILLS.y - 4), at: COUNTER_BILLS, atMs: 200, ms: 500 },
              { actor: 'cash-pile', do: 'ghost', ghostSprite: 'cash-left', atMs: 900 },
            ],
          },
          {
            chip: 'Profit',
            frame: 'board',
            // "It", this month's profit, not "Profit" in general: this month's sales came in and its costs went out
            // as cash, so its profit adds to cash, but profit and cash are "related, but not equivalent" (SEC
            // "Beginners' Guide"), and a sale on account is revenue before any cash comes in (OpenStax 3.2). The
            // owners' share part is the rule (check 2026-10-29).
            caption: `Revenue minus expenses is profit, ${usd(PROFIT)} this month. It adds to cash and to the owners' share.`,
            a11y: 'On the board, the amber OWES bar moves aside, a purple piece joins the OWNERS bar and a gold piece joins the top bar. Still equal.',
            labels: [ownsLabel(MONTH_OWNS), shareLabel(MONTH_SHARE), owesLabel(OWES, MONTH_OWES_AT.x)],
            cast: [
              ...bars(),
              { actor: 'bar-owes', do: 'slide', at: MONTH_OWES_AT, atMs: 300, ms: 600 },
              { actor: 'bar-bill', do: 'slide', at: at(BILL_AT.x + 4, BILL_AT.y), atMs: 300, ms: 600 },
              { actor: 'bar-owners-more', do: 'enter', from: at(OWES_AT.x, OWES_AT.y + 4), at: OWES_AT, atMs: 1000, ms: 500 },
              { actor: 'bar-cash-more', do: 'enter', from: at(END_TOP.x, END_TOP.y - 4), at: END_TOP, atMs: 1000, ms: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Revenue',
      plain: 'Money a business earns by selling things, before any costs are taken out.',
      // "Before rent or ink", the month's own costs: "before any bills" used "bill", the lesson's word for money
      // owed, for a cost (check 2026-10-29).
      scene: { archetype: 'income', accent: 'green', explain: 'Revenue counts every dollar shoppers paid, before rent or ink.', story: { artKey: ART, still: 'revenue' } },
    },
    {
      kind: 'term',
      term: 'Expense',
      // "Ink", not "supplies": the Asset card names supplies as something a business owns, and the same word as both
      // an asset and an expense is the mix-up this lesson is for (check 2026-10-29). Ink is used up running the shop.
      plain: 'A cost of running a business, like rent, ink or pay for workers.',
      scene: { archetype: 'leak', accent: 'green', explain: "Moon Tees' rent, ink and pay for its helpers are expenses.", story: { artKey: ART, still: 'expense' } },
    },
    {
      kind: 'takeaway',
      // The lesson in one sentence, and nobody in it is told what to do (CONSTITUTION 3.3).
      body: "Owns equals owes plus the owners' share, and every change is written in two places.",
      scene: { archetype: 'crowd', accent: 'green', story: { artKey: ART, still: 'team' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition is the
// Learn card's in other words, so there is one meaning. No definition or `ask` names any of the five terms
// (native-lesson-pin), and every `ask` is a NEW situation (a bakery, a toy store, a family's bakery, a shop, rent),
// so the quiz tests the idea, not a keyword match. Sources as on screens 3 and 5 (SEC, IRS, OpenStax).
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Asset',
      definition: 'Something a business owns that is worth money, like cash, supplies or machines.',
      example: `Example: Moon Tees' cash, its blank shirts and its printers.`,
      // SEC "Beginners' Guide": "And cash itself is an asset." OpenStax 3.5: when one asset goes up and another down
      // by the same amount, "total assets change by $0". Check 2026-10-29: "not only things you can touch" said cash
      // cannot be touched, and nothing in Learn showed cash swapped for a thing before screen 10 and challenge 3
      // asked about it, so this line now shows it, one screen before practice.
      sentence: 'Cash is an asset too, so paying cash for a machine swaps one asset for another.',
      ask: "Which word fits? A bakery's ovens, its flour and the cash in its drawer.",
    },
    {
      term: 'Liability',
      definition: "Money a business owes to others, like a loan or a bill it hasn't paid yet.",
      // "For blank shirts", not "its shirt supplier": "supplier" is a word the lesson never uses elsewhere.
      example: `Example: Moon Tees owes Sriyan ${usd(LOAN)}, and ${usd(BILL)} for blank shirts.`,
      // "Pay it", not "pay it back": a bill is paid, only a loan is paid back (check 2026-10-29).
      sentence: 'A business still has to pay it, even in a slow month.',
      // No amount: an `ask` carries no Example tag, so a made-up "$300" here broke CONSTITUTION 3.1 (check 2026-10-29).
      ask: 'Which word fits? A toy store got new toys and will pay for them next month.',
    },
    {
      term: "Owners' share",
      definition: 'What would be left for the people who own a business if it sold everything and paid all it owes.',
      example: `Example: Moon Tees owns ${usd(OWNS)} and owes ${usd(OWES)}, which leaves ${usd(SHARE)}.`,
      sentence: 'It grows when the business makes a profit and shrinks with a loss.',
      ask: 'Which words fit? What the family running a bakery would keep if it sold everything and paid every bill.',
    },
    {
      term: 'Accounting equation',
      definition: 'What a business owns always equals what it owes plus what is left for the people who own it.',
      example: `Example: ${usd(OWNS)} owned equals ${usd(OWES)} owed plus the ${usd(SHARE)} left.`,
      sentence: 'It holds for every business, big or small.',
      ask: "Which words fit? The rule that a shop's things always add up to its debts plus what its owners keep.",
    },
    {
      term: 'Double entry',
      definition: 'Writing every change in at least two places, so both sides always stay equal.',
      example: `Example: paying a ${usd(BILL)} bill lowers Moon Tees' cash and what it owes.`,
      sentence: 'If the two sides ever stop matching, someone made a mistake.',
      ask: 'Which words fit? Paying rent is written down twice: once as cash going out, once as a cost.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). They climb: compute the owners' share for a new business, a change on one side
// only, then the month rule run backwards (a loss), then the whole lesson in four statements.

// Compute rung: the story's subtraction on a new business. $7,000 is the slip of adding the two sides, $2,000 the
// slip of naming what it owes. IF16 canon: the bakery is Moon Tees' neighbour on Elm Street.
// SEC "Beginners' Guide" (what would be left). https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: the bakery on Elm Street owns ${usd(BAKERY_OWNS)} of ovens, flour and cash. It owes ${usd(BAKERY_OWES)}. What's the owners' share?`,
  options: [usd(BAKERY_SHARE), usd(BAKERY_SUM), usd(BAKERY_OWES)],
  correct: 0,
  explanation: `The owners' share is what it owns minus what it owes: ${usd(BAKERY_OWNS)} minus ${usd(BAKERY_OWES)} is ${usd(BAKERY_SHARE)}.`,
  explainWhenRight: true,
  // Elm Street at night, the bakery's window full of bread on the left. No labels: a figure would hint. Rows 12 to
  // 44, not the default 18 to 50: at 18 the strip cut the Moon Tees sign in half, and this band keeps the sign, the
  // bakery's upstairs window and the counters whole. The street is IF16's with BS1's big shop on the right
  // (aa1-story.ts), so it agrees with both lessons that drew Elm Street.
  scene: {
    artKey: ART,
    frame: 'street',
    a11y: "Elm Street at night: the bakery's window full of bread on the left, Moon Tees in the middle with Deon at its counter, the big shop next door.",
    band: [12, 44],
  },
};

// Apply rung with a twist: both changes on the SAME side, so the total stays put (the raw lesson's own example,
// "it swapped cash for a machine"). The wrong options are "buying adds" and "spending is a loss".
// OpenStax 3.4 (cash used, assets decrease); IRS Publication 583 (two entries); OpenStax 3.5: "total assets change
// by $0, because the increase and decrease to assets in the same amount cancel each other out".
// https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts
const s10: NativeChoiceStep = {
  type: 'quiz',
  // "Shirt press", CF1's word for the same machine: plainer than "heat press" for a 13 year old.
  question: `Example: Moon Tees buys a ${usd(PRESS)} shirt press and pays cash. What happens to the total it owns?`,
  options: ['It stays the same', `It goes up ${usd(PRESS)}`, `It goes down ${usd(PRESS)}`],
  correct: 0,
  explanation: `Cash goes down ${usd(PRESS)}, and the press adds ${usd(PRESS)} to what it owns. Two changes on one side, so the total stays the same.`,
  explainWhenRight: true,
  // CF1's workroom, where a press belongs, beside the two printers: the thing bought, not the bars. It was the
  // office desk, the place screen 4 and screen 12 also show (review 2026-10-29: each question its own picture).
  // Printer 2 and the press stand where CF1 puts them; no friend fits between them, and none is needed.
  scene: {
    artKey: ART,
    frame: 'workroom',
    a11y: "Moon Tees' workroom: Deon at the print bench between his two printers, and a new shirt press with a white shirt on it at the bench's end.",
    cast: [still('printer', WORK_PRINTER_2), still('press', WORK_PRESS)],
  },
};

// Combine rung: screen 7's rule run the other way. $500 counts sales as profit; "stays the same" forgets that the
// month changes the owners' share at all. OpenStax 3.2 (expenses decrease retained earnings); SEC (earnings or
// losses).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: in a slow month, Moon Tees sells ${usd(SLOW_SALES)} of shirts but pays ${usd(SLOW_COSTS)} in costs. What happens to the owners' share?`,
  options: [`It drops ${usd(SLOW_LOSS)}`, `It grows ${usd(SLOW_SALES)}`, 'It stays the same'],
  correct: 0,
  explanation: `Revenue minus expenses is ${usd(SLOW_SALES)} minus ${usd(SLOW_COSTS)}: a ${usd(SLOW_LOSS)} loss. A loss makes the owners' share smaller.`,
  explainWhenRight: true,
  // CF1's rainy, nearly bare shop: the slow month itself. No cast, no labels.
  scene: {
    artKey: ART,
    frame: 'shop-slow',
    a11y: 'Moon Tees on a slow, rainy night: rain on the window, the lamps burning low, the shirt case nearly bare, Deon waiting at the counter.',
  },
};

// Whole-lesson retrieval, 2 true and 2 false, each explaining itself: Sid's hunch (screen 1), double entry and
// debit (screen 5), a loss (screen 7). The scene is the story's sorted lists, the chalk T.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // Story beat 3's chalk T, Moon Tees' things under OWNS and OWES, framed high (rows 8 to 40) so both chalk words
  // show. Check 2026-10-29: the takeaway's office still (Sriyan, Deon and Sid in a row, a white book left of Deon)
  // was screen 2's shop strip again in another room: the same three people, the same framing, the same spot for the
  // book. The T also looks like the T-account of screen 5, and it states no statement's answer: what it owes is in
  // statement 1's own words, and no picture says what a debit is. No labels: a figure would hint.
  scene: {
    artKey: ART,
    frame: 'board-lists',
    a11y: "The back office chalkboard with a chalk T: a printer, blank shirts and cash under OWNS, and an unpaid bill and Sriyan's loan paper under OWES.",
    band: [8, 40],
    cast: listCues(),
  },
  statements: [
    // "Even when it owes money": a business that owes nothing would make the bare statement true (check 2026-10-29).
    { s: 'Everything a business owns belongs to its owners, even when it owes money.', a: false, explanation: "Part of it was paid for with money it still owes. The owners' share is only what's left after that." },
    { s: 'Every change is written in at least two places.', a: true, explanation: "That's double entry. It keeps what a business owns equal to what it owes plus the owners' share." },
    // "The left side where a change is written": the Debit and credit card's words. "Entry" is never taught.
    { s: 'A debit always means money was lost.', a: false, explanation: "A debit is just the left side where a change is written. It isn't good news or bad news." },
    { s: "When expenses are bigger than revenue, the owners' share shrinks.", a: true, explanation: "That's a loss: more went out than came in, so less is left for the owners." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest.
const challenge: ChallengeQuestion[] = [
  {
    // Screen 9's rule on new numbers. $11,000 adds the sides; $3,000 names what it owes.
    question: `Example: a shop owns ${usd(C1_OWNS)} of things and owes ${usd(C1_OWES)}. What is the owners' share?`,
    options: [usd(C1_SHARE), usd(C1_OWNS + C1_OWES), usd(C1_OWES), usd(C1_OWNS)],
    correct: 0,
    explanation: `The owners' share is what it owns minus what it owes: ${usd(C1_OWNS)} minus ${usd(C1_OWES)} is ${usd(C1_SHARE)}.`,
  },
  {
    // The raw lesson's challenge 1 (borrowing $100K), in this lesson's words and on smaller numbers. "Each side",
    // not "How does the accounting equation change?": the rule itself never changes, which made "Nothing changes at
    // all" defensible (check 2026-10-29).
    question: `Example: a company borrows ${usd(C2_LOAN)} from a bank. What happens to each side of the accounting equation?`,
    options: [`What it owns and what it owes both go up ${usd(C2_LOAN)}`, `What it owns and the owners' share go up ${usd(C2_LOAN)}`, `Only what it owns goes up ${usd(C2_LOAN)}`, 'Neither side changes'],
    correct: 0,
    explanation: `Cash, something it owns, goes up ${usd(C2_LOAN)}, and so does what it owes the bank. Both sides rise together, so the equation still holds.`,
  },
  {
    // The raw lesson's challenge 3 (inventory bought with cash), as screen 10's one-side swap (OpenStax 3.5, above).
    question: `Example: a flower shop pays ${usd(C3_CHAIRS)} in cash for new chairs. What happens to the total it owns?`,
    options: ['It stays the same', `It goes down ${usd(C3_CHAIRS)}`, `It goes up ${usd(C3_CHAIRS)}`, `It doubles to ${usd(C3_CHAIRS * 2)}`],
    correct: 0,
    explanation: `Cash goes down ${usd(C3_CHAIRS)} and the chairs add ${usd(C3_CHAIRS)}. Two changes on the same side, so the total stays the same.`,
  },
  {
    // The raw lesson's challenge 4 (why double entry lasted), as what it is for. IRS Publication 583: "If the
    // amounts do not balance, you have made an error and you must find and correct it."
    question: 'Why does double entry help catch mistakes?',
    // "Errors", not "a slip": the plain word for a mistake (IRS: "you have made an error").
    options: ['Both sides must match, so errors show', 'It writes down only the big changes', 'It makes every number twice as big', 'It lets a shop skip writing down bills'],
    correct: 0,
    explanation: 'Every change is written in two places, so the two sides must stay equal. If they stop matching, someone made a mistake.',
  },
  {
    // Warmup recall pool only (the first 4 are asked): screen 7's profit.
    question: `Example: a shop has ${usd(C5_REVENUE)} of revenue and ${usd(C5_EXPENSES)} of expenses this month. What is its profit?`,
    options: [usd(C5_PROFIT), usd(C5_REVENUE + C5_EXPENSES), usd(C5_REVENUE), usd(C5_EXPENSES)],
    correct: 0,
    explanation: `Profit is revenue minus expenses: ${usd(C5_REVENUE)} minus ${usd(C5_EXPENSES)} is ${usd(C5_PROFIT)}.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is a
 * made-up example on a screen tagged "Example". The year 1494 is real (the Library of Congress guide) and is not
 * a $ or % figure, so it is cited above and reviewed by hand.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(OWNS),
    usd(OWES),
    usd(SHARE),
    usd(CASH),
    usd(LOAN),
    usd(BILL),
    usd(PAID_OWNS),
    usd(PAID_OWES),
    usd(MORE),
    usd(MORE_OWNS),
    usd(MORE_OWES),
    usd(SALES),
    usd(COSTS),
    usd(PROFIT),
    usd(MONTH_OWNS),
    usd(MONTH_SHARE),
    usd(PHONE_BILL),
    usd(BANK_LOAN),
    usd(BAKERY_OWNS),
    usd(BAKERY_OWES),
    usd(BAKERY_SHARE),
    usd(BAKERY_SUM),
    usd(PRESS),
    usd(SLOW_SALES),
    usd(SLOW_COSTS),
    usd(SLOW_LOSS),
    usd(C1_OWNS),
    usd(C1_OWES),
    usd(C1_SHARE),
    usd(C1_OWNS + C1_OWES),
    usd(C2_LOAN),
    usd(C3_CHAIRS),
    usd(C3_CHAIRS * 2),
    usd(C5_REVENUE),
    usd(C5_EXPENSES),
    usd(C5_PROFIT),
    usd(C5_REVENUE + C5_EXPENSES),
  ],
};

export const lesson: NativeLesson = {
  key: 'applied-accounting:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '545c5a46', title: 'The Language of Accounting', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'The Language of Accounting',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

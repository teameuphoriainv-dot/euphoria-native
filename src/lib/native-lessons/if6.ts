/**
 * Investing Fundamentals lesson 6, "ETFs & Index Funds", rewritten for the phone ("One piece, many companies").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 5 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to buy or do with money (3.3); no em or en
 * dashes (section 4). Build spec: scratchpad factory/if6/lesson-spec.md (final pass 2026-10-17), ported
 * from its data file factory/if6/spec/lesson.mjs string for string and coordinate for coordinate.
 *
 * THE STORY. Sid owns a piece of just one company, Deon's Moon Tees (lesson 4), which could drop to $0. He
 * wants to spread his money out (lesson 5), but 500 companies means 500 separate buys. Atlas puts a wooden
 * box on the workbench with a different company's piece in each compartment, and coins from many people
 * drop in: a fund. Sid and Sriyan each buy pieces of a different fund. The same companies are inside both,
 * but the yearly fees differ. "Does that matter?" Every Learn screen after the story answers part of that
 * question, and screen 8 answers it with 30 years of coin piles. Nobody in the story is right or wrong: the
 * lesson states outcomes ("the lower fee usually leaves more") and never says choose, pick or should.
 *
 * HOW IT BUILDS. Beat 1 recalls lesson 4 in one line (Sid's one piece), beat 2 recalls lesson 5 in one clause
 * (spread out). Lesson 3 returns only where it is needed: a fee lowers "the percent it grows each year", one
 * of its three things. Each new idea is shown, then named, then used: the box before "fund", the list on the
 * wall before "index", the clock before "ETF", the fee coins before "expense ratio". Sid's and Sriyan's two
 * funds are the spine: screens 2, 4, 6, 7 and 8 all come back to them, so the lesson ends where the story
 * pointed.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC, "Mutual Funds and ETFs: A Guide for Investors" (Pub. 182): "Many investors find it less expensive to
 *    achieve such diversification through ownership of certain mutual funds or certain ETFs than through
 *    ownership of individual stocks or bonds"; "market indexes themselves have no expenses".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
 *  - SEC, "Saving and Investing" (Pub. 009): fund shares "rise or fall in value as the values of the stocks and
 *    bonds in the fund rise and fall". https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov, "Mutual Funds and ETFs": ETFs "pool money from many investors"; "Each ETF share represents
 *    an investor's part ownership"; "not guaranteed or insured by the FDIC or any other government agency ... You
 *    may lose some or all of the money you invest"; "Even small differences in fees and expenses can mean large
 *    differences in returns over time"; past performance does not predict future returns.
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
 *  - SEC investor.gov, "Index Funds": "You cannot invest directly in a market index"; an index fund "seeks to
 *    track the returns of a market index"; "some invest in all of the securities included in a market index,
 *    while others invest in only a sample"; managers "are not actively picking securities ... could mean lower
 *    overall costs"; "not all index funds have lower costs"; "If the holdings of two funds have identical
 *    performance, the fund with the lower cost generally will generate higher returns for you"; "An index fund
 *    may underperform its index because of fees and expenses, trading costs, and tracking error."
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
 *  - SEC investor.gov, "Investor Bulletin: Index Funds": "An index fund will be subject to the same general risks
 *    as the securities in the index it tracks."
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-26
 *  - SEC investor.gov, "Updated Investor Bulletin: Exchange-Traded Funds (ETFs)", Feb 23, 2023: "ETF shares are
 *    traded throughout the day on national stock exchanges and at market prices"; "ETFs can be index-based or
 *    actively managed".
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24
 *  - SEC investor.gov glossary, "Expense Ratio": "The percentage of a fund's average net assets used each year to
 *    pay the fund's operating expenses". https://www.investor.gov/introduction-investing/investing-basics/glossary/expense-ratio
 *  - SEC investor.gov, "Mutual Fund and ETF Fees and Expenses" (July 23, 2025): funds "pay for operating expenses
 *    out of fund assets"; "When fund fees are paid out of fund assets, the value of the fund decreases and the
 *    value of all the investors' shares decreases".
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin
 *  - SEC investor.gov, "Updated Investor Bulletin: How Fees and Expenses Affect Your Investment Portfolio" (July
 *    23, 2025): fees "reduce the amount of money in your investment portfolio earning a return". The lesson's
 *    method (each year the money grows, then the fee takes its percent) reproduces that bulletin's own $208,000,
 *    $198,000 and $179,000. https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect
 *  - Federal Reserve Bank of St. Louis, FRED series SP500: "The index includes 500 leading companies in leading
 *    industries of the U.S. economy"; "regarded as a gauge of the large cap U.S. equities market".
 *    https://fred.stlouisfed.org/series/SP500
 *  - Context only, never on screen: ICI 2025 Fact Book ch. 6 ("ETFs are largely index-based"; actively managed
 *    ETFs held 8.3% of ETF assets at year-end 2024; index equity ETFs averaged 0.14% asset-weighted in 2024).
 *    https://icifactbook.org/pdf/2025-factbook-ch6.pdf
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect)
 *    https://education.nsw.gov.au/content/dam/main-education/about-us/educational-data/cese/2017-cognitive-load-theory.pdf
 *    and the IES practice guide "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples then
 *    problems, Rec. 4 concrete then abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions)
 *    https://ies.ed.gov/ncee/wwc/PracticeGuide/1
 *
 * NO REAL $ OR % FIGURE IS ON SCREEN. The real facts are words: the S&P 500 holds 500 big US companies (FRED),
 * funds are not insured (SEC), you cannot buy an index (SEC), index funds trail their list partly from fees
 * (SEC). Lesson 5 already showed the real 2022 drop, so this lesson does not repeat it.
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): every real fund name, ticker and company inside a fund (3.3); active
 * versus passive as terms, the 92%, Morningstar, the Buffett bet and hedge funds (lessons 7 and 20); "Bogle's
 * folly", "$11 trillion", mutual funds by name, NAV, the once-a-day price, loads, 12b-1 fees, share classes and
 * taxes; market-cap weighting, tracking error, premiums and discounts, bid-ask spread; every old IF6 figure
 * ($174,494, $41,817, $541k/$440k/$101k, $28,000 per $100,000, "~10% since 1926"); the words basket,
 * securities, benchmark, stock exchange, portfolio and outperform.
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "piece" (IF1 and IF4's word),
 * with "share" named once as another word for it (screen 2 and vocab) so lesson 7 can say "shares"; "fund",
 * then "index fund" and "ETF" once named; "fee" in pictures and captions, "expense ratio" as its name, used in
 * practice; "list", with "index" as its name (never basket, benchmark or yardstick); "worth" for what a piece
 * is worth, "price" only for what one piece costs right now (screen 6); "grow", "drop", "lose" (never perform
 * or return).
 *
 * WHY "FUND" AND "INDEX FUND" ARE NOT VOCAB TERMS. native-lesson-pin bans every term word from every vocab
 * definition and `ask`, and "fund" is the plain word ETF and expense ratio are defined with. They are taught on
 * cards (screens 2 and 4) and used in five questions instead.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Beat 1
 * recalls IF4's story ("Deon's Moon Tees") and the pictures reuse IF4's places, so IF4 must stay registered
 * whenever IF6 is.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if6-story.ts (Deon is drawn INTO IF4's `driveway` frame at DEON_AT (33, 22), 14x15;
 * the `workshop` paints him out). The outer 5px of every frame fade into the lesson background
 * (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: no React Native imports, so the pins load
 * it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { ToggleState } from '../mobile-lesson/parts/toggle';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if6';
const deckId = (screen: number) => `native:investing-fundamentals:6:s${String(screen)}`;
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every figure
 * on screens 7 and 8, in vocab and in practice 12 is computed from these four, never typed twice, so a changed
 * number can never leave a total, a gap or a pile height that no longer agrees with the rest.
 */
/** Each friend's money in his fund. */
export const START = 1000;
/** Growth a year before fees, in %: lesson 2's "Avg 10% a year" for big US stocks since 1928, so the learner has seen it before. */
export const GROWTH = 10;
/** Sid's and Sriyan's yearly fees, in %. 0.03% is realistic for a big index fund and 1% unusual (ICI 2025, context only). */
export const FEE_SID = 0.03;
export const FEE_SRI = 1;
/**
 * The SEC's method (facts.json feeMethod, the fees bulletin above): each year the money grows, then the fee takes
 * its percent. It reproduces that bulletin's own chart figures.
 */
const after = (fee: number, years: number) => {
  let v = START;
  for (let y = 0; y < years; y += 1) v = v * (1 + GROWTH / 100) * (1 - fee / 100);
  return v;
};
const YEARS = [1, 10, 30] as const;
type Year = (typeof YEARS)[number];
/**
 * Shown totals are rounded to whole dollars, and each gap is the difference of the SHOWN totals, so the screen
 * adds up: year 1 $1,100 and $1,089 (gap $11), year 10 $2,586 and $2,346 ($240), year 30 $17,293 and $12,907
 * ($4,386). 30 x $11 is $330, so the year-30 gap is about 13 times "30 times year 1's gap". Of that $4,386,
 * about $1,418 is fee dollars and about $2,968 is growth those dollars never made: the lesson's why.
 */
export const SHOWN = Object.fromEntries(
  YEARS.map((y) => {
    const sid = Math.round(after(FEE_SID, y));
    const sri = Math.round(after(FEE_SRI, y));
    return [y, { sid, sri, gap: sid - sri }];
  }),
) as Record<Year, { sid: number; sri: number; gap: number }>;
/** Fee dollars on START in one year, before growth: the anchor beside every fee below 1% (IF1 tied % to $). */
const FEE_DOLLARS_SID = (START * FEE_SID) / 100; // 0.30
const FEE_DOLLARS_SRI = (START * FEE_SRI) / 100; // 10
/** Sid's fee as the label shows it ('$0.30'), so the pin's figure check sees it ("30 cents" would slip past). */
const SID_COST = `$${FEE_DOLLARS_SID.toFixed(2)}`;
/** Lesson 3's lever, the percent it grows each year, after Sriyan's fee: 1.10 x 0.99 = 1.089, about 9%. */
export const SRI_NET = Math.round(((1 + GROWTH / 100) * (1 - FEE_SRI / 100) - 1) * 100);
/**
 * Pile heights in scene px. Sid's are ORDINAL across years (the real totals grow 15.7 times; a year-1 pile in
 * proportion would be about 1px tall), and Sriyan's are EXACT within each year: his share of Sid's height,
 * 8/8, 11/12, 15/20. if6-props.ts draws them so (pile(..., tall, solid)): solid coins up to PILE_SRI, hollow
 * outlines above up to Sid's height, the gap. The labels carry every amount; the piles swap, never grow.
 */
export const PILE_SID: Record<Year, number> = { 1: 8, 10: 12, 30: 20 };
export const PILE_SRI = Object.fromEntries(YEARS.map((y) => [y, Math.round((PILE_SID[y] * SHOWN[y].sri) / SHOWN[y].sid)])) as Record<Year, number>;
/** The ETF's example price through one day: a drop, not a rise, so the price reads as moving both ways. */
const PRICE_AM = '$50.00';
const PRICE_PM = '$49.60';

/*
 * THE STAGE (lesson-spec.md section 3.2). Sriyan on the LEFT facing right, Sid on the RIGHT facing left, where
 * lesson 4 put them, so a learner who met them lending and owning knows them by side and colour: teal is always
 * Sriyan's, orchid always Sid's, gold always money. Neither walks across the stage, and no hand-off ever crosses
 * a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand at x 20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand at x 59 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held card rests just OUTSIDE the hand, touching it edge to edge (IF4's spots), so no prop ever overlaps a
 * body and story-motion-pin needs no allowance: IF6 lists 0 deliberate contacts.
 */
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33); // a 5-wide card
/** Walk-ins start just off stage on the right. */
const OFF_R = 82;
/** Pixel Atlas: outdoors right of the roof (IF4), indoors between the window and the plain wall (IF4). */
const ATLAS_OUT = at(62, 5);
const ATLAS_IN = at(21, 6);
/** On the bench close up, in its plain band (x 6..65, rows 8..20). */
const ATLAS_BENCH = at(40, 8);
/** Between the two coin piles, above the fund cards (x 33..44, rows 17..28). */
const ATLAS_PILES = at(33, 17);
/*
 * Labels live in two bands so a pill never sits on an actor: the floor (y 46, rows 46 to 52.5 at 4x) and the
 * sky (y 6, rows 6 to 12.5), the sky one where boxes and piles own the middle. Every right edge clears the
 * right feather (x 75), even at 3x.
 */
const FLOOR = 46;
const SKY = 6;
/** The story's fund box, 16x8, on the workshop bench (bench top row 37). */
const BOX = at(32, 29);
/** The close-up boxes, 24x14, on IF4's bench (bench top row 36). */
const BIG = at(10, 22);
const BOX_SRI = at(6, 22);
const BOX_SID = at(42, 22);
/** Sid's big fund card, 10x12, on the bench right of the box. */
const CARD = at(50, 24);
/** The big list, 20x26, pinned on the wall: rows 8..33, clear of a 2px question feather in band [6, 38). */
const LIST = at(8, 8);
/**
 * The story list, 9x28, rows 7..34: right of the Moon Tees sign and lamp (x 36..44), left of the clothesline
 * peg (x 51), 4px clear of Sid. At (36, 6), the first draft, it covered the lamp and the sign.
 */
const ROLL = at(45, 7);
/** Deon's fund card stands on the RIGHT end of his table (x 49..53), clear of him (x 33..46): not on his apron. */
const DEON_CARD = at(49, 31);
const PILE_X = { sri: 14, sid: 46 } as const;
/** Both piles are drawn PILE_SID[y] tall, standing on the bench top (row 36). */
const pileAt = (who: keyof typeof PILE_X, y: Year) => at(PILE_X[who], 36 - PILE_SID[y]);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a problem (one
// company, 500 buys) comes before any word, and the box is drawn before "fund" is said (concreteness fading). It
// ends on the question screen 8 answers, as IF1's ends on "Could her money grow instead?".
// "Many investors find it less expensive to achieve such diversification through ownership of certain mutual
// funds or certain ETFs than through ownership of individual stocks or bonds" (context for beat 3's "easier way";
// the claim "cheaper" is no longer on screen): SEC Pub. 182, https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
// ETFs "pool money from many investors" (beat 4): investor.gov "Mutual Funds and ETFs",
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
// "Not all index funds have lower costs" (beat 5, same companies, different fees): investor.gov "Index Funds",
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'One piece, many companies',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'One piece, many companies',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway',
            // A recall of lesson 4 in one line: IF4 says "Sid pays $300 for a piece of Moon Tees" and, in its
            // going-broke example, "Sid's piece is now worth nothing". $0 is the only figure, IF4's own floor.
            caption: "Sid owns a piece of one company, Deon's Moon Tees. If it closed, that piece could drop to $0.",
            a11y: "On Deon's driveway, Sid walks up holding his purple card, his one piece of Moon Tees. Sriyan waits on the other side. Atlas blinks.",
            labels: [{ id: 'one', text: '1 company', at: at(39, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              // The card rides his hand on the walk: the same start offset, length and gait as his walk, so it is
              // carried (mt-piece-walk gives it his walk clock), never sliding through him.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'mt-piece', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              { actor: 'glint', do: 'play', at: at(55, 32), atMs: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1300 },
            ],
          },
          {
            frame: 'workshop',
            // Sid's goal, with lesson 5 as a clause (a recall, not a re-pitch of lesson 5). It names lesson 5's own
            // group of 500 (its 2022 card, Meta against the group), because without the group "why 500?" has no
            // answer (review, 2026-10-17).
            caption: "Sid wants to spread his money over lesson 5's group of 500 big US companies. That's 500 separate buys.",
            a11y: 'Inside the garage, a long paper list of companies unrolls down the wall behind the bench. Sid and Sriyan look at it. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              still('sid', SID),
              // atMs 0: a `play` shows its still until it starts, so a later start would flash the whole list first.
              { actor: 'list-roll', do: 'play', at: ROLL },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1000 },
            ],
          },
          {
            frame: 'workshop',
            // "Buy once" answers beat 2's "500 separate buys". The draft's "often a cheaper one too" (SEC Pub. 182) was
            // cut in review (2026-10-17): nothing here says why, and beat 5 and screen 7 then show funds charging a
            // yearly fee that owning the companies directly does not, so "cheaper" read as wrong by the end.
            caption: 'Atlas shows an easier way: one thing you buy once that holds pieces of many companies.',
            a11y: "Atlas hops. A wooden box lands on the bench, split into small compartments with a different company's piece in each.",
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'atlas', do: 'play', at: ATLAS_IN },
              // 300ms: the list from beat 2 has faded (ACTOR_EXIT_MS 260) before the box lands near where it hung.
              { actor: 'box', do: 'stamp', at: BOX, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(33, 28), atMs: 1000 },
            ],
          },
          {
            frame: 'workshop',
            // Named only now, after the box and the coins: "pool money from many investors" (investor.gov).
            caption: 'Lots of people pay into it, and each gets pieces of it. This is called a fund.',
            a11y: 'Three gold coins, money from many people, drop into the box one after another. Sid and Sriyan watch. Atlas does a happy hop.',
            labels: [{ id: 'fund', text: 'Fund', at: at(36, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              still('sid', SID),
              still('box', BOX),
              // Each coin lands on the box's top edge (rows 25..28; the box starts on row 29), never inside it, then
              // fades: it reads as dropping in, nothing rests inside anything, and no CONTAINERS entry is needed.
              { actor: 'coin-1', do: 'enter', from: at(33, 18), at: at(33, 25), ms: 450 },
              { actor: 'coin-1', do: 'exit', atMs: 500 },
              { actor: 'coin-2', do: 'enter', from: at(38, 16), at: at(38, 25), atMs: 350, ms: 450 },
              { actor: 'coin-2', do: 'exit', atMs: 850 },
              { actor: 'coin-3', do: 'enter', from: at(43, 18), at: at(43, 25), atMs: 700, ms: 450 },
              { actor: 'coin-3', do: 'exit', atMs: 1200 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1300 },
            ],
          },
          {
            frame: 'workshop',
            // The lesson's spine and its question. "Not all index funds have lower costs" (investor.gov): funds
            // holding the same companies can charge different fees. Nobody is wrong to own either fund.
            caption: 'Sid and Sriyan buy pieces of two different funds. Same companies inside, different yearly fees. Does that matter?',
            a11y: "Sriyan and Sid each hold a small card striped with every company's colour, teal for Sriyan, purple for Sid. A coin floats up from each, Sriyan's bigger.",
            labels: [
              { id: 'sri', text: 'Bigger fee', at: at(5, FLOOR), tone: 'ink' },
              { id: 'sid', text: 'Tiny fee', at: at(48, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              still('sid', SID),
              // The box stays on the bench (2026-10-17, off the spec): without it, beat 4's box faded away for no
              // reason as the cards arrived, and this beat's rest is then the takeaway's own `friends` still.
              still('box', BOX),
              { actor: 'fp-sri', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'fp-sid', do: 'enter', at: SID_HAND5, atMs: 300, ms: 300 },
              // Coin sizes are ORDINAL (bigger, smaller), never amounts: no figure is drawn. Each rises from beside its
              // owner's card, never across a body, and fades, so nothing is left in mid-air at rest.
              { actor: 'fee-l', do: 'enter', from: at(22, 28), at: at(22, 23), atMs: 900, ms: 500 },
              { actor: 'fee-l', do: 'exit', atMs: 1450 },
              { actor: 'fee-s', do: 'enter', from: at(56, 30), at: at(56, 25), atMs: 900, ms: 500 },
              { actor: 'fee-s', do: 'exit', atMs: 1450 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1600 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: what a piece of a fund is (pixel Atlas presents) ──────────────────────────────── */
// The first chip states the rule ("It goes up or down with them"); the next two show it going down: one company
// closing (a tiny loss) against a drop that hits nearly all (lesson 5's limit of owning many companies, recalled
// in one clause, now inside one fund). Screen 3 then asks about a company going UP, so the check applies the rule
// the other way round instead of repeating a picture. A lit thing and its dim or shut twin are ONE actor with a
// `ghost`, so a re-tap never puts two sprites on one spot.
// "Each ETF share represents an investor's part ownership of the ETF's portfolio"; "not guaranteed or insured by
// the FDIC or any other government agency ... You may lose some or all of the money you invest" (the footer):
// investor.gov "Mutual Funds and ETFs", https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
// Fund shares "rise or fall in value as the values of the stocks and bonds in the fund rise and fall": SEC "Saving
// and Investing", https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// "An index fund will be subject to the same general risks as the securities in the index it tracks" ("Bad
// year"): Investor Bulletin: Index Funds, https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-26
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'A fund',
  title: 'What a piece of a fund is',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "A piece of Sid's fund",
        artKey: ART,
        footer: "A fund isn't insured like bank savings. Source: SEC (investor.gov).",
        states: [
          {
            chip: 'One piece',
            frame: 'bench',
            // Up AND down, so screen 3's great-year question applies a rule the learner was shown. "A slice of every
            // company" already says it is not one whole company (screen 3's fourth option still tests that).
            caption: "Each piece of Sid's fund is a tiny slice of every company inside. It goes up or down with them.",
            a11y: "On the workbench, a box with a different company's piece in each compartment. Beside it, Sid's card, striped with every company's colour.",
            labels: [{ id: 'piece', text: '1 piece', at: at(41, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_BENCH),
              still('box-big', BIG),
              { actor: 'fp-big', do: 'stamp', at: CARD },
              { actor: 'glint', do: 'play', at: at(51, 23), atMs: 700 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 900 },
            ],
          },
          {
            chip: 'One closes',
            frame: 'bench',
            // One label id across the three chips, so the words crossfade in place.
            caption: "If one company inside closes, each piece loses only that tiny slice, so it's worth just a bit less.",
            a11y: "One compartment in the box goes dark and empty. A thin sliver of one stripe on Sid's card turns grey.",
            labels: [{ id: 'piece', text: 'Tiny loss', at: at(41, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_BENCH),
              still('box-big', BIG),
              { actor: 'box-big', do: 'ghost', ghostSprite: 'box-big-shut' },
              still('fp-big', CARD),
              { actor: 'fp-big', do: 'ghost', ghostSprite: 'fp-big-dent', atMs: 500 },
            ],
          },
          {
            chip: 'Bad year',
            frame: 'bench',
            // "Owning many companies can't stop that": lesson 5's limit, scoped as lesson 5 scoped it (native if5.ts,
            // its toggle's last chip: "Owning many can't stop that"). Never "spreading out can't stop that": IF2's half
            // and half mix (1931: 23% against 44%) shows mixing in other kinds of investment did soften a drop that hit nearly every
            // company. "Nobody pays back that loss" (the draft) made a reader stop and ask who would; the footer
            // carries "not insured".
            caption: "When nearly every company inside drops at once, each piece drops too. Owning many companies can't stop that.",
            a11y: "A row of small amber down arrows appears over the box, every piece inside dims, and Sid's card dims too.",
            labels: [{ id: 'piece', text: 'Worth less', at: at(41, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_BENCH),
              still('box-big', BIG),
              // Amber, never red. 22x5 at (11, 16): rows 16..20, one row clear of the box (row 22).
              { actor: 'downs', do: 'stamp', at: at(11, 16) },
              { actor: 'box-big', do: 'ghost', ghostSprite: 'box-big-dim', atMs: 300 },
              still('fp-big', CARD),
              { actor: 'fp-big', do: 'ghost', ghostSprite: 'fp-big-dim', atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Fund',
      // "(or other investments)": SEC Pub. 182, funds hold stocks, bonds and other investments, not only companies.
      plain: 'One thing you can buy that holds pieces of many companies (or other investments), paid for by many people.',
      scene: { archetype: 'spread', accent: 'green', explain: "Lots of people's money goes in, and each person owns pieces of everything inside.", story: { artKey: ART, still: 'fund-box' } },
    },
    {
      kind: 'term',
      term: 'Share',
      // Said once, visibly, beside "fund" (map finding 2), so lesson 7 can say "shares". Lesson 1's Stock card
      // already said "People also call a piece of a company a share" in its VoiceOver line.
      plain: 'Another word for one piece of a company or of a fund. Both words mean the same thing.',
      scene: { archetype: 'split', accent: 'green', explain: 'Lesson 1 said it too: people also call a piece of a company a share.', story: { artKey: ART, still: 'share' } },
    },
  ],
};

/* ── Screen 3: quick check, one company's great year ─────────────────────────────────────────── */
// Recall turned around: screen 2 stated the rule and showed a company closing; this asks about one doing great.
// "The rest don't change" closes the only gap a careful reader could argue through (what if the other 499
// fell?), so exactly one option is right. The wrong options are real beliefs: owning the fund is separate from
// its companies, one company's year lifts it a lot. Sources as screen 2.
const s3: NativeChoiceStep = {
  type: 'microCheck',
  question: "Deon buys 1 piece of a fund that holds 500 companies. One has a great year; the rest don't change. What happens to his piece?",
  options: ["It's worth a little more", 'Nothing, he only owns the fund', "It's worth a lot more"],
  correct: 0,
  explanationCorrect: "Right. His piece is a slice of every company inside, so one company's great year lifts it, but only a little.",
  explanationWrong: "His piece is a tiny slice of all 500 companies. One company's great year lifts it, but only a little.",
  explainWhenRight: true,
  // Deon at his table with his white-edged fund card on the table's right end. No labels and no arrows: how the
  // piece moves is the question.
  scene: {
    artKey: ART,
    frame: 'driveway',
    a11y: 'Deon at his Moon Tees table at night, a small striped card standing on the table beside him: his piece of a fund.',
    cast: [still('fp-deon', DEON_CARD)],
  },
};

/* ── Screen 4: a list, and a fund that copies it ─────────────────────────────────────────────── */
// Lesson 5's unnamed "group of 500 big US companies" gets its name (lessons 23 and 24 recall it). "You can't buy
// the list itself" comes before the index fund, so the index fund is the answer to a problem, not a definition.
// "Sid's fund does" ties the word to the story, so screen 5 asks about something the learner has seen.
// investor.gov "Index Funds": a market index measures "a 'basket' of securities" (the lesson says "list", never
// "basket"); "You cannot invest directly in a market index"; an index fund "seeks to track the returns of a market
// index"; "some invest in all of the securities included in a market index, while others invest in only a sample";
// managers "are not actively picking securities ... could mean lower overall costs".
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
// FRED SP500: "The index includes 500 leading companies in leading industries of the U.S. economy"; "regarded as a
// gauge of the large cap U.S. equities market" ("People watch it to see how big US companies are doing").
// https://fred.stlouisfed.org/series/SP500
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'The list',
  title: 'A list, and a fund that copies it',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'A list of companies',
        artKey: ART,
        footer: 'Moon Tees is made up. Sources: SEC (investor.gov) and the St. Louis Fed.',
        states: [
          {
            chip: 'A list',
            frame: 'bench',
            // "Moon Tees is too small": a true beat about what the list is (500 leading companies, FRED). "Picked by a
            // team using set rules": S&P DJI's S&P 500 benchmark statement says member selection "is at the discretion
            // of the Index Committee and is based on the eligibility criteria", so not by rules alone.
            // https://www.spglobal.com/spdji/en/documents/additional-material/sp500-indices-benchmark-statement.pdf
            caption: "Lesson 5's 500 big US companies are a list, picked by a team using set rules. Moon Tees is too small.",
            a11y: "A long list hangs on the workshop wall, row after row of small company marks. Moon Tees' purple card sits on the bench, not on the list.",
            cast: [still('list-big', LIST), { actor: 'mt-piece', do: 'stamp', at: at(31, 30), atMs: 600 }],
          },
          {
            chip: 'Its name',
            frame: 'bench',
            caption: "It's called the S&P 500. People watch it to see how big US companies are doing.",
            a11y: 'The top of the list lights up gold: its name, the S&P 500.',
            labels: [{ id: 'name', text: 'S&P 500', at: at(31, 8), tone: 'accent' }],
            cast: [still('list-big', LIST), { actor: 'list-big', do: 'ghost', ghostSprite: 'list-big-named' }],
          },
          {
            chip: 'Copy it',
            frame: 'bench',
            // "Pieces of its companies": a fund buys pieces, never whole companies (the lesson's one word, and what
            // challenge 1's wrong option "One whole company from the fund" tests).
            caption: "You can't buy the list itself. But a fund can copy it by buying pieces of its companies. Sid's fund does.",
            a11y: "A fund box fades in on the bench beside the list. Its compartments hold the same companies, in the list's colours.",
            labels: [
              { id: 'name', text: 'S&P 500', at: at(31, 8), tone: 'accent' },
              { id: 'fund', text: 'Index fund', at: at(41, FLOOR), tone: 'accent' },
            ],
            cast: [
              still('list-big', LIST),
              { actor: 'list-big', do: 'ghost', instant: true, ghostSprite: 'list-big-named' },
              // An `enter`, so a re-tap of an earlier chip hides the box at once.
              { actor: 'box-big', do: 'enter', at: at(46, 22), ms: 600 },
              { actor: 'glint', do: 'play', at: at(47, 21), atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Index',
      // The same words as s9's Index definition (one meaning, not two). "Using set rules", not "by set rules":
      // the S&P 500's own members are chosen by a committee using its eligibility rules (the 'A list' chip).
      plain: 'A list of companies picked using set rules. People watch it to see how that group is doing.',
      // Squares beat 2 (Sid wants lesson 5's group of 500) with "you can't buy the list itself", so a learner who
      // remembers his goal is not tempted to call screen 13's last statement false.
      scene: { archetype: 'anchor', accent: 'green', explain: "The S&P 500 is one. You can't buy the list itself, so Sid would need a fund that copies it.", story: { artKey: ART, still: 'list' } },
    },
    {
      kind: 'term',
      term: 'Index fund',
      // "About like the list": an index fund "seeks to track" its index and may trail it (screen 8's last idea).
      // "Pieces of the list's companies", never "the companies": a fund buys pieces, not whole companies.
      plain: "A fund that copies a list. It buys pieces of the list's companies, so it goes up or down about like the list.",
      scene: { archetype: 'spread', accent: 'green', explain: 'Many hold every company on their list. Some hold only a sample of them.', story: { artKey: ART, still: 'copy' } },
    },
    {
      kind: 'idea',
      title: 'Why its yearly fee can be smaller',
      // "Can", not "does": investor.gov says it "could mean lower overall costs" and "not all index funds have
      // lower costs". "Active" is lesson 7's word, so it is not used here (the VoiceOver line points there).
      // Tied to the story's "yearly fees" (beat 5), not to "costs to run", which screen 7 has not taught yet.
      // "Instead of paying people to pick": the LIST is picked by a team (the 'A list' chip), the fund copies it.
      body: 'It copies its list instead of paying people to pick companies, so its fee can be smaller.',
      scene: { archetype: 'fee', accent: 'green', explain: 'Funds that pay people to pick companies come in lesson 7.', story: { artKey: ART, still: 'low-cost' } },
    },
  ],
};

/* ── Screen 5: quick check, the list has a bad year ──────────────────────────────────────────── */
// Apply: it needs screen 2 (a piece moves with what's inside) and screen 4 (an index fund holds the list's
// companies). Each wrong option is a facts.json misconception: insured like savings, 500 can't drop. The draft's
// "its fee is small" option was cut: fees are not taught until screen 7.
// Investor Bulletin: Index Funds, https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-26
// investor.gov "Mutual Funds and ETFs" (not insured), https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
const s5: NativeChoiceStep = {
  type: 'microCheck',
  question: 'The S&P 500 has a bad year. What happens to a piece of an index fund that copies it?',
  // The right option no longer repeats the Index fund card's "about like the list" (review, 2026-10-17), so it
  // cannot be matched by its words a tap after reading them.
  options: ['It drops too, by about as much', "Nothing, it's insured like savings", "It can't drop, since it holds 500"],
  correct: 0,
  explanationCorrect: "Right. It holds pieces of the companies on the list, so it falls about as much. Funds aren't insured like bank savings.",
  explanationWrong: "It falls about like the list, because it holds pieces of those companies. Funds aren't insured, and all 500 can drop together.",
  explainWhenRight: true,
  // The Index fund card's own picture (still `copy`), so the question recalls where the learner saw it. No down
  // arrows: how the fund moves is what the question asks. Band [6, 38) keeps the list's header (row 8) out of
  // the strip's 2px feather.
  scene: {
    artKey: ART,
    frame: 'copy',
    band: [6, 38],
    a11y: 'The S&P 500 list on the workshop wall, gold at the top, and a fund box on the bench holding the same companies.',
  },
};

/* ── Screen 6: a fund you buy like a stock ───────────────────────────────────────────────────── */
// "Like a stock" leans on lesson 1's stock and lesson 4's "cash only when sold"; new here is "any time during the
// day, at a price that can change while you wait", which lesson 7 contrasts with the once-a-day mutual fund. The
// idea card splits the two words (how you buy versus what it holds) and says on screen "Some ETFs don't copy a
// list", which screen 13's first statement tests. "Some" and "many", never "most": by money ETFs are mostly index
// funds (ICI 2025, context only), but by count actively managed ETFs have grown fast, so "most" may be false.
// Updated Investor Bulletin: ETFs (Feb 23, 2023): "ETF shares are traded throughout the day on national stock
// exchanges and at market prices"; "ETFs can be index-based or actively managed".
// https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24
// ICI 2025 Fact Book ch. 6 (context for "many", not on screen): https://icifactbook.org/pdf/2025-factbook-ch6.pdf
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Buying it',
  title: 'A fund you buy like a stock',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's fund, through the day",
        artKey: ART,
        // $50.00 and $49.60 are made up. The label crossfades after the hands move: no number ticks (AGENTS.md).
        footer: 'Example prices.',
        states: [
          {
            chip: '10:00 am',
            frame: 'bench-clock',
            caption: "Some funds can be bought or sold like a stock, any time during the day. Sid's fund is one.",
            a11y: "Sid's striped card on the workbench under a wall clock showing 10 o'clock. One piece costs 50 dollars.",
            labels: [{ id: 'price', text: `Price: ${PRICE_AM}`, at: at(28, 12), tone: 'ink' }],
            cast: [still('fp-big', at(35, 24)), still('hands', at(9, 8))],
          },
          {
            chip: '2:00 pm',
            frame: 'bench-clock',
            caption: 'Its price can change while he waits, as the companies inside go up or down.',
            a11y: "The clock's hands move to 2 o'clock. One piece now costs 49 dollars 60 cents.",
            labels: [{ id: 'price', text: `Price: ${PRICE_PM}`, at: at(28, 12), tone: 'ink' }],
            cast: [
              still('fp-big', at(35, 24)),
              // One actor with a ghost twin, so going back to 10:00 crossfades the same hands instead of two sets
              // overlapping in one face (story-motion-pin found that on the first pass).
              still('hands', at(9, 8)),
              { actor: 'hands', do: 'ghost', ghostSprite: 'hands-2' },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'ETF',
      plain: 'A fund you can buy and sell like a stock, any time during the day. Its price can change while you wait.',
      // Lessons 1 to 5 never said "exchange" or "traded", so the letters come with their meaning in plain words.
      scene: { archetype: 'liquidity', accent: 'green', explain: 'ETF is short for exchange-traded fund: traded, or bought and sold, in the same market as stocks.', story: { artKey: ART, still: 'etf' } },
    },
    {
      kind: 'idea',
      title: 'ETF or index fund?',
      // "Some ETFs don't copy a list": ETFs "can be index-based or actively managed" (the ETF bulletin).
      body: "ETF says how you buy it. Index fund says what it holds. Some ETFs don't copy a list.",
      scene: { archetype: 'fork', accent: 'green', explain: "Sid's fund is both: an ETF that copies the S&P 500. A fund can be one, or both.", story: { artKey: ART, still: 'both' } },
    },
  ],
};

/* ── Screen 7: what a fund takes each year ───────────────────────────────────────────────────── */
// Every fee below 1% has its dollars beside it (IF1 tied percent to dollars): "$0.30 a year" next to "$10 a year"
// shows the gap without arithmetic. "Same companies" is said in the second chip, so the fee is the only
// difference (the story's spine). "No bill" meets the misconception "I'd notice a fee".
// Glossary, Expense Ratio: "The percentage of a fund's average net assets used each year to pay the fund's
// operating expenses". https://www.investor.gov/introduction-investing/investing-basics/glossary/expense-ratio
// "Instead of making you pay for these fees directly, both mutual funds and ETFs pay for operating expenses out of
// fund assets"; "When fund fees are paid out of fund assets, the value of the fund decreases and the value of all
// the investors' shares decreases" ("No bill"): Mutual Fund and ETF Fees and Expenses (July 23, 2025),
// https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin
// "Not all index funds have lower costs" (the footer's "Funds copying one list can charge different fees"):
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The yearly fee',
  title: 'What a fund takes each year',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two funds, same companies',
        artKey: ART,
        footer: `Example: ${usd(START)} in each fund. Funds copying one list can charge different fees.`,
        states: [
          {
            chip: "Sid's fund",
            frame: 'bench',
            caption: "Every year, Sid's fund takes a small part of his money in it to pay its costs.",
            a11y: "Two fund boxes on the workbench. A tiny coin floats up out of Sid's box, the purple one, and fades: 30 cents a year.",
            labels: [
              { id: 'sid-fee', text: `Fee: ${String(FEE_SID)}%`, at: at(40, SKY), tone: 'accent' },
              { id: 'sid-cost', text: `${SID_COST} a year`, at: at(38, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('box-sri', BOX_SRI),
              still('box-sid', BOX_SID),
              // Rises out of the box and fades (`enter` then `exit`), so a re-tap hides it at once and no coin is
              // left in mid-air at rest.
              { actor: 'fee-s', do: 'enter', from: at(53, 20), at: at(53, 16), ms: 500 },
              { actor: 'fee-s', do: 'exit', atMs: 550 },
            ],
          },
          {
            chip: "Sriyan's fund",
            frame: 'bench',
            caption: "Sriyan's fund holds the same companies. But its yearly fee takes a much bigger part.",
            a11y: "A bigger coin floats up out of Sriyan's box, the teal one, and fades: 10 dollars a year.",
            labels: [
              { id: 'sri-fee', text: `Fee: ${String(FEE_SRI)}%`, at: at(7, SKY), tone: 'accent' },
              { id: 'sri-cost', text: `${usd(FEE_DOLLARS_SRI)} a year`, at: at(5, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('box-sri', BOX_SRI),
              still('box-sid', BOX_SID),
              { actor: 'fee-l', do: 'enter', from: at(16, 18), at: at(16, 15), ms: 500 },
              { actor: 'fee-l', do: 'exit', atMs: 550 },
            ],
          },
          {
            chip: 'No bill',
            frame: 'bench',
            // "The money in the fund", never "the fund's own money", which sounds like money apart from Sid's: the
            // first chip said the fee takes "a small part of his money in it", and this says the same thing.
            caption: 'No bill comes. The fee is taken from the money in the fund, so each piece is worth a bit less.',
            a11y: 'Both coins float up out of their boxes and fade. Neither friend is sent a bill.',
            labels: [
              { id: 'sri-fee', text: `Fee: ${String(FEE_SRI)}%`, at: at(7, SKY), tone: 'accent' },
              { id: 'sid-fee', text: `Fee: ${String(FEE_SID)}%`, at: at(40, SKY), tone: 'accent' },
              { id: 'sri-cost', text: `${usd(FEE_DOLLARS_SRI)} a year`, at: at(5, FLOOR), tone: 'ink' },
              { id: 'sid-cost', text: `${SID_COST} a year`, at: at(38, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('box-sri', BOX_SRI),
              still('box-sid', BOX_SID),
              { actor: 'fee-l', do: 'enter', from: at(16, 18), at: at(16, 15), ms: 500 },
              { actor: 'fee-l', do: 'exit', atMs: 550 },
              { actor: 'fee-s', do: 'enter', from: at(53, 20), at: at(53, 16), ms: 500 },
              { actor: 'fee-s', do: 'exit', atMs: 550 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Expense ratio',
      // "A fund's yearly fee, as a percent of your money in it": the glossary's "percentage of a fund's average
      // net assets ... each year", in plain words. "Fee" stays the everyday word; this is the name every fund
      // prints, used again in practice (10, 13) and the challenge (3), and recalled by lesson 20.
      plain: "A fund's yearly fee, as a percent of your money in it. It comes out of the fund, so there's no bill.",
      // A whole-number anchor beside the decimal one, so 0.5% of $2,000 (screen 10) and 0.1% of $3,000
      // (challenge 3) follow a pattern the learner has seen twice, not once.
      scene: { archetype: 'fee', accent: 'green', explain: 'Lesson 1: percent means out of every 100. So 1% is $1 of every $100, and 0.03% is 3 cents.', story: { artKey: ART, still: 'fee-coin' } },
    },
  ],
};

/* ── Screen 8: does a small fee matter? (pixel Atlas presents) ───────────────────────────────── */
// Worked example (CESE; IES Rec. 2): three years of the same two funds by the SEC's method, then practice 11 and
// 12 fade it. "Year 10" ties the fee to lesson 3's lever (the percent it grows each year); "Year 30" plants the
// why question (screen 12). WHY YEAR 1's GAP IS $11, NOT SCREEN 7's "$10 a year": screen 7's labels are the fee on
// a $1,000 that stays $1,000 (its footer); here the money grows first ("growing 10% a year before fees"), so
// Sriyan's 1% comes out of $1,100. Said the other way, his $10 fee also never earns its 10%, $1 more. Either way
// it is the lesson's why in miniature; do not "fix" one number to match the other. Since review (2026-10-17) the
// screen says the order itself: the footer ("growing 10% a year, then the fee comes out") and the Year 1 caption
// ("Each fee came out after a year's growth, so the gap is over $10"). Sid's 0.03% of $1,100 is 33 cents, so his
// shown total rounds to $1,100. Amounts are labels that
// crossfade after the piles land; the piles swap between chips and never grow on screen (AGENTS.md).
// "If the holdings of two funds have identical performance, the fund with the lower cost generally will generate
// higher returns for you"; "An index fund may underperform its index because of fees and expenses, trading costs,
// and tracking error" ("can grow a bit less than their list, partly because the list has no fee"; the takeaway's
// "usually", the SEC's "generally"): investor.gov "Index Funds",
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
// "Even small differences in fees and expenses can mean large differences in returns over time"; past performance
// does not predict future returns (the VoiceOver line): investor.gov "Mutual Funds and ETFs",
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-2
// Fees "reduce the amount of money in your investment portfolio earning a return" ("money taken as a fee can't grow
// anymore"): How Fees and Expenses Affect Your Investment Portfolio (July 23, 2025),
// https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect
// "Market indexes themselves have no expenses" ("A list has no fee"): SEC Pub. 182,
// https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
const yearState = (y: Year, chip: string, caption: string, a11y: string, extra: StoryCue[] = []): ToggleState => {
  const labels: StoryLabel[] = [
    // Totals only: two "Name: $12,907" pills do not fit one row. The Year 1 caption says whose pile is whose, the
    // base bands are teal and purple, and each friend's fund card leans on his pile.
    { id: 'sri', text: usd(SHOWN[y].sri), at: at(8, FLOOR), tone: 'ink' },
    { id: 'sid', text: usd(SHOWN[y].sid), at: at(44, FLOOR), tone: 'ink' },
    { id: 'gap', text: `Gap: ${usd(SHOWN[y].gap)}`, at: at(26, SKY), tone: 'warn' },
  ];
  return {
    chip,
    frame: 'bench',
    caption,
    a11y,
    labels,
    cast: [
      still('atlas', ATLAS_PILES),
      still('fp-sri', at(29, 30)),
      still('fp-sid', at(61, 30)),
      // 300ms: the last chip's piles have faded (260ms) before these appear on the same spots.
      { actor: `pile-sri-${String(y)}`, do: 'enter', at: pileAt('sri', y), atMs: 300, ms: 400 },
      { actor: `pile-sid-${String(y)}`, do: 'enter', at: pileAt('sid', y), atMs: 300, ms: 400 },
      ...extra,
    ],
  };
};
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: '30 years',
  title: 'Does a small fee matter?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same companies, 30 years',
        artKey: ART,
        // The order is said on screen ("then the fee comes out"), so year 1's $11 gap reads as the method, not a
        // misprint of screen 7's "$10 a year" (review, 2026-10-17).
        footer: `Example: ${usd(START)} each, growing ${String(GROWTH)}% a year, then the fee comes out. Real years vary.`,
        states: [
          yearState(
            1,
            'Year 1',
            // $10 is screen 7's fee on $1,000; it is not repeated on this view (pin: no figure twice).
            `Sriyan's pile is left, Sid's right. Each fee came out after a year's growth, so the gap is over ${usd(FEE_DOLLARS_SRI)}.`,
            "Two piles of gold coins, the same height: Sriyan's on the left, teal card beside it; Sid's on the right, purple card beside it. Atlas floats between.",
          ),
          yearState(
            10,
            'Year 10',
            // Lesson 3: "Three things decide the total ... the percent it grows each year". 1.10 x 0.99 = 1.089.
            `A fee lowers one of lesson 3's three things: the percent it grows each year. Sriyan's drops to about ${String(SRI_NET)}%.`,
            "Both piles are taller. Sriyan's is a little shorter, with a thin dashed outline on top showing what he's missing.",
          ),
          yearState(
            30,
            'Year 30',
            // $4,386 is about 13 times 30 x $11: the question screen 12 asks.
            "Now the gap is far more than 30 times year 1's gap. Only the fee was different.",
            "Both piles are much taller. Sid's stands well above Sriyan's, and a tall dashed outline on Sriyan's shows the gap. Atlas blinks.",
            [{ actor: 'atlas', do: 'play', at: ATLAS_PILES, atMs: 900 }],
          ),
        ],
      },
    },
    {
      kind: 'idea',
      // Lesson 1's own term, turned around, so the why has a name the learner already owns.
      title: 'Compound growth, backwards',
      body: "Each fee is a percent of a bigger total. And money taken as a fee can't grow anymore.",
      scene: { archetype: 'compound', accent: 'green', explain: 'Lessons 1 and 3 showed money growing on its own growth. A yearly fee works the other way.', story: { artKey: ART, still: 'gap' } },
    },
    {
      kind: 'idea',
      title: 'A bit behind the list',
      // "Can", not "usually": the SEC says an index fund "may underperform" its index (investor.gov "Index Funds")
      // and "can underperform its index due to fees and taxes" (Pub. 182). "Partly because the list has no fee":
      // "market indexes themselves have no expenses" (Pub. 182). Review (2026-10-17) cut "Fees are known; growth
      // isn't" from the body (a riddle with a semicolon, and too broad: the fees bulletin says some costs are not
      // in the expense ratio), so the explain says only that the yearly fee is told ahead of time (a fund prints its
      // expense ratio in its prospectus's fee table, per the fees bulletin above; paraphrase, not a quote).
      body: 'Index funds can grow a bit less than their list, partly because the list has no fee.',
      scene: { archetype: 'anchor', accent: 'green', explain: "A fund tells you its yearly fee ahead of time. Its growth isn't known, and past growth doesn't predict it.", story: { artKey: ART, still: 'trail' } },
    },
    {
      kind: 'takeaway',
      // The lesson's one outcome, stated neutrally (CONSTITUTION 3.3: no choose, pick or should). "Usually": the SEC
      // says "generally", and two funds with the same companies can still differ in weighting, sampling (screen
      // 4), tracking and trading costs. The explain states what the learner saw instead of asking them to deny it.
      body: 'An index fund copies a list. With the same companies, the lower fee usually leaves more.',
      scene: { archetype: 'leak', accent: 'green', explain: 'In the story, the companies and their growth were the same. Only the yearly fee was different.', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named on a Learn card, and the
// definitions are the Learn cards' words, so there is one meaning, not two. Every `ask` is a new situation with a
// new person (Deon's aunt, the nightly news, Mia, Ben) and contains no term word (native-lesson-pin), so the quiz
// tests the idea, not a keyword. The Index ask says "group", lesson 5's word, not the definition's "list".
// Sources as screens 2, 4, 6 and 7.
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Share',
      definition: 'Another word for one piece of a company or of a fund. Both words mean the same thing.',
      example: 'Each piece Sid owns of his fund is a share of it: a tiny slice of every company inside.',
      sentence: 'A share and a piece are the same thing.',
      ask: "Which word fits? Deon's aunt buys 1 of the 100 equal pieces of Moon Tees.",
    },
    {
      term: 'Index',
      definition: 'A list of companies picked using set rules. People watch it to see how that group is doing.',
      // FRED SP500: "500 leading companies in leading industries of the U.S. economy".
      example: 'The S&P 500 is one: a list of about 500 big US companies.',
      sentence: "You can watch it, but you can't buy the list itself.",
      ask: 'Which word fits? Each night, the news says how one group of 500 big companies did that day, all together.',
    },
    {
      term: 'ETF',
      definition: 'A fund you can buy and sell like a stock, any time during the day. Its price can change while you wait.',
      example: `Example: a piece of Sid's fund cost ${PRICE_AM} at 10 am and ${PRICE_PM} at 2 pm.`,
      sentence: "It tells you how you buy a fund, not what's inside it.",
      ask: 'Which word fits? Mia buys a fund at 10 in the morning and sells it at noon, at a different price.',
    },
    {
      term: 'Expense ratio',
      definition: "A fund's yearly fee, as a percent of your money in it. It comes out of the fund, so there's no bill.",
      example: `Example: Sriyan's fund takes ${String(FEE_SRI)}% a year, ${usd(FEE_DOLLARS_SRI)} for every ${usd(START)} in it.`,
      sentence: 'You never see a bill. Your piece is just worth a bit less.',
      ask: "Which word fits? Each year, Ben's fund quietly keeps a small part of his money in it to pay its costs.",
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" or "In the example" (CONSTITUTION 3.1), as IF1 did.

// Compute rung: screen 7's worked dollars ($10 and $0.30 on $1,000) faded into a problem with new numbers (0.5% of
// $2,000), using the name "expense ratio". Each wrong option is a real decimal slip: $1 (0.05%), $100 (5%), $0.50
// (0.5% of $100). Glossary, Expense Ratio, https://www.investor.gov/introduction-investing/investing-basics/glossary/expense-ratio
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: 'Example: Deon has $2,000 in a fund all year. Its expense ratio is 0.5%. How much does that fee take this year?',
  options: ['$10', '$1', '$100', '$0.50'],
  correct: 0,
  explanation: '0.5% is 50 cents of every $100. $2,000 is 20 hundreds, and 20 times 50 cents is $10.',
  explainWhenRight: true,
  // The fee leaving a fund, as screen 7 drew it, with no amount: the amount is the question. Band [14, 46) so the
  // coin (rows 16..19) clears the strip's 2px feather. The one place a fee coin rests: above the box, leaving.
  scene: {
    artKey: ART,
    frame: 'bench',
    band: [14, 46],
    a11y: 'A fund box on the Moon Tees workbench, a small gold coin rising out of its top: the yearly fee leaving the fund.',
    cast: [still('box-big', at(28, 22)), still('fee-l', at(38, 16))],
  },
};

// Compare rung, with dollars, not percents (no percent-only fee math). "After 20 years" makes "about the same"
// tempting. Distractors: a higher fee buys a better fund ($8); a few dollars don't matter, or the same companies
// mean the same result (about the same). investor.gov "Index Funds" (identical holdings, lower cost),
// https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-4
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Example: two index funds copy the same list. One takes $1 a year per $1,000, the other $8. Which leaves you more after 20 years?',
  // Every option is bare, as in challenge 5 (2026-10-18, cut so it fits under its picture), so the right one is
  // not the only option without a reason (review, 2026-10-17). The reason is the explanation's job.
  options: ['The one taking $1', 'The one taking $8', 'About the same'],
  correct: 0,
  explanation: 'The companies inside grow the same, so only the fee differs. The $1 fund takes less each year, so it leaves more, and the gap grows.',
  explainWhenRight: true,
  // The two friends' boxes, the same company pieces in each. No labels: a fee would hint at the answer.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: 'Two fund boxes side by side on the workbench, the same company pieces in each.',
    cast: [still('box-sri', BOX_SRI), still('box-sid', BOX_SID)],
  },
};

// Deep explanatory question (IES Rec. 7), the lesson's "why". The correct option paraphrases the idea card ("the
// same 1% of a bigger total, and fee money stops growing") and is not the longest. Distractors: the percent rose
// (it didn't, the dollars did), better companies (they were the same).
// How Fees and Expenses Affect Your Investment Portfolio,
// https://www.investor.gov/additional-resources/news-alerts/alerts-bulletins/updated-investor-bulletin-how-fees-expenses-affect
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: `In the example, why is year 30's gap far more than 30 times year 1's ${usd(SHOWN[1].gap)}?`,
  options: ['The same 1% of a bigger total, and fee money stops growing', "Sriyan's fund raised its percent fee a little bit every single year", "Sid's fund held better companies"],
  correct: 0,
  explanation: "The fee is a percent of a total that keeps growing, so it takes more dollars each year. And each dollar it takes can't grow anymore.",
  explainWhenRight: true,
  // The "Compound growth, backwards" card's own picture, so the question recalls where the learner saw it.
  scene: {
    artKey: ART,
    frame: 'gap',
    band: [12, 44],
    a11y: "The two coin piles after 30 years: Sid's tall, Sriyan's shorter, with a dashed outline where the gap is.",
  },
};

// Whole-lesson retrieval: one statement each from screens 6, 2 and 4, 7, and 4, balanced 2 true and 2 false, each
// using a name the lesson taught (ETF, index fund, expense ratio, S&P 500). ETF bulletin (index-based or actively
// managed); investor.gov "Index Funds" and "Mutual Funds and ETFs" (same risks, not insured, cannot invest directly
// in an index); the fees bulletin (paid out of fund assets): the URLs above.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'friends', a11y: 'Sriyan and Sid in the garage, each holding a striped card, a piece of his fund.' },
  statements: [
    // "Many do, but some don't": true by count and by money (see screen 6), where "most" may not be.
    { s: 'Every ETF copies a list.', a: false, explanation: "Many do, but some don't. ETF says how you buy a fund, not what it holds." },
    { s: 'An index fund that copies the S&P 500 can lose money.', a: true, explanation: "It holds pieces of those companies, so when they drop, it drops. Funds aren't insured like bank savings." },
    { s: "You get a bill every year for a fund's expense ratio.", a: false, explanation: "It's taken from the money in the fund, so your piece is just worth a bit less. No bill comes." },
    // "In one buy", not "is how people own": story beat 2 said you could make 500 separate buys instead.
    { s: "You can't buy the S&P 500 list itself.", a: true, explanation: "It's just a list. A fund that copies it lets people own pieces of all its companies in one buy." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF7 to IF10 warmup recall ───── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are facts.json misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    question: 'What does one piece of a fund that holds 500 companies give you?',
    options: ['A tiny slice of every company in it', 'One whole company from the fund', 'A loan the fund pays back with extra', 'Nothing until the fund is sold'],
    correct: 0,
    explanation: 'A fund holds pieces of many companies. One piece of the fund is a small slice of all of them, so it goes up or down with them.',
  },
  {
    // The misconception "500 companies means it can't lose", not screen 5's question again.
    question: 'A fund holds pieces of 500 big US companies. Can a piece of that fund lose money?',
    options: ['Yes, if most of those companies drop', "No, 500 companies can't all drop", 'No, funds are insured just like bank savings', 'Only if the fund itself closes'],
    correct: 0,
    // "Owning many companies", lesson 5's own scope (screen 2's "Bad year"), never all spreading out.
    explanation: "A piece rises and falls with the companies inside. Owning many companies can't stop a drop that hits nearly all of them, and funds aren't insured.",
  },
  {
    // A fee below 1% in dollars: the lesson's new skill. Each wrong option is a decimal slip (1%, 0.01%, 10%).
    question: 'Example: you have $3,000 in a fund all year. Its expense ratio is 0.1% a year. How much does it take?',
    options: ['$3', '$30', '$0.30', '$300'],
    correct: 0,
    explanation: '0.1% is 10 cents of every $100. $3,000 is 30 hundreds, and 30 times 10 cents is $3.',
  },
  {
    // The lesson's deep question is asked (4th), not left in the recall pool.
    question: 'Why can a small yearly fee make a big difference after 30 years?',
    options: ['It comes from a growing total, and fee money stops growing', 'The fund keeps raising its percent fee a little bit every year', 'Fees only start after the first 10 years', 'Big funds always charge a bigger percent'],
    correct: 0,
    explanation: "The fee is a percent of a total that keeps growing, so it takes more dollars each year, and money taken as a fee can't grow anymore.",
  },
  {
    // Warmup recall pool only (the first 4 are asked): screen 11's shape, the easiest of the five.
    question: 'Example: two funds hold the same companies. One takes $2 a year for every $1,000; the other takes $10. Which leaves you more?',
    options: ['The one taking $2', 'The one taking $10', 'Both leave the same', 'Whichever costs more to buy'],
    correct: 0,
    explanation: 'The companies grow the same in both, so only the fee differs. The smaller fee takes less each year, so it leaves more.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is a
 * made-up example on a screen tagged "Example" (the story's pill, a toggle footer, or a question that starts
 * "Example:" or "In the example"). $100 is the Expense ratio card's "3 cents of every $100" and screen 10's
 * explanation; $1 and $8 are screen 11's; $2,000, 0.5% and $0.50 are screen 10's; $3,000, 0.1%, $3, $30 and $300
 * are challenge 3's; $2 is challenge 5's.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    '$0',
    PRICE_AM,
    PRICE_PM,
    usd(START),
    `${String(FEE_SID)}%`,
    `${String(FEE_SRI)}%`,
    usd(FEE_DOLLARS_SRI),
    SID_COST,
    '$100',
    `${String(GROWTH)}%`,
    `${String(SRI_NET)}%`,
    ...YEARS.flatMap((y) => [usd(SHOWN[y].sri), usd(SHOWN[y].sid), usd(SHOWN[y].gap)]),
    '$2,000',
    '0.5%',
    '$1',
    '$0.50',
    '$8',
    '$3,000',
    '0.1%',
    '$3',
    '$30',
    '$300',
    '$2',
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:6',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '86d0e18a', title: 'Buy 500 Companies at Once', reviewedAt: '2026-12-23' },
  num: 6,
  title: 'Buy 500 Companies at Once',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

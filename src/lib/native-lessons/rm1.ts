/**
 * Risk Management lesson 1, "What Is Risk?", rewritten for the phone ("Two Saturdays").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways", then "keep working until you finish all pathways", then "Run euphoria lessons workflow for
 * Iphone app". Lesson 1 of each pathway becomes an interactive pixel story lesson, the Investing
 * Fundamentals model (native-lessons/if1.ts to if25.ts). His words for those stories: "Use our names Sid and
 * Sriyan and Deon and make short stories while including Atlas. Make them super quality though, and blend
 * better in the screen rather than just like a square floating." "Make sure the stories are clean and
 * polished, and the animations don't have any overlaps. Make sure the questions make sense and actually
 * build up knowledge throughout. It should be building on each other, not just throwing concepts at them."
 * On quiz pictures: "rather keep pics", then "cut the dialogue": every question keeps its full picture and
 * its words fit an iPhone 17. This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside
 * the native app, and the website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should
 * do with money, only what happens (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * stories/rm1/spec.md (2026-10-28, revised 2026-10-29).
 *
 * REVIEW ROUND (2026-10-29), against last night's weak spots and a 13 year old's read, each change noted
 * where it is made: the turning point is made big (the storm beat adds rain on the deck, spray, puddles, a
 * pill "Almost no sales", and Sid's thought cloud turning grey; the ferry beat gets a crowd at the table,
 * and "shoppers run for cover" left the caption because no shopper stood in that picture); the question
 * strips no longer look alike; the unpaid bill got a bold X, the lit storm bar is bright red while the rest
 * wash pale; the canopy was narrowed so Sid's thought cloud has clear air; screen 7 says "95%" beside 19 of 20
 * and screen 9 asks in it, because lessons 2 and 3 name Value at Risk by that percent; the workroom shows the
 * second printer Corporate Finance's story buys.
 *
 * CHECK ROUND (2026-10-29, a second reader, fact check, every picture rendered at 8x, canon against pf1, ge1,
 * cf1, bs1 and fa1), each change noted where it is made: the club's order is 10 shirts at bs1's $18 team-tee
 * price (it was 20 for $100, $5 a shirt, the price of a blank); the price tags are now red block arrows with
 * no card, a row clear of the shop's sconce (at 8x a red arrow on a white card read as a red cross and a
 * dagger, and the up tag hung on the sconce); the rain no longer falls in front of Deon under the canopy; the smoke clears the
 * jar shelf; no caption says what its own pill says (beat 3, screen 5); screen 2's right option no longer
 * copies beat 5's words; screens 3 and 12 name credit risk as the chance, not the unpaid bill; screen 9 says
 * "Value at Risk is $50 a day, for 95% of days" and shows the chart's bars, screen 12 the quiet night, so the
 * strips run crowd, counter, dawn, chart, rainy window, storm, night (9, 10 and 11 were three Deon-alone
 * counters); the vocab asks with amounts say "Example"; the bank-rule lines say US, and tail risk's says what
 * the rule makers chose, not that every country's rules already do it.
 *
 * STANDS ALONE. It is lesson 1 of its pathway, and a learner may open this pathway first: the friends are
 * introduced in one line (story beat 1), nothing refers to another course's lesson, and nothing is asked
 * that this lesson has not shown. The canon is kept: Deon runs Moon Tees, a T-shirt shop on Elm Street (the
 * shop is Corporate Finance's own picture, imported, see rm1-story.ts, and its workroom has cf1's two
 * printers); Sid is the bold one with a hunch; Sriyan is the careful one who writes things down (his teal
 * notebook, bs1) and lends (to Sid, as in pf1); the club's coach is Business Strategy's (Moon Tees makes team
 * and club shirts there, so a club order fits); Moon Tees buys blank shirts from a supplier (bs1's five
 * forces); Sid's bike is Personal Finance's; the pier stands on the harbor Global Economics' fair is on.
 *
 * THE STORY AND THE LADDER, one idea per screen, each shown in a picture, then named, then used: one
 * Saturday a storm wrecks the tent's day and the next a ferry crowd makes it (RISK: not knowing, worse or
 * better); Sriyan's list sorts what else could go wrong into four kinds (MARKET, CREDIT, OPERATIONAL and
 * LIQUIDITY RISK, two per screen with a check after each pair); his notebook of 20 Saturdays shows the loss
 * that only rare bad days go past (VALUE AT RISK) and that the storm day went far past it (TAIL RISK).
 * Practice climbs: compute (how many days in 100 pass the line), compare (which is operational), why (a
 * day can lose more than Value at Risk), then the whole lesson.
 *
 * WHAT LATER LESSONS ASSUME, and where this one teaches it (grep of courses/riskManagement.ts, 2026-10-28):
 * lesson 2 recalls that "Lesson 1 defined risk as the full spread of what can happen" (story, screen 2);
 * lesson 17 builds on "the four you met in lesson 1" (screens 3 and 5, the vocab); lesson 2 opens "Three
 * methods calculate VaR, your likely worst loss" and asks about "a 95% VaR", and lesson 3 is a VaR deep dive
 * (screen 7, practice 9 and 11, challenge 4: 19 days in 20 is how the line is read); lesson 2's fat tails and
 * lesson 11's tail risk (screen 7's idea card, practice 11). Barings and separation of duties are taught in
 * lessons 5 and 10, where they are used.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. No real $
 * or % figure is shown: every number is a made-up example.
 *  - SEC investor.gov, "What is Risk?": "In finance, risk refers to the degree of uncertainty and/or potential
 *    financial loss inherent in an investment decision." Liquidity risk "refers to the risk that investors
 *    won't find a market for their securities, potentially preventing them from buying or selling when they
 *    want." https://www.investor.gov/introduction-investing/investing-basics/what-risk
 *  - SEC investor.gov glossary, "Risk": "the degree of uncertainty about the rate of return on an asset and the
 *    potential harm that could arise when financial returns are not what the investor expected".
 *    https://www.investor.gov/glossary/glossary_terms/risk
 *  - Aswath Damodaran (NYU Stern), Investment Valuation (3rd ed.), ch. 4: risk "refers to the likelihood that we
 *    will receive a return on an investment that is different from the return we expect to make. Thus, risk
 *    includes not only the bad outcomes (returns that are lower than expected), but also good outcomes (returns
 *    that are higher than expected)." The source of "worse than you expect, or better" (beat 5, screen 2,
 *    challenge 1). https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c04.pdf
 *  - Federal Reserve, Regulation Q, 12 CFR 217.202: "Market risk means the risk of loss on a position that
 *    could result from movements in market prices." "Value-at-Risk (VaR) means the estimate of the maximum
 *    amount that the value of one or more positions could decline due to market price or rate movements
 *    during a fixed holding period within a stated confidence interval."
 *    https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-F/section-217.202
 *  - 12 CFR 217.205: a bank "must use one or more internal models to calculate daily a VaR-based measure";
 *    it "must be calculated on a daily basis using a one-tail, 99.0 percent confidence level".
 *    https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-F/section-217.205
 *  - 12 CFR 217.201: that subpart applies to a bank whose trading assets and liabilities are "10 percent or
 *    more of quarter-end total assets" or "$1 billion or more" (hence "banks that trade a lot").
 *    https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-F/section-217.201
 *  - 12 CFR 217.101: "Operational risk means the risk of loss resulting from inadequate or failed internal
 *    processes, people, and systems or from external events".
 *    https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-E/section-217.101
 *  - Basel Committee (BIS), "Principles for the Management of Credit Risk" (2000): "Credit risk is most simply
 *    defined as the potential that a bank borrower or counterparty will fail to meet its obligations in
 *    accordance with agreed terms." https://www.bis.org/publ/bcbs75.htm
 *  - Basel Committee (BIS), "Fundamental review of the trading book" (31 October 2013): "a shift in the
 *    measure of risk from value-at-risk to expected shortfall so as to better capture 'tail risk'".
 *    https://www.bis.org/publ/bcbs265.htm
 *  - Basel Committee (BIS), "Minimum capital requirements for market risk" (January 2019, the final
 *    standard): "an internal models approach that relies upon the use of expected shortfall models".
 *    https://www.bis.org/bcbs/publ/d457.htm
 *  - Design: as IF4 and last night's pathway lessons (concreteness fading; one story carrying every example;
 *    a worked example then a problem; a deep "why" question), scratchpad if1-prev/research.json.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's claims a check could not hold, or that a 13 year old does not need on
 * day 1): Barings and every pound figure, Lehman's "$600 billion", March 2020's "34 percent", JPMorgan's 4:15
 * report and RiskMetrics, Basel II, Kobe, Knight Capital, the "four core categories defined by the Basel
 * Committee" (Basel's capital rules cover credit, market and operational risk, and liquidity is a separate
 * rule set, so the claim does not hold as stated), "every financial loss traces back to one of these four"
 * (no source), confidence levels as percentages, the star-trader scenario (advice-shaped, 3.3), and the words
 * portfolio and volatility (native-lesson-pin's jargon list).
 *
 * ONE WORD PER IDEA: "risk" for not knowing (never uncertainty on screen), the four kinds always by their four
 * names, "Value at Risk" (never VaR on screen), "the line" for it on the chart, "19 of 20" first and "95%" only
 * beside it or after it (screen 7 ties them, screen 9 uses the percent), "tail risk" for the rare days
 * past it, "lose" and "make" money (never return), "the tent" for Moon Tees' pier stall, "the pier" for the
 * place (never a market, which would blur "market risk").
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. The
 * lead registers it there and its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/rm1-story.ts (Deon is drawn INTO the shop, workroom and pier frames at DEON_AT).
 * Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'rm1';
const deckId = (screen: number) => `native:risk-management:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Prices move: a blank shirt last year and this year. */
const BLANK_WAS = 3;
const BLANK_NOW = 5;
/**
 * A buyer may not pay: what the club owes for its shirts, at Business Strategy's own price for a custom team
 * tee (bs1.ts TEAM_PRICE, $18). The check of 2026-10-29 found the first draft's 20 shirts for $100: $5 a
 * shirt, the price of this year's blank and under the $8 bs1 says a tee costs Moon Tees to make.
 */
const TEAM_PRICE = 18;
const CLUB_SHIRTS = 10;
const CLUB_OWES = CLUB_SHIRTS * TEAM_PRICE; // 180
/** Cash, fast: the rent due, the shirts' usual worth, and what a quick sale gets (half). */
const RENT = 150;
const SHIRTS_WORTH = 300;
const QUICK_SALE = SHIRTS_WORTH / 2; // 150, just the rent
/** Sriyan's chart (rm1-props SATURDAYS): the loss 19 of 20 Saturdays stay within, and the storm day's. */
const LINE_LOSS = 30;
const STORM_LOSS = 90;
const DAYS = 20;
const INSIDE = 19;
/**
 * 19 days in 20 as a percent, computed, never typed: the name lessons 2 and 3 use ("a 95% VaR of $8
 * million"; lesson 3 reads a 95% VaR as "on 19 days out of 20 you lose less"). Arithmetic and a naming
 * convention, not a statistic, so it is declared with the examples.
 */
const SHARE = `${String((INSIDE * 100) / DAYS)}%`;
/** Screen 4: Sriyan lends Sid. Screen 6: Sid's bike and today's only offer. */
const LEND = 20;
const BIKE_WORTH = 130;
const BIKE_OFFER = BIKE_WORTH / 2;
/** Practice 9: a shop's line, and 100 days of it: 1 day in 20 passes it, so about 5 days. */
const SHOP_LINE = 50;
const SPAN = 100;
const PASS = SPAN / DAYS; // 5, the answer
/** Practice 11: a stormy day's loss against that line. */
const BAD_DAY = 200;
/** Vocab asks. */
const FRIEND_LOAN = 10;
const CART_LINE = 40;
/** Challenge 4. */
const C4_LINE = 100;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE STAGE (rm1-places.ts, "THE STAGE GRID"). Sriyan, the careful one, always on the LEFT facing right; Sid,
 * the bold one, always on the RIGHT facing left; Deon drawn into the shop, the workroom and the tent between
 * them. Nobody crosses the middle, so no two people overlap and no one walks over Deon.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand the two columns at x 19..20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70. The coach stands on Sid's spot when Sid is not there. */
const SID = at(59, Y);
/** A held thing rests just OUTSIDE Sriyan's hand, touching it edge to edge, never on his body. */
const SRI_HAND = at(21, 33);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas: on the shop wall right of the sign (cf1's spot), and in the pier sky left of the tent. */
const ATLAS_SHOP = at(43, 5);
const ATLAS_PIER = at(5, 5);
/** Sid's hunch, over his head (its last puff on row 20, his curls from row 23), clear of the canopy (to x 56) and the lighthouse (from x 72). */
const HUNCH = at(59, 8);
/** On the tent table (x 25..53), either side of Deon's hands (x 33..46), and on the shop counter beside them. */
const STACK_L = at(26, 30);
const STACK_R = at(48, 30);
/** The 7x7 price arrows stand just above what they price, clear of Deon's hands (x 33..46) and the tent posts. */
const TAG_ON_STACK = at(47, 22);
/** The 7x4 crate on the counter and its arrow above it, a row clear of the shop's left sconce (rows 18..23). */
const CRATE = at(26, 33);
const TAG_ON_CRATE = at(26, 25);
const COUNTER_R = at(47, 31);
/** The 7x9 bill on the shop counter right of Deon's hand, its foot on row 36 over the counter top (row 37). */
const BILL = at(47, 28);
/** The box handed over: slid to just short of the coach's ink (x 62), then gone with him. */
const BOX_HANDED = at(55, 31);
/** The workroom printer's screen and the air above its middle, clear of the jar shelf's end (cf1-places PRINTER_1 at 18, 29). */
const JAM = at(20, 31);
const SMOKE = at(24, 22);
/** Sid's bike (16x10) standing on the deck at the pier's end, its wheels on the floor line, three pixels clear of Sid. */
const BIKE = at(40, 34);
/** Labels live in the floor lane (y 46, rows 46 to 52) under everyone's feet, so a pill never sits on a person. */
const FLOOR_LABEL_Y = 46;
/** On the chart: under the line's left end, and in the lane right under the storm bar's tip (row 42). */
const LINE_LABEL = at(8, 34);
const STORM_LABEL = at(40, 45);
/** The chart's groups (rm1-props BARS), each laid at its own top-left; the storm and ferry days on their own. */
const BAR_AT: Record<string, ScenePoint> = {
  'bars-a': at(10, 16),
  'bars-b': at(25, 15),
  'bars-c': at(40, 17),
  'bar-storm': at(46, 25),
  'bar-ferry': at(49, 8),
  'bars-d': at(52, 16),
};
const BAR_IDS = Object.keys(BAR_AT);
const LINE_L = at(8, 31);
const LINE_R = at(49, 31);
const barsStill = (): StoryCue[] => BAR_IDS.map((id) => still(id, BAR_AT[id]));
const linesStill = (): StoryCue[] => [still('line-l', LINE_L), still('line-r', LINE_R)];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A shop with a problem
// comes before any word (concreteness fading), and one made-up shop carries every example after this (IES
// Rec. 4). The turning point (beat 3) is the whole picture changing, calm to storm, so it cannot be missed.
// "Risk refers to the degree of uncertainty": SEC investor.gov "What is Risk?", the source of beat 5's
// "nobody knew", https://www.investor.gov/introduction-investing/investing-basics/what-risk
// "Worse than you expect, or better": Damodaran, risk "includes not only the bad outcomes (returns that are
// lower than expected), but also good outcomes (returns that are higher than expected)",
// https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c04.pdf
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Two Saturdays',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Two Saturdays',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line that introduces the friends: a learner may open this pathway first. Named in the
            // order the picture puts them, and Moon Tees placed on Elm Street, the shared canon.
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street.',
            a11y: 'Moon Tees on Elm Street at night, Deon at his counter under the round moon sign. Sriyan walks in on the left and Sid on the right.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 1100 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1600 },
            ],
          },
          {
            frame: 'pier',
            // Sid is the bold one who goes with a hunch; Sriyan is the careful one (his notebook).
            caption: "One Saturday, Moon Tees sells from a tent on the pier. Sid's hunch: it'll be a great day. Sriyan isn't so sure.",
            a11y: "The Moon Tees tent on the pier at dusk. Sriyan walks up with his notebook, Sid from the other side, and a cloud of gold coins pops up over Sid.",
            cast: [
              still('atlas', ATLAS_PIER),
              still('stack-l', STACK_L),
              still('stack-r', STACK_R),
              // The notebook rides Sriyan's hand on the walk: the same start, length, gait and offset as his walk.
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 1100 },
              { actor: 'notebook', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 1100 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 1100 },
              { actor: 'hunch', do: 'stamp', at: HUNCH, atMs: 1700 },
              { actor: 'atlas', do: 'play', at: ATLAS_PIER, atMs: 2400 },
            ],
          },
          {
            frame: 'pier-storm',
            // THE TURNING POINT, made big (last night's checkers found key moments too subtle): the whole picture
            // turns to storm (clouds, rain on sky and deck, spray over the rail, puddles), a bolt strikes, Sid's
            // bright thought cloud turns grey and rains, and a pill says the result. The stacks stay full.
            // "Shoppers run for cover" was cut: no shopper is drawn on that pier, so the words named a picture
            // that was not there. The caption says the cause (nobody comes, the empty pier) and the pill the
            // result: it said "sells almost nothing" under an "Almost no sales" pill, one fact twice on one
            // screen (CONSTITUTION 5.1, check of 2026-10-29).
            caption: 'Then a storm rolls in off the sea. Rain pours down all day, and almost nobody comes.',
            a11y: "A storm hits the pier: dark clouds, pouring rain, waves breaking over the rail and lightning. Sid's bright thought cloud turns into a grey rain cloud.",
            labels: [{ id: 'sales', text: 'Almost no sales', at: at(25, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_PIER),
              still('stack-l', STACK_L),
              still('stack-r', STACK_R),
              still('sriyan', SRI),
              still('notebook', SRI_HAND),
              still('sid', SID),
              still('hunch', HUNCH),
              // An EFFECT (empty still): it fires and leaves nothing, so the rest picture is the storm frame.
              { actor: 'bolt', do: 'play', at: at(47, 0), atMs: 200 },
              { actor: 'hunch', do: 'ghost', ghostSprite: 'hunch-pop', atMs: 700 },
              { actor: 'atlas', do: 'play', at: ATLAS_PIER, atMs: 1400 },
            ],
          },
          {
            frame: 'pier-ferry',
            // The other side of the turn, as big: the frame itself brings the ferry and a crowd packed up to the
            // table (frame art, so nothing walks through anyone), then both stacks sell out. No pill: the crowd
            // stands in the label lane, and the empty table already says it.
            caption: 'The next Saturday is clear. A ferry docks, a crowd walks off, and Moon Tees sells more shirts than ever!',
            a11y: 'A clear night, a big ferry docked beside the pier. A crowd of shoppers packs the table, both stacks of shirts sell out, leaving outlines, and a glint shines.',
            cast: [
              still('atlas', ATLAS_PIER),
              still('sriyan', SRI),
              still('notebook', SRI_HAND),
              still('sid', SID),
              still('stack-l', STACK_L),
              still('stack-r', STACK_R),
              { actor: 'stack-l', do: 'ghost', ghostSprite: 'stack-gone', atMs: 600 },
              { actor: 'stack-r', do: 'ghost', ghostSprite: 'stack-gone', atMs: 1000 },
              { actor: 'glint', do: 'play', at: at(39, 27), atMs: 1400 },
              { actor: 'atlas', do: 'play', at: ATLAS_PIER, atMs: 1500 },
            ],
          },
          {
            frame: 'pier-night',
            // The name, after both pictures. "Worse ... or better": risk is not a synonym for loss (the raw
            // lesson's own takeaway, and what lesson 2 recalls as "the full spread of what can happen").
            caption: "Nobody knew how either Saturday would go. That's risk: things can turn out worse than you expect, or better.",
            a11y: 'Late on the quiet pier, Sriyan and Sid stand by the tent under the lighthouse beam. The storm day was worse, the ferry day better.',
            labels: [
              { id: 'worse', text: 'Storm: worse', at: at(5, FLOOR_LABEL_Y), tone: 'warn' },
              { id: 'better', text: 'Ferry: better', at: at(46, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_PIER),
              still('sriyan', SRI),
              still('notebook', SRI_HAND),
              still('sid', SID),
              { actor: 'atlas', do: 'play', at: ATLAS_PIER, atMs: 500 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, risk goes both ways ──────────────────────────────────────────────── */
// Recall of the story's point in its own terms. The wrong options are real beliefs: risk only means loss;
// a good outcome was certain all along. investor.gov "What is Risk?" (uncertainty) and Damodaran (good
// outcomes are risk too), above. The right option is beat 5's idea in other words: it was "nobody knew how
// it would go", beat 5's caption nearly word for word, so it could be picked by matching (check 2026-10-29).
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: 'The ferry Saturday went far better than anyone expected. Was that risk too?',
  options: ['Yes, no one could be sure of it', 'No, risk only means losing money', 'No, the crowd was sure to come'],
  correct: 0,
  explanationCorrect: 'Right. Risk is not knowing how things will turn out. The result can be worse than expected, or better.',
  explanationWrong: 'It was risk too. Risk means the result can be different from what you expect, either way. The ferry day was the better side.',
  explainWhenRight: true,
  // The ferry day the question names, its stacks sold out and the crowd at the table. No labels: "better"
  // would be the answer. Framed low (rows 20 to 51) to take in the crowd's heads, so this strip is the busy one.
  scene: {
    artKey: ART,
    frame: 'pier-ferry',
    band: [20, 52],
    a11y: 'The ferry docked beside the pier at night. A crowd fills the front of the Moon Tees tent, its table sold out, Sriyan and Sid either side.',
    cast: [
      still('sriyan', SRI),
      still('notebook', SRI_HAND),
      still('sid', SID),
      still('stack-l', STACK_L),
      { actor: 'stack-l', do: 'ghost', instant: true, ghostSprite: 'stack-gone' },
      still('stack-r', STACK_R),
      { actor: 'stack-r', do: 'ghost', instant: true, ghostSprite: 'stack-gone' },
    ],
  },
};

/* ── Screen 3: prices and promises ───────────────────────────────────────────────────────────── */
// Shown, then named: each state shows a thing going wrong and names its kind in the caption; the term cards
// then define them. "Market risk means the risk of loss on a position that could result from movements in
// market prices": 12 CFR 217.202,
// https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-F/section-217.202
// "Credit risk is most simply defined as the potential that a bank borrower or counterparty will fail to meet
// its obligations in accordance with agreed terms": BIS, https://www.bis.org/publ/bcbs75.htm
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Kinds of risk',
  title: 'Prices and promises',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What could go wrong?',
        artKey: ART,
        footer: 'Example shop and prices. Banks use these names for kinds of risk.',
        states: [
          {
            chip: 'Prices move',
            frame: 'shop',
            // Cotton's price moves everywhere, so it is a market price, not one supplier's choice.
            caption: "Prices move. Cotton costs more this year, so the blank shirts Moon Tees buys cost more. That's market risk.",
            a11y: 'At the Moon Tees counter, a crate of blank shirts appears, then a red arrow pointing up. Last year 3 dollars a shirt, this year 5.',
            labels: [
              { id: 'was', text: `Last year: ${usd(BLANK_WAS)}`, at: at(5, FLOOR_LABEL_Y), tone: 'muted' },
              { id: 'now', text: `This year: ${usd(BLANK_NOW)}`, at: at(44, FLOOR_LABEL_Y), tone: 'warn' },
            ],
            cast: [
              still('sriyan', SRI),
              still('notebook', SRI_HAND),
              // A fade in place, not a stamp: a swelling crate would brush the notebook beside it.
              { actor: 'crate', do: 'enter', at: CRATE, atMs: 200 },
              { actor: 'tag-up', do: 'enter', at: TAG_ON_CRATE, atMs: 800 },
              // In after the coach of the other state has faded from this spot, so the two never overlap.
              { actor: 'sid', do: 'enter', at: SID, atMs: 300 },
            ],
          },
          {
            chip: 'Unpaid bill',
            frame: 'shop',
            // The risk is the chance, as the term card says, not the unpaid bill itself ("If it never does,
            // that's credit risk" named the loss as the risk, check 2026-10-29).
            caption: `A club takes ${String(CLUB_SHIRTS)} shirts and promises to pay next week. The chance it never pays is credit risk.`,
            a11y: "The club's coach walks up to the counter. Deon slides him a box of shirts, and the club's bill is left on the counter, crossed out in red: unpaid.",
            labels: [{ id: 'owes', text: `Club owes ${usd(CLUB_OWES)}`, at: at(40, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: [
              still('sriyan', SRI),
              still('notebook', SRI_HAND),
              still('box', COUNTER_R),
              { actor: 'coach', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 1000 },
              // Handed over: it stops a pixel short of the coach, then goes with him.
              { actor: 'box', do: 'slide', at: BOX_HANDED, atMs: 1400, ms: 450 },
              { actor: 'box', do: 'exit', atMs: 1900 },
              { actor: 'bill', do: 'enter', at: BILL, atMs: 2100 },
              { actor: 'bill', do: 'ghost', ghostSprite: 'bill-unpaid', atMs: 2600 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Market risk',
      plain: "The chance of losing money because prices change, like the price of cotton, or of a piece of a company.",
      scene: {
        archetype: 'swing',
        accent: 'green',
        // 12 CFR 217.202, above: the US bank rules' own words, made plain.
        explain: 'US bank rules call it the chance of loss from moves in prices.',
        story: { artKey: ART, still: 'market' },
      },
    },
    {
      kind: 'term',
      term: 'Credit risk',
      plain: "The chance that someone who owes you money doesn't pay it back, or pays late.",
      // BIS: a borrower failing "to meet its obligations in accordance with agreed terms" (late is not as agreed).
      scene: { archetype: 'debt', accent: 'green', explain: 'Banks face it with every loan they make.', story: { artKey: ART, still: 'credit' } },
    },
  ],
};

/* ── Screen 4: quick check, apply credit risk ────────────────────────────────────────────────── */
// Apply rung: a new situation (a loan between the friends, Sriyan the one who lends), with the other kind on
// screen 3 as the trap. "None, since they are friends" is the belief that trust removes the risk.
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Sriyan lends Sid ${usd(LEND)} until Friday. What risk does Sriyan take?`,
  options: ["That Sid won't pay it back", 'That cotton prices will rise', 'None, since they are friends'],
  correct: 0,
  explanationCorrect: 'Right. Whoever lends takes credit risk: the chance of not being paid back. Cotton prices are market risk.',
  explanationWrong: "It's credit risk, the chance Sid doesn't pay it back. Anyone who lends takes it, even to a friend.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'At the Moon Tees counter, Sriyan holds out a gold coin toward Sid on the other side.',
    cast: [still('sriyan', SRI), still('coin', SRI_HAND), still('sid', SID)],
  },
};

/* ── Screen 5: breakdowns and cash ───────────────────────────────────────────────────────────── */
// The other two kinds, the same shape as screen 3. "Operational risk means the risk of loss resulting from
// inadequate or failed internal processes, people, and systems or from external events": 12 CFR 217.101,
// https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-E/section-217.101
// Liquidity risk: "investors won't find a market for their securities, potentially preventing them from
// buying or selling when they want": investor.gov "What is Risk?", above.
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'More kinds',
  title: 'Breakdowns and cash',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two more kinds',
        artKey: ART,
        footer: 'Example shop and prices. Banks use these names for kinds of risk.',
        states: [
          {
            chip: 'Something breaks',
            frame: 'workroom',
            // "Something inside can fail" left a 13 year old asking inside what; and "so orders go out late"
            // said the "Orders: late" pill twice (CONSTITUTION 5.1). Check of 2026-10-29.
            caption: "Something in the shop can fail. A printer jams on a busy day. That's operational risk.",
            a11y: "In Moon Tees' workroom, smoke puffs from the left one of Deon's two printers and its screen blinks red.",
            labels: [{ id: 'late', text: 'Orders: late', at: at(30, FLOOR_LABEL_Y), tone: 'warn' }],
            cast: [
              { actor: 'jam', do: 'play', at: JAM, atMs: 200, times: 2 },
              { actor: 'smoke', do: 'play', at: SMOKE, atMs: 300, times: 2 },
              // The last puff stays, so the Reduce Motion picture still shows a smoking printer.
              { actor: 'puff', do: 'enter', at: SMOKE, atMs: 1700 },
            ],
          },
          {
            chip: 'Cash, fast',
            frame: 'pier-night',
            // "Half price" is the quick sale, worded as a price, never as advice.
            caption: "Cash can be slow to get. Rent is due Monday, so Deon sells shirts fast, for far less. That's liquidity risk.",
            a11y: 'Late at the quiet pier tent, Sriyan holds the rent bill, and a red arrow pointing down appears over a stack of shirts.',
            labels: [
              { id: 'rent', text: `Rent due: ${usd(RENT)}`, at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'sale', text: 'Sale: half price', at: at(42, FLOOR_LABEL_Y), tone: 'warn' },
            ],
            cast: [
              still('stack-l', STACK_L),
              still('stack-r', STACK_R),
              still('sriyan', SRI),
              { actor: 'rent', do: 'enter', at: SRI_HAND, atMs: 300 },
              { actor: 'tag-down', do: 'enter', at: TAG_ON_STACK, atMs: 900 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Operational risk',
      plain: 'The chance of losing money when a machine, a person or a process inside a business fails.',
      // 12 CFR 217.101, above.
      scene: { archetype: 'concentrate', accent: 'green', explain: 'Bank rules list failed processes, people and systems.', story: { artKey: ART, still: 'operational' } },
    },
    {
      kind: 'term',
      term: 'Liquidity risk',
      plain: "The chance you can't turn something into cash fast without selling it for much less.",
      // investor.gov "What is Risk?": "won't find a market for their securities", above.
      scene: { archetype: 'liquidity', accent: 'green', explain: 'The SEC puts it this way: no buyer when you want to sell.', story: { artKey: ART, still: 'liquidity' } },
    },
    {
      kind: 'idea',
      // Schema building: the four as one picture, Sriyan's list, each with its pennant colour from the course's
      // opener (red, orchid, gold, blue). No claim that every loss is one of the four.
      title: 'Four kinds of risk',
      body: "Prices move, buyers don't pay, things break, or cash is slow to get. Each kind has a name.",
      scene: { archetype: 'split', accent: 'green', explain: 'Market, credit, operational and liquidity risk.', story: { artKey: ART, still: 'four' } },
    },
  ],
};

/* ── Screen 6: quick check, which kind ───────────────────────────────────────────────────────── */
// Compare rung: a new situation, Sid's bike, where nothing broke and nobody owes anything, so only the cash
// being slow to get is left. The wrong options are the two kinds a learner might reach for.
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Sid needs cash today. His bike usually sells for ${usd(BIKE_WORTH)}, but today's only buyer offers ${usd(BIKE_OFFER)}. Which risk is that?`,
  options: ['Liquidity risk', 'Operational risk', 'Credit risk'],
  correct: 0,
  explanationCorrect: "Right. He can't turn the bike into cash fast without taking far less. That's liquidity risk.",
  explanationWrong: "It's liquidity risk. Nothing broke and nobody owes Sid money. He just can't sell fast for a fair price.",
  explainWhenRight: true,
  // A new place and time for a new situation: the far end of the pier at dawn, Sid and his bike alone, the
  // tent out of sight. No price tag and no buyer: either would point at the answer.
  scene: {
    artKey: ART,
    frame: 'pier-end',
    band: [14, 46],
    a11y: 'The far end of the pier at dawn, the sun coming up out of the sea. Sid stands beside his bike.',
    cast: [still('bike', BIKE), still('sid', SID)],
  },
};

/* ── Screen 7: how bad is a bad day? ─────────────────────────────────────────────────────────── */
// Measuring the spread the story showed. Value at Risk, "the estimate of the maximum amount that the value of
// one or more positions could decline ... during a fixed holding period within a stated confidence interval":
// 12 CFR 217.202 (above). Read here the plain way, a loss line that 19 of 20 Saturdays stay within (Sriyan's
// 20 Saturdays, rm1-props SATURDAYS: the $30 day is the second worst). Banks that trade a lot must "calculate
// daily a VaR-based measure": 12 CFR 217.205 and 217.201,
// https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-217/subpart-F/section-217.205
// Tail risk: the Basel Committee moved "from value-at-risk to expected shortfall so as to better capture
// 'tail risk'", https://www.bis.org/publ/bcbs265.htm
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Measuring risk',
  title: 'How bad is a bad day?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's 20 Saturdays",
        artKey: ART,
        // "US": the rule that makes them (12 CFR 217.201, 217.205) is the Federal Reserve's.
        footer: 'Example numbers. US banks that trade a lot work out a line like this every day.',
        states: [
          {
            chip: '20 Saturdays',
            frame: 'notebook',
            caption: `Sriyan wrote down how the tent did on ${String(DAYS)} Saturdays. Bars up made money. Bars down lost money.`,
            a11y: "Sriyan's notebook. Twenty bars appear along a pencil line, most of them small, one tall green bar for the ferry day and one long red bar for the storm day.",
            // No pixel Atlas on the chart: the bars own the page, and nothing crowds the first of them.
            cast: BAR_IDS.map((id, k): StoryCue => ({ actor: id, do: 'enter', at: BAR_AT[id], atMs: k * 220 })),
          },
          {
            chip: 'The line',
            frame: 'notebook',
            // The line is named here; the term card defines it. 19 of 20 is the plain reading lesson 2's "95%" builds on.
            // "(95% of them)": the percent lessons 2 and 3 name Value at Risk by, tied here to the count a learner
            // can see. 24 words with the title, under the 25 cap.
            caption: `On ${String(INSIDE)} of the ${String(DAYS)} Saturdays (${SHARE} of them), the tent lost no more than this line. That's its Value at Risk.`,
            a11y: 'A dashed gold line is drawn below the pencil line. Every bar stops above it except the storm day, which breaks right through.',
            labels: [{ id: 'line', text: `Line: lost ${usd(LINE_LOSS)}`, at: LINE_LABEL, tone: 'ink' }],
            cast: [
              ...barsStill(),
              { actor: 'line-l', do: 'enter', at: LINE_L, atMs: 200 },
              { actor: 'line-r', do: 'enter', at: LINE_R, atMs: 400 },
            ],
          },
          {
            chip: 'Past the line',
            frame: 'notebook',
            caption: "But 1 Saturday in 20 lost more: the storm day. Value at Risk doesn't say how bad those rare days get.",
            a11y: 'The storm bar lights up bright red and the other bars fade. It reaches three times as deep as the line: the line is a 30 dollar loss, the storm day lost 90.',
            labels: [
              { id: 'line', text: `Line: lost ${usd(LINE_LOSS)}`, at: LINE_LABEL, tone: 'ink' },
              { id: 'storm', text: `Storm: lost ${usd(STORM_LOSS)}`, at: STORM_LABEL, tone: 'warn' },
            ],
            cast: [
              ...barsStill(),
              ...linesStill(),
              // The storm day lights up and every other bar washes pale at the same moment: one crossfade per
              // group (a lit bar and its twin are one actor with a ghost, never two actors at one spot).
              { actor: 'bar-storm', do: 'ghost', ghostSprite: 'bar-storm-lit', atMs: 200 },
              ...BAR_IDS.filter((id) => id !== 'bar-storm').map((id): StoryCue => ({ actor: id, do: 'ghost', ghostSprite: `${id}-dim`, atMs: 200 })),
              { actor: 'glint', do: 'play', at: at(45, 40), atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Value at Risk',
      // Defined without its own words (native-lesson-pin): no "value", "risk" or "at".
      plain: "A loss that only rare bad days go past, like 1 day in 20. It doesn't say how much those days lose.",
      scene: { archetype: 'threshold', accent: 'green', explain: 'US banks that trade a lot must work one out every day.', story: { artKey: ART, still: 'line' } },
    },
    {
      kind: 'idea',
      title: 'Past the line',
      body: 'Rare days past the line can lose far more. That danger is called tail risk.',
      // The Basel Committee proposed the move "from value-at-risk to expected shortfall so as to better capture
      // 'tail risk'" (BIS 2013, above) and its final standard's models use expected shortfall (BIS 2019, above).
      // It said "Bank rules worldwide now look harder", but countries bring the standard in at their own pace,
      // so the claim is the rule makers' choice (check of 2026-10-29).
      scene: { archetype: 'gap', accent: 'green', explain: 'Global bank rule makers chose a measure that looks harder at those days.', story: { artKey: ART, still: 'tail' } },
    },
    {
      kind: 'takeaway',
      // The lesson in one line. Nobody is told what to do (3.3).
      body: 'Risk means not knowing. A normal bad day can be measured, but rare days can be far worse.',
      scene: { archetype: 'anchor', accent: 'green', story: { artKey: ART, still: 'watch' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition is
// its Learn card's. Every `ask` is a NEW situation (a delivery van, a friend's loan, a cafe, a house, a cart)
// with no term word in it, so the quiz tests the idea, not a keyword match. Sources as on screens 3, 5 and 7.
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Market risk',
      definition: 'The chance of losing money because prices change, like the price of cotton, or of a piece of a company.',
      example: `Example: cotton costs more, so each blank shirt costs Moon Tees ${usd(BLANK_NOW)}, not ${usd(BLANK_WAS)}.`,
      sentence: 'Nobody broke a promise. A price just moved.',
      ask: 'Which word fits? Gas costs more this month, so every delivery van costs more to run.',
    },
    {
      term: 'Credit risk',
      definition: "The chance that someone who owes you money doesn't pay it back, or pays late.",
      example: `Example: a club took ${String(CLUB_SHIRTS)} shirts and promised to pay Moon Tees ${usd(CLUB_OWES)} next week.`,
      sentence: 'Every loan and every unpaid bill carries it.',
      // "Example:" before a made-up amount, as IF16's asks (CONSTITUTION 3.1; check of 2026-10-29).
      ask: `Which word fits? Example: a friend borrowed ${usd(FRIEND_LOAN)} last month and still hasn't paid it back.`,
    },
    {
      term: 'Operational risk',
      definition: 'The chance of losing money when a machine, a person or a process inside a business fails.',
      example: "Example: one of Moon Tees' printers jams on a busy day, so orders go out late.",
      sentence: 'Machines break, and people make mistakes.',
      ask: "Which word fits? A cafe's oven breaks on its busiest morning, so no bread gets baked.",
    },
    {
      term: 'Liquidity risk',
      definition: "The chance you can't turn something into cash fast without selling it for much less.",
      example: `Example: rent is due Monday, so Deon sells ${usd(SHIRTS_WORTH)} of shirts for just ${usd(QUICK_SALE)}.`,
      sentence: 'Things that are slow to sell are hard to turn into cash.',
      ask: 'Which word fits? A house is worth a lot, but selling it this week means a big price cut.',
    },
    {
      term: 'Value at Risk',
      definition: "A loss that only rare bad days go past, like 1 day in 20. It doesn't say how much those days lose.",
      example: `Example: on ${String(INSIDE)} of ${String(DAYS)} Saturdays (${SHARE}), the tent lost no more than ${usd(LINE_LOSS)}.`,
      sentence: 'US banks that trade a lot must work one out every day.',
      ask: `Which word fits? Example: on ${String(INSIDE)} of every ${String(DAYS)} days, a cart loses no more than ${usd(CART_LINE)}.`,
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers
// starts "Example:" (CONSTITUTION 3.1).

// Compute rung: screen 7's "19 of the 20 (95% of them)" faded into a problem with new numbers (a shop's line,
// 100 days), asked in the percent lessons 2 and 3 use, so the learner turns 95% back into 1 day in 20. The raw
// lesson's own slider asked this (95% of 250 days). Each wrong option is a real slip: 95 (the days that stay
// within, not the days past it) and none (the line read as a ceiling). Worded as challenge 4 is ("for 19 days
// in 20"): "a shop's 95% Value at Risk", a phrase the lesson never shows, reads to a 13 year old as "95% of
// its value is at risk" (check of 2026-10-29).
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a shop's Value at Risk is ${usd(SHOP_LINE)} a day, for ${SHARE} of days. Over ${String(SPAN)} days, about how many lose more?`,
  options: [`About ${String(PASS)} days`, `About ${String((SPAN * INSIDE) / DAYS)} days`, 'No days at all'],
  correct: 0,
  explanation: `${SHARE} means ${String(INSIDE)} days in ${String(DAYS)} lose no more than ${usd(SHOP_LINE)}, so 1 day in ${String(DAYS)} loses more. ${String(SPAN)} days is ${String(PASS)} groups of ${String(DAYS)}: about ${String(PASS)} days.`,
  explainWhenRight: true,
  // The question's own situation, a record of days that make or lose money (Sriyan's chart, the `days`
  // still): the bars only, with no gold line, so the strip never draws the 1 day in 20 the question asks
  // for. The check of 2026-10-29 moved it off the workroom clock, which made screens 9, 10 and 11 three
  // Deon-alone-at-a-counter strips in a row.
  scene: {
    artKey: ART,
    frame: 'days',
    band: [10, 42],
    a11y: "Sriyan's chart of 20 Saturdays: bars up for money made and bars down for money lost, along a pencil line.",
  },
};

// Compare rung: the three kinds side by side, each in Moon Tees' own terms. The correct one is a person's
// mistake inside the business, the case screen 5's printer did not show (a machine).
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: 'Which of these is operational risk for Moon Tees?',
  options: ['A worker prints the wrong sizes', 'Cotton prices jump all over the world', 'A club never pays the bill it owes'],
  correct: 0,
  explanation: "A mistake inside the business is operational risk. Cotton's price moving is market risk, and an unpaid bill is credit risk.",
  explainWhenRight: true,
  // The shop on a slow, rainy night, framed high on its rain-streaked window and brass lamps: no printer, no
  // bill and no price tag, so the picture names none of the options. Nobody else stands in it, so it never
  // looks like screen 4's counter scene.
  scene: {
    artKey: ART,
    frame: 'shop-slow',
    band: [8, 40],
    a11y: 'Moon Tees on a slow, rainy night: rain on the shop window, the brass lamps burning low, Deon alone at his counter.',
  },
};

// Deep "why" (IES Rec. 7), the raw lesson's own quiz made plain: a day past the line does not prove the line
// wrong, because the line was never a ceiling. Wrong options: Value at Risk read as a ceiling, both ways.
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a shop's Value at Risk is ${usd(SHOP_LINE)} a day. One stormy day, it loses ${usd(BAD_DAY)}. Was the number wrong?`,
  options: ['No, rare days can lose more', `Yes, ${usd(SHOP_LINE)} was the most it could lose`, 'Yes, no day can ever pass it'],
  correct: 0,
  explanation: "Value at Risk covers most days, like 19 in 20. It never said how bad a rare day can get. That danger is tail risk.",
  explainWhenRight: true,
  // The storm itself, sky and sea, nobody in it: the rare bad day.
  scene: {
    artKey: ART,
    // Framed high (rows 7 to 38), on the storm clouds over the canopy, with Deon whole under it: a strip must
    // not cut a figure, and the tent's floor is the part screen 10 does not need.
    frame: 'pier-storm',
    band: [7, 39],
    a11y: 'A storm over the pier: dark clouds, rain and lightning above the Moon Tees canopy, Deon alone at his table.',
  },
};

// Whole-lesson retrieval: risk both ways (story), credit (3), Value at Risk (7), liquidity (5), balanced 2
// true and 2 false, each explaining itself.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The story's last picture, the quiet night after both Saturdays (the takeaway's `watch` still), framed on
  // the friends whole, from the canopy's shadow down (a higher band left a sliver of canopy along its top).
  // Screen 9 now shows the chart, so this strip is not a second chart (check of 2026-10-29).
  scene: { artKey: ART, frame: 'watch', band: [16, 48], a11y: 'Late on the quiet pier, Sriyan with his notebook and Sid stand either side of the Moon Tees tent, Deon behind his table.' },
  statements: [
    { s: 'Risk only means that you might lose money.', a: false, explanation: 'Risk means not knowing how things will go. They can also turn out better than expected.' },
    // The chance, as the term card says ("A buyer who never pays its bill" named the loss as the risk).
    { s: 'The chance a buyer never pays is credit risk.', a: true, explanation: 'Credit risk is the chance that someone who owes you money does not pay.' },
    { s: 'Value at Risk is the most a business can ever lose.', a: false, explanation: 'It is a line most days stay within. Rare days can lose much more.' },
    { s: 'Selling something fast for much less is liquidity risk.', a: true, explanation: 'Liquidity risk is not being able to get cash fast for a fair price.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are real misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    question: 'With money, what does risk mean?',
    options: ['Not knowing how things will turn out', 'Knowing for sure that you will lose money', 'A choice that can only go wrong', 'Any time that prices go up'],
    correct: 0,
    explanation: 'Risk is not knowing what will happen. Things can turn out worse than expected, or better.',
  },
  {
    question: 'A company sells shirts to a store, and the store never pays. Which risk is that?',
    options: ['Credit risk', 'Market risk', 'Liquidity risk', 'Operational risk'],
    correct: 0,
    explanation: 'Someone who owes money and does not pay it is credit risk.',
  },
  {
    question: "You need cash today, and the only way is to sell something for far less than it's worth. Which risk is that?",
    options: ['Liquidity risk', 'Credit risk', 'Market risk', 'Operational risk'],
    correct: 0,
    explanation: 'Not being able to turn something into cash fast for a fair price is liquidity risk.',
  },
  {
    question: `Example: a shop's Value at Risk is ${usd(C4_LINE)} a day, for 19 days in 20. What does that mean?`,
    options: ['On about 1 day in 20, it loses more', `It can never lose more than ${usd(C4_LINE)} a day`, `It will lose exactly ${usd(C4_LINE)} tomorrow`, `It makes ${usd(C4_LINE)} on 19 of 20 days`],
    correct: 0,
    explanation: `On 19 of 20 days it loses no more than ${usd(C4_LINE)}. On the other day it loses more, and the number does not say how much.`,
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: "The price of a shop's main supply jumps all over the world. Which risk is that?",
    options: ['Market risk', 'Credit risk', 'Liquidity risk', 'Operational risk'],
    correct: 0,
    explanation: 'A price moving in the market is market risk. Nobody broke a promise and nothing broke inside the shop.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one
 * is a made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    SHARE,
    usd(BLANK_WAS),
    usd(BLANK_NOW),
    usd(CLUB_OWES),
    usd(RENT),
    usd(SHIRTS_WORTH),
    usd(LINE_LOSS),
    usd(STORM_LOSS),
    usd(LEND),
    usd(BIKE_WORTH),
    usd(BIKE_OFFER),
    usd(SHOP_LINE),
    usd(BAD_DAY),
    usd(FRIEND_LOAN),
    usd(CART_LINE),
    usd(C4_LINE),
  ],
};

export const lesson: NativeLesson = {
  key: 'risk-management:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'ce9fdd11', title: 'What Could Go Wrong?', reviewedAt: '2026-12-23' },
  num: 1,
  title: 'What Could Go Wrong?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

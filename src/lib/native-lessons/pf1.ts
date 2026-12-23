/**
 * Personal Finance lesson 1, "Why Personal Finance Matters", rewritten for the phone ("Payday at Moon Tees").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways ... make sure that you do like 5 pathways by end of the night". Lesson 1 of each of the next five
 * pathways in app order becomes an interactive pixel story lesson, the Investing Fundamentals model. His
 * words for those stories: "Use our names Sid and Sriyan and Deon and make short stories while including
 * Atlas. Make them super quality though, and blend better in the screen rather than just like a square
 * floating." "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make
 * sure the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." On quiz pictures, "rather keep pics", then "cut the dialogue".
 * This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website
 * keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad stories/pf1/spec.md (2026-10-28).
 *
 * REVIEW ROUND (2026-10-28): a 13 year old's read, a fact check against every cited page and a look at every
 * picture moved these off the spec, each for the reason noted beside it: beat 4 is "a few days later" (a week
 * later is Sid's next payday); screen 5 says "Example" and asks which dollars might end up worth less (it showed
 * made-up amounts with no tag and was answered by matching the idea card's words); practice 3's third option is
 * "gone for good" (ruling out "can never be taken out" needed a fact the lesson never teaches); challenge 1 drops
 * "cash a friend lends you" (a loan comes in, so the lesson's own definition made it defensible); in the art, the
 * shop's shelf no longer sits on Deon's hair, the missing coin is IF10's dark disc (a grey ring vanished), the bike
 * stands clear of the dark door so its flat tire shows, the tire fills only after Sid pays, a small coin shows
 * what he has left, and the $400 card shows the flat bike instead of an empty street.
 *
 * STANDS ALONE. It is lesson 1 of its pathway, so a learner may open it first: the friends are introduced in
 * one line (story beat 1), nothing points at an Investing Fundamentals lesson, and nothing is tested that this
 * lesson did not show. The cast and canon are IF's: Sid, Sriyan and Deon are friends, Deon runs Moon Tees on
 * Elm Street (if16.ts), Sid is the bold one who goes with a hunch, Sriyan the careful one who plans and lends.
 *
 * THE IDEA, one per screen, each shown in a picture before it is named: money comes in (INCOME) and goes out
 * (EXPENSE); besides spending, money can be saved or invested, and all of that together is PERSONAL FINANCE;
 * money kept for surprises (an EMERGENCY FUND) is what Sid did not have when his tire went flat. Questions
 * climb: classify, compare save with invest, compute a cushion, then both sides of one payment, in minus out,
 * and why savings (not investments) cover a surprise.
 *
 * WHAT LATER LESSONS ASSUME, and where this one teaches it: income and expense (lesson 2's "after-tax income",
 * "fixed and variable expenses"; screen 2), saving and investing (lessons 9, 10, 15; screen 4), personal
 * finance (screen 4), emergency fund (lesson 2 names it unexplained, lesson 4 builds it; screen 6).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - Federal Reserve, "Economic Well-Being of U.S. Households in 2025" (May 2026), Savings and Investments:
 *    "When faced with a hypothetical expense of $400, 63 percent of all adults said they would have covered it
 *    exclusively using cash, savings, or a credit card paid off at the next statement" (together "cash or its
 *    equivalent"); "Among the 37 percent of adults who would not have covered a $400 expense completely with
 *    cash or its equivalent"; "12 percent of all adults said they would be unable to pay the expense by any
 *    means"; Table 25 lists putting it on a credit card and paying over time (15), borrowing from a friend or
 *    family member (10) and selling something (7).
 *    https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm
 *  - CFPB, "An essential guide to building an emergency fund" (modified 2025-10-29): "An emergency fund is a
 *    cash reserve that's specifically set aside for unplanned expenses or financial emergencies. Some common
 *    examples include car repairs, home repairs, medical bills, or a loss of income." Without one, people
 *    "may rely on credit cards or loans". https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (investor.gov): "You work for money.
 *    Someone pays you to work for them or you have your own business."; savings "allow you access to your money
 *    at any time" and are "paid a low wage"; "When you 'invest,' you have a greater chance of losing your money
 *    than when you 'save.'", "But you also have the opportunity to earn more money"; investing is "giving your
 *    money to a company or enterprise, hoping that it will be successful"; "most smart investors put enough money
 *    in a savings product to cover an emergency".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - MyMoney.gov (U.S. Financial Literacy and Education Commission), "MyMoney Five": Earn, Save & Invest,
 *    Protect ("accumulate emergency savings"), Spend, Borrow. https://www.mymoney.gov/mymoneyfive
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect); IES practice guide
 *    "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete
 *    then abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions), as IF1 and IF4 cite them.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's): every survey figure (CNBC/Momentive 58%, Bankrate 56%, TIAA 75%,
 * Debt-style counts, the CFPB "$12 billion", CEE "25 states", SCF "$134,000", the lottery and Einstein lines),
 * none checkable on an official page as stated, replaced by the Fed's own $400 figure; "financial literacy" and
 * "net worth" (lessons 24 and 25 define them where they use them); "compound growth" (later PF lessons and IF1
 * teach it); "paycheck to paycheck" (shown with Sid, not named: one idea too many for a first lesson); the
 * "rank these priorities" sort and the "what should you do first" scenario, both advice-shaped (3.3).
 *
 * ONE WORD PER IDEA: "income" and "expense" once named (shown first as "comes in" and "goes out"), "save"
 * (never "set aside" except in the emergency fund definition, which is the CFPB's), "invest", "pay" for what a
 * job gives, "surprise" for unplanned (never "unexpected" and "emergency" for one idea), "tire", US spelling.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/pf1-story.ts (Deon is drawn INTO the shop frame at DEON_AT, pf1-places.ts). Pure data:
 * no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'pf1';
const deckId = (screen: number) => `native:personal-finance:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums the
 * lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** A week's pay for each friend, and the flat tire. */
const PAY = 100;
const FIX = 30;
/** Sriyan's plan for his pay: spend, save, invest. */
const SPEND = 50;
const SAVE = 40;
const INVEST = PAY - SPEND - SAVE; // 10
/** The same flat tire if Sid had kept Sriyan's $40: what is left after the fix. */
const LEFT = SAVE - FIX; // 10
/** Check 1: Sriyan's earnings and his lunch. */
const C1_EARN = 20;
const C1_LUNCH = 8;
/** Check 3: Sid's chain fix and his savings a month later. */
const C3_FIX = 50;
const C3_SAVED = 60;
const C3_LEFT = C3_SAVED - C3_FIX; // 10, the answer
const C3_SUM = C3_SAVED + C3_FIX; // 110, the slip of adding the bill to the savings
/** Practice 1: one payment, two sides. */
const P1_PAY = 10;
/** Practice 2: in minus out. */
const P2_EARN = 80;
const P2_SPEND = 35;
const P2_SAVE = P2_EARN - P2_SPEND; // 45, the answer
const P2_SUM = P2_EARN + P2_SPEND; // 115, the slip of adding
/** Challenge 2, the same rule with no story names. */
const CH_EARN = 60;
const CH_SPEND = 25;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE ONE REAL FIGURE SET. Federal Reserve, "Economic Well-Being of U.S. Households in 2025" (May 2026): 63% of
 * adults would cover a hypothetical $400 emergency expense "exclusively using cash, savings, or a credit card
 * paid off at the next statement", 37% would not. The lesson says "with money they had": a card paid off at the
 * next statement is paid with money the person has, and "cash or its equivalent" is not teen language.
 */
const FED = {
  bill: '$400',
  could: '63%',
  couldNot: '37%',
  year: 2025,
  url: 'https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-savings-investments.htm',
} as const;

/*
 * THE STAGE (spec section 4). Sriyan always on the LEFT facing right, Sid always on the RIGHT facing left, Deon
 * drawn into the shop frame in the middle, so no hand-off ever crosses a body and both friends keep their sides.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand column x 20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand column x 59 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body and the
 * motion pin needs no allowance at all.
 */
const SRI_HAND = at(21, 33);
const SID_HAND6 = at(53, 33); // a 6-wide coin
const SID_HAND8 = at(51, 33); // the 8-wide headphones
const SID_HAND4 = at(55, 33); // a 4-wide small coin, centred on his hand's rows (34..35)
/* Deon is frame art at (33, 22), 14x15, his hands on the counter's two ends: money he hands over starts there. */
const DEON_L = at(28, 33);
const DEON_R = at(45, 33);
/*
 * Sid's bike, 16x10, stands on the floor line under Moon Tees' display window, x 30..45: both wheels over the
 * lit sill and the wood siding (#7B5233), never over the dark door (x 46..53, #4B3324), where its near-black
 * tires vanished and the flat one could not be seen. Sid's coin spot (x 53) stays clear.
 */
const BIKE = at(30, 34);
/** Where the flat front tire puffs: over the front wheel, x 39..45. */
const TIRE = at(40, 38);
/*
 * The lent coin HOPS over the bike, never through it: up off Sriyan's hand (steeply, so its box stays left of
 * the bike's x 30), across above the handlebars (rows 26 to 31, the bike starts on row 34), then down into
 * Sid's hand.
 */
const HOP_UP = at(24, 26);
const HOP_OVER = at(53, 26);
/** Pixel Atlas: on the shop wall right of the sign, and in the open sky over the slate house. */
const ATLAS_SHOP = at(63, 6);
const ATLAS_STREET = at(62, 4);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/*
 * Labels live in two bands so a pill never sits on an actor: the sky (y 13, rows 13 to 20) above the heads and
 * the floor (y 46, rows 46 to 53) below the feet. Checked at 4x (story-motion-pin).
 */
const SKY_LABEL_Y = 13;
const FLOOR_LABEL_Y = 46;
/*
 * The question strip for the shop and the street: rows 15 to 47 instead of the default 18 to 50, so the shirt
 * shelf and the Moon Tees sign show whole above the heads and the feet still clear the 2px fade below.
 */
const UPPER_BAND = [15, 47] as const;
/*
 * The shop's strip, rows 14 to 46: the shelf's shirts (rows 16 to 19) clear the 2px fade at the top, the window
 * shows its skyline and sill rather than a 3-row stub, and the feet (row 43) still clear the fade below.
 */
const SHOP_BAND = [14, 46] as const;

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a problem comes
// before any word (concreteness fading); one payday carries every example after this (IES Rec. 4).
// SEC roadmap: "You work for money. Someone pays you to work for them or you have your own business." (Sid and
// Sriyan work for Deon; Deon has his own business.) CFPB: without savings, people "may rely on credit cards or
// loans" (beat 5: Sid borrows from Sriyan).
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Payday at Moon Tees',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Payday at Moon Tees',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line a learner who starts here needs: who they are, and where (canon, if16.ts).
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street.',
            a11y: 'Inside Moon Tees at sunset. Deon stands at the counter. Sriyan walks in from the left and Sid from the right. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1000 },
            ],
          },
          {
            frame: 'shop',
            caption: `Sid and Sriyan work at the shop this summer. On payday, Deon pays each of them ${usd(PAY)}.`,
            a11y: "Deon hands a gold coin to Sriyan from one end of the counter, then another to Sid from the other end. Atlas hops.",
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('sid', SID),
              // From Deon's hands on the counter's two ends to each friend's hand: nothing crosses a body.
              { actor: 'coin-sri', do: 'enter', from: DEON_L, at: SRI_HAND, atMs: 300, ms: 450 },
              { actor: 'coin-sid', do: 'enter', from: DEON_R, at: SID_HAND6, atMs: 700, ms: 450 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1300 },
            ],
          },
          {
            frame: 'street',
            // "All $100": Sid spends every dollar, the fact beat 4 turns on. Shown, not judged.
            caption: `That night, Sid spends all ${usd(PAY)} on new headphones. Sriyan keeps his pay for now.`,
            a11y: "On Elm Street at sunset, Sid's coin vanishes with a glint and new blue headphones appear in his hand. Sriyan still holds his coin.",
            cast: [
              still('atlas', ATLAS_STREET),
              still('sriyan', SRI),
              still('coin-sri', SRI_HAND),
              still('sid', SID),
              still('coin-sid', SID_HAND6),
              { actor: 'coin-sid', do: 'exit', atMs: 500 },
              { actor: 'glint', do: 'play', at: at(54, 32), atMs: 500 },
              // After the coin has gone (exit runs 500 to 760ms), so the two never share his hand.
              { actor: 'headphones', do: 'enter', from: at(SID_HAND8.x, SID_HAND8.y - 3), at: SID_HAND8, atMs: 900, ms: 400 },
            ],
          },
          {
            frame: 'street',
            // "A few days later", not "a week": Sid is paid for each week of work (screen 2), so a week later
            // is his next payday and "nothing left" would not hold.
            caption: `A few days later, Sid's bike gets a flat tire. Fixing it costs ${usd(FIX)}, and Sid has nothing left.`,
            a11y: "Sid stands by his blue bike. The front tire puffs and goes flat, and a dashed coin outline appears by his empty hand: money he doesn't have.",
            cast: [
              still('atlas', ATLAS_STREET),
              still('sid', SID),
              still('bike', BIKE),
              // The flat tire is the bike's own ghost twin: one bike crossfading in place, never two bikes.
              { actor: 'bike', do: 'ghost', ghostSprite: 'bike-flat', atMs: 400 },
              { actor: 'pop', do: 'play', at: TIRE, atMs: 350 },
              // The money he needs and does not have (IF10's dashed coin), in the empty hand.
              { actor: 'coin-need', do: 'enter', at: SID_HAND6, atMs: 1200, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_STREET, atMs: 1700 },
            ],
          },
          {
            frame: 'street',
            // "Has to pay him back": the consequence, shown. Nobody says what Sid should have done (3.3).
            caption: 'Sriyan kept some of his pay, so he lends Sid the money. Now Sid has to pay him back.',
            a11y: "Sriyan walks up with a gold coin. It hops over the flat bike into Sid's hand. Atlas hops.",
            cast: [
              still('atlas', ATLAS_STREET),
              still('sid', SID),
              still('bike', BIKE),
              { actor: 'bike', do: 'ghost', instant: true, ghostSprite: 'bike-flat' },
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              // The coin rides his hand on the walk: the same start, length, gait and offset as his walk, so it
              // is "carried" (coin-loan-walk gives it his walk clock and 1px bob).
              { actor: 'coin-loan', do: 'enter', walk: true, from: at(OFF_L + 14, Y + 10), at: SRI_HAND, ms: 900 },
              { actor: 'coin-loan', do: 'slide', at: HOP_UP, atMs: 1300, ms: 350 },
              { actor: 'coin-loan', do: 'slide', at: HOP_OVER, atMs: 1700, ms: 550 },
              { actor: 'coin-loan', do: 'slide', at: SID_HAND6, atMs: 2300, ms: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_STREET, atMs: 2700 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: money in, money out ───────────────────────────────────────────────────────────── */
// The story's first two events as a running balance, then named. Income and expense are the two words every
// later lesson leans on (lesson 2: "after-tax income", "fixed and variable expenses").
// SEC roadmap: "Someone pays you to work for them" (income from work); MyMoney Five: Earn, Spend.
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// https://www.mymoney.gov/mymoneyfive
/** The balance pill over Sid's head: one id, so its words crossfade in place from state to state. */
const sidHas = (amount: number, tone: StoryLabel['tone']): StoryLabel => ({ id: 'has', text: `Sid has ${usd(amount)}`, at: at(46, SKY_LABEL_Y), tone });
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Money in and out',
  title: 'Money in, money out',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's week",
        artKey: ART,
        footer: 'Example pay and prices.',
        states: [
          {
            chip: 'Money in',
            frame: 'shop',
            caption: 'Deon pays Sid for his week of work. That money comes in to Sid.',
            a11y: 'Inside Moon Tees, Deon hands Sid a gold coin across the counter. Sid has 100 dollars.',
            labels: [sidHas(PAY, 'accent')],
            cast: [still('sid', SID), { actor: 'coin-pay', do: 'enter', from: DEON_R, at: SID_HAND6, ms: 500 }],
          },
          {
            chip: 'Money out',
            frame: 'street',
            caption: 'Sid pays for new headphones. That money goes out, and none of his pay is left.',
            a11y: "On Elm Street, Sid's coin slides away toward the music shop and new headphones come back to his hand. Sid has 0 dollars.",
            labels: [sidHas(0, 'warn')],
            cast: [
              still('sid', SID),
              still('coin-pay', SID_HAND6),
              // Out along the sidewalk toward the music shop, where nobody stands, then gone.
              { actor: 'coin-pay', do: 'slide', at: at(24, 33), ms: 600 },
              { actor: 'coin-pay', do: 'exit', atMs: 600 },
              { actor: 'headphones', do: 'enter', from: at(44, 33), at: SID_HAND8, atMs: 900, ms: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Income',
      // SEC roadmap: you work for money; someone pays you. "To you" makes it a matter of whose side you are on,
      // which practice 1 uses (one payment is one person's income and another's expense).
      plain: 'Money that comes in to you, like pay for doing a job.',
      scene: { archetype: 'income', accent: 'green', explain: "Deon's pay to Sid was money out for Deon, and money in for Sid.", story: { artKey: ART, still: 'paid' } },
    },
    {
      kind: 'term',
      term: 'Expense',
      plain: 'Money that goes out, to pay for something you buy or a bill you owe.',
      scene: { archetype: 'leak', accent: 'green', explain: "Sid's headphones were an expense. So was the fix for his tire.", story: { artKey: ART, still: 'bought' } },
    },
  ],
};

/* ── Screen 3: quick check, which one goes out ───────────────────────────────────────────────── */
// Apply rung: screen 2's two words on a new pair of amounts. The wrong options are the two real slips: calling
// money you earned an expense, and calling every amount of money an expense.
const s3: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: Sriyan earns ${usd(C1_EARN)} at the shop, then pays ${usd(C1_LUNCH)} for lunch. Which one is an expense?`,
  options: [`The ${usd(C1_LUNCH)} for lunch`, `The ${usd(C1_EARN)} he earned`, 'Both of them'],
  correct: 0,
  explanationCorrect: `Right. The ${usd(C1_LUNCH)} goes out to pay for lunch. The ${usd(C1_EARN)} he earned comes in, so it's income.`,
  explanationWrong: `It's the ${usd(C1_LUNCH)} for lunch: that money goes out. The ${usd(C1_EARN)} he earned comes in, so it's income.`,
  explainWhenRight: true,
  // Sriyan on Elm Street with his coin, on his way to lunch. No labels: an amount would point at the answer.
  scene: {
    artKey: ART,
    frame: 'street',
    a11y: 'Sriyan stands on Elm Street at sunset holding a gold coin.',
    band: UPPER_BAND,
    cast: [still('sriyan', SRI), still('coin-sri', SRI_HAND)],
  },
};

/* ── Screen 4: four jobs for money (pixel Atlas presents) ────────────────────────────────────── */
// Schema building (CESE): the story showed earning and spending; this adds the other two things pay can do and
// then names the whole as personal finance. Cumulative: each chip adds one more job's amount, so the last state
// is the whole plan. The plan is Sriyan's, labelled Example, and the footer says it is one of many (3.3).
// SEC roadmap: savings "allow you access to your money at any time"; "When you 'invest,' you have a greater
// chance of losing your money than when you 'save.'"; investing is "giving your money to a company or
// enterprise, hoping that it will be successful". MyMoney Five: Earn, Save & Invest, Spend.
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// https://www.mymoney.gov/mymoneyfive
/** Each job's coin rises out of the pay envelope, hops along row 23 (under Atlas, over the table) and drops in. */
const OUT_OF_ENVELOPE = at(29, 28);
const RISEN = at(29, 23);
const jobCoin = (actor: string, over: ScenePoint, drop: ScenePoint, hopMs: number): StoryCue[] => [
  { actor, do: 'enter', from: OUT_OF_ENVELOPE, at: RISEN, ms: 300 },
  { actor, do: 'slide', at: over, atMs: 350, ms: hopMs },
  { actor, do: 'slide', at: drop, atMs: 400 + hopMs, ms: 250 },
  { actor, do: 'exit', atMs: 700 + hopMs },
];
/** The three amounts on the floor under each thing; the one being described is the accent. */
const jobLabels = (lit: 'spend' | 'save' | 'invest'): StoryLabel[] => {
  const all: StoryLabel[] = [
    { id: 'spend', text: usd(SPEND), at: at(37, FLOOR_LABEL_Y), tone: lit === 'spend' ? 'accent' : 'ink' },
    { id: 'save', text: usd(SAVE), at: at(51, FLOOR_LABEL_Y), tone: lit === 'save' ? 'accent' : 'ink' },
    { id: 'invest', text: usd(INVEST), at: at(63, FLOOR_LABEL_Y), tone: lit === 'invest' ? 'accent' : 'ink' },
  ];
  return all.slice(0, lit === 'spend' ? 1 : lit === 'save' ? 2 : 3);
};
const ATLAS_ROW = 11;
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Where pay goes',
  title: 'What pay can do',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: `Where Sriyan's ${usd(PAY)} goes`,
        artKey: ART,
        footer: 'Example plan and numbers, one of many ways to split pay.',
        states: [
          {
            chip: 'Spend',
            frame: 'table',
            caption: 'Spend: he uses some on things he wants now, like snacks with friends. Then that money is gone.',
            a11y: 'At the table, a coin rises from the pay envelope and drops into the purple wallet. Atlas floats over the wallet. 50 dollars to spend.',
            labels: jobLabels('spend'),
            cast: [still('sriyan', SRI), { actor: 'atlas', do: 'slide', at: at(36, ATLAS_ROW) }, ...jobCoin('coin-spend', at(40, 23), at(40, 27), 450)],
          },
          {
            chip: 'Save',
            frame: 'table',
            // SEC: savings "allow you access to your money at any time".
            caption: "Save: he keeps some for later, so it's ready whenever he needs it.",
            a11y: 'A coin rises from the envelope and drops into the pink piggy bank. Atlas floats over it. 40 dollars to save.',
            labels: jobLabels('save'),
            cast: [still('sriyan', SRI), { actor: 'atlas', do: 'slide', at: at(50, ATLAS_ROW) }, ...jobCoin('coin-save', at(54, 23), at(54, 26), 600)],
          },
          {
            chip: 'Invest',
            frame: 'table',
            // SEC: investing is "giving your money to a company or enterprise, hoping that it will be successful";
            // "a greater chance of losing your money". "A piece of a company" is the plainest such thing.
            caption: 'Invest: he puts a little into something that could grow, like a piece of a company. It could also lose money.',
            a11y: 'A small coin rises from the envelope and drops into the pot, and the sprout glints. Atlas floats over it. 10 dollars to invest.',
            labels: jobLabels('invest'),
            cast: [
              still('sriyan', SRI),
              { actor: 'atlas', do: 'slide', at: at(62, ATLAS_ROW) },
              ...jobCoin('coin-invest', at(65, 23), at(65, 27), 700),
              { actor: 'glint', do: 'play', at: at(70, 24), atMs: 1450 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The one contrast the toggle's last two chips set up, said as a pair (SEC roadmap, both halves). Practice 3
      // asks why it matters for a surprise.
      title: 'Saving or investing?',
      body: 'Saved money is ready any time. Invested money can grow more, but it can also lose money.',
      scene: {
        archetype: 'tradeoff',
        accent: 'green',
        // SEC roadmap: "most smart investors put enough money in a savings product to cover an emergency".
        explain: "Money for surprises is often kept in savings, where it's ready.",
        story: { artKey: ART, still: 'save-invest' },
      },
    },
    {
      kind: 'term',
      term: 'Personal finance',
      // MyMoney Five names Earn, Spend, Save & Invest, plus Borrow and Protect, which the explain line owns.
      plain: 'How you handle your money: how you earn it, spend it, save it and invest it.',
      scene: { archetype: 'split', accent: 'green', explain: 'It also covers borrowing money and protecting it. Later lessons get to those.', story: { artKey: ART, still: 'four' } },
    },
  ],
};

/* ── Screen 5: quick check, which job can lose ───────────────────────────────────────────────── */
// Compare rung: screen 4's save and invest in one decision, applied rather than echoed: the idea card says
// invested money "can also lose money", and the question asks which dollars might end up worth less, so the
// answer is not a match on the card's words. The wrong options are the two mix-ups: savings that drop like an
// investment, and money that can never shrink. (Spent money is left out: "worth less than he put in" could be
// argued for money that is gone.) The amounts are the toggle's, so the question says "Example" (3.1).
// SEC roadmap (above): investing has "a greater chance of losing your money", and "the opportunity to earn more".
const s5: NativeChoiceStep = {
  type: 'microCheck',
  question: "Example: which of Sriyan's dollars might end up worth less than he put in?",
  options: [`The ${usd(INVEST)} invested`, `The ${usd(SAVE)} saved up`, 'None of them'],
  correct: 0,
  explanationCorrect: 'Right. Invested money can grow more than savings, but it can also lose money. Saved money stays ready.',
  explanationWrong: `It's the ${usd(INVEST)} invested. Saved money stays ready, but invested money can grow or lose money.`,
  explainWhenRight: true,
  // Sriyan at the table with his three jobs' things, no coins and no amounts (they would point at the answer).
  scene: {
    artKey: ART,
    frame: 'table',
    a11y: 'Sriyan at the table beside his pay envelope, a wallet, a piggy bank and a pot with a sprout.',
    cast: [still('sriyan', SRI)],
  },
};

/* ── Screen 6: what a cushion does ───────────────────────────────────────────────────────────── */
// The same surprise twice, with nothing saved and with money saved: cause and effect in one picture (the story's
// beat 4 and 5, then the what-if). Then the name, the real-world figure and the lesson's one-line takeaway.
// CFPB: an emergency fund is "a cash reserve that's specifically set aside for unplanned expenses"; without
// savings people "may rely on credit cards or loans". MyMoney Five, Protect: "accumulate emergency savings".
// https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/
// https://www.mymoney.gov/mymoneyfive
/** The pills: what Sid has saved (sky, over his head) and what happens after the fix (floor, under his feet). */
const savedPill = (amount: number, tone: StoryLabel['tone']): StoryLabel => ({ id: 'saved', text: `Saved ${usd(amount)}`, at: at(50, SKY_LABEL_Y), tone });
const afterPill = (text: string, tone: StoryLabel['tone']): StoryLabel => ({ id: 'after', text, at: at(52, FLOOR_LABEL_Y), tone });
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'A cushion',
  title: 'What saved money does',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The same flat tire',
        artKey: ART,
        footer: 'Example numbers.',
        states: [
          {
            chip: 'Nothing saved',
            frame: 'street',
            caption: 'With nothing saved, Sid has to borrow the money for the fix. Now he owes it back.',
            a11y: "Sid's bike has a flat tire. A coin hops from Sriyan's hand over the bike to Sid. Sid has 0 dollars saved and owes 30.",
            labels: [savedPill(0, 'ink'), afterPill(`Owes ${usd(FIX)}`, 'warn')],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              // bike-fix is the FLAT bike whose ghost is the full one: "Money saved" turns the ghost on after
              // Sid's coin has gone, so the tire fills because he paid, never before.
              still('bike-fix', BIKE),
              still('coin-fix', SRI_HAND),
              { actor: 'coin-fix', do: 'slide', at: HOP_UP, atMs: 200, ms: 350 },
              { actor: 'coin-fix', do: 'slide', at: HOP_OVER, atMs: 600, ms: 550 },
              { actor: 'coin-fix', do: 'slide', at: SID_HAND6, atMs: 1200, ms: 300 },
            ],
          },
          {
            chip: 'Money saved',
            frame: 'street',
            // The what-if, said as one: Sid with Sriyan's $40 kept. His coin goes, THEN the tire fills.
            caption: 'What if Sid had kept some pay, like Sriyan did? He could pay for the fix himself and owe nobody.',
            a11y: "Sid alone with his own coin. The coin goes, his bike's tire is full again, and a small coin is left in his hand. Sid had 40 dollars saved and has 10 left.",
            labels: [savedPill(SAVE, 'accent'), afterPill(`Left ${usd(LEFT)}`, 'ink')],
            cast: [
              still('sid', SID),
              still('bike-fix', BIKE),
              still('coin-fix', SID_HAND6),
              { actor: 'coin-fix', do: 'exit', atMs: 300 },
              // After the coin's exit (300 to 560ms): the glint at the tire and the full bike fading in together.
              { actor: 'glint', do: 'play', at: at(41, 37), atMs: 560 },
              { actor: 'bike-fix', do: 'ghost', ghostSprite: 'bike', atMs: 560 },
              // Then what he has left, a small coin in the hand the big one left (the "Left $10" label names it).
              { actor: 'coin-left', do: 'enter', at: SID_HAND4, atMs: 900, ms: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Emergency fund',
      // CFPB: "a cash reserve that's specifically set aside for unplanned expenses"; "car repairs ... medical bills".
      plain: "Money set aside only for surprise costs, like a repair or a doctor's bill.",
      scene: { archetype: 'shield', accent: 'green', explain: "It's what Sid didn't have when his tire went flat.", story: { artKey: ART, still: 'cushion' } },
    },
    {
      kind: 'idea',
      // THE REAL FIGURE (FED above): a 2025 survey of US adults, said as the Fed scopes it.
      title: `A surprise ${FED.bill} bill`,
      body: `In a ${String(FED.year)} Federal Reserve survey, ${FED.could} of US adults said they'd pay it with money they had.`,
      scene: {
        archetype: 'gap',
        accent: 'green',
        // Table 25: borrow (card over time, friend or family, loans), sell something; 12% could not pay at all.
        explain: `The other ${FED.couldNot} would borrow, sell something, or could not pay it.`,
        // The lesson's own surprise cost, the flat tire, with nobody beside it: the card is about everyone.
        story: { artKey: ART, still: 'flat' },
      },
    },
    {
      kind: 'takeaway',
      // The lesson in a sentence, and nobody in it is told what to do (CONSTITUTION 3.3: no "should", no "safe").
      body: 'Money comes in and goes out. Money kept for later can cover a surprise.',
      scene: { archetype: 'cycle', accent: 'green', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 7: quick check, a cushion at work ────────────────────────────────────────────────── */
// Apply and compute: screen 6's "Money saved" state on new numbers, a month later (Sid saving now is shown, not
// praised). Wrong options: borrowing with money in hand, and adding the bill to the savings.
const s7: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: next month, Sid's bike chain breaks. The fix costs ${usd(C3_FIX)}, and he has ${usd(C3_SAVED)} saved. What happens?`,
  options: [`He pays and keeps ${usd(C3_LEFT)}`, `He has to borrow all ${usd(C3_FIX)}`, `He ends up with ${usd(C3_SUM)}`],
  correct: 0,
  explanationCorrect: `Right. His savings cover the surprise: ${usd(C3_SAVED)} minus ${usd(C3_FIX)} leaves ${usd(C3_LEFT)}, and he owes nobody.`,
  explanationWrong: `He has ${usd(C3_SAVED)} saved, so he pays the ${usd(C3_FIX)} himself and keeps ${usd(C3_LEFT)}. He doesn't need to borrow.`,
  explainWhenRight: true,
  // Sid by his bike, empty-handed. No coin, labels or amounts: those are the question (and a coin in his hand
  // was the Emergency fund card's picture one screen earlier).
  scene: {
    artKey: ART,
    frame: 'street',
    a11y: 'Sid stands by his blue bike on Elm Street at sunset.',
    band: UPPER_BAND,
    cast: [still('sid', SID), still('bike', BIKE)],
  },
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: all four words were shown in a picture and named in Learn, and the definitions
// say what the Learn cards say, so there is one meaning, not two. With 4 terms every one is asked. Every `ask` is
// a NEW situation (Mia, Ana, Ben) with no term word in it, so the quiz tests the idea, not a keyword match.
// SEC roadmap, CFPB and MyMoney Five, the URLs above.
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Income',
      definition: 'Money that comes in to you, like pay for doing a job.',
      example: `Example: Deon paid Sid ${usd(PAY)} for a week of work at Moon Tees.`,
      sentence: 'Money coming in is income. Money going out is an expense.',
      ask: "Which word fits? The money Mia gets each week for walking a neighbor's dog.",
    },
    {
      term: 'Expense',
      definition: 'Money that goes out, to pay for something you buy or a bill you owe.',
      example: `Example: Sid's new headphones took all ${usd(PAY)} of his pay.`,
      sentence: 'An expense is money going out, like something you buy or a bill.',
      ask: 'Which word fits? The money Mia pays each month for her phone plan.',
    },
    {
      term: 'Personal finance',
      definition: 'How you handle your money: how you earn it, spend it, save it and invest it.',
      example: `Example: Sriyan's plan split his ${usd(PAY)} into spending, saving and investing.`,
      sentence: 'It covers every way your money comes in, goes out or is kept.',
      ask: 'Which word fits? Everything about how Ana gets, uses, keeps and grows her money.',
    },
    {
      term: 'Emergency fund',
      // CFPB: "a cash reserve that's specifically set aside for unplanned expenses".
      definition: "Money set aside only for surprise costs, like a repair or a doctor's bill.",
      example: `Example: if Sid had kept ${usd(SAVE)}, his ${usd(FIX)} tire fix would not have needed a loan.`,
      sentence: "It's kept ready for surprises, not for things you plan to buy.",
      ask: 'Which word fits? Cash Ben keeps only for when something breaks or goes wrong.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1).

// Compare rung: income and expense are sides of ONE payment (the Income card's explain line). The wrong options
// swap the sides, or count one payment as income twice.
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid pays Sriyan ${usd(P1_PAY)} to help fix his bike. What is that ${usd(P1_PAY)}?`,
  options: ["Sid's expense and Sriyan's income", "Sid's income and Sriyan's expense", 'Income for both of them'],
  correct: 0,
  explanation: `One payment has two sides. The ${usd(P1_PAY)} goes out from Sid, so it's his expense, and comes in to Sriyan, so it's his income.`,
  explainWhenRight: true,
  // Both friends with the flat bike between them, empty-handed: a coin in one hand would point at the answer.
  scene: {
    artKey: ART,
    frame: 'street',
    a11y: "Sriyan and Sid stand on either side of Sid's blue bike, its front tire flat.",
    band: UPPER_BAND,
    cast: [still('sriyan', SRI), still('sid', SID), still('bike', BIKE), { actor: 'bike', do: 'ghost', instant: true, ghostSprite: 'bike-flat' }],
  },
};

// Compute rung: in minus out is what is left (the worked example: screen 6's $40 minus $30). New numbers, so
// copying is not possible. Wrong options: the amount spent, the amount earned, and adding instead of taking away.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: next payday, Sriyan earns ${usd(P2_EARN)}. He spends ${usd(P2_SPEND)} and saves the rest. How much does he save?`,
  options: [usd(P2_SAVE), usd(P2_SPEND), usd(P2_EARN), usd(P2_SUM)],
  correct: 0,
  explanation: `What he keeps is what came in minus what went out: ${usd(P2_EARN)} minus ${usd(P2_SPEND)} is ${usd(P2_SAVE)}.`,
  explainWhenRight: true,
  // Payday again: Sriyan at the counter with his pay. No labels: an amount would hint.
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Sriyan holds a gold coin, his pay, beside Deon at the Moon Tees counter.',
    band: SHOP_BAND,
    cast: [still('sriyan', SRI), still('coin-sri', SRI_HAND)],
  },
};

// Deep explanatory question (IES Rec. 7): it needs screen 4's idea card and screen 6's surprise together. The
// correct option paraphrases the idea card rather than copying it. Each distractor is a real misconception that
// this lesson itself rules out: savings always grow faster (the idea card: invested money "can grow more"), and
// invested money is gone like spent money (screen 4: it "could grow"). The old "Investments can never be taken
// out" needed a fact the lesson never teaches (that an investment can be sold), and "Saved money is ready any
// time" could be read as saying invested money is not, so a learner could defend it. Options are one line each on
// an iPhone 17 with the picture at full size (fit-estimate, owner 2026-10-18: "cut the dialogue").
// SEC roadmap: savings "allow you access to your money at any time"; investing has "a greater chance of losing".
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Why is a surprise easier to pay from savings than investments?',
  options: ['Investments may be worth less', 'Savings always grow faster', 'Invested money is gone for good'],
  correct: 0,
  explanation: 'Savings are ready whenever you need them. An investment can grow more over time, but when a surprise comes it might be worth less than you put in.',
  explainWhenRight: true,
  // The table with the piggy bank and the pot side by side, nobody at it: the two choices the question weighs.
  scene: { artKey: ART, frame: 'table', a11y: 'The table at sunset with a pay envelope, a wallet, a pink piggy bank and a pot with a sprout.' },
};

// Whole-lesson retrieval: statements from screens 2, 4, 6 and the real figure, balanced 2 true and 2 false,
// each explaining itself. FED above.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'friends', band: SHOP_BAND, a11y: 'Sriyan and Sid on either side of Deon at the Moon Tees counter at sunset.' },
  statements: [
    { s: 'Money you earn from a job is an expense.', a: false, explanation: "It's income: money coming in to you. An expense is money going out." },
    { s: 'Invested money can grow more than saved money, but it can also lose money.', a: true, explanation: 'Savings stay ready but grow slowly. An investment can grow more, and it can also be worth less.' },
    { s: 'An emergency fund is money saved for fun things you plan to buy.', a: false, explanation: "It's set aside for surprise costs, like a flat tire or a doctor's bill." },
    {
      s: `In a ${String(FED.year)} Federal Reserve survey, most US adults said they would pay a surprise ${FED.bill} bill with money they had.`,
      a: true,
      explanation: `${FED.could} said they would. The other ${FED.couldNot} would borrow, sell something, or could not pay it.`,
    },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the misconceptions the lesson answered.
const challenge: ChallengeQuestion[] = [
  {
    // Not "cash a friend lends you": by this lesson's own definition ("money that comes in to you") a loan
    // comes in, and the lesson never teaches that borrowed money is not income, so a learner could defend it.
    // Putting money in savings is the in/out mix-up the lesson does rule out (saving keeps money you have).
    question: 'Which of these is income?',
    options: ['Pay for walking a dog', 'Money spent on a movie', 'Money you put in savings', 'A bill for a phone fix'],
    correct: 0,
    explanation: 'Income is money that comes in to you, like pay for a job. Saving keeps money you already have, and a bill or a movie is money going out.',
  },
  {
    question: `Example: Ana earns ${usd(CH_EARN)} and spends ${usd(CH_SPEND)}. If she saves the rest, how much does she save?`,
    options: [usd(CH_EARN - CH_SPEND), usd(CH_SPEND), usd(CH_EARN), usd(CH_EARN + CH_SPEND)],
    correct: 0,
    explanation: `What's left is what came in minus what went out: ${usd(CH_EARN)} minus ${usd(CH_SPEND)} is ${usd(CH_EARN - CH_SPEND)}.`,
  },
  {
    question: 'Which way of using money can grow more, but can also lose money?',
    options: ['Investing it', 'Saving it', 'Spending it', 'Keeping it in a drawer'],
    correct: 0,
    explanation: 'Investing can grow more than saving, but it can also be worth less later. Saved money stays ready, and spent money is gone.',
  },
  {
    question: 'What is an emergency fund for?',
    options: ['Surprise costs, like repairs', 'Fun things you plan to buy', 'Growing money by investing it', 'Bills you pay every month'],
    correct: 0,
    explanation: "It's money set aside only for surprise costs, like a repair or a doctor's bill, so a surprise doesn't mean borrowing.",
  },
  {
    // Warmup recall pool only (the first 4 are asked). The real figure, as the Fed scopes it (FED above).
    question: `In a ${String(FED.year)} Federal Reserve survey, about how many US adults said they would pay a surprise ${FED.bill} bill with money they had?`,
    options: ['About 6 in 10', 'About 1 in 10', 'About 3 in 10', 'Almost all of them'],
    correct: 0,
    explanation: `${FED.could} said they would, about 6 in 10. The other ${FED.couldNot} would borrow, sell something, or could not pay it.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The Fed's three are real, with their
 * page; every other $ figure is a made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [
    { figure: FED.bill, source: FED.url },
    { figure: FED.could, source: FED.url },
    { figure: FED.couldNot, source: FED.url },
  ],
  examples: [
    usd(PAY),
    usd(0),
    usd(FIX),
    usd(SPEND),
    usd(SAVE),
    usd(INVEST),
    usd(LEFT),
    usd(C1_EARN),
    usd(C1_LUNCH),
    usd(C3_FIX),
    usd(C3_SAVED),
    usd(C3_LEFT),
    usd(C3_SUM),
    usd(P1_PAY),
    usd(P2_EARN),
    usd(P2_SPEND),
    usd(P2_SAVE),
    usd(P2_SUM),
    usd(CH_EARN),
    usd(CH_SPEND),
    usd(CH_EARN - CH_SPEND),
    usd(CH_EARN + CH_SPEND),
  ],
};

export const lesson: NativeLesson = {
  key: 'personal-finance:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'fdf60099', title: 'Two Paychecks and a Flat Tire', reviewedAt: '2026-12-23' },
  num: 1,
  title: 'Two Paychecks and a Flat Tire',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

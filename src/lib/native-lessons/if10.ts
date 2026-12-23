/**
 * Investing Fundamentals lesson 10, "Investment Account Types", rewritten for the phone ("Sriyan's first
 * paycheck").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 9 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money, and no account is called
 * better (3.3); no em or en dashes (section 4). Build spec: scratchpad factory/if10/lesson-spec.md (final,
 * resume pass 2026-10-17); every string and coordinate here is the spec's data file, ported.
 *
 * THE STORY, AND WHY IT IS THIS STORY. Years from now, Sriyan's first paycheck is smaller than the pay he
 * earned ("Part of his pay is missing!"), and his job offers 50 cents for every $1 he puts away. Screen 2
 * answers the first question (tax), screen 5 the second (the match), so the story is the lesson's spine.
 * "Years from now" because a workplace plan may make a worker wait until age 21 and a year of service
 * (IRS qualified plan requirements, below): the flash-forward is honest and leaves every later story in
 * the present. Each friend's account follows from who he already is in IF4, so nothing is assigned at
 * random: Sriyan works for a company (a 401(k) through his job, teal, his IF4 colour); Deon works for
 * himself at Moon Tees (an IRA he opened, gold, the Moon Tees colour; "every Friday, the same amount" is
 * lesson 8's plan); Sid owns things (his piece of a fund, IF6's striped card, sits in a regular account he
 * can sell from any time, orchid). Atlas lines the cases up and reacts when money lands.
 *
 * WORDS, in order, each shown in a picture before it is named: account; tax; taxable (regular) account;
 * retirement; retirement account; 401(k); employer match; IRA; traditional and Roth; Roth IRA.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the screen that uses it. Every
 * page fetched 2026-10-16 unless dated otherwise (scratchpad factory/if10/facts.json holds the quotes):
 *  - SEC investor.gov, "Investment Accounts": "Different types of investment accounts exist to help you
 *    achieve your financial and investment goals" (kinds, rules, more than one).
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-accounts
 *  - SEC investor.gov, "Individual Retirement Accounts (IRAs)": "the vendor provides a choice of investment
 *    options, typically various mutual funds" (the account is not the investment); traditional IRA: "You
 *    pay no taxes on IRA earnings until retirement, when withdrawals are taxed as income"; Roth IRA:
 *    earnings "and withdrawals are generally tax-free".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/tax-advantaged-accounts/retirement-savings/individual-retirement-accounts-iras
 *  - IRS, "A guide to common qualified plan requirements" (minimum participation: age 21 and a year of
 *    service at most), the reason for "Years from now".
 *    https://www.irs.gov/retirement-plans/a-guide-to-common-qualified-plan-requirements
 *  - SEC investor.gov Retirement Toolkit, "First Job": "choose the amount you wish to contribute from each
 *    paycheck, and where you want the money invested"; usually you enroll yourself; "an employer
 *    contributes 50 cents for every dollar you save".
 *    https://www.investor.gov/additional-resources/retirement-toolkit/first-job
 *  - IRS Understanding Taxes, "Why Pay Taxes?": "The money that the federal government uses to pay its
 *    bills comes mostly from taxes." https://apps.irs.gov/app/understandingTaxes/student/whys_thm01_les01.jsp
 *  - IRS, "Tax withholding": "your employer probably withholds income tax from your paycheck".
 *    https://www.irs.gov/individuals/employees/tax-withholding
 *  - IRS Topic 403, "Interest received": interest "is taxable income in the year it becomes available to
 *    you". https://www.irs.gov/taxtopics/tc403
 *  - IRS Topic 404, "Dividends": dividends are taxable income, and funds pay them too; a fund's other payout,
 *    "Capital gain distributions are always reported as long-term capital gains" (fetched 2026-10-17), is
 *    taxed the year paid even if the owner never sells; "qualified dividends are those ordinary dividends that
 *    qualify to be taxed at lower capital gain rates". https://www.irs.gov/taxtopics/tc404
 *  - IRS Topic 409, "Capital gains and losses": a gain is figured "When you sell" YOUR asset; for 2025 the 0%
 *    rate applies to taxable income up to "$48,350 for single" (fetched 2026-10-17), so a dividend that "can
 *    be taxed" may owe $0. https://www.irs.gov/taxtopics/tc409
 *  - SEC investor.gov, "Brokerage Accounts": an account to "buy and sell ... stocks, bonds, mutual funds,
 *    and exchange-traded funds". https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/brokerage-accounts
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (SEC Pub. 009, 06/2011): "a taxable
 *    account"; the match is "free money"; "With compound interest, you earn interest on the money you save
 *    and on the interest that money earns".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov, "Tax-Advantaged Accounts": they "offer special tax benefits to encourage saving".
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/tax-advantaged-accounts
 *  - SEC investor.gov glossary, "401(k) Plan": an employer-sponsored plan with "a choice of investment
 *    options"; what goes in and what it earns are not taxed until withdrawn.
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/401k-plan
 *  - SEC investor.gov, "Retirement Savings": accounts in employer plans such as a 401(k), and IRAs that
 *    "can be opened by you". https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/tax-advantaged-accounts/retirement-savings
 *  - IRS, "Retirement topics: Exceptions to tax on early distributions": before age 59 and a half, "an
 *    additional 10% early withdrawal tax unless an exception applies".
 *    https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-tax-on-early-distributions
 *  - IRS, "Retirement topics: IRA contribution limits" (shows 2026 figures): for 2026, $7,500, or your
 *    taxable compensation if less; "there is no age limit on making regular contributions".
 *    https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits
 *  - IRS news release IR-2025-111 (2025-11-13), the 2026 limits.
 *    https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500
 *  - SEC investor.gov Retirement Toolkit, "401(k) Plans": "A popular type of fund in 401(k) plans is called
 *    a target date fund"; "Most 401(k) plans have two account options ... With a traditional 401(k), the
 *    tax benefit is upfront. With a Roth 401(k), the tax benefit comes later."
 *    https://www.investor.gov/additional-resources/retirement-toolkit/employer-sponsored-plans/traditional-and-roth-401k-plans
 *  - SEC investor.gov Retirement Toolkit, "Employer-Sponsored Plans": a 401(k) "does not promise you a
 *    specific payment upon retirement". https://www.investor.gov/additional-resources/retirement-toolkit/employer-sponsored-plans
 *  - IRS, "401(k) plans": employers can contribute to employees' accounts.
 *    https://www.irs.gov/retirement-plans/401k-plans
 *  - IRS, "Retirement topics: Vesting": "An employee's own contributions ... are always 100% vested";
 *    employer money may vest over time. https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-vesting
 *  - IRS, "Individual retirement arrangements (IRAs)": you can set up an IRA with a bank, an insurance
 *    company, a mutual fund or a stockbroker. https://www.irs.gov/retirement-plans/individual-retirement-arrangements-iras
 *  - IRS Publication 590-A (for 2025 returns): "Generally, compensation is what you earn from working";
 *    self-employment earnings count; interest and dividend income do not. https://www.irs.gov/publications/p590a
 *  - IRS, "Roth IRAs": "If you satisfy the requirements, qualified distributions are tax-free".
 *    https://www.irs.gov/retirement-plans/roth-iras
 *  - FINRA, "Ways to Invest for Children" (fetched 2026-10-17): "If a child has earned income, a designated
 *    adult can open a custodial IRA on their behalf" (the word "custodial" stays off screen).
 *    https://syndication.finra.org/content/ways-invest-children
 *  - Recalled, not re-sourced: lesson 1's stock, bond, percent and $100 at 5% (if1.ts), lesson 2's time
 *    horizon, lessons 3 and 4's interest and dividend, lesson 4's "cash only when he sells", lesson 6's
 *    pieces of a fund, lesson 7's target-date fund, lesson 8's same amount on a schedule.
 *  - Design: Mayer (2021) pre-training, segmenting, signaling; CESE 2017 (worked example, then fade); IES
 *    practice guide "Organizing Instruction and Study" (Rec. 1, 2, 4, 5 and 7); Fyfe et al. 2014 on
 *    concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): HSA, 529, SEP, SIMPLE, 403(b), 457(b), pensions and Trump
 * Accounts; any funding order or "optimal" or "best" account (3.3); "guaranteed" for the match (false
 * before vesting); tax rates and brackets, "pre-tax", "after-tax", "tax-deductible", "tax-deferred",
 * income limits, rollovers, loans, the 5-year rule, catch-up amounts; the word "capital gain" (IF18 names
 * it); every long-run dollar projection at 10% and the 401(k)'s own 2026 limit ($24,500), because one
 * dated limit on screen is enough and the IRA's is the one a teen can use.
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "account" (never
 * "plan" or "vehicle"); "regular investing account", also called "taxable account", introduced once as
 * two names for one thing (IF18 and IF21 use both); "retirement account"; "tax break" (never
 * "tax-advantaged"); "worth" and "gain" (IF1's words); "put in" and "take out"; "match"; "the government"
 * (the IRS and the SEC are named only as sources, each with "a US agency").
 *
 * REVIEW (2026-10-17, resume pass, read as a 13 year old who finished lessons 1 to 9): beat 3 says Sid owns
 * PIECES of a fund (lesson 6's words); "If he puts in more, his job's part stays the same" (not "the same
 * amount", which read as "as much as him"); the 401(k) "may" need you to sign up; the screen 4 VoiceOver
 * names lesson 2's time horizon; statement 3's reason adds that an adult opens a teen's IRA (FINRA). At
 * the port, the town VoiceOver lines say "in front of the town hall", because the art stands the friends
 * on the square at the foot of its steps, not across the street.
 *
 * PORT REVIEW (2026-10-17, every beat, state and question scene rendered at rest and looked at). Screen 7's
 * "Earned money": the spec's sky pills put "Not counted" right over Deon's head, so the picture said his pay
 * did not count. "Counts" now sits over Deon and "Not counted" on the floor under Sid's grey dividend coin,
 * and that coin moved 2px left, off the garage's grey post it had disappeared into.
 *
 * FIX ROUND (2026-10-17, review of the ported lesson as a 13 year old, plus a tax fact check). Statement 3
 * was defensible both ways (an adult opens a teen's IRA), so it became "Only adults can have an IRA", and
 * screen 7's limit chip now teaches the adult part before it is tested. Screen 2 said only interest and
 * dividends are taxed yearly, false for a fund's other payouts, and said a fund pays dividends without ever
 * saying how: its chips now say "a fund's payouts, like dividends from its companies" and "his fund pieces",
 * and every "is taxed" on a payout became "can be taxed" (a small payout may owe $0). Screen 8 ties both kinds
 * to "your pay"; screen 9's footer says both accounts start as pay already taxed, so the Roth no longer looks
 * like it paid an extra tax. Smaller: screen 1's explain line, the takeaway, two vocab cards that a learner
 * could match by words, and challenge 3's wrong option "Who is allowed to open one" (a Roth IRA has income
 * limits).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/if10-story.ts (IF4's driveway and bench, reused; the new town). Deon is drawn
 * INTO the driveway at (33, 22) and story-motion-pin guards him as a figure on its own. Pure data: only
 * `import type`, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

/*
 * THE TWO REAL FIGURES (IRS, dated). "59 and a half" is real too, from the same IRS page; it is spelled out,
 * so the pin's figure regex never sees it (reviewed by hand). "50 cents for every $1" is the SEC's own
 * example shape (investor.gov "First Job"); the dollar amounts it is applied to are examples.
 * RE-CHECK each January: the IRA limit is a 2027 figure (moved from 2026 on 2026-12-23; the IRS kept it at
 * $7,500) and every screen that shows it says "2027".
 */
/** IRS, 2027 limits (announced November 2026; unchanged from 2026), all IRAs together. */
export const IRA_LIMIT_2027 = 7500;
/** IRS "Retirement topics: Exceptions to tax on early distributions": the additional tax before 59 and a half. */
export const EARLY_EXTRA_PCT = 10;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Every sum
 * the lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The match in the SEC's shape, 50 cents for every $1. */
export const MATCH_RATE = 0.5;
/** Screen 5, the worked example: Sriyan puts in $60 each paycheck; his job adds at most $30. */
export const HIS = 60;
export const MATCH_CAP = 30;
/** "Up to a limit": more in, the same match. */
export const HIS_MORE = 100;
/** Screen 6, the faded problem: a new amount under the limit, so "always $30" is the trap. */
export const FADED = 40;
/*
 * Screen 9: lesson 1's own $100 at 5%, paid as INTEREST (IRS Topic 403 taxes interest the year you get it),
 * with a made-up tax of $1 of every $5 earned in the regular account. Interest, not a fund's rise: fund
 * pieces that rise unsold owe no yearly tax (screen 2), so saying it of growth in general would be false.
 */
export const START = 100;
export const RATE = 5;
export const TAX_SHARE = 1 / 5;
export const MID = 10;
export const YEARS = 30;
/** Practice 2: Sid's pay from work and his dividends. Challenge 2: a bigger limit, no story names. */
export const SID_PAY = 2000;
export const SID_DIV = 50;
export const C2_CAP = 50;
export const C2_IN = 150;

/** The Roth IRA's total after `y` years: nothing leaves each year. */
export const roth = (y: number) => START * (1 + RATE / 100) ** y;
/** The regular account's total: each year's interest less the fifth that goes to tax (5% becomes 4%). */
export const regular = (y: number) => START * (1 + (RATE / 100) * (1 - TAX_SHARE)) ** y;
export const MATCH = Math.min(HIS * MATCH_RATE, MATCH_CAP); // 30
export const MATCH_MORE = Math.min(HIS_MORE * MATCH_RATE, MATCH_CAP); // 30, the limit
export const FADED_MATCH = Math.min(FADED * MATCH_RATE, MATCH_CAP); // 20
const GAIN1 = START * (RATE / 100); // 5
const TAX1 = GAIN1 * TAX_SHARE; // 1

/*
 * Thousands separators by hand, not toLocaleString: the same string under node (the pins) and Hermes (the
 * app), whatever Intl data the engine ships. Whole dollars only; screen 9's totals use `cents`.
 */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
const cents = (n: number) => `$${(Math.round(n * 100) / 100).toFixed(2)}`;
const pct = (n: number) => `${String(n)}%`;

const ART = 'if10';
const deckId = (screen: number) => `native:investing-fundamentals:10:s${String(screen)}`;

/*
 * THE STAGE (lesson-spec.md section 4, IF4's grid). Sriyan, the careful one, always on the LEFT facing
 * right; Sid, who takes chances, always on the RIGHT facing left; Deon drawn into the driveway behind his
 * folding table. No prop ever overlaps a person or another prop: the motion pin lists 0 deliberate
 * contacts for this lesson.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
const SRIYAN = at(7, 23);
/** Just outside Sriyan's hand (column 13, plus 1), 6 x 4: a held thing never overlaps the hand that holds it. */
const PAYCHECK_AT = at(21, 33);
/** The missing pay: beside his face, a row clear of the paycheck, on the night wall the dashed ring reads against. */
const GONE_AT = at(22, 26);
const SID = at(59, 23);
/** Just outside Sid's hand (column 0, minus 5), 5 x 6. */
const FUND_AT = at(54, 32);
/** Pixel Atlas outdoors, in the plain sky band right of the roof. */
const ATLAS_OUT = at(62, 5);
/*
 * The cases on the driveway, 10 x 9, on the concrete in front of Deon's table (lid row 39). The orchid case
 * keeps its spot in town too, on the square at the foot of the hall's right steps.
 */
const TEAL = at(23, 39);
const GOLD = at(35, 39);
const ORCHID = at(47, 39);
/** Town: tax lands on the hall steps in front of the door; Sid's dividend and up arrow sit over his case, a row clear of its lid. */
const STEP_COIN = at(37, 40);
const DIV_AT = at(53, 34);
const ARROW_AT = at(47, 32);
/** The bench: things stand on its top, so their last row is 35. A case's lid is row 27. */
const B_CASE = at(34, 27);
/** hall-mini or office-mini, 10 x 12, right of the case and left of the lamp (x 67 and right). */
const B_RIGHT = at(62, 24);
/** paycheck-big, 10 x 7, standing on the bench. */
const B_PAY = at(7, 29);
/** A coin taken out stands right of the case; tax that reached the little hall stands at its foot. */
const OUT_AT = at(46, 30);
const HALL_FOOT = at(57, 33);
/** Where a coin taken out appears: clear of the case's top right corner, so it never sweeps across the case. */
const OUT_TOP = at(45, 21);
/** Screen 9: two cases, each with its coin stack (6 x 20 canvas, bottom row 35). */
const R_CASE = at(8, 27);
const R_STACK = at(19, 16);
const G_CASE = at(36, 27);
const G_STACK = at(47, 16);
/** Screen 4: pixel Atlas high on the left of the bench wall, clear of every coin path and of the lamp. */
const ATLAS_IN = at(8, 6);
/** Beat 5: Atlas over the middle case, on the bench wall. */
const ATLAS_BENCH = at(34, 8);

/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const here = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** Already shown as another sprite: one actor that changed, never two actors swapped at one spot. */
const shownAs = (actor: string, sprite: string): StoryCue => ({ actor, do: 'ghost', instant: true, ghostSprite: sprite });
/** A case already filled: the same actor, already crossfaded to its `-full` twin. */
const full = (actor: string, p: ScenePoint): StoryCue[] => [here(actor, p), shownAs(actor, `${actor}-full`)];
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
/** A coin coming out of a case: it appears beside the lid, then drops to the bench, never crossing the case. */
const takenOut = (actor: string, atMs: number): StoryCue[] => [
  { actor, do: 'enter', at: OUT_TOP, atMs, ms: 250 },
  { actor, do: 'slide', at: OUT_AT, atMs: atMs + 300, ms: 450 },
];
/** The tax on a coin taken out: a small piece hops from beside it to the little hall's foot. */
const taxOnOut = (atMs: number): StoryCue => ({ actor: 'coin-tax', do: 'enter', from: at(53, 28), at: HALL_FOOT, atMs, ms: 500 });

/* ── Screen 1: the story, then the account and what grows ────────────────────────────────────── */
// investor.gov "Investment Accounts" (different kinds with different rules; more than one); investor.gov
// "IRAs" (the vendor provides the investment options: the account is not the investment); IRS qualified plan
// requirements (age 21 and a year: why "Years from now"); investor.gov "First Job" (50 cents for every
// dollar). The story and its $1 are made up: the "Example story" pill shows on every beat.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Sriyan's first paycheck",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Sriyan's first paycheck",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway',
            // A person with a problem before any word: screen 2 answers where the pay went.
            caption: 'Years from now, Sriyan gets his first paycheck from a full-time job. Part of his pay is missing!',
            a11y: 'Sriyan walks up the Moon Tees driveway with his first paycheck. A dashed coin shows the pay that is missing. Sid waits with his fund. Atlas blinks.',
            // The paycheck rides Sriyan's walk clock (paycheck-walk) from the same offset, so it stays in his hand.
            cast: [
              here('atlas', ATLAS_OUT),
              here('sid', SID),
              here('fund', FUND_AT),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(-14, 23), at: SRIYAN, ms: 900 },
              { actor: 'paycheck', do: 'enter', walk: true, from: at(0, 33), at: PAYCHECK_AT, ms: 900 },
              { actor: 'coin-gone', do: 'enter', at: GONE_AT, atMs: 1200, ms: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1600 },
            ],
          },
          {
            frame: 'driveway',
            // investor.gov "First Job": "50 cents for every dollar you save". "Put away" is the learner's own verb.
            caption: 'His job makes an offer: for every $1 he puts away for retirement, it adds 50 cents.',
            a11y: "A teal case appears at Sriyan's feet. A coin drops into it from his paycheck, then a smaller coin from his job. Atlas hops.",
            // Each coin stops just above the lid and fades there, so it never overlaps the case; the case then
            // crossfades to its full twin (one actor, never two swapped at one spot).
            cast: [
              here('atlas', ATLAS_OUT),
              here('sid', SID),
              here('fund', FUND_AT),
              here('sriyan', SRIYAN),
              here('paycheck', PAYCHECK_AT),
              { actor: 'case-teal', do: 'stamp', at: TEAL, atMs: 200 },
              { actor: 'coin-pay', do: 'enter', from: at(27, 31), at: at(27, 35), atMs: 900, ms: 450 },
              { actor: 'coin-pay', do: 'exit', atMs: 1400 },
              { actor: 'case-teal', do: 'ghost', ghostSprite: 'case-teal-full', atMs: 1400 },
              { actor: 'coin-job', do: 'enter', from: at(29, 32), at: at(29, 36), atMs: 1800, ms: 400 },
              { actor: 'coin-job', do: 'exit', atMs: 2250 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 2300 },
            ],
          },
          {
            frame: 'driveway',
            // IF6's own words: Sid bought PIECES of a fund (its striped card, if6-props fpSid), not a whole fund.
            caption: 'Sid owns pieces of a fund that holds many companies. He keeps them in a regular investing account.',
            a11y: "A purple case appears at Sid's feet. Sid slips his striped fund card into it, and the card shows through the glass.",
            cast: [
              here('atlas', ATLAS_OUT),
              here('sriyan', SRIYAN),
              here('paycheck', PAYCHECK_AT),
              ...full('case-teal', TEAL),
              here('sid', SID),
              here('fund', FUND_AT),
              { actor: 'case-orchid', do: 'stamp', at: ORCHID, atMs: 0 },
              { actor: 'fund', do: 'slide', at: at(50, 33), atMs: 800, ms: 500 },
              { actor: 'fund', do: 'exit', atMs: 1350 },
              { actor: 'case-orchid', do: 'ghost', ghostSprite: 'case-orchid-full', atMs: 1350 },
            ],
          },
          {
            frame: 'driveway',
            // Lesson 8's plan (the same amount on a schedule), recalled in a line, not re-taught.
            caption: 'Deon has an account just for retirement. Every Friday, the same amount of his pay goes in.',
            a11y: "A gold case appears in front of Deon's table. A coin from Deon's hand drops into it, and a fund shows inside.",
            // Deon is frame art: his money starts on his hand at (34, 33).
            cast: [
              here('atlas', ATLAS_OUT),
              here('sriyan', SRIYAN),
              here('paycheck', PAYCHECK_AT),
              ...full('case-teal', TEAL),
              here('sid', SID),
              ...full('case-orchid', ORCHID),
              { actor: 'case-gold', do: 'stamp', at: GOLD, atMs: 0 },
              { actor: 'coin-earn', do: 'enter', from: at(34, 33), at: at(38, 35), atMs: 800, ms: 500 },
              { actor: 'coin-earn', do: 'exit', atMs: 1350 },
              { actor: 'case-gold', do: 'ghost', ghostSprite: 'case-gold-full', atMs: 1350 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1800 },
            ],
          },
          {
            frame: 'bench',
            // Pre-training: "account" is named and shown as a box before any kind of account is taught.
            caption: 'Atlas lines them up. All three are accounts: boxes that hold investments. Each kind has its own rules.',
            a11y: "On Deon's workbench, Atlas sets out the three cases, teal, gold and purple, each with a fund inside, then does a happy hop.",
            // Signalling: each friend's colour is his account's colour for the rest of the lesson.
            labels: [lbl('teal', "Sriyan's", at(8, 46), 'ink'), lbl('gold', "Deon's", at(33, 46), 'ink'), lbl('orchid', "Sid's", at(57, 46), 'ink')],
            cast: [
              here('atlas', ATLAS_BENCH),
              { actor: 'case-teal-full', do: 'stamp', at: at(12, 27), atMs: 0 },
              { actor: 'case-gold-full', do: 'stamp', at: at(35, 27), atMs: 400 },
              { actor: 'case-orchid-full', do: 'stamp', at: at(58, 27), atMs: 800 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 1500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Account',
      // investor.gov "Investment Accounts". Lesson 1's stocks and bonds and lesson 6's funds go inside.
      plain: 'Where your investments are kept, like a box. Stocks, bonds or funds go inside. You can have more than one.',
      // Not "Sriyan's came with his job. Deon's is for retirement.": that set the job against retirement, though
      // beat 2 says Sriyan's is for retirement too (fix round). It also sets up screen 4's two kinds.
      scene: { archetype: 'rulebook', accent: 'green', explain: "Sriyan's came with his job, and Deon opened his. Both are for retirement. Sid's is a regular one.", story: { artKey: ART, still: 'cases' } },
    },
    {
      kind: 'idea',
      // The misconception "a Roth IRA (or a 401(k)) is an investment", shown false here, tested in challenge 1.
      title: "The box isn't the investment",
      body: 'What grows or shrinks is the fund inside. The account just holds it, with its own rules.',
      scene: { archetype: 'swing', accent: 'green', explain: 'A fund inside can go up or down in worth. The account around it does not change that.', story: { artKey: ART, still: 'inside' } },
    },
  ],
};

/* ── Screen 2: where his pay went (tax), and the regular (taxable) account ───────────────────── */
// IRS Understanding Taxes (taxes pay the government's bills); IRS "Tax withholding" (taken out of each
// paycheck); IRS Topic 403 (interest taxed the year it is available) and 404 (dividends, funds pay them, and
// a fund's other payouts are taxed the year paid); IRS Topic 409 (a gain on what you own is figured when you sell); investor.gov "Brokerage Accounts"; SEC "Saving and
// Investing" ("a taxable account"). No amounts on purpose: tax rates belong to IF18.
const townCast = (): StoryCue[] => [here('sriyan', SRIYAN), here('paycheck', PAYCHECK_AT), here('sid', SID), ...full('case-orchid', ORCHID)];
const TAX_LABEL = lbl('hall', 'Tax', at(32, 46), 'ink');
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Tax',
  title: 'Where his pay went',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Where tax comes in',
        artKey: ART,
        footer: "Source: the IRS, the US government's tax agency.",
        states: [
          {
            chip: 'Paycheck',
            frame: 'town',
            // The story's mystery answered first, so "tax" arrives as the answer to a question already held.
            caption: 'The missing pay went to the government. With a job, part of each paycheck is taken out for tax.',
            a11y: "Sriyan holds his paycheck in front of the town hall. A small coin leaves it and lands on the hall's steps.",
            labels: [TAX_LABEL],
            cast: [...townCast(), { actor: 'coin-tax', do: 'enter', from: at(27, 33), at: STEP_COIN, ms: 700 }],
          },
          {
            chip: 'Dividends',
            frame: 'town',
            // "Dividends", not "Earnings": earnings also means pay, which the chip before was about. Lesson 4 taught a
            // dividend as cash a COMPANY pays and lesson 6 never said a fund pays one, so the caption says where a
            // fund's dividends come from. "Payouts, like" leaves room for a fund's other payouts (IRS Topic 404:
            // capital gain distributions, taxed the year paid, the term kept off screen for IF18). "Can be": a
            // small or low-income payout may owe $0 (Topic 409's 0% rate), so nothing says tax is owed (fix round).
            caption: "Interest can be taxed too, the year you get it. So can a fund's payouts, like dividends from its companies.",
            a11y: "A dividend coin pops up over Sid's purple case. A smaller piece of it splits off and lands on the town hall's steps.",
            labels: [TAX_LABEL],
            // The dividend fades in where it rests (it rose out of the lid before); its tax starts high, at
            // (49, 32), so it never clips the case's corner on the way to the steps.
            cast: [
              ...townCast(),
              { actor: 'coin-div', do: 'enter', at: DIV_AT, atMs: 200, ms: 300 },
              { actor: 'coin-tax', do: 'enter', from: at(49, 32), at: STEP_COIN, atMs: 750, ms: 600 },
            ],
          },
          {
            chip: 'Worth more',
            frame: 'town',
            // The misconception "all growth is taxed every year", shown false before screen 3 tests it. Lesson
            // 4's "it only turns into cash if he sells", in tax's terms. Narrowed to the PIECES he holds: a fund
            // that sells its own holdings at a gain pays that out, and the payout is taxed the year paid (Topic 404).
            caption: "But if his fund pieces just grow in worth, that rise isn't taxed yet. It's taxed only when he sells.",
            a11y: "A green up arrow appears over Sid's purple case and the case glints: his fund is worth more. Nothing goes to the town hall.",
            labels: [lbl('hall', 'No tax yet', at(14, 46), 'ink')],
            cast: [...townCast(), { actor: 'arrow-up', do: 'stamp', at: ARROW_AT, atMs: 200 }, { actor: 'glint', do: 'play', at: at(50, 41), atMs: 800 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Tax',
      // IRS Understanding Taxes: "The money that the federal government uses to pay its bills comes mostly from taxes."
      plain: 'Money people pay the government. It helps pay for things like roads and schools.',
      scene: { archetype: 'fee', accent: 'green', explain: 'With a job, part of each paycheck is taken out for tax.', story: { artKey: ART, still: 'tax' } },
    },
    {
      kind: 'term',
      term: 'Taxable account',
      // SEC "Saving and Investing" says "taxable account"; investor.gov "Brokerage Accounts" says what it holds.
      // No "tax break" here: that idea arrives on screen 4, with a picture.
      plain: 'Another name for a regular investing account. What it earns can be taxed yearly. Money can come out any time.',
      scene: { archetype: 'liquidity', accent: 'green', explain: "You can buy and sell stocks, bonds and funds in it. Sid's fund is in one.", story: { artKey: ART, still: 'regular' } },
    },
  ],
};

/* ── Screen 3: quick check, what is taxed this year ──────────────────────────────────────────── */
// IRS Topics 404 and 409. Discrimination right after the toggle: "Both of them" is the misconception and
// "The growth" its reversal.
const s3: NativeChoiceStep = {
  type: 'microCheck',
  question: "This year, Sid's fund pays him a dividend and his pieces also grow in worth. He doesn't sell. What can be taxed this year?",
  options: ['The dividend', 'The growth', 'Both of them', 'Neither'],
  correct: 0,
  explanationCorrect: "Right. A dividend can be taxed the year he gets it. The rise in worth isn't taxed until he sells.",
  explanationWrong: "Only the dividend. It can be taxed the year he gets it, but a rise in worth isn't taxed until he sells.",
  explainWhenRight: true,
  // Both things the question names are drawn, side by side; nothing goes to the hall and no label hints
  // which one is taxed.
  scene: {
    artKey: ART,
    frame: 'town',
    a11y: 'Sid in front of the town hall, his purple case at his feet. A dividend coin and a green up arrow sit over the case.',
    cast: [here('sid', SID), here('case-orchid-full', ORCHID), here('coin-div', DIV_AT), here('arrow-up', ARROW_AT)],
  },
};

/* ── Screen 4: retirement accounts, a tax break with rules ───────────────────────────────────── */
// investor.gov "Tax-Advantaged Accounts" (special tax benefits); investor.gov glossary "401(k) Plan" (not
// taxed until withdrawn); investor.gov "Retirement Savings" (through an employer, or opened by you); IRS
// early distributions (59 and a half, the additional 10%, exceptions); IRS IRA limits and IR-2025-111
// (yearly limits). "Even when you sell" because IF21 recalls it from the other side: selling at a gain
// outside a retirement account can bring tax.
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Retirement',
  title: 'Accounts for retirement',
  cards: [
    {
      kind: 'idea',
      // Lessons 2, 5 and 7 used "retire" without saying what it is; it is said once here, before a card uses it.
      title: 'Saving for retirement',
      body: 'Retirement means the years after you stop working for good. Some accounts are just for it.',
      scene: { archetype: 'patience', accent: 'green', explain: "Lesson 2 called this a long time horizon: money you won't touch until you retire.", story: { artKey: ART, still: 'later' } },
    },
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The deal',
        artKey: ART,
        footer: 'Rules from the IRS, the US tax agency. A few exceptions exist.',
        states: [
          {
            chip: 'Tax break',
            frame: 'bench',
            caption: "Inside a retirement account, what it earns isn't taxed each year, even when you sell. More stays in to grow.",
            a11y: 'A teal case on the bench beside a little town hall. A coin drops into the case and it glints. Nothing goes to the hall. Atlas hops.',
            labels: [lbl('note', 'No yearly tax', at(25, 46), 'accent')],
            cast: [
              here('atlas', ATLAS_IN),
              here('case-teal-full', B_CASE),
              here('hall-mini', B_RIGHT),
              { actor: 'coin-earn', do: 'enter', from: at(37, 17), at: at(37, 22), ms: 500 },
              { actor: 'coin-earn', do: 'exit', atMs: 600 },
              { actor: 'glint', do: 'play', at: at(36, 29), atMs: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1100 },
            ],
          },
          {
            chip: 'Yearly limit',
            frame: 'bench',
            // Contrasted with the regular account the learner just met, which has none of these rules.
            caption: "But there's a limit on how much you can put in each year. A regular account has no limit.",
            a11y: 'Two coins slide into the teal case. A third stops on the bench beside it and turns grey: it is over the limit for the year. Atlas blinks.',
            labels: [lbl('note', 'Yearly limit', at(14, 46), 'warn')],
            // Two coins on one path are spaced so the first has faded before the second gets close. The third
            // greys as the same actor, never a grey coin swapped in on top of it.
            cast: [
              here('atlas', ATLAS_IN),
              here('case-teal-full', B_CASE),
              here('hall-mini', B_RIGHT),
              { actor: 'coin-a1', do: 'enter', from: at(10, 22), at: at(37, 22), ms: 600 },
              { actor: 'coin-a1', do: 'exit', atMs: 600 },
              { actor: 'coin-a2', do: 'enter', from: at(10, 22), at: at(37, 22), atMs: 850, ms: 500 },
              { actor: 'coin-a2', do: 'exit', atMs: 1400 },
              { actor: 'coin-over', do: 'enter', from: at(10, 32), at: at(26, 32), atMs: 1450, ms: 400 },
              { actor: 'coin-over', do: 'ghost', ghostSprite: 'coin-s-ghost', atMs: 1900 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1950 },
            ],
          },
          {
            chip: 'Taking it early',
            frame: 'bench',
            // IRS: before 59 and a half, "an additional 10% early withdrawal tax unless an exception applies"
            // ("usually", and the footer's "A few exceptions exist").
            caption: `Take money out before age 59 and a half, and you usually pay an extra ${pct(EARLY_EXTRA_PCT)} tax.`,
            a11y: 'A coin comes back out of the teal case and stops beside it. A small piece of it goes to the little town hall. Atlas blinks.',
            labels: [lbl('note', 'Extra tax', at(47, 46), 'warn')],
            cast: [here('atlas', ATLAS_IN), here('case-teal-full', B_CASE), here('hall-mini', B_RIGHT), ...takenOut('coin-out', 0), taxOnOut(900), { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1450 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Retirement account',
      plain: 'An account just for retirement. It comes with a tax break, plus rules for putting money in and taking it out.',
      scene: { archetype: 'threshold', accent: 'green', explain: "Inside one, what it earns isn't taxed each year.", story: { artKey: ART, still: 'retire' } },
    },
    {
      kind: 'idea',
      // investor.gov "Retirement Savings". Sets up screens 5 and 7, in that order.
      title: 'Two main kinds',
      body: "One you get through a job, like Sriyan's. And one you open yourself, like Deon's.",
      scene: { archetype: 'fork', accent: 'green', explain: 'Next: the one from a job, then the one you open yourself.', story: { artKey: ART, still: 'two' } },
    },
  ],
};

/* ── Screen 5: the 401(k) and the match (the worked example) ──────────────────────────────────── */
// investor.gov "First Job" (the amount from each paycheck, where it is invested, enrolling yourself, 50 cents
// per dollar); investor.gov "401(k) Plans" (target date fund); investor.gov "Employer-Sponsored Plans" (no
// promised payment); IRS "401(k) plans" (employers can contribute); SEC "Saving and Investing" ("free
// money"); IRS "Vesting". $60, $30 and $100 are made up: the footer starts "Example numbers."
const benchJob = (): StoryCue[] => [here('paycheck-big', B_PAY), here('case-teal-full', B_CASE), here('office-mini', B_RIGHT)];
const hisCoin = (actor: string, atMs = 0, y = 19): StoryCue[] => [
  { actor, do: 'enter', from: at(9, y), at: at(36, y), atMs, ms: 700 },
  { actor, do: 'exit', atMs: atMs + 800 },
];
const jobCoin = (atMs: number): StoryCue[] => [
  { actor: 'coin-match', do: 'enter', from: at(65, 19), at: at(37, 22), atMs, ms: 700 },
  { actor: 'coin-match', do: 'exit', atMs: atMs + 800 },
];
const HIS_LABEL = lbl('his', `His ${usd(HIS)}`, at(6, 46), 'accent');
const JOB_LABEL = lbl('job', `Job's ${usd(MATCH)}`, at(44, 46), 'ink');
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: '401(k)',
  title: "Sriyan's 401(k)",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Each payday',
        artKey: ART,
        footer: 'Example numbers. The SEC, a US government agency, uses this 50 cents example.',
        states: [
          {
            chip: 'Each paycheck',
            frame: 'bench',
            // Lesson 8's "on its own" and lesson 7's target-date fund, recalled in one line each.
            caption: 'Each payday, the amount he picks goes in on its own. It buys funds he picks, often a target-date fund.',
            a11y: "On the bench: Sriyan's paycheck, his teal case and a little office building, his job. A coin hops from the paycheck into the case.",
            labels: [HIS_LABEL],
            cast: [...benchJob(), ...hisCoin('coin-his')],
          },
          {
            chip: 'The match',
            frame: 'bench',
            // The worked example: 50 cents for every $1 on $60 is $30.
            caption: 'Many jobs add money too. His adds 50 cents for every $1 he puts in. This is called a match.',
            a11y: 'A coin hops from the paycheck into the teal case, then a smaller coin comes over from the office: his job adds half as much.',
            labels: [HIS_LABEL, JOB_LABEL],
            cast: [...benchJob(), ...hisCoin('coin-his'), ...jobCoin(1000)],
          },
          {
            chip: 'Up to a limit',
            frame: 'bench',
            // "Adds the same amount" read as "the same amount as him" ($100); the job's PART is what stays put.
            // The misconception "more in, more match forever", shown false.
            caption: "The match stops at a limit. If he puts in more, his job's part stays the same.",
            a11y: 'Two coins hop from the paycheck into the teal case this time, but the office still sends one small coin: the match hit its limit.',
            labels: [lbl('his', `His ${usd(HIS_MORE)}`, at(6, 46), 'accent'), lbl('job', `Job's ${usd(MATCH_MORE)}`, at(44, 46), 'ink'), lbl('cap', 'Match limit', at(41, 13), 'warn')],
            // $100 is two coins flying side by side, one above the other (rows 19 to 24 and 12 to 17), so they never touch.
            cast: [...benchJob(), ...hisCoin('coin-his'), ...hisCoin('coin-his2', 0, 12), ...jobCoin(1000)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: '401(k)',
      // "You may have to sign up yourself": the SEC says usually you enroll yourself (investor.gov First Job);
      // "may" stays true as automatic enrolment spreads to newer plans. "Its worth can go down too" is the
      // misconception that a 401(k) is protected like bank savings (investor.gov Employer-Sponsored Plans).
      plain: 'A retirement account you get through a job. You may have to sign up yourself, and its worth can go down too.',
      scene: { archetype: 'income', accent: 'green', explain: 'Its name comes from a part of the US tax law.', story: { artKey: ART, still: 'paycheck' } },
    },
    {
      kind: 'term',
      term: 'Employer match',
      // "Employer" is in the term's name and was never said, so it is explained here.
      plain: 'Money your employer (the company you work for) adds when you put money into your 401(k), up to a limit.',
      scene: { archetype: 'scale', accent: 'green', explain: 'Not every job offers one.', story: { artKey: ART, still: 'match' } },
    },
    {
      kind: 'idea',
      // The SEC's own phrase, kept as theirs, with the vesting caveat on the same card (IRS "Vesting"), so it
      // never becomes a promise: the match is not "guaranteed" before it vests.
      title: 'The SEC calls it free money',
      body: 'Some jobs make you stay a while before the match is yours. Your own money is always yours.',
      scene: { archetype: 'threshold', accent: 'green', explain: "The job's coin is only an outline here: it isn't his yet.", story: { artKey: ART, still: 'vest' } },
    },
  ],
};

/* ── Screen 6: quick check, the faded match ──────────────────────────────────────────────────── */
// investor.gov "First Job". The worked example faded (CESE; IES Rec. 2): a new amount under the limit.
// Each wrong option is a real slip: a dollar for a dollar ($40), the limit is always what you get ($30),
// his money plus the job's ($70).
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: `Example: what if Sriyan put in ${usd(FADED)} instead? His job adds 50 cents for every $1, up to ${usd(MATCH_CAP)}. How much would it add?`,
  options: [usd(FADED_MATCH), usd(FADED), usd(MATCH_CAP), usd(FADED + MATCH_CAP)],
  correct: 0,
  explanationCorrect: `Right. 50 cents for every $1 is half. Half of ${usd(FADED)} is ${usd(FADED_MATCH)}, which is under the limit.`,
  explanationWrong: `It's ${usd(FADED_MATCH)}. 50 cents for every $1 is half, and half of ${usd(FADED)} is ${usd(FADED_MATCH)}. That's under the ${usd(MATCH_CAP)} limit.`,
  explainWhenRight: true,
  // Screen 5's stage with no labels and no coins: an amount drawn here would answer the question.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: "On the bench: Sriyan's paycheck, his teal 401(k) case and the little office building that stands for his job.",
    cast: benchJob(),
  },
};

/* ── Screen 7: the IRA ───────────────────────────────────────────────────────────────────────── */
// IRS "IRAs" (where to open one); IRS Pub 590-A (compensation is what you earn from working; self-employment
// counts; interest and dividends do not); IRS IRA contribution limits ($7,500 for 2027, or what you earned
// if less; no age limit). "Up to what you earned by working": the IRS rule is a ceiling, not where the
// dollars came from. The one account rule a 13 year old can use.
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'IRA',
  title: "Deon's IRA",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'One you open yourself',
        artKey: ART,
        footer: 'Source: the IRS, the US tax agency, for 2027.',
        states: [
          {
            chip: 'Open one',
            frame: 'driveway',
            caption: 'An IRA is a retirement account you open yourself, at a bank or an investing company. Deon has one.',
            a11y: 'Deon at his Moon Tees table. A gold case, his IRA, appears in front of it and glints. Sid stands on the right.',
            labels: [lbl('name', 'IRA', at(36, 13), 'accent')],
            cast: [here('sid', SID), { actor: 'case-gold-full', do: 'stamp', at: GOLD }, { actor: 'glint', do: 'play', at: at(37, 41), atMs: 800 }],
          },
          {
            chip: 'Earned money',
            frame: 'driveway',
            // Deon's Moon Tees pay is money earned by working (Pub 590-A counts self-employment); Sid's dividend is not.
            caption: "You can put in up to what you earned by working, like Deon's pay. Interest and dividends don't count.",
            a11y: "A coin of Deon's pay drops into his gold case: it counts. At Sid's feet, a dividend coin turns grey: it doesn't count.",
            // Each pill names the person it is about. In the sky band side by side (the spec's first layout),
            // "Not counted" began at x 38, right over Deon's head, and read as Deon's pay not counting (port
            // review, 2026-10-17). "Counts" is centred over Deon (ink x 33 to 46); "Not counted" (27.25px at 4x)
            // fits only from x 47, so it moves to the floor band under Sid's grey coin, clear of the gold case
            // (x 35 to 44) and of Sid's feet (row 43).
            labels: [lbl('name', 'Counts', at(31, 13), 'accent'), lbl('no', 'Not counted', at(47, 46), 'warn')],
            cast: [
              here('sid', SID),
              here('case-gold-full', GOLD),
              { actor: 'coin-earn', do: 'enter', from: at(34, 33), at: at(38, 35), ms: 500 },
              { actor: 'coin-earn', do: 'exit', atMs: 600 },
              // x 51, not the spec's 53: at 53 the coin's right half sat on the garage's grey right post (x 55 to
              // 59), and the grey "not counted" coin vanished into it. At 51 it rests on the dark floor (#2E2739).
              { actor: 'coin-div', do: 'enter', from: at(51, 37), at: at(51, 40), atMs: 800, ms: 300 },
              { actor: 'coin-div', do: 'ghost', ghostSprite: 'coin-s-ghost', atMs: 1300 },
            ],
          },
          {
            chip: 'The limit',
            frame: 'driveway',
            // One dated limit on screen, the IRS's own 2027 figure (the footer says "for 2027"). "No age limit" alone,
            // after chip 1's "you open yourself", taught a 13 year old to open one alone; the adult part (FINRA)
            // is taught here, before statement 3 on screen 14 tests it (fix round).
            caption: "There's a yearly limit, and never more than you earned. No age limit: for a teen, an adult opens it.",
            a11y: "Deon's gold case glints under a label: the 2027 limit is 7,500 dollars a year.",
            labels: [lbl('name', `2027: ${usd(IRA_LIMIT_2027)}`, at(25, 13), 'accent')],
            cast: [here('sid', SID), here('case-gold-full', GOLD), { actor: 'glint', do: 'play', at: at(37, 41), atMs: 200 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'IRA',
      plain: 'A retirement account you open yourself. You can put in up to what you earned by working that year.',
      scene: { archetype: 'target', accent: 'green', explain: 'IRA stands for individual retirement account.', story: { artKey: ART, still: 'ira' } },
    },
  ],
};

/* ── Screen 8: tax now or tax later ──────────────────────────────────────────────────────────── */
// investor.gov "401(k) Plans" (traditional and Roth options: the tax benefit upfront or later); investor.gov
// "IRAs" (traditional: no tax on earnings until withdrawals are taxed; Roth: generally tax-free); IRS "Roth
// IRAs" (qualified distributions are tax-free). "Usually" on traditional keeps it true for people whose
// deduction is limited; "can come out" keeps the Roth true (it is tax-free only if you follow the rules,
// which the Roth IRA term card says). Both chips end on the same picture
// (a coin out beside the case, a tax coin at the hall's foot); the labels and the motion's order carry the
// difference, in the same words in the same order on both chips.
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Two kinds',
  title: 'Tax now or tax later',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Tax now or later',
        artKey: ART,
        footer: 'Many 401(k)s offer both kinds too. Sources: the SEC and the IRS.',
        states: [
          {
            chip: 'Traditional',
            frame: 'bench',
            // "Your pay", tied to screen 2's paycheck: "the tax on the money you put in" read as a fee for putting
            // money in (fix round).
            caption: "Traditional: your pay usually isn't taxed when it goes in. Money is taxed when it comes out.",
            a11y: 'A coin goes into the gold case whole. Later a coin comes out, and a small piece of it goes to the little town hall.',
            labels: [lbl('now', 'No tax now', at(5, 46), 'ink'), lbl('later', 'Taxed later', at(40, 46), 'warn')],
            cast: [
              here('case-gold-full', B_CASE),
              here('hall-mini', B_RIGHT),
              { actor: 'coin-in', do: 'enter', from: at(8, 21), at: at(36, 21), ms: 600 },
              { actor: 'coin-in', do: 'exit', atMs: 650 },
              ...takenOut('coin-out', 950),
              taxOnOut(1800),
            ],
          },
          {
            chip: 'Roth',
            frame: 'bench',
            // The misconception "Roth means no tax at all": the tax is paid, first.
            caption: 'Roth: your pay is taxed before it goes in. In retirement, it and its growth can come out tax-free.',
            a11y: 'Before a coin goes into the gold case, a small piece of it goes to the little town hall. Later a coin comes out whole.',
            labels: [lbl('now', 'Taxed now', at(5, 46), 'warn'), lbl('later', 'No tax later', at(40, 46), 'accent')],
            cast: [
              here('case-gold-full', B_CASE),
              here('hall-mini', B_RIGHT),
              { actor: 'coin-in', do: 'enter', from: at(8, 21), at: at(18, 21), ms: 400 },
              // The tax splits off first and flies over the case (rows 17 to 19, the lid is row 27) to the hall.
              { actor: 'coin-tax', do: 'enter', at: at(25, 17), atMs: 450, ms: 150 },
              { actor: 'coin-tax', do: 'slide', at: at(54, 17), atMs: 650, ms: 500 },
              { actor: 'coin-tax', do: 'slide', at: HALL_FOOT, atMs: 1200, ms: 400 },
              { actor: 'coin-in', do: 'slide', at: at(36, 21), atMs: 1300, ms: 450 },
              { actor: 'coin-in', do: 'exit', atMs: 1800 },
              ...takenOut('coin-out', 2050),
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Roth IRA',
      // Named because IF18 recalls it by name.
      plain: 'An IRA where you pay the tax now. In retirement, it and its growth come out tax-free, if you follow the rules.',
      scene: { archetype: 'sequence', accent: 'green', explain: 'A traditional IRA works the other way: tax later.', story: { artKey: ART, still: 'roth' } },
    },
  ],
};

/* ── Screen 9: why the account matters ───────────────────────────────────────────────────────── */
// SEC "Saving and Investing" (compound interest); IRS Topic 403 (interest taxed the year you get it);
// investor.gov "IRAs" (Roth earnings generally tax-free). Lesson 1's own $100 at 5%, said in the footer, so
// the numbers are familiar. The ledger card cannot draw two accounts side by side, so it is a toggle.
// THE STACKS ARE DRAWN TO SCALE (AGENTS.md: data geometry never implies a total that is not there): each is
// one actor that only grows, by a crossfade, and its height in rows is its label's total over $21.61
// (if10-props.ts STACK_ROW, STACK_H): round(total / STACK_ROW) gives 5 and 5, 8 and 7, 20 and 15. Change a
// number here and those heights must be redrawn.
const NAMES: StoryLabel[] = [lbl('rname', 'Roth IRA', at(6, 46), 'ink'), lbl('gname', 'Regular', at(35, 46), 'ink')];
/** Each stack's total, a pill high on the wall above it. */
const totals = (y: number): StoryLabel[] => [lbl('rtot', cents(roth(y)), at(11, 5), 'accent'), lbl('gtot', cents(regular(y)), at(39, 5), 'ink')];
const whyStage = (r: string | null, g: string | null): StoryCue[] => [
  here('case-gold-full', R_CASE),
  here('stack-r', R_STACK),
  ...(r ? [shownAs('stack-r', r)] : []),
  here('case-orchid-full', G_CASE),
  here('stack-g', G_STACK),
  ...(g ? [shownAs('stack-g', g)] : []),
  here('hall-mini', B_RIGHT),
];
/** A year's tax: a small coin leaves the regular stack's right side and stops at the hall's foot. The last one rests there. */
const taxHop = (actor: string, atMs: number, last: boolean): StoryCue[] => [
  { actor, do: 'enter', from: at(53, 26), at: HALL_FOOT, atMs, ms: 450 },
  ...(last ? [] : [{ actor, do: 'exit', atMs: atMs + 500 } satisfies StoryCue]),
];
const s9: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(9),
  label: 'Why it matters',
  title: 'Why the account matters',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same money, two accounts',
        artKey: ART,
        // Both accounts begin as pay already taxed (investor.gov "IRAs": Roth contributions "are made with
        // after-tax dollars"). Said here because screen 8 just said a Roth's pay is taxed first: without it, the
        // Roth looked like it paid an extra tax up front, and Year 30's "only the yearly tax was different" read
        // false (fix round). Screen 2's footer already cites the IRS for the yearly tax on interest.
        footer: 'Example numbers, like lesson 1. Both start as pay already taxed (IRS).',
        states: [
          {
            chip: 'Year 1',
            frame: 'bench',
            caption: `${usd(START)} earns ${pct(RATE)} interest a year in each account. In the regular one, ${usd(TAX1)} of every ${usd(GAIN1)} earned goes to tax.`,
            a11y: 'A gold Roth IRA case and a purple regular case, each with a short stack of coins. A small coin hops from the regular one to the little town hall.',
            labels: [...totals(1), ...NAMES],
            cast: [...whyStage(null, null), ...taxHop('coin-tax', 300, true)],
          },
          {
            chip: `Year ${String(MID)}`,
            frame: 'bench',
            // Lesson 1's compound growth, the reason: money that leaves stops growing.
            caption: "Each year, tax takes part of the regular account's interest. That money is gone, so it can't grow there.",
            a11y: 'Both stacks grow, the gold one a little faster. One after another, small coins hop from the purple regular stack to the town hall.',
            labels: [...totals(MID), ...NAMES],
            // Three yearly coins on one path, spaced so each has faded before the next gets close.
            cast: [
              ...whyStage(null, null),
              { actor: 'stack-r', do: 'ghost', ghostSprite: 'stack-r10', atMs: 200 },
              { actor: 'stack-g', do: 'ghost', ghostSprite: 'stack-g10', atMs: 200 },
              ...taxHop('coin-tax2', 400, false),
              ...taxHop('coin-tax3', 1200, false),
              ...taxHop('coin-tax', 2000, true),
            ],
          },
          {
            chip: `Year ${String(YEARS)}`,
            frame: 'bench',
            caption: `After ${String(YEARS)} years, the Roth IRA holds more. Same ${usd(START)}, same ${pct(RATE)}: only the yearly tax was different.`,
            a11y: 'After 30 years the gold stack is much taller: 432 dollars and 19 cents in the Roth IRA, 324 dollars and 34 cents in the regular account.',
            labels: [...totals(YEARS), ...NAMES],
            cast: [
              ...whyStage('stack-r10', 'stack-g10'),
              { actor: 'stack-r', do: 'ghost', ghostSprite: 'stack-r30', atMs: 200 },
              { actor: 'stack-g', do: 'ghost', ghostSprite: 'stack-g30', atMs: 200 },
              ...taxHop('coin-tax', 700, true),
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // Not "A fund grows the same in any account": the learner just watched the Roth stack grow taller, and the
      // example was interest, not a fund (fix round). No "5%": this card sits outside the toggle's Example footer.
      body: 'Both earned the same percent. Tax taken out each year is money that stops growing.',
      scene: { archetype: 'leak', accent: 'green', story: { artKey: ART, still: 'why' } },
    },
  ],
};

/* ── Screen 10: vocab (VocabConversation; with 4 terms it asks all 4) ────────────────────────── */
// Four words that cannot be mistaken for each other. "IRA" and "Retirement account" are left out on purpose:
// a Roth IRA is also an IRA and also a retirement account, so they would make two right answers.
// No definition or ask holds a term word (taxable, account, 401(k), employer, match, roth, ira): the
// native-lesson-pin keyword rule. Asks are NEW people (Mia, Leo, Ana) with no numbers, never the story's own
// lines, so the quiz tests the idea, not matching a phrase (research: retrieval).
const s10: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Taxable account',
      definition: 'Where you invest with no tax break. What it earns can be taxed each year, and money can come out any time.',
      example: "Example: Sid's fund is in one, so its dividends can be taxed the year he gets them.",
      sentence: 'People also call it a regular investing account.',
      // Not "sell her fund any time" (true in an IRA too, screen 4) or "taxed" (it matches "Taxable", which the
      // keyword rule's prefix match misses). Mia's tax is her stated situation, not a rule (fix round).
      ask: "Which word fits? Mia can take her money out any time. Each year, part of her fund's dividends goes to the government.",
    },
    {
      term: '401(k)',
      definition: 'Where part of each paycheck is invested for retirement, through your job. Its worth can go down too.',
      example: "Example: part of every paycheck from Sriyan's job goes into his.",
      sentence: 'You get it through a job, and you may have to sign up yourself.',
      ask: "Which word fits? Leo's new job puts part of every paycheck into funds he picks, for when he retires.",
    },
    {
      term: 'Employer match',
      definition: 'Money your job adds when you invest part of your pay for retirement, up to a limit.',
      example: `Example: Sriyan put in ${usd(HIS)}, and his job added ${usd(MATCH)}.`,
      sentence: "It stops at a limit, and some jobs make you stay a while before it's yours.",
      // Not "for each $1 ... 50 cents more": that also described a 401(k) (two answers) and had an untagged number.
      ask: "Which word fits? The extra money Leo's job adds when he saves part of his pay for retirement.",
    },
    {
      term: 'Roth IRA',
      definition: 'Where you invest for retirement on your own, after paying the tax. Later, it and its growth come out tax-free if you follow the rules.',
      // Screen 9's own numbers, not Ana again: an example that said the ask's words made the ask a phrase match.
      example: `Example: the Roth IRA's ${usd(START)} grew to ${cents(roth(YEARS))} in ${String(YEARS)} years, with no yearly tax.`,
      sentence: 'You pay the tax first. Then, if you follow the rules, it comes out tax-free.',
      ask: 'Which word fits? Ana invests for retirement on her own. She pays the tax first, so later it all comes out tax-free.',
    },
  ],
};

/* ── Practice (screens 11 to 14) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each explanation reads as the reason
// either way; `explainWhenRight` offers it behind Why? after a right answer too.

// Screens 2, 4 and 7: the same dividend in two boxes. The box decides the tax, not the money. "Both" is the
// misconception that every dividend is taxed every year; "Only Deon" reverses it.
const s11: NativeChoiceStep = {
  type: 'quiz',
  // "Whose dividend can be taxed", not "Who owes tax": a small dividend, or a low income, may owe $0 (IRS
  // Topics 404 and 409: qualified dividends at capital gain rates, 0% below a threshold), fix round.
  question: "Sid's fund is in a regular account. Deon's is in his IRA. Both funds pay a dividend. Whose dividend can be taxed this year?",
  options: ['Only Sid', 'Only Deon', 'Both of them', 'Neither'],
  correct: 0,
  explanation: "A regular account's dividends can be taxed the year you get them. Inside a retirement account like an IRA, they aren't taxed each year.",
  explainWhenRight: true,
  // Both cases with a dividend over each and nothing at any hall: the picture poses the question, not the answer.
  scene: {
    artKey: ART,
    frame: 'driveway',
    a11y: "At Moon Tees, Deon's gold case and Sid's purple case stand side by side, a small dividend coin over each one. Sid waits on the right.",
    cast: [here('sid', SID), here('case-gold-full', GOLD), here('case-orchid-full', ORCHID), here('coin-d1', at(38, 34)), here('coin-d2', at(50, 34))],
  },
};
// Screen 7's rule on new numbers (IRS Pub 590-A; the 2027 limit). Each wrong option is a real slip: $2,050
// counts the dividend, $7,500 forgets the earned-money ceiling, $50 counts only the dividend.
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: in 2027, Sid earns ${usd(SID_PAY)} working at Moon Tees and gets ${usd(SID_DIV)} in dividends. What's the most he can put in an IRA?`,
  options: [usd(SID_PAY), usd(SID_PAY + SID_DIV), usd(IRA_LIMIT_2027), usd(SID_DIV)],
  correct: 0,
  explanation: `Only money earned by working counts, so ${usd(SID_PAY)}. Dividends don't count, and he can't put in more than he earned.`,
  explainWhenRight: true,
  // Sid working, the half of the question the learner already has; his shirt rests just outside his hand.
  scene: {
    artKey: ART,
    frame: 'driveway',
    a11y: "Sid helps out at Moon Tees, holding up a new shirt beside Deon's table.",
    cast: [here('sid', SID), here('tee', at(51, 33))],
  },
};
// Screen 9, a deep explanatory question (IES Rec. 7). Short options make a 2x2 grid, so the picture keeps its
// full size. The correct option names screen 9's one difference, the yearly tax, and is not the unique longest
// (option 2 is longer). Each wrong option is a real belief: a Roth earns a higher rate; a Roth cannot go down;
// more money went in.
const s13: NativeChoiceStep = {
  type: 'quiz',
  question: `In the example, ${usd(START)} earned ${pct(RATE)} a year in both accounts. Why did the Roth IRA end up with more?`,
  options: ['No yearly tax', 'Higher percent', "Can't go down", 'More money in'],
  correct: 0,
  explanation: `Both earned ${pct(RATE)}. In the regular account, tax took part of each year's gain, and that money stopped growing.`,
  explainWhenRight: true,
  // No stacks and no totals: the question gives the result and asks for the reason.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: 'On the bench, the gold Roth IRA case and the purple regular case stand side by side, next to the little town hall.',
    cast: [here('case-gold-full', R_CASE), here('case-orchid-full', G_CASE), here('hall-mini', B_RIGHT)],
  },
};
// Screens 4, 5, 7 and 8: four myths, two true and two false, each with its reason.
const s14: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The Account card's own picture: the three friends' cases, the lesson's first image of what it is about.
  scene: { artKey: ART, frame: 'cases', a11y: "The three friends' cases in a row on Deon's workbench: teal, gold and purple, each with a fund inside." },
  statements: [
    // investor.gov "Employer-Sponsored Plans": no promised payment; funds can go down (lesson 1).
    { s: "A 401(k) can't lose money, because it's for retirement.", a: false, explanation: 'A 401(k) is worth what its funds are worth, and funds can go down.' },
    // IRS early distributions: the additional 10% "unless an exception applies".
    {
      s: `Money can come out of a retirement account before age 59 and a half, but you usually pay an extra ${pct(EARLY_EXTRA_PCT)} tax.`,
      a: true,
      explanation: 'It can come out early. The extra tax is the catch, and a few exceptions exist.',
    },
    // IRS IRA limits ("no age limit"); FINRA "Ways to Invest for Children": "If a child has earned income, a
    // designated adult can open a custodial IRA on their behalf." Was "You have to be an adult to put money in
    // an IRA" (false), but for a teen an adult opens it and puts the money in, so true was defensible. A teen
    // owns that IRA, so "Only adults can have one" is false and nothing else; screen 7 teaches the adult part first.
    { s: 'Only adults can have an IRA.', a: false, explanation: "There's no age limit. A teen who earned money working can have one, and an adult opens it for them." },
    // investor.gov "IRAs" and IRS "Roth IRAs".
    { s: 'With a Roth IRA, you pay the tax before the money goes in.', a: true, explanation: 'Then in retirement, the money and its growth can come out tax-free, if you follow the rules.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF11 to IF14 warmup recall ──── */
// Self-contained (no story names: later warmups recall them out of context). Each is a situation, not a
// definition; the correct option is never the unique longest; every made-up number is tagged "Example:".
const challenge: ChallengeQuestion[] = [
  {
    // Screen 1's idea, and the misconception that a Roth IRA is an investment.
    question: 'Which of these is an account, not an investment?',
    options: ['A Roth IRA', "A company's stock", "A city's bond", 'A fund'],
    correct: 0,
    explanation: 'A Roth IRA is an account. It holds investments like stocks, bonds and funds, and those are what go up or down.',
  },
  {
    // Screen 5's limit on new numbers: half of $150 is $75, over the $50 limit.
    question: `Example: a job adds 50 cents for every $1 you put in, up to ${usd(C2_CAP)} a paycheck. You put in ${usd(C2_IN)}. How much does the job add?`,
    options: [usd(C2_CAP), usd(C2_IN * MATCH_RATE), usd(C2_IN), usd(C2_IN - C2_CAP)],
    correct: 0,
    explanation: `Half of ${usd(C2_IN)} is ${usd(C2_IN * MATCH_RATE)}, but the match stops at its limit. So the job adds ${usd(C2_CAP)}.`,
  },
  {
    // Not "Who is allowed to open one": a Roth IRA closes above an income limit (IR-2025-111), so that wrong
    // option was defensible. One yearly limit covers both kinds (IRS IRA limits), so this one is plainly false
    // and recalls screen 7. The right option is still not the unique longest.
    question: "What's the main difference between a traditional IRA and a Roth IRA?",
    options: ['When you pay the tax', 'Whether it has a yearly limit', 'What you can invest in', 'Whether it can lose money'],
    correct: 0,
    explanation: 'Traditional: usually no tax now, and tax when you take money out. Roth: tax now, and tax-free in retirement if you follow the rules.',
  },
  {
    // Screen 9's why, said for interest (IRS Topic 403) so it stays true.
    question: 'Two accounts start with the same money and earn the same interest. Only one pays tax on it each year. Which holds more later?',
    options: ['The one with no yearly tax', 'The one taxed every year', 'They hold the same', 'It depends on which is older'],
    correct: 0,
    explanation: 'Tax taken out each year is money that stops growing, so the account with no yearly tax ends up with more.',
  },
  {
    // Warmup recall pool only: screen 2's "Worth more" (IRS Topic 409), narrowed to the pieces you own (a fund's
    // own payouts are taxed the year paid, Topic 404).
    question: 'In a regular (taxable) account, the pieces of a fund you own rise in worth. When is that rise taxed?',
    options: ['When you sell them', 'Every year it rises', "Never, it's tax-free", 'Only after age 59 and a half'],
    correct: 0,
    explanation: 'A rise in worth is taxed only when you sell. Interest, dividends and other payouts can be taxed the year you get them.',
  },
];

/*
 * Every figure the lesson may show (native-lesson-pin refuses any other). Real ones carry the page that states
 * them; examples appear only on screens tagged as examples (the story pill, a footer starting "Example", a
 * question starting "Example:", or "In the example").
 */
export const figures: NativeFigures = {
  real: [
    { figure: usd(IRA_LIMIT_2027), source: 'https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500' },
    { figure: pct(EARLY_EXTRA_PCT), source: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-tax-on-early-distributions' },
  ],
  examples: [
    '$1', // the SEC's 50 cents for every $1: story beat 2, screens 5 and 6, challenge 2
    usd(HIS), usd(MATCH), usd(HIS_MORE), // screen 5: $60 in, $30 added; $100 in, still $30
    usd(FADED), usd(FADED_MATCH), usd(FADED + MATCH_CAP), // screen 6: $40, $20 and the wrong total $70
    usd(START), pct(RATE), usd(GAIN1), usd(TAX1), // screens 9 and 13: lesson 1's $100 at 5%, $1 of each $5
    cents(roth(1)), cents(regular(1)), cents(roth(MID)), cents(regular(MID)), cents(roth(YEARS)), cents(regular(YEARS)), // screen 9 labels
    usd(SID_PAY), usd(SID_DIV), usd(SID_PAY + SID_DIV), // screen 12
    usd(C2_CAP), usd(C2_IN), usd(C2_IN * MATCH_RATE), usd(C2_IN - C2_CAP), // challenge 2
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:10',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'c8b5af67', title: 'Free Money From Your Job', reviewedAt: '2026-12-23' },
  num: 10,
  title: 'Free Money From Your Job',
  // 50, the source lesson's xp, so the part shares and "Collect +50 XP" do not move.
  xp: 50,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14],
  challenge,
};

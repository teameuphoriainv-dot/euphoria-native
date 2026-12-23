/**
 * Investing Fundamentals lesson 18, "Tax-Efficient Investing", rewritten for the phone as a SHORT lesson ("Sid
 * sells his piece"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach
 * vocab in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections
 * while changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and
 * such are buns compared to the story lessons." For the whole course (2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is
 * rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 17 and plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money
 * (3.3); no em or en dashes (section 4). Build spec: scratchpad short/if18/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON WHAT CAME BEFORE. It opens on Elm Street lit again, where lessons 16 and 17 left it, with
 * Sid's piece of Moon Tees worth more now ("Worth $400", lesson 17's own label) than the $300 he paid in lesson
 * 4, back when Moon Tees was in Deon's garage. Lesson 10 said a rise is taxed only when you sell, and drew tax
 * as a coin landing on the town hall's steps; the story recalls that in one line and one picture, then Sid
 * sells. The lesson's question is lesson 10's next one: how much of the gain is taxed? Two things change it,
 * one screen each: how long he owned it (more than a year gets a lower rate) and a loss he sold (it cancels
 * the same amount of gain). Sid has owned his piece since the garage days, so the first toggle's second state
 * is what happened to him.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 19's footer recalls "Lesson 18 called
 * selling for less than you paid a capital loss" (screen 3's "Sold" state says it in those words) and that a
 * loss counts when you sell (the same toggle). Lesson 22 narrows "loss" to a company's year because this
 * lesson used it for selling for less than you paid. Lesson 10 left the word "capital gain" for this lesson
 * (story beat 3), and its Roth IRA and "regular (taxable) account" are recalled in the takeaway's tap line.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - IRS Topic 409, "Capital gains and losses" (last reviewed 2026-09-24, fetched 2026-10-21): "You have a
 *    capital gain if you sell the asset for more than your adjusted basis. You have a capital loss if you sell
 *    the asset for less than your adjusted basis"; "if you hold the asset for more than one year before you
 *    dispose of it, your capital gain or loss is long-term. If you hold it one year or less, your capital gain
 *    or loss is short-term"; "Net short-term capital gains are subject to taxation as ordinary income at
 *    graduated tax rates"; for 2025 a 0% rate up to $48,350 of taxable income (single), 15% above it up to
 *    $533,400, 20% above that; "the tax rate on most net capital gain is no higher than 15% for most
 *    individuals". https://www.irs.gov/taxtopics/tc409
 *  - IRS, "Federal income tax rates and brackets" (last reviewed 2026-07-27, fetched 2026-10-21): the rates
 *    10%, 12%, 22%, 24%, 32%, 35% and 37%, paid "in layers called tax brackets"; for 2025, single, 22% from
 *    $48,476 to $103,350 of taxable income. So someone whose pay is taxed at 22% pays 15% on a long-term gain
 *    (above the $48,350 0% line, below $533,400): the toggle's pair is a real pair.
 *    https://www.irs.gov/filing/federal-income-tax-rates-and-brackets
 *  - IRS Publication 550 (2025, last reviewed 2026-04-30): short-term and long-term gains and losses are each
 *    combined, then "To figure your total net gain or loss, combine your net short-term capital gain or loss
 *    ... with your net long-term capital gain or loss" (a loss cancels the same amount of gain); "The rules in
 *    this publication do not apply to investments held in individual retirement arrangements (IRAs)".
 *    https://www.irs.gov/publications/p550
 *  - SEC investor.gov, "Individual Retirement Accounts (IRAs)" (fetched 2026-10-21): traditional, "You pay no
 *    taxes on IRA earnings until retirement"; Roth, "Income earned on the account, from interest, dividends or
 *    capital gains, and withdrawals are generally tax-free". And the glossary, "401(k) Plan": "These
 *    contributions and any earnings from the 401(k) investments are not taxed until they are withdrawn".
 *    Lesson 10's sources, recalled in the takeaway's tap line ("selling isn't taxed this way").
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-accounts/tax-advantaged-accounts/retirement-savings/individual-retirement-accounts-iras
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/401k-plan
 *  - Recalled, not re-sourced: lesson 4's $300 piece of Moon Tees and Deon's garage (if4.ts), lesson 10's "that
 *    rise isn't taxed yet. It's taxed only when he sells", its "No tax yet" label, tax on the hall steps and
 *    "part of each paycheck is taken out for tax" (if10.ts), lesson 16's Elm Street lit again (if16.ts),
 *    lesson 17's "Worth $400" (if17.ts), lesson 6's fund pieces (if6.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5 quizzing); Fyfe et
 *    al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): Topic 409's exceptions above 20% (collectibles such as coins
 * or art, small business stock, some real estate: none is a stock or fund) and the separate net investment
 * income tax on high incomes; the hook's "$4.3M vs $5.0M" and "0.5 to 1.5% a year", the
 * Wealthfront 1.8% challenge (vendor claims, no primary source); the bracket table and "ordinary income"; the
 * $3,000 yearly limit on extra losses and carrying them forward; the wash sale rule (a second rule on top of
 * selling a loss: buying the same investment back within 30 days); asset location, bond interest and
 * qualified dividends; Roth versus traditional choices and every "what's the tax-smart move?" scenario (3.3);
 * Peter Thiel's Roth IRA and real fund tickers; the words short-term, long-term, tax-loss harvesting, wash
 * sale, asset location and basis (no question needs them, and the owner asked for no vocab).
 *
 * ONE WORD PER IDEA: "piece" (lessons 4 and 17) and "fund pieces" (lessons 6, 10 and 16), "share" only in the
 * challenge (lesson 6: the same thing); "sell" and "sold"; "gain" (lesson 1) named "capital gain" once, and
 * "capital loss" once, each in the sentence lesson 19 and lesson 10 expect; "taxed like pay" (lesson 10's
 * paycheck tax); "rate" for the percent taxed; "within a year" and "more than a year" (never short-term or
 * long-term); "cancels" for a loss taking away the same amount of gain.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Every picture reuses IF16's,
 * IF10's and IF4's frames (if18-story.ts), so those art modules must stay where they are whenever IF18 is
 * registered.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if18-story.ts (Deon is drawn INTO the street frame at IF16's DEON_AT (33, 22), 14x15).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if18';
const deckId = (screen: number) => `native:investing-fundamentals:18:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;
const pct = (n: number) => `${String(n)}%`;
/** n percent of a dollar amount, in whole dollars (every example here divides evenly). */
const taxOf = (rate: number, gain: number) => (rate * gain) / 100;

/*
 * THE REAL RATES (IRS, sources above). PAY_RATE and LONG_RATE are a real pair: someone whose pay is taxed at
 * 22% pays 15% on a gain owned more than a year (2025, single). The idea card gives each whole set.
 */
const PAY_RATE = 22;
const LONG_RATE = 15;
const PAY_LOW = 10;
const PAY_TOP = 37;
const LONG_LOW = 0;
const LONG_TOP = 20;
const IRS_409 = 'https://www.irs.gov/taxtopics/tc409';
const IRS_BRACKETS = 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets';

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The story: lesson 4's $300 for the piece, and what it is worth now (lesson 17's "Worth $400"). */
const PAID = 300;
const WORTH = 400;
const GAIN = WORTH - PAID; // 100
const TAX_PAY = taxOf(PAY_RATE, GAIN); // 22
const TAX_LONG = taxOf(LONG_RATE, GAIN); // 15
/** Screen 3: Sid's fund pieces, worth less than he paid, then sold. */
const LOSS = 40;
const GAIN_LEFT = GAIN - LOSS; // 60
/** Practice 1: the first toggle's rates on a new gain, owned 2 years. */
const P1_GAIN = 200;
const P1_TAX = taxOf(LONG_RATE, P1_GAIN); // 30, the answer
const P1_PAY = taxOf(PAY_RATE, P1_GAIN); // 44, the wrong rate
const P1_KEEP = P1_GAIN - P1_TAX; // 170, what he keeps
/** Practice 2: the second toggle on new numbers. */
const P2_GAIN = 300;
const P2_LOSS = 100;
const P2_LEFT = P2_GAIN - P2_LOSS; // 200, the answer
const P2_BOTH = P2_GAIN + P2_LOSS; // 400, the loss added
/** Challenge 1: practice 1's other branch, owned 8 months. */
const C1_GAIN = 300;
const C1_TAX = taxOf(PAY_RATE, C1_GAIN); // 66, the answer
const C1_LONG = taxOf(LONG_RATE, C1_GAIN); // 45, the wrong rate
const C1_KEEP = C1_GAIN - C1_TAX; // 234
/** Challenge 2: practice 2's rule, no story names. */
const C2_GAIN = 500;
const C2_LOSS = 200;
const C2_LEFT = C2_GAIN - C2_LOSS; // 300
const C2_BOTH = C2_GAIN + C2_LOSS; // 700
/** Challenge 3: a loss not yet sold. */
const C3_DOWN = 150;

/*
 * THE STAGE. Lessons 4, 10 and 16's spots, so a learner who met them there knows them: Sid on the RIGHT facing
 * left (orchid). Deon is drawn into the street frame behind his counter. On Main Street, tax lands on the town
 * hall's steps (lesson 10); on the bench, at the little hall's foot. Nobody walks across the stage, and a coin
 * only ever hops to the hall, over nothing.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** Sid's top row: feet end on row 43, on the curb or the square (row 44). */
const Y = 23;
const SID = at(59, Y);
/* A held prop rests just OUTSIDE the hand (x 59, rows 34 and 35), touching it edge to edge: the 6x8 piece one
 * row higher and the 6x6 coin one column further left than lesson 4's 5x6 spot. */
const SID_PIECE = at(53, 32);
const SID_COIN = at(53, 33);
/** Sid walks in from just off stage on the right; the carried piece keeps its offset from him. */
const OFF_R = 82;
/** Pixel Atlas: the open sky over Moon Tees (IF16), the sky right of the hall's dome, and the bench wall. */
const ATLAS_ST = at(34, 5);
const ATLAS_TOWN = at(63, 5);
const ATLAS_BENCH = at(36, 8);
/** Deon's hiring sign under the Moon Tees board, where lesson 16's last beat hung it. */
const HIRE_M = at(49, 21);
/** IF10's STEP_COIN: tax lands on the hall steps in front of the door. The tax hops there from beside the coin. */
const STEP_COIN = at(37, 40);
const TAX_FROM = at(48, 31);
/** Labels sit on the paving or the bench front (y 46, rows 46 to 52.5 at 4x), below every foot and prop. */
const FLOOR = 46;
/*
 * THE BENCH (top row 36: things stand with their last row on 35). Lesson 1's calendar on the wall, the gain
 * coin, Sid's fund card and the little town hall (IF10's B_RIGHT) with its tax at its foot: a 4x4 coin for more
 * tax, a 3x3 one for less (IF10's ordinal sizes).
 */
const CAL = at(12, 12);
const GAIN_AT = at(20, 30);
const GAIN_L = at(14, 30);
const FUND_AT = at(32, 24);
const DOWN_AT = at(44, 27);
const DOWN_FROM = at(44, 24);
const HALL = at(62, 24);
const TAX_BIG = at(56, 32);
const TAX_SMALL = at(57, 33);
/** A coin's tax hops from just right of the gain coin, over the empty bench, to the little hall. */
const HOP_FROM = at(27, 27);
/**
 * Screen 3's two labels, on two rows of the bench front: the loss just under Sid's fund card (rows 38 to 44.5,
 * below the bench top), and the gain taxed on the floor row, its right edge clear of the right fade.
 */
const LOSS_LABEL = at(30, 38);
const TAXED_LABEL = at(38, FLOOR);

/** The town beats' people and things, already in place. */
const townSid = (): StoryCue[] => [still('atlas', ATLAS_TOWN), still('sid', SID)];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lessons 4, 16 and 17 in
// one picture and one line; beat 2 recalls lesson 10's rule with its own label; beat 3 is the sale and the new
// word; beat 4 is the question the toggle answers. One coin is one sum (IF4); the tax is lesson 10's tiny coin.
// IRS Topic 409: "You have a capital gain if you sell the asset for more than your adjusted basis."
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Sid sells his piece',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Sid sells his piece',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'street-back',
            // Lesson 4: Sid pays $300 for a piece of Moon Tees ("long ago": more than a year, which screen 2's second
            // chip needs). Lesson 17 gave Sriyan the right to buy that piece for $300 until New Year's; it "ended
            // unused" (lesson 17's "Too late" chip: the climb came after the end date), so Sid still owns it to sell
            // (lead's course read, 2026-10-21). The label is lesson 17's own "Worth $400"; the caption carries the
            // meaning (say it once).
            caption: `Sid paid ${usd(PAID)} for his piece long ago. Sriyan's right to buy it ended unused. Now it's worth more.`,
            a11y: "Elm Street lit again, Deon's hiring sign up at Moon Tees. Sid walks in from the right holding his purple Moon Tees card. Marked: worth 400 dollars.",
            labels: [{ id: 'worth', text: `Worth ${usd(WORTH)}`, at: at(27, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_ST),
              still('hire-m', HIRE_M),
              // The card rides his hand on the walk: the same start offset, length and gait as his walk, so it is
              // carried (its `-walk` twin gives it his walk clock), never sliding through him.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R + (SID_PIECE.x - SID.x), SID_PIECE.y), at: SID_PIECE, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_ST, atMs: 1100 },
            ],
          },
          {
            frame: 'town',
            // Lesson 10's rule, recalled in its own words ("that rise isn't taxed yet. It's taxed only when he
            // sells") and with its own label ("No tax yet", where lesson 10 put it). "Can be": a gain may owe $0.
            caption: "Lesson 10: while Sid just owns it, that rise isn't taxed. It can be taxed once he sells.",
            a11y: "Sid stands in front of the town hall holding his purple Moon Tees card. A glint lights the card. Nothing goes to the hall.",
            labels: [{ id: 'none', text: 'No tax yet', at: at(14, FLOOR), tone: 'ink' }],
            cast: [...townSid(), still('piece', SID_PIECE), { actor: 'glint', do: 'play', at: at(SID_PIECE.x + 1, SID_PIECE.y - 2), atMs: 300 }, { actor: 'atlas', do: 'play', at: ATLAS_TOWN, atMs: 900 }],
          },
          {
            frame: 'town',
            // The word, once, after the thing it names (concreteness fading). IRS Topic 409 (capital gain). "Can
            // go": lesson 10's care, a gain may owe $0 (Topic 409's 0% rate); the toggle's 22% pay settles it.
            // "Part of the gain", not "part": SELF-CHECK 2026-10-21, a bare "part" read as part of the $400. No
            // sale price: "Worth $400" (beat 1) and "Gain $100" carry it. The card is gone (260ms) before the
            // coin fades in on the same spot, and the tax hops to the steps only once the coin is there: lesson
            // 10's picture of tax.
            caption: 'He sells. Selling for more than you paid is a capital gain, and part of the gain can go to tax.',
            a11y: "Sid's purple card fades, and a gold coin appears in his hand: what he was paid. A tiny coin hops from it onto the hall steps. Marked: gain 100 dollars, tax.",
            labels: [
              { id: 'tax', text: 'Tax', at: at(32, FLOOR), tone: 'ink' },
              { id: 'gain', text: `Gain ${usd(GAIN)}`, at: at(46, FLOOR), tone: 'accent' },
            ],
            cast: [
              ...townSid(),
              still('piece', SID_PIECE),
              { actor: 'piece', do: 'exit', atMs: 300 },
              { actor: 'pay', do: 'enter', at: SID_COIN, atMs: 700, ms: 300 },
              { actor: 'tax', do: 'enter', from: TAX_FROM, at: STEP_COIN, atMs: 1200, ms: 600 },
            ],
          },
          {
            frame: 'town',
            // The question the next screen answers (IRS Topic 409: the holding period decides short or long).
            caption: 'How much tax? Atlas says that depends on how long Sid owned the piece before he sold it.',
            a11y: 'Sid holds his gold coin in front of the town hall, a tiny coin on its steps. A glint lights the tiny coin, and Atlas hops.',
            cast: [
              ...townSid(),
              still('pay', SID_COIN),
              still('tax', STEP_COIN),
              { actor: 'glint', do: 'play', at: at(STEP_COIN.x, STEP_COIN.y - 3), atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_TOWN, atMs: 900 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: how long he owned it ──────────────────────────────────────────────────────────── */
// The worked example in its two outcomes on lesson 4's bench, the same $100 gain: sold within a year (taxed like
// pay) and owned more than a year (a lower rate), which is what happened to Sid. Each state's moving coin enters
// after 300ms, so the last state's pictures have faded (ACTOR_EXIT_MS 260) before anything lands on the same
// spot. IRS Topic 409: held "one year or less" is short-term, "taxed as ordinary income"; "more than one year"
// is long-term, 0%, 15% or 20%. IRS brackets page: 22% is a real rate on pay, and at that pay the long-term rate
// is 15% (2025, single).
const benchBase = (): StoryCue[] => [still('atlas', ATLAS_BENCH), still('calendar', CAL), still('hall', HALL), still('gain', GAIN_AT)];
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'How long',
  title: 'How long he owned it',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same gain, two rates',
        artKey: ART,
        footer: 'Example sale and pay. The rates are real US tax rates.',
        states: [
          {
            chip: 'Within a year',
            frame: 'bench',
            // "Taxed like pay": lesson 10's paycheck tax. The rule first, then "Say": Sid's pay rate is the
            // example's, not a fact (SELF-CHECK 2026-10-21: "Had he sold within a year" left "of what?" open).
            caption: `Sold within a year of buying, a gain is taxed like pay. Say Sid's pay is taxed at ${pct(PAY_RATE)}.`,
            a11y: 'On the workbench, a gold coin: the gain. A small coin hops from it to the foot of the little town hall. Marked: gain 100 dollars, tax 22 dollars.',
            labels: [
              { id: 'gain', text: `Gain ${usd(GAIN)}`, at: at(12, FLOOR), tone: 'accent' },
              { id: 'tax', text: `Tax ${usd(TAX_PAY)}`, at: at(50, FLOOR), tone: 'warn' },
            ],
            cast: [...benchBase(), { actor: 'tax-big', do: 'enter', from: HOP_FROM, at: TAX_BIG, atMs: 400, ms: 600 }],
          },
          {
            chip: 'Over a year',
            frame: 'bench',
            // What happened to Sid: he has owned the piece since the garage days (lesson 4), years. The calendar
            // flips twice first, then the smaller tax hops.
            caption: `Sid owned his piece more than a year, so the same gain gets a lower rate. At that pay, it's ${pct(LONG_RATE)}.`,
            a11y: 'The wall calendar flips its pages. Then a tinier coin hops from the gold coin to the little town hall. Marked: gain 100 dollars, tax 15 dollars.',
            labels: [
              { id: 'gain', text: `Gain ${usd(GAIN)}`, at: at(12, FLOOR), tone: 'accent' },
              { id: 'tax', text: `Tax ${usd(TAX_LONG)}`, at: at(50, FLOOR), tone: 'accent' },
            ],
            cast: [
              ...benchBase(),
              { actor: 'calendar', do: 'play', at: CAL, atMs: 300, times: 2 },
              { actor: 'tax-small', do: 'enter', from: HOP_FROM, at: TAX_SMALL, atMs: 1600, ms: 600 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // IRS Topic 409 (short-term "as ordinary income", long-term 0%, 15% or 20%, "no higher than 15% for most
      // individuals"); IRS brackets page (10% to 37%, paid in layers, higher on the next layer as income rises).
      title: 'The real US rates',
      body: `Owned a year or less: taxed like pay, ${pct(PAY_LOW)} to ${pct(PAY_TOP)}. Owned over a year: ${pct(LONG_LOW)}, ${pct(LONG_RATE)} or ${pct(LONG_TOP)}.`,
      scene: {
        archetype: 'threshold',
        accent: 'green',
        explain: `Set by the US government. Higher incomes pay higher rates. Most people pay ${pct(LONG_RATE)} or less on a gain owned over a year. Source: IRS.`,
        story: { artKey: ART, still: 'rates' },
      },
    },
  ],
};

/* ── Screen 3: when a loss helps ─────────────────────────────────────────────────────────────── */
// The same gain, now with Sid's fund pieces (lessons 6, 10 and 16) worth less than he paid: kept, the loss does
// not count; sold, it is a capital loss and cancels the same amount of gain. IRS Topic 409 ("a capital loss if
// you sell the asset for less"); IRS Pub. 550 (gains and losses are combined into a net gain or loss).
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'A loss',
  title: 'When a loss helps',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Gain and loss',
        artKey: ART,
        footer: 'Example amounts.',
        states: [
          {
            chip: 'Kept',
            frame: 'bench',
            // "Doesn't count": a gain or loss is figured "When you sell" (IRS Topic 409); lesson 10's rule for a rise.
            caption: "Say Sid's fund pieces are worth less than he paid. While he keeps them, that loss doesn't count for tax.",
            a11y: "On the workbench, the gold coin of his gain and Sid's fund card with an amber down arrow. A small coin waits at the little hall. Marked: down 40 dollars.",
            labels: [
              { id: 'loss', text: `Down ${usd(LOSS)}`, at: LOSS_LABEL, tone: 'warn' },
              { id: 'taxed', text: `Gain taxed ${usd(GAIN)}`, at: TAXED_LABEL, tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS_BENCH),
              still('hall', HALL),
              still('gain', GAIN_L),
              { actor: 'fund', do: 'enter', at: FUND_AT, atMs: 300, ms: 300 },
              // Amber, never red; it falls 3px as it fades in: direction, not size.
              { actor: 'down', do: 'enter', from: DOWN_FROM, at: DOWN_AT, atMs: 700, ms: 400 },
              { actor: 'tax-big', do: 'enter', at: TAX_BIG, atMs: 1200, ms: 300 },
            ],
          },
          {
            chip: 'Sold',
            frame: 'bench',
            // Lesson 19 recalls this sentence ("Lesson 18 called selling for less than you paid a capital loss").
            caption: 'He sells them too. Selling for less than you paid is a capital loss, and it cancels the same amount of gain.',
            a11y: "Sid's fund card fades to a grey outline: he sold it. A tinier coin now waits at the little town hall. Marked: loss 40 dollars, gain taxed 60 dollars.",
            labels: [
              { id: 'loss', text: `Loss ${usd(LOSS)}`, at: LOSS_LABEL, tone: 'warn' },
              { id: 'taxed', text: `Gain taxed ${usd(GAIN_LEFT)}`, at: TAXED_LABEL, tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS_BENCH),
              still('hall', HALL),
              still('gain', GAIN_L),
              { actor: 'fund', do: 'enter', at: FUND_AT, atMs: 300, ms: 300 },
              { actor: 'fund', do: 'ghost', ghostSprite: 'fund-ghost', atMs: 900 },
              { actor: 'tax-small', do: 'enter', at: TAX_SMALL, atMs: 1500, ms: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // The lesson's two rules in one line. Tap line: lesson 10's accounts, by the names lesson 10 gave them
      // (IRS Pub. 550: its rules "do not apply to investments held in" IRAs; investor.gov IRAs).
      body: 'A gain owned over a year gets a lower rate. A sold loss cancels the same amount of gain.',
      scene: {
        archetype: 'gap',
        accent: 'green',
        explain: "Lesson 10: in a 401(k) or Roth IRA, selling isn't taxed this way. These rules are for a regular (taxable) account.",
        story: { artKey: ART, still: 'cancel' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 6) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay near 125 characters so each question fits under its full-size
// picture on an iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: the first toggle faded into a problem with a new gain and a new length of time, so copying $15
// is not possible, and the learner picks the rate first (2 years is more than a year). Both rates are given, as
// the toggle gave them. Each wrong option is a real slip: the pay rate ($44), what he keeps ($170), the whole
// gain ($200). IRS Topic 409.
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid's pay is taxed at ${pct(PAY_RATE)}, a gain owned over a year at ${pct(LONG_RATE)}. What's the tax on a ${usd(P1_GAIN)} gain from fund pieces owned 2 years?`,
  options: [usd(P1_TAX), usd(P1_PAY), usd(P1_KEEP), usd(P1_GAIN)],
  correct: 0,
  explanation: `2 years is more than a year, so the lower rate applies: ${pct(LONG_RATE)} of ${usd(P1_GAIN)} is ${usd(P1_TAX)}. Sold within a year, it would be ${pct(PAY_RATE)}, or ${usd(P1_PAY)}.`,
  explainWhenRight: true,
  // What the question names, before anything happens: the calendar, the gain, the little hall. No tax coin and
  // no labels, which would answer it. Band from row 10, so the calendar on the wall is in the picture.
  scene: {
    artKey: ART,
    frame: 'bench',
    band: [10, 42],
    a11y: "Lesson 1's wall calendar over the workbench, a gold coin on the bench, and the little town hall beside it.",
    cast: [still('calendar', CAL), still('gain', GAIN_AT), still('hall', HALL)],
  },
};

// Compute rung, the second toggle on new numbers: a gain, then a sold loss. Each wrong option is a real slip: the
// loss ignored ($300), the loss added ($400), the loss itself ($100). IRS Topic 409; IRS Pub. 550.
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: this year Sid sold a fund for a ${usd(P2_GAIN)} gain. Then he sells another for ${usd(P2_LOSS)} less than he paid. How much gain is taxed?`,
  options: [usd(P2_LEFT), usd(P2_GAIN), usd(P2_BOTH), usd(P2_LOSS)],
  correct: 0,
  explanation: `Selling for ${usd(P2_LOSS)} less than he paid is a capital loss. It cancels ${usd(P2_LOSS)} of his ${usd(P2_GAIN)} gain, so ${usd(P2_LEFT)} is taxed.`,
  explainWhenRight: true,
  // The second toggle's bench before the sale: the gain, a fund card with its amber arrow, the little hall.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: "On the workbench, a gold coin, Sid's striped fund card with an amber down arrow, and the little town hall.",
    cast: [still('gain', GAIN_L), still('fund', FUND_AT), still('down', DOWN_AT), still('hall', HALL)],
  },
};

// Whole-lesson retrieval with lesson 10 in it: the rise untaxed until sold (statement 1, lesson 10 and beat 2),
// a loss counts only when sold (2, the "Kept" state), more than a year can lower the tax (3, the first toggle,
// new lengths of time) and the lower rate is not zero for everyone (4, the idea card), balanced 2 true and 2
// false, each explaining itself. IRS Topic 409; lesson 10's "It's taxed only when he sells".
const s6: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The sale on Main Street, beat 3's end: the story's own picture of a gain taxed.
  scene: {
    artKey: ART,
    frame: 'sold',
    a11y: 'Sid in front of the town hall holding a gold coin, what he was paid for his piece. A tiny coin lies on the hall steps.',
  },
  statements: [
    {
      s: "In a regular account, a rise in your fund pieces' worth isn't taxed until you sell them.",
      a: true,
      explanation: "That's lesson 10's rule. Sell for more than you paid, and that capital gain can be taxed.",
    },
    {
      s: 'A loss on a fund you still own lowers your tax this year.',
      a: false,
      explanation: "A loss counts only once you sell. Before that, it's just a drop in what the fund is worth.",
    },
    {
      s: 'Owning a piece 2 years instead of 6 months before selling can lower the tax on its gain.',
      a: true,
      explanation: 'Owned more than a year, a gain gets a lower rate than one owned a year or less.',
    },
    {
      s: 'A gain on something owned more than a year is never taxed.',
      a: false,
      explanation: `It gets a lower rate, not none: ${pct(LONG_LOW)}, ${pct(LONG_RATE)} or ${pct(LONG_TOP)}, depending on income. Only lower incomes pay ${pct(LONG_LOW)}.`,
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF19 to IF21 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. A
// "share" is lesson 6's other word for a piece. The correct option is never the unique longest; the wrong ones
// are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's other branch: within a year, so the pay rate applies. $45 is the wrong rate, $234 what is
    // kept, $300 the whole gain.
    question: `Example: Kim's pay is taxed at ${pct(PAY_RATE)}, a gain owned over a year at ${pct(LONG_RATE)}. What's the tax on a ${usd(C1_GAIN)} gain from shares owned 8 months?`,
    options: [usd(C1_TAX), usd(C1_LONG), usd(C1_KEEP), usd(C1_GAIN)],
    correct: 0,
    explanation: `8 months is a year or less, so the gain is taxed like pay: ${pct(PAY_RATE)} of ${usd(C1_GAIN)} is ${usd(C1_TAX)}. Owned over a year, it would be ${usd(C1_LONG)}.`,
  },
  {
    // Practice 2's rule on new numbers: the loss ignored ($500), added ($700), or taken for the answer ($200).
    question: `Example: Leo sold shares this year for a ${usd(C2_GAIN)} gain. He also sells a fund for ${usd(C2_LOSS)} less than he paid. How much gain is taxed?`,
    options: [usd(C2_LEFT), usd(C2_GAIN), usd(C2_BOTH), usd(C2_LOSS)],
    correct: 0,
    explanation: `Selling for ${usd(C2_LOSS)} less than he paid is a capital loss. It cancels ${usd(C2_LOSS)} of his ${usd(C2_GAIN)} gain, so ${usd(C2_LEFT)} is taxed.`,
  },
  {
    // The "Kept" state with no story names. Each wrong option is a belief: an unsold loss already counts, time
    // turns it into one, or it counts once the price recovers (then there is no loss).
    question: `Example: Jo owns a fund that is now ${usd(C3_DOWN)} below what she paid. When can that loss cancel some of her gains?`,
    options: ['Once she sells it', 'Right away, while she owns it', 'Once she owns it over a year', 'Once it climbs back up'],
    correct: 0,
    explanation: "A loss counts only once you sell. Until then, it's just a drop in what the fund is worth.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The real ones are US federal rates:
 * 22% and the 10% to 37% range from the IRS brackets page, 0%, 15% and 20% from IRS Topic 409. Every dollar
 * figure is a made-up example on a screen tagged "Example" (the story's pill, a toggle's footer, or a question
 * that starts "Example:"). A Set, because $300, $200 and $100 each appear in more than one example.
 */
export const figures: NativeFigures = {
  real: [
    { figure: pct(PAY_RATE), source: IRS_BRACKETS },
    { figure: pct(PAY_LOW), source: IRS_BRACKETS },
    { figure: pct(PAY_TOP), source: IRS_BRACKETS },
    { figure: pct(LONG_LOW), source: IRS_409 },
    { figure: pct(LONG_RATE), source: IRS_409 },
    { figure: pct(LONG_TOP), source: IRS_409 },
  ],
  examples: [
    ...new Set([
      usd(PAID),
      usd(WORTH),
      usd(GAIN),
      usd(TAX_PAY),
      usd(TAX_LONG),
      usd(LOSS),
      usd(GAIN_LEFT),
      usd(P1_GAIN),
      usd(P1_TAX),
      usd(P1_PAY),
      usd(P1_KEEP),
      usd(P2_GAIN),
      usd(P2_LOSS),
      usd(P2_LEFT),
      usd(P2_BOTH),
      usd(C1_GAIN),
      usd(C1_TAX),
      usd(C1_LONG),
      usd(C1_KEEP),
      usd(C2_GAIN),
      usd(C2_LOSS),
      usd(C2_LEFT),
      usd(C2_BOTH),
      usd(C3_DOWN),
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:18',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'c9249935', title: 'Wait a Year, Pay Less Tax', reviewedAt: '2026-12-23' },
  num: 18,
  title: 'Wait a Year, Pay Less Tax',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6],
  challenge,
};

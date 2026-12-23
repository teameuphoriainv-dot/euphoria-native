/**
 * Investing Fundamentals lesson 17, "Introduction to Options", rewritten for the phone as a SHORT lesson ("The
 * right to buy"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach
 * vocab in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections
 * while changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and
 * such are buns compared to the story lessons." For the whole course (2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is
 * rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 16 and plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money
 * (3.3); no em or en dashes (section 4). Build spec: scratchpad short/if17/spec.md (2026-10-20).
 *
 * HOW IT BUILDS ON LESSON 16. It starts where lesson 16's story ends, on Elm Street lit again after the
 * recession (its own frame, Deon's hiring sign still up, the bike shop still boarded), and recalls lesson 16's
 * point in one line: nobody can know yet whether a comeback will last. Its one new idea grows straight out of
 * that: if you cannot know, you can pay a small fee now for the RIGHT to buy later at a set price, and decide
 * once you see. Sid's piece of Moon Tees (lessons 4 and 5) is what the right is for, and lesson 4's $300 is its
 * set price. The toggle then shows the three things that happen at the end date (worth more: use it; worth
 * less: let it end and lose only the fee; climbs too late: the right is gone), and its last state recalls
 * lesson 16's "No set time to climb back" in one line: an owner can wait, an option can't.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"): nothing yet. No later story lesson or fix module
 * recalls options, calls, puts, fees on a right or end dates; the three challenge questions feed the IF18 to
 * IF20 warmups and are written to stand alone.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC, investor.gov, "An Introduction to Options: Investor Bulletin" (updated July 16, 2026): "Options are
 *    contracts giving the owner the right to buy or sell an underlying asset, at a fixed price, on or before a
 *    specified future date"; underlying assets "can include ... stocks, stock indexes, exchange traded funds";
 *    a call "gives the buyer the right to buy shares ... at the strike price", and "the seller of the call option
 *    is obligated to sell those shares to the buyer ... who exercises"; a put "gives the buyer the right to sell
 *    shares", its seller "obligated to buy"; "An option contract generally represents 100 shares"; "The premium
 *    is paid up front to the seller of the option contract and is non-refundable"; its worked call, the stock
 *    "drops to $65 on the expiration date ... the option is out-of-the-money and expires worthless. This means
 *    you will have lost the initial $220 premium"; its worked put, "the stock must drop below $70 before the put
 *    option is in-the-money"; "Option holders risk the entire amount of the premium paid". Re-read 2026-10-21.
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63
 *  - FINRA, "Options": "Calls convey to the purchaser the right, but not the obligation, to buy shares"; puts
 *    the same "to sell shares"; "The premium is a nonrefundable payment in full from the purchaser to the
 *    seller"; "For the purchaser of an option, the premium paid is your maximum loss."
 *    https://www.finra.org/investors/investing/investment-products/options
 *  - Recalled, not re-sourced: lesson 16's "nobody can know" a turn while it happens and "No set time to climb
 *    back" (native-lessons/if16.ts screens 5, 6 and 8), lesson 4's $300 piece of Moon Tees (if4.ts), lesson 6's
 *    pieces of a fund and "share" as another word for a piece (if6.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5 quizzing); Fyfe et
 *    al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the hook's "11 billion contracts", "triple since 2019" and "90%
 * expire worthless" (no primary source on file); breakeven and profit-per-share arithmetic and the $5 premium
 * that costs $500; intrinsic value, time value, time decay and theta; in, at and out of the money; covered
 * calls, protective puts, naked options, the advisor scenario and the GameStop gamma squeeze (strategy, 3.3);
 * real company names; the old IF2 recall card (lesson 16 is the lesson right before); the words premium, strike
 * price, expiration, exercise, holder and writer (no question needs them, and the owner asked for no vocab).
 *
 * ONE WORD PER IDEA: "option" (named once in the story, defined once on a card), "call" and "put" (one card,
 * never asked by name), "right" ... "doesn't have to" (never obligation), "fee" (never premium), "set price"
 * (never strike), "end date" (lesson 4's word for a loan's last day) and "New Year's" (never expiration),
 * "piece" in the story and "share" in the challenge (lesson 6: the same thing), "use" the right (never
 * exercise).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Every picture reuses IF16's
 * frames (if17-story.ts), so IF16's art module must stay where it is whenever IF17 is registered.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if17-story.ts (Deon is drawn INTO every street frame at IF16's DEON_AT (33, 22), 14x15).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if17';
const deckId = (screen: number) => `native:investing-fundamentals:17:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The story's deal: Sriyan's fee for the right, and the set price (lesson 4's $300, what Sid paid). */
const FEE = 20;
const SET = 300;
/** The toggle: what Sid's piece is worth at the end date, higher or lower than the set price. */
const UP = 400;
const DOWN = 250;
/** Practice 1: Sid's right to buy a piece of a fund, which ends below its set price. */
const P1_FEE = 10;
const P1_SET = 200;
const P1_END = 150;
const P1_MUST = P1_SET - P1_END; // 50, the slip "he has to buy"
const P1_BOTH = P1_MUST + P1_FEE; // 60, "he has to buy" and the fee
/** Practice 2: Sriyan's right to sell (a put): when would he use it? */
const P2_FEE = 15;
const P2_SET = 300;
/** Challenge 1, practice 1's rule with no story names. */
const C1_FEE = 5;
const C1_SET = 50;
const C1_END = 40;
const C1_MUST = C1_SET - C1_END; // 10
const C1_BOTH = C1_MUST + C1_FEE; // 15
/** Challenge 2, practice 2's rule with no story names. */
const C2_FEE = 3;
const C2_SET = 30;
/** Challenge 3, the toggle's "Too late" with no story names. */
const C3_SET = 40;
const C3_LATER = 60;

/*
 * THE STAGE. Lesson 16's street and lesson 4's sides, so a learner who met them there knows them by side and
 * colour: Sriyan on the LEFT facing right (teal), Sid on the RIGHT facing left (orchid), Deon drawn into the
 * frame behind his counter in the middle. Nobody walks across the stage and nothing is handed across Deon: a
 * coin or a paper fades out of one hand and the next thing fades into a hand.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the curb (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
/*
 * A held prop rests just OUTSIDE the hand, touching it edge to edge (IF4's spots), so no prop overlaps a body.
 * Sriyan's hand is at x 20, Sid's at x 59, both on rows 34 and 35. Papers are 5x7, coins 6x6, and the rimmed
 * piece 6x8 (if17-props.ts), so each sits a column or a row off the 5x6 spots of lesson 4.
 */
const SRI_HAND = at(21, 33);
const SRI_PIECE = at(21, 32);
const SID_PAPER = at(54, 33);
const SID_COIN = at(53, 33);
const SID_PIECE = at(53, 32);
/** Walk-ins start just off stage; the carried piece starts where Sid's hand is while he is off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas outdoors: the open sky over Moon Tees' low roof (IF16). */
const ATLAS_OUT = at(34, 5);
/** Deon's hiring sign under the Moon Tees board, where lesson 16's last beat hung it. */
const HIRE_M = at(49, 21);
/** The wall calendar on Moon Tees' back wall: its twin is drawn into every street frame (IF16). */
const CAL = at(24, 22);
/** Labels sit on the paving lane (y 46, rows 46 to 52.5 at 4x), below every foot and every held prop. */
const FLOOR = 46;
/** The story's people, already in place after beat 1. */
const friends = (): StoryCue[] => [still('atlas', ATLAS_OUT), still('hire-m', HIRE_M), still('sriyan', SRI), still('sid', SID), still('piece', SID_PIECE)];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lesson 16 in one line
// and one picture (its own last frame); beats 2 to 4 are the deal, shown before it is named. The payment is
// one coin (one coin is one sum, IF4), the right is a cream deal paper with a green up mark (if17-props.ts).
// investor.gov "An Introduction to Options": "the right to buy or sell ... at a fixed price, on or before a
// specified future date"; the premium "is paid up front to the seller ... and is non-refundable" (hence "Sid
// keeps the fee either way"). FINRA "Options": "the right, but not the obligation" (hence "he doesn't have to").
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'The right to buy',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'The right to buy',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'street-back',
            // Lesson 16's ending (its street-back frame, Deon's sign) and its point: a turn is only clear later
            // (screen 6), and "Nobody knows how long the next part will last" (Business cycle card).
            caption: 'After the slow times, Elm Street is busy again. Will Moon Tees keep growing? Nobody can know yet.',
            a11y: "Elm Street lit again, Deon's hiring sign up at Moon Tees. Sriyan walks up from the left, and Sid from the right with his purple Moon Tees card.",
            cast: [
              still('atlas', ATLAS_OUT),
              still('hire-m', HIRE_M),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              // The card rides his hand on the walk: the same start offset, length and gait as his walk, so it is
              // carried (its `-walk` twin gives it his walk clock), never sliding through him.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R + (SID_PIECE.x - SID.x), SID_PIECE.y), at: SID_PIECE, atMs: 300, ms: 900 },
              // Atlas hops once both have arrived (300 + 900ms), never during a walk.
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1400 },
            ],
          },
          {
            frame: 'street-back',
            // The dilemma an option answers, so the deal in beat 3 has a reason: buy now and the street may slow
            // (lesson 16), wait to see and the piece may cost more (lesson 4: after a great year "someone might now
            // pay Sid more for his piece"). SELF-CHECK 2026-10-20: the first draft gave only the first half, which
            // left "why not just buy later?" open.
            caption: "Sriyan wants Sid's piece only if Moon Tees keeps growing. But if he waits to see, it may cost more.",
            a11y: "Sriyan and Sid stand on either side of Deon's counter. A glint lights Sid's purple card, the piece Sriyan might buy. Atlas blinks.",
            cast: [
              ...friends(),
              { actor: 'glint', do: 'play', at: at(SID_PIECE.x + 1, SID_PIECE.y - 2), atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 900 },
            ],
          },
          {
            frame: 'street-back',
            // The deal, with its numbers on labels (say it once): the fee and the set price, lesson 4's $300.
            caption: 'So Sriyan pays Sid a fee for a right: he may buy the piece at a set price until New Year\'s.',
            a11y: "Sriyan's gold coin goes to pay the fee, and a cream deal paper with a green up mark appears in his hand. Marked: pays 20 dollars, set price 300 dollars.",
            labels: [
              { id: 'sriyan', text: `Pays ${usd(FEE)}`, at: at(5, FLOOR), tone: 'warn' },
              { id: 'set', text: `Set price ${usd(SET)}`, at: at(42, FLOOR), tone: 'accent' },
            ],
            cast: [
              ...friends(),
              // The coin is gone (260ms) before the paper fades in on the same spot, so they never share it.
              { actor: 'fee', do: 'enter', at: SRI_HAND, ms: 300 },
              { actor: 'fee', do: 'exit', atMs: 800 },
              { actor: 'deal', do: 'enter', at: SRI_HAND, atMs: 1200, ms: 300 },
              { actor: 'glint', do: 'play', at: at(SRI_HAND.x + 1, SRI_HAND.y - 2), atMs: 1600 },
            ],
          },
          {
            frame: 'street-back',
            // The word, once, after the thing it names (concreteness fading). "Doesn't have to": FINRA, "the right,
            // but not the obligation". "Keeps the fee either way": investor.gov, "non-refundable".
            caption: "Sriyan may buy, but he doesn't have to. Sid keeps the fee either way. Atlas calls this deal an option.",
            a11y: "Sriyan holds the deal paper, marked Option. Sid still holds his purple card. Atlas hops.",
            labels: [{ id: 'sriyan', text: 'Option', at: at(5, FLOOR), tone: 'accent' }],
            cast: [...friends(), still('deal', SRI_HAND), { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 300 }],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: when the right ends ───────────────────────────────────────────────────────────── */
// The worked example in its three outcomes, on lesson 16's street: worth more (use it), worth less (let it end),
// and climbing only after the end date (too late). Each state puts its props in with an `enter` after 300ms, so
// the last state's pictures have faded (ACTOR_EXIT_MS 260) before anything appears on the same spot. The slow
// state is IF16's street-quiet, the only slow street with the bike shop still boarded, as lesson 16 left it.
// investor.gov: the call's seller "is obligated to sell" (state 1); the worked call that "expires worthless.
// This means you will have lost the initial $220 premium" (state 2); options end "on or before a specified
// future date" (state 3). FINRA: "the premium paid is your maximum loss" (state 2).
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'At the end date',
  title: 'What happens at the end date',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'When the right ends',
        artKey: ART,
        footer: 'Example deal and prices.',
        states: [
          {
            chip: 'It climbs',
            frame: 'street-back',
            // The label carries what the piece is worth; the caption carries the meaning (say it once). "Even
            // after the fee, ahead": $400 minus $300 is more than the $20 fee, left for the learner to see.
            caption: `Sriyan uses his right: Sid must sell him the piece for ${usd(SET)}. Even after the fee, Sriyan comes out ahead.`,
            a11y: "Sriyan's deal paper goes. Now Sriyan holds Sid's purple card, and Sid holds a gold coin. Marked: worth 400 dollars.",
            labels: [{ id: 'worth', text: `Worth ${usd(UP)}`, at: at(27, FLOOR), tone: 'accent' }],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'deal', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'piece', do: 'enter', at: SID_PIECE, atMs: 300, ms: 300 },
              // Both leave together, and the swapped things arrive only once both are gone (260ms).
              { actor: 'deal', do: 'exit', atMs: 1000 },
              { actor: 'piece', do: 'exit', atMs: 1000 },
              { actor: 'piece-bought', do: 'enter', at: SRI_PIECE, atMs: 1400, ms: 300 },
              { actor: 'pay', do: 'enter', at: SID_COIN, atMs: 1400, ms: 300 },
            ],
          },
          {
            chip: 'It falls',
            frame: 'street-quiet',
            caption: `Why pay ${usd(SET)} for a piece worth less? Sriyan lets his right end. All he loses is the fee.`,
            a11y: "Elm Street goes dark again. Sriyan's deal paper fades to a grey outline, and Sid keeps his purple card. Marked: worth 250 dollars.",
            labels: [{ id: 'worth', text: `Worth ${usd(DOWN)}`, at: at(27, FLOOR), tone: 'warn' }],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'deal', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'piece', do: 'enter', at: SID_PIECE, atMs: 300, ms: 300 },
              { actor: 'deal', do: 'ghost', ghostSprite: 'deal-ghost', atMs: 1000 },
            ],
          },
          {
            chip: 'Too late',
            frame: 'street-back',
            // Lesson 16's "No set time to climb back", in one line: an owner (Sid) can wait for a climb; the right
            // cannot, because it ends on its date (investor.gov, "on or before a specified future date").
            caption: "Say it climbs in March instead. Too late: the right ended at New Year's. An owner can wait; an option can't.",
            a11y: "Calendar pages flip. Elm Street is lit again, but Sriyan's deal paper is only a grey outline. Sid still holds his purple card. Marked: worth 400 dollars.",
            labels: [{ id: 'worth', text: `Worth ${usd(UP)}`, at: at(27, FLOOR), tone: 'accent' }],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'calendar', do: 'play', at: CAL, atMs: 300, times: 2 },
              { actor: 'deal-ghost', do: 'enter', at: SRI_HAND, atMs: 300, ms: 300 },
              { actor: 'piece', do: 'enter', at: SID_PIECE, atMs: 300, ms: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // investor.gov: "the right to buy or sell an underlying asset, at a fixed price, on or before a specified
      // future date"; the premium "is paid up front". Tap line: underlying assets "can include, among other
      // things, stocks, stock indexes, exchange traded funds" (hence "can be on", never "are on"); "An option
      // contract generally represents 100 shares". SELF-CHECK 2026-10-21: the first draft also named the strike
      // price and the premium here, two words no question uses (owner, 2026-10-17: no vocab), so they are gone.
      title: 'What an option is',
      body: 'A right to buy or sell something at a set price until a set date. You pay for it up front.',
      scene: {
        archetype: 'rulebook',
        accent: 'green',
        explain: 'Real options can be on stocks or funds, and one usually covers 100 shares. Source: SEC.',
        story: { artKey: ART, still: 'deal' },
      },
    },
    {
      kind: 'idea',
      // investor.gov: a call is "the right to buy shares ... at the strike price", a put "the right to sell
      // shares ... at the strike price"; FINRA the same. Tap line: a put's seller "is obligated to buy those
      // shares" at the strike price, so the right to sell holds when the price has fallen.
      title: 'Calls and puts',
      body: "Sriyan's right to buy is a call. A right to sell at a set price is a put.",
      scene: {
        archetype: 'fork',
        accent: 'green',
        explain: 'A put helps when a price falls: you can still sell at the set price.',
        story: { artKey: ART, still: 'call-put' },
      },
    },
    {
      kind: 'takeaway',
      // The lesson's two rules in one line: the right ends on its date (state 3), and the buyer can lose all of
      // the fee but no more (state 2; investor.gov, "Option holders risk the entire amount of the premium paid";
      // FINRA, "the premium paid is your maximum loss"). SELF-CHECK 2026-10-20: "the most its buyer can lose is
      // the fee" alone read as "options are low risk"; "the whole fee" says the loss is real. Tap line: lesson
      // 16's own idea card.
      body: 'An option is a right with an end date. Its buyer can lose the whole fee, but no more.',
      scene: {
        archetype: 'fee',
        accent: 'green',
        explain: 'Lesson 16: prices have no set time to climb back. An option ends on its date.',
        story: { artKey: ART, still: 'ended' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay near 125 characters so each question fits under its full-size
// picture on an iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: the toggle's "It falls" faded into a problem with new numbers and roles (Sid buys the right
// this time, on lesson 6's pieces of a fund), so copying the $20 is not possible. "Must" makes the learner make
// the toggle's choice too: buying is not a must, the fee is (SELF-CHECK 2026-10-21: "What has he lost?" left $60
// defensible, the loss if he chose to buy). Each wrong option is a real slip: he has to buy and forgets the fee
// ($50), he has to buy ($60), and not buying means losing nothing ($0, the fee forgotten). investor.gov's worked
// call: it "expires worthless. This means you will have lost the initial ... premium"; FINRA: "the premium paid
// is your maximum loss".
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid pays ${usd(P1_FEE)} for the right to buy a piece of a fund for ${usd(P1_SET)} until June. In June, it's worth ${usd(P1_END)}. How much must he lose?`,
  options: [usd(P1_FEE), usd(P1_MUST), usd(P1_BOTH), '$0'],
  correct: 0,
  explanation: `It's a right, not a must, so Sid can let it end instead of paying ${usd(P1_SET)} for ${usd(P1_END)}. Only his ${usd(P1_FEE)} fee is lost no matter what.`,
  explainWhenRight: true,
  // Sid with a right to buy (the green-marked paper) on the dark street: what the question names, before
  // anything happens. No labels: a label with the price would answer half of it.
  scene: {
    artKey: ART,
    frame: 'street-quiet',
    band: [14, 46],
    a11y: 'Elm Street gone dark. Sid stands by the boarded-up bike shop holding a cream deal paper with a green up mark.',
    cast: [still('sid', SID), still('deal', SID_PAPER)],
  },
};

// Apply rung, the other kind: the "Calls and puts" card's put, reasoned the way the toggle reasoned the call
// (a call is used when the price climbs past the set price; a right to SELL at a set price pays off the other
// way). SELF-CHECK 2026-10-21: the first draft asked "What does his right let him do?" after "the right to sell
// ... for $300", so "Sell for $300" could be found by matching words; now the prompt names no direction and
// every option names the set price. Each wrong option is a real belief: mixing up the two kinds (use it when
// it climbs, as with Sriyan's call) and "he paid for it, so he must use it" (true/false statement 1's slip).
// Three options, so the question fits under its full-size picture (fit-estimate); the right one is the
// shortest. "His piece of a fund": lesson 16's Sriyan owns pieces of a fund. investor.gov: a put "gives the
// buyer the right to sell shares ... at the strike price"; its worked put, "the stock must drop below $70
// before the put option is in-the-money".
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sriyan pays ${usd(P2_FEE)} for the right to sell his piece of a fund for ${usd(P2_SET)} until June. When would he use that right?`,
  options: [`If it falls below ${usd(P2_SET)}`, `If it climbs above ${usd(P2_SET)}`, `Always, since he paid ${usd(P2_FEE)}`],
  correct: 0,
  explanation: `A right to sell at a set price is a put. If his piece falls below ${usd(P2_SET)}, he can still sell it for ${usd(P2_SET)}. If it climbs, he can sell for more without it.`,
  explainWhenRight: true,
  // Sriyan with a right to sell (the amber-marked paper) on the lit street, the story's present: the dark street
  // would hint which way the price goes, and that is the question. No labels.
  scene: {
    artKey: ART,
    frame: 'street-back',
    band: [14, 46],
    a11y: 'Elm Street lit again. Sriyan stands by the bakery holding a cream deal paper with an amber down mark.',
    cast: [still('sriyan', SRI), still('put', SRI_HAND)],
  },
};

// Whole-lesson retrieval with lesson 16 in it: the right is not a must (statement 1, state 2), the seller keeps
// the fee (2, beat 4), the end date (3, state 3 and lesson 16's long climbs back) and the buyer's most to lose
// (4), balanced 2 true and 2 false, each explaining itself. investor.gov (non-refundable premium; the right
// ends "on or before a specified future date"); FINRA ("the right, but not the obligation"; "the premium paid
// is your maximum loss").
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The "What an option is" card's picture: the deal made, so the recap is the story's own image. Band rows 14
  // to 46, as lesson 16's street scenes, so Deon's sign and the Moon Tees name are not cut.
  scene: {
    artKey: ART,
    frame: 'deal',
    band: [14, 46],
    a11y: 'Elm Street lit again. Sriyan holds his deal paper with a green up mark, and Sid holds his purple Moon Tees card.',
  },
  statements: [
    {
      s: 'If you buy an option, you must use it by its end date.',
      a: false,
      explanation: "It's a right, not a must. When the piece fell, Sriyan let his right end and lost only the fee.",
    },
    {
      s: "The seller of an option keeps the fee, even if the option is never used.",
      a: true,
      explanation: 'The fee is paid up front and never comes back. Sid kept it whether Sriyan bought the piece or not.',
    },
    {
      s: "Once its end date passes, an option can't be used, even if the price climbs.",
      a: true,
      explanation: "The right ends on its end date. An owner can wait for a climb back, like in lesson 16. An option can't.",
    },
    {
      s: "An option's buyer can lose much more than the fee.",
      a: false,
      // Not "just lets it end": that undersold losing the whole fee (investor.gov: holders "risk the entire amount").
      explanation: 'The buyer can lose the whole fee, but no more. If the price goes the wrong way, the right ends unused.',
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF18 to IF20 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. A
// "share" is lesson 6's other word for a piece. The correct option is never the unique longest; the wrong ones
// are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers, with its "must" so one answer is defensible. $10 is "she has to buy"
    // with the fee forgotten, $15 "she has to buy", $0 the fee forgotten.
    question: `Example: Ana pays ${usd(C1_FEE)} for the right to buy a share for ${usd(C1_SET)} until May. In May, it's worth ${usd(C1_END)}. How much must Ana lose?`,
    options: [usd(C1_FEE), usd(C1_MUST), usd(C1_BOTH), '$0'],
    correct: 0,
    explanation: `It's a right, not a must, so Ana can let it end instead of paying ${usd(C1_SET)} for ${usd(C1_END)}. Only her ${usd(C1_FEE)} fee is lost no matter what.`,
  },
  {
    // Practice 2's put on new numbers, with the same two beliefs as its wrong options; the right one is shortest.
    question: `Example: Ben pays ${usd(C2_FEE)} for the right to sell a share for ${usd(C2_SET)} until May. When would he use that right?`,
    options: [`If it falls below ${usd(C2_SET)}`, `If it climbs above ${usd(C2_SET)}`, `Always, since he paid ${usd(C2_FEE)}`],
    correct: 0,
    explanation: `A right to sell at a set price is a put. If the share falls below ${usd(C2_SET)}, Ben can still sell it for ${usd(C2_SET)}. If it climbs, he can sell for more without it.`,
  },
  {
    // The toggle's "Too late" with no story names. Each wrong "Yes" is a belief: a rising price revives the
    // right, a right lasts forever, paying for it makes it last. Three options tie at 28 characters.
    question: `Example: Kim has the right to buy a share for ${usd(C3_SET)} until March. In April, it's worth ${usd(C3_LATER)}. Can she still buy it for ${usd(C3_SET)}?`,
    options: ['No, her right ended in March', 'Yes, since the price went up', 'Yes, a right never runs out', 'Yes, she already paid for it'],
    correct: 0,
    explanation: "An option ends on its end date. After March, Kim's right is gone, however high the price climbs.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: the sourced
 * facts are rules (a right, a fee paid up front, the most a buyer can lose, the end date) and "100 shares".
 * Every figure here is a made-up example on a screen tagged "Example" (the story's pill, the toggle's footer, or
 * a question that starts "Example:"); $0 is "nothing lost". A Set, because $300, $60 and $10 each appear in
 * more than one example.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    ...new Set([
      usd(FEE),
      usd(SET),
      usd(UP),
      usd(DOWN),
      usd(P1_FEE),
      usd(P1_SET),
      usd(P1_END),
      usd(P1_MUST),
      usd(P1_BOTH),
      '$0',
      usd(P2_FEE),
      usd(P2_SET),
      usd(C1_FEE),
      usd(C1_SET),
      usd(C1_END),
      usd(C1_MUST),
      usd(C1_BOTH),
      usd(C2_FEE),
      usd(C2_SET),
      usd(C3_SET),
      usd(C3_LATER),
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:17',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '0ce3e7b9', title: 'Pay a Little, Decide Later', reviewedAt: '2026-12-23' },
  num: 17,
  title: 'Pay a Little, Decide Later',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

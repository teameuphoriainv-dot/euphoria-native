/**
 * Investing Fundamentals lesson 21, "Rebalancing Your Portfolio", rewritten for the phone as a SHORT lesson
 * ("When to reset?"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." And for the whole course (2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." Pictures on questions stay
 * full size and their words are cut to fit an iPhone 17 (2026-10-18). This lesson is rewritten IN THE APP ONLY:
 * it replaces the synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw
 * loader, is untouched). It assumes nothing beyond lessons 1 to 20 as the app teaches them and plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money,
 * and nobody in the story is told what to do (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * short/if21/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSONS 19, 9 AND 20. Lesson 9 taught what a reset is (a mix tilts toward stocks when they
 * grow faster, and bringing it back to plan is rebalancing) and how (sell some of what grew, or add new money
 * to what fell behind). This lesson adds only WHEN. It opens on lesson 19's hype, Sid's phone buzzing with
 * everyone buying more stocks, and recalls lesson 9 in one line and one picture (its mix bar, its word
 * "tilted"): a reset goes the other way, less in stocks, not more. Then the question lesson 9 left open: prices
 * move every day, so when does Deon reset? The toggle answers with the SEC's two ways, each picked ahead of
 * time (a date, like every January; or limits, like 40% and 60% around a 50% plan), after the trap of resetting
 * every time, whose trades can bring lesson 20's fees and taxes. One real run (2019 to 2021) shows how far a mix
 * tilts with no trades at all. Lesson 8's "needs no guess" closes the takeaway.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 25 recalls "IF21's yearly reset" and says
 * "reset the mix (IF21), never rebalance" ("Line 5: check weekly, reset the mix yearly"): "reset" is the verb
 * throughout, and the date rule's example is yearly ("like every January"). Lesson 10 kept "even when you sell"
 * for this lesson: true/false 2's reason recalls it from the other side (selling at a gain outside a retirement
 * account can bring tax). Lesson 5 said this lesson recalls 2022's 18%; it no longer does, because 2022 was a
 * year US government bonds fell about as much as stocks (NYU Stern: -17.83% and -18.04%), so it cannot show a
 * tilt. The real run is 2019 to 2021 instead (the lead updates if5.ts's note).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing" (read with curl,
 *    2026-10-21; WebFetch is refused there): "You can rebalance your portfolio based either on the calendar or on
 *    your investments. Many financial experts recommend that investors rebalance their portfolios on a regular
 *    time interval, such as every six or twelve months ... Others recommend rebalancing only when the relative
 *    weight of an asset class increases or decreases more than a certain percentage that you've identified in
 *    advance ... In either case, rebalancing tends to work best when done on a relatively infrequent basis.";
 *    "Before you rebalance your portfolio, you should consider whether the method of rebalancing you decide to
 *    use will trigger transaction fees or tax consequences."; investors "typically do not change their asset
 *    allocation based on the relative performance of asset categories (for example, increasing the proportion of
 *    stocks in one's portfolio when the stock market is hot). Instead, that's when they 'rebalance'"; "By cutting
 *    back on the current 'winners' and adding more of the current so-called 'losers,' rebalancing forces you to
 *    buy low and sell high."; "some of your investments will grow faster than others".
 *    https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
 *  - NYU Stern (Damodaran), histretSP, updated 2026-01-05: S&P 500 including dividends 31.21% (2019), 18.02%
 *    (2020), 28.47% (2021); US T. Bond (10-year) 9.64%, 11.33%, -4.42%; 2022: -18.04% and -17.83%. A mix half in
 *    each at the start of 2019, never reset: 50 x 1.3121 x 1.1802 x 1.2847 = 99.47 and 50 x 1.0964 x 1.1133 x
 *    0.9558 = 58.33, so 99.47 / 157.81 = 63.0% stocks at the end of 2021 (the table's cumulative columns agree:
 *    761,710.83 / 382,870.94 and 8,526.95 / 7,308.65). Lessons 5 to 7 call the S&P 500 "500 big US companies".
 *    https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - Recalled, not re-sourced: lesson 9's tilt, reset and rebalancing (if9.ts, rebuilt 2026-10-21); lesson 19's
 *    hype on Sid's phone (if19.ts); lesson 20's fees (if20.ts); lesson 10's tax inside and outside a retirement
 *    account (if10.ts); lesson 8's "needs no guess" (if8.ts); lesson 1's percent.
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): Vanguard's 0.35% a year; the false "80/20 lost 25% vs 16% in
 * 2022"; the drift-loss sums (12% vs 16%, $13,600 vs $12,000), since lesson 9 already says why a tilt matters;
 * "calendar rebalancing", "threshold rebalancing", "portfolio drift" and "tax-efficient rebalancing" as words;
 * the 5-point band and "more often than every 3 months" (no primary source fetched states them); 401(k)-first
 * selling; the dragSort, buildIt and scenario (they re-ask lesson 9's what and how); "portfolio", "allocation",
 * "overweight" and "underweight".
 *
 * ONE WORD PER IDEA: "mix" (lessons 2, 9, 25); "plan" for the split picked; "tilt" (lesson 9's) for a mix moving
 * off plan on its own; "reset" for bringing it back (lesson 25's word; lesson 9's "rebalancing" recalled once);
 * "limit" for the percent picked ahead of time; "a date" for the calendar way; "ahead of time" for both.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader only while
 * `source.fingerprint` matches the raw synced lesson, exactly as IF5. The pictures reuse IF8's `friday` and
 * `board-bare` frames and IF19's phone and bubbles (if21-story.ts), so IF8's and IF19's art must stay in the
 * repo.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if21-story.ts (Deon is drawn INTO IF8's `friday` frame at (33, 22); the board's bar,
 * limits, calendar and fees stand at if21-story.ts BAR, LIMITS, CAL and FEES). The outer 5px of every frame
 * fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: only
 * `import type`, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if21';
const deckId = (screen: number) => `native:investing-fundamentals:21:s${String(screen)}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each one is
 * named once here, so a question and its explanation can never disagree.
 */
/** Deon's plan (lesson 9's half and half) and the limits he picks around it in the toggle. */
const PLAN = 50;
const LOW = 40;
const HIGH = 60;
/**
 * Practice 2: Ana's and Leo's mixes in June, past Leo's high limit. (Deon's tilted mix in the story and the
 * toggle is a shape with no number said: 70%, if21-props.ts `bar70`, four pixels past the bracket.)
 */
const TILTED = 65;
/** Practice 1: Kai's mix, a little over plan and inside Deon's limits. */
const KAI_NOW = 57;
/** Challenge 1: another plan and its limits, and a mix past the high one. */
const C1_PLAN = 60;
const C1_LOW = 50;
const C1_HIGH = 70;
const C1_NOW = 74;

/*
 * THE REAL RUN (NYU Stern above): a mix half in the 500 big US companies and half in 10-year US government bonds
 * at the start of 2019, never reset, held 63.0% stocks at the end of 2021.
 */
const RUN_END = 63;
const NYU_STERN = 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html';

/*
 * THE STAGE. Lesson 19's Friday, unchanged: Sriyan on the LEFT facing right (teal), Sid on the RIGHT facing left
 * (orchid) with his phone, Deon drawn into the frame, pixel Atlas in the sky. Then lesson 8's cork board, where
 * lesson 9 put Deon's mix. Nobody walks across the stage and no prop crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
/** IF19's spots: Sriyan, Sid, Sid's phone just outside his hand, Atlas in the sky right of the roof. */
const SRI = at(7, 23);
const SID = at(61, 23);
const PHONE = at(57, 31);
const ATLAS_OUT = at(62, 5);
/** Sid walks in from just off stage on the right, his phone 4px ahead on his walk clock (IF19's walk-in). */
const OFF_R = 82;
/** IF19's three brag bubbles over the roof. */
const BRAGS = [at(24, 7), at(36, 5), at(48, 8)] as const;
/*
 * The board (if21-story.ts): the calendar at CAL, the bar at BAR (40x5, rows 22 to 26), the bracket at LIMITS (a
 * row clear of the bar's top), the fees on IF8's shelf at FEES, and pixel Atlas at IF8's board spot (story only).
 */
const CAL = at(6, 14);
const BAR = at(22, 22);
const LIMITS = at(38, 17);
const FEES = at(66, 24);
const ATLAS_BOARD = at(63, 20);
/**
 * Glints, each centred on what it lights (a glint's sparkle is its middle pixel): the stock part's lit top row,
 * the calendar's one gold day (its lit corner at (7, 21)), the top of the bracket's right leg (46, 17).
 */
const GLINT_STOCKS = at(29, 21);
const GLINT_DAY = at(6, 20);
const GLINT_LIMIT = at(45, 16);
/** The bar's two parts named just under it, on the cork (rows 29 to 35.5 at 4x). */
const partLabels = (): StoryLabel[] => [lbl('stocks', 'Stocks', at(20, 29), 'ink'), lbl('bonds', 'Bonds', at(44, 29), 'ink')];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 is lesson 19's hype, back on Sid's
// phone. Beat 2 recalls lesson 9 in one line and one picture (the mix bar tilting toward stocks) and turns it on
// the hype: a reset means less in stocks. Beat 3 is the question this lesson answers. Nobody decides (3.3).
// SEC Beginners' Guide: when "the stock market is hot", "that's when they 'rebalance'"; "some of your investments
// will grow faster than others".
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'When to reset?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'When to reset?',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'friday',
            // Lesson 19's hype, on lesson 19's phone and bubbles. "Keep climbing", never "a great year": a mix
            // that tilts as far as beat 2's in one year is not what real years do (the real run takes three).
            caption: "Stocks keep climbing. Sid's phone buzzes: everyone's buying more stocks!",
            a11y: "A Friday at Moon Tees. Sid walks up holding his phone, which buzzes. Three chat bubbles with green up arrows pop up over the roof. Atlas blinks.",
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              // IF19's own walk-in: the phone 4px ahead of Sid on his walk clock, so it rides at his hand.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, SID.y), at: SID, ms: 900 },
              { actor: 'phone', do: 'enter', walk: true, from: at(OFF_R - 4, PHONE.y), at: PHONE, ms: 900 },
              { actor: 'phone', do: 'play', at: PHONE, atMs: 1150, times: 2 },
              { actor: 'brag-a', do: 'stamp', at: BRAGS[0], atMs: 1300 },
              { actor: 'brag-b', do: 'stamp', at: BRAGS[1], atMs: 1500 },
              { actor: 'brag-c', do: 'stamp', at: BRAGS[2], atMs: 1700 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 2300 },
            ],
          },
          {
            frame: 'board',
            // Lesson 9 in one line, in its own words: "Deon's plan: half stock funds, half bonds"; "His mix tilted
            // toward stocks"; "Bringing a mix back to its plan is called rebalancing", which is where "reset", this
            // lesson's verb, is tied to lesson 9's word. Both of its ways back (sell some stocks, or new money into
            // bonds) leave less in stocks, so "less in stocks, not more" holds for either.
            caption: "Deon's half-and-half mix tilted toward stocks. Lesson 9's rebalancing resets it to plan: less in stocks, not more.",
            a11y: "Deon's board: a bar, half orchid for stocks and half teal for bonds. The orchid part grows past the middle: his mix tilted. Atlas watches.",
            labels: partLabels(),
            cast: [
              still('atlas', ATLAS_BOARD),
              { actor: 'mix', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'mix', do: 'ghost', ghostSprite: 'bar-70', atMs: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 1700 },
            ],
          },
          {
            frame: 'board',
            // The question the toggle answers. "So his mix does too": each day's prices change each part's share.
            caption: 'Prices move every day, so his mix does too. Atlas asks: when does Deon reset it?',
            a11y: 'The tilted bar stays on the board, more orchid than teal. A glint runs over the orchid part. Atlas hops.',
            labels: partLabels(),
            cast: [
              still('atlas', ATLAS_BOARD),
              still('mix', BAR),
              { actor: 'mix', do: 'ghost', ghostSprite: 'bar-70', instant: true },
              { actor: 'glint', do: 'play', at: GLINT_STOCKS, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 900 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: when to reset ─────────────────────────────────────────────────────────────────── */
// The trap first (every time prices move), then the SEC's two ways, each picked ahead of time. Each state puts
// its actors in with an `enter` after 300ms, so the last state's pictures have faded (ACTOR_EXIT_MS 260) before
// anything appears on the same spot, from every chip to every other. A reset is one bar crossfading into
// another, never a bar that grows (AGENTS.md).
// SEC Beginners' Guide: rebalance "on a regular time interval, such as every six or twelve months", or "only when
// the relative weight of an asset class increases or decreases more than a certain percentage that you've
// identified in advance"; "rebalancing tends to work best when done on a relatively infrequent basis"; "consider
// whether the method of rebalancing ... will trigger transaction fees or tax consequences".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'When',
  title: 'When to reset',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'When to reset',
        artKey: ART,
        footer: 'Example plan and limits. The SEC describes both ways.',
        states: [
          {
            chip: 'Every day?',
            frame: 'board',
            // Lesson 20's fees and lesson 10's tax, in one clause each. "Can": not every trade has a fee, and a
            // sale inside a retirement account owes no tax that year (lesson 10).
            caption: 'Prices move every day. Resetting each time means lots of buying and selling, which can bring fees and taxes.',
            a11y: 'A calendar with every day marked in gold beside the bar, kept at half and half. A pile of gold coins grows on the shelf: fees.',
            labels: [...partLabels(), lbl('fees', 'Fees', at(62, 33), 'warn')],
            cast: [
              { actor: 'cal-daily', do: 'enter', at: CAL, atMs: 300, ms: 400 },
              { actor: 'bar-50', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'fees', do: 'enter', from: at(FEES.x, FEES.y - 3), at: FEES, atMs: 900, ms: 400 },
            ],
          },
          {
            chip: 'On a date',
            frame: 'board',
            // The calendar way, yearly: lesson 25's "reset the mix yearly". "However far": a date rule resets
            // even a small tilt, the difference practice 2 asks about.
            caption: 'Or Deon picks a date ahead of time, like every January. He resets then, however much his mix tilted.',
            a11y: 'A calendar with one gold day beside the tilted bar. The gold day glints, and the bar goes back to half orchid, half teal.',
            labels: partLabels(),
            cast: [
              { actor: 'cal-once', do: 'enter', at: CAL, atMs: 300, ms: 400 },
              { actor: 'bar-70', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'glint', do: 'play', at: GLINT_DAY, atMs: 900 },
              { actor: 'bar-70', do: 'ghost', ghostSprite: 'bar-50', atMs: 1400 },
            ],
          },
          {
            chip: 'Past a limit',
            frame: 'board',
            // The limit way. The bracket's legs stand over the bar's 40% and 60% columns; the tilted bar's orchid
            // runs past the right leg, so the reset happens.
            caption: `Or he picks limits ahead. His plan is ${pct(PLAN)} stocks, so he resets only if stocks go above ${pct(HIGH)} or below ${pct(LOW)}.`,
            a11y: "A white bracket marks the limits over the bar. The bar's orchid part runs past the bracket's right leg, which glints, then the bar goes back to half and half.",
            labels: [...partLabels(), lbl('limits', 'Limits', at(34, 9), 'accent')],
            cast: [
              { actor: 'limits', do: 'enter', at: LIMITS, atMs: 300, ms: 400 },
              { actor: 'bar-70', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'glint', do: 'play', at: GLINT_LIMIT, atMs: 1000 },
              { actor: 'bar-70', do: 'ghost', ghostSprite: 'bar-50', atMs: 1500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The real run (NYU Stern above): 63.0% stocks at the end of 2021. "US stocks" are the 500 big US companies
      // (lessons 5 to 7); the bonds are 10-year US government bonds. The still's lower bar is 25 of 40 orchid
      // pixels (62.5%), the honest width.
      title: 'Real years: 2019 to 2021',
      body: `A mix half US stocks, half US government bonds, never reset, ended near ${pct(RUN_END)} stocks.`,
      scene: {
        archetype: 'split',
        accent: 'green',
        explain: "Stocks grew much faster than those bonds. Worked out from NYU Stern's yearly returns for 500 big US companies and government bonds.",
        story: { artKey: ART, still: 'run' },
      },
    },
    {
      kind: 'takeaway',
      // Both ways, in the toggle's words. The explain is the SEC's "relatively infrequent" and lesson 8's "needs
      // no guess" (a date rule reads the calendar, a limit rule the mix).
      body: 'When to reset is picked ahead of time: on a date, or once the mix passes a limit.',
      scene: {
        archetype: 'rulebook',
        accent: 'green',
        explain: 'Either way, the SEC says resets tend to work best when rare. And neither way needs a guess about prices.',
        story: { artKey: ART, still: 'rules' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Apply rung: the toggle's limits on a mix that moved but stayed inside them. Each wrong option is a real belief:
// any move off plan means reset (Reset to 50%), the hype (Buy more stocks). The scene is his bar at 57% with no
// bracket: drawing the limits would answer it.
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Kai's plan is ${pct(PLAN)} stocks. He resets only if stocks go above ${pct(HIGH)} or below ${pct(LOW)}. Now they're ${pct(KAI_NOW)}. What does his rule say?`,
  options: ['Wait for now', `Reset to ${pct(PLAN)}`, 'Buy more stocks'],
  correct: 0,
  explanation: `${pct(KAI_NOW)} is over his plan but not past his ${pct(HIGH)} limit, so his rule says wait. A limit rule leaves small moves alone.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'board',
    band: [14, 40],
    a11y: "Kai's mix on a cork board: a bar a little more orchid, for stocks, than teal, for bonds.",
    labels: partLabels(),
    cast: [still('bar-57', BAR)],
  },
};

// Transfer rung: the two ways side by side on one event. The trap is thinking any rule acts the moment the mix
// passes a limit (Both), or that a date rule is the one that acts (Only Ana).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Ana resets every January. Leo resets only past his ${pct(HIGH)} limit. In June, both mixes reach ${pct(TILTED)} stocks. Who resets in June?`,
  options: ['Only Leo', 'Only Ana', 'Both', 'Neither'],
  correct: 0,
  explanation: `Leo's rule is a limit, and ${pct(TILTED)} is past his ${pct(HIGH)}, so he resets now. Ana's rule is a date, so she waits for January.`,
  explainWhenRight: true,
  // Ana's calendar on the left, Leo's limits over a bar on the right, as the question states it (past his limit).
  scene: {
    artKey: ART,
    frame: 'board',
    band: [8, 42],
    a11y: "A calendar with one gold day, marked Ana. A bar under a white bracket, its orchid part past the bracket's right leg, marked Leo.",
    labels: [lbl('ana', 'Ana', at(8, 31), 'accent'), lbl('leo', 'Leo', at(36, 31), 'ink')],
    cast: [still('cal-once', CAL), still('limits', LIMITS), still('bar-65', BAR)],
  },
};

// Whole-lesson retrieval with lessons 9, 19, 20, 10 and 8 in it, balanced 2 true and 2 false, each explaining
// itself: a tilt with no trades (lesson 9; the real run), the cost of resetting every time (lesson 20's fees,
// lesson 10's tax; SEC), a reset while the crowd buys (lesson 19; SEC "buy low and sell high"; worded as the
// crowd's belief, not as story beat 2's line, so it is not a phrase match), and a rule that needs no guess
// (lesson 8).
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the two ways, a calendar and the limits.
  scene: {
    artKey: ART,
    frame: 'rules',
    a11y: 'A calendar with one gold day, beside a bar of half orchid and half teal under a white bracket.',
  },
  statements: [
    {
      s: 'A mix can tilt toward stocks even if no one buys or sells.',
      a: true,
      explanation: `When stocks grow faster than bonds, their share grows. From 2019 to 2021, a half-and-half mix reached about ${pct(RUN_END)} stocks.`,
    },
    {
      s: 'Resetting every time prices move costs nothing extra.',
      a: false,
      explanation: 'Each reset means buying and selling. That can bring fees (lesson 20), and selling at a gain outside a retirement account can bring tax (lesson 18).',
    },
    {
      s: "When everyone's buying stocks, resetting a mix tilted toward stocks means buying more of them.",
      a: false,
      explanation: 'A reset goes back to plan, so less in stocks, even while the crowd buys more (lesson 19). The SEC calls it buying low and selling high.',
    },
    {
      s: 'A date rule or a limit rule works without a guess about where prices go next.',
      a: true,
      explanation: "A date rule reads the calendar, and a limit rule reads the mix. Neither needs a guess, like Deon's Friday plan in lesson 8.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ─── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1 turned over: now the mix IS past a limit. "Wait: it's inside" is the slip of not checking the
    // limit; "Wait for January" mixes up the two ways; "Buy more stocks" is the hype.
    question: `Example: a mix's plan is ${pct(C1_PLAN)} stocks. It resets only if stocks go above ${pct(C1_HIGH)} or below ${pct(C1_LOW)}. Stocks reach ${pct(C1_NOW)}. What now?`,
    options: [`Reset back to ${pct(C1_PLAN)}`, "Wait: it's inside the limits", 'Buy more stocks', 'Wait for January'],
    correct: 0,
    explanation: `${pct(C1_NOW)} is past the ${pct(C1_HIGH)} limit, so the rule says reset, back to the ${pct(C1_PLAN)} plan. A limit rule acts once a limit is passed.`,
  },
  {
    // The trap of the toggle's first chip. SEC Beginners' Guide: "transaction fees or tax consequences";
    // "rebalancing tends to work best when done on a relatively infrequent basis".
    question: 'Why might someone reset their mix once a year, not every time prices move?',
    options: ['Resets can bring fees and taxes', 'Prices only move once a year', 'A mix can never tilt within a year', 'Resetting more often is illegal'],
    correct: 0,
    explanation: 'Every reset means buying and selling, which can bring fees and taxes. The SEC says resets tend to work best when done rarely.',
  },
  {
    // The real run, and why. NYU Stern histretSP (above). "Someone bought more stocks" is the belief that a tilt
    // needs trades; "Its plan changed" mixes up the plan and the mix.
    question: `A mix began 2019 half US stocks, half US government bonds. Never reset, it ended 2021 near ${pct(RUN_END)} stocks. Why?`,
    options: ['Stocks grew faster than bonds', 'Someone bought more of its stocks', 'Bonds were sold each year', `Its plan changed to ${pct(RUN_END)}`],
    correct: 0,
    explanation: 'Stocks grew much faster than those bonds, so their share of the mix grew with no trades at all. That is how a mix tilts.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The one real figure is the run's end
 * share, worked out from NYU Stern's yearly returns. Every other figure is a made-up example on a screen tagged
 * "Example" (the toggle's footer, or a question that starts "Example:").
 */
export const figures: NativeFigures = {
  real: [{ figure: pct(RUN_END), source: NYU_STERN }],
  examples: [...new Set([PLAN, LOW, HIGH, TILTED, KAI_NOW, C1_PLAN, C1_LOW, C1_HIGH, C1_NOW].map(pct))],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:21',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'd9816745', title: 'Rebalancing Your Portfolio', reviewedAt: '2026-10-21' },
  num: 21,
  title: 'Rebalancing Your Portfolio',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

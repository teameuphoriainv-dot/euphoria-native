/**
 * Investing Fundamentals lesson 23, "The Power of Long-Term Investing", rewritten for the phone as a SHORT
 * lesson ("Sell and wait?"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." And for the whole course (2026-10-20): "finish IF and polish it to
 * perfection (the non story lessons) to ensure they build up properly and make sense." This lesson is rewritten
 * IN THE APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own
 * (courseIndex.ts, the raw loader, is untouched). It assumes nothing beyond lessons 1 to 22 as the app teaches
 * them and plain teen language; every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says
 * what to do with money, and nobody in the story decides (3.3); no em or en dashes (section 4). Build spec:
 * scratchpad short/if23/spec.md (v2, 2026-10-21).
 *
 * HOW IT BUILDS ON LESSON 22. It opens where lesson 22 ended, in the Moon Tees garage, on that lesson's last
 * point: checking a company "can't promise a gain", and a checked company can still "fall with the whole
 * market". Now such a drop hits Sid's fund (lesson 6: an ETF that copies the S&P 500), and Sid wants to
 * sell now and buy back "once it feels calm": lesson 8's market timing, recalled by name in one caption, with
 * Sriyan's question-mark bubble (lesson 19's) standing for the question he asked Sid in lesson 8. The one new
 * idea answers Atlas's question: WHEN the climb back has tended to come. Lesson 19 already taught that selling
 * after a drop makes the loss final; this lesson adds that the biggest rises have often come right after the
 * worst drops, before it felt calm, and that over every 20 years the good years made up for the bad. Lesson 2's
 * 20-year row and lesson 16's spring 2020 are recalled in one line each, never re-taught.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 19 left "best and worst days and time in the
 * market" to this lesson: the days card and the takeaway. Lesson 8 named market timing because this lesson
 * leans on it: story beat 2. Lesson 24 (rebuilt 2026-10-21) recalls only this lesson's takeaway, "time
 * only helped money that stayed in" (its story beat 1), and this lesson's beat 1 picture. The old IF23's "+6.4%
 * worst 20 years" and its 1-year range are not taught here (the period is "since 1928, counting dividends").
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. None is a $ or
 * % figure, so `figures.real` is empty: every dollar figure is a made-up example.
 *  - FRED (Federal Reserve Bank of St. Louis), series SP500: the S&P 500's daily close, "a price index and not
 *    a total return index", 10 years of daily history (https://fred.stlouisfed.org/series/SP500; the CSV,
 *    https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500, fetched 2026-10-21: 2,512 closes, 2016-10-21 to
 *    2026-10-20). Counted from it (spec.md, scripts/days.py): the 10 best days were 2018-12-26; 2020-03-02,
 *    03-10, 03-13, 03-17, 03-24, 03-26, 04-06; 2022-11-10; 2025-04-09. The 10 worst were 2020-02-27, 03-09,
 *    03-11, 03-12, 03-16, 03-18, 04-01, 06-11; 2025-04-03, 04-04. 8 of the 10 best came 1 to 8 days after one
 *    of the 10 worst. The very best, 2025-04-09 (+9.52%), came 5 days after 2025-04-04 (-5.97%).
 *  - NYU Stern (Damodaran), histretSP, updated 2026-01-05, "S&P 500 (includes dividends)", 1928 to 2025
 *    (https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html). Counted from it
 *    (scripts/nyu.py): all 79 twenty-year stretches, 1928-1947 to 2006-2025, ended higher (the worst, 1929 to
 *    1948, about 1.6 times its start); every one had at least 2 down years; 2006 to 2025 had 3: 2008, 2018, 2022.
 *    Price only, 1929 to 1948 ended lower, which is why every string says "counting dividends" and the card's
 *    explain names lesson 16's 1929 line ("Not counting dividends, US stocks took over 20 years to climb back").
 *  - FINRA, "What Is Market Timing?" (2025-06-10): "If you exit your positions during a sharp selloff that
 *    proves temporary, you very well might miss a subsequent recovery and rally."; "Some of the top trading days
 *    end up occurring during periods of greater volatility." https://www.finra.org/investors/insights/market-timing
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the hook's range chart (1, 5, 10 and 20 years, -43% to +54%,
 * +6.4% to +17.9%; its low ends came from a later start than 1926), "73% of years", J.P. Morgan's $10,000,
 * $61,685, $28,260 and "7 of the 10 best days" (no official page; FRED's own closes give the same kind of fact),
 * $300 a month to $1.9 million (wrong as written; lessons 1 and 3 own growth on growth), the 60/40 row,
 * professional managers, "buying at a 30% discount", and the words holding period and time in the market.
 *
 * ONE WORD PER IDEA: "drop" for a fall, "climb back" and "rise" for coming back (lesson 19's words), "jump" for
 * one big rise, "best day" and "worst day" for the market's biggest one-day rise and fall, "piece" of a fund
 * (lesson 6), "feels calm" for the moment Sid waits for, "market timing" named once (lesson 8's word).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Every picture is if23-story.ts,
 * which reuses IF4's garage and bench, IF6's piece of Sid's fund and IF19's dots and thought bubble.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if23-story.ts and if23-places.ts (Deon is drawn INTO IF4's garage at DEON_AT (33, 22)).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if23';
const deckId = (screen: number) => `native:investing-fundamentals:23:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up. The
 * chalk line in if23-places.ts is drawn to these prices on a zero-based scale ($100 row 20, $90 row 22, $70
 * row 27), so a change here means redrawing CHART there.
 */
/** The toggle: one piece of Sid's fund before the drop, at the low, after the jump, and once it feels calm. */
const START = 100;
const LOW = 70;
const JUMP = 90;
const CALM = START;
const SOLD_LESS = CALM - LOW; // 30: what selling at the low to wait would leave him short
/** Practice 1, the toggle faded to new numbers (the same 0.7 drop). */
const P1_START = 50;
const P1_LOW = 35;
const P1_GAP = P1_START - P1_LOW; // 15, the answer
/** Challenge 1, the same rule with no story names. */
const C1_START = 80;
const C1_LOW = 60;
const C1_GAP = C1_START - C1_LOW; // 20, the answer

/*
 * THE STAGE. Lesson 22's garage, unchanged, so a learner who met them there knows them by side and colour:
 * Sriyan on the LEFT facing right (teal), Sid on the RIGHT facing left (orchid), Deon drawn into the frame at his
 * bench. Nobody walks across the stage and nothing is handed across a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
/** Sid's 5x6 piece of his fund rests just OUTSIDE his hand, touching it edge to edge (lesson 22's spot). */
const SID_HAND5 = at(54, 33);
/** Sid walks in from just off stage on the right. */
const OFF_R = 82;
/**
 * Pixel Atlas: in the garage between the window and the lamp, and over the slate's empty right half. In the garage
 * he sits 3 px higher and right of lesson 22's (21, 6) (ink x 24..35, rows 5..15), so Sriyan's thought bubble has
 * plain wall under him: over the window (lesson 19's own spot) it merged with the moon and the sill at phone size.
 */
const ATLAS_IN = at(24, 4);
const ATLAS_BOARD = at(54, 16);
/**
 * Sriyan's 7x8 thought bubble (x 22..28, rows 17..24): right of the window, its tail down toward his head. Its
 * stamp swells it by about 0.7 px a side, so it starts a row below Atlas's ink (story-motion-pin).
 */
const THINK = at(22, 17);
/** Floor labels sit at y 46 (rows 46 to 53), below every foot and clear of the bottom feather (row 55). */
const FLOOR = 46;
/** Under Sid, kept through beats 1 and 2 (one id, so it stays put). x 46: its pill ends near x 70, clear of the feather. */
const DOWN_LABEL: StoryLabel = { id: 'down', text: 'Fund down', at: at(46, FLOOR), tone: 'warn' };
/*
 * On the chalkboard (if23-places.ts CHART): the line starts on row 20 ($100) at x 13, bottoms out at (33, 27)
 * ($70), jumps to (36, 22) ($90) and ends at (68, 20). The 3x3 dots centre on the low and the end; each label
 * sits beside its point, never on the chalk line.
 */
const DOT_LOW = at(32, 26);
const DOT_END = at(67, 19);
const LABEL_START = at(13, 23);
const LABEL_LOW = at(29, 30);
const LABEL_JUMP = at(38, 21);
const LABEL_SOLD = at(22, 30);
const LABEL_STAYED = at(42, 11);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 is lesson 22's last point in one
// line, beat 2 lesson 8's word in one line, and beat 3 turns Sid's plan into the lesson's question, which the
// toggle on screen 2 answers with a made-up week and the idea cards with real data. Nobody decides (3.3).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Sell and wait?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Sell and wait?',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            // Lesson 22's takeaway explain, recalled: "Even a company that passes every check can lose money or
            // fall with the whole market." Sid's fund copies the S&P 500 (lesson 6), so such a drop hits it.
            caption: "Lesson 22's checks can't stop a drop that hits the whole market. Now one hits Sid's fund.",
            a11y: 'Back in the Moon Tees garage, Sid walks in holding a striped card, a piece of his fund. It turns grey. Sriyan and Deon look on.',
            labels: [DOWN_LABEL],
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              // The piece rides his hand on the walk: the same start offset, length and gait as his walk, so it is
              // carried (fp-sid-walk gives it his walk clock), never sliding through him.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'fp-sid', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              // Lesson 6's own "bad year" for a fund piece: every stripe grey. One actor with a ghost twin.
              { actor: 'fp-sid', do: 'ghost', ghostSprite: 'fp-sid-dim', atMs: 1300 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 1700 },
            ],
          },
          {
            frame: 'garage',
            // Lesson 8: Sid waited for the cheapest Friday, Sriyan asked how he would know, and the card named it:
            // "Market timing: Trying to guess the best moment to buy or sell". Sid's plan needs two such guesses.
            caption: "Sid wants to sell now and buy back once it feels calm. Sriyan thinks: isn't that lesson 8's market timing?",
            a11y: "Sid holds his grey piece of the fund. A thought bubble with a question mark pops up over Sriyan's head. Atlas blinks.",
            labels: [DOWN_LABEL],
            cast: [
              still('atlas', ATLAS_IN),
              still('sriyan', SRI),
              still('sid', SID),
              still('fp-sid', SID_HAND5),
              { actor: 'fp-sid', do: 'ghost', instant: true, ghostSprite: 'fp-sid-dim' },
              { actor: 'think', do: 'stamp', at: THINK, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_IN, atMs: 900 },
            ],
          },
          {
            frame: 'board-drop',
            // The question the deck answers. "Past drops": the idea cards answer it with real ones, not Sid's.
            caption: 'Atlas asks: after past drops, when did the biggest rises come? Before it felt calm, or after?',
            a11y: "On the garage chalkboard, the price of a piece of Sid's fund falls fast in chalk. Atlas floats beside it, waiting.",
            cast: [still('atlas', ATLAS_BOARD), { actor: 'atlas', do: 'play', at: ATLAS_BOARD, atMs: 600 }],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: what waiting for calm can miss ────────────────────────────────────────────────── */
// The worked example (a made-up week on the board), then the real pattern behind it (FRED), then the long view
// (NYU Stern), then the takeaway. Each toggle state is its own frame (the chalk line drawn as far as the state),
// so the line never moves like a price (AGENTS.md); the dots stamp in after 300ms, once the last state's have
// faded (ACTOR_EXIT_MS 260).
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Staying in',
  title: 'What waiting for calm can miss',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "A scary time for Sid's fund",
        artKey: ART,
        // Lessons 16 and 19: a climb back has no set time ("can take years"), so the example's quick one is
        // never read as the rule.
        footer: 'Example prices. Real climbs back have taken days to years.',
        states: [
          {
            chip: 'The drop',
            frame: 'board-drop',
            // The labels carry the prices; the caption carries the meaning (say it once). "A few weeks", not "one
            // week": a fund of 500 companies falling 30% in a week would be unlike any real week (spring 2020 took
            // about five weeks to fall a third), and an example should look like the real thing.
            caption: "In a few scary weeks, a piece of Sid's fund drops fast.",
            a11y: "On the chalkboard, the price of a piece of Sid's fund runs flat at 100 dollars, then falls fast to 70.",
            labels: [
              { id: 'start', text: usd(START), at: LABEL_START, tone: 'ink' },
              { id: 'low', text: usd(LOW), at: LABEL_LOW, tone: 'warn' },
            ],
          },
          {
            chip: 'The jump',
            frame: 'board-jump',
            // FINRA: "Some of the top trading days end up occurring during periods of greater volatility."
            caption: 'Days later, while it still feels scary, it jumps most of the way back. The biggest rise came early.',
            a11y: 'A few days after the low of 70 dollars, the chalk line jumps straight back up to 90.',
            labels: [
              { id: 'low', text: usd(LOW), at: LABEL_LOW, tone: 'warn' },
              { id: 'jump', text: usd(JUMP), at: LABEL_JUMP, tone: 'accent' },
            ],
          },
          {
            chip: 'Calm',
            frame: 'board-calm',
            // Sold at $70 and waiting, he has $70; staying in, his piece is back to $100. Lesson 19 taught that a
            // sale makes the drop final; what is new is that the climb back came before the calm he waited for.
            caption: `Once it feels calm, it's back where it began. Had Sid sold at the low, he'd have ${usd(SOLD_LESS)} less.`,
            a11y: 'The line climbs on, slower, back to where it began. An amber dot marks the low at 70 dollars, a gold dot the end at 100.',
            labels: [
              { id: 'sold', text: `Sold: ${usd(LOW)}`, at: LABEL_SOLD, tone: 'warn' },
              { id: 'stayed', text: `Stayed: ${usd(CALM)}`, at: LABEL_STAYED, tone: 'accent' },
            ],
            cast: [
              { actor: 'dot-sold', do: 'stamp', at: DOT_LOW, atMs: 300 },
              { actor: 'dot-stayed', do: 'stamp', at: DOT_END, atMs: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // FRED SP500 daily closes, 2016-10-21 to 2026-10-20 (header): 8 of the 10 best days came 1 to 8 days after
      // one of the 10 worst. "Best day": the biggest one-day rise; the explain says so. Spring 2020 is lesson 16's.
      title: '10 years of best and worst days',
      body: "8 of the S&P 500's 10 best days came within 2 weeks after one of its 10 worst.",
      scene: {
        archetype: 'concentrate',
        accent: 'green',
        explain: 'Green: its 10 biggest one-day rises. Amber: its 10 biggest falls. Most came in spring 2020 (lesson 16). FRED data, Oct 2016 to Oct 2026.',
        story: { artKey: ART, still: 'days' },
      },
    },
    {
      kind: 'idea',
      // NYU Stern histretSP, S&P 500 including dividends, 1928 to 2025 (header): all 79 twenty-year stretches ended
      // higher, and each had at least 2 down years. The picture is the real 2006 to 2025 (down 2008, 2018, 2022).
      // Lesson 2 taught "No 20-year stretch in US history ended with a loss"; this card adds the down years in it.
      title: 'Every 20 years had down years',
      body: 'Since 1928, counting dividends, every 20-year stretch of the S&P 500 still ended higher.',
      scene: {
        archetype: 'patience',
        accent: 'green',
        // Lesson 16's "Not counting dividends, US stocks took over 20 years to climb back to their 1929 high" is
        // named, so the two lines never read as a clash. "The past is not a promise" is lesson 16's own line.
        explain: "Like 2006 to 2025: down in 2008, 2018 and 2022, higher at the end. Lesson 16's 1929 climb back didn't count dividends. Source: NYU Stern.",
        story: { artKey: ART, still: 'twenty' },
      },
    },
    {
      kind: 'takeaway',
      // The lesson's one idea, in the words the true/false and challenge 3 recall. A past-tense fact, never a rule
      // for the learner's money (3.3). FINRA: selling in a sharp selloff that proves temporary "might miss a
      // subsequent recovery and rally".
      body: 'Over time, good years made up for bad ones. That only helped money that stayed in.',
      scene: {
        archetype: 'growth',
        accent: 'green',
        explain: 'Selling to wait for calm can miss the best days, which often came soon after the worst.',
        story: { artKey: ART, still: 'long' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each fits under its full-size picture on an iPhone 17
// (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: the toggle's worked example ($100 to $70 and back) faded into new numbers with the same 0.7 drop,
// so copying $30 is not possible. Each wrong option is a real slip: selling dodged the drop (Mia, by $15), and
// the drop was the same for both, so they match (They have the same). "Ana, by $15" and "Mia, by $15" are the
// same length, so the right option is never the unique longest.
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia and Ana each own a ${usd(P1_START)} piece of a fund. It drops to ${usd(P1_LOW)} and Mia sells. Later it's back to ${usd(P1_START)}. Who has more?`,
  options: [`Ana, by ${usd(P1_GAP)}`, `Mia, by ${usd(P1_GAP)}`, 'They have the same'],
  correct: 0,
  explanation: `Ana stayed in, so her piece climbed back to ${usd(P1_START)}. Mia sold at the low and has ${usd(P1_LOW)}. Selling didn't undo the drop.`,
  explainWhenRight: true,
  // The toggle's last board, its line back where it began, with no dots or labels: the shape, not the answer.
  scene: {
    artKey: ART,
    frame: 'board-calm',
    a11y: 'On the garage chalkboard, a chalk line runs flat, falls fast, jumps most of the way back, then climbs on to where it began.',
  },
};

// Apply rung: the real pattern (the days card) on a NEW person, so the question is not the story's own Sid case
// asked back. Each wrong option is a real belief: prices wait for calm before rising, and selling undoes the drop
// (lesson 19). FINRA: exiting "during a sharp selloff that proves temporary, you very well might miss a
// subsequent recovery and rally". "Might": a climb back is never promised (lesson 19).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: 'Max sells his fund after a big drop, to buy back once it feels calm. What might he miss?',
  options: ['Some of the best days', "Nothing, prices rise only once it's calm", 'Nothing, selling undoes the drop'],
  correct: 0,
  // Both wrong beliefs answered, since the reason shows after a wrong pick too: the sale (lesson 19) and the calm.
  explanation: "Selling doesn't undo a drop, and big rises don't wait for calm: 8 of the S&P 500's 10 best days in 10 years came within 2 weeks after one of its 10 worst.",
  explainWhenRight: true,
  // A falling line, the moment Max sells, before anything climbs: a jump on the board would answer the question.
  scene: {
    artKey: ART,
    frame: 'board-drop',
    a11y: 'On the garage chalkboard, the price of a piece of a fund runs flat, then falls fast in chalk.',
  },
};

// Whole-lesson retrieval with lessons 22 and 8 in it: the long view (statement 1), the best days (2), lesson 22's
// limit (3) and lesson 8's "nobody knows ahead" (4), balanced 2 true and 2 false, each explaining itself.
// NYU Stern (1); FRED (2); lesson 22's takeaway explain (3); lesson 8's market timing explain (4).
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The 20-year card's picture: the real 2006 to 2025, three amber down years among seventeen green.
  scene: {
    artKey: ART,
    frame: 'twenty',
    a11y: "A row of twenty small cards on Deon's bench, one for each year from 2006 to 2025: seventeen green up years, three amber down years.",
  },
  statements: [
    {
      s: 'Every 20-year stretch of the S&P 500 since 1928 had some down years.',
      a: true,
      explanation: 'Every one had at least 2. Counting dividends, the good years in each still made up for them.',
    },
    {
      s: "From 2016 to 2026, the S&P 500's best days mostly came in calm times, far from its worst days.",
      a: false,
      explanation: '8 of its 10 best days came within 2 weeks after one of its 10 worst days, while it still felt scary.',
    },
    {
      s: "If a company passes every check, a drop that hits the whole market can't hit it.",
      a: false,
      explanation: "Lesson 22: checking can't promise a gain. A checked company can still fall with the whole market.",
    },
    {
      s: 'Nobody knows ahead of time which days will be the best ones.',
      a: true,
      explanation: "Lesson 8: past prices don't tell you future ones. Money that stays in gets the best days and the worst.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers. Kai and Jo are new people, not story names. "Jo, by $20" is shorter than
    // "Kai, by $20", so the right option is never the unique longest.
    question: `Example: Kai and Jo each own an ${usd(C1_START)} piece of a fund. It drops to ${usd(C1_LOW)} and Kai sells. Later it's back to ${usd(C1_START)}. Who has more?`,
    options: [`Jo, by ${usd(C1_GAP)}`, `Kai, by ${usd(C1_GAP)}`, 'They have the same'],
    correct: 0,
    explanation: `Jo stayed in, so her piece climbed back to ${usd(C1_START)}. Kai sold at the low and has ${usd(C1_LOW)}. Selling didn't undo the drop.`,
  },
  {
    // The days card's pattern, as a why. FRED (header).
    question: "Why is it hard to skip a market's worst days but still catch its best days?",
    options: ['The best often came soon after the worst', 'The worst days are announced a week ahead', "The best days only come once it's calm", 'Best and worst days are years apart'],
    correct: 0,
    explanation: "In 10 years of S&P 500 data, 8 of the 10 best days came within 2 weeks after one of the 10 worst. Nobody knows ahead which day is which.",
  },
  {
    // The 20-year card and the takeaway, as a why. NYU Stern (header): every stretch had at least 2 down years,
    // 2008's was -36.55%, so "each down year lost very little" is false, and the premise rules out "never fell".
    question: 'Every 20-year stretch of the S&P 500 since 1928 had down years, yet each ended higher, counting dividends. Why?',
    options: ['Good years made up for bad ones', 'Its prices never fell in those years', 'Each down year lost very little', 'Dividends paid back each loss'],
    correct: 0,
    // NYU Stern: 2008 returned -36.55% WITH dividends, so "over a third" answers the dividends belief too.
    explanation: 'Down years came in every stretch. Even counting dividends, 2008 lost over a third. Over 20 years, the good years made up for them.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The real facts are counts and years
 * (8 of 10 best days, every 20-year stretch since 1928), so no real $ or % figure appears. Every dollar figure is
 * a made-up example on a screen tagged "Example" (the toggle's footer, or a question that starts "Example:").
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(START),
    usd(LOW),
    usd(JUMP),
    usd(SOLD_LESS),
    usd(P1_START),
    usd(P1_LOW),
    usd(P1_GAP),
    usd(C1_START),
    usd(C1_LOW),
    usd(C1_GAP),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:23',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'e89778c6', title: 'The Best Days Hide Near the Worst', reviewedAt: '2026-12-23' },
  num: 23,
  title: 'The Best Days Hide Near the Worst',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

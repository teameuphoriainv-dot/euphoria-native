/**
 * Investing Fundamentals lesson 24, "Paper Trading: Build Your Portfolio", rewritten for the phone as a SHORT
 * lesson ("A month of practice"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." He approved lesson 5 built this way and asked for the rest. For the whole
 * course (2026-10-20): "finish IF and polish it to perfection (the non story lessons) to ensure they build up
 * properly and make sense." Pictures on questions stay full size and their words are cut to fit an iPhone 17
 * (2026-10-18). This lesson is rewritten IN THE APP ONLY: the website keeps its own (courseIndex.ts, the raw
 * loader, is untouched). It assumes nothing beyond lessons 1 to 23 as the app teaches them and plain teen
 * language; every made-up story is tagged as an example (CONSTITUTION 3.1); nothing says what to buy or do with
 * money, and the practice money is pretend from start to end (3.3; lesson 25: practice money only, no account,
 * no firm); no em or en dashes (section 4). Build spec: scratchpad short/if24/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSONS 19 AND 23. It opens in the Moon Tees garage on lesson 23's picture (Sid walks in and
 * his piece of his fund turns grey) and its takeaway in one line ("time only helped money that stayed in"),
 * then names the gap that lesson leaves: in drops, Sid wanted to sell (lesson 23) and Deon sold Skyhop (lesson
 * 19). Knowing is not the same as doing, so the one new idea is a way to find out, with nothing real to lose: a
 * month of practice with pretend money at real prices. Its three rules are lesson 19's lessons put to work: a
 * reason written before each trade (lesson 19: "A plan made in calm times decides first"), a check-in once a
 * week, not all day (lesson 19: a drop "can push people to sell"; the real data card says why seeing more drops
 * matters), and a journal of what each did and felt. Lesson 9's 3-fund mix and lesson 6's S&P 500 are recalled
 * in one line, never re-taught. Only then is it named: paper trading.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 25 opens on day 30 of this month ("Sid, Sriyan
 * and Deon finish a month of practice: pretend money, real prices, a journal each") and recalls, in these words:
 * the practice run and the journal (story beats 2 and 3, the journals IF25 draws), the S&P 500 comparison on day
 * 30 (beat 3), "a reason before a trade" (the toggle's first chip), the weekly check-in, "check in" (its second
 * chip; lesson 25's Deon "checked all day"), that a journal can show a pattern (its third chip), and "mix", never
 * portfolio. Its practice people keep their roles: Ana checks weekly and Ben all day (practice 2), Mia reads her
 * journal for a pattern (challenge 1). What a month's result against the S&P 500 can and can't say is left to
 * lesson 25 (its screens 2 to 4). The old phone lesson's tickers, 110 minus age and fund counts are gone, as
 * lesson 9 asked (its header): nothing recalls them.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - FRED (Federal Reserve Bank of St. Louis), series SP500, the S&P 500's daily close, a price index, 10 years
 *    of daily history (https://fred.stlouisfed.org/series/SP500; the CSV,
 *    https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500, fetched 2026-10-21: 2,512 closes, 2016-10-21 to
 *    2026-10-20, no gap over 5 days). Counted from it (spec.md, scripts/days.py): from 2017 to 2025 it fell on
 *    1,016 of 2,262 days (44.9%, "about 45%"); year by year (last close to last close) it fell only in 2018
 *    (-6.24%) and 2022 (-19.44%), 2 of those 9 years (with dividends too: NYU Stern histretSP has 2018 -4.23% and
 *    2022 -18.04%). Weeks: 193 of 469 fell; months: 33 of 108. May 2025 (the picture, months.py): 9 of its 21
 *    days fell, and the month rose 6.15%.
 *  - Thaler, Tversky, Kahneman and Schwartz (1997), "The Effect of Myopia and Loss Aversion on Risk Taking: An
 *    Experimental Test", Quarterly Journal of Economics 112(2), 647 to 661, abstract: "The investors who got the
 *    most frequent feedback (and thus the most information) took the least risk."
 *    https://academic.oup.com/qje/article-abstract/112/2/647/1870864 . Background for the second chip and
 *    practice 2 (seeing more drops, and lesson 19's loss aversion, can push people to sell); never shown.
 *  - What paper trading is: the synced lesson's own definition ("Simulated investing using virtual money at real
 *    market prices"), in plain words. No SEC, FINRA or investor.gov page defines it (searched 2026-10-21).
 *  - Recalled, not re-sourced: lesson 2's squares (26 of 98 years, 5 of 89 ten-year and 0 of 79 twenty-year stretches lost money, native-lessons/if2.ts); lesson
 *    6's S&P 500 and Sid's fund; lesson 8's "nobody knows the best moment ahead" (if8.ts); lesson 9's 3-fund mix
 *    (if9.ts); lesson 19's Skyhop sale, loss aversion and "A plan made in calm times decides first" (if19.ts,
 *    Nobel 2002 and FINRA there); lesson 23's takeaway and Sid's wish to sell (if23.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing, Rec. 7 deep questions); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the vocab part (paper trading is named once, in the takeaway;
 * trade rationale, investment journal and benchmark are said in plain words); tickers (VTI, VXUS, BND, SPY),
 * "15,000+ securities" and "0.04%"; 110 minus age and the 55/37/8 split; $100,000 of pretend cash, the 4-week
 * challenge, the 5% drift rebalance, the dragSort and buildIt; the hook's Wall Street firms and "3x more likely
 * to panic-sell" (unsourced); the day-30 scenario (1.8% vs 2.4%) and "not a grade" (lesson 25 teaches it); any
 * simulator, account or firm by name.
 *
 * ONE WORD PER IDEA: "practice" and "paper trades" for the activity ("paper trading" named once, in the
 * takeaway); "pretend money" and "real prices", always as a pair at first; "mix" (lessons 2, 9 and 25), never
 * portfolio; "journal"; "check in" (lesson 25's word); "drop" for a fall (lessons 19 and 23); "plan" (lesson 19).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader only while
 * `source.fingerprint` matches the raw synced lesson, exactly as IF5. Every picture is if24-story.ts, which reuses
 * IF4's garage and bench, IF23's grey fund piece and chalkboard, and IF25's journals and calendar icon, so those
 * modules must stay in the repo.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if24-story.ts and if24-places.ts (Deon is drawn INTO IF4's garage at DEON_AT (33, 22)).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: only `import type`, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if24';
const deckId = (screen: number) => `native:investing-fundamentals:24:s${String(screen)}`;

/*
 * THE ONE REAL FIGURE (FRED SP500, header): from 2017 to 2025 the S&P 500 fell on 1,016 of 2,262 days, 44.9%,
 * said "about 45%"; and in 2 of those 9 years (2018 and 2022). There are no made-up figures: the story and the
 * practice people carry no dollar amounts.
 */
const DOWN_DAYS_PCT = 45;
const DOWN_YEARS = 2;
const YEARS = 9;
const pct = (n: number) => `${String(n)}%`;
const FRED_SP500 = 'https://fred.stlouisfed.org/series/SP500';

/*
 * THE STAGE. The garage of lessons 22, 23 and 25, unchanged, so a learner knows the friends by side and colour:
 * Sriyan on the LEFT facing right (teal), Sid on the RIGHT facing left (orchid), Deon drawn into the frame at his
 * bench. Nobody walks across the stage and nothing is handed across a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** In a question scene every cue is drawn at its rest, so `instant` is implied (as IF25). */
const rest = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
/** A held thing rests just OUTSIDE the hand, edge to edge (IF25's spots): Sriyan's at 21, Sid's 5-wide at 54. */
const SRI_HOLD = at(21, 33);
const SID_HOLD = at(54, 33);
/** Deon's journal stands on the bench in front of his apron (IF25's DEON_BOOK). */
const DEON_BOOK = at(35, 30);
/** Sid walks in from just off stage on the right. */
const OFF_R = 82;
/** Pixel Atlas between the moon window and the lamp (IF4's and IF25's spot): ink x 22 to 33, rows 7 to 17. */
const ATLAS = at(21, 6);
/** The pretend coin, 6x6, under Atlas between Sriyan and Deon: x 25 to 30, rows 19 to 24, clear of both. */
const COIN = at(25, 19);
/** Floor labels sit at y 46 (rows 46 to 52.5 at 4x), below every foot and clear of the bottom feather. */
const FLOOR = 46;
/** Under Sid, kept from lesson 23's beat 1 (its spot): the pill ends near x 70, clear of the feather. */
const DOWN_LABEL: StoryLabel = { id: 'down', text: 'Fund down', at: at(46, FLOOR), tone: 'warn' };
/*
 * Sriyan's practice journal close up (if24-places.ts): rule slot k at (15, 18 + 5k), 5x4, on the left page;
 * week 1's line on the right page, its day box at x 45 to 47, the drop arrow just right of it.
 */
const slot = (k: number) => at(15, 18 + 5 * k);
const WEEK1 = at(49, 17);
const ICONS = ['ico-why', 'ico-check', 'ico-felt'] as const;
/** The rules so far: the earlier ones already marked (instant), the chip's own stamped in after 300ms. */
const rules = (upto: number): StoryCue[] =>
  ICONS.slice(0, upto).map((actor, k): StoryCue =>
    k < upto - 1 ? { actor, do: 'stamp', instant: true, at: slot(k) } : { actor, do: 'stamp', at: slot(k), atMs: 300 },
  );

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lessons 23 and 19 in one
// line and lesson 23's own picture; beat 2 turns them into the lesson's question and Atlas's answer; beat 3 sets
// up the month lesson 25 finishes. Nobody decides anything about real money (3.3).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'A month of practice',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'A month of practice',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            // Lesson 23's takeaway ("That only helped money that stayed in") and story beat 2 ("Sid wants to sell
            // now"), and lesson 19's beat 4 ("Scared, Deon sells his piece"): one line, never re-taught.
            caption: 'Lesson 23: time only helped money that stayed in. But in drops, Sid wanted to sell, and Deon sold Skyhop.',
            a11y: 'In the Moon Tees garage, Sid walks in holding a striped piece of his fund. It turns grey: a drop. Sriyan and Deon look on. Atlas blinks.',
            labels: [DOWN_LABEL],
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              // Lesson 23's beat 1, cue for cue: the piece rides his hand on the walk (fp-sid-walk gives it his
              // walk clock), then greys in place (one actor with a ghost twin).
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'fp-sid', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HOLD, ms: 900 },
              { actor: 'fp-sid', do: 'ghost', ghostSprite: 'fp-sid-dim', atMs: 1300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1700 },
            ],
          },
          {
            frame: 'garage',
            // The question the lesson answers, then the idea, before its name (shown, then named in the takeaway).
            // The hollow coin is the course's dashed sign for "not real" (IF1's coin ghost, IF22's dashed papers).
            caption: 'How would each act in the next drop? Atlas has an idea: a month of practice, pretend money, real prices.',
            a11y: 'A hollow gold coin, pretend money, appears under Atlas between Sriyan and Deon. Atlas hops. Sid still holds his grey piece.',
            labels: [{ id: 'coin', text: 'Pretend money', at: at(22, FLOOR), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              still('fp-sid', SID_HOLD),
              { actor: 'fp-sid', do: 'ghost', instant: true, ghostSprite: 'fp-sid-dim' },
              { actor: 'coin-pretend', do: 'stamp', at: COIN, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 900 },
            ],
          },
          {
            frame: 'garage',
            // Lesson 9's "3-fund mix" and lesson 6's S&P 500, recalled. Lesson 25 opens on day 30 of this month with
            // these same journals (if25-props.ts), and its beat 3 is this comparison.
            caption: "Each builds a 3-fund mix (lesson 9) and keeps a journal. Day 30, they'll compare each mix with the S&P 500.",
            a11y: "Sid's grey piece fades. A journal appears in each friend's hand, teal for Sriyan, purple for Sid, and Deon's white one stands on the bench.",
            labels: [{ id: 'day', text: 'Day 1', at: at(35, FLOOR), tone: 'accent' }],
            // The piece fades out before Sid's journal fades in at the same hand: two actors never share a spot
            // while both are visible (IF25's phone and journal swap).
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'fp-sid', do: 'exit', atMs: 0 },
              { actor: 'journal-sri', do: 'enter', at: SRI_HOLD, atMs: 300 },
              { actor: 'journal-sid', do: 'enter', at: SID_HOLD, atMs: 400 },
              { actor: 'journal-deon', do: 'enter', at: DEON_BOOK, atMs: 500 },
              { actor: 'glint', do: 'play', at: at(41, 27), atMs: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1400 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: the practice rules ────────────────────────────────────────────────────────────── */
// The worked plan: each rule stamps its icon on the left page of Sriyan's day-1 journal, and each caption gives
// its reason in a lesson the learner already has (19), so the rules are lesson 19 put to work, not new rules to
// memorise. Each chip lists the earlier icons instant and stamps its own after 300ms, so any chip can follow any
// other (IF25's plan page). Then the real data behind the second rule, then the name.
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'The rules',
  title: 'The practice rules',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Their practice rules',
        artKey: ART,
        // The one place Learn says what "pretend money, real prices" means (beat 2 names it), on every chip.
        footer: 'Example rules. Only the money is pretend: the prices, and their drops, are real.',
        states: [
          {
            chip: 'Why first',
            frame: 'journal',
            // Lesson 19's idea card: "FOMO can rush a buy, and fear can rush a sale. A plan made in calm times
            // decides first." Lesson 25 recalls this chip as "a reason before a trade".
            caption: 'Before each trade, they write why it fits their plan. Then the plan decides, not a sudden feeling (lesson 19).',
            a11y: "Sriyan's practice journal lies open on the bench. A pencil icon lands on the first rule line of the left page.",
            cast: rules(1),
          },
          {
            chip: 'Once a week',
            frame: 'journal',
            // Lesson 19: "a drop can feel bigger than an equal rise, and that feeling can push people to sell".
            // Thaler et al. 1997 (header): the investors with the most frequent feedback took the least risk.
            caption: 'They check in once a week, not all day. Lesson 19: each drop they see can sting, and push them to sell.',
            a11y: 'Under the pencil, a small calendar icon with a teal top lands on the second rule line: check in once a week.',
            cast: rules(2),
          },
          {
            chip: 'How it felt',
            frame: 'journal',
            // Lesson 25 reads a journal for its pattern (Deon's three marks in one week); this chip says only that it can.
            caption: 'Each week, they write what they did and how they felt. By day 30, the notes can show a pattern.',
            a11y: 'A pink heart lands on the third rule line. All three rules are marked; the four week lines on the right page are still blank.',
            cast: rules(3),
          },
        ],
      },
    },
    {
      kind: 'idea',
      // FRED SP500 (header): 2017 to 2025, down on 1,016 of 2,262 days (44.9%), and down in 2018 and 2022 only. The
      // picture is real too: May 2025's 21 days (9 fell, the month rose 6.15%) over the 9 years.
      title: 'More looks, more drops',
      body: `From 2017 to 2025, the S&P 500 fell on about ${pct(DOWN_DAYS_PCT)} of days, but in just ${String(DOWN_YEARS)} of those ${String(YEARS)} years.`,
      scene: {
        archetype: 'swing',
        accent: 'green',
        explain: 'Top: each day of May 2025, green up, amber down. 9 of its 21 days fell, yet the month rose. Bottom: each year. Source: FRED.',
        story: { artKey: ART, still: 'days' },
      },
    },
    {
      kind: 'takeaway',
      // The name, once, after it is shown (a sentence, not a vocab card: owner, 2026-10-17). The synced lesson's
      // own definition, "virtual money at real market prices", in plain words. Its limit is lesson 8's.
      body: "Pretend money at real prices: that's paper trading. It shows how you act in a drop.",
      scene: {
        archetype: 'rulebook',
        accent: 'green',
        explain: "It can't show which stocks will rise next. Lesson 8: past prices don't tell you future ones.",
        story: { artKey: ART, still: 'day-1' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Prompts stay short so each fits under its
// full-size picture on an iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Why rung: the takeaway's mechanism on a new person. To answer, the learner needs WHY practice can show how she
// acts: only the money is pretend, so the drops she meets are real (the toggle's footer). The prompt never says
// "real" or "price", and "drop" is in a wrong option too. Each wrong option is a real belief: pretend money means pretend prices, and
// practice can show what prices will do (lesson 8). The longest option is a wrong one.
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: "Zoe wonders if she'd sell in a big drop. Why can paper trading help her find out?",
  options: ['Its prices, and so its drops, are real', 'Its pretend prices never drop', 'It shows her which stocks will rise next'],
  correct: 0,
  explanation: "Only the money is pretend. The prices are real, so she meets real drops and sees what she does. It can't show which stocks will rise.",
  explainWhenRight: true,
  // A practice journal mid-month: the three rules marked, and a drop on week 1. No sale drawn: that is the answer.
  scene: {
    artKey: ART,
    frame: 'journal',
    band: [12, 38],
    a11y: "A practice journal open on the bench, its three rules marked, and an amber down arrow on the first week's line: prices dropped.",
    cast: [rest('ico-why', slot(0)), rest('ico-check', slot(1)), rest('ico-felt', slot(2)), rest('page-drop', WEEK1)],
  },
};

// Apply rung, two steps: the second rule's real data (more looks, more drops) and lesson 19's loss aversion (each
// drop can push toward a sale). Wrong options: the careful one sells more (Ana), and the same mix means the same
// pull (Both). "Ben, who checks all day" and "Both, it's the same mix" are the same length. Ana and Ben keep these
// roles in lesson 25 (Ana kept her plan, Ben broke his). FRED (header); Thaler et al. 1997 (header).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: "Ana checks her practice mix once a week, Ben all day. Who's likelier to want to sell after a small dip?",
  options: ['Ben, who checks all day', 'Ana, who checks weekly', "Both, it's the same mix"],
  correct: 0,
  explanation: `The S&P 500 fell on about ${pct(DOWN_DAYS_PCT)} of days, so Ben sees far more drops. Each can sting, like lesson 19's loss aversion, and push toward a sale.`,
  explainWhenRight: true,
  // IF25's own picture for these two (its screen 11): two neutral grey journals in its spots, named here.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: "Two grey practice journals stand side by side on the Moon Tees workbench: Ana's on the left, Ben's on the right.",
    labels: [
      { id: 'ana', text: 'Ana', at: at(22, 38), tone: 'ink' },
      { id: 'ben', text: 'Ben', at: at(46, 38), tone: 'ink' },
    ],
    cast: [rest('journal-a', at(24, 30)), rest('journal-b', at(48, 30))],
  },
};

// Whole-lesson retrieval with lessons 19 and 8 in it: the pretend money (statement 1), the data card (2), the
// first chip turned round, so its words can't be matched (3), and lesson 8's limit (4), balanced 2 true and 2
// false, each explaining itself.
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The data card's picture: May 2025's days over the 9 years.
  scene: {
    artKey: ART,
    frame: 'days',
    band: [11, 45],
    a11y: 'A chalkboard: a row of thin day ticks, green above the line and amber below, over a row of nine wide year cards, two of them amber.',
  },
  statements: [
    {
      s: 'In paper trading, selling in a drop costs no real money.',
      a: true,
      explanation: 'The money is pretend, so nothing real is lost. What it shows about how you act is real.',
    },
    {
      s: 'Checking prices once a year shows a drop more often than checking once a day.',
      a: false,
      explanation: `It's the other way. From 2017 to 2025, the S&P 500 fell on about ${pct(DOWN_DAYS_PCT)} of days, but in just ${String(DOWN_YEARS)} of ${String(YEARS)} years.`,
    },
    {
      s: 'A reason written after a trade does the same job as one written before it.',
      a: false,
      explanation: 'Written before, it lets the plan decide. Written after, a feeling may already have decided (lesson 19).',
    },
    {
      s: "A month of paper trading can't show which stocks will rise next month.",
      a: true,
      explanation: "Lesson 8: past prices don't tell you future ones. Practice shows how you act, not what prices will do.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed lesson 25's warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Reading a journal for a pattern about yourself, the third chip's point (lesson 25 takes the next step).
    // "Prices fall every other week" reads a pattern into prices from two weeks (lesson 8: past prices don't tell
    // future ones). Mia keeps this journal role in lesson 25's screen 12.
    question: "Mia's practice journal: 'Week 1, prices fell, felt scared.' 'Week 3, prices fell, almost sold.' What pattern does it show?",
    options: ['Drops make her want to sell', 'Prices fall every other week', 'Her mix will rise next month'],
    correct: 0,
    explanation: "Both times prices fell, she felt like selling. That's a pattern about her, the kind a journal can show. Past prices don't tell future ones.",
  },
  {
    // The first chip, as a why, in lesson 19's terms (fear can rush a sale, FOMO a buy), not the chip's own words.
    // "Less likely": a written reason slows a rushed trade, it can't forbid one. Wrong beliefs: a reason stops
    // losses; a reason predicts prices (lesson 8). The longest option is a wrong one.
    question: 'Before each trade, Mo writes why it fits his plan. How can that help?',
    options: ['A scare or hype is less likely to rush it', 'It keeps every one of his trades from losing', 'It tells him where prices will go next'],
    correct: 0,
    explanation: "Writing the reason first lets his plan, made in calm times, decide. It can't stop a loss or tell him the future.",
  },
  {
    // The data card, as a why, with lesson 2's odds row behind it (a longer stretch lost money less often).
    question: 'Why does checking prices every day show more drops than checking once a year?',
    options: ['Short stretches go down far more often', 'Prices only ever fall during the day', 'Looking at prices often makes them drop'],
    correct: 0,
    explanation: `From 2017 to 2025, the S&P 500 fell on about ${pct(DOWN_DAYS_PCT)} of days but in just ${String(DOWN_YEARS)} of ${String(YEARS)} years. Lesson 2: longer stretches lost money less often.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). One real figure, FRED's share of down
 * days; the year counts and dates are not $ or % figures. No made-up figure appears anywhere.
 */
export const figures: NativeFigures = {
  real: [{ figure: pct(DOWN_DAYS_PCT), source: FRED_SP500 }],
  examples: [],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:24',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'a1ac59b0', title: 'Paper Trading: Build Your Portfolio', reviewedAt: '2026-10-21' },
  num: 24,
  title: 'Paper Trading: Build Your Portfolio',
  // The source lesson's xp, so the part shares and "Collect +50 XP" do not move.
  xp: 50,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

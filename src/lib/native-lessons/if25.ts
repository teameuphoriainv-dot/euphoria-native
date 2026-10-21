/**
 * Investing Fundamentals lesson 25, "Paper Trading: Evaluate & Graduate", rewritten for the phone
 * ("Day 30 at Moon Tees"). The course's last lesson.
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 24 as the app now teaches them, in plain teen
 * language; every made-up number is tagged as an example (CONSTITUTION 3.1); every plan and every rule
 * belongs to a character and nothing tells the learner what to buy, hold, open or do (3.3); no em or en
 * dashes (section 4). PRACTICE MONEY ONLY: the owner said so, and a 13 year old's account is run by an
 * adult (FINRA, "Ways to Invest for Children"), so there is no account, no first real investment and no
 * firm anywhere. Build spec: scratchpad factory/if25/lesson-spec.md (third pass, 2026-10-17), ported from
 * its data file factory/if25/spec-tools/lesson.mjs, whose strings and coordinates passed the pins against
 * the real art.
 *
 * THE STORY. The three friends finish IF24's 30-day practice run and meet in Deon's garage with their
 * journals. Each month is a different case. Sid (bold, chases the upside) broke his plan for a hot stock a
 * friend posted, it jumped, and his mix grew the most: a good outcome from a poor process. Sriyan
 * (careful, steady) kept his plan and still grew less than the S&P 500: a poor outcome from a good
 * process. Deon (practical, runs Moon Tees) did not sell this time, unlike with IF19's Skyhop, but his
 * journal shows 3 times he wanted to, all in one week when prices dropped: a pattern. Atlas asks the two
 * review questions. The lesson then names them, shows with Sid's hot stock why one month's RESULTS cannot
 * grade a choice (the choices themselves can be checked any day), reads Deon's journal for what set him
 * off and turns it into an if-then rule, builds Sriyan's one-page plan line by line,
 * lets the learner write the key line of Deon's (a printer in 2 years, so less in stocks), says when a
 * plan changes, and closes on the SEC's own line.
 *
 * NEW WORDS, each shown in a picture, then named on a card, then used: outcome, process, if-then rule,
 * investment plan. Named and glossed where first used, without a vocab entry: the SEC (screen 3's footer;
 * no earlier phone lesson explains it) and FINRA (screen 5's footer; screen 3 names it only in VoiceOver,
 * and so did IF19 and IF22, so a sighted learner first meets it on screen 5, glossed there).
 * RECALLED, never re-taught, each as one line or one label: IF24's practice run, journal, S&P 500
 * comparison, reason before a trade and weekly check-in; IF19's loss aversion and FOMO, each with its
 * gloss; IF2's time horizon; IF9's risk tolerance and 3-fund mix; IF6 and IF20's low fees; IF8's same
 * amount on a schedule; IF21's yearly reset; IF4's Moon Tees printer.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. Every
 * quote is from factory/if25/facts.json (curl and verbatim for investor.gov; two identical WebFetch
 * excerpts for finra.org and sec.gov, which refuse curl). Where a source's own text has a dash, it is
 * written here with parentheses, and no dash reached a learner-facing string.
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (SEC Pub. 009, 06/2011): "No one
 *    can guarantee that you'll make money from investments you make."; "Decide how many years you have to
 *    meet each specific goal"; "if you are saving for a short-term goal, five years or less, you don't
 *    want to choose risky investments, because when it's time to sell, you may have to take a loss.";
 *    "You just need to know a few basics, form a plan, and be ready to stick to it."
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - investor.gov, "Investor Bulletin: Performance Claims": "It is virtually impossible to guarantee
 *    returns on investments that have market risk (e.g., stocks)".
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47
 *  - investor.gov, "Investor Alert: Thinking About Investing in the Latest Hot Stock?": "Sometimes, however,
 *    following the crowd may lead to significant investment losses."; "Real-time discussion platforms and
 *    buy/sell indicators driven by social sentiment may lead you to make emotionally-driven or impulsive
 *    investment decisions". The alert's idiom ("jump on the bandwagon") is not used.
 *    https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/investor-alert-thinking-about-investing-latest-hot-stock-understand-significant-risks-short-term
 *  - investor.gov, "The Role of the SEC": the SEC's mission begins "Protect investors", and "Congress
 *    Created the SEC" (curl with a browser user agent, 2026-10-16, raw page in factory/if25/dl2/).
 *    https://www.investor.gov/introduction-investing/investing-basics/role-sec
 *  - FINRA, "Get Off the Bench: A Look at Benchmarks": "A good rule to follow is to do your comparisons
 *    over a long period of time (several years) as opposed to a single quarter or even a full year.";
 *    "Short-term comparisons can be skewed by one-time events".
 *    https://www.finra.org/investors/insights/get-bench-look-benchmarks
 *  - FINRA, "Investor Tips for Turbulent Markets" (2024-11-26): "Volatile markets can inspire feelings of
 *    fear and anxiety among investors."; "Avoid impulsive decisions when markets become volatile or
 *    economic conditions change." https://www.finra.org/investors/insights/tips-turbulent-market
 *  - "Investor Bulletin: World Investor Week 2026" (2026-10-05), issued by the SEC's Office of Investor
 *    Education and Assistance with the CFTC, FINRA, NASAA, NFA and SIPC: "Preparing in advance for
 *    potential change can help you stay the course."; "Being resilient means having a plan in place that
 *    will help you achieve your financial goals despite market changes that might occur along the way."
 *    Said as "The SEC says ... keep to a plan" (screens 5 and 14) and "The SEC says having a plan in place
 *    can help you reach your goals despite price swings" (screen 7). The SEC co-issued it, so "The SEC
 *    says" is exact; the idiom "stay the course" is not used.
 *    https://www.finra.org/investors/insights/world-investor-week-2026
 *  - SEC, "Ten Things to Consider Before You Make Investing Decisions": "The first step to successful
 *    investing is figuring out your goals and risk tolerance".
 *    https://www.sec.gov/investor/pubs/tenthingstoconsider.htm
 *  - investor.gov, Director's Take "Don't Panic, Plan It!": "you also should understand and consider the
 *    impact of fees on your investments."; "continue to invest according to your investment plan, even
 *    when the market swings up and down."; "One of the best ways to manage the impact of market volatility
 *    on your portfolio (whether you are an experienced investor or just starting out) is to create and
 *    stick with a risk-appropriate, diversified investment plan." BACKGROUND ONLY, never "The SEC says":
 *    the page is by a former OIEA Director, is no longer updated, and states that it "does not necessarily
 *    reflect the views of the Commission" (raw copy factory/if25/dl/ig-dont-panic.txt). Its plan claim also
 *    needs "risk-appropriate, diversified", so no on-screen line rests on it; screen 7's idea rests on the
 *    World Investor Week 2026 bulletin above.
 *    https://www.investor.gov/additional-resources/spotlight/directors-take/dont-panic-plan-it
 *  - investor.gov, "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing": "There is no
 *    single asset allocation model that is right for every financial goal."; "The most common reason for
 *    changing your asset allocation is a change in your time horizon."; "You may also need to change your
 *    asset allocation if there is a change in your risk tolerance, financial situation, or the financial
 *    goal itself."; "savvy investors typically do not change their asset allocation based on the relative
 *    performance of asset categories"; "rebalance their portfolios on a regular time interval, such as
 *    every six or twelve months"; "rebalancing tends to work best when done on a relatively infrequent
 *    basis." https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
 *  - investor.gov glossary, "Mutual Funds, Past Performance": "the SEC requires funds to tell investors
 *    that a fund's past performance does not necessarily predict future results."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/mutual-funds-past-performance
 *  - FINRA, "Ways to Invest for Children": "The designated adult controls the account until the child
 *    reaches the age of majority". Why the lesson stays on practice money; never shown.
 *    https://www.finra.org/investors/insights/investing-children
 *  - The course itself, as the phone shows it: IF24 (src/lib/native-lessons/if24.ts: paper trading,
 *    the journal, the S&P 500 comparison, a reason before each trade, weekly check-ins); IF19 (loss
 *    aversion, FOMO, following the crowd).
 *  - Design: research.json (scratchpad if1-prev): concreteness fading (Fyfe et al.), worked example then
 *    fade (CESE 2017; IES "Organizing Instruction and Study" Rec. 2), a why question on each new idea (Rec.
 *    7), quizzing (Rec. 5), the mascot earns its place.
 *
 * REVIEW ROUNDS (lesson-spec.md section 8). First pass: "throw off" became "make a month look great or
 * awful"; loss aversion is glossed in full; "US regulators" became "the SEC" (the bulletin's co-issuer and
 * a name the learner can be told); "past results don't predict" became "don't necessarily predict", as
 * the SEC's rule says; the friends' markers moved in front of their faces (over the heads they sat on the
 * window sill); Deon's white journal got a grey outline (it vanished into his tee). Second pass, read from
 * the phone view: the SEC is glossed on first use (no earlier lesson explains it); vague "experts" lines
 * are gone; the IF24 link ("It's like a reason before a trade") and three of the four reasons to change a
 * plan moved out of VoiceOver-only lines into visible bodies; compressed fragments became sentences;
 * "FOMO", IF19's own word; Jo's goal changes (college does not move 6 years closer); vocab people are not
 * practice people. Third pass, with the built art: screen 4's wrong reason answers all three wrong picks;
 * "He made 3 marks" is a sentence; plan line 1 says what the money is for as well as when; screen 8's right
 * option says "in time" and is not tied for longest; screen 9's idea says "is a reason". Fourth pass
 * (2026-10-17 review): it is one month's RESULTS that can't grade a choice, everywhere (screens 3, 4 and
 * 11 had said "a month can't grade a choice", so screen 11 marked the lesson's own sentence wrong); Deon
 * "didn't sell, unlike with Skyhop" (IF19's payoff) instead of "kept his plan", since he checked all day
 * and IF24's plan checks weekly; "the same pick could have dropped, like Deon's Skyhop" (a choice can't
 * drop, and Skyhop was a real crowd); screen 2's idea body says which friend had which; screen 4's answer
 * no longer copies the idea card; screens 6, 12 and challenge 3 each gained a wrong option with the SAME
 * trigger and a bad "then", so the trigger words alone no longer find the answer; FINRA is glossed on
 * screen 5's footer; screen 7's idea rests on World Investor Week 2026, not the Director's Take; "can
 * help", as the source says, on screen 5; screen 7's footer says line 6 is today's; loss aversion keeps
 * "an equal gain"; "plan for money 40 years away" (the practice cash is not that money); "a new job" for
 * the source's financial situation (a kid read "a change in money" as the mix moving).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): every real-money step (opening an account, a first real
 * investment, automatic contributions, Roth IRAs, named firms); "Investment Policy Statement", "IPS",
 * "behavioral scorecard", "transition plan"; the four-box review grid, SPY, the 6.4% behavior gap,
 * Vanguard's "+1.5%/yr", the 5% drift band, lump sum 68%, compound interest again; Bridgewater and the
 * "amateur vs professional" hook; tickers (the plan says "a 3-fund mix, mostly stock funds"); real monthly
 * returns as the friends' results; the sources' idioms ("stay the course", "apples to apples", "jump on
 * the bandwagon").
 *
 * ONE WORD PER IDEA: "mix" (IF2, IF9, IF24), never portfolio or allocation; "outcome" and "process" once
 * named; "if-then rule"; "investment plan" on its card, "plan" after; "check in" and "check-ins" (IF24);
 * "reset the mix" (IF21), never rebalance; "S&P 500", never SPY; "prices dropped" or "fell", never "a red
 * week"; "wanted to sell" in Learn ("urge" only in feedback, after it is shown); "price swings" (IF2),
 * never volatile.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/if25-story.ts: Deon is drawn INTO the `garage` and `board` frames at DEON_AT
 * (33, 22), ink x 33 to 46, rows 22 to 36, a figure no character or label may touch (props may meet him).
 * Columns 0 to 4 and 75 to 79, rows 0 to 4 and 55 to 59 are the 5 px feather: nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if25';
const deckId = (screen: number) => `native:investing-fundamentals:25:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every view that shows one is tagged "Example").
 * Every label, caption, VoiceOver line and vocab example that states one is built from these, so a
 * VoiceOver line can never disagree with its label. If anyone edits them, two captions must stay true:
 * beat 2 says Sid's mix "grew the most" (SID above both others) and beat 3 says Sriyan's "grew less than
 * the S&P 500" (SRIYAN below SP500). The spec suggests a native-lesson-pin EXTRA that recomputes this.
 */
const MONTH = { sriyan: 1, sp500: 3, sid: 6 } as const;
/** Screen 11, two new people: Ana kept her plan and her mix fell; Ben broke his and gained. */
const ANA_FELL = 2;
const BEN_GAINED = 5;
const pct = (n: number) => `${String(n)}%`;
/** A month's result as a floor pill: "+6%". */
const up = (n: number) => `+${pct(n)}`;
/*
 * STORY FACTS, not money figures (no tag needed, but each appears in an "Example plan(s)" view): Sid and
 * Sriyan plan for money 40 years away (not the practice cash, which nobody needs); Deon's printer is 2
 * years away. Screens 7, 8 and 9 must agree.
 */
const FAR_YEARS = 40;
const NEAR_YEARS = 2;
const years = (n: number) => `${String(n)} years`;

/*
 * THE STAGE (lesson-spec.md sections 3 and 4, IF4's garage grid). Sriyan always on the LEFT facing right
 * (teal), Sid always on the RIGHT facing left (orchid), Deon drawn into the frame in the middle behind his
 * bench. Nothing is ever handed across a body, so story-motion-pin lists 0 deliberate contacts for IF25.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** In a question scene: every cue is drawn at its rest (castRestAt), so `instant` is implied, as in IF1. */
const rest = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', at: p });
/** Sriyan, 14x21 facing right: ink x 9 to 20, rows 24 to 43 (feet on the floor line, row 44). */
const SRI = at(7, 23);
/** Sid, 14x21 facing left: ink x 59 to 70. Any nearer and his elbow met Deon's bench end. */
const SID = at(59, 23);
/*
 * A held thing rests just OUTSIDE the hand, edge to edge, so no prop ever overlaps a body: Sriyan's hand is
 * his column 13 (+14 is the next pixel), Sid's is his column 0 (a 5-wide thing starts 5 to the left).
 */
const SRI_HOLD = at(21, 33);
const SID_HOLD = at(54, 33);
/** The 4x6 phone in Sid's hand: 4 wide, so 4 left of his hand. Never on stage with his journal (one spot). */
const PHONE = at(55, 33);
/** Deon's journal stands on the bench in front of his apron (12x7 canvas, ink cols 3 to 8). */
const DEON_BOOK = at(35, 30);
/** Pixel Atlas indoors, between the moon window and the lamp (ink rows 7 to 17), as in IF4. */
const ATLAS = at(21, 6);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/*
 * Each friend's marker floats at head height IN FRONT of his face, between him and Deon: clear of the
 * window and the clothesline (frame art), at least a row below Atlas's ink (a stamp swells 1.08), and
 * never over a head, where the first renders put them on the window sill.
 */
const SRI_UP = at(23, 20); // up-s, 5x3 (screen 2)
const SRI_CHECK = at(23, 19); // check, 5x5 (screen 2)
const SRI_CHECK_L = at(22, 19); // screen 3: the check and the small arrow side by side
const SRI_UP_R = at(28, 20);
const SID_UP = at(52, 17); // up-l or down-dash, 5x6, in the same spot so "Another month" reads as a swap
const SID_BADGE = at(52, 19); // cross, 5x5
/** Floor pills sit on the floor band under the floor line (row 44), clear of every foot. */
const FLOOR = 46;

/** The two friends with their journals and Deon's closed journal: every garage view starts from this. */
const friends = (sidHolds: 'journal' | 'phone' = 'journal'): StoryCue[] => [
  still('sriyan', SRI),
  still('journal-sri', SRI_HOLD),
  still('sid', SID),
  sidHolds === 'phone' ? still('phone', PHONE) : still('journal-sid', SID_HOLD),
  still('journal-deon', DEON_BOOK),
];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// IF24 as the phone shows it (native-lessons/if24.ts): a 30-day practice run with pretend money and real prices, a
// journal, and a mix compared with the S&P 500. The month and every result are made up: "Example story" on
// every beat (CONSTITUTION 3.1).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Day 30 at Moon Tees',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Day 30 at Moon Tees',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'garage',
            // The three names in the first line: a learner opening the lesson cold needs to know who.
            caption: 'Day 30. Sid, Sriyan and Deon finish a month of practice: pretend money, real prices, a journal each.',
            a11y: 'Sriyan walks into the Moon Tees garage from the left and Sid from the right, each with a journal. Deon waits at his bench with his. Atlas blinks.',
            // Each journal is CARRIED: the same start, length and walk clock as its carrier, offset by the
            // hand, so it rides the hand exactly and never slides into the body (story-motion-pin).
            cast: [
              still('atlas', ATLAS),
              still('journal-deon', DEON_BOOK),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, SRI.y), at: SRI, ms: 900 },
              { actor: 'journal-sri', do: 'enter', walk: true, from: at(OFF_L + (SRI_HOLD.x - SRI.x), SRI_HOLD.y), at: SRI_HOLD, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, SID.y), at: SID, atMs: 300, ms: 900 },
              { actor: 'journal-sid', do: 'enter', walk: true, from: at(OFF_R + (SID_HOLD.x - SID.x), SID_HOLD.y), at: SID_HOLD, atMs: 300, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1500 },
            ],
          },
          {
            frame: 'garage',
            // A good outcome from a poor process, before either word exists (concreteness first).
            caption: 'Sid broke his plan for a hot stock a friend posted. It jumped, and his mix grew the most.',
            a11y: 'Sid swaps his journal for his phone, where a friend posted a hot stock. A green up arrow pops up in front of him. Atlas blinks.',
            labels: [{ id: 'sid', text: up(MONTH.sid), at: at(58, FLOOR), tone: 'accent' }],
            // The journal fades out before the phone fades in at the same hand: two actors never share a
            // spot while both are visible.
            cast: [
              still('atlas', ATLAS),
              still('journal-deon', DEON_BOOK),
              still('sriyan', SRI),
              still('journal-sri', SRI_HOLD),
              still('sid', SID),
              { actor: 'journal-sid', do: 'exit', atMs: 0 },
              { actor: 'phone', do: 'enter', at: PHONE, atMs: 300 },
              { actor: 'up-l', do: 'stamp', at: SID_UP, atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1700 },
            ],
          },
          {
            frame: 'garage',
            // IF24's day-30 comparison with the S&P 500 (its story beat 3), recalled, not re-taught. The one
            // beat with two figures, and they are that comparison. Owner decision open (spec section 10
            // item 3): if no number may sit on a real index, drop the "sp" label and keep the caption.
            caption: 'Sriyan kept his plan all month. His mix grew less than the S&P 500 did.',
            a11y: `Sid puts his phone away. Sriyan holds his journal: his mix grew ${String(MONTH.sriyan)} percent, and the S&P 500 grew ${String(MONTH.sp500)} percent.`,
            labels: [
              { id: 'sri', text: up(MONTH.sriyan), at: at(8, FLOOR), tone: 'accent' },
              { id: 'sp', text: `S&P 500: ${up(MONTH.sp500)}`, at: at(26, FLOOR), tone: 'ink' },
            ],
            cast: [
              still('atlas', ATLAS),
              still('journal-deon', DEON_BOOK),
              still('sriyan', SRI),
              still('journal-sri', SRI_HOLD),
              still('sid', SID),
              { actor: 'phone', do: 'exit', atMs: 0 },
              { actor: 'journal-sid', do: 'enter', at: SID_HOLD, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(22, 30), atMs: 900 },
            ],
          },
          {
            frame: 'garage',
            // "Wanted to sell", never "urge" in Learn: the word comes only after it has been shown. Not "kept
            // his plan": screen 5 shows he checked all day, and IF24's plan checks once a week. What he kept was
            // not selling, IF19's payoff (there he panic-sold Skyhop).
            caption: "Deon didn't sell, unlike with Skyhop. But his journal shows 3 times he wanted to, all in one week.",
            a11y: 'Deon opens his journal on the bench. Three amber marks sit together on one line of the page. Atlas blinks at it.',
            // ONE actor ghosting into its open twin, so the closed and the open journal never stand in one
            // spot together.
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('journal-sri', SRI_HOLD),
              still('sid', SID),
              still('journal-sid', SID_HOLD),
              still('journal-deon', DEON_BOOK),
              { actor: 'journal-deon', do: 'ghost', ghostSprite: 'journal-deon-open', atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1000 },
            ],
          },
          {
            frame: 'garage',
            // The two review questions in plain words, before screen 2 names them (shown, then named).
            caption: 'Atlas asks two questions about each month: What did the mix do? Did he follow his plan?',
            a11y: 'All three friends hold their journals while Atlas hops above them, ready to ask two questions.',
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('journal-sri', SRI_HOLD),
              still('sid', SID),
              still('journal-sid', SID_HOLD),
              still('journal-deon', DEON_BOOK),
              // Kept open with an instant ghost, so Back and Reduce Motion show the open page too.
              { actor: 'journal-deon', do: 'ghost', instant: true, ghostSprite: 'journal-deon-open' },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 300 },
              { actor: 'glint', do: 'play', at: at(41, 27), atMs: 900 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: two questions for any month ──────────────────────────────────────────────────── */
// SEC "Saving and Investing": "No one can guarantee that you'll make money from investments you make."
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// investor.gov Performance Claims: "It is virtually impossible to guarantee returns on investments that
// have market risk (e.g., stocks)".
// https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47
// The same two friends, the same spot for each marker, two answers that disagree: the learner sees with
// their own taps that a review needs both questions.
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Two questions',
  title: 'Two ways to look at a month',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two questions for any month',
        artKey: ART,
        // "Example" leads: native-lesson-pin requires it on a footer whose view shows a made-up figure.
        footer: 'Example results from a made-up month of practice.',
        states: [
          {
            chip: 'What it did',
            frame: 'garage',
            caption: "First question: what did each mix do this month? Sid's grew a lot. Sriyan's grew a little.",
            a11y: 'Sriyan and Sid hold their journals by the Moon Tees bench. A small up arrow rises in front of Sriyan, a big one in front of Sid.',
            labels: [
              { id: 'sri', text: up(MONTH.sriyan), at: at(8, FLOOR), tone: 'accent' },
              { id: 'sid', text: up(MONTH.sid), at: at(58, FLOOR), tone: 'accent' },
            ],
            cast: [...friends(), { actor: 'up-s', do: 'stamp', at: SRI_UP, atMs: 300 }, { actor: 'up-l', do: 'stamp', at: SID_UP, atMs: 500 }],
          },
          {
            chip: 'Kept the plan?',
            frame: 'garage',
            caption: 'Second question: did each friend follow his plan? Sriyan did. Sid broke his for a hot stock.',
            a11y: 'A teal check appears in front of Sriyan, who kept his plan, and an amber cross in front of Sid, who broke his.',
            // Amber for "broke", never red (red is never a loss colour in this course).
            labels: [
              { id: 'sri', text: 'Kept plan', at: at(5, FLOOR), tone: 'ink' },
              { id: 'sid', text: 'Broke plan', at: at(43, FLOOR), tone: 'warn' },
            ],
            cast: [...friends(), { actor: 'check', do: 'stamp', at: SRI_CHECK, atMs: 300 }, { actor: 'cross', do: 'stamp', at: SID_BADGE, atMs: 500 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Outcome',
      plain: 'What your money did over a stretch of time, like a month or a year.',
      scene: { archetype: 'growth', accent: 'green', explain: 'Sid had the better outcome this month: his mix grew more.', story: { artKey: ART, still: 'outcome' } },
    },
    {
      kind: 'term',
      term: 'Process',
      // "The choices you control", never "your plan": no term word in a definition, so the vocab quiz is
      // never a keyword match.
      plain: 'The choices you control: your mix, your reasons, your check-ins, and what you do when prices drop.',
      scene: { archetype: 'sequence', accent: 'green', explain: 'Sriyan had the better process this month: he did what his plan said.', story: { artKey: ART, still: 'process' } },
    },
    {
      kind: 'idea',
      title: 'Only one is in your control',
      // The pairing in the VISIBLE body (the term cards say it only in VoiceOver), so challenge 1 and screen
      // 14 build on something the learner saw. SEC Pub. 009, "No one can guarantee that you'll make money"
      // (URL above), moved to the VoiceOver line.
      body: 'Sid had the better outcome. Sriyan had the better process, the part you control.',
      scene: { archetype: 'anchor', accent: 'green', explain: 'No one can promise what prices will do. So a review looks at your choices first, and at the result second.', story: { artKey: ART, still: 'day-30' } },
    },
  ],
};

/* ── Screen 3: why one month's results can't grade a plan ────────────────────────────────────── */
// The 2 x 2 that "mostly luck" only asserts: a poor choice in a lucky month (Sid), the same choice in a bad
// one (the dashed arrow, the course's sign for "could become", never a real price), a good choice in a
// slow month (Sriyan).
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'One month',
  title: "Why one month's results can't grade a plan",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same choice, different months',
        artKey: ART,
        // The SEC's first appearance in the phone course, so the footer says what it is, right under the
        // caption that quotes it. investor.gov "The Role of the SEC": its mission begins "Protect
        // investors", and "Congress Created the SEC".
        // https://www.investor.gov/introduction-investing/investing-basics/role-sec
        footer: 'Example story. The SEC is the US government agency that protects investors.',
        states: [
          {
            chip: 'This month',
            frame: 'garage',
            // "With no reason written first" recalls IF24's reason before the trade in five words.
            caption: 'Sid bought a hot stock a friend posted, with no reason written first. This month, it jumped.',
            a11y: 'Sid looks at his phone. A big green up arrow pops up in front of him, and Atlas blinks at it.',
            labels: [{ id: 'sid', text: 'Jumped', at: at(42, FLOOR), tone: 'accent' }],
            cast: [still('atlas', ATLAS), ...friends('phone'), { actor: 'up-l', do: 'stamp', at: SID_UP, atMs: 300 }, { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1000 }],
          },
          {
            chip: 'Another month',
            frame: 'garage',
            // SEC hot-stock alert: "Sometimes, however, following the crowd may lead to significant investment
            // losses." (IF19's "following the crowd", in the SEC's own phrase; its idiom is not used.) "Pick",
            // not "choice": a choice can't drop, a stock can. Skyhop is IF19's crowd stock that dropped while
            // Deon watched, so the drop is one the learner has seen, and it was a real crowd (Sid's was one post).
            // https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/investor-alert-thinking-about-investing-latest-hot-stock-understand-significant-risks-short-term
            caption: "The same pick could have dropped, like Deon's Skyhop. The SEC warns following the crowd can bring big losses.",
            a11y: 'The up arrow in front of Sid is gone. In its place, the dashed outline of a down arrow: what the same pick could have done.',
            labels: [{ id: 'sid', text: 'Could drop', at: at(42, FLOOR), tone: 'warn' }],
            cast: [still('atlas', ATLAS), ...friends('phone'), { actor: 'down-dash', do: 'stamp', at: SID_UP, atMs: 300 }, { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1000 }],
          },
          {
            chip: "Sriyan's month",
            frame: 'garage',
            caption: 'Sriyan followed his plan and still had a slow month. Good choices can have slow months too.',
            a11y: 'A teal check in front of Sriyan, who kept his plan, beside a small up arrow: a slow month.',
            labels: [{ id: 'sri', text: 'Slow month', at: at(5, FLOOR), tone: 'ink' }],
            cast: [still('atlas', ATLAS), ...friends('phone'), { actor: 'check', do: 'stamp', at: SRI_CHECK_L, atMs: 300 }, { actor: 'up-s', do: 'stamp', at: SRI_UP_R, atMs: 600 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: "One month's results can't grade a choice",
      // FINRA "Get Off the Bench": compare "over a long period of time (several years) as opposed to a single
      // quarter or even a full year"; "Short-term comparisons can be skewed by one-time events". No vague
      // "experts" on screen; the VoiceOver line names FINRA with a gloss.
      // https://www.finra.org/investors/insights/get-bench-look-benchmarks
      body: 'One surprise can make a month look great or awful. Compare results over several years.',
      scene: { archetype: 'patience', accent: 'green', explain: 'FINRA, a US group that protects investors, says to compare over several years, not one.', story: { artKey: ART, still: 'years' } },
    },
  ],
};

/* ── Screen 4: quick check (why) ─────────────────────────────────────────────────────────────── */
// A why question (IES Rec. 7) that needs screens 2 and 3 together. Each wrong option is a real belief:
// certainty about next month and the benchmark as the judge of a choice (screen 3: one month's results can't grade it).
// Three options, so it fits on the phone with its picture (2026-10-18: "hot stocks always lose" was cut).
// Sources as screen 3.
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: "Sid's mix grew more than Sriyan's this month. Why doesn't that prove Sid made the better choice?",
  // The right option says the idea in new words (luck, a short month), so it is found by reasoning, not by
  // matching the idea card one tap earlier, and it is not the longest (option 2 is).
  options: ['It could be luck in a short month', 'His hot stock is certain to drop next month', 'Only the S&P 500 can judge that'],
  correct: 0,
  // RESULTS, never "a month": screen 2 grades both choices after one month, and screen 11 says choices can
  // be checked any day. Only the result is too short to judge by.
  explanationCorrect: "Right. One month of results is too short to judge a choice. Sid's jump could be luck, and he broke his plan to get it.",
  // One reason shows after ANY wrong pick, so it answers both: "nobody knows" (certain to drop) and "even
  // next to the S&P 500" (only the S&P 500 can judge that).
  explanationWrong: "Nobody knows what a stock does next. One surprise can make a month look great, even next to the S&P 500, so one month's results can't grade a choice.",
  explainWhenRight: true,
  // The question's people, at rest. No labels: a "+6%" would be the outcome the question is about.
  scene: {
    artKey: ART,
    frame: 'garage',
    a11y: 'Sriyan holds his journal and Sid his phone, on either side of Deon at the Moon Tees bench.',
    cast: friends('phone'),
  },
};

/* ── Screen 5: reading the journal ───────────────────────────────────────────────────────────── */
// IF24 taught that a journal shows your patterns; this is the next step, in order: count the moments, find
// what they share, write the rule. The triggers are IF24's (checking all day tempts you to quit your plan)
// and the feeling is IF19's, glossed in full so it works even if IF19's story words it differently.
/** 3 marks, 3x5, on the week-3 line (row 26) of the journal's left page, in the plain zone x 27 to 37. */
const MARKS = at(27, 24);
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Patterns',
  title: 'Reading the journal',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What set Deon off?',
        artKey: ART,
        // FINRA "Investor Tips for Turbulent Markets": "Volatile markets can inspire feelings of fear and
        // anxiety among investors." Glossed HERE: screen 3's gloss (and IF19's and IF22's) is VoiceOver only,
        // so this footer is where a sighted learner first meets the word.
        // https://www.finra.org/investors/insights/tips-turbulent-market
        footer: 'Example journal. FINRA, a group that protects investors, says drops can scare people.',
        states: [
          {
            chip: 'Count',
            frame: 'journal',
            // The count is drawn and its number is in the words (derivedFrom), so the two can never disagree.
            caption: 'Deon marks each time he wanted to sell. He made 3 marks, all in week 3.',
            a11y: "Deon's journal lies open on the bench, one line for each week. Three amber marks appear one by one on the third line.",
            cast: [{ actor: 'mark', do: 'count', n: 3, perRow: 3, gap: 1, at: MARKS, derivedFrom: '3 marks' }],
          },
          {
            chip: 'What set it off',
            frame: 'journal',
            // Loss aversion, IF19's word, with IF19's idea in full: "an equal gain" keeps it true (a small loss
            // does not outweigh a big gain) and matches IF19's card ("gaining an equal amount").
            caption: "Each time, prices had dropped and he'd checked all day. Loss aversion: a loss feels bigger than an equal gain.",
            a11y: 'Beside the three marks, a phone and an amber down arrow appear on the open page: prices fell, and he kept checking.',
            // A sky pill on the plain wall above the journal (clear of the lamp at x 22), a floor pill on the
            // bench front: neither sits on the page the props land on.
            labels: [
              { id: 'drop', text: 'Prices fell', at: at(40, 5), tone: 'warn' },
              { id: 'check', text: 'Checked all day', at: at(30, FLOOR), tone: 'ink' },
            ],
            cast: [
              { actor: 'mark', do: 'count', instant: true, n: 3, perRow: 3, gap: 1, at: MARKS },
              { actor: 'phone', do: 'stamp', at: at(43, 24), atMs: 300 },
              { actor: 'down-m', do: 'stamp', at: at(57, 25), atMs: 600 },
            ],
          },
          {
            chip: 'His rule',
            frame: 'journal',
            // The rule lands where the problem was, on the same page: it is written for that moment.
            caption: 'So he writes a rule for next time: If prices drop, then I check only on Fridays.',
            a11y: 'A small white card with a teal top lands on the right-hand page: his rule, written before the next drop.',
            labels: [{ id: 'rule', text: 'Fridays only', at: at(39, 5), tone: 'accent' }],
            cast: [
              { actor: 'mark', do: 'count', instant: true, n: 3, perRow: 3, gap: 1, at: MARKS },
              { actor: 'rule-card', do: 'stamp', at: at(47, 20), atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'If-then rule',
      plain: 'A choice written ahead of time: if this happens, then I will do that.',
      scene: { archetype: 'rulebook', accent: 'green', explain: "Deon's: if prices drop, then I check only on Fridays.", story: { artKey: ART, still: 'rule-card' } },
    },
    {
      kind: 'idea',
      title: 'Decide before the hard moment',
      // The IF24 link is in the VISIBLE body (VoiceOver-only lines are never drawn). World Investor Week 2026:
      // "Preparing in advance for potential change can help you stay the course." Co-issued by the SEC, so
      // "The SEC says" is exact; "can help", as the source says (screen 14 words it the same way); "stay the
      // course" (an idiom) is said as "keep to a plan".
      // https://www.finra.org/investors/insights/world-investor-week-2026
      body: 'Like a reason before a trade: the SEC says preparing ahead can help you keep to a plan.',
      scene: { archetype: 'shield', accent: 'green', explain: 'Deon wrote his rule on a calm day, for the week his journal showed was hard.', story: { artKey: ART, still: 'deon-calm' } },
    },
  ],
};

/* ── Screen 6: quick check (Sid's rule) ──────────────────────────────────────────────────────── */
// The worked rule (Deon's) faded onto a new trigger (a friend's post). SEC hot-stock alert: "Real-time
// discussion platforms and buy/sell indicators driven by social sentiment may lead you to make
// emotionally-driven or impulsive investment decisions" (URL as screen 3). WIW 2026 as screen 5.
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: "Sid's journal shows he broke his plan when a friend posted a hot stock. Which if-then rule fits him?",
  // Option 2 is Deon's own rule: the trap for a learner who memorised the example instead of the method.
  // Option 3 has the SAME trigger as the answer with a bad "then" (what Sid already did), so the question's
  // words alone never find the answer. The right option is not the unique longest (option 2 is longer).
  // Three options, so it fits on the phone with its picture (2026-10-18: "if a stock jumps" was cut).
  options: ['If a friend posts, then I wait a week', 'If prices drop, then I check only on Fridays', 'If a friend posts, then I buy it fast'],
  correct: 0,
  // FOMO is IF19's word, named with its gloss only after the learner has seen it acted out.
  explanationCorrect: "Yes. His rule starts with what set him off, a friend's post, and says what he will do instead. That feeling is FOMO, the fear of missing out.",
  // One reason after ANY wrong pick: Deon's rule (wrong trigger) and the same post with "buy it fast" (right
  // trigger, no calmer move).
  explanationWrong: "A rule starts with what sets you off, then swaps in a calmer move. For Sid, that was a friend's post, and the calmer move is to wait, not buy.",
  explainWhenRight: true,
  // Sid with his phone (the friend's post) beside Deon. No Sriyan, no labels.
  scene: {
    artKey: ART,
    frame: 'garage',
    a11y: "Sid holds his phone beside Deon's bench in the Moon Tees garage.",
    cast: [rest('sid', SID), rest('phone', PHONE), rest('journal-deon', DEON_BOOK)],
  },
};

/* ── Screen 7: Sriyan's one-page plan (the worked example) ───────────────────────────────────── */
// Lines 1 to 5 are earlier lessons and line 6 is today's if-then rule; each pill is its lesson's own word,
// so the page is a recall plus one new line, not new content. Line 1: SEC Pub. 009, "Decide how many years you have to meet each specific goal" (URL as
// screen 2). Line 2: SEC "Ten Things", "The first step to successful investing is figuring out your goals
// and risk tolerance" https://www.sec.gov/investor/pubs/tenthingstoconsider.htm . Line 3 fees and line 4
// recall IF6/IF20 and IF8; background only (never "The SEC says", see SOURCES), the Director's Take:
// "consider the impact of fees on your investments"; "continue to invest according to your investment
// plan, even when the market swings up and down."
// https://www.investor.gov/additional-resources/spotlight/directors-take/dont-panic-plan-it
// Line 5: Beginners' Guide, rebalance "on a regular time interval, such as every six or twelve months";
// "rebalancing tends to work best when done on a relatively infrequent basis."
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
// Line 6: Sriyan's own rule, a second worked rule different from Deon's, so the learner sees two.
/** The plan page's icon slots (if25-places.ts PLAN_ICON_X and planLineY): lines 1 to 6 at rows 7 to 47. */
const ICON_X = 8;
const iconY = (k: number) => 7 + 8 * k;
/** Page pills on the plain wall right of the page (x 32 to 74 is kept plain), beside their lines. */
const LABEL_X = 33;
const ICONS = ['ico-goal', 'ico-drop', 'ico-mix', 'ico-add', 'ico-check', 'ico-rule'] as const;
/*
 * The page builds: each chip lists the earlier icons `instant` and stamps its own `fresh` ones 300ms apart,
 * so any chip can follow any other (a jump from chip 1 to chip 3 pops lines 3 and 4 in and stamps 5 and 6).
 */
const icons = (upto: number, fresh: number): StoryCue[] =>
  ICONS.slice(0, upto).map((actor, k): StoryCue =>
    k < upto - fresh
      ? { actor, do: 'stamp', instant: true, at: at(ICON_X, iconY(k)) }
      : { actor, do: 'stamp', at: at(ICON_X, iconY(k)), atMs: (k - (upto - fresh)) * 300 },
  );
/*
 * Each chip labels two adjacent lines (8 rows apart). A pill is 6.5 rows tall at 4x, the scale every iPhone
 * draws (the stage bleeds through the card padding, STAGE_BLEED). The pair's first pill sits 2 rows above
 * its icon and the second 1 row above: 9 rows apart, clear even at 3x, so the spacing is margin. Labels of
 * different chips are never on stage together (a dropped id leaves at once).
 */
const lineLabel = (k: number, text: string): StoryLabel => ({ id: `l${String(k + 1)}`, text, at: at(LABEL_X, iconY(k) - (k % 2 === 0 ? 2 : 1)), tone: 'ink' });
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The plan',
  title: 'A one-page plan',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sriyan's one-page plan",
        artKey: ART,
        // Line 6 (if-then rules) was taught on screen 5 of THIS lesson, so the footer says so.
        footer: 'Example plan. Lines 1 to 5 come from earlier lessons, line 6 from today.',
        states: [
          {
            chip: 'Why and when',
            frame: 'plan-wall',
            // "For his future" as well as "40 years away": the term card and challenge 4 say a plan starts
            // with what the money is for AND by when, so the worked example does both.
            caption: `Line 1: money for his future, ${years(FAR_YEARS)} away. Line 2: he can live through a big drop without selling.`,
            a11y: "Sriyan's plan pinned on the garage wall. A gold flag lights line 1, then an amber down arrow lights line 2.",
            labels: [lineLabel(0, 'Time horizon'), lineLabel(1, 'Risk tolerance')],
            cast: icons(2, 2),
          },
          {
            chip: 'What he does',
            frame: 'plan-wall',
            // "3-fund mix, mostly stock funds": IF9's words, no tickers.
            caption: 'Line 3: a 3-fund mix, mostly stock funds, with low yearly fees. Line 4: add the same amount every month.',
            a11y: 'Lines 3 and 4 light up: a three-colour mix block, then a gold coin with a plus.',
            labels: [lineLabel(2, '3-fund mix'), lineLabel(3, 'Add monthly')],
            cast: icons(4, 2),
          },
          {
            chip: 'When he acts',
            frame: 'plan-wall',
            // "Check, reset": one pill recalls IF24's weekly check-in and IF21's yearly reset, short enough to
            // sit beside its line; the caption says it in full.
            caption: 'Line 5: check weekly, reset the mix yearly. Line 6: if prices drop a lot, he rereads this page.',
            a11y: 'Lines 5 and 6 light up: a calendar page with a tick, then a small rule card. All six lines are lit.',
            labels: [lineLabel(4, 'Check, reset'), lineLabel(5, 'If-then rules')],
            cast: icons(6, 2),
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Investment plan',
      plain: "One page, written while calm: what your money is for and by when, your mix, and what you'll do in a drop.",
      scene: { archetype: 'target', accent: 'green', explain: "Sriyan's has 6 lines: five from earlier lessons, plus today's if-then rule.", story: { artKey: ART, still: 'plan-page' } },
    },
    {
      kind: 'idea',
      title: 'Write it while calm',
      // World Investor Week 2026 (co-issued by the SEC's OIEA, so "The SEC says" is exact): "Being resilient
      // means having a plan in place that will help you achieve your financial goals despite market changes
      // that might occur along the way." https://www.finra.org/investors/insights/world-investor-week-2026
      // "Price swings" is IF2's word for market changes; "can help" is weaker than the source's "will help".
      // Not the Director's Take, which disclaims the Commission's views and needs a "risk-appropriate,
      // diversified" plan (a plan to hold one hot stock would not count).
      body: 'The SEC says having a plan in place can help you reach your goals despite price swings.',
      scene: { archetype: 'anchor', accent: 'green', explain: 'Written on a calm day, it tells you what to do on a scary one.', story: { artKey: ART, still: 'sriyan-page' } },
    },
  ],
};

/* ── Screen 8: quick check (the learner writes Deon's mix line) ──────────────────────────────── */
// The faded worked example: Sriyan's plan was built in full; now the learner writes the one line that
// differs for Deon, BEFORE screen 9 shows it (predicting first makes the reveal stick). It needs only IF2's
// time horizon turned around. The printer is IF4's: Moon Tees bought it with Sriyan's loan and Sid's money.
// SEC Pub. 009: "if you are saving for a short-term goal, five years or less, you don't want to choose
// risky investments, because when it's time to sell, you may have to take a loss." (URL as screen 2).
const s8: NativeChoiceStep = {
  type: 'microCheck',
  question: `Deon's turn. His goal: a bigger printer for Moon Tees in ${years(NEAR_YEARS)}. Which mix line fits that goal?`,
  // Short enough for a 2x2 grid, so the question fits on the phone with its picture (2026-10-18); the reason
  // ("a drop might not recover before he needs the money") is in both explanations. Option 2 is the "more
  // stocks, more growth" trap and is as long, so the right answer is not the unique longest.
  options: ['Less in stocks', 'More in stocks', 'One hot stock', 'No mix at all'],
  correct: 0,
  // "5 years away or less" is the SEC's own threshold, attributed, not a money figure.
  explanationCorrect: `Yes. In ${years(NEAR_YEARS)}, a drop might not recover before he needs the money. The SEC says goals 5 years away or less do not fit risky picks.`,
  explanationWrong: `Think about time. In ${years(NEAR_YEARS)}, a drop might not recover before he needs the money, so his mix holds less in stocks.`,
  explainWhenRight: true,
  // Deon and his goal's printer. No friends, no labels.
  scene: {
    artKey: ART,
    frame: 'garage',
    a11y: 'Deon at his bench with the Moon Tees printer, the one he wants to replace with a bigger one.',
    cast: [rest('printer-new', at(35, 29))],
  },
};

/* ── Screen 9: three plans, when to change, the close ────────────────────────────────────────── */
// Beginners' Guide: "There is no single asset allocation model that is right for every financial goal."
// Two friends with the same timing have the same kind of mix and the friend with a near goal has another,
// so the picture says timing, not personality, drives the difference. Orchid (owning) and teal (lending)
// are IF4's colours, so the bars read without a key; they stamp in and never grow (no motion implies prices).
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
/** Each page's empty mix slot (if25-places.ts PAGE_XS + 2, row 12), where a 10x3 bar stamps. */
const PAGE_BAR = { sri: at(11, 12), deon: at(35, 12), sid: at(60, 12) } as const;
const boardPeople: StoryCue[] = [still('sriyan', SRI), still('journal-sri', SRI_HOLD), still('sid', SID), still('journal-sid', SID_HOLD)];
/*
 * The friends' pills on the floor under each friend; Deon's on the bench front under him (row 37, below
 * his figure's last row 36), a band of its own, so each pill has room to spare (all three fit even at 3x).
 */
const BENCH_FRONT = 37;
const yearsLabel = (who: 'sri' | 'deon' | 'sid', n: number, x: number): StoryLabel => ({
  id: who,
  text: years(n),
  at: at(x, who === 'deon' ? BENCH_FRONT : FLOOR),
  tone: who === 'deon' ? 'accent' : 'ink',
});
const s9: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(9),
  label: 'Three plans',
  title: 'Three friends, three plans',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Why Deon's plan looks different",
        artKey: ART,
        footer: 'Example plans. Source: SEC (investor.gov).',
        states: [
          {
            chip: 'Sid and Sriyan',
            frame: 'board',
            // "Plan for money 40 years away": the only money in the story is practice cash, which nobody needs
            // in 40 years, so "this money" would point at the wrong thing.
            caption: `Sid and Sriyan plan for money ${years(FAR_YEARS)} away. With time to wait out drops, their mixes are mostly stocks.`,
            a11y: 'Over Sriyan and over Sid, each pinned page gets a mix bar that is almost all purple: mostly stocks.',
            labels: [yearsLabel('sri', FAR_YEARS, 5), yearsLabel('sid', FAR_YEARS, 47)],
            cast: [...boardPeople, { actor: 'mix-long', do: 'stamp', at: PAGE_BAR.sri, atMs: 0 }, { actor: 'mix-long-b', do: 'stamp', at: PAGE_BAR.sid, atMs: 300 }],
          },
          {
            chip: 'Deon',
            frame: 'board',
            // Confirms the learner's screen 8 answer in the same words.
            caption: `Deon's printer is ${years(NEAR_YEARS)} away. A drop might not recover by then, so he holds less in stocks.`,
            a11y: "Over Deon's bench, his pinned page gets a mix bar that is mostly teal: less in stocks.",
            labels: [yearsLabel('deon', NEAR_YEARS, 29)],
            cast: [...boardPeople, { actor: 'mix-near', do: 'stamp', at: PAGE_BAR.deon, atMs: 0 }],
          },
          {
            chip: 'All three',
            frame: 'board',
            // Beginners' Guide, "no single asset allocation model that is right for every financial goal".
            caption: 'Different goals and timing need different mixes. No one mix is right for every goal.',
            a11y: 'All three pages show their mix bars: two mostly purple over Sriyan and Sid, one mostly teal over Deon.',
            labels: [yearsLabel('sri', FAR_YEARS, 5), yearsLabel('deon', NEAR_YEARS, 29), yearsLabel('sid', FAR_YEARS, 47)],
            // All three stamp in turn, so the chip moves something on arrival (a bar already shown just pulses).
            cast: [
              ...boardPeople,
              { actor: 'mix-long', do: 'stamp', at: PAGE_BAR.sri, atMs: 0 },
              { actor: 'mix-near', do: 'stamp', at: PAGE_BAR.deon, atMs: 150 },
              { actor: 'mix-long-b', do: 'stamp', at: PAGE_BAR.sid, atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Change a plan when your life changes',
      // Beginners' Guide: "The most common reason for changing your asset allocation is a change in your time
      // horizon."; "a change in your risk tolerance, financial situation, or the financial goal itself"; "do
      // not change their asset allocation based on the relative performance of asset categories". All four
      // reasons and the non-reason in the VISIBLE body (VoiceOver-only lines are never drawn). "A new job"
      // stands for the source's "financial situation": "a change in money" read to a kid as the mix going up
      // or down, the very thing the next sentence rules out.
      body: "A new goal, timing, job or risk tolerance is a reason. Hot or scary months aren't.",
      scene: { archetype: 'fork', accent: 'green', explain: "Like Deon's goal moving closer. After a hot month, the mix just gets its usual reset.", story: { artKey: ART, still: 'deon-goal' } },
    },
    {
      kind: 'takeaway',
      // SEC Pub. 009, verbatim but for the pronoun: "You just need to know a few basics, form a plan, and be
      // ready to stick to it." The course closes on a plan, never on an account or a first real investment.
      body: 'The SEC sums it up: know a few basics, form a plan, and be ready to stick to it.',
      scene: { archetype: 'split', accent: 'green', story: { artKey: ART, still: 'graduation' } },
    },
  ],
};

/* ── Screen 10: vocab (VocabConversation) ────────────────────────────────────────────────────── */
// 4 terms, so VocabConversation asks all 4. Each definition is word for word its Learn card. Every `ask` is
// a new person in a new situation (Zoe, Leo, Nia, Kai) with no term word in it, so the quiz tests the idea,
// not a keyword. The vocab people are not the practice people: Ana, Ben (screen 11) and Mia (screen 12)
// keep the roles IF24's phone lesson gave them. `sentence` is the line after "It's X." on a wrong answer.
const s10: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    { term: 'Outcome', definition: 'What your money did over a stretch of time, like a month or a year.', example: `Example: Sid's practice mix grew ${pct(MONTH.sid)} in one month.`, sentence: "You don't control it, so one month of it can't grade a choice.", ask: 'Which word fits? At the end of the month, Zoe looks only at how much her mix went up or down.' },
    // "Checked in once a week" matches the story; the first pass said Sriyan "held through a drop", which no
    // screen showed.
    { term: 'Process', definition: 'The choices you control: your mix, your reasons, your check-ins, and what you do when prices drop.', example: 'Example: Sriyan wrote a reason before each trade and checked in once a week.', sentence: 'You control it, so a review looks at it first.', ask: 'Which word fits? Leo asks himself: did I add money on time, write my reasons, and hold through the drop?' },
    // The ask avoids "if" too, so it is not matched on the shape of the sentence alone.
    { term: 'If-then rule', definition: 'A choice written ahead of time: if this happens, then I will do that.', example: "Example: Deon's rule: if prices drop, then he checks only on Fridays.", sentence: 'You decide it while calm, before the hard moment comes.', ask: 'Which word fits? Nia decides ahead of time what she will do when a friend posts a hot stock: wait a week.' },
    { term: 'Investment plan', definition: "One page, written while calm: what your money is for and by when, your mix, and what you'll do in a drop.", example: "Example: Sriyan's page has 6 lines, from his goal to his if-then rules.", sentence: 'People write it on a calm day and follow it on a scary one.', ask: 'Which word fits? Kai fills one page: what his money is for, when he needs it, his mix and his check-in days.' },
  ],
};

/* ── Practice (screens 11 to 14) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each is written to read as the reason
// either way; `explainWhenRight` offers it behind Why? after a right answer too.

// Compare, with new people and new numbers. The trap is "Neither: a month is too short", the misuse of
// screen 3: one month's RESULTS can't grade a choice (screens 3 and 4 say exactly that, never "a month"),
// but whether you kept your plan can be checked any day.
const s11: NativeChoiceStep = {
  type: 'quiz',
  // Starts "Example:", which tags both made-up figures (CONSTITUTION 3.1).
  question: `Example: Ana kept her plan and her mix fell ${pct(ANA_FELL)}. Ben broke his for a hot stock and gained ${pct(BEN_GAINED)}. Whose process was better?`,
  // The right option is not the unique longest (option 3 is longer). Three options, so it fits on the phone
  // with its picture (2026-10-18: "Both: each made choices" was cut).
  options: ["Ana's: she kept her plan", "Ben's: his mix grew more", 'Neither: a month is too short'],
  correct: 0,
  explanation: "Process is the choices: Ana kept her plan and Ben broke his. One month's results can't grade a choice, but you can check choices any day.",
  explainWhenRight: true,
  // Two NEUTRAL journals (no friend's colour), so the picture does not hint whose plan held.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: 'Two practice journals stand side by side on the workbench under the lamp.',
    cast: [rest('journal-a', at(24, 30)), rest('journal-b', at(48, 30))],
  },
};
// Apply, two steps: find what Mia's moments share (scary news, a trigger the lesson never showed), then the
// rule that starts there. FINRA turbulent markets: "Avoid impulsive decisions when markets become volatile or
// economic conditions change." (URL as screen 5); WIW 2026 as screen 5. Option 2 is Sid's rule (screen 6,
// word for word); option 3 has the SAME trigger as the answer with a bad "then" (sell), so the trigger words
// alone never find it. Three options, so it fits on the phone with its picture (2026-10-18: "if I feel
// nervous" was cut).
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: "Mia keeps wanting to sell. Each time, it's the day after a scary news story. Which if-then rule fits her?",
  // The right option is not the unique longest (option 3 is longer).
  options: ['If I see scary news, then I wait', 'If a friend posts, then I wait a week', 'If I see scary news, then I sell before it drops'],
  correct: 0,
  explanation: 'Her urge to sell comes after scary news, so her rule starts there and says what she will do instead of selling.',
  explainWhenRight: true,
  // An open journal with nothing stamped on it; band [8, 40) so the whole spread shows.
  scene: { artKey: ART, frame: 'journal', band: [8, 40], a11y: 'An open practice journal on the workbench under the lamp, its weekly lines written in pencil.' },
};
// Decide: a new person's goal changes (college in 8 years becomes a car in 2), so her timing changes, the
// source's most common reason to change a mix. Beginners' Guide and SEC short goal as screens 8 and 9. The
// wrong options are two misconceptions screens 8 and 9 answered: plans never change, add stocks to grow
// faster. Three options, so it fits on the phone with its picture (2026-10-18: "wait for a hot month" was
// cut). "Her goal is closer" is screen 9's "Deon's goal moving closer".
const s13: NativeChoiceStep = {
  type: 'quiz',
  question: "Example: Jo's plan was for college, 8 years away. Now it's for a car in 2 years. What happens to her plan?",
  // The right option is not the unique longest (tied with option 2).
  options: ['She changes it: her goal is closer', 'She keeps it: a plan never changes', 'She adds stocks to grow it faster'],
  correct: 0,
  explanation: 'A change in timing is the most common reason to change a mix. With 2 years left, a drop might not recover in time.',
  explainWhenRight: true,
  // Three BLANK plan pages over Deon; band [4, 40): at [4, 36) Deon's bench row fell into the fade.
  scene: { artKey: ART, frame: 'board', band: [4, 40], a11y: 'Three blank plan pages pinned on the Moon Tees wall, above Deon at his bench.' },
};
// Whole-lesson retrieval: one statement each from screens 3, 2, 9 and 5, two true and two false.
const s14: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture (a still): the three finished plans over the three friends.
  scene: { artKey: ART, frame: 'graduation', a11y: 'Sriyan and Sid stand below their pinned plans, Deon at his bench between them, each page with its own mix.' },
  statements: [
    // investor.gov "Mutual Funds, Past Performance": "the SEC requires funds to tell investors that a fund's
    // past performance does not necessarily predict future results." "Necessarily" kept: without it the
    // line overclaims.
    // https://www.investor.gov/introduction-investing/investing-basics/glossary/mutual-funds-past-performance
    { s: 'A great practice month means next month will be great too.', a: false, explanation: "One month says little about the next. The SEC makes funds say past results don't necessarily predict future ones." },
    { s: 'You can follow your plan perfectly and still have a down month.', a: true, explanation: 'You control your choices, not prices. A good process can still have a bad outcome.' },
    // Beginners' Guide: not on relative performance; the mix is reset on its schedule (screen 7, line 5).
    { s: 'Stocks did great this month, so it is time to change the plan to more stocks.', a: false, explanation: 'A hot month is not a reason. Plans change when goals or timing do, and the mix is reset on its schedule.' },
    // World Investor Week 2026, "Preparing in advance for potential change can help you stay the course."
    { s: 'Writing a rule ahead of time can help you keep to your plan.', a: true, explanation: 'Deciding while calm helps. The SEC says preparing ahead for change can help you keep to your plan.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; no story names ─────────────────────────── */
// Each question is a situation, not a definition, and self-contained (no Sid, Sriyan or Deon). The correct
// option is never the unique longest. IF25 is the course's last lesson, so these feed no later warmup;
// question 5 is written for completeness.
const challenge: ChallengeQuestion[] = [
  {
    question: "A friend's practice mix grew a lot this month, but she broke her plan to get there. How would you rate her month?",
    // Four options of equal length: the answer cannot be found by its shape.
    options: ['Good outcome, poor process', 'Good outcome, good process', 'Poor outcome, poor process', 'Poor outcome, good process'],
    correct: 0,
    explanation: 'The outcome, what her mix did, was good. The process, her choices, was poor: she broke her plan.',
  },
  {
    question: "Why can't one month of results grade an investing plan?",
    options: ['A surprise can make one month look great', 'Results only count once you sell everything', 'Prices only move a little in a month', 'A month always ends with a loss'],
    correct: 0,
    // FINRA "Get Off the Bench" (several years), without a vague "experts".
    explanation: 'One surprise can make a short stretch look great or awful, so results are compared over several years, not a month.',
  },
  {
    question: 'Someone wants to sell every time she checks prices late at night. Which if-then rule matches what sets her off?',
    // Option 4 has the SAME trigger as the answer with a bad "then", so the trigger words alone never find it.
    options: ["If it's late at night, then I don't check prices", 'If a stock jumps, then I buy more of it that same day', 'If prices drop, then I sell half right away', "If it's late at night, then I sell half"],
    correct: 0,
    explanation: 'Her urge starts with late-night checking, so her rule starts there and says what she will do instead.',
  },
  {
    question: 'Which line belongs on a one-page investment plan?',
    options: ['What the money is for and by when', "A guess at next month's prices", 'Which hot stock a friend just posted', 'The best result anyone got this year'],
    correct: 0,
    // SEC Pub. 009: "Decide how many years you have to meet each specific goal".
    explanation: "A plan starts with what the money is for and when it's needed. Guesses and hot tips aren't part of a plan.",
  },
  {
    question: 'When does it make sense to change an investment plan?',
    options: ['When your goal or timing changes', 'When stocks just had a great month', 'Right after prices drop a lot', 'Whenever a friend changes theirs'],
    correct: 0,
    // Beginners' Guide: time horizon, goal, situation or risk tolerance; not relative performance.
    explanation: "Change a plan when your life changes, like a goal moving closer. A hot or scary month isn't a reason.",
  },
];

/*
 * Every figure this lesson may show (native-lesson-pin refuses any other). All made up: the friends'
 * month (1%, 3% for the S&P 500, 6%) and screen 11's Ana and Ben (2%, 5%). No real $ or % figure appears;
 * the lesson's real statements are all qualitative and attributed (SEC, FINRA, investor.gov).
 */
export const figures: NativeFigures = {
  real: [],
  examples: [MONTH.sriyan, MONTH.sp500, MONTH.sid, ANA_FELL, BEN_GAINED].map(pct),
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:25',
  // The raw courseIndex lesson this replaces (checked 2026-10-17: f26d71c7, xp 50). If the web lesson
  // changes, the fingerprint stops matching, the app falls back to the synced lesson and native-lesson-pin
  // fails printing the new value.
  source: { fingerprint: 'f26d71c7', title: 'Paper Trading: Evaluate & Graduate', reviewedAt: '2026-10-17' },
  num: 25,
  title: 'Paper Trading: Evaluate & Graduate',
  xp: 50,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14],
  challenge,
};

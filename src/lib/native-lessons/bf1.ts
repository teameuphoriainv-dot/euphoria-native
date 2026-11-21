/**
 * Behavioral Finance lesson 1, "Your Brain vs. Your Money", rewritten for the phone ("Only 2 left!").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways", then "keep working until you finish all pathways". Lesson 1 of each pathway becomes an
 * interactive pixel story, modelled on Investing Fundamentals (native-lessons/if1.ts to if25.ts). His words for
 * those stories hold here: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas.
 * Make them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure the
 * questions make sense and actually build up knowledge throughout. It should be building on each other, not
 * just throwing concepts at them." On quiz pictures: "rather keep pics", then "cut the dialogue": every question
 * keeps its full picture, and its words fit an iPhone 17. This lesson is rewritten IN THE APP ONLY: it replaces
 * the synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing: a learner may open this pathway first, so the friends are introduced in one
 * line and nothing points at another course. Every made-up number is tagged as an example (CONSTITUTION 3.1);
 * nothing says what anyone should do with their money (3.3): the lesson shows what fast thinking, slow thinking
 * and a loss do to people, never which one to use; no em or en dashes (section 4). Build spec: scratchpad
 * stories/bf1/spec.md (2026-10-28).
 *
 * THE STORY. One evening at Moon Tees, Deon's sign says "Only 2 left!". Sid (the bold one, a hunch) buys a glow
 * tee in a second; Sriyan (the careful one, a notebook, a plan) checks his notes and sleeps on it. At closing
 * Deon finds a forgotten $10 bill and smiles a little; then a gust from the door blows it away and a storm cloud
 * rolls in over him, because losing it feels far worse. Every later screen returns to that evening: fast and slow thinking
 * (Sid and Sriyan), a shortcut that slips the same way every time (the sign, then the learner's own bat and ball
 * answer), and the loss that weighs about twice as much (Deon's bill), and the field that studies all three.
 * Words, each shown in a picture before it is named: System 1, System 2, bias, loss aversion, behavioral finance.
 *
 * WHAT LATER LESSONS NEED FROM THIS ONE (lessons 2 to 25 stay the synced lessons; course data grep, 2026-10-28):
 * System 1 as the fast, automatic read (L3, L4 "Lesson 1 called this the fast System 1 read", L9, L10 "Lesson 1
 * showed System 1 answering before you have decided to think", L18, L22): screen 3 and screen 4's puzzle, which
 * makes exactly that happen. System 2 as slow and effortful (L8, L9 "the slow, effortful thinking from lesson 1",
 * L10, L22): screen 3. Loss aversion (L3, L5 to L10, L14, L17, L19, L23 to L25): screen 6. Bias (L2's whole
 * lesson, L5, L8 to L10, L22, L25): screen 5, and its full name "cognitive bias", which L2 uses 11 times without
 * defining, on the vocab card. Behavioral finance (L5, L9, L10, L21, L22, L24, L25): screen 8.
 * NOT KEPT: the DALBAR gap. Synced lessons 2, 3 and 25 say "Lesson 1 measured the damage as a 4.61% gap"; after
 * this rewrite that callback points at a number the app's lesson 1 does not show (reported to the lead).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - Daniel Kahneman, Nobel Prize lecture "Maps of Bounded Rationality", 8 December 2002 (Les Prix Nobel, pp.
 *    449 to 489): "The operations of System 1 are fast, automatic, effortless, associative, and difficult to
 *    control or modify. The operations of System 2 are slower, serial, effortful, and deliberately controlled"
 *    (p. 450); the "intuitive judgments of these experts did not conform to statistical principles with which
 *    they were thoroughly familiar" (p. 450); the bat and ball puzzle, "A bat and a ball cost $1.10 in total.
 *    The bat costs $1 more than the ball. How much does the ball cost?", "Almost everyone reports an initial
 *    tendency to answer '10 cents'", "50% (47/93) of Princeton students ... gave the wrong answer", "the
 *    monitoring is normally quite lax" (p. 451); loss aversion, "most people will reject a gamble with even
 *    chances to win and lose, unless the possible win is at least twice the size of the possible loss" (p. 461)
 *    and "steeper for losses than for gains by a factor of about 2 to 2.5" (p. 462, page re-checked against the
 *    lecture's printed page numbers, 2026-10-29); "feelings such as the pain of
 *    losses" (pp. 464 to 465); Tversky and Kahneman 1974, quoted: "In general, these heuristics are quite useful,
 *    but sometimes they lead to severe and systematic errors" (p. 465).
 *    https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
 *  - Nobel Prize in Economic Sciences 2002, press release: Kahneman "has also discovered how human judgment may
 *    take heuristic shortcuts that systematically depart from basic principles of probability".
 *    https://www.nobelprize.org/prizes/economic-sciences/2002/press-release/ (motivation also on
 *    https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/)
 *  - Nobel Prize in Economic Sciences 2017, press release (Richard Thaler): "Thaler was one of the founders of the
 *    field of behavioural finance, which studies how cognitive limitations influence financial markets";
 *    "psychologically realistic assumptions"; "these human traits systematically affect individual decisions as
 *    well as market outcomes". https://www.nobelprize.org/prizes/economic-sciences/2017/press-release/
 *  - FTC staff report "Bringing Dark Patterns to Light", September 2022, Appendix A: "False Low Stock Message:
 *    Creating pressure to buy immediately by saying inventory is low when it isn't. Example: 'Only 1 left in
 *    stock'"; "Baseless Countdown Timer: Creating pressure to buy immediately by showing a fake countdown clock";
 *    footnote 30, quoting the UK CMA: "Numerous experiments and studies find an effect of scarcity claims on
 *    click-through rates, purchase, perceived value".
 *    https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf
 *    (report page https://www.ftc.gov/reports/bringing-dark-patterns-light)
 *  - Design: the IF lessons' research base (CESE 2017 schema building and worked examples; IES "Organizing
 *    Instruction and Study", Rec. 2, 4, 5, 7; Fyfe et al. on concreteness fading), as recorded in if1.ts and if4.ts.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's claims a check could not hold, or that a 13 year old does not need on day
 * 1): the DALBAR study and all its figures (a paid, proprietary study with no primary source to check, its
 * method disputed), the raw "2.5x" (Kahneman's own range is about 2 to 2.5; the lesson says "about twice"),
 * prospect theory as a term (lesson 7 is its lesson), the "amygdala hijack" (no primary source), the COVID crash
 * quiz and its dollar figures, "92% of professional fund managers", and the raw scenario and challenge that tell
 * the learner what to do in a crash or to automate their investing (advice, 3.3).
 *
 * ONE WORD PER IDEA: "fast thinking" and "slow thinking" until the toggle names them System 1 and System 2,
 * then both; "shortcut" (never heuristic); "bias" (its full name, cognitive bias, said once on the vocab card
 * as a bridge to lesson 2); "finding" and "losing" (the story's
 * words) for a gain and a loss; "feel" for how big a feeling is; never "rational", "irrational" or "should".
 *
 * REVIEW ROUND (2026-10-29): a 13 year old's read, a re-check of every quote against fresh downloads of its source,
 * and a look at every picture moved these off the 2026-10-28 draft, each for the reason noted beside it: beat 5's
 * bill is blown off the counter the same night by a gust the learner sees (it faded "the next night", so the loss
 * had no visible cause and the bill sat out all day); practice 4's picture is Elm Street outside (it was screen
 * 2's shop strip again) and screen 7's is framed high on the rainy window (it matched screen 2's rows); the bat
 * and ball sketch is redrawn (the bat read as a quill, the ball was too small at 3x); practice 1 says what the
 * game sells; practice 3's right answer names the shortcut (it restated the question); the "Everyone" state ends
 * "if we stop to think"; the shortcuts card no longer says "usually right" twice; the vocab card bridges to L2.
 *
 * CHECK ROUND (2026-10-29, a second checker's four passes: reader, facts, art, canon): the storm cloud is redrawn
 * 20x14 and hides the round moon sign whole (the smaller one left the sign's chains showing, so it read as a
 * cloud-shaped sign on chains), and Atlas moves to x 57 at closing so no half shirt peeks beside him; the
 * thought bubble moves off the window's own moon; the phone's countdown banner reads 5:00 (three dashes stood
 * where the time goes); Elm Street's lamp pool is one flat step (two steps read as a grey mound); screen 4's
 * strip ends above the pencil; screen 2's picture is the moment before anyone buys (both tees on the wall).
 * Copy: beat 2 names the glow tee; beat 3 says what "sleep on it" means; screen 4's feedback no longer reads as
 * if only half of Princeton students hear 10 cents first, and its wrong reason serves a 1 cent answer too;
 * screen 7's right option no longer shares the word "loss" with the question; the shortcut card and true or
 * false 1 say "keep slipping" and "again and again" (a systematic slip does not happen every time); "won a
 * Nobel Prize partly for"; true or false 3 no longer credits Kahneman with Frederick's Princeton result;
 * practice 1 says what is sold, then what ticks; challenge 3 says "Example"; challenge 5 drops "stock", a word
 * this lesson never teaches; the vocab ask for loss aversion is a new situation (a fine and a prize).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. The lead
 * registers it there and its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/bf1-story.ts (Deon is drawn INTO the shop frames at DEON_AT, CF1's shop, which
 * bf1-places.ts imports instead of redrawing). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'bf1';
const deckId = (screen: number) => `native:behavioral-finance:1:s${String(screen)}`;

/*
 * THE NUMBERS. Deon's bill and the coin flips are made up (CONSTITUTION 3.1: every screen that shows one says
 * "Example"). The bat and ball puzzle's are real: the puzzle as Kahneman's Nobel lecture quotes it, in cents,
 * with its own arithmetic computed here, so the right answer and the slip can never stop adding up.
 */
const usd = (n: number) => `$${String(n)}`;
const cents = (c: number) => (c % 100 === 0 ? `$${String(c / 100)}` : `$${(c / 100).toFixed(2)}`);
/** Deon's forgotten bill. */
const BILL = 10;
/** The win most people need before an even coin flip feels worth it: at least twice the loss (Kahneman, p. 461). */
const WIN_NEEDED = BILL * 2; // 20, the answer
const JUST_MORE = BILL + 1; // 11, the "anything more than I could lose" slip
/** The vocab ask's and screen 7's smaller amount, and challenge 4's coin flip. */
const SMALL = 5;
const CH_FLIP = 50;
/** The bat and ball puzzle, in cents: the total, how much more the bat costs, and what follows. */
const PUZZLE_TOTAL = 110;
const PUZZLE_MORE = 100;
const BALL = (PUZZLE_TOTAL - PUZZLE_MORE) / 2; // 5 cents, the answer
const BAT = BALL + PUZZLE_MORE; // 105, $1.05
const FAST_BALL = PUZZLE_TOTAL - PUZZLE_MORE; // 10 cents, the answer fast thinking gives
const FAST_TOTAL = FAST_BALL + FAST_BALL + PUZZLE_MORE; // 120: with a 10 cent ball the two cost $1.20

/*
 * THE STAGE (bf1-places.ts, "THE STAGE GRID"). Sriyan, the careful one, always on the LEFT facing right; Sid,
 * the bold one, always on the RIGHT facing left; Deon drawn into the shop between them. Nobody crosses the
 * middle, so no two people overlap and no one walks over Deon.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). At the fair they stand on its floor. */
const Y = 23;
const FAIR_Y = 27;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand the column at x 20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand the column at x 59 on rows 34..35. */
const SID = at(59, Y);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body: Sriyan's
 * notebook (5x5) at x 21, Sid's tee (8x8) and coin (6x6) ending at x 58.
 */
const NOTEBOOK = at(21, 33);
const SID_TEE = at(51, 31);
const SID_COIN = at(53, 33);
/** Deon's right hand (x 45..46, rows 34..36): Sid's coin lands there. A prop may meet a drawn-in figure. */
const DEON_HAND = at(45, 32);
/** The two glow tees on the wall either side of Deon's head, below the brass lamps. */
const TEE_L = at(23, 23);
const TEE_R = at(49, 23);
/** The sale card taped to the counter's front, left of the crescent plate (rows 38..43). */
const SALE = at(23, 38);
/** Over Sid's head (the bolt), beside Sriyan's (his bolt, his thought bubble), both clear of the hair. */
const BOLT_SID = at(62, 12);
const BOLT_SRI = at(12, 12);
// The bubble sits clear of the window's own moon (at x 9 the two moons touched) and its trailing dots end
// four rows over Sriyan's hair (check, 2026-10-29).
const DREAM = at(12, 10);
/** Closing time: the bill from Deon's apron to the counter's right end, the heart and the cloud over his head. */
const APRON = at(37, 31);
const BILL_AT = at(48, 32);
/** Beat 5: the gust's streaks just over the bill, and where the bill flies to (up and right) before it fades. */
const GUST_AT = at(46, 28);
const BILL_GONE = at(66, 26);
const HEART = at(37, 16);
/** The cloud (20x14) rolls in over the round moon sign and hides it, chains and all (bf1-props.ts says why). */
const CLOUD = at(29, 5);
/*
 * Pixel Atlas: right of the round sign in the open shop; over the glass case at closing (the cloud owns the
 * middle). At x 57 he covers the case's top shelf whole, so no half shirt peeks out beside him (check,
 * 2026-10-29: at x 61 a sliver of teal shirt and a gold speck showed at his left).
 */
const ATLAS_SHOP = at(43, 5);
const ATLAS_LATE = at(57, 5);
/*
 * Labels live in the floor lane (y 46, rows 46 to 52) under everyone's feet, so a pill never sits on a person.
 * The sign's pill is under the card it names; each friend's pill is under that friend.
 */
const FLOOR = 46;
const SIGN_LABEL = at(20, FLOOR);
const MONEY_LABEL = at(51, FLOOR);
const SRI_LABEL = at(8, FLOOR);
const SID_LABEL = at(60, FLOOR);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Three friends, three money
// moments, before any word (concreteness fading): a fast choice, a slow one, and a loss that hurts more than the
// same gain helped. One evening carries every example after this (IES Rec. 4). Pink is fast thinking (the BF
// kit's impulsive side), teal is Sriyan's notebook, green is found money, a storm is a loss.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Only 2 left!',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Only 2 left!',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line that introduces the friends: a learner may open this pathway first. Sriyan walks in on
            // the left and Sid on the right, in the order the caption names them after Deon's shop.
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street. His sign says: Only 2 left!',
            a11y: 'Moon Tees at night, Deon at his counter with two glow tees on the wall. Sriyan walks in on the left, Sid on the right, and a red sale card goes up.',
            labels: [{ id: 'sign', text: 'Only 2 left!', at: SIGN_LABEL, tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('tee-l', TEE_L),
              still('tee-r', TEE_R),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 1100 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 1100 },
              { actor: 'sale', do: 'stamp', at: SALE, atMs: 1600 },
              { actor: 'glint', do: 'play', at: at(25, 25), atMs: 2300 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 2300 },
            ],
          },
          {
            frame: 'shop',
            // System 1 before its name: quick, automatic, a feeling. "It just feels right": Sid goes with a hunch.
            // It names the glow tee (check, 2026-10-29: "grabs one" left "one what?", and screen 2 then said
            // "glow tees" as if the learner knew the word).
            caption: 'Sid grabs a glow tee in a second. No thinking it over: it just feels right!',
            a11y: "Sid hands Deon a gold coin, and the glow tee on the right comes off the wall into Sid's hand. A pink lightning bolt flashes over his head.",
            labels: [{ id: 'sign', text: 'Only 1 left!', at: SIGN_LABEL, tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('tee-l', TEE_L),
              still('sale', SALE),
              still('sriyan', SRI),
              still('sid', SID),
              // The coin appears in his hand, edge to edge with it, so it never overlaps his body.
              { actor: 'coin', do: 'enter', at: SID_COIN, ms: 200 },
              { actor: 'coin', do: 'slide', at: DEON_HAND, atMs: 300, ms: 450 },
              { actor: 'coin', do: 'exit', atMs: 800 },
              still('tee-r', TEE_R),
              { actor: 'tee-r', do: 'slide', at: SID_TEE, atMs: 1100, ms: 450 },
              // The bolt is an effect (an empty still): it flashes once and leaves nothing behind.
              { actor: 'zap', do: 'play', at: BOLT_SID, atMs: 1600 },
            ],
          },
          {
            frame: 'shop',
            // System 2 before its name: Sriyan checks his notes and sticks to his plan. "Sleep on it": decide
            // tomorrow, everyday English, and the bubble's moon says it in the picture.
            // "and decide tomorrow" says what the idiom means for a reader who has not met it (check, 2026-10-29).
            caption: "Sriyan checks his notebook first. The tee isn't in his plan, so he'll sleep on it and decide tomorrow.",
            a11y: 'Sriyan opens his teal notebook. A thought bubble with a moon and a Z rises beside his head. Sid holds his new glow tee.',
            labels: [{ id: 'sign', text: 'Only 1 left!', at: SIGN_LABEL, tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_SHOP),
              still('tee-l', TEE_L),
              still('sale', SALE),
              still('sriyan', SRI),
              still('sid', SID),
              still('tee-r', SID_TEE),
              { actor: 'notebook', do: 'enter', at: NOTEBOOK, atMs: 200 },
              { actor: 'dream', do: 'enter', at: DREAM, atMs: 1000, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1700 },
            ],
          },
          {
            frame: 'late',
            // The gain, small on purpose: "a little". The figure is on the label (say it once).
            caption: 'At closing, Deon finds a forgotten bill in his apron pocket. A nice surprise! He smiles a little.',
            a11y: 'Closing time, rain on the window. A green bill slides from Deon\'s apron onto the counter, and a small pink heart pops over his head.',
            labels: [{ id: 'money', text: `Found ${usd(BILL)}`, at: MONEY_LABEL, tone: 'accent' }],
            cast: [
              still('atlas', ATLAS_LATE),
              { actor: 'bill', do: 'enter', from: APRON, at: BILL_AT, atMs: 200, ms: 600 },
              { actor: 'heart', do: 'stamp', at: HEART, atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_LATE, atMs: 1800 },
            ],
          },
          {
            frame: 'late',
            // THE TURNING POINT, made big and given a cause the eye can follow (review, 2026-10-29: the first
            // draft's bill only faded on the counter "the next night", so a learner could miss what happened and
            // wonder why the bill sat there all day). Now, the same night: a gust sweeps the counter, the bill
            // flies off and is gone, a dashed outline marks where it lay, and a storm cloud (18x12, three times
            // the heart) rains over Deon. "Far worse" here; screen 6 measures it (about twice).
            // "the pain of losses": Kahneman, Nobel lecture pp. 464 to 465, https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
            caption: 'Then a gust from the door blows the bill away. Same amount, but losing it feels far worse.',
            a11y: 'A gust sweeps the counter and the bill flies off, leaving a dashed outline. A big grey storm cloud rolls in over Deon and rains on him.',
            labels: [{ id: 'money', text: `Lost ${usd(BILL)}`, at: MONEY_LABEL, tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_LATE),
              still('bill', BILL_AT),
              // The wind is an effect (an empty still): it may cross the bill it is about to lift.
              { actor: 'gust', do: 'play', at: GUST_AT, atMs: 150 },
              { actor: 'bill', do: 'slide', at: BILL_GONE, atMs: 350, ms: 550 },
              { actor: 'bill', do: 'exit', atMs: 900 },
              // The outline appears only once the bill is well clear of it, so the two never touch.
              { actor: 'bill-ghost', do: 'stamp', at: BILL_AT, atMs: 950 },
              { actor: 'cloud', do: 'stamp', at: CLOUD, atMs: 1250 },
              { actor: 'cloud', do: 'play', at: CLOUD, atMs: 1950, times: 2 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, two ways to decide ───────────────────────────────────────────────── */
// Recall of the story's first contrast, before the toggle names it. The wrong options are real beliefs: the
// difference was money, or taste. "Sid went with a feeling" is the story's own words.
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: 'How did Sid decide differently from Sriyan?',
  options: ['He went with a feeling', 'He had more money', 'He liked glow tees more'],
  correct: 0,
  explanationCorrect: 'Right. Sid decided in a second, from a feeling. Sriyan slowed down and checked his notebook first.',
  explanationWrong: 'It was how they decided. Sid went with a quick feeling. Sriyan stopped to check his notes before choosing.',
  explainWhenRight: true,
  // Both friends empty-handed: the notebook in Sriyan's hand would point at the answer. No labels. The moment
  // before anyone chooses, so both glow tees still hang on the wall (check, 2026-10-29: with one tee gone and
  // Sid empty-handed, the picture matched no moment of the story).
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Sriyan and Sid stand on either side of Deon at the Moon Tees counter, two glow tees on the wall and the red sale card below.',
    cast: [still('tee-l', TEE_L), still('tee-r', TEE_R), still('sale', SALE), still('sriyan', SRI), still('sid', SID)],
  },
};

/* ── Screen 3: two ways to think ─────────────────────────────────────────────────────────────── */
// Shown, then named: the toggle names each way on the friend who used it, the third state takes the idea off the
// friends (everyone has both), and the term cards say it plainly. Kahneman, Nobel lecture p. 450: "The operations
// of System 1 are fast, automatic, effortless ... The operations of System 2 are slower, serial, effortful, and
// deliberately controlled"; p. 451, "the monitoring is normally quite lax" (hence "when we stop").
// https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Fast and slow',
  title: 'Two ways to think',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two ways to think',
        artKey: ART,
        footer: "Example story. Fast and slow thinking: Daniel Kahneman's Nobel Prize lecture, 2002.",
        states: [
          {
            chip: 'Fast',
            frame: 'shop',
            caption: 'Fast thinking is quick and automatic, and takes no effort. Sid just felt it and bought. Its name: System 1.',
            a11y: 'Sid holds his new glow tee, a pink lightning bolt over his head. A label under him says Fast.',
            labels: [{ id: 'sid', text: 'Fast', at: SID_LABEL, tone: 'accent' }],
            cast: [still('tee-l', TEE_L), still('sid', SID), still('tee-r', SID_TEE), { actor: 'bolt-sid', do: 'stamp', at: BOLT_SID, atMs: 200 }],
          },
          {
            chip: 'Slow',
            frame: 'shop',
            caption: 'Slow thinking is careful, and it takes effort. Sriyan checked his plan first. Its name: System 2.',
            a11y: 'Sriyan opens his notebook, a thought bubble with a moon beside his head. Labels say Slow under him and Fast under Sid.',
            labels: [
              { id: 'sri', text: 'Slow', at: SRI_LABEL, tone: 'accent' },
              { id: 'sid', text: 'Fast', at: SID_LABEL, tone: 'ink' },
            ],
            cast: [
              still('tee-l', TEE_L),
              still('sid', SID),
              still('tee-r', SID_TEE),
              still('bolt-sid', BOLT_SID),
              still('sriyan', SRI),
              { actor: 'notebook', do: 'enter', at: NOTEBOOK, atMs: 200 },
              { actor: 'dream', do: 'enter', at: DREAM, atMs: 600, ms: 400 },
            ],
          },
          {
            chip: 'Everyone',
            frame: 'shop',
            // The misconception this answers: "Sid is a fast person, Sriyan a slow one". Both systems are in every
            // head; the fast answer arrives first for all of us (p. 451, "Almost everyone ...").
            // "if we stop to think", not "when we stop": a 13 year old reads the second as stopping everything.
            caption: 'Everyone has both. Fast thinking answers first, even for Sriyan. Slow thinking checks it, if we stop to think.',
            a11y: 'A pink bolt now flashes over Sriyan too, while he holds his notebook. Labels under both friends say Both.',
            labels: [
              { id: 'sri', text: 'Both', at: SRI_LABEL, tone: 'accent' },
              { id: 'sid', text: 'Both', at: SID_LABEL, tone: 'accent' },
            ],
            cast: [
              still('tee-l', TEE_L),
              still('sid', SID),
              still('tee-r', SID_TEE),
              still('bolt-sid', BOLT_SID),
              still('sriyan', SRI),
              still('notebook', NOTEBOOK),
              // 400ms in: coming from "Slow", the thought bubble in this spot fades out first.
              { actor: 'bolt-sri', do: 'stamp', at: BOLT_SRI, atMs: 400 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'System 1',
      plain: 'Fast thinking: quick, automatic and effortless. It runs all the time, often on feelings.',
      scene: { archetype: 'swing', accent: 'green', explain: 'Sid used it when he bought the tee in a second.', story: { artKey: ART, still: 'fast' } },
    },
    {
      kind: 'term',
      term: 'System 2',
      plain: 'Slow thinking: careful and effortful. It checks the facts, but only when we make the effort.',
      scene: { archetype: 'patience', accent: 'green', explain: 'Sriyan used it when he checked his notebook.', story: { artKey: ART, still: 'slow' } },
    },
  ],
};

/* ── Screen 4: try it, the bat and ball ──────────────────────────────────────────────────────── */
// The learner's own System 1, on the puzzle Kahneman's Nobel lecture uses to show it (p. 451): "Almost everyone
// reports an initial tendency to answer '10 cents'", "50% (47/93) of Princeton students ... gave the wrong
// answer". A wrong answer here is the lesson working, so the feedback says so. The numbers are the puzzle's own
// (real, figures.real); "about half" is 47 of 93, reviewed by hand (not a $ or % figure).
// https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: `Answer fast! A bat and a ball cost ${cents(PUZZLE_TOTAL)} in all. The bat costs ${cents(PUZZLE_MORE)} more than the ball. How much is the ball?`,
  options: [`${String(BALL)} cents`, `${String(FAST_BALL)} cents`, '1 cent'],
  correct: 0,
  // Check, 2026-10-29: "even about half of Princeton students" read as if only half of them hear 10 cents
  // first; the lecture says almost everyone does, and half of the Princeton students then ANSWERED it. The
  // wrong reason now also serves a learner who picked 1 cent (it only spoke to 10 cents).
  explanationCorrect: `Right! Almost everyone's fast thinking says ${String(FAST_BALL)} cents first. About half of students at Princeton, a top university, answered that. Check: ${cents(BAT)} + ${String(BALL)} cents = ${cents(PUZZLE_TOTAL)}.`,
  explanationWrong: `It's ${String(BALL)} cents: a ${cents(BAT)} bat and a ${String(BALL)} cent ball make ${cents(PUZZLE_TOTAL)}. Fast thinking says ${String(FAST_BALL)} cents, but then the bat is ${cents(PUZZLE_TOTAL)} and the total is ${cents(FAST_TOTAL)}.`,
  explainWhenRight: true,
  // The puzzle in Sriyan's notebook: a written page and a sketch of a bat and a ball, no numbers.
  scene: {
    artKey: ART,
    frame: 'notebook',
    a11y: "Sriyan's open notebook: a puzzle written on the left page, a pencil sketch of a bat and a ball on the right.",
    // The bat (16x16) and ball (9x9) side by side on the right page, their boxes apart, both clear of the
    // strip's 2px feather. Rows 14 to 46 (check, 2026-10-29): at the default rows the pencil at the page's
    // foot was cut to a gold sliver in the bottom feather; now the strip ends above it.
    band: [14, 46],
    cast: [still('scribble', at(13, 22)), still('bat', at(44, 21)), still('ball', at(61, 29))],
  },
};

/* ── Screen 5: shortcuts ─────────────────────────────────────────────────────────────────────── */
// Fast thinking takes shortcuts; most work, some slip the same way every time, and that predictable slip has a
// name. The sign is the story's shortcut: "only a few" feels valuable, so grab it now. Sources:
// Nobel 2002 press release, "heuristic shortcuts that systematically depart from basic principles of
// probability", https://www.nobelprize.org/prizes/economic-sciences/2002/press-release/
// Tversky and Kahneman 1974 in the Nobel lecture (p. 465): "In general, these heuristics are quite useful, but
// sometimes they lead to severe and systematic errors." https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
// FTC "Bringing Dark Patterns to Light" (2022), Appendix A: false low stock messages ("Only 1 left in stock") and
// baseless countdown timers create "pressure to buy immediately"; footnote 30 (the UK CMA): scarcity claims change
// "purchase, perceived value". https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf
/** The counter close-up: the two big tees on their rail, the sale card standing at the right, its pill above it. */
const BIG_TEE_A = at(9, 18);
const BIG_TEE_B = at(25, 18);
const BIG_SALE = at(54, 24);
const CARD_LABEL = at(50, 14);
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Shortcuts',
  title: 'Shortcuts',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What does the sign do?',
        artKey: ART,
        // "A US government agency": a 13 year old may not know the FTC.
        footer: 'Example shop. The FTC, a US government agency, warns about fake low stock signs.',
        states: [
          {
            chip: 'No sign',
            frame: 'counter',
            caption: 'Two glow tees, no sign. A shopper has time to ask: do I really want one?',
            a11y: "Moon Tees' counter up close: two mint glow tees hang on a gold rail. There is no sign.",
            cast: [still('big-tee-a', BIG_TEE_A), still('big-tee-b', BIG_TEE_B)],
          },
          {
            chip: 'Only 2 left!',
            frame: 'counter',
            caption: "Now they feel rare and special. Fast thinking takes a shortcut: grab one before they're gone!",
            a11y: 'A red sale card with a big exclamation mark stands up on the counter beside the two tees, which glint.',
            labels: [{ id: 'card', text: 'Only 2 left!', at: CARD_LABEL, tone: 'warn' }],
            cast: [
              still('big-tee-a', BIG_TEE_A),
              still('big-tee-b', BIG_TEE_B),
              { actor: 'big-sale', do: 'stamp', at: BIG_SALE, atMs: 200 },
              { actor: 'glint', do: 'play', at: at(13, 25), atMs: 900 },
            ],
          },
          {
            chip: 'Online',
            frame: 'phone',
            caption: "Online shops do this too. The FTC says some 'only 1 left' messages and countdown clocks are fake.",
            a11y: 'A phone shows a game shop: a gold crown, a red banner with a clock counting down from 5:00, and a green BUY button.',
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Callback to screen 4: the learner's own slip is the example of "the same way, every time". The title
      // names whose shortcuts they are, so the body need not repeat "usually right" (review, 2026-10-29).
      title: "Fast thinking's shortcuts",
      // "keep slipping", not "every time": a systematic slip leans the same way, but a shortcut does not fail
      // every time (half the Princeton students got the puzzle right). "Partly for": the 2002 prize was for
      // bringing psychology into economics, and the press release names these shortcuts among his findings.
      body: `Most of the time they work. Some keep slipping the same way, like the ${String(FAST_BALL)} cent answer.`,
      scene: { archetype: 'fork', accent: 'green', explain: 'Daniel Kahneman won a Nobel Prize partly for work on shortcuts like these.', story: { artKey: ART, still: 'shortcut' } },
    },
    {
      kind: 'term',
      term: 'Bias',
      plain: 'A thinking mistake that happens the same way, again and again, so others can predict it.',
      scene: { archetype: 'target', accent: 'green', explain: 'Shops can count on "Only 2 left!" working on many people.', story: { artKey: ART, still: 'bias' } },
    },
  ],
};

/* ── Screen 6: finding versus losing ─────────────────────────────────────────────────────────── */
// The story's turning point, measured: the bars are drawn in Sriyan's notebook from its spine, the red one twice
// the green (Kahneman, Nobel lecture p. 462: losses weigh more "by a factor of about 2 to 2.5", rounded down to
// "about twice"). The third state is what that does to a choice: "most people will reject a gamble with even
// chances to win and lose, unless the possible win is at least twice the size of the possible loss".
// https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf
// The bars fade in and never grow or move (AGENTS.md: no motion that implies a price).
const BAR_FOUND = at(42, 16);
const BAR_LOST = at(42, 27);
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Losing',
  title: 'Finding vs. losing',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Finding vs. losing',
        artKey: ART,
        footer: 'Example amounts. A loss weighs about 2 to 2.5 times as much: Kahneman, Nobel lecture.',
        states: [
          {
            chip: 'Find',
            frame: 'notebook',
            caption: `Example: finding ${usd(BILL)} gives Deon a small happy feeling. Here it is as a short green bar.`,
            a11y: "In Sriyan's notebook, a short green bar from the spine ends in a smiling face. A label says Found.",
            labels: [{ id: 'gain', text: 'Found', at: at(22, 16), tone: 'accent' }],
            cast: [{ actor: 'bar-found', do: 'enter', at: BAR_FOUND, atMs: 200 }],
          },
          {
            chip: 'Lose',
            frame: 'notebook',
            caption: `Losing ${usd(BILL)} feels about twice as strong: a bar twice as long. This is called loss aversion.`,
            a11y: 'Under the green bar, a red bar twice as long ends in a frowning face. Labels say Found and Lost.',
            labels: [
              { id: 'gain', text: 'Found', at: at(22, 16), tone: 'ink' },
              { id: 'loss', text: 'Lost', at: at(26, 27), tone: 'warn' },
            ],
            cast: [still('bar-found', BAR_FOUND), { actor: 'bar-lost', do: 'enter', at: BAR_LOST, atMs: 200 }],
          },
          {
            chip: 'Coin flip',
            frame: 'notebook',
            caption: `So most people turn down a coin flip to win or lose ${usd(BILL)}. The win must be at least twice as big.`,
            a11y: 'A gold coin is sketched on the left page. The green bar is labelled Heads: win, the longer red bar Tails: lose.',
            labels: [
              { id: 'gain', text: 'Heads: win', at: at(13, 16), tone: 'accent' },
              { id: 'loss', text: 'Tails: lose', at: at(15, 27), tone: 'warn' },
            ],
            cast: [still('bar-found', BAR_FOUND), still('bar-lost', BAR_LOST), { actor: 'coin-sketch', do: 'stamp', at: at(19, 38), atMs: 200 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Loss aversion',
      // Says the two words plainly: losing (loss) feels worse (aversion). "Often about twice as strong": pp. 461 to 462.
      plain: 'Losing something feels worse than gaining the same thing feels good, often about twice as strong.',
      scene: { archetype: 'scale', accent: 'green', explain: 'It is why the storm over Deon was bigger than the heart.', story: { artKey: ART, still: 'loss' } },
    },
  ],
};

/* ── Screen 7: quick check, compare the three ideas ──────────────────────────────────────────── */
// Compare rung: the lesson's three ideas side by side in new, story-shaped situations, so loss aversion is told
// apart from fast and slow thinking rather than matched by a keyword. The correct option is not the longest.
// Check, 2026-10-29: the right option said "A $5 loss outweighs a $5 win", the only one with "loss" in it,
// so "loss aversion" was found by matching the word. It now says dropping and finding, the story's acts.
const s7: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Example: which one is loss aversion?',
  options: [`Dropping ${usd(SMALL)} hurts more than finding ${usd(SMALL)} helps`, 'Rushing to buy because a sign says few are left', 'Checking a plan before buying anything'],
  correct: 0,
  explanationCorrect: 'Right. A loss feeling bigger than the same gain is loss aversion. Rushing for a sign is fast thinking, and checking a plan is slow thinking.',
  explanationWrong: `It's the ${usd(SMALL)} one: a loss feels bigger than the same gain. Rushing for a sign is fast thinking, and checking a plan is slow thinking.`,
  explainWhenRight: true,
  // Closing time with nothing on the counter: no heart, no cloud, no bill, so the picture points at no option.
  // Framed high (rows 6 to 38: the rainy window, the moon sign, the low lamps, Deon to the counter top) so this
  // strip does not look like screen 2's, which shows the same counter at the default rows (review, 2026-10-29).
  scene: {
    artKey: ART,
    frame: 'late',
    band: [6, 38],
    a11y: 'Moon Tees at closing time on a rainy night: rain on the window, the lamps burning low, Deon alone under the moon sign.',
  },
};

/* ── Screen 8: the name for all of it ────────────────────────────────────────────────────────── */
// The field the three ideas belong to. Nobel 2017 press release: Thaler "was one of the founders of the field of
// behavioural finance"; it builds in "psychologically realistic assumptions", and these traits "systematically
// affect individual decisions". https://www.nobelprize.org/prizes/economic-sciences/2017/press-release/
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'The field',
  title: 'Your brain and your money',
  cards: [
    {
      kind: 'term',
      term: 'Behavioral finance',
      plain: 'The study of how people really make money choices, with their feelings and mental shortcuts.',
      scene: {
        archetype: 'crowd',
        accent: 'green',
        explain: 'Richard Thaler, who helped start it, won a Nobel Prize in 2017.',
        story: { artKey: ART, still: 'friends' },
      },
    },
    {
      kind: 'takeaway',
      // The lesson in one line. Describes, never tells (3.3): no "should", no "best way".
      body: 'Fast thinking and big feelings steer money choices, the same way for most people.',
      scene: { archetype: 'anchor', accent: 'green', story: { artKey: ART, still: 'storm' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition says
// what its Learn card says. Every `ask` is a NEW situation (a falling cup, phone plans, a shop's planning, a
// dropped $5, scientists) with no term word in it, and no "1", "2" or "$10" (the pin reads a term's digits as
// words), so the quiz tests the idea, not a keyword match. Sources as on screens 3, 5, 6 and 8.
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Behavioral finance',
      definition: 'The study of how people really make money choices, with their feelings and mental shortcuts.',
      example: "Example: studying why Sid bought in a second, and why Deon's lost bill hurt so much.",
      sentence: 'It mixes the study of the mind with the study of money.',
      ask: 'Which word fits? Scientists study why people buy on a hunch, and why losing money stings.',
    },
    {
      term: 'System 1',
      definition: 'Fast thinking: quick, automatic and effortless. It runs all the time, often on feelings.',
      example: "Example: Sid saw the sign and bought a glow tee in a second.",
      sentence: 'It is the thinking you do without trying.',
      ask: 'Which word fits? You catch a falling cup before you even think about it.',
    },
    {
      term: 'System 2',
      definition: 'Slow thinking: careful and effortful. It checks the facts, but only when we make the effort.',
      example: 'Example: Sriyan checked his notebook and decided to sleep on it.',
      sentence: 'It can check fast thinking, but only when we slow down.',
      ask: 'Which word fits? You compare two phone plans line by line, and it takes real effort.',
    },
    {
      term: 'Bias',
      definition: 'A thinking mistake that happens the same way, again and again, so others can predict it.',
      example: `Example: almost everyone's first answer to the bat and ball puzzle is ${String(FAST_BALL)} cents.`,
      // Lesson 2 ("Cognitive Biases That Destroy Wealth") uses the full name 11 times and never defines it, so
      // the bridge is built here, once, in plain words (review, 2026-10-29).
      sentence: 'Its full name is cognitive bias. Cognitive means to do with thinking.',
      ask: 'Which word fits? A thinking slip so common that a shop can count on it.',
    },
    {
      term: 'Loss aversion',
      definition: 'Losing something feels worse than gaining the same thing feels good, often about twice as strong.',
      example: `Example: losing ${usd(BILL)} upset Deon far more than finding ${usd(BILL)} cheered him up.`,
      sentence: 'It is why most people turn down an even coin flip.',
      // A new situation (screen 7 now drops and finds money): a fine and a prize of the same size.
      ask: `Which word fits? A ${usd(SMALL)} fine upsets Sriyan far more than a ${usd(SMALL)} prize cheers him up.`,
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). The rungs climb: apply (10), compute (11), explain why (12), the whole lesson (13).

// Apply rung: screen 5's "Online" state on a new kind of shop (a game's), so the learner names the system a
// countdown aims at. FTC, Appendix A, countdown timers: "pressure to buy immediately" (URL above).
const s10: NativeChoiceStep = {
  type: 'quiz',
  // "a game shop's crown has a clock" read as a crown with a clock on it, and so did "sells a crown with a
  // clock" (check, 2026-10-29): two sentences say what is sold, then what ticks.
  question: "Example: a game sells a crown. A clock says 'Deal ends in 5:00!' Which thinking does the clock push?",
  options: ['Fast thinking, to buy right now', 'Slow thinking, to compare deals', 'Neither, it only shows the time'],
  correct: 0,
  explanation: 'A countdown makes you feel rushed, and rushing hands the choice to fast thinking. The FTC warns that some of these clocks are fake.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'phone',
    a11y: 'A phone shows a game shop: a gold crown for sale, a red banner with a clock counting down from 5:00, and a green BUY button.',
  },
};

// Compute rung: screen 6's third state on its own numbers. "At least twice the size of the possible loss"
// (Kahneman, p. 461): $20 for a $10 loss. $11 is the "anything more than I could lose" slip; $10 an even bet.
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a coin-flip game. Tails, you lose ${usd(BILL)}. About how much must heads win before most people will play?`,
  options: [`About ${usd(WIN_NEEDED)}`, `About ${usd(JUST_MORE)}`, `About ${usd(BILL)}`],
  correct: 0,
  explanation: `A loss feels about twice as big as the same win, so most people want to win at least twice the ${usd(BILL)} they could lose: about ${usd(WIN_NEEDED)}.`,
  explainWhenRight: true,
  // The fair at night, the booth's big coin between the friends. No labels: a figure would be a hint.
  scene: {
    artKey: ART,
    frame: 'fair',
    a11y: 'Sriyan and Sid stand on either side of a pink coin-flip booth with a big gold coin, at a fair at night.',
    cast: [still('sriyan', at(7, FAIR_Y)), still('sid', at(59, FAIR_Y))],
  },
};

// Deep explanatory question (IES Rec. 7): it needs screens 3 and 5 together. The correct option names the
// mechanism, a shortcut that fires the same way in most heads (review, 2026-10-29: "most people react the same
// way" only restated the question). The wrong ones: everyone reads slowly; signs are always true (the FTC says
// some are fake). A wrong option is as long as the right one, so length gives nothing away.
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: "Why do 'Only 2 left!' signs work on so many people?",
  options: ['They set off the same shortcut in most people', 'Every shopper stops to read signs slowly first', 'Signs like that are never fake'],
  correct: 0,
  explanation: "The sign sets off the same fast shortcut in most people: grab one before it's gone. A slip that predictable is a bias, so a shop can plan around it.",
  explainWhenRight: true,
  // Framed higher than the default band so the tees on their rail are seen whole.
  scene: {
    artKey: ART,
    frame: 'counter',
    band: [16, 48],
    a11y: "Moon Tees' counter up close: two glow tees on a gold rail and a red sale card with a big exclamation mark.",
    cast: [still('big-tee-a', BIG_TEE_A), still('big-tee-b', BIG_TEE_B), still('big-sale', BIG_SALE)],
  },
};

// Whole-lesson retrieval, balanced 2 true and 2 false, each explaining itself: shortcuts (5), loss aversion (6),
// everyone has biases (3, 4; Kahneman p. 450 on experts and p. 451 on Princeton students), System 2's effort
// (3; p. 451, "the monitoring is normally quite lax").
// Its picture is outside, on Elm Street after the shop (review, 2026-10-29: it was the shop counter, the same
// strip as screen 2's): the two friends face each other under a street lamp, Sriyan's notebook and Sid's tee in
// their hands, the fair's wheel far off. A still of the story's world that answers none of the four statements.
// Rows 14 to 46: the lamp's lantern and the wheel's lit rim over the roofs, the feet and their shadows.
const ELM_SRI = at(14, Y);
const ELM_SID = at(52, Y);
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  scene: {
    artKey: ART,
    frame: 'street',
    band: [14, 46],
    a11y: 'Sriyan with his notebook and Sid with his new glow tee talk under a street lamp on Elm Street at night.',
    // Held things rest just outside each hand, as in the shop: the notebook at +14, the tee 8 to the left.
    cast: [still('sriyan', ELM_SRI), still('notebook', at(ELM_SRI.x + 14, 33)), still('sid', ELM_SID), still('tee-r', at(ELM_SID.x - 8, 31))],
  },
  statements: [
    { s: 'Fast thinking is wrong most of the time.', a: false, explanation: 'Its shortcuts are usually right. The trouble is the few that slip the same way, again and again.' },
    { s: `Example: losing ${usd(BILL)} usually feels bigger than finding ${usd(BILL)}.`, a: true, explanation: 'That is loss aversion: a loss feels about twice as strong as the same win.' },
    // Two findings, two sentences: the experts were Kahneman and Tversky's (lecture p. 450); the Princeton result
    // is Shane Frederick's, reported in the lecture (p. 451), so it is not "Kahneman found" (check, 2026-10-29).
    { s: 'Experts and very smart people have no biases.', a: false, explanation: "Kahneman found experts' fast thinking slips too. And about half of Princeton students missed the bat and ball puzzle." },
    { s: 'Slow thinking takes effort, so people often skip it.', a: true, explanation: "It is slow and effortful, so fast thinking's answer often goes through unchecked." },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are real misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    question: 'Which of these is System 1 thinking?',
    options: ["Reading a friend's face in an instant", 'Working out a long math problem on paper', 'Comparing two phone plans line by line'],
    correct: 0,
    explanation: 'System 1 is fast and automatic: you read a face without trying. Math on paper and comparing plans take effort, which is System 2.',
  },
  {
    question: 'What makes System 2 different from System 1?',
    options: ['It is slower and takes effort', 'It is faster and takes no effort', 'It only works on money choices'],
    correct: 0,
    explanation: 'System 2 is slow, careful and effortful. System 1 is the quick, automatic one, and both work on every kind of choice.',
  },
  {
    // "Example:": the 5:00 is made up (CONSTITUTION 3.1), as on screen 10 (check, 2026-10-29).
    question: "Example: a shop's page says 'Only 1 left! Deal ends in 5:00.' What is it trying to do?",
    options: ['Push shoppers to decide fast', 'Give shoppers more time to think', 'Help shoppers compare prices'],
    correct: 0,
    explanation: 'Low stock signs and countdowns put pressure on fast thinking. The FTC warns that some of them are fake.',
  },
  {
    question: `Example: most people turn down a coin flip to win ${usd(CH_FLIP)} or lose ${usd(CH_FLIP)}. Why?`,
    options: ['A loss feels bigger than the same win', 'They expect coins to land on tails more', 'They think the win would be taxed'],
    correct: 0,
    explanation: 'That is loss aversion. A loss feels about twice as strong as a gain of the same size, so an even flip feels like a bad deal.',
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: 'What does behavioral finance study?',
    // "the stock that will win" used a word this lesson never teaches (check, 2026-10-29).
    options: ['How thinking and feelings shape money choices', 'Only how banks and big companies set their prices', 'How to always guess which prices will go up'],
    correct: 0,
    explanation: 'Behavioral finance studies how real people make money choices, with their feelings and mental shortcuts.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The bat and ball puzzle's are real:
 * the puzzle as Kahneman's Nobel lecture quotes it, and its own arithmetic. Everything else is a made-up example
 * on a screen that says "Example". "About half" of Princeton students (47 of 93) and loss aversion's "about 2 to
 * 2.5" are not $ or % figures, so they are cited above and reviewed by hand.
 */
const LECTURE = 'https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf';
export const figures: NativeFigures = {
  real: [
    { figure: cents(PUZZLE_TOTAL), source: LECTURE },
    { figure: cents(PUZZLE_MORE), source: LECTURE },
    { figure: cents(BAT), source: LECTURE },
    { figure: cents(FAST_TOTAL), source: LECTURE },
  ],
  examples: [usd(BILL), usd(WIN_NEEDED), usd(JUST_MORE), usd(SMALL), usd(CH_FLIP)],
};

export const lesson: NativeLesson = {
  key: 'behavioral-finance:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '3650d5b6', title: 'Your Brain vs. Your Money', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'Your Brain vs. Your Money',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

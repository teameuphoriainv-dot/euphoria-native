/**
 * Investing Fundamentals lesson 5, "Diversification", rewritten for the phone as a SHORT lesson ("All in one
 * piece"): one Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "relink lessons 5
 * first, dont teach vocab in these lessons and make them way short like maybe even 1 part lessons with a short
 * quiz sections while changing the content to genuinely reinforce what the story lessons are teaching. The old
 * visuals and such are buns compared to the story lessons." And for the whole course: "make sure that the
 * questions that you're asking them make sense and they actually build up knowledge throughout. It should be
 * building on each other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it
 * replaces the synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw
 * loader, is untouched). It assumes nothing beyond lessons 1 to 4 and plain teen language; every made-up number
 * is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad short/if5/spec.md (2026-10-18).
 *
 * HOW IT BUILDS ON LESSON 4. It starts inside lesson 4's story and recalls it in pictures and one line each,
 * never re-teaching it: Sid's one piece of Moon Tees, a slow year (worth less), and lesson 4's order if Moon
 * Tees shut down (lenders like Sriyan paid first, owners last, so Sid could get $0, with lesson 4's own
 * "Lender" and "Owner" labels in their own spots). Its one new idea grows straight out of that $0: split the
 * same money over many companies and one company shutting down can take only its small piece. Then, in the
 * same toggle, the idea's limit (a drop that hits nearly every company at once), and one real year that shows
 * both: 2022. The toggle uses lesson 4's own $300 (what Sid paid for his piece).
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 6 recalls "lesson 5's group of 500 big US
 * companies" and the limit "owning many companies can't stop" a drop that hits nearly all (the idea card and
 * toggle state 3); lesson 15 recalls the word diversification and "spreading money over many companies, so one
 * bad one can't sink you" (the takeaway, the word's only appearance: there is no vocab part); lesson 21 recalls
 * the 18% the whole group lost in 2022; lesson 16 recalls the limit. Rebalancing, correlation, "about 30
 * companies", Ana's $50 and the 2020 crash are no longer here: lesson 9 must teach rebalancing itself
 * (fixes/if9.ts and fixes/if21.ts still recall it from lesson 5; the lead changes them at registration), lesson
 * 6's Index card now names Sid, not Ana, lesson 16's COVID comment no longer leans on lesson 5, and no later
 * lesson uses the rest.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (Pub. 009): investors protect themselves
 *    "by spreading their money among various investments, hoping that if one investment loses money, the other
 *    investments will more than make up for those losses. This strategy, called 'diversification' ...";
 *    "Diversification can't guarantee that your investments won't suffer if the market drops. But it can improve
 *    the chances that you won't lose money, or that if you do, it won't be as much as if you weren't diversified."
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC, "Mutual Funds and ETFs: A Guide for Investors" (Pub. 182): "Spreading investments across a wide range
 *    of companies or industry sectors can help lower risk if a company or sector fails."
 *    https://www.investor.gov/sites/investorgov/files/2019-02/mutual-funds-ETFs.pdf
 *  - SEC investor.gov, "Stocks": if a company goes bankrupt, "bondholders will be paid first", common
 *    stockholders are "last in line", "you get whatever is left, which may be nothing" (lesson 4's rule, recalled).
 *    https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - NYU Stern (Damodaran), histretSP, updated 2026-01-05: the S&P 500 including dividends returned -18.04% in
 *    2022 (the "group of 500 big US companies"; lesson 6 names it). https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - Meta in 2022: StatMuse Money, "Facebook (META) returned -64.4% in 2022"
 *    (https://www.statmuse.com/money/ask/meta-stock-performance-2022); CompaniesMarketCap's annual table has
 *    -64.45% (https://companiesmarketcap.com/meta-platforms/stock-price-history/). Hence "about 64%". Meta paid
 *    no dividend in 2022, so its price change is its whole return, like the group's figure with dividends. Meta
 *    was in the S&P 500 throughout 2022.
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): correlation, concentration risk, rebalancing and drift, "about
 * 30 companies cut 95%", industries, countries, stocks and bonds mixed, Japan, Enron, the 2000 to 2009 decade,
 * index funds and the S&P 500 by name (lesson 6), "free lunch", Markowitz, and every old IF5 figure except the
 * 2022 pair.
 *
 * ONE WORD PER IDEA: "piece" (lessons 1, 4 and 6), "company", "shut down" (lesson 4's), "lender" and "owner"
 * (lesson 4's), "spread" and "split" for the new idea, "diversification" named once in the takeaway.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Story beats 1 and 2 recall
 * IF4's story and every picture reuses IF4's frames (if5-story.ts), so IF4 must stay registered whenever IF5 is.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if5-story.ts (Deon is drawn INTO IF4's `driveway-slow` frame at DEON_AT (33, 22), 14x15).
 * The outer 5px of every frame fade into the lesson background (STORY_FEATHER_PX), so nothing meaningful rests
 * there. Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if5';
const deckId = (screen: number) => `native:investing-fundamentals:5:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** What Sid paid for his piece in lesson 4, and the ten companies he splits it over in the toggle. */
const SID_MONEY = 300;
const SID_SPLIT = 10;
const SID_EACH = SID_MONEY / SID_SPLIT; // 30
/** Practice 1: Sriyan's $100 over 5 companies. */
const SRI_MONEY = 100;
const SRI_SPLIT = 5;
const SRI_EACH = SRI_MONEY / SRI_SPLIT; // 20, the answer
const SRI_LEFT = SRI_MONEY - SRI_EACH; // 80, the "what is left" slip
/** Challenge 1, the same rule with no story names. */
const C1_MONEY = 100;
const C1_SPLIT = 4;
const C1_EACH = C1_MONEY / C1_SPLIT; // 25, the answer
const C1_LEFT = C1_MONEY - C1_EACH; // 75

/*
 * THE REAL 2022 PAIR (sources above). Whole percents, as said on screen: Meta about 64%, the group 18%.
 */
const META_2022 = 64;
const GROUP_2022 = 18;
const pct = (n: number) => `${String(n)}%`;
const STATMUSE_META = 'https://www.statmuse.com/money/ask/meta-stock-performance-2022';
const NYU_STERN = 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html';

/*
 * THE STAGE. Lesson 4's, unchanged, so a learner who met them there knows them by side and colour: Sriyan, the
 * lender, on the LEFT facing right (teal); Sid, the owner, on the RIGHT facing left (orchid); Deon drawn into the
 * frame in the middle. Nobody walks across the stage and no hand-off crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
const SRI = at(7, Y);
const SID = at(59, Y);
/* A held card rests just OUTSIDE the hand, touching it edge to edge (IF4's spots), so no prop overlaps a body. */
const SRI_HAND = at(21, 33);
const SID_HAND5 = at(54, 33);
/** Sid walks in from just off stage on the right. */
const OFF_R = 82;
/** Pixel Atlas: outdoors right of the roof (IF4), and on the bench close up in its plain band (IF6). */
const ATLAS_OUT = at(62, 5);
const ATLAS_BENCH = at(40, 8);
/**
 * Labels sit on the floor band (y 46, rows 46 to 52.5 at 4x), below every foot and every card. Each right edge
 * clears the right feather (x 75) at 4x and at 3x, measured with the motion pin's pill model.
 */
const FLOOR = 46;
/** On the bench close up (bench top row 36): the row of ten, Sid's one big card, the arrows over the row. */
const ROW = at(10, 30);
const ROW5 = at(25, 30);
const BIG = at(35, 24);
/**
 * The arrows (6 rows) drop in 3px from just under Atlas's foot (his ink ends on row 19) to rest one row above
 * the cards (row 30). Starting at row 19, the first draft touched his foot for 4ms (story-motion-pin).
 */
const DOWNS = at(13, 23);
const DOWNS_FROM = at(13, 20);
/** The Moon Tees card is the third of ten (if5-props.ts MOON_TEES_INDEX): its top-left on the bench. */
const MT_CARD = at(ROW.x + 2 * 6, ROW.y);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Two beats of lesson 4 recalled in
// pictures, then the problem those beats leave (Sid's whole $300 on one company) turns into the lesson's
// question, which the toggle on screen 2 answers. No new word yet: the idea is shown before it is named.
// Lesson 4's order on shutting down: investor.gov "Stocks" (above). "When one company has a bad year, others may
// not": SEC "Saving and Investing", "if one investment loses money, the other investments" may make up for it.
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'All in one piece',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'All in one piece',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'driveway-slow',
            // Lesson 4's slow year ("Sid's piece is worth less now"), recalled, plus the fact the lesson builds on:
            // lesson 4's $300 ("Sid pays $300 for a piece of Moon Tees"), never "all his money" (lesson 4 later has
            // him lend his city $400).
            caption: `Moon Tees had a slow year, so Sid's piece is worth less. He put his whole ${usd(SID_MONEY)} into that one piece.`,
            a11y: 'Moon Tees on a slow night, the rail bare. Sid walks up holding his purple card, his piece of Moon Tees. Sriyan waits with his teal loan paper.',
            // Left of Deon's table end, so the pill clears the right feather at 4x and 3x.
            labels: [{ id: 'worth', text: 'Worth less', at: at(43, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              // The card rides his hand on the walk: the same start offset, length and gait as his walk, so it is
              // carried (piece-walk gives it his walk clock), never sliding through him.
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'piece', do: 'enter', walk: true, from: at(OFF_R - 5, Y + 10), at: SID_HAND5, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1300 },
            ],
          },
          {
            frame: 'driveway-slow',
            // Lesson 4's going-broke rule in one line, with its own "Lender" and "Owner" labels in their own spots.
            // "Could get $0": lesson 4's "whatever is left, which may be nothing".
            caption: 'If Moon Tees shut down, lenders like Sriyan would be paid first. Owners come last, so Sid could get $0.',
            a11y: "Sriyan holds his loan paper, marked Lender. Sid's purple card, marked Owner, fades to a grey outline: what an owner could be left with.",
            labels: [
              { id: 'sriyan', text: 'Lender', at: at(5, FLOOR), tone: 'ink' },
              { id: 'sid', text: 'Owner', at: at(53, FLOOR), tone: 'accent' },
            ],
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', SRI),
              still('note', SRI_HAND),
              still('sid', SID),
              still('piece', SID_HAND5),
              { actor: 'piece', do: 'ghost', ghostSprite: 'piece-ghost', atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 900 },
            ],
          },
          {
            frame: 'bench',
            // The question the toggle answers, with the reason in it. "Others may not", never "others won't": the
            // toggle's last chip shows a drop that hits nearly every company at once.
            caption: 'When one company has a bad year, others may not. Atlas asks: what if Sid split his money over many?',
            a11y: "On the workbench, a row of ten small cards fades in, each a different company. Sid's purple Moon Tees card is one of them. Atlas hops.",
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'row10', do: 'enter', at: ROW, atMs: 300, ms: 600 },
              // Light on his Moon Tees card, so the learner finds the one company they already know.
              { actor: 'glint', do: 'play', at: at(MT_CARD.x, MT_CARD.y - 2), atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_BENCH, atMs: 1200 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: one company or many ───────────────────────────────────────────────────────────── */
// The worked example, then its limit, on one bench: the same money as one card or ten, and the one thing ten
// cards cannot do. Each state puts its actors in with an `enter` after 300ms, so the last state's pictures have
// faded (ACTOR_EXIT_MS 260) before anything appears on the same spot, from every chip to every other.
// SEC Pub. 182: spreading across many companies "can help lower risk if a company or sector fails". SEC "Saving
// and Investing": "Diversification can't guarantee that your investments won't suffer if the market drops."
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Spreading out',
  title: 'Spreading money out',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'One company or many',
        artKey: ART,
        footer: 'Example company and numbers.',
        states: [
          {
            chip: 'One company',
            frame: 'bench',
            // The label carries lesson 4's $300 (what Sid paid); the caption carries the meaning (say it once).
            caption: 'Sid owns a piece of just one company. If Moon Tees shut down, his piece could drop to $0.',
            a11y: "Sid's big purple Moon Tees card stands alone on the workbench, then fades to a grey outline. Marked: could lose 300 dollars.",
            labels: [{ id: 'lost', text: `Could lose ${usd(SID_MONEY)}`, at: at(23, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'piece-big', do: 'enter', at: BIG, atMs: 300, ms: 400 },
              { actor: 'piece-big', do: 'ghost', ghostSprite: 'piece-big-ghost', atMs: 1000 },
            ],
          },
          {
            chip: '10 companies',
            frame: 'bench',
            // $300 over 10 is $30 each: the caption names the $300 so the label's $30 can be worked out, not taken.
            caption: `Say he split his ${usd(SID_MONEY)} over ${String(SID_SPLIT)} companies. If Moon Tees shut down, only that small piece could drop to $0.`,
            a11y: "Ten small cards stand in a row instead, one per company. Sid's Moon Tees card fades to an outline; the other nine stay. Marked: could lose 30 dollars.",
            labels: [{ id: 'lost', text: `Could lose ${usd(SID_EACH)}`, at: at(23, FLOOR), tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'row10', do: 'enter', at: ROW, atMs: 300, ms: 400 },
              { actor: 'row10', do: 'ghost', ghostSprite: 'row10-gone', atMs: 1000 },
            ],
          },
          {
            chip: 'Nearly all drop',
            frame: 'bench',
            // The limit, scoped as lesson 6 recalls it: "owning many" (companies), never "spreading out", because
            // IF2's 2008 mixes show other kinds of investment softening a drop that hit nearly every company.
            caption: "Some drops hit nearly every company at once. Then most of his pieces drop too. Owning many can't stop that.",
            a11y: 'The row of ten cards again. Amber down arrows drop in over it, and every card turns grey: a bad year for nearly every company at once.',
            cast: [
              still('atlas', ATLAS_BENCH),
              { actor: 'row10', do: 'enter', at: ROW, atMs: 300, ms: 300 },
              // Amber, never red; they fall 3px as they fade in: direction, not size.
              { actor: 'downs10', do: 'enter', from: DOWNS_FROM, at: DOWNS, atMs: 700, ms: 400 },
              { actor: 'row10', do: 'ghost', ghostSprite: 'row10-dim', atMs: 900 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The one real year: owning many softened Meta's fall a lot, and still could not stop the group falling.
      // 64%: StatMuse (-64.4%) and CompaniesMarketCap (-64.45%), Meta in 2022. 18%: NYU Stern, S&P 500 with
      // dividends, 2022, -18.04%. "A group of 500 big US companies", unnamed: lesson 6 names it the S&P 500.
      title: 'A real year: 2022',
      body: `Meta's stock fell about ${pct(META_2022)}. A group of 500 big US companies, Meta included, fell ${pct(GROUP_2022)}.`,
      scene: {
        archetype: 'swing',
        accent: 'green',
        // "Fell less overall": the group's 18% with Meta's 64% inside it means the rest, taken together, fell less.
        // "Counts its dividends" (lesson 4's word): NYU Stern's -18.04% includes them, while most news gave the
        // price drop, 19.4%. Meta paid no dividend in 2022, so its 64% compares like for like.
        explain: `Meta owns Facebook. The group's ${pct(GROUP_2022)} counts its dividends. The rest fell less overall, so the group fell much less. Sources: NYU Stern, StatMuse.`,
        story: { artKey: ART, still: '2022' },
      },
    },
    {
      kind: 'takeaway',
      // The word, once, beside the idea in the words lesson 15 recalls ("Spreading money over many companies").
      // A sentence, not a vocab card: a short lesson teaches no vocab part (owner, 2026-10-17).
      body: 'Spreading money over many companies is called diversification. One bad company hurts less.',
      scene: {
        archetype: 'spread',
        accent: 'green',
        explain: "Like Sid's row of ten: if Moon Tees shut down, his other nine pieces would still be his.",
        story: { artKey: ART, still: 'spread' },
      },
    },
  ],
};

/* ── Practice (screens 3 to 5) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1).

// Compute rung: the toggle's worked example ($300 over 10) faded into a problem with new numbers, so copying $30
// is not possible, and it needs lesson 4's rule too (a company that shuts down can leave its owners $0). Each
// wrong option is a real slip: losing all of it ($100), what is left instead of what is lost ($80), spreading
// means no loss at all ($0). "Its owners get $0" is lesson 4's owners-last rule at its worst, recalled as a fact
// of this example. "Buys pieces of", never "splits ... over": lesson 4 made Sriyan the lender, so the prompt says
// he is an owner here. Prompts here stay near 110 characters so each question fits under its full-size picture
// on an iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).
const s3: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sriyan buys pieces of ${String(SRI_SPLIT)} companies, ${usd(SRI_EACH)} each. One shuts down. Its owners get $0. What does he lose?`,
  options: [usd(SRI_EACH), usd(SRI_MONEY), usd(SRI_LEFT), '$0'],
  correct: 0,
  explanation: `Only the piece of the company that shut down drops to $0, and that was ${usd(SRI_EACH)}. His other ${String(SRI_SPLIT - 1)} pieces are in other companies.`,
  explainWhenRight: true,
  // The five cards the question names, all still lit: which one shuts is not the question. No labels.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: "Five small cards stand in a row on the workbench, each a piece of a different company: Sriyan's money, split five ways.",
    cast: [still('row5', ROW5)],
  },
};

// Apply rung: toggle state 3's limit on Sid's row. "Say": the ten companies stay Atlas's what-if, since lesson 6
// opens with Sid owning a piece of one company. Each wrong option is a real belief: ten is enough to never drop
// (None of them), only one ever drops (Just one). Three short options sit in one row, so the question fits under
// its full-size picture on an iPhone 17 (fit-estimate). SEC "Saving and Investing" (can't guarantee against a
// market drop).
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: 'Say Sid owns pieces of 10 companies. A bad year hits nearly every company at once. How many pieces drop?',
  options: ['Most of them', 'None of them', 'Just one'],
  correct: 0,
  explanation: "Owning many companies softens one company's bad year, not a drop that hits nearly all of them. So most of his pieces drop too.",
  explainWhenRight: true,
  // Sid's row lit, before anything happens: arrows or grey cards would answer the question.
  scene: {
    artKey: ART,
    frame: 'bench',
    a11y: "Sid's row of ten small company cards on the workbench, his purple Moon Tees card among them.",
    cast: [still('row10', ROW)],
  },
};

// Whole-lesson retrieval with lesson 4 in it: lesson 4's order (statement 1), this lesson's worked idea
// (statement 2), the real year (3) and the limit (4), balanced 2 true and 2 false, each explaining itself.
// investor.gov "Stocks" (lenders first); NYU Stern and StatMuse (2022); SEC "Saving and Investing" (the limit).
const s5: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The 2022 card's picture: one company's long fall beside the group's shorter one.
  scene: {
    artKey: ART,
    frame: '2022',
    a11y: 'One big blue card with a long amber down arrow, beside a block of many small cards with a short one.',
  },
  statements: [
    {
      s: 'If a company shuts down, its owners get paid before its lenders.',
      a: false,
      explanation: "Lenders get paid first. Owners get whatever is left, which may be nothing, like Sid in lesson 4's going-broke example.",
    },
    {
      s: 'Say Sid owns pieces of 10 companies. If one shuts down, only that one piece could drop to $0.',
      a: true,
      explanation: "His other 9 pieces are in companies that didn't shut down. That's why spreading out helps.",
    },
    {
      s: "In 2022, the group of 500 big US companies fell less than Meta's stock did.",
      a: true,
      explanation: `Meta fell about ${pct(META_2022)} and the group ${pct(GROUP_2022)}. Meta was just one of the 500, and the rest fell less overall.`,
    },
    {
      s: "Owning pieces of many companies means you can't lose money.",
      a: false,
      // Not "a drop that hits nearly every company": 2022 was not one (energy companies rose that year).
      explanation: `Owning many companies can't stop every loss. In 2022, the group of 500 still fell ${pct(GROUP_2022)}.`,
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF6 to IF9 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers. $100 is "loses all of it", $75 what is left, $0 "spreading means no loss".
    // Kai is a new person, not a story name: a warmup asks this out of context. "Buys pieces of", like practice 1,
    // so Kai is plainly an owner, never a lender.
    question: `Example: Kai buys pieces of ${String(C1_SPLIT)} companies, ${usd(C1_EACH)} each. One shuts down. Its owners get $0. What does Kai lose?`,
    options: [usd(C1_EACH), usd(C1_MONEY), usd(C1_LEFT), '$0'],
    correct: 0,
    explanation: `Only the piece of the company that shut down drops to $0, and that was ${usd(C1_EACH)}. Kai's other ${String(C1_SPLIT - 1)} pieces are in other companies.`,
  },
  {
    // The limit, in the words lesson 6 recalls ("owning many companies can't stop" it).
    question: 'Mia owns pieces of 500 companies. A drop hits nearly every company at once. What does owning many do then?',
    options: ["It can't stop that kind of drop", 'It keeps her money from falling', 'It makes her lose more than others', 'It means only one company drops'],
    correct: 0,
    explanation: "Owning many companies softens one company's bad year. A drop that hits nearly every company still hits her.",
  },
  {
    // The real year and the reason, together. "Fell less overall": the group's 18% with Meta's 64% inside it
    // means the rest, taken together, fell less (no count of the rest, so no claim about any one company).
    question: `Meta's stock fell about ${pct(META_2022)} in 2022. A group of 500 big US companies with Meta in it fell ${pct(GROUP_2022)}. Why so much less?`,
    // "Meta bounced back that year" is a real-sounding belief and false: Meta ended 2022 down about 64%.
    options: ['The rest fell less overall', 'Meta bounced back that year', "A group can't lose money", 'The government protected the group'],
    correct: 0,
    explanation: "Meta was just one of the 500, and the rest fell less overall, so Meta's big fall moved the group much less. The group still fell, though.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The two real ones are 2022's: Meta's
 * fall and the group's. Every other figure is a made-up example on a screen tagged "Example" (the story's pill,
 * the toggle's footer, or a question that starts "Example:"); $0 is lesson 4's floor.
 */
export const figures: NativeFigures = {
  real: [
    { figure: pct(META_2022), source: STATMUSE_META },
    { figure: pct(GROUP_2022), source: NYU_STERN },
  ],
  examples: [
    usd(SID_MONEY),
    usd(SID_EACH),
    '$0',
    usd(SRI_MONEY),
    usd(SRI_EACH),
    usd(SRI_LEFT),
    usd(C1_EACH),
    usd(C1_LEFT),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:5',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '86e888de', title: 'Diversification', reviewedAt: '2026-10-18' },
  num: 5,
  title: 'Diversification',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5],
  challenge,
};

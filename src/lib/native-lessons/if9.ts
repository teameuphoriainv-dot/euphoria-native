/**
 * Investing Fundamentals lesson 9, "Building Your First Portfolio", rewritten for the phone as a SHORT lesson
 * ("One fund or three?"): a short Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." He approved lesson 5 built this way and asked for the rest. For the whole
 * course (2026-10-20): "finish IF and polish it to perfection (the non story lessons) to ensure they build up
 * properly and make sense." Pictures on questions stay full size and their words are cut to fit an iPhone 17
 * (2026-10-18). This lesson is rewritten IN THE APP ONLY: the website keeps its own (courseIndex.ts, the raw
 * loader, is untouched). It assumes nothing beyond lessons 1 to 8 and plain teen language; every made-up number
 * is tagged as an example (CONSTITUTION 3.1); nothing says what to buy or do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad short/if9/spec.md (2026-10-21).
 *
 * HOW IT BUILDS ON LESSON 8. It opens on lesson 8's own picture, Deon's $20 coin dropping into the fund on his
 * table, and on lesson 5's limit, recalled in its own words by Sriyan: all of Deon's money is in one fund of US
 * companies, and owning many companies can't stop a drop that hits nearly all of them. Atlas answers with two
 * more funds (other countries, and bonds: loans like Sriyan's in lesson 4), and the three are named a 3-fund mix.
 * Screen 2 asks how much goes in the stock funds and answers with lesson 2's time horizon, recalled, plus the
 * one new name, risk tolerance (lesson 8's fear-selling stands behind it). Screen 3 puts the mix back on lesson
 * 8's board: a great year tilts Deon's half-and-half plan toward stocks, and two ways bring it back, selling, or
 * steering his next Friday $20, the habit lesson 8 taught. Only then is it named rebalancing.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"). Lesson 25 recalls "IF9's risk tolerance and 3-fund
 * mix" in these words: "he can live through a big drop without selling" (screen 2's third chip) and "a 3-fund
 * mix, mostly stock funds" (story beat 4, "stock funds" throughout); and "mix", never portfolio or allocation.
 * Lesson 5 left rebalancing to this lesson (screen 3). Lesson 21 (rebuilt later) can recall rebalancing as
 * "sell some of what grew and buy what fell behind, or add new money to what fell behind" (the takeaway's
 * explain). The old IF9's 110 minus age, its fund counts (4,000, 8,000, 22,000), 60/30/10, "the US is about 60%"
 * and the 90% study are gone, and the rebuilt lessons 15 and 24 (2026-10-21) recall none of them.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC investor.gov, "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing" (fetched
 *    2026-10-21): "An investor with a longer time horizon may feel more comfortable taking on a riskier, or more
 *    volatile, investment because he or she can wait out slow economic cycles and the inevitable ups and downs
 *    of our markets. By contrast, an investor saving up for a teenager's college education would likely take on
 *    less risk because he or she has a shorter time horizon."; "Risk tolerance is your ability and willingness to
 *    lose some or all of your original investment in exchange for greater potential returns."; "Bonds are
 *    generally less volatile than stocks but offer more modest returns."; "Historically, the returns of the three
 *    major asset categories have not moved up and down at the same time."; within stocks, "considering ...
 *    international stock funds"; "Rebalancing is bringing your portfolio back to your original asset allocation
 *    mix."; "some of your investments will grow faster than others"; it returns a mix "to a comfortable level of
 *    risk"; three ways: "sell off investments from over-weighted asset categories and use the proceeds to
 *    purchase investments for under-weighted asset categories", "purchase new investments for under-weighted
 *    asset categories", or "alter your contributions so that more investments go to under-weighted asset
 *    categories". https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (Pub. 009): "The answer depends on when
 *    you will need the money, your goals, and if you will be able to sleep at night if you purchase a risky
 *    investment"; "if you are saving for a short-term goal, five years or less, you don't want to choose risky
 *    investments, because when it's time to sell, you may have to take a loss."
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - Recalled, not re-sourced: lesson 2's mix, "More bonds: smaller drops" and time horizon (time to climb back
 *    after a drop; mobile-lesson/fixes/if2.ts); lesson 4's loan that works like a bond (if4.ts); lesson 5's limit
 *    (if5.ts); lesson 6's fund (if6.ts); lesson 7's S&P 500 copy, 500 big US companies (if7.ts); lesson 8's
 *    Friday $20 and fear-selling (if8.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): the Brinson, Hood and Beebower "over 90%"; "110 minus age" and
 * every split built on it (a rule of thumb no primary source here states, and advice-shaped, 3.3); 60/30/10;
 * fund counts and "the US is about 60% of world value" (lesson 15 owns countries); 10.2% and 8.7% a year, 51%
 * and 29% drops; glide paths and target-date funds (lesson 7); how often to rebalance and drift bands (lesson
 * 21); Swensen, Enron, 401(k)s (lesson 10) and tickers; the words portfolio and asset allocation.
 *
 * ONE WORD PER IDEA: "mix" (lesson 2's) for the whole split, "plan" for the split someone picked; "fund",
 * "stock funds" (US and other countries) and "bond fund"; "bonds" are "loans, like Sriyan's" (lesson 4);
 * "climb back" (lesson 2's) after a drop; "risk tolerance" and "rebalancing" each named once, in a sentence, not
 * a vocab card; "3-fund mix" once in the story, then used.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader only while
 * `source.fingerprint` matches the raw synced lesson, exactly as IF5. Every picture reuses IF8's `friday` and
 * `board-bare` frames and IF4's bench (if9-story.ts), so IF8's and IF4's art must stay in the repo.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if9-story.ts (Deon is drawn INTO IF8's `friday` frame at (33, 22); the funds are frame
 * art on the bench at FUND_X; the chips sit on the board from ROW_X). The outer 5px of every frame fade into the
 * lesson background (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: only `import type`, so the
 * pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if9';
const deckId = (screen: number) => `native:investing-fundamentals:9:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum the
 * lesson states is computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Deon's Friday buy, lesson 8's. */
const WEEKLY = 20;
/** Screen 3: his half-and-half plan, a great year for stocks, and the two ways back. A chip on the board is $10. */
const CHIP = 10;
const PLAN_EACH = 50;
const GREW_TO = 70;
const TOTAL = GREW_TO + PLAN_EACH; // 120
const HALF = TOTAL / 2; // 60
const SELL = GREW_TO - HALF; // 10, the answer the toggle works out
const WITH_NEW = PLAN_EACH + WEEKLY; // 70: the next $20 all into bonds, equal to the stock side
/** Practice 2, the worked example faded: Mia's mix, half and half by plan. */
const MIA_STOCK = 90;
const MIA_BOND = 50;
const MIA_TOTAL = MIA_STOCK + MIA_BOND; // 140
const MIA_HALF = MIA_TOTAL / 2; // 70, the "target read as the move" slip
const MIA_SELL = MIA_STOCK - MIA_HALF; // 20, the answer
const MIA_GAP = MIA_STOCK - MIA_BOND; // 40, the "move the whole gap" slip
/** Challenge 3: new money steers the mix back. */
const C3_STOCK = 80;
const C3_BOND = 60;
const C3_NEW = C3_STOCK - C3_BOND; // 20: all of it into bonds makes $80 each

/*
 * THE STAGE. Lesson 8's driveway, unchanged: Deon drawn into the frame behind his table with the small fund box,
 * Sriyan on the LEFT facing right (teal, the lender, as in lessons 4, 5 and 8). Nobody walks across a body, no
 * prop overlaps a person, and pixel Atlas stays in the plain sky band (outdoors) or the plain wall (the bench).
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const counted = (actor: string, n: number, p: ScenePoint): StoryCue => ({ actor, do: 'count', instant: true, n, perRow: 10, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
/** Lesson 8's spots on the `friday` frame: Deon's right hand, the box top, the box glint, Atlas in the sky. */
const DEON_HAND = at(41, 31);
const INTO_BOX = at(48, 26);
const BOX_GLINT = at(49, 28);
const ATLAS_OUT = at(62, 5);
/** Sriyan's top row (feet on row 43, the floor line), walking in from just off stage on the left. */
const SRI = at(7, 23);
const OFF_L = -14;
/*
 * The bench with three funds (if9-story.ts FUND_X 6, 30 and 54, each 20 wide, rows 22 to 35). Atlas stands in
 * the plain wall right of the mix bar (x 47 to 58, rows 4 to 15), clear of the arrows (x 38 to 42 at most).
 */
const ATLAS_WALL = at(47, 4);
/** Each arrow drops in 3px to rest a row above its stock fund's rim (row 22): rows 15 to 20. */
const DOWN_US = at(14, 15);
const DOWN_ABROAD = at(38, 15);
const RISE = 3;
/** Glints over the two new funds' rims (effects: light on a thing, they may touch). */
const GLINT_ABROAD = at(39, 19);
const GLINT_BONDS = at(63, 19);
/**
 * The funds' labels on the bench front (rows 46 to 52.5 at 4x), one under each fund, centred on it, a pixel
 * clear of each other at 4x (pill widths from story-motion-facts' pill model: US 8.5, Abroad 17.5, Bonds 15.5).
 */
const FLOOR = 46;
const fundLabels = (): StoryLabel[] => [
  lbl('us', 'US', at(12, FLOOR), 'ink'),
  lbl('abroad', 'Abroad', at(31, FLOOR), 'ink'),
  lbl('bonds', 'Bonds', at(56, FLOOR), 'ink'),
];
/** The mix bar on the wall (if9-story.ts BAR, 30x5, rows 14 to 18) and its label just above it (rows 6 to 12.5). */
const BAR = at(8, 14);
const BAR_LABEL = at(8, 6);
/** Screen 2's third chip: the amber arrow beside the bar, dropping 3px to rows 13 to 18, left of Atlas. */
const DOWN_MIX = at(40, 13);
/*
 * Lesson 8's bare board (if9-story.ts ROW_X 30, STOCK_Y 15, BOND_Y 26, a 4x4 chip every 5 pixels). The row
 * labels sit left of the chips (Stocks 16.5 and Bonds 15.5 wide at 4x, so both end by x 25, before x 30).
 */
const ROW_X = 30;
const STOCK_Y = 15;
const BOND_Y = 26;
const PITCH = 5;
const chipAt = (k: number, y: number) => at(ROW_X + k * PITCH, y);
const rowLabels = (): StoryLabel[] => [lbl('stocks', 'Stocks', at(8, 14), 'ink'), lbl('bonds', 'Bonds', at(8, 25), 'ink')];
/** The five chips of each side that never change on screen 3: $50 a side, Deon's plan. */
const planRows = (): StoryCue[] => [counted('stock-chips', PLAN_EACH / CHIP, chipAt(0, STOCK_Y)), counted('bond-chips', PLAN_EACH / CHIP, chipAt(0, BOND_Y))];
/** The new Friday coin appears past the end of the bond row (x 67 to 72), clear of the chips that follow it. */
const COIN_NEW = at(67, 25);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 is lesson 8's beat 1 again (the
// same coin, hand and box), so the learner starts inside the story they just finished. Beat 2 turns lesson 5's
// limit into this lesson's problem. Beats 3 and 4 answer it with two funds, then the name.
// Beat 1: lesson 7 (rebuilt) says Deon's mutual fund copies the S&P 500; lessons 5 and 6 call that group "500
// big US companies". Beat 3: Beginners' Guide, diversifying within stocks with "international stock funds".
// Beat 4: Beginners' Guide, "Bonds are generally less volatile than stocks"; the categories "have not moved up and
// down at the same time" (said as "may", "often": a drop that hits nearly all companies can hit both stock funds).
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'One fund or three?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'One fund or three?',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'friday',
            // Lesson 8's habit in one line, then the one fact this lesson builds on: his fund is all US companies.
            caption: `Every Friday, Deon puts ${usd(WEEKLY)} into his fund. It holds pieces of many big US companies.`,
            a11y: "Friday night at Moon Tees. A gold coin appears in Deon's hand and drops into the small fund box on his table. Atlas blinks.",
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'coin-20', do: 'enter', at: DEON_HAND, atMs: 300, ms: 400 },
              { actor: 'coin-20', do: 'slide', at: INTO_BOX, atMs: 1000, ms: 450 },
              { actor: 'coin-20', do: 'exit', atMs: 1500 },
              { actor: 'glint', do: 'play', at: BOX_GLINT, atMs: 1500 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1900 },
            ],
          },
          {
            frame: 'friday',
            // Lesson 5's limit in its own words ("owning many can't stop that"), asked by the careful friend, as
            // he asked Sid in lesson 8. "All of them" are the US companies of beat 1.
            caption: "Sriyan asks: what if nearly all of them drop at once? Lesson 5 showed owning many can't stop that.",
            a11y: "Sriyan walks up from the left and stops across the table from Deon. Atlas blinks, then hops.",
            cast: [
              still('atlas', ATLAS_OUT),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, SRI.y), at: SRI, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1100 },
            ],
          },
          {
            frame: 'funds',
            // "Spreads his money to companies in other countries": lesson 5's spreading, one step further. "Loans
            // like Sriyan's": lesson 4 ("Sriyan's loan works like a bond"). "Stock funds" waits for beat 4.
            caption: "Atlas adds two funds. One spreads his money to companies in other countries. One holds bonds, loans like Sriyan's.",
            a11y: "On the workbench, three wooden funds: Deon's US companies, companies from other countries with a globe, and teal-topped loan papers. The two new ones glint.",
            labels: fundLabels(),
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'glint', do: 'play', at: GLINT_ABROAD, atMs: 300 },
              { actor: 'glint-2', do: 'play', at: GLINT_BONDS, atMs: 700 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 1100 },
            ],
          },
          {
            frame: 'funds',
            // The why of the mix, then its name (IF25 recalls "3-fund mix" and "stock funds"). Amber arrows, never
            // red; they fall 3px as they fade in: direction, not size.
            caption: "In a big drop, both stock funds may fall. Bonds often drop less. Together, they're a 3-fund mix.",
            a11y: 'Amber down arrows drop in over the two stock funds. The teal bond fund glints, steadier. Atlas hops.',
            labels: fundLabels(),
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'down-a', do: 'enter', from: at(DOWN_US.x, DOWN_US.y - RISE), at: DOWN_US, atMs: 300, ms: 400 },
              { actor: 'down-b', do: 'enter', from: at(DOWN_ABROAD.x, DOWN_ABROAD.y - RISE), at: DOWN_ABROAD, atMs: 450, ms: 400 },
              { actor: 'glint', do: 'play', at: GLINT_BONDS, atMs: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 1500 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: how much goes in the stock funds ──────────────────────────────────────────────── */
// The mix bar is a SHAPE (mostly stocks, mostly bonds), stamped whole, never grown, with no number on it. Each
// state's bar enters after 300ms, so the last state's bar has faded (ACTOR_EXIT_MS 260) before the next appears.
// Chips 1 and 2: lesson 2's time horizon ("more time to climb back after a drop"), recalled; Beginners' Guide (a
// longer time horizon can "wait out" the ups and downs; a short one "would likely take on less risk"); SEC Pub.
// 009 ("a short-term goal, five years or less, you don't want to choose risky investments, because when it's
// time to sell, you may have to take a loss"). "Often": what such mixes tend to hold, never what to pick (3.3).
// Chip 3: Beginners' Guide, risk tolerance is "your ability and willingness to lose some or all of your original
// investment"; SEC Pub. 009, "if you will be able to sleep at night". Said as lesson 25 recalls it: "can live
// through a big drop without selling", which lesson 8's fear-selling makes concrete.
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'How much',
  title: 'How much in stocks?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'How much in stocks?',
        artKey: ART,
        footer: 'Example mixes. Each bar is a rough shape, not exact amounts.',
        states: [
          {
            chip: 'In 40 years',
            frame: 'funds',
            caption: 'Lesson 2: money needed in 40 years has time to climb back from drops. Mixes for it often hold mostly stocks.',
            a11y: 'Above the three funds, a bar in their colours appears on the wall: mostly the two orchid stock stripes, a thin teal one for bonds.',
            labels: [lbl('bar', 'Mostly stocks', BAR_LABEL, 'accent')],
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'mix', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 900 },
            ],
          },
          {
            chip: 'In 2 years',
            frame: 'funds',
            caption: 'Money needed in 2 years may not have time to climb back. Mixes for it often hold less in stocks.',
            a11y: 'The bar changes: now it is mostly the teal bond stripe, with two thin orchid stock stripes.',
            labels: [lbl('bar', 'Mostly bonds', BAR_LABEL, 'accent')],
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'mix-n', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 900 },
            ],
          },
          {
            chip: 'A big drop',
            frame: 'funds',
            caption: 'It also depends on how big a drop someone can live through without selling: their risk tolerance.',
            a11y: 'The mostly-stocks bar again, and an amber down arrow drops in beside it: a big drop. Atlas blinks.',
            labels: [lbl('bar', 'Mostly stocks', BAR_LABEL, 'accent')],
            cast: [
              still('atlas', ATLAS_WALL),
              { actor: 'mix', do: 'enter', at: BAR, atMs: 300, ms: 400 },
              { actor: 'down-mix', do: 'enter', from: at(DOWN_MIX.x, DOWN_MIX.y - RISE), at: DOWN_MIX, atMs: 800, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 1300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // Both levers in one line. The explain ties risk tolerance to lesson 8's own idea card.
      body: 'How much goes in stocks depends on when the money is needed, and on risk tolerance.',
      scene: {
        archetype: 'tradeoff',
        accent: 'green',
        explain: 'Lesson 8: fear can push people to sell after a drop. A mix can be picked with that in mind.',
        story: { artKey: ART, still: 'mix' },
      },
    },
  ],
};

/* ── Screen 3: back to plan ──────────────────────────────────────────────────────────────────── */
// The worked example (IES Rec. 2), on lesson 8's board: $10 chips, orchid for his stock funds over teal for his
// bond fund, the colours lessons 4 and 8 gave owning and lending. Every state keeps the five chips a side that
// never change (same ids, so they stay put) and brings in only what changes, after 300ms, so nothing from the
// last state shares a spot with anything new. Practice 2 fades this example with new numbers.
// Beginners' Guide: "some of your investments will grow faster than others"; rebalancing is "bringing your
// portfolio back to your original asset allocation mix", to "a comfortable level of risk"; its ways: "sell off
// investments from over-weighted asset categories and use the proceeds to purchase investments for
// under-weighted asset categories", and "alter your contributions so that more investments go to under-weighted
// asset categories". Lesson 2: "More stocks: bigger drops" (the idea card).
// https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Back to plan',
  title: 'Back to plan',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Back to plan',
        artKey: ART,
        footer: 'Example plan and numbers. Each chip on the board stands for ten dollars.',
        states: [
          {
            chip: 'Stocks grew',
            frame: 'board-bare',
            // "Say": a what-if on lesson 8's board, like lesson 5's "Say he split". "Bonds don't": the example holds
            // bonds flat so the arithmetic stays one step.
            caption: `Say Deon's plan is half stock funds, half bonds: ${usd(PLAN_EACH)} each. Then his stock funds grow to ${usd(GREW_TO)}. Bonds don't.`,
            a11y: "Deon's board: a row of 5 orchid stock chips over a row of 5 teal bond chips. Two more orchid chips appear: 7 over 5.",
            labels: rowLabels(),
            cast: [
              ...planRows(),
              { actor: 'chip-s6', do: 'enter', at: chipAt(5, STOCK_Y), atMs: 300, ms: 300 },
              { actor: 'chip-s7', do: 'enter', at: chipAt(6, STOCK_Y), atMs: 600, ms: 300 },
            ],
          },
          {
            chip: 'Sell some',
            frame: 'board-bare',
            caption: `All together he has ${usd(TOTAL)}, so half is ${usd(HALF)}. He sells ${usd(SELL)} of stock funds and buys bonds with it.`,
            a11y: 'The last orchid chip fades to a grey outline: sold. A new teal chip appears at the end of the bond row: 6 over 6, half and half.',
            labels: rowLabels(),
            cast: [
              ...planRows(),
              still('chip-s6', chipAt(5, STOCK_Y)),
              { actor: 'chip-s7', do: 'slide', instant: true, at: chipAt(6, STOCK_Y) },
              { actor: 'chip-s7', do: 'ghost', ghostSprite: 'chip-sold', atMs: 300 },
              { actor: 'chip-b6', do: 'enter', at: chipAt(5, BOND_Y), atMs: 800, ms: 300 },
            ],
          },
          {
            chip: 'Add new money',
            frame: 'board-bare',
            // Lesson 8's habit, steered: his next Friday $20 goes all to the side that fell behind.
            caption: `Or his next Friday's ${usd(WEEKLY)} goes all into bonds. Now it's ${usd(WITH_NEW)} each, and nothing was sold.`,
            a11y: "7 orchid chips over 5 teal ones. Deon's gold Friday coin appears past the bond row and fades, and two teal chips appear: 7 over 7.",
            labels: rowLabels(),
            cast: [
              ...planRows(),
              still('chip-s6', chipAt(5, STOCK_Y)),
              still('chip-s7', chipAt(6, STOCK_Y)),
              { actor: 'coin-new', do: 'enter', at: COIN_NEW, atMs: 300, ms: 300 },
              { actor: 'coin-new', do: 'exit', atMs: 1000 },
              { actor: 'chip-b6', do: 'enter', at: chipAt(5, BOND_Y), atMs: 1100, ms: 300 },
              { actor: 'chip-b7', do: 'enter', at: chipAt(6, BOND_Y), atMs: 1300, ms: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Why bother, in lesson 2's own terms. No figure on an idea card: it is not Example-tagged.
      title: 'Why bring it back?',
      body: 'With more in stocks than his plan, a big drop would hit him harder than he chose.',
      scene: {
        archetype: 'swing',
        accent: 'green',
        explain: 'Lesson 2: more stocks means bigger drops. His mix tilted toward stocks without him choosing it.',
        story: { artKey: ART, still: 'tilted' },
      },
    },
    {
      kind: 'takeaway',
      // The word, once, beside the idea. A sentence, not a vocab card (owner, 2026-10-17).
      body: 'Bringing a mix back to its plan is called rebalancing. It keeps the risk Deon chose.',
      scene: {
        archetype: 'anchor',
        accent: 'green',
        explain: 'Two ways: sell some of what grew and buy what fell behind, or add new money to what fell behind.',
        story: { artKey: ART, still: 'even' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 6) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Prompts stay short so each question fits
// under its full-size picture on an iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Apply rung: screen 2's first two chips on two new people, with years the toggle never showed (3 and 50), so
// the 2 and 40 cannot be matched. "Thinking only about time" sets risk tolerance aside, so there is one
// defensible answer. Wrong options: the longer wait read as more caution (Leo's), time not mattering (The same).
// Beginners' Guide and SEC Pub. 009 (five years or less: not risky investments), as screen 2.
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: 'Ana needs her money in 3 years, Leo in 50. Thinking only about time, whose mix likely holds less in stocks?',
  options: ["Ana's", "Leo's", 'The same'],
  correct: 0,
  explanation: "Ana's money may not have time to climb back from a big drop. Leo's has 50 years to.",
  explainWhenRight: true,
  // The three funds with their labels, no bar: a bar would answer it.
  scene: {
    artKey: ART,
    frame: 'funds',
    a11y: 'The three wooden funds on the workbench: US companies, companies from other countries, and bonds.',
    labels: [lbl('us', 'US', at(10, 38), 'ink'), lbl('abroad', 'Abroad', at(28, 38), 'ink'), lbl('bonds', 'Bonds', at(54, 38), 'ink')],
  },
};

// Compute rung: screen 3's "Sell some" faded into new numbers, so copying $10 is not possible. Each wrong option
// is a real slip: moving the whole gap between the sides ($40), and the target read as the amount to move
// ($70). Beginners' Guide (sell some of what is over its plan and buy what is under).
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Mia's plan is half and half. She has ${usd(MIA_STOCK)} in stock funds, ${usd(MIA_BOND)} in bonds. How much does she sell to get back to plan?`,
  options: [usd(MIA_SELL), usd(MIA_GAP), usd(MIA_HALF)],
  correct: 0,
  explanation: `She has ${usd(MIA_TOTAL)} in all, so half is ${usd(MIA_HALF)}. Selling ${usd(MIA_SELL)} of stock funds and buying bonds with it leaves ${usd(MIA_HALF)} on each side.`,
  explainWhenRight: true,
  // Her board: 9 orchid chips over 5 teal ones, the numbers the question gives, nothing moved.
  scene: {
    artKey: ART,
    frame: 'board-bare',
    band: [10, 36],
    a11y: "A cork board: a row of 9 orchid stock chips over a row of 5 teal bond chips. Mia's mix, more in stocks than her plan.",
    labels: [lbl('stocks', 'Stocks', at(6, 13), 'ink'), lbl('bonds', 'Bonds', at(6, 24), 'ink')],
    cast: [counted('stock-chips', MIA_STOCK / CHIP, chipAt(0, STOCK_Y)), counted('bond-chips', MIA_BOND / CHIP, chipAt(0, BOND_Y))],
  },
};

// Whole-lesson retrieval: the story (1), screen 2 (2), screen 3 (3 and 4), balanced 2 true and 2 false, each
// explaining itself. Lesson 6's fund (statement 1); Beginners' Guide (risk tolerance, investments that "grow
// faster than others", rebalancing's ways).
const s6: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The mix on the wall over the three funds: the whole lesson in one picture.
  scene: {
    artKey: ART,
    frame: 'mix',
    a11y: 'The three funds on the workbench, and above them a bar in their colours, mostly orchid stock stripes.',
  },
  statements: [
    {
      s: 'A 3-fund mix holds pieces of just three companies.',
      a: false,
      explanation: 'Each fund holds pieces of many companies, or many bonds. So three funds hold a lot more than three.',
    },
    {
      s: 'Two people who need their money in the same year can still pick different mixes.',
      a: true,
      explanation: 'Their risk tolerance can differ: how big a drop each can live through without selling.',
    },
    {
      s: 'If stocks grow faster than bonds, a mix ends up with more in stocks than its plan.',
      a: true,
      explanation: "That's what happened to Deon's half-and-half plan when his stock funds grew and his bonds didn't.",
    },
    {
      s: 'Rebalancing means putting more money into whatever grew the most.',
      a: false,
      explanation: "It's the other way: sell some of what grew, or put new money into what fell behind.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed later warmup recall ──── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are beliefs and slips the lesson met.
const challenge: ChallengeQuestion[] = [
  {
    // The story's why. "Can never lose money" and "always grows the most" are real beliefs; "more companies"
    // mixes up bonds and stocks. Beginners' Guide: "Bonds are generally less volatile than stocks".
    question: 'A mix holds a US stock fund, a stock fund of other countries, and a bond fund. Why the bond fund?',
    options: ['Bonds often drop less when stocks fall', 'Bonds always grow the most over time', 'Bonds can never lose any money at all', 'It holds more companies than the others'],
    correct: 0,
    explanation: 'Bonds are loans, and they often drop less than stocks in a big drop. That steadies the whole mix.',
  },
  {
    // Risk tolerance applied, not named: the same years, a different drop each can live through. "The same" is
    // the belief that time alone sets the mix.
    question: 'Kai and Zoe both need their money in 30 years. Kai would sell in a big drop. Zoe would not. Whose mix might hold less in stocks?',
    options: ["Kai's", "Zoe's", 'The same'],
    correct: 0,
    explanation: 'Same years, but Kai has a lower risk tolerance: he can live through a smaller drop without selling.',
  },
  {
    // Screen 3's "Add new money" on new numbers. Half into each keeps the gap; all into stocks widens it.
    question: `Example: a mix's plan is half and half. It has ${usd(C3_STOCK)} in stock funds and ${usd(C3_BOND)} in bonds. Where could ${usd(C3_NEW)} of new money go?`,
    options: ['All into the bond fund', 'All into the stock funds', 'Half into each fund'],
    correct: 0,
    explanation: `All ${usd(C3_NEW)} into bonds makes ${usd(C3_STOCK)} on each side, back to half and half, with nothing sold.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is
 * a made-up example on a screen tagged "Example" (the story's pill, a toggle's footer, or a question that starts
 * "Example:"). The practice-2 explanation follows its Example question.
 */
export const figures: NativeFigures = {
  real: [],
  examples: [...new Set([WEEKLY, PLAN_EACH, GREW_TO, TOTAL, HALF, SELL, WITH_NEW, MIA_STOCK, MIA_BOND, MIA_TOTAL, MIA_HALF, MIA_SELL, MIA_GAP, C3_STOCK, C3_BOND, C3_NEW].map(usd))],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:9',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'b1a67f29', title: 'Building Your First Portfolio', reviewedAt: '2026-10-21' },
  num: 9,
  title: 'Building Your First Portfolio',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6],
  challenge,
};

/**
 * Investing Fundamentals lesson 2, "Risk vs. Reward", rewritten for the phone as a SHORT lesson ("Ups and
 * downs"): a short Learn part and a short quiz, no vocab part.
 *
 * OWNER DECISION, 2026-10-17 (Sriyan), about the plain lessons that come after a story lesson: "dont teach vocab
 * in these lessons and make them way short like maybe even 1 part lessons with a short quiz sections while
 * changing the content to genuinely reinforce what the story lessons are teaching. The old visuals and such are
 * buns compared to the story lessons." He approved lesson 5 built this way and, on 2026-10-21, asked for lessons
 * 2 and 3 to be rebuilt the same way. Lessons 1 to 3 are Maya's (2026-10-17: "keep IF1's Maya as she is"), so
 * this lesson stays in lesson 1's world with Maya and Atlas. For the whole course (2026-10-20): "finish IF and
 * polish it to perfection (the non story lessons) to ensure they build up properly and make sense." Pictures on
 * questions stay full size and their words are cut to fit an iPhone 17 (2026-10-18). This lesson is rewritten IN
 * THE APP ONLY: the website keeps its own (courseIndex.ts, the raw loader, is untouched). It assumes nothing
 * beyond lesson 1 and plain teen language; every made-up number is tagged as an example (CONSTITUTION 3.1);
 * nothing says what to buy or do with money (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * short/if2/spec.md (2026-10-21); review: short/if2/review.md.
 *
 * HOW IT BUILDS ON LESSON 1. Lesson 1 ended: "Investing can grow it, or lose some or all." This lesson starts on
 * lesson 1's own picture, Maya's purple piece among Sunny Juice's ten, and makes "lose some" measurable: after a
 * great summer her piece is worth $200, a rainy year takes it to $150, and that fall from the high, 25% of it,
 * is named once (drawdown). Lesson 1's insured bank, recalled in one line, gives the lesson's rule: what can grow
 * more can also drop more. Screen 2 shows that rule in real numbers since 1928 (bonds, a half-and-half mix, big
 * US stocks: each bigger in growth AND in its worst year), and screen 3 shows what time did to the same stocks
 * (lost money in about 1 year in 4, in 5 of 89 ten-year stretches, in none of 79 twenty-year ones), then names
 * the time horizon once.
 *
 * WHAT LATER LESSONS TAKE FROM HERE (spec.md, "Contract"; this is the most-cited lesson in the course). On
 * screen: lesson 4 "Lesson 2 put these in order" (insured savings don't drop, bonds, then stocks: beat 3, screen
 * 2 and its takeaway's explain line) and "big US stocks lost money in about 1 of every 4 years" (screen 3, chip
 * 1); lesson 22 "what can grow more can also drop more" (beat 3, word for word); lesson 16 "a 20% drawdown from
 * the high ... like lesson 2's big drops" and "Lesson 2's big drops in big US stocks" (beat 2 names drawdown and
 * works its math; 1931's 44% and the 26 losing years are the big drops); lessons 7, 9, 10 and 25 the time
 * horizon, "how long you plan to keep your money invested before you need to use it" and "a longer time horizon
 * gives your money more time to climb back after a drop" (screen 3's idea card, word for word), lesson 10's
 * "money you won't touch until you retire" (practice 4, statement 3) and lesson 9's "money needed in 40 years has
 * time to climb back from drops" (practice 3); lessons 7 and 9 "more stocks: bigger drops" and "bonds tend to drop
 * less" (screen 2's takeaway); lesson 24 "longer stretches lost money less often" (screen 3's takeaway, word for
 * word); lessons 11, 14, 19 and 25 "swing" (beat 1, screen 2). Gone from the old app lesson: the "27 big drops"
 * count (no primary source), the 2008 40/60 and 90/10 figures (unsourced), and the words volatility, risk
 * premium and asset allocation (the course says "swing" and "mix").
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - NYU Stern (Damodaran), histretSP, "Annual Returns on Stock, T.Bonds and T.Bills: 1928 - Current", updated
 *    January 5, 2026 (fetched 2026-10-21, scratchpad short/if2/src/histretSP.tsv), 98 years 1928 to 2025:
 *    S&P 500 including dividends, US T. Bond (10-year). Computed from its annual returns: the S&P 500 grew
 *    10.02% a year (geometric; $100 became $1,157,598.95, as the sheet's own value column says), was negative in
 *    26 of 98 years, worst 1931 at -43.84%; compounded, 5 of 89 ten-year stretches ended lower (starting 1928,
 *    1929, 1930, 1999, 2000) and 0 of 79 twenty-year stretches. The 10-year Treasury grew 4.53% a year, worst
 *    2022 at -17.83%. Half S&P 500 and half Treasury, set back to half and half each year (each year's return is
 *    the average of the two): 7.81% a year, worst 1931 at -23.20%.
 *    https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security" (Pub. 009): "over the long term the stock
 *    market has historically provided around 10% annual returns"; "It is often said that the greater the risk,
 *    the greater the potential reward in investing"; "you could lose some or all of your money in any one
 *    investment". https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - SEC investor.gov, "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing": "Your time
 *    horizon is the expected number of months, years, or decades you will be investing to achieve a particular
 *    financial goal. An investor with a longer time horizon may feel more comfortable taking on a riskier, or more
 *    volatile, investment because he or she can wait out slow economic cycles and the inevitable ups and downs of
 *    our markets"; "Stocks have historically had the greatest risk and highest returns among the three major
 *    asset categories"; "Bonds are generally less volatile than stocks but offer more modest returns"; cash
 *    equivalents such as "savings deposits ... offer the lowest return of the three major asset categories".
 *    https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset
 *  - SEC investor.gov, "What is Risk?": "In general, as investment risks rise, investors seek higher returns to
 *    compensate themselves for taking such risks."; "Interest rate changes can affect a bond's value. If bonds are
 *    held to maturity the investor will receive the face value, plus interest. If sold before maturity, the bond may
 *    be worth more or less than the face value." (a bond's worth can drop before it is paid back). Its undated "about
 *    one out of every three years" for large company stocks is NOT used, as in lesson 4: NYU Stern's 1928 to 2025
 *    record is 26 of 98, about 1 in 4.
 *    https://www.investor.gov/introduction-investing/investing-basics/what-risk
 *  - CFTC rule 17 CFR 4.10(l), the federal definition the word comes from: a "peak-to-valley draw-down" is a
 *    "cumulative percentage decline ... expressed as a percentage of the initial ... net asset value", the value
 *    at the peak (hence "25% of the high", never of the low).
 *    https://www.ecfr.gov/current/title-17/chapter-I/part-4/subpart-A/section-4.10
 *  - SEC investor.gov, "Stocks": a common stockholder "get[s] whatever is left, which may be nothing" (one
 *    company's stock can drop to $0). https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
 *  - Recalled, not re-sourced: lesson 1's Sunny Juice, its ten pieces with Maya's in purple, a piece's worth going
 *    up or down, insured bank savings that are protected and grow slowly (FDIC), and "$0" (native-lessons/if1.ts).
 *  - Design: CESE 2017 (schema building, the worked example effect); IES practice guide "Organizing Instruction
 *    and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5
 *    quizzing); Fyfe et al. on concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (owner: short, no vocab): every vocab card (volatility, risk premium, drawdown and time
 * horizon as cards, beta, standard deviation, asset allocation); the "27 bear markets, all recovered" hook (no
 * primary source counts an index's peak-to-trough falls); the 2008 crash mixes (40/60 fell 20%, 90/10 fell 45%:
 * unsourced); the 5.5-year 2008 recovery, "missing the 10 best days", bear and bull markets (lesson 16), Treasury
 * bills, the 401(k) and money market scenario, and every "a young investor should" line (3.3).
 *
 * ONE WORD PER IDEA: "worth" (lesson 1's) for what a piece is worth; "swing" for going up and down (the pin
 * refuses "volatility"); "drop" for a fall, "drawdown" named once for a fall measured from the high; "big US
 * stocks" for the S&P 500 (lesson 6 names it); "bonds" are "US government bonds" on screen 2 (lesson 1: a loan to
 * a company or a government); "mix" for a split of stocks and bonds; "stretch" for years kept in a row; "time
 * horizon" named once; "climb back" (never recover).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader (curriculum/index.ts)
 * only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. Its pictures reuse IF1's frames
 * and props (if2-story.ts), so IF1's art must stay registered whenever IF2 is; the idea card and the true/false
 * scene draw IF1's own stills.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if2-story.ts. The outer 5px of every frame fade into the lesson background
 * (STORY_FEATHER_PX), so nothing meaningful rests there. Pure data: only `import type`, so the pins load it under
 * node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep } from './types';

const ART = 'if2';
const deckId = (screen: number) => `native:investing-fundamentals:2:s${String(screen)}`;
const usd = (n: number) => `$${String(n)}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). Each sum and
 * percent the lesson states is computed here, so a changed number can never leave a sum that no longer adds up.
 * The story's tiles are drawn at $25 a row (if2-props.ts): $100 is 4 rows, $200 is 8, $150 is 6.
 */
/** The story: lesson 1's $100 piece, a great summer, a rainy year. */
const PAID = 100;
const HIGH = 200;
const LOW = 150;
const FALL = HIGH - LOW; // 50
const DRAWDOWN = (FALL / HIGH) * 100; // 25
/** Practice 1: a new high, then a fall. Wrong options: divided by the low (43), what is left (70). */
const P1_HIGH = 300;
const P1_LOW = 210;
const P1_FALL = P1_HIGH - P1_LOW; // 90
const P1_DD = (P1_FALL / P1_HIGH) * 100; // 30, the answer
const P1_BY_LOW = Math.round((P1_FALL / P1_LOW) * 100); // 43
const P1_LEFT = (P1_LOW / P1_HIGH) * 100; // 70
/** Challenge 1, the same rule with no story names: 20 is right, 25 divides by the low, 80 is what is left. */
const C1_HIGH = 500;
const C1_LOW = 400;
const C1_FALL = C1_HIGH - C1_LOW; // 100
const C1_DD = (C1_FALL / C1_HIGH) * 100; // 20
const C1_BY_LOW = (C1_FALL / C1_LOW) * 100; // 25
const C1_LEFT = (C1_LOW / C1_HIGH) * 100; // 80

/*
 * THE REAL FIGURES (NYU Stern histretSP, 1928 to 2025, header). Average growth a year is the geometric average
 * (what lesson 1's "grows 5% a year" means), rounded as said on screen; the worst year is one calendar year.
 *   US government bonds (10-year Treasury)  4.53% a year, worst 2022 -17.83%
 *   half and half, set back each year       7.81% a year, worst 1931 -23.20%
 *   big US stocks (S&P 500 with dividends)  10.02% a year, worst 1931 -43.84%
 * if2-props.ts draws the bars from the unrounded figures at 2% a row.
 */
const BONDS_GROW = 4.5;
const MIX_GROW = 7.8;
const STOCKS_GROW = 10;
const BONDS_WORST = 18;
const MIX_WORST = 23;
const STOCKS_WORST = 44;
/** Counts from the same sheet (not $ or % figures, so reviewed by hand): years and stretches that lost money. */
const YEARS = 98;
const YEARS_LOST = 26;
const TENS = 89;
const TENS_LOST = 5;
const TWENTIES = 79;
const NYU_STERN = 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html';
const SEC_STOCKS = 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks';

/*
 * THE STAGE. Lesson 1's spots, unchanged: Maya at the stall's left (3, 26), at the bank (6, 26), walking into the
 * orchard to (15, 26). The one customer stands right of the counter, where lesson 1 found room for one figure
 * beside the keeper, a row further back (61, 25), so a row of ground shows between his feet (row 45) and the
 * tallest tiles (row 47): at (61, 26) he looked to stand on them. The tiles stand on row 54 below the counter.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
const lbl = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone']): StoryLabel => ({ id, text, at: p, tone });
const MAYA = at(3, 26);
const MAYA_BANK = at(6, 26);
const MAYA_ORCHARD = at(15, 26);
const OFF_L = -14;
const CUSTOMER = at(61, 25);
const OFF_R = 82;
/** Lesson 1's ten tiles (if2-story.ts TILES_AT): x 16 to 74, 8 rows tall at most, bottom row 54. */
const TILES = at(16, 47);
/** IF1's bank spots: the shield over the vault door, the small coin that slowly appears. */
const SHIELD = at(41, 15);
const COIN = at(56, 42);
/** Pixel Atlas in the orchard sky, right of the moon and left of the trees, clear of Maya's walk. */
const ATLAS_SKY = at(26, 9);
/** On the board (if2-story.ts): the bar pair right of the labels, the squares centred on the slate. */
const BARS = at(61, 7);
const GRID = at(40, 7);
/** Labels on the slate, left of the bars (they end by x 60.25 at 4x): beside the up bar, beside the down bar. */
const UP_LABEL = at(25, 8);
const DOWN_LABEL = at(25, 17);
/** The squares' label on the floor band below the board, under the grid. */
const ODDS_LABEL = at(40, 46);
/** A question scene band that shows the whole board, tab to the last row of squares, with the 2px fade clear. */
const BOARD_BAND = [5, 41] as const;

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). Beat 1 recalls lesson 1's "Buy a piece" and
// "Good year" in one picture (her purple piece among the ten); beat 2 is the worked example of a fall measured
// from the high; beat 3 recalls lesson 1's insured bank and states the lesson's rule; beat 4 is the question
// screen 2 answers. "Its worth swings": lesson 1's Stock card, "What it's worth can go up or down".
// CFTC 17 CFR 4.10(l): a drawdown is a percentage decline from the peak, as a percentage of the peak (beat 2).
// SEC Pub. 009, "the greater the risk, the greater the potential reward"; investor.gov "What is Risk?" (beat 3).
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Ups and downs',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Ups and downs',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'stand',
            // "Kept her $100 piece": lesson 1's toggle had her buy 1 piece for $100, then showed lending "instead",
            // so "Say" makes this the owning road. The tiles grow from 4 rows to 8 ($25 a row): every piece of the
            // company is worth the same, so all ten change together, hers in purple.
            caption: `Say Maya kept her ${usd(PAID)} piece of Sunny Juice. Its worth swings up and down. A great summer lifts it to ${usd(HIGH)}.`,
            a11y: "Maya beside Sunny Juice at night. A customer walks up to the counter. Below, lesson 1's ten pieces, hers purple, grow to twice as tall.",
            cast: [
              still('maya', MAYA),
              still('tiles', TILES),
              { actor: 'customer-a', do: 'enter', walk: true, from: at(OFF_R, CUSTOMER.y), at: CUSTOMER, ms: 600 },
              { actor: 'tiles', do: 'ghost', ghostSprite: 'tiles-200', atMs: 1000 },
            ],
          },
          {
            frame: 'stand-rain',
            // The worked example: the fall in dollars, then as a part of the HIGH (never of the low), then its name,
            // once. 50 of 200 is 25%. The tiles shrink to 6 rows and a dotted line stays at 8, where they stood.
            caption: `A rainy year drops it to ${usd(LOW)}. It fell ${usd(FALL)} from its ${usd(HIGH)} high: ${pct(DRAWDOWN)} of that high. That's its drawdown.`,
            a11y: 'Rain at the stall and no customers. The ten pieces shrink to three quarters of their height, a dotted line left where their tops were.',
            cast: [
              still('maya', MAYA),
              still('tiles-high', TILES),
              { actor: 'tiles-high', do: 'ghost', ghostSprite: 'tiles-150', atMs: 400 },
            ],
          },
          {
            frame: 'bank',
            // Lesson 1's screen 8, in one line, then the rule lesson 22 recalls word for word. "Insured": lesson 1's
            // FDIC footer scopes "doesn't drop". SEC Beginners' Guide: cash equivalents such as savings deposits
            // "offer the lowest return of the three major asset categories".
            caption: "Money in an insured bank doesn't drop like that, but it grows slowly. What can grow more can also drop more.",
            a11y: 'Maya at the stone bank. A shield shines over the vault door, and a small coin slowly appears beside it.',
            cast: [
              still('maya', MAYA_BANK),
              { actor: 'shield', do: 'stamp', at: SHIELD, atMs: 300 },
              { actor: 'coin-5', do: 'enter', at: COIN, atMs: 900, ms: 1200 },
            ],
          },
          {
            frame: 'orchard',
            // Lesson 1's last beat: she walks into the orchard. The question screen 2 answers with real years.
            caption: 'Atlas asks: why own a piece at all, if it can drop like that?',
            a11y: 'Maya walks out into the orchard under the moon. Atlas, floating in the sky, does a little hop.',
            cast: [
              still('atlas', ATLAS_SKY),
              { actor: 'maya', do: 'enter', walk: true, from: at(OFF_L, MAYA_ORCHARD.y), at: MAYA_ORCHARD, ms: 1200 },
              { actor: 'atlas', do: 'play', at: ATLAS_SKY, atMs: 1400 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: grow more, drop more ──────────────────────────────────────────────────────────── */
// The answer to beat 4, in real years. One pair at a time on Maya's board: green up is the average growth a year,
// amber down is the worst single year, both at 2% a row (to scale, if2-props.ts). Each state puts its pair in
// with an `enter` after 300ms, so the last state's pair has faded (ACTOR_EXIT_MS 260) before the next appears on
// the same spot. Labels carry the figures; captions carry the meaning (say it once).
// NYU Stern histretSP (header). SEC Beginners' Guide: "Stocks have historically had the greatest risk and highest
// returns"; "Bonds are generally less volatile than stocks but offer more modest returns". SEC Pub. 009: the stock
// market "has historically provided around 10% annual returns".
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Grow and drop',
  title: 'Grow more, drop more',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Bonds, stocks, or a mix',
        artKey: ART,
        footer: "Since 1928. Green: average growth a year. Amber: worst year's drop. Source: NYU Stern.",
        states: [
          {
            chip: 'Bonds',
            frame: 'board',
            // Lesson 1's Bond card: a loan to a company or a government, paid back on a set date; it never said a
            // bond's worth can fall before then, so the first sentence does, before the amber bar shows it.
            // investor.gov "What is Risk?": "If sold before maturity, the bond may be worth more or less than the face
            // value." The sheet's bond is the 10-year Treasury.
            caption: "Bonds can drop in worth too, before they're paid back. US government bonds grew least and dropped least.",
            a11y: 'On the slate, under a teal tab: a short green bar up and an amber bar down. Maya looks on.',
            labels: [lbl('up', `Avg ${pct(BONDS_GROW)} a year`, UP_LABEL, 'accent'), lbl('down', `Worst year: ${pct(BONDS_WORST)}`, DOWN_LABEL, 'warn')],
            cast: [still('maya', MAYA), { actor: 'bars-bonds', do: 'enter', at: BARS, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Half and half',
            frame: 'board',
            // "Kept that way each year": the sheet has one return a year, so the mix is set back to half and half
            // each January (each year's return is the average of the two). The word "mix" here is the one lessons
            // 9 and 25 use.
            caption: 'A mix: half bonds, half stocks, kept that way each year. Both its bars land in between.',
            a11y: 'Under a half teal, half purple tab, a taller green bar up and a longer amber bar down.',
            labels: [lbl('up', `Avg ${pct(MIX_GROW)} a year`, UP_LABEL, 'accent'), lbl('down', `Worst year: ${pct(MIX_WORST)}`, DOWN_LABEL, 'warn')],
            cast: [still('maya', MAYA), { actor: 'bars-half', do: 'enter', at: BARS, atMs: 300, ms: 400 }],
          },
          {
            chip: 'Stocks',
            frame: 'board',
            // "Big US stocks": the S&P 500 with dividends (lesson 6 names it; lesson 4 recalls "big US stocks" as
            // lesson 2's words). 1931: its worst year in the sheet, one of the big drops lesson 16 recalls.
            caption: 'Big US stocks: the most growth of the three, and by far the deepest worst year, 1931.',
            a11y: 'Under a purple tab, the tallest green bar up and an amber bar down twice as long as the mix had.',
            labels: [lbl('up', `Avg ${pct(STOCKS_GROW)} a year`, UP_LABEL, 'accent'), lbl('down', `Worst year: ${pct(STOCKS_WORST)}`, DOWN_LABEL, 'warn')],
            cast: [still('maya', MAYA), { actor: 'bars-stocks', do: 'enter', at: BARS, atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // Lessons 7 and 9 recall "more bonds: smaller drops" and "more stocks means bigger drops". The explain line
      // finishes the order lesson 4 recalls ("Lesson 2 put these in order"): insured savings least of all.
      body: 'More stocks: bigger drops, more growth. More bonds: smaller drops, less growth.',
      scene: {
        archetype: 'tradeoff',
        accent: 'green',
        explain: "Insured bank savings swing least of all: they don't drop, but they grow the least.",
        story: { artKey: ART, still: 'three-bars' },
      },
    },
  ],
};

/* ── Screen 3: time to climb back ────────────────────────────────────────────────────────────── */
// The same stocks, kept longer. One square per year (then per 10- and 20-year stretch, by the year it starts), a row
// per decade, amber where the stretch ended lower: every square is a real year of the sheet, drawn by if2-props.ts
// from the same list of losing years. Each state's squares enter after 300ms, as on screen 2.
// NYU Stern histretSP (header): 26 of 98 years, 5 of 89 ten-year stretches, 0 of 79 twenty-year stretches, counting
// dividends ("cash paid to owners"). SEC Beginners' Guide: time horizon is "the expected number of months, years, or
// decades you will be investing"; a longer one can "wait out ... the inevitable ups and downs".
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Time',
  title: 'Time to climb back',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Big US stocks, kept longer',
        artKey: ART,
        footer: 'Big US stocks, counting cash paid to owners, 1928 to 2025. Source: NYU Stern.',
        states: [
          {
            chip: '1 year',
            frame: 'board',
            // 26 of 98 is 26.5%: "About 1 in 4", lesson 4's recalled number, in lesson 2's own words.
            caption: `Each square is one year since 1928. Big US stocks as a group lost money in the ${String(YEARS_LOST)} amber ones.`,
            a11y: `On the slate, ${String(YEARS)} small squares, one for each year since 1928, in rows by decade: mostly green, with ${String(YEARS_LOST)} amber, many in the 1930s.`,
            labels: [lbl('odds', 'About 1 in 4', ODDS_LABEL, 'warn')],
            cast: [still('maya', MAYA), { actor: 'grid-1', do: 'enter', at: GRID, atMs: 300, ms: 400 }],
          },
          {
            chip: '10 years',
            frame: 'board',
            // 5 of 89 is 1 in 17.8: "About 1 in 18".
            caption: `Now each square is 10 years in a row, starting that year. Just ${String(TENS_LOST)} of the ${String(TENS)} stretches lost money.`,
            a11y: 'The squares change: one for each 10-year stretch. Only 5 are amber, the stretches that started in 1928, 1929, 1930, 1999 and 2000.',
            labels: [lbl('odds', 'About 1 in 18', ODDS_LABEL, 'warn')],
            cast: [still('maya', MAYA), { actor: 'grid-10', do: 'enter', at: GRID, atMs: 300, ms: 400 }],
          },
          {
            chip: '20 years',
            frame: 'board',
            caption: `Kept 20 years at a time, none of the ${String(TWENTIES)} stretches lost money. Same stocks, just a longer wait.`,
            a11y: 'One square for each 20-year stretch since 1928, and every one is green.',
            labels: [lbl('odds', 'None lost', ODDS_LABEL, 'accent')],
            cast: [still('maya', MAYA), { actor: 'grid-20', do: 'enter', at: GRID, atMs: 300, ms: 400 }],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // The name, once, in a sentence: the exact words lessons 7 and 25 recall, and the explain line lessons 7 and 9
      // recall ("more time to climb back after a drop"). Lesson 1's sprout: the start of a long wait.
      title: 'How long can your money wait?',
      body: 'Time horizon: how long you plan to keep your money invested before you need to use it.',
      scene: {
        archetype: 'patience',
        accent: 'green',
        explain: 'A longer time horizon gives your money more time to climb back after a drop.',
        story: { artKey: 'if1', still: 'orchard-sprout' },
      },
    },
    {
      kind: 'takeaway',
      // Lesson 24 recalls the first sentence word for word. The explain line keeps the 20-year squares true next to
      // lesson 1: they are the group; one company can still go to $0 (investor.gov "Stocks").
      body: 'Longer stretches of big US stocks lost money less often. The past is not a promise.',
      scene: {
        archetype: 'growth',
        accent: 'green',
        explain: "That's the whole group. One company's stock can still drop to $0, as lesson 1 showed.",
        story: { artKey: ART, still: 'grid-20' },
      },
    },
  ],
};

/* ── Practice (screens 4 to 7) ───────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). Prompts stay short so each question fits under its full-size picture on an
// iPhone 17 (owner, 2026-10-18: keep the pictures, cut the words).

// Compute rung: beat 2's worked example faded into new numbers, so copying 25% is not possible. Each wrong option is
// a real slip: dividing by the low (43%), the part that is left (70%). CFTC 17 CFR 4.10(l): as a percentage of the
// peak. The scene is the rainy stall with no tiles: drawn at $25 a row, they could not match $300 and $210 to scale.
const s4: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: later, Maya's piece climbs to a new high of ${usd(P1_HIGH)}, then falls to ${usd(P1_LOW)}. What's its drawdown?`,
  options: [pct(P1_DD), pct(P1_BY_LOW), pct(P1_LEFT)],
  correct: 0,
  explanation: `It fell ${usd(P1_FALL)} from its high, and ${usd(P1_FALL)} of ${usd(P1_HIGH)} is ${pct(P1_DD)}. A drawdown is measured from the high, not from the low.`,
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'stand-rain',
    a11y: "Maya beside Sunny Juice in the rain, the stall's lamp burning low.",
    cast: [still('maya', MAYA)],
  },
};

// Apply rung: screen 2's takeaway on a new person, both halves at once, so each wrong option gets exactly one half
// (or both) wrong. The right option ties the longest. NYU Stern (screen 2's figures). Not advice: it asks what
// happened in the past, for someone else's choice (3.3).
const s5: NativeChoiceStep = {
  type: 'quiz',
  question: "All of Zoe's money is in stocks. She moves some of it into bonds. Based on the past, what changes?",
  options: ['Smaller drops, less growth', 'Bigger drops, more growth', 'Smaller drops, more growth'],
  correct: 0,
  explanation: 'Since 1928, bonds grew less than stocks and had a smaller worst year. So more bonds meant smaller drops, but less growth.',
  explainWhenRight: true,
  // Her money now: the all-stocks pair on the board, no labels (its size is screen 2's, its figures are not the
  // question).
  scene: {
    artKey: ART,
    frame: 'board',
    band: BOARD_BAND,
    a11y: "Maya's slate board with one pair of bars under a purple tab: a green bar up and a long amber bar down.",
    cast: [still('bars-stocks', BARS)],
  },
};

// Apply rung: screen 3's rows on two people with the years the toggle never showed (1 and 40), so the answer comes
// from the idea, not a matched number. The explanation carries lesson 9's recall, "money needed in 40 years has time
// to climb back from drops". NYU Stern (26 of 98 single years; no 20-year stretch).
const s6: NativeChoiceStep = {
  type: 'quiz',
  question: 'Jo and Sam own the same big US stocks. Jo needs her money in 1 year, Sam in 40. Based on the past, who is likelier to lose money?',
  options: ['Jo', 'Sam', 'Same odds'],
  correct: 0,
  explanation: 'Kept 1 year, big US stocks lost money about 1 time in 4. Sam has 40 years to climb back from drops, and no 20-year stretch lost money.',
  explainWhenRight: true,
  // The 1-year squares: what Jo's single year has looked like since 1928. Nothing on it says whose.
  scene: {
    artKey: ART,
    frame: 'board',
    band: BOARD_BAND,
    a11y: "Maya's slate board full of small squares, one for each year since 1928: mostly green, some amber.",
    cast: [still('grid-1', GRID)],
  },
};

// Whole-lesson retrieval with lesson 1 in it, balanced 2 true and 2 false, each explaining itself: screen 3 (1),
// lesson 1 and beat 3 (2), the time horizon (3, lesson 10's recall word for word), screen 3's takeaway against
// lesson 1's $0 (4). NYU Stern; FDIC via lesson 1; investor.gov "Stocks".
const s7: NativeTrueFalseStep = {
  type: 'trueFalse',
  // Lesson 1's last picture: Maya under the moon in the orchard. Nothing in it answers a statement.
  scene: {
    artKey: 'if1',
    frame: 'orchard-moon',
    a11y: 'Maya stands in the orchard at night and looks up at the full moon.',
  },
  statements: [
    {
      s: 'Since 1928, big US stocks lost money in about 1 of every 4 years.',
      a: true,
      explanation: `They ended lower in ${String(YEARS_LOST)} of ${String(YEARS)} years. Kept longer, they lost money less often.`,
    },
    {
      s: 'Money in an insured bank drops in dollars when stocks fall.',
      a: false,
      explanation: "Insured bank savings don't drop. But they grow slowly, and can grow slower than prices rise.",
    },
    {
      s: "Money you won't touch until you retire has a long time horizon.",
      a: true,
      explanation: 'It may stay invested for decades, so it has lots of time to climb back after a drop.',
    },
    {
      s: "Kept 20 years, any one company's stock is sure to end higher.",
      a: false,
      explanation: "No 20-year stretch of big US stocks as a group lost money. But one company's stock can still drop to $0.",
    },
  ],
};

/* ── Challenge: 3 written (a short lesson asks no mastery test); all 3 feed IF3 to IF6 warmup recall ── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation. The
// correct option is never the unique longest; the wrong ones are the slips and beliefs practice met.
const challenge: ChallengeQuestion[] = [
  {
    // Practice 1's rule on new numbers: 25% divides by the low, 80% is what is left.
    question: `Example: an investment hits ${usd(C1_HIGH)}, its high, then falls to ${usd(C1_LOW)}. What is its drawdown?`,
    options: [pct(C1_DD), pct(C1_BY_LOW), pct(C1_LEFT)],
    correct: 0,
    explanation: `It fell ${usd(C1_FALL)} from its high, and ${usd(C1_FALL)} of ${usd(C1_HIGH)} is ${pct(C1_DD)}. A drawdown is measured from the high.`,
  },
  {
    // The time horizon applied to one drop that hits two people (the old app lesson's warmup question, kept): who
    // cannot wait for it to climb back. "Both the same" is the belief that the drop alone decides.
    question: "Two people's big US stocks just dropped. One needs the money next month, one in 20 years. Who's likelier to sell while it's down?",
    options: ['The one needing it soon', 'The one with 20 years', "Both the same, it's one drop"],
    correct: 0,
    explanation: 'Money needed next month has no time to climb back, so it may be sold while down. A longer time horizon gives a drop time to climb back.',
  },
  {
    // Screen 2's rule with its real figures: both halves, so each wrong option gets one half wrong.
    question: 'Since 1928, how have big US stocks compared with US government bonds?',
    options: ['Grew more, and fell more in their worst year', 'Grew more, and fell less in their worst year', 'Grew less, and fell more in their worst year'],
    correct: 0,
    explanation: `Stocks grew about ${pct(STOCKS_GROW)} a year on average, bonds ${pct(BONDS_GROW)}. Stocks' worst year fell ${pct(STOCKS_WORST)}, bonds' ${pct(BONDS_WORST)}. What can grow more can also drop more.`,
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The real ones are NYU Stern's averages
 * and worst years since 1928 (screen 2, challenge 3) and lesson 1's floor of $0 (investor.gov "Stocks"). Every other
 * figure is a made-up example on a screen tagged "Example" (the story's pill, or a question that starts "Example:").
 */
export const figures: NativeFigures = {
  real: [
    ...[BONDS_GROW, MIX_GROW, STOCKS_GROW, BONDS_WORST, MIX_WORST, STOCKS_WORST].map((n) => ({ figure: pct(n), source: NYU_STERN })),
    { figure: '$0', source: SEC_STOCKS },
  ],
  examples: [
    ...new Set([
      ...[PAID, HIGH, LOW, FALL, P1_HIGH, P1_LOW, P1_FALL, C1_HIGH, C1_LOW, C1_FALL].map(usd),
      ...[DRAWDOWN, P1_DD, P1_BY_LOW, P1_LEFT, C1_DD, C1_BY_LOW, C1_LEFT].map(pct),
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:2',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '10ee9c16', title: 'More to Gain, More to Lose', reviewedAt: '2026-12-23' },
  num: 2,
  title: 'More to Gain, More to Lose',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  shape: 'short',
  steps: [s1, s2, s3, s4, s5, s6, s7],
  challenge,
};

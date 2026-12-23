/**
 * Investing Fundamentals lesson 16, "Understanding Market Cycles", rewritten for the phone ("Slow times on
 * Elm Street").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 15 and plain teen language; every made-up number is
 * tagged as an example (CONSTITUTION 3.1); nothing says what to do with money (3.3); no em or en dashes
 * (section 4). Build spec: scratchpad factory/if16/lesson-spec.md (2026-10-16, re-verified 2026-10-17),
 * ported from its data file factory/if16/final/lesson.mjs.
 *
 * THE NEW ANGLE. IF1 and IF4 taught that ONE company has good and bad years (Sunny Juice's rain, Moon Tees'
 * slow year), and IF5 that some drops hit nearly every company at once. Here the whole street, the economy,
 * moves together: Moon Tees now has a shop on Elm Street, its sales drop, Deon blames his shirts, and Sid
 * and Sriyan find every shop slow. The street goes quiet for months, then slowly comes back. Then the
 * lesson leaves the example street for real US dates (2007 to 2020), and for stock prices, which have their
 * own falls and climbs and do not move in step with the economy. It is the first lesson to define
 * "economy" on screen (the old IF15 used the word with a VoiceOver-only definition; the rebuilt IF15 does not use it); it names IF2's big drops as
 * bear markets with IF2's own drawdown math; it uses IF14's "buyers pay for the profit they expect later"
 * to explain why stocks can turn before the economy. New words, one per card, each shown in a picture
 * first: economy, expansion, peak, recession, trough, business cycle, bear market, bull market.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - NBER, "Business Cycle Dating": a recession "involves a significant decline in economic activity that is
 *    spread across the economy and lasts more than a few months"; "we treat the three criteria (depth,
 *    diffusion, and duration) as somewhat interchangeable", so of the February 2020 peak, "even if it proved
 *    to be quite brief, the downturn should be classified as a recession" (hence "usually for more than a
 *    few months" and screen 5's "short but huge drop", re-fetched 2026-10-17); "Expansions are the periods between a
 *    trough and a peak; recessions are the periods between a peak and a trough"; "Expansion is the normal
 *    state of the economy; most recessions are brief. However, the time that it takes for the economy to
 *    return to its previous peak level ... may be quite extended"; the committee watches income, spending,
 *    sales and production, and "nonfarm payroll employment"; it "tends to wait to identify a peak until a
 *    number of months after it has actually occurred"; "the most recent peak occurred in February 2020. The
 *    most recent trough occurred in April 2020." https://www.nber.org/research/business-cycle-dating
 *  - NBER, "US Business Cycle Expansions and Contractions" (data updated 03/14/2023): December 2007 to June
 *    2009, 18 months; the expansion that ended in February 2020, 128 months; February to April 2020, 2
 *    months; 1945 to 2020 averages, 10.3 months peak to trough and 64.2 months trough to peak.
 *    https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions
 *  - NBER, "Business Cycle Dating Committee Announcements": "December 1, 2008 Announcement of December 2007
 *    business cycle peak/beginning of last recession"; "September 20, 2010 Announcement of June 2009
 *    business cycle trough/end of last recession." (hence "named its peak and its trough only months later")
 *    https://www.nber.org/research/business-cycle-dating/business-cycle-dating-committee-announcements
 *  - BEA, "What to Know About GDP": what a country makes and sells is "an important way for Americans to
 *    gauge how their economy is doing" (the idea only: GDP is never named on screen).
 *    https://www.bea.gov/resources/learning-center/what-to-know-gdp
 *  - BLS, "How the Government Measures Unemployment": "People who are jobless, looking for a job, and
 *    available for work are unemployed". https://www.bls.gov/cps/cps_htgm.htm
 *  - BLS, Spotlight on Statistics, "The Recession of 2007-2009" (February 2012): "The unemployment rate is
 *    the number of unemployed persons as a percent of the labor force" (hence "of people working or looking
 *    for work", never "people who wanted a job": people who stopped looking are in neither count); "In
 *    December 2007, the national unemployment rate was 5.0 percent"; "In the months after the recession, the
 *    unemployment rate peaked at 10.0 percent (in October 2009)"; "Employment reached its recent low of 129
 *    million in February 2010" (hence "jobs kept falling until early 2010": the count of jobs, the lesson's one
 *    word, bottomed 8 months after the trough). https://www.bls.gov/spotlight/2012/recession/
 *  - BLS, The Economics Daily, June 9, 2014: "The economy had lost 8.7 million jobs between January 2008 and
 *    February 2010"; payroll employment in May 2014 was "exceeding its January 2008 peak".
 *    https://www.bls.gov/opub/ted/2014/ted_20140609.htm
 *  - BLS, The Economics Daily, May 13, 2020: "The unemployment rate in April 2020 increased by 10.3 percentage
 *    points to 14.7 percent", "the highest rate ... in the history of the data (available back to January
 *    1948)". https://www.bls.gov/opub/ted/2020/unemployment-rate-rises-to-record-high-14-point-7-percent-in-april-2020.htm
 *  - SEC investor.gov glossary, "Bear Market": "Generally, a bear market occurs when a broad market index falls
 *    by 20% or more over at least a two-month period."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/bear-market
 *  - SEC investor.gov glossary, "Bull Market": "Generally, a bull market occurs when there is a rise of 20% or
 *    more in a broad market index over at least a two-month period."
 *    https://www.investor.gov/introduction-investing/investing-basics/glossary/bull-market
 *  - FINRA, "Key Terms for Tough Times" (June 3, 2025): "a decline of 20 percent or more in a broad market
 *    index is said to meet the threshold of a bear market."
 *    https://www.finra.org/investors/insights/key-terms-tough-times-vocabulary-stressed-markets
 *  - Federal Reserve, Monetary Policy Report, June 2020, Part 1: equity prices rose early in 2020 "before
 *    tumbling in March, dropping as much as 34 percent from peak to trough"; "Since March, equity prices have
 *    posted sizable gains". https://www.federalreserve.gov/monetarypolicy/2020-06-mpr-part1.htm
 *  - Federal Reserve, FEDS Notes, October 14, 2020: "stock prices are forward looking and reflect expectations
 *    about profits and discount rates even as far as decades ahead."
 *    https://www.federalreserve.gov/econres/notes/feds-notes/the-stock-market-real-economy-disconnect-a-closer-look-20201014.html
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "Those who invested all of their money
 *    in the stock market at its peak in 1929 ... would wait over 20 years to see the stock market return to
 *    the same level." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *    "The same level" is the market's PRICE level, so every use says "not counting dividends": lesson 2's
 *    "none of the 79 stretches lost money" (native-lessons/if2.ts, 20 years, "counting cash paid to owners") is a TOTAL return
 *    figure (its slider asks the "WORST total return of the S&P 500" over 20 years), which counts lesson 4's
 *    dividends, so a 1929 buyer was behind on price after 20 years yet not on total return. Without the
 *    qualifier the two lessons read as a contradiction (fix round, 2026-10-17).
 *  - Recalled, not re-sourced: lesson 2's drawdown and its big drops (1931's 44%, 26 losing years; native-lessons/if2.ts), lesson
 *    6's "Sid's fund" copying the 500 big US companies (native-lessons/if6.ts), lesson 14's "Buyers pay a lot
 *    today for the profit they expect later" (native-lessons/if14.ts, screen 2's chip 3), lesson 15's Japan,
 *    34 years to its 1989 high (native-lessons/if15.ts).
 *  - Design: CESE 2017 (schema building, about four chunks, the worked example effect); IES practice guide
 *    "Organizing Instruction and Study" (Rec. 1 spacing, Rec. 2 worked examples then problems, Rec. 4
 *    concrete then abstract, Rec. 5 quizzing, Rec. 7 deep explanatory questions); Fyfe et al. 2014 on
 *    concreteness fading (scratchpad if1-prev/research.json).
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): panic selling, FOMO, "hold through the crash" and every "what
 * should you do?" question (IF19 and IF23 own behaviour; 3.3); sector rotation; mean reversion and P/E; the
 * yield curve; "leading indicator" as a word (the idea is kept: stocks can turn first); "contraction" as a
 * second word for recession; GDP on screen; correction (10%); the Fed's rate cuts; the two-quarters rule of
 * thumb; seasons as an explanation (cycles have no set length); real company names; and every unsourced
 * statistic from the old lesson.
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "economy" (never "the
 * market" for it); "recession" (never contraction); "trough" once named ("the quietest point" before);
 * "peak" once named ("the busiest point"); "stocks" or "stock prices" for the market side, "a big group of
 * stocks" in the definitions; "pieces of a fund" (lesson 6's words); "drawdown" only as lesson 2's word,
 * once; "jobs" (never employment); "climb back" (never recover).
 *
 * PORT ROUND (2026-10-17): the spec's strings are kept word for word except where the final art or an earlier
 * lesson made them untrue, each noted beside it:
 *  - beat 5's caption says "people buy again", not "shoppers come back", and its VoiceOver drops "shoppers
 *    fill the bakery window": the art's upper windows are curtained glass, so no shopper is drawn in it;
 *  - screen 7's VoiceOver says "purple bar": the strip is drawn in LessonColors.accent (purple), not green;
 *  - the "Why stocks can turn first" card recalls lesson 14's own sentence (lesson 1 said a piece is worth
 *    more after a good year, never that buyers look ahead);
 *  - challenge 4's answer says jobs took years "to fully return", screen 5's phrase;
 *  - screen 13's scene shows rows 14 to 46, as the other street question scenes, so the signs are not cut.
 *
 * FIX ROUND (2026-10-17, a learner's read of the phone build), each change noted beside its string:
 *  - the 1929 lines say "not counting dividends", so they no longer contradict lesson 2's 20-year row;
 *  - Recession says "usually for more than a few months" and the 2020 state says why 2 months still counted;
 *  - screen 5 names the late peak too, says "the economy grew again", and dates the jobs low to early 2010
 *    (the count of jobs), not October 2009 (the unemployment rate);
 *  - the BLS "in 100" figures are "of people working or looking for work", the group BLS divides by;
 *  - the two wrong-answer reasons that agreed with a wrong "No" now say what the reason got wrong;
 *  - practice 12's right option no longer repeats screen 8's card; the takeaway says "don't always";
 *  - challenge 4's "kept falling until 2020" lure, one digit from screen 5's new 2010, is a new lure.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if16-story.ts (Deon is drawn INTO every street frame at DEON_AT (33, 22),
 * if16-places.ts). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { ToggleStrip } from '../mobile-lesson/parts/toggle';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if16';
const deckId = (screen: number) => `native:investing-fundamentals:16:s${String(screen)}`;

/** '$1,000', not '$1000': the comma by hand, because Hermes may ship without full Intl. */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
/** A whole percent of `whole`, the way the lesson says it ('25%'; 150 of 450 rounds to '33%'). */
const pct = (part: number, whole: number) => `${String(Math.round((part / whole) * 100))}%`;

/*
 * THE ONE REAL THRESHOLD. A bear market is a fall of 20% or more from a high, a bull market a rise of 20% or
 * more from a low: investor.gov "Bear Market" and "Bull Market" (and FINRA, "Key Terms for Tough Times").
 */
const BEAR_LINE = 20;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Screen 7: Sid's pieces of the fund at their high, after the fall, and after the climb back. */
const SID_HIGH = 500;
const SID_LOW = 400;
const SID_BACK = 480;
const SID_FALL = SID_HIGH - SID_LOW; // 100
const SID_CLIMB = SID_BACK - SID_LOW; // 80
/*
 * The worked example is sized exactly at the line (100 of 500 and 80 of 400 are both 20%), so "That's a bear
 * market" and "That's a bull market" are true by the rule's "or more". Changing a number above changes the
 * caption's percent, and the pin's figure allowlist then names the string that moved.
 */
const SID_FALL_PCT = pct(SID_FALL, SID_HIGH); // '20%'
const SID_CLIMB_PCT = pct(SID_CLIMB, SID_LOW); // '20%'
/** Practice 11: Sriyan's pieces of another fund (lesson 6: he bought a different fund from Sid's). */
const P11_HIGH = 600;
const P11_LOW = 450;
const P11_DROP = P11_HIGH - P11_LOW; // 150
const P11_PCT = pct(P11_DROP, P11_HIGH); // '25%', the answer
const P11_WRONG_BASE = pct(P11_DROP, P11_LOW); // '33%', the slip of dividing by the low
/** Challenge 2, the same rule with no story names. */
const C2_HIGH = 1000;
const C2_LOW = 700;
const C2_DROP = C2_HIGH - C2_LOW; // 300
const C2_PCT = pct(C2_DROP, C2_HIGH); // '30%'
/** Vocab asks: a new fall and a new climb, each past the line, so the word is the idea and not the number. */
const ASK_FALL = '25%';
const ASK_CLIMB = '30%';

/*
 * THE STAGE (lesson-spec.md section 3.2). Sriyan or shopper A always stands on the LEFT at the bakery, facing
 * right; Sid or shopper B always on the RIGHT at the bike shop, facing left; Deon is frame art behind the
 * Moon Tees counter in the middle (story-motion-pin finds him in each frame by itself). Nobody ever crosses
 * the counter, so no walk passes through Deon.
 */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** Every person's top row: feet end on row 43, on the curb (row 44). */
const Y = 23;
/** Left spot, 14x21 facing right: ink x 9 to 20, the hand at column 13 (x 20) on rows 34 and 35. */
const LEFT: ScenePoint = { x: 7, y: Y };
/** Right spot, 14x21 facing left: ink x 59 to 70, the hand at column 0 (x 59) on rows 34 and 35. */
const RIGHT: ScenePoint = { x: 59, y: Y };
/*
 * A held bag rests just OUTSIDE the hand, touching it edge to edge (IF4 section 4), so no prop ever overlaps a
 * body and the motion pin needs no allowance (0 deliberate contacts).
 */
const BAG_L: ScenePoint = { x: 21, y: 33 };
const BAG_R: ScenePoint = { x: 54, y: 33 };
/** Walk-ins start just off stage; a bag starts where its hand is when the walker is off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas outdoors: the open sky over Moon Tees' one-storey roof, between its two taller neighbours. */
const ATLAS_OUT: ScenePoint = { x: 34, y: 5 };
/*
 * Hiring signs (7x5): the bakery's and the bike shop's upper windows, rows 16 to 20, and (beat 5) Moon Tees'
 * shopfront. Heads start on row 23 and bob to 22 on arrival, so 2 rows always stay clear between a sign and
 * a head (moving a sign to row 19 was a negative control the motion pin named).
 */
const HIRE_A: ScenePoint = { x: 12, y: 16 };
const HIRE_B: ScenePoint = { x: 64, y: 16 };
const HIRE_M: ScenePoint = { x: 49, y: 21 };
/** The wall calendar on Moon Tees' back wall, left of Deon. Its twin is drawn into every street frame, so
 * the actor plays on top only in beats where time passes, and never pops in or out. */
const CAL: ScenePoint = { x: 24, y: 22 };
/** A new shirt on Moon Tees' rail, and the same shirt sold onto the counter's right end (clear of Deon's
 * x 33 to 46 and of the right shopper's bag at x 54). */
const SHIRT_RAIL: ScenePoint = { x: 49, y: 28 };
const SHIRT_COUNTER: ScenePoint = { x: 48, y: 34 };

const shoppersAt = (): StoryCue[] => [still('shopper-a', LEFT), still('bag-a', BAG_L), still('shopper-b', RIGHT), still('bag-b', BAG_R)];
const signsAt = (): StoryCue[] => [still('hire-a', HIRE_A), still('hire-b', HIRE_B)];
/*
 * A bag carried on a walk rides the walk clock (its `-walk` twin has identical frames): the same start, length
 * and offset as its shopper, so the pin counts it as carried. Two walkers start 200 to 300ms apart, so their
 * arrival bobs never land together.
 */
const shopperAWalksIn = (atMs = 0, ms = 900): StoryCue[] => [
  { actor: 'shopper-a', do: 'enter', walk: true, from: { x: OFF_L, y: Y }, at: LEFT, atMs, ms },
  { actor: 'bag-a', do: 'enter', walk: true, from: { x: OFF_L + (BAG_L.x - LEFT.x), y: BAG_L.y }, at: BAG_L, atMs, ms },
];
const shopperBWalksIn = (atMs = 0, ms = 900): StoryCue[] => [
  { actor: 'shopper-b', do: 'enter', walk: true, from: { x: OFF_R, y: Y }, at: RIGHT, atMs, ms },
  { actor: 'bag-b', do: 'enter', walk: true, from: { x: OFF_R + (BAG_R.x - RIGHT.x), y: BAG_R.y }, at: BAG_R, atMs, ms },
];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story, the street, its shops and every time span in it are made up, tagged "Example story" on every
// beat (CONSTITUTION 3.1). A person with a problem (Deon blaming his shirts) comes before any word
// (concreteness fading); beat 3, one shop against the whole street, is the lesson's key turn, shown before it
// is named on screen 3. The street is the economy in small, drawn literally: shoppers spending, a workshop
// making, a counter selling, a hiring sign for jobs (NBER's own measures). No seasons: time passes by the
// calendar. The comeback is slow and partial (the bike shop stays shut): NBER "Business Cycle Dating", the
// return to the previous peak "may be quite extended". https://www.nber.org/research/business-cycle-dating
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Slow times on Elm Street',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Slow times on Elm Street',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'street-busy',
            // The one-line recall the lesson widens (IF1 "Sunny Juice sells lots of juice and earns more", IF4
            // Moon Tees): a company earns more when more people buy. The hiring signs are drawn now and named
            // in beat 3, so the picture is ahead of the words.
            caption: "Deon's Moon Tees now has a shop on Elm Street. The more people buy, the more it earns.",
            a11y: 'Elm Street at night. Shoppers with bags walk up to the bakery and the bike shop, which have hiring signs up. Deon is at the Moon Tees counter.',
            cast: [
              still('atlas', ATLAS_OUT),
              ...signsAt(),
              ...shopperAWalksIn(0),
              ...shopperBWalksIn(300),
              // Atlas hops once both shoppers have arrived (300 + 900ms), never during a walk.
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1400 },
            ],
          },
          {
            frame: 'street-slow',
            // "Thinks his shirts must be the problem": the one-company explanation lessons 1 and 4 taught, which
            // beat 3 then shows is not the whole story. The signs stay up: jobs are cut after sales fall.
            caption: 'A year later, Moon Tees sells far fewer shirts. Deon thinks his shirts must be the problem.',
            a11y: 'A calendar page flips. The street is empty and the windows are dim. Unsold shirts pile up on the Moon Tees counter. The hiring signs are still up.',
            cast: [
              still('atlas', ATLAS_OUT),
              ...signsAt(),
              still('calendar', CAL),
              { actor: 'calendar', do: 'play', at: CAL, atMs: 200 },
              // A blink at the bad news, after the page has flipped (4 frames at 150ms).
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1000 },
            ],
          },
          {
            frame: 'street-slow',
            // The turn: every shop is slow, so it is not Deon's shirts. Sid and Sriyan are the ones who go and
            // look; nobody in the story is right or wrong about money, and nobody gives advice.
            caption: 'Sid and Sriyan look around. Every shop is slow, not just Moon Tees. Hiring signs come down.',
            a11y: 'Sriyan and Sid walk up from both ends of Elm Street. The bakery and the bike shop are empty too, and their hiring signs come down.',
            cast: [
              still('atlas', ATLAS_OUT),
              ...signsAt(),
              { actor: 'sriyan', do: 'enter', walk: true, from: { x: OFF_L, y: Y }, at: LEFT, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: { x: OFF_R, y: Y }, at: RIGHT, atMs: 200, ms: 900 },
              // The signs come down after both friends have arrived (200 + 900ms), one window then the other.
              { actor: 'hire-a', do: 'exit', atMs: 1300, ms: 400 },
              { actor: 'hire-b', do: 'exit', atMs: 1500, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 2000 },
            ],
          },
          {
            frame: 'street-quiet',
            // "Closes" is ONE shop (the bike shop's boarded window), not the street: a recession is not every
            // company going broke.
            caption: 'For months, people everywhere buy less. The street gets quieter, and the bike shop closes.',
            a11y: "Calendar pages flip. Elm Street is dark and still, and the bike shop's window is boarded up. Sriyan and Sid stand on either side of Deon.",
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', LEFT),
              still('sid', RIGHT),
              still('calendar', CAL),
              { actor: 'calendar', do: 'play', at: CAL, atMs: 300, times: 2 },
            ],
          },
          {
            frame: 'street-back',
            // "Slowly" and "two years later": the climb back takes far longer than the fall felt (NBER, "may be
            // quite extended"), and the bike shop does not come back.
            // PORT ROUND: the spec's "shoppers come back" leaned on shopper silhouettes in the bakery window,
            // which the final art replaced with curtained glass (silhouettes read as tombstones). No shopper is
            // drawn in this beat, so the caption says what IS drawn: the lights back on, the unsold pile gone
            // from Deon's counter. "People buy again" answers beat 4's "people everywhere buy less", word for
            // word the measure screen 2 names (Buying). Same word count, so the 230 wpm read time is unchanged.
            caption: 'Then, slowly, people buy again. Two years later, Deon hangs a hiring sign of his own.',
            a11y: 'More calendar pages flip. Lights come on at the bakery and Moon Tees, the unsold shirts are gone, and Deon hangs a hiring sign. The bike shop stays shut.',
            cast: [
              still('atlas', ATLAS_OUT),
              still('sriyan', LEFT),
              still('sid', RIGHT),
              still('calendar', CAL),
              { actor: 'calendar', do: 'play', at: CAL, atMs: 0, times: 2 },
              { actor: 'hire-m', do: 'stamp', at: HIRE_M, atMs: 1300 },
              { actor: 'glint', do: 'play', at: { x: 55, y: 20 }, atMs: 1900 },
              // A hop when the sign goes up: the street is hiring again.
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 2100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: what an economy is ────────────────────────────────────────────────────────────── */
// The first on-screen definition of "economy" in the course (IF15's was VoiceOver only). Three parts, one per
// chip, each shown, then named, then put together on the term card. The footer says experts watch the same
// three things across a country, so the street is a real piece of the economy, not a metaphor for it.
// BEA, "What to Know About GDP" (the idea of what a country makes and sells, never the acronym):
// https://www.bea.gov/resources/learning-center/what-to-know-gdp
// NBER, "Business Cycle Dating": the committee watches spending, sales and production, and payroll jobs.
// https://www.nber.org/research/business-cycle-dating
const s2: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(2),
  label: 'Economy',
  title: 'What an economy is',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What one street is made of',
        artKey: ART,
        footer: 'Example street. Experts watch these same three things across a whole country.',
        // Labels build up in the floor lane (y 46, plain paving under the curb); "Jobs" sits in the open sky
        // between the two signs it names. Widths checked at 4x and 3x (lesson-spec.md section 4).
        states: [
          {
            chip: 'Buying',
            frame: 'street-busy',
            caption: 'People buy things here: bread at the bakery, bikes, and shirts from Moon Tees.',
            a11y: 'Two shoppers walk up Elm Street with shopping bags, one to the bakery and one to the bike shop.',
            labels: [{ id: 'buy', text: 'Buying', at: { x: 5, y: 46 }, tone: 'accent' }],
            cast: [...shopperAWalksIn(0), ...shopperBWalksIn(200)],
          },
          {
            chip: 'Making, selling',
            frame: 'street-busy',
            // The motion is what the caption says: a shirt made in the back lands on the counter to be sold.
            caption: 'Shops make things and sell them. Deon prints shirts in the back and sells them out front.',
            a11y: 'A new shirt comes off the rack in the back of Moon Tees and lands on the counter, ready to sell. The shoppers wait with their bags.',
            labels: [
              { id: 'buy', text: 'Buying', at: { x: 5, y: 46 }, tone: 'ink' },
              { id: 'make', text: 'Making, selling', at: { x: 29, y: 46 }, tone: 'accent' },
            ],
            cast: [
              ...shoppersAt(),
              { actor: 'shirt', do: 'enter', from: SHIRT_RAIL, at: SHIRT_COUNTER, ms: 600 },
              { actor: 'glint', do: 'play', at: { x: 49, y: 32 }, atMs: 700 },
            ],
          },
          {
            chip: 'Jobs',
            frame: 'street-busy',
            caption: 'Shops hire people to do the work. A hiring sign means a shop needs more workers.',
            a11y: 'Hiring signs appear in the bakery window and the bike shop window.',
            labels: [
              { id: 'buy', text: 'Buying', at: { x: 5, y: 46 }, tone: 'ink' },
              { id: 'make', text: 'Making, selling', at: { x: 29, y: 46 }, tone: 'ink' },
              { id: 'jobs', text: 'Jobs', at: { x: 33, y: 8 }, tone: 'accent' },
            ],
            cast: [
              ...shoppersAt(),
              still('shirt', SHIRT_COUNTER),
              { actor: 'hire-a', do: 'stamp', at: HIRE_A, atMs: 0 },
              { actor: 'hire-b', do: 'stamp', at: HIRE_B, atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Economy',
      plain: 'Everything people and companies in a country make, sell and buy, plus all the jobs that go with it.',
      scene: { archetype: 'crowd', accent: 'green', explain: 'Elm Street is one tiny piece of the US economy.', story: { artKey: ART, still: 'econ' } },
    },
  ],
};

/* ── Screen 3: expansion, then the peak and a recession, then the trough ─────────────────────── */
// Each phase is its own street picture first, then its name (the old lesson put four words in one sentence).
// The peak is named at the turn into the recession, because it is the turn nobody can see while it happens
// (screen 6). NBER, "Business Cycle Dating": "Expansions are the periods between a trough and a peak;
// recessions are the periods between a peak and a trough"; a recession is "spread across the economy and
// lasts more than a few months"; "Expansion is the normal state of the economy" (hence "Most of the time").
// https://www.nber.org/research/business-cycle-dating
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Ups and downs',
  title: 'Growing, then shrinking',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Elm Street over the years',
        artKey: ART,
        footer: "Example street. Experts use these names for the economy's ups and downs.",
        states: [
          {
            chip: 'Expansion',
            frame: 'street-busy',
            caption: 'More buying, selling and hiring everywhere is an expansion. Most of the time, the economy is in one.',
            a11y: 'Elm Street busy and lit. Shoppers with bags walk up to the bakery and the bike shop, and both have hiring signs up. Atlas hops.',
            labels: [{ id: 'phase', text: 'Expansion', at: { x: 25, y: 46 }, tone: 'accent' }],
            cast: [still('atlas', ATLAS_OUT), ...signsAt(), ...shopperAWalksIn(0), ...shopperBWalksIn(200), { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 1200 }],
          },
          {
            chip: 'Recession',
            frame: 'street-slow',
            // Amber (warn), never red: a recession is part of the cycle, not an alarm.
            caption: 'After the peak, the busiest point, people everywhere buy less. Shops sell less and cut jobs: a recession.',
            a11y: 'The shoppers are gone and the windows dim. Unsold shirts pile up at Moon Tees, and both hiring signs come down. Atlas blinks.',
            labels: [{ id: 'phase', text: 'Recession', at: { x: 25, y: 46 }, tone: 'warn' }],
            cast: [
              still('atlas', ATLAS_OUT),
              ...signsAt(),
              { actor: 'hire-a', do: 'exit', atMs: 200, ms: 400 },
              { actor: 'hire-b', do: 'exit', atMs: 400, ms: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 900 },
            ],
          },
          {
            chip: 'Trough',
            frame: 'street-quiet',
            // ONE shopper, walking slowly (1400ms, not 900): the climb back starts small.
            caption: 'The quietest point is the trough. After it, buying and hiring slowly start to grow again.',
            a11y: 'Elm Street at its darkest, the bike shop boarded up. Then one shopper walks slowly up to the bakery with a bag.',
            labels: [{ id: 'phase', text: 'Trough', at: { x: 29, y: 46 }, tone: 'ink' }],
            cast: [still('atlas', ATLAS_OUT), ...shopperAWalksIn(600, 1400), { actor: 'atlas', do: 'play', at: ATLAS_OUT, atMs: 2100 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Recession',
      // NBER: "a significant decline in economic activity that is spread across the economy and lasts more than
      // a few months". https://www.nber.org/research/business-cycle-dating
      // "Usually": NBER treats depth, spread and length as "somewhat interchangeable", and screen 5 shows the
      // 2-month 2020 recession, so a flat "for more than a few months" would be broken two screens later.
      // Word for word the vocab definition (screen 9).
      plain: 'When the whole economy shrinks a lot, usually for more than a few months. People buy less, and jobs are lost.',
      scene: { archetype: 'swing', accent: 'green', explain: "One shop's slow month is not a recession. It has to be spread across the economy.", story: { artKey: ART, still: 'recession' } },
    },
    {
      kind: 'idea',
      title: 'A real US recession',
      // BLS Spotlight 2012: 5.0% in December 2007 ("late 2007"); "peaked at 10.0 percent (in October 2009)",
      // AFTER the June 2009 trough, so this says "by late 2009", never "at its worst", and never contradicts
      // screen 5. "Of people working or looking for work": the rate is "unemployed persons as a percent of the
      // labor force"; "people who wanted a job" (the old wording) also takes in people who stopped looking,
      // whom BLS counts in neither number. https://www.bls.gov/spotlight/2012/recession/
      // The VoiceOver line keeps it from reading as "everyone lost their job" (screen 13, statement 2).
      body: 'Of people working or looking for work, 5 in 100 had no job in late 2007. By late 2009, 10.',
      scene: { archetype: 'scale', accent: 'green', explain: 'Even then, about 9 in 10 of them had a job.', story: { artKey: ART, still: 'ten-workers' } },
    },
  ],
};

/* ── Screen 4: quick check, one shop or the whole economy ────────────────────────────────────── */
// A deep explanatory question (IES Rec. 7) on the lesson's central distinction. Wrong options are real beliefs:
// any shop selling less is a recession; recessions skip small shops. Three options, so the question fits under
// its full-size picture on an iPhone 17 (owner, 2026-10-18: "rather keep pics"). NBER: "Because a
// recession must influence the economy broadly and not be confined to one sector, the committee emphasizes
// economy-wide measures." https://www.nber.org/research/business-cycle-dating
const s4: NativeChoiceStep = {
  type: 'microCheck',
  // About the country, not Elm Street: one street cannot settle what the whole economy is doing.
  question: 'Moon Tees has a slow month. Every other shop in the country is busy and hiring. Is the economy in a recession?',
  options: ['No, it must hit the whole economy', 'Yes, any shop selling less means a recession', 'No, recessions skip small shops'],
  correct: 0,
  explanationCorrect: 'Right. Only one shop is slow. A recession is when buying, selling and jobs shrink across the whole economy, for months.',
  // Ties back to lesson 1: one company's bad year is not the economy's. Shared by both wrong options, so it
  // names what each got wrong without agreeing with a wrong "No": "it hits small shops too" answers "skip small
  // shops" (the story's small bike shop closed), and the first sentence answers the "Yes" option.
  explanationWrong: "Only Moon Tees is slow, like Sunny Juice's rainy year in lesson 1. A recession is spread across the whole economy, and it hits small shops too.",
  explainWhenRight: true,
  // The question's own words, drawn: the bakery and the bike shop busy and hiring, Moon Tees alone gone quiet.
  // No label: "Recession" or "Expansion" on the picture would answer it. Band rows 14 to 46 so the signs show.
  scene: {
    artKey: ART,
    frame: 'street-mixed',
    band: [14, 46],
    a11y: 'Elm Street at night: the bakery and the bike shop are busy, with shoppers and hiring signs, while Moon Tees sits quiet.',
    cast: [...signsAt(), ...shoppersAt()],
  },
};

/* ── Screen 5: a real cycle, 2007 to 2020 ────────────────────────────────────────────────────── */
// From the example street to real dates (concreteness fading, second step), drawn as lengths the eye can
// compare: 18 against 128 against 2 months, so "cycles are regular" breaks on sight, and the jobs star breaks
// "the bottom is the end of the pain". Sources:
// NBER, "US Business Cycle Expansions and Contractions" (data updated 03/14/2023): December 2007 to June
// 2009, 18 months; June 2009 to February 2020, 128 months; February to April 2020, 2 months.
// https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions
// NBER announcements: "December 1, 2008 Announcement of December 2007 business cycle peak" and "September
// 20, 2010 Announcement of June 2009 business cycle trough" ("experts named its peak and its trough only
// months later", the evidence screen 6 uses: it asks about a peak, so both turns are named here).
// https://www.nber.org/research/business-cycle-dating/business-cycle-dating-committee-announcements
// BLS Spotlight 2012: "Employment reached its recent low of 129 million in February 2010", 8 months after the
// June 2009 trough (the 10.0% unemployment RATE peak of October 2009 is a different measure, so "the worst
// month for jobs came 4 months later" was dropped). https://www.bls.gov/spotlight/2012/recession/
// BLS TED, June 9, 2014: "lost 8.7 million jobs between January 2008 and February 2010"; payroll jobs in May
// 2014 were "exceeding its January 2008 peak". https://www.bls.gov/opub/ted/2014/ted_20140609.htm
/** The NBER lengths, in months, and May 2014 (jobs back), 59 months after the June 2009 trough. */
const R1_MONTHS = 18;
const X_MONTHS = 128;
const R2_MONTHS = 2;
const JOBS_BACK_MONTHS = 59;
/*
 * The chalk timeline, to scale: the expansion bar (bar-x) is 59 px for 128 months, 0.461 px a month. So the
 * 18-month recession is 8 px (bar-r1) and the 2-month one rounds up to 1 px (bar-r2); recessions hang BELOW
 * the chalk line (row 33) in amber, the expansion stands ABOVE it in green. The ticks the art draws on the
 * line (x 6, 14 and 73) are December 2007, June 2009 and February 2020.
 */
const X_PX = 59;
const PX_A_MONTH = X_PX / X_MONTHS;
const XP: ScenePoint = { x: 14, y: 27 };
const R1: ScenePoint = { x: XP.x - Math.round(R1_MONTHS * PX_A_MONTH), y: 34 }; // x 6
const R2: ScenePoint = { x: XP.x + X_PX, y: 34 }; // x 73: it starts where the expansion ends
/** The 3x3 star, centred on May 2014 (x 41, 27 px along: not even halfway), just under the line. */
const STAR: ScenePoint = { x: XP.x + Math.round(JOBS_BACK_MONTHS * PX_A_MONTH) - 1, y: 35 };
const months = (n: number) => `${String(n)} months`;
/*
 * Labels sit beside what they name, checked at 4x and 3x: "18 months" under its amber bar, "128 months" above
 * the green one, "Jobs back" beside the star. The 2020 state drops the star, so "2 months" can sit below the
 * sliver without reading as the star's label.
 */
const R1_LABEL = (tone: StoryLabel['tone']): StoryLabel => ({ id: 'r1', text: months(R1_MONTHS), at: { x: 5, y: 41 }, tone });
const X_LABEL = (tone: StoryLabel['tone']): StoryLabel => ({ id: 'x', text: months(X_MONTHS), at: { x: 14, y: 17 }, tone });
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'A real cycle',
  title: 'How long each part lasts',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The US since 2007',
        artKey: ART,
        footer: 'Real dates. Sources: NBER, which dates US recessions, and the Bureau of Labor Statistics.',
        states: [
          {
            chip: '2007 to 2009',
            frame: 'board-timeline',
            // Both turns named late (NBER announcements, December 2008 and September 2010), so screen 6's
            // question about a PEAK is taught here, not guessed by analogy from the trough.
            caption: 'A recession ran from December 2007 to June 2009. Experts named its peak and its trough only months later.',
            a11y: 'On the chalkboard timeline, a short amber bar grows below the chalk line: the recession, 18 months long. Atlas floats over it.',
            labels: [R1_LABEL('warn')],
            // The bars fill left to right (time passing), never a price, and never overshoot (AGENTS.md).
            cast: [still('atlas', { x: 6, y: 5 }), { actor: 'bar-r1', do: 'play', at: R1, atMs: 0 }],
          },
          {
            chip: '2009 to 2020',
            frame: 'board-timeline',
            // "The economy grew again", not "Growth returned": in lessons 1 to 15 "growth" meant money or
            // stocks growing. "Kept falling until early 2010": the count of jobs bottomed in February 2010
            // (BLS Spotlight 2012). "Fully return": jobs passed their January 2008 high in May 2014 (BLS TED
            // 2014), challenge 4's own phrase.
            caption: 'The economy grew again, but jobs kept falling until early 2010 and took until 2014 to fully return.',
            a11y: 'A long green bar grows above the line: 128 months of growth. A gold star on the line marks 2014, when jobs got back, not even halfway along.',
            labels: [R1_LABEL('ink'), X_LABEL('accent'), { id: 'back', text: 'Jobs back', at: { x: 44, y: 35 }, tone: 'ink' }],
            cast: [
              { actor: 'atlas', do: 'slide', at: { x: 60, y: 5 }, ms: 800 },
              still('bar-r1', R1),
              { actor: 'bar-x', do: 'play', at: XP, atMs: 300 },
              { actor: 'star', do: 'stamp', at: STAR, atMs: 1400 },
            ],
          },
          {
            chip: '2020',
            frame: 'board-timeline',
            // "Have no set length", not "no two last the same": NBER lists two 8-month recessions (August 1957
            // to April 1958, March to November 2001). "Short but huge drop still counted": the Recession card
            // says "usually for more than a few months", and NBER counted 2020 "even if it proved to be quite
            // brief", treating depth, spread and length as "somewhat interchangeable" ("Business Cycle Dating").
            caption: 'In 2020, a short but huge drop still counted as a recession. Recessions and expansions have no set length.',
            a11y: 'A thin amber sliver appears below the line at the far right: the 2020 recession, 2 months long. Atlas floats over it.',
            labels: [R1_LABEL('ink'), X_LABEL('ink'), { id: 'r2', text: months(R2_MONTHS), at: { x: 44, y: 41 }, tone: 'warn' }],
            cast: [
              { actor: 'atlas', do: 'slide', at: { x: 62, y: 5 }, ms: 800 },
              still('bar-r1', R1),
              still('bar-x', XP),
              { actor: 'bar-r2', do: 'stamp', at: R2, atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Business cycle',
      // The cycle-line still draws every part a different length, and the second low no higher than the first:
      // the old keepsake's "each cycle ends higher" was never sourced.
      plain: "The economy's pattern of expansion, peak, recession and trough, again and again. No set length.",
      scene: { archetype: 'cycle', accent: 'green', explain: 'Nobody knows how long the next part will last.', story: { artKey: ART, still: 'cycle-line' } },
    },
    {
      kind: 'idea',
      title: 'Short recessions, long expansions',
      // NBER table, 1945 to 2020: 10.3 months peak to trough, 64.2 months trough to peak (about 5 years). The
      // averages come after the real cases, and VoiceOver says they hide big differences.
      body: 'Since 1945, US recessions averaged about 10 months, and expansions about 5 years.',
      scene: { archetype: 'patience', accent: 'green', explain: 'Averages hide big differences: 2 months in 2020, 18 months from 2007 to 2009.', story: { artKey: ART, still: 'averages' } },
    },
  ],
};

/* ── Screen 6: quick check, the top is only known later ──────────────────────────────────────── */
// Applies screen 5's "experts named its peak and its trough only months later" to a new case. It recalls lessons 8 and 11 (market timing)
// without re-teaching them, and asks no "what should you do". NBER: the committee "tends to wait to identify a
// peak until a number of months after it has actually occurred." https://www.nber.org/research/business-cycle-dating
const s6: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:": the 4 years are made up. About the country, not one street.
  question: 'Example: across the country, shops have been busy and hiring for 4 years. Can anyone know today that this month is the peak?',
  // "Every expansion lasts 4 years" is the regular-cycle belief; "announce it that day" the announced-top one.
  // Three options, so the question fits under its full-size picture (owner, 2026-10-18: "rather keep pics").
  options: ["No, it's only clear months later", 'Yes, every expansion lasts 4 years', 'Yes, experts announce it that day'],
  correct: 0,
  explanationCorrect: 'Right. Expansions have no set length, and even the experts name a peak months after it happens.',
  explanationWrong: 'Nobody can know yet. Expansions have no set length, and experts named the June 2009 trough only in 2010.',
  explainWhenRight: true,
  // Four good years, in the picture. No label, no pixel Atlas.
  scene: {
    artKey: ART,
    frame: 'street-busy',
    band: [14, 46],
    a11y: 'Elm Street busy and lit, with shoppers at the doors and hiring signs in the windows.',
    cast: [...signsAt(), ...shoppersAt()],
  },
};

/* ── Screen 7: stock prices have their own falls and climbs ──────────────────────────────────── */
// The first screen about prices only, and its title says so. Worked example, then fade (CESE; IES Rec. 2):
// $100 of $500 is 20%, in lesson 2's own word (drawdown); practice 11 changes the numbers. The bull state
// shows the asymmetry without a sermon: up 20% of the low is still below the high.
// investor.gov "Bear Market" (20% or more fall) and "Bull Market" (20% or more rise), FINRA "Key Terms for
// Tough Times". https://www.investor.gov/introduction-investing/investing-basics/glossary/bear-market
// https://www.investor.gov/introduction-investing/investing-basics/glossary/bull-market
// https://www.finra.org/investors/insights/key-terms-tough-times-vocabulary-stressed-markets
/*
 * ONE bar, the toggle's strip: a single tile (Sid's fund pieces) at $20 a pixel, standing on the board's chalk
 * line (row 46). It tweens monotonically from where it is, never from zero (StripLayer, AGENTS.md), so the
 * learner watches the SAME worth fall and climb. ghostUp keeps a dashed outline at the high. The worth is the
 * FIRST label in each state, the one the pin holds in proportion to the tile; "High" comes second.
 * Pixel Atlas stays still here: any cue it played would hold the tile back until it ended (toggleTimes: the
 * strip waits for every arrival), and the fall is what the learner must see first.
 */
const USD_A_PX = 20;
const px = (usdWorth: number) => usdWorth / USD_A_PX;
const BAR: ToggleStrip = { at: { x: 42, y: 46 }, count: 1, mine: 0, tileW: 10, gap: 0, restH: px(SID_HIGH) };
const HIGH_LABEL: StoryLabel = { id: 'high', text: `High: ${usd(SID_HIGH)}`, at: { x: 6, y: 17 }, tone: 'ink' };
/** Atlas floats over the bar, clear of the tile at its highest (row 21) and of every label. */
const ATLAS_BARS: ScenePoint = { x: 42, y: 5 };
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Stock prices',
  title: 'Stocks have their own ups and downs',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Falls and climbs',
        artKey: ART,
        footer: 'Example numbers. The rule for both names comes from the SEC (investor.gov).',
        strip: BAR,
        states: [
          {
            chip: 'At the high',
            frame: 'board-bars',
            // Lesson 6: Sid's fund copies the S&P 500, "Lesson 5's group of 500 big US companies". Sriyan's is a
            // different fund (practice 11). If lesson 6 swaps who owns which, swap the names here and there.
            caption: "Sid owns pieces of a fund that holds 500 big US companies. Here, they're worth the most so far.",
            // PORT ROUND: "purple", not the spec's "green": the strip is drawn in LessonColors.accent (#BA66EA).
            a11y: "On the chalkboard, one tall purple bar: what Sid's pieces of the fund are worth at their highest, 500 dollars. Atlas floats above it.",
            strip: { h: px(SID_HIGH) },
            labels: [{ id: 'now', text: usd(SID_HIGH), at: { x: 54, y: 21 }, tone: 'accent' }],
            cast: [still('atlas', ATLAS_BARS)],
          },
          {
            chip: `Down ${SID_FALL_PCT}`,
            frame: 'board-bars',
            // "Like lesson 2's big drops": IF2 showed big US stocks' worst year (1931, 44%) and their 26 losing
            // years since 1928 (native-lessons/if2.ts); the raw lesson called its big drops bear markets.
            caption: `They fall ${usd(SID_FALL)}, a ${SID_FALL_PCT} drawdown from the high. That's a bear market, like lesson 2's big drops.`,
            a11y: 'The purple bar shrinks to 400 dollars. A dashed outline stays where the top was, at the 500 dollar high.',
            strip: { h: px(SID_LOW), ghostUp: px(SID_HIGH) },
            labels: [{ id: 'now', text: usd(SID_LOW), at: { x: 54, y: 26 }, tone: 'warn' }, HIGH_LABEL],
            cast: [still('atlas', ATLAS_BARS)],
          },
          {
            chip: `Up ${SID_CLIMB_PCT}`,
            frame: 'board-bars',
            // investor.gov makes a 20% rise from a low a bull market even below the old high; some writers want
            // a new high, and the lesson follows the SEC's wording.
            caption: `Later they climb ${usd(SID_CLIMB)}, or ${SID_CLIMB_PCT} of their low. That's a bull market, though they're still below the high.`,
            a11y: 'The purple bar grows back to 480 dollars, still a little under the dashed outline of the 500 dollar high.',
            strip: { h: px(SID_BACK), ghostUp: px(SID_HIGH) },
            labels: [{ id: 'now', text: usd(SID_BACK), at: { x: 54, y: 22 }, tone: 'accent' }, HIGH_LABEL],
            cast: [still('atlas', ATLAS_BARS)],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Bear market',
      // "Not companies closing": the bear-market-means-bankruptcies belief, tested in practice 11 and
      // challenge 2. Word for word the vocab definition, so the learner meets one meaning.
      plain: `When a big group of stocks falls ${String(BEAR_LINE)}% or more from its recent high. It's about prices, not companies closing.`,
      scene: { archetype: 'swing', accent: 'green', explain: "Lesson 2's big drops in big US stocks were bear markets.", story: { artKey: ART, still: 'bear' } },
    },
    {
      kind: 'term',
      term: 'Bull market',
      plain: `When a big group of stocks rises ${String(BEAR_LINE)}% or more from a recent low.`,
      scene: { archetype: 'growth', accent: 'green', explain: 'A rise is measured from the low, so climbing back that much does not undo the whole fall.', story: { artKey: ART, still: 'bull' } },
    },
  ],
};

/* ── Screen 8: stocks and the economy, out of step ───────────────────────────────────────────── */
// One real, dated case where the learner SEES stocks turn before the economy, then the reason (lessons 1 and
// 14: what buyers expect a company to earn, now for the whole market), then the balance line: climbing back
// has no set time. Every "climbed back" line is paired with "The past is not a promise." Arrows show
// direction only: no heights, no prices (the footer says so). Sources:
// Federal Reserve, Monetary Policy Report, June 2020, Part 1: stocks rose early in 2020 "before tumbling in
// March, dropping as much as 34 percent from peak to trough"; "Since March, equity prices have posted
// sizable gains". https://www.federalreserve.gov/monetarypolicy/2020-06-mpr-part1.htm
// NBER: "the most recent peak occurred in February 2020. The most recent trough occurred in April 2020."
// https://www.nber.org/research/business-cycle-dating
// BLS TED, May 13, 2020: April 2020's 14.7% was the highest "in the history of the data (available back to
// January 1948)", hence "on record", not "since 1948".
// https://www.bls.gov/opub/ted/2020/unemployment-rate-rises-to-record-high-14-point-7-percent-in-april-2020.htm
const AS: ScenePoint = { x: 16, y: 22 };
const AE: ScenePoint = { x: 57, y: 22 };
const TOP_S: ScenePoint = { x: 16, y: 17 };
const TOP_E: ScenePoint = { x: 57, y: 17 };
/** The column names: labels, not chalk, so they stay crisp. Under each column's arrow, clear of it. */
const COLS: StoryLabel[] = [
  { id: 's', text: 'Stocks', at: { x: 9, y: 40 }, tone: 'ink' },
  { id: 'e', text: 'Economy', at: { x: 46, y: 40 }, tone: 'ink' },
];
const ATLAS_MID: ScenePoint = { x: 34, y: 5 };
const ATLAS_STOCKS: ScenePoint = { x: 13, y: 5 };
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'Out of step',
  title: 'Stocks and the economy, out of step',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Spring 2020',
        artKey: ART,
        footer: 'Sources: Federal Reserve, NBER, Bureau of Labor Statistics. Arrows show only which way.',
        states: [
          {
            chip: 'Feb 2020',
            frame: 'board-two',
            // "Then COVID hit": the pandemic needs no lesson, and the next chip says what it did to stocks and the
            // economy. It leans on no earlier lesson (lesson 5's real year is 2022, not 2020).
            caption: 'In February 2020, the US economy was at a peak and US stocks were at a high. Then COVID hit.',
            a11y: 'The chalkboard is split in two, Stocks on the left and Economy on the right. A small gold flag on a chalk hilltop appears high on each side.',
            labels: COLS,
            cast: [still('atlas', ATLAS_MID), { actor: 'top-s', do: 'stamp', at: TOP_S, atMs: 300 }, { actor: 'top-e', do: 'stamp', at: TOP_E, atMs: 450 }],
          },
          {
            chip: 'March 2020',
            frame: 'board-two',
            // 34%: Federal Reserve MPR June 2020, peak to trough. Amber arrows, never red.
            caption: 'In March, US stocks fell as much as 34%. Shops closed, and the economy shrank fast.',
            a11y: 'Amber down arrows drop in on both sides: stocks falling, and the economy shrinking.',
            labels: COLS,
            cast: [
              still('atlas', ATLAS_MID),
              // Each arrow fades in while moving 3 px down: direction, not size.
              { actor: 'arrow-s', do: 'enter', from: { x: AS.x, y: AS.y - 3 }, at: AS, atMs: 300 },
              { actor: 'arrow-e', do: 'enter', from: { x: AE.x, y: AE.y - 3 }, at: AE, atMs: 500 },
            ],
          },
          {
            chip: 'April 2020',
            frame: 'board-two',
            // "Climbing" (MPR: sizable gains since March) while April is the NBER trough and BLS's worst month.
            caption: "By April, stocks were climbing. Yet April was the economy's trough, the worst month for jobs on record.",
            a11y: 'The stocks arrow turns into a green up arrow while the economy arrow still points down. Atlas floats over the stocks side and blinks.',
            labels: COLS,
            cast: [
              { actor: 'atlas', do: 'slide', at: ATLAS_STOCKS, ms: 700 },
              still('arrow-s', AS),
              { actor: 'arrow-s', do: 'ghost', ghostSprite: 'arrow-s-up', atMs: 300 },
              still('arrow-e', AE),
              { actor: 'atlas', do: 'play', at: ATLAS_STOCKS, atMs: 900 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Why stocks can turn first',
      // Federal Reserve FEDS Notes, October 14, 2020: "stock prices are forward looking and reflect expectations
      // about profits ... even as far as decades ahead."
      // https://www.federalreserve.gov/econres/notes/feds-notes/the-stock-market-real-economy-disconnect-a-closer-look-20201014.html
      body: 'Stock prices depend on what buyers expect companies to earn later, even years from now.',
      // PORT ROUND: lesson 14's own sentence (native-lessons/if14.ts, its "Why pay more?" chip), not the spec's "Lesson 1:
      // people pay more ... when they expect it to earn more": lesson 1 never said "expect".
      scene: { archetype: 'target', accent: 'green', explain: 'Lesson 14: buyers pay a lot today for the profit they expect later.', story: { artKey: ART, still: 'look-ahead' } },
    },
    {
      kind: 'idea',
      title: 'No set time to climb back',
      // SEC, "Saving and Investing": those who invested at the 1929 peak "would wait over 20 years to see the
      // stock market return to the same level." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
      // "Not counting dividends": the SEC's "same level" is the price level, and lesson 2's 20-year row counts
      // dividends (SOURCES above), so without it the two lessons contradict each other. The qualifier fills the
      // 90-char body, so "The past is not a promise." moves to the line read with the picture, after the
      // lesson 15 recall. VoiceOver recalls lesson 15's Japan (native-lessons/if15.ts), not re-sourced.
      body: 'Not counting dividends, US stocks took over 20 years to climb back to their 1929 high.',
      scene: { archetype: 'patience', accent: 'green', explain: "Lesson 15: Japan's stocks took 34 years to get back to their 1989 high. The past is not a promise.", story: { artKey: ART, still: 'long-climb' } },
    },
    {
      kind: 'takeaway',
      // The lesson's two ideas in one sentence: the cycle has no schedule (screens 3 and 5), and stocks are a
      // different line from the economy (screens 7 and 8). "Don't always", not "don't move in step": screen 8's
      // February and March 2020 show both at a high, then both falling.
      body: "The economy grows and shrinks on no set schedule. Stocks don't always move with it.",
      scene: { archetype: 'cycle', accent: 'green', story: { artKey: ART, still: 'elm-again' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// With 4 terms VocabConversation asks all four, in the order Business cycle, Bull market, Recession, Bear
// market, each with all four terms as options. Retrieval, not first contact: every word was shown in a picture
// and named in Learn. Recession's, Bear market's and Bull market's definitions are word for word the Learn
// cards; Business cycle's says the four phases in plain words, because "recession" is a term word and may not
// appear in another term's definition. Each `ask` is a new situation (a whole country, a fund's fall, a climb
// after a big drop) with no term word in it, so the quiz tests the idea, not a keyword match.
// Economy is not a vocab term: Recession's definition needs the word, and every screen after 2 uses it.
// Sources: NBER "Business Cycle Dating" and its expansions and contractions table; investor.gov "Bear Market"
// and "Bull Market" (URLs above).
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Recession',
      definition: 'When the whole economy shrinks a lot, usually for more than a few months. People buy less, and jobs are lost.',
      // NBER table: December 2007 to June 2009, 18 months. Real, so no "Example:".
      example: `The US had one from December 2007 to June 2009. It lasted ${months(R1_MONTHS)}.`,
      sentence: 'Buying, selling and jobs shrink across the whole economy, for months.',
      ask: 'Which word fits? Across a whole country, people buy less for many months, shops sell less, and many workers lose jobs.',
    },
    {
      term: 'Business cycle',
      definition: "The economy's pattern of growing, hitting a high, shrinking, and hitting a low, again and again. No set length.",
      example: 'Example: Elm Street was busy, slowed down, hit its quietest point, then slowly got busy again.',
      sentence: 'No part has a set length, and the turns are only named later.',
      ask: 'Which word fits? A country grows for years, shrinks for months, hits a low point, then grows again, over and over.',
    },
    {
      term: 'Bear market',
      definition: `When a big group of stocks falls ${String(BEAR_LINE)}% or more from its recent high. It's about prices, not companies closing.`,
      example: `Example: Sid's pieces of the fund fell from ${usd(SID_HIGH)} to ${usd(SID_LOW)}, a ${SID_FALL_PCT} drop from their high.`,
      sentence: "Lesson 2's big drops in big US stocks were bear markets.",
      // "Example:" tags the made-up 25%. A fund "holding a big group of stocks", the definition's own group.
      ask: `Which word fits? Example: a fund holding a big group of stocks drops ${ASK_FALL} from its high.`,
    },
    {
      term: 'Bull market',
      definition: `When a big group of stocks rises ${String(BEAR_LINE)}% or more from a recent low.`,
      example: `Example: from their ${usd(SID_LOW)} low, Sid's pieces of the fund climbed to ${usd(SID_BACK)}, up ${SID_CLIMB_PCT}.`,
      sentence: 'A rise is measured from the low, so it can still be below the old high.',
      ask: `Which word fits? Example: after a big drop, a big group of stocks climbs ${ASK_CLIMB} from its low.`,
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too.

// Screen 10. Apply the loop to a new situation: the trough is a point, not a stretch, and growth after it is an
// expansion. "Trough" is the lure; "Peak" catches anyone who thinks a peak is seen in the moment. All
// four answers are 14 characters or less, so they draw as a 2x2 grid under the full-size picture.
// NBER: expansions run from a trough to a peak. https://www.nber.org/research/business-cycle-dating
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: 'An economy hit its trough a year ago. Since then, people buy more and companies hire again. Which part of the cycle is this?',
  options: ['Expansion', 'Recession', 'Trough', 'Peak'],
  correct: 0,
  explanation: 'After the trough, buying and hiring grow again. That is an expansion. The trough is only the lowest point, and a peak is only known later.',
  explainWhenRight: true,
  // The question's "since then": the lights back on, a shopper with a bag, hiring signs at the bakery and in
  // Moon Tees, while the bike shop stays boarded. No label (it would name the phase), no pixel Atlas.
  scene: {
    artKey: ART,
    frame: 'street-back',
    band: [14, 46],
    a11y: 'Elm Street with its lights back on: a shopper with a bag at the bakery, and hiring signs in the bakery and in Moon Tees.',
    cast: [still('hire-a', HIRE_A), still('hire-m', HIRE_M), still('shopper-a', LEFT), still('bag-a', BAG_L)],
  },
};

// Screen 11. Screen 7's worked example faded into a problem (CESE; IES Rec. 2), on lesson 2's drawdown math,
// with new numbers so $100 of $500 cannot be copied. Each wrong option is a real slip: 33% divides by the low;
// "a bull market" swaps the two words. The bear-market-means-bankruptcies belief lives in the explanation's
// last line and in challenge 2; its option was cut so the question fits under its full-size picture (owner,
// 2026-10-18: "rather keep pics"). The correct option is never the unique longest. investor.gov "Bear Market".
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sriyan's pieces of a fund fall from their ${usd(P11_HIGH)} high to ${usd(P11_LOW)}. How big a drop is that, and what's it called?`,
  options: [`${P11_PCT}, a bear market`, `${P11_WRONG_BASE}, a bear market`, `${P11_PCT}, a bull market`],
  correct: 0,
  explanation: `It fell ${usd(P11_DROP)}, and ${usd(P11_DROP)} out of ${usd(P11_HIGH)} is ${P11_PCT}. That's ${String(BEAR_LINE)}% or more from a high: a bear market. It's about prices, not companies closing.`,
  explainWhenRight: true,
  // One bar at $25 a pixel (drop-q, 10x24): 18 px of bar ($450) under a 6 px dashed cap (the $150 lost),
  // standing on the board's chalk line, drawn in the strip's colour the way StripLayer dashes its outline.
  // No labels: the drop is drawn, its size is the question.
  scene: {
    artKey: ART,
    frame: 'board-bars',
    a11y: 'The chalkboard with one bar that has fallen from its high. A dashed outline shows where its top used to be.',
    cast: [still('drop-q', { x: 42, y: 22 })],
  },
};

// Screen 12. A deep explanatory question (IES Rec. 7), the lesson's hardest idea in a new country. The correct
// option says the idea in other words than screen 8's card ("think profits will grow again", with lesson 13's
// word for what a company earns, against the card's "expect companies to earn ... later"; the old option shared
// five of its six content words with the card, in order), and ties in length with option 3 (36 chars, "right
// now" against "again") with option 2 at 31, so it can be matched neither by keyword nor by length. Three
// options, so the question fits under its full-size picture (owner, 2026-10-18: "rather keep pics"). The
// explanation says "up or down", so challenge 3 (the rule in reverse) tests nothing untaught. Federal Reserve
// FEDS Note, October 14, 2020 (URL above).
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: "A country's economy is still shrinking, but its stock prices start to climb. What's the most likely reason?",
  options: ['Buyers think profits will grow again', 'Prices always match the economy', 'Companies are earning more right now'],
  correct: 0,
  explanation: 'Stock prices depend on what buyers expect companies to earn later, even years ahead. So they can turn up or down before the economy does.',
  explainWhenRight: true,
  // Screen 8's April 2020, drawn as the question's situation: an up arrow under Stocks, a down arrow under
  // Economy. The column names move up 4 rows to stay inside the question band (rows 18 to 50).
  scene: {
    artKey: ART,
    frame: 'board-two',
    a11y: 'The chalkboard split in two: a green up arrow under Stocks and an amber down arrow under Economy.',
    cast: [still('arrow-s-up', AS), still('arrow-e', AE)],
    labels: [
      { id: 's', text: 'Stocks', at: { x: 11, y: 36 }, tone: 'ink' },
      { id: 'e', text: 'Economy', at: { x: 48, y: 36 }, tone: 'ink' },
    ],
  },
};

// Screen 13. Whole-lesson retrieval, 2 true and 2 false (pinned), every statement with its reason, from
// screens 8, 3, 8 and 5. Sources: Federal Reserve MPR June 2020 and NBER (1); BLS Spotlight 2012 (2); SEC
// "Saving and Investing" (3); NBER table (4). URLs above.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: Elm Street lit again, so the recap is the story's last image. Band rows 14 to 46, as
  // screens 4, 6 and 10: the default 18 to 50 cut the bakery's hiring sign (rows 16 to 20) and put the Moon
  // Tees name (rows 17 to 20) in the 2 px feather (rendered at 3x, 2026-10-17).
  scene: { artKey: ART, frame: 'elm-again', band: [14, 46], a11y:'Elm Street lit again at night, Sriyan and Sid on either side of Deon at the Moon Tees counter, a hiring sign in his shop.' },
  statements: [
    { s: 'Stock prices can climb while the economy is still shrinking.', a: true, explanation: "Prices depend on what buyers expect companies to earn later. In 2020, stocks were climbing by April, the economy's trough." },
    // "Even in late 2009": BLS's 10.0% unemployment rate was October 2009, after the recession ended. Not "the
    // worst point for jobs": the count of jobs bottomed in February 2010 (BLS Spotlight 2012). "Of every 10
    // people working or looking for work": the rate's own group, as screen 3's card.
    { s: 'In a recession, almost everyone loses their job.', a: false, explanation: 'Even in late 2009, of every 10 people working or looking for work, about 9 had a job.' },
    // "Stock prices ... not counting dividends": screen 8's card, so lesson 2's 20-year row still holds.
    { s: 'After a big drop, US stocks have always climbed back within a few years.', a: false, explanation: 'After 1929, US stock prices took over 20 years to climb back to their high, not counting dividends. The past is not a promise.' },
    // About averages, not a rule (screen 5's 2 against 18 months).
    { s: 'Since 1945, US expansions have lasted longer than recessions, on average.', a: true, explanation: 'Expansions averaged about 5 years, and recessions about 10 months.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF17 to IF20 warmup recall ──── */
// No story names: later warmups recall these out of context. Each is a situation, not a definition, the correct
// option is never the unique longest, and the wrong options are facts.json misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    // The economy word against the stock word (NBER; investor.gov).
    question: 'Across a country, people buy less for months, companies sell less, and many workers lose jobs. What is this called?',
    options: ['A recession', 'A bear market', 'An expansion', 'A peak'],
    correct: 0,
    explanation: "When buying, selling and jobs shrink across the whole economy for months, that's a recession. A bear market is about stock prices.",
  },
  {
    // The bear math on new numbers (investor.gov). "50%" and "only if companies close" are the two beliefs.
    question: `Example: a piece of a fund holding a big group of stocks falls from its ${usd(C2_HIGH)} high to ${usd(C2_LOW)}. Is that a bear market?`,
    options: [`Yes, it fell ${C2_PCT} from its high`, 'No, it has to fall at least 50%', 'Yes, but only if companies close', `No, it fell less than ${String(BEAR_LINE)}%`],
    correct: 0,
    explanation: `It fell ${usd(C2_DROP)}. ${usd(C2_DROP)} out of ${usd(C2_HIGH)} is ${C2_PCT}. That's ${String(BEAR_LINE)}% or more from a high, so it's a bear market.`,
  },
  {
    // Transfer: practice 12's rule in the other direction (Federal Reserve FEDS Note, forward looking).
    question: 'The economy is still growing, but buyers now expect companies to earn less in later years. What can stock prices do?',
    options: ['Fall, even while the economy grows', 'Keep rising until a recession starts', 'Stay the same until jobs are lost', 'Rise, because the economy is growing'],
    correct: 0,
    explanation: 'Stock prices depend on what buyers expect companies to earn later. So they can fall before the economy shrinks, just as they can climb before it grows.',
  },
  {
    // Jobs after a recession ends: BLS Spotlight 2012 (the count of jobs at its low in February 2010) and BLS
    // TED 2014 ("lost 8.7 million jobs between January 2008 and February 2010"; back in May 2014). "Fully
    // return" is screen 5's own phrase: the spec's reread (section 8) dropped "passed their old high" there as
    // hard to picture, so the answer says it the way the lesson taught it. Still not the longest option.
    // FIX ROUND: the spec's lure "They kept falling until 2020" became one digit away from screen 5's new
    // "jobs kept falling until early 2010", a misreading trap rather than a belief, so it is now the
    // jobs-never-return belief instead.
    question: 'The 2007 to 2009 recession ended in June 2009. What happened to US jobs after that?',
    options: ['They took years to fully return', 'They were back to normal that same month', 'Every lost job came back within weeks', 'They never came back at all'],
    correct: 0,
    explanation: 'Jobs kept falling until early 2010, and took until 2014 to fully return. A recession ending is not the end of the climb back.',
  },
  {
    // Warmup recall pool only (the first 4 are asked). NBER: the committee waits months to name a turn.
    question: "Can anyone know that a peak is the top while it's happening?",
    options: ["No, it's only clear months later", 'Yes, experts announce it that day', 'Yes, peaks come every 5 years', 'Yes, shops all stop hiring that day'],
    correct: 0,
    explanation: 'No. Expansions have no set length, and even the official experts name peaks and troughs months after they happen.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). Two real ones: the 20% line for
 * bear and bull markets (investor.gov), and stocks' 34% fall in March 2020 (Federal Reserve). On screen 7 the
 * example's size is also 20%, under its "Example numbers" footer. The real numbers that are not $ or % (the
 * NBER months, the BLS "in 100" counts, 2010, 2014, 1929, 1945) are cited beside their strings and were
 * reviewed by hand.
 */
export const figures: NativeFigures = {
  real: [
    { figure: `${String(BEAR_LINE)}%`, source: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/bear-market' },
    { figure: '34%', source: 'https://www.federalreserve.gov/monetarypolicy/2020-06-mpr-part1.htm' },
  ],
  // A Set, because practice 11's answer and the Bear ask are both 25%, and the Bull ask and challenge 2 both
  // 30%: each figure is listed once, wherever it is used.
  examples: [
    ...new Set([
      usd(SID_HIGH),
      usd(SID_LOW),
      usd(SID_BACK),
      usd(SID_FALL),
      usd(SID_CLIMB),
      usd(P11_HIGH),
      usd(P11_LOW),
      usd(P11_DROP),
      P11_PCT,
      P11_WRONG_BASE,
      ASK_FALL,
      ASK_CLIMB,
      C2_PCT,
      usd(C2_HIGH),
      usd(C2_LOW),
      usd(C2_DROP),
      '50%',
    ]),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:16',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'c933ec03', title: 'When the Whole Street Slows Down', reviewedAt: '2026-12-23' },
  num: 16,
  title: 'When the Whole Street Slows Down',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

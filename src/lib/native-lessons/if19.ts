/**
 * Investing Fundamentals lesson 19, "Behavioral Investing Pitfalls", rewritten for the phone ("Deon's hot stock").
 *
 * OWNER DECISION, 2026-10-15 (Sriyan). IF1 became a short interactive pixel story, and the same workflow
 * now runs through the course so about one lesson in every 2 to 3 is a story (plain lessons between).
 * His words: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas. Make
 * them super quality though, and blend better in the screen rather than just like a square floating."
 * "Make sure the stories are clean and polished, and the animations don't have any overlaps. Make sure
 * the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." This lesson is rewritten IN THE APP ONLY: it replaces the
 * synced lesson inside the native app, and the website keeps its own (courseIndex.ts, the raw loader, is
 * untouched). It assumes nothing beyond lessons 1 to 18 as the app teaches them and plain teen language;
 * every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what to do with money
 * (3.3); no em or en dashes (section 4). Build spec: scratchpad factory/if19/lesson-spec.md (2026-10-17).
 *
 * THE STORY (Example story). Deon still puts $20 into his fund every Friday, his plan from lesson 8. A great
 * Moon Tees month leaves him $100 extra. Sid's phone buzzes with friends bragging that Skyhop, a drone
 * company, doubled in price, and Deon feels left out. That night he buys $100 of Skyhop without checking the
 * company. Two weeks later people get bored of Skyhop's stock, its price drops, and Deon panics and sells for $60.
 * Sriyan, tempted too but kept to his own Friday plan, asks the question the lesson is built on: did Skyhop
 * change, or only its price? The rest of the lesson unpacks each moment in story order: the feeling that made
 * him buy (FOMO), what the crowd did to the price (following the crowd), why the drop felt so big (loss
 * aversion), what he did because of it (panic selling), what it cost, and what a plan does about it.
 *
 * WHY DEON, AND WHY ONLY THE EXTRA $100. IF8 made Deon the steady Friday buyer. Both stay true: his Friday $20
 * keeps going in, untouched, through the hype and the drop (screen 8 shows it), and only the EXTRA $100,
 * decided in the moment, chases the hype. That is the point: even someone with a plan feels FOMO (investor.gov:
 * "everyone has experienced some kind of fear of missing out"), and the part decided in calm times is the part
 * that held. Deon's Skyhop money is never compared with anyone's fund (no gap here can be explained by
 * diversification, IF5): the cost is Deon against Deon, and the real-world figure is Morningstar's "same funds,
 * less money", which comes only from when, and how much, money went in and out. Sriyan (teal, left) is the careful one, as in IF8; Sid (orchid,
 * right) brings the hype on his phone; pixel Atlas floats in the sky on the story and on screen 8's toggle.
 *
 * WHAT THIS BUILDS ON (as the app teaches it now): IF1 a stock is a piece of a company and return is a gain or
 * a loss as a percent; IF2 prices swing; IF4 the cast and Moon Tees, a higher worth is cash only when you sell;
 * IF8 the same amount on a schedule and Deon's fund box; IF14 a stock is worth more when the company earns more
 * (native-lessons/if14.ts, the "Sid's answer" card); IF16 the boom and drop shape; IF18 capital loss
 * (native-lessons/if18.ts, IRS Topic 409).
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - SEC Investor.gov, former Director of the Office of Investor Education (Lori Schock), Director's Take, "Say
 *    NO GO to FOMO" (archived, "no longer being updated"): "At some point we've all felt FOMO ... everyone has
 *    experienced some kind of fear of missing out on something"; trendy investments "may be appealing at first,
 *    but once the novelty wears off some investors may decide to move on to something else"; "stick with your
 *    long-term plan and don't make investment decisions based on a fear of missing out."
 *    https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/say-no-go-fomo
 *  - FINRA Investor Education Foundation and CFA Institute, "Gen Z and Investing" (May 2023; survey Nov/Dec 2022,
 *    ages 18 to 25): "Half of Gen Z investors (50 percent) say they have made an investment driven by FOMO."
 *    https://finrafoundation.org/sites/finrafoundation/files/Gen-Z-and-Investing.pdf
 *  - SEC, "Library of Congress Report: Behavioral Patterns of U.S. Investors": a "mania" or "bubble" is "the rapid
 *    rise in the price of an investment, reflecting a high degree of collective enthusiasm"; "This rapid rise is
 *    usually followed by a contraction"; the "panic" is "wide-scale selling of the investment that causes a sharp
 *    decline"; "Noise traders generally have poor timing, follow trends, and overreact".
 *    https://www.sec.gov/investor/tools/behaviorialpatterns.htm
 *  - Library of Congress Federal Research Division for the SEC, "Behavioral Patterns and Pitfalls of U.S.
 *    Investors" (2010): investors "make the same mistakes repeatedly ... following the herd".
 *    https://www.sec.gov/investor/locinvestorbehaviorreport.pdf
 *  - Royal Swedish Academy of Sciences, "Advanced information on the Prize in Economic Sciences 2002": people
 *    "generally prefer the status quo to a fifty-fifty chance of winning, say, 12 dollars or losing 10 dollars";
 *    "Tversky and Kahneman (1992) estimated that the value attached to a moderate loss is about twice the value
 *    attached to an equally large gain." https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2002.pdf
 *  - Federal Reserve Board, FEDS 2010-25 (Elliehausen): "Loss aversion is a tendency to prefer avoiding losses
 *    much more strongly than acquiring gains". https://www.federalreserve.gov/pubs/feds/2010/201025/201025pap.pdf
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": keep a stock "as long as the company keeps
 *    selling a quality car that consumers want to drive, and it can make an acceptable profit from its sales";
 *    "You can lose money if: ... you have to sell your investment when the market is down"; "form a plan, and be
 *    ready to stick to it"; "No one can guarantee that you'll make money from investments you make"; adding money
 *    in "a consistent pattern" protects against "investing all their money at the wrong time".
 *    https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - FINRA, "Active vs. Passive Investing": a passive strategy "can help investors avoid fear of missing out
 *    (FOMO), panic during market volatility and other emotional reactions"; emotional reactions can lead to
 *    "bailing out of your positions during what could turn out to be temporary market increases or declines".
 *    https://www.finra.org/investors/insights/active-passive-investing
 *  - IRS, Topic 409: "You have a capital loss if you sell the asset for less than your adjusted basis."
 *    https://www.irs.gov/taxtopics/tc409
 *  - Morningstar, "Mind the Gap 2026" (Aug. 6, 2026), the primary report (fetched and extracted 2026-10-17): "the
 *    average dollar invested in US mutual funds and exchange-traded funds earned 8.7% per year over the 10 years
 *    ended Dec. 31, 2025 ... about 1.2 percentage points per year less than these funds' 9.9% aggregate annual
 *    total return"; the gap "is explained by the timing and magnitude of investors' purchases and sales of fund
 *    shares". Those are US mutual funds and ETFs, all category groups (Exhibit 4 "Overall"; US Equity alone 12.8%
 *    vs 13.3%). Page 6: "even laudable practices like investing a portion of every paycheck or regularly
 *    rebalancing can open a gap", so the study is not "a parable of 'dumb money'". Takeaways (page 7): investors
 *    "can narrow this gap by holding the line on transactions, especially discretionary, ad-hoc trading in response
 *    to recent events; regimenting transactions using approaches like dollar-cost averaging". The one
 *    non-government source: a fund-research company's own annual study. (The report's Key Findings bullet, and the
 *    Morningstar Australia column of 2026-08-19 that repeats it, mislabel the Overall row "US stock funds".)
 *    https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf
 *    (landing page: https://www.morningstar.com/en-us/business/insights/research/mind-the-gap)
 *  - SEC Investor.gov, Director's Take, "Taking Stock in Teen Trading": a stock's price "may solely be based on its
 *    popularity online and in social media, instead of ... a company's financial performance" (challenge 2).
 *    https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/taking-stock-teen-trading
 *  - Design: CESE 2017 (the worked example effect); IES practice guide "Organizing Instruction and Study" (Rec. 1
 *    spacing, Rec. 2 worked examples then problems, Rec. 4 concrete then abstract, Rec. 5 quizzing, Rec. 7 deep
 *    explanatory questions) https://ies.ed.gov/ncee/wwc/PracticeGuide/1 ; Fyfe et al. on concreteness fading
 *    (scratchpad if1-prev/research.json).
 *  FINRA quotes are WebFetch excerpts (FINRA blocks curl). Full quotes and fetch notes: factory/if19/facts.json.
 *
 * LEFT OUT ON PURPOSE (facts.json "avoid"): the synced lesson's DALBAR 3.6% vs 10.6% hook and every untagged
 * long-run dollar figure; anchoring, overconfidence, recency, confirmation and familiarity bias, the disposition
 * effect, noise trading and momentum as words; Bitcoin, GameStop, meme stocks and real company names; the
 * Fidelity and Barber and Odean anecdotes; "What should you do?" about the learner's own money (3.3); "every bear
 * market in history has recovered"; buying the dip as a rule; stop-loss orders (taught nowhere: IF12 has only market and limit orders) and tax-loss harvesting
 * (IF18); best and worst days and time in the market (IF23); a written plan or trade rationale (IF24, IF25); the
 * 1929 number (IF16 owns it; here "a climb back is never promised, and can take years").
 *
 * ONE WORD PER IDEA, so a beginner never wonders whether two words are two things: "price" (never "value");
 * "drop" and "fall" for a price going down, "climb back" for coming back; "piece" and "stock" (IF1, IF4); "plan",
 * never "strategy"; "swing" only in beat 1's recall of lesson 2 (the pin refuses "volatility"). "FOMO" is the term
 * because it is what the learner will hear everywhere, always shown with "fear of missing out" first; "following
 * the crowd", not "herd behavior", so there is no animal analogy to explain.
 *
 * REVIEW ROUND (2026-10-16), a read as a 13 year old who finished lessons 1 to 18 and nothing else: "A great month
 * left him $100 extra" (extra from where?); Skyhop is "a drone company" from its first mention (every later screen
 * needs it to sell something); "buys $100 of Skyhop stock" (lesson 1's word, not "puts into"); "without checking
 * how many drones it sells or what it earns" (exactly what screen 5 shows); "people get bored" (not "move on":
 * where?); Sriyan "kept to his Friday plan" (which plan?); loss aversion as a full sentence (twice as strong as
 * what?); screen 5's first chip names "the reason to own it" before the second says it is gone; "Bad timing left
 * their investors with 8.7%" (how can people in a fund get less than the fund?); "The rushed $100 buy was not part
 * of it" (he did buy $100 of Skyhop, so the two decisions are told apart); "made his loss final" (not "real":
 * wasn't it real before?); "never promised, and can take years" with a dashed path that reaches $0; "less talk
 * online", not slang.
 *
 * PORT ROUND (2026-10-17): ported from the checked spec data (factory/if19/spec/lesson.mjs) onto the finished art
 * (src/lib/pixel/stories/if19-story.ts, which imports IF8's Friday frames and fund crate and IF4's bench). The
 * coin's spot and timing are IF8's own (it appears at DEON_HAND and ends at INTO_BOX 700ms later), Sid stands at
 * IF8's spot, and his phone rests 1 px clear of IF8's fund box (x 48..55), which no pin can see because the box is
 * frame art. Two strings moved off the spec on the phone-view read: screen 5's second chip opens "Let's say" (a
 * bare "Now say" reads as an instruction), and true/false 2 says "for less than you paid" (selling after a drop is
 * a gain for someone who bought before the rise, so the spec's wording was not always true).
 *
 * FIX ROUND (2026-10-17, a second read as a 13 year old plus a source check against the primary Morningstar PDF):
 * panic selling is now tested by the COMPANY, the story's own question, not "your reason for owning it" (Deon's
 * reason was FOMO, and that hype did end, so a reason test made his sale look fine); beat 4 says people got bored
 * of Skyhop's STOCK (not its drones); the FOMO definition is the feeling ("which can rush a buy"), so Mia's concert
 * fits it; loss aversion opens "Hating to lose" and compares a drop with an equal rise (never "bigger than it is");
 * the Morningstar card says "US funds" (the Overall row, not stock funds) and what the average dollar earned (never
 * "bad timing left investors with"); screen 12 and challenge 4 ask about RETURN (Max puts in more dollars); true/false
 * 2 no longer says a loss "can't be undone" (a seller can buy back); a plan helps avoid rushed buys and scared
 * sales, not high prices (a schedule buys high too).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/if19-story.ts (Deon is drawn INTO IF8's Friday frames at (33, 22); story-motion-pin finds
 * him on its own). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'if19';
const deckId = (screen: number) => `native:investing-fundamentals:19:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Deon's plan from IF8: the same $20 into his fund every Friday. */
const FRIDAY = 20;
/** What a great Moon Tees month left him, put into Skyhop near the top. */
const EXTRA = 100;
/** What his piece of Skyhop fetched after the drop. */
const SOLD = 60;
const LOSS = EXTRA - SOLD; // 40
const LOSS_PCT = (LOSS / EXTRA) * 100; // 40: on a base of 100, the dollars and the percent match (screen 11 fades that)
/** The coin flip: the Nobel 2002 write-up's own illustration ("say, 12 dollars or losing 10 dollars"). */
const FLIP_WIN = 12;
const FLIP_LOSE = 10;
/** Screen 10: Lena's drop, percent. */
const P1_DROP = 25;
/** Screen 11: Ana, screen 7's worked steps on a base that is not 100. */
const P2_PAID = 50;
const P2_SOLD = 35;
const P2_LOSS = P2_PAID - P2_SOLD; // 15
const P2_PCT = (P2_LOSS / P2_PAID) * 100; // 30, the answer
/** True/false 3: losing $10 against winning $10, a gain the same size. */
const TF_EACH = 10;
/** Challenge 3, the same steps with no story names. */
const C3_PAID = 80;
const C3_SOLD = 60;
const C3_LOSS = C3_PAID - C3_SOLD; // 20
const C3_PCT = (C3_LOSS / C3_PAID) * 100; // 25, the answer
const usd = (n: number) => `$${String(n)}`;
const pct = (n: number) => `${String(n)}%`;

/*
 * THE REAL FIGURES. Morningstar, Mind the Gap 2026, the primary report: over the 10 years ended Dec. 31, 2025,
 * the average dollar invested in US mutual funds and ETFs, all category groups (Exhibit 4 "Overall"; US Equity
 * alone 12.8% vs 13.3%), earned 8.7% a year; the funds returned 9.9%. "2016 to 2025" is those 10 years. The one
 * real $ or % pair in the lesson (screen 7's idea card). The gap is "explained by the timing and magnitude of
 * investors' purchases and sales", and even steady paycheck investing can open one, so the card says what the
 * average dollar earned and never that bad timing caused it.
 */
const MSTAR = { funds: 9.9, investors: 8.7, from: 2016, to: 2025 } as const;
const MSTAR_URL =
  'https://www.morningstar.com/content/cs-assets/v3/assets/blt9415ea4cc4157833/blt852a4301adc2f5db/6a7373d51f7b5ae2da78e1e8/US_Mind_the_Gap_2026.pdf';

/*
 * THE STAGE (lesson-spec.md section 4): rows 5..20 are sky (Atlas, chat bubbles, the sky arrow), rows 23..43 are
 * people (feet on the floor line, row 44), rows 46..53 are the floor band (floor labels), and the outer 5 px on
 * every side is the feather (atmosphere only). Sriyan always on the LEFT facing right, Sid always on the RIGHT
 * facing left, Deon drawn INTO the Friday frames in the middle, so no walk-in ever crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** Sriyan, 14x21 facing right: ink x 9..20, his hand column x 20 on rows 34..35. */
const SRI = at(7, 23);
/** IF8's spot. Sid, 14x21 facing left: ink x 61..72, his hand column x 61 on rows 34..35. */
const SID = at(61, 23);
/*
 * Sid's phone, 4x6 at x 57..60: just OUTSIDE his hand, touching it edge to edge, so no prop ever overlaps a body
 * and the motion pin needs no allowance. It is also 1 px clear of IF8's fund box (x 48..55), an overlap no pin
 * would catch because the box is frame art. It walks in on `phone-walk`, two identical frames on Sid's walk clock.
 */
const PHONE = at(57, 31);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas in the open sky right of the roof (IF4, IF8), clear of the bubbles (x 62..73). */
const ATLAS = at(62, 5);
/** IF8: where Deon's Friday coin appears, in front of his right hand. */
const DEON_HAND = at(41, 31);
/** IF8: the coin's last spot, its foot over the box's mouth (row 30), before it fades into the box. */
const INTO_BOX = at(48, 26);
/** The $100 pile, 6x10, standing on the table in front of Deon (rows 27..36, the table top is row 36). */
const PILE_100 = at(40, 27);
/** 6-row things on the table in the same spot: the Skyhop card (5x6) and the $60 pile (6x6). */
const ON_TABLE = at(40, 31);
/** The three 9x7 brag bubbles over the roof. */
const BRAGS = [at(24, 7), at(36, 5), at(48, 8)] as const;
const BRAG_IDS = ['brag-a', 'brag-b', 'brag-c'] as const;
/** The 7x8 amber arrow over the roof's middle. */
const SKY_ARROW = at(37, 6);
/** Sriyan's 7x8 thought bubble, above his head (his hair starts on row 24). */
const THINK = at(11, 13);
/** The three bubbles stamping in at these ms, one by one. */
const brags = (ms: readonly [number, number, number]): StoryCue[] =>
  BRAGS.map((p, k) => ({ actor: BRAG_IDS[k] ?? 'brag-a', do: 'stamp', at: p, atMs: ms[k] }));
/** The three bubbles already there. */
const bragsStill = (): StoryCue[] => BRAGS.map((p, k) => still(BRAG_IDS[k] ?? 'brag-a', p));
/** The chalkboard's top (bought) and low (sold) dots, 3x3, centred on the chalk line's peak and low. */
const DOT_BUY = at(40, 19);
const DOT_SELL = at(49, 29);
/** Labels a toggle repeats in every state, so the same id stays put while the picture changes. */
const PAID_LABEL = { id: 'paid', text: `Paid ${usd(EXTRA)}`, at: at(44, 13), tone: 'accent' } as const; // right of the buy dot's swell
const SOLD_LABEL = { id: 'sold', text: `Sold for ${usd(SOLD)}`, at: at(27, 35), tone: 'warn' } as const; // left of the dashed paths
const FLIP_LABELS = [
  { id: 'heads', text: `Heads: win ${usd(FLIP_WIN)}`, at: at(7, 41), tone: 'ink' },
  { id: 'tails', text: `Tails: lose ${usd(FLIP_LOSE)}`, at: at(41, 41), tone: 'warn' },
] as const;
/** Screen 5: the label never changes between the chips; only the company does (spot the difference). */
const PRICE_LABEL = { id: 'price', text: `Price down ${pct(LOSS_PCT)}`, at: at(39, 20), tone: 'warn' } as const;
/** The Friday coin, IF8's own motion: fades in at Deon's hand, slides 700ms later, fades into the box. */
const fridayCoin = (startMs: number): StoryCue[] => [
  { actor: 'coin-20', do: 'enter', at: DEON_HAND, atMs: startMs, ms: 400 },
  { actor: 'coin-20', do: 'slide', at: INTO_BOX, atMs: startMs + 700, ms: 450 },
  { actor: 'coin-20', do: 'exit', atMs: startMs + 1200 },
];

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story, Skyhop, $20, $100 and $60 are made up and tagged "Example story" on every beat (CONSTITUTION 3.1).
// A person with a feeling comes before any word (concreteness fading, Fyfe et al.); the word FOMO arrives only
// after the story has shown it. Beat 1 recalls lesson 2 (prices swing) and lesson 8 (the Friday plan, the fund
// box) in one line and one picture. Screens 3 to 8 unpack beats 2 to 5 in order.
// investor.gov "Say NO GO to FOMO": trendy investments "may be appealing at first, but once the novelty wears off
// some investors may decide to move on to something else" (beat 4's "people get bored").
// https://www.investor.gov/additional-resources/spotlight/formerdirectorlorischock-directors-take/say-no-go-fomo
// SEC roadmap, the car example: keep a stock "as long as the company keeps selling a quality car that consumers
// want to drive, and it can make an acceptable profit" (beat 5's question, Sriyan's check on screen 8).
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Deon's hot stock",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Deon's hot stock",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'friday-busy',
            // "A great month": the busy frame (string lights, folded tees) and the words agree on where the
            // extra came from. "Prices swing" is lesson 2's own recall, the one place "swing" is used.
            caption: `Prices swing, but Deon's plan doesn't: ${usd(FRIDAY)} into his fund every Friday. A great month left him ${usd(EXTRA)} extra.`,
            a11y: 'A busy Friday night at Moon Tees. Sriyan walks up. A gold coin drops from Deon into his little fund box, then a pile of gold coins appears on his table.',
            labels: [{ id: 'fund', text: 'His fund', at: at(46, 46), tone: 'ink' }],
            cast: [
              still('atlas', ATLAS),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, SRI.y), at: SRI, ms: 900 },
              // IF8's coin, spot and timing, so the box it drops into is the memory cue for lesson 8's plan.
              ...fridayCoin(300),
              // Five coins tall: the $60 pile is three, so the heights are honest (10 : 6 = 100 : 60).
              { actor: 'pile-100', do: 'stamp', at: PILE_100, atMs: 1800 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 2000 },
            ],
          },
          {
            frame: 'friday',
            // "a drone company": every later screen needs Skyhop to be a company that sells something.
            caption: "Sid's phone buzzes. Everyone's bragging that Skyhop, a drone company, doubled in price this month. Deon feels left out.",
            a11y: "Sid walks up from the right holding his phone, which buzzes. Three chat bubbles with green up arrows pop up over Moon Tees' roof. Atlas blinks.",
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('pile-100', PILE_100),
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, SID.y), at: SID, ms: 900 },
              // 4 px ahead of Sid the whole way, on his walk clock, so it rides at his hand and never crosses him.
              { actor: 'phone', do: 'enter', walk: true, from: at(OFF_R - 4, PHONE.y), at: PHONE, ms: 900 },
              { actor: 'phone', do: 'play', at: PHONE, atMs: 1150, times: 2 },
              // Green arrows that point UP with a stem, never a plus sign; 1 px apart while they swell.
              ...brags([1300, 1500, 1700]),
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 2300 },
            ],
          },
          {
            frame: 'friday',
            // "buys ... stock" is lesson 1's word; "without checking how many drones it sells or what it earns"
            // is exactly what screen 5's toggle later shows.
            caption: `That night, Deon buys ${usd(EXTRA)} of Skyhop stock, without checking how many drones it sells or what it earns.`,
            a11y: "Deon's pile of coins fades, and a purple card with a white chevron, a piece of Skyhop, appears on his table and glints. The chat bubbles stay.",
            labels: [{ id: 'piece', text: 'Piece of Skyhop', at: at(26, 46), tone: 'accent' }],
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              still('phone', PHONE),
              ...bragsStill(),
              still('pile-100', PILE_100),
              // Things that replace each other never overlap in time: the pile is gone before the card fades in.
              { actor: 'pile-100', do: 'exit', atMs: 300 },
              // Orchid has meant an owned piece since IF1 (IF4's piece card, with Skyhop's white chevron).
              { actor: 'skyhop', do: 'enter', at: ON_TABLE, atMs: 700 },
              { actor: 'glint', do: 'play', at: at(41, 30), atMs: 1400 },
            ],
          },
          {
            frame: 'friday',
            // "get bored" (investor.gov: "once the novelty wears off"), never a reason inside the company. "Of
            // Skyhop's stock", not "of Skyhop": bored of Skyhop read as bored of its drones, a change in the company,
            // the opposite of what screens 5 and 6 say.
            caption: `Two weeks later, people get bored of Skyhop's stock and its price drops. Scared, Deon sells his piece for ${usd(SOLD)}.`,
            a11y: 'The chat bubbles vanish and a big amber down arrow lands over the roof. Atlas blinks. The purple card fades, and a smaller pile of coins takes its place.',
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              still('phone', PHONE),
              still('skyhop', ON_TABLE),
              // The bubbles are simply not listed, so they fade on arrival; the arrow stamps 300ms later, because
              // a bubble fading out under a stamping arrow is a contact.
              { actor: 'arrow-down', do: 'stamp', at: SKY_ARROW, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 700 },
              { actor: 'skyhop', do: 'exit', atMs: 1300 },
              { actor: 'pile-60', do: 'enter', at: ON_TABLE, atMs: 1650 },
            ],
          },
          {
            frame: 'friday',
            // "tempted too" and "kept to his Friday plan": the feeling is normal, and it was the plan (which
            // Sriyan has had since lesson 8) that held. The question is the SEC car example's test, as a question.
            caption: 'Sriyan was tempted too, but kept to his Friday plan. He asks: did Skyhop change, or only its price?',
            a11y: 'Sriyan looks at Deon, a thought bubble with a question mark over his head. Deon has his smaller pile of coins. Atlas does a little hop.',
            cast: [
              still('atlas', ATLAS),
              still('sriyan', SRI),
              still('sid', SID),
              still('phone', PHONE),
              still('pile-60', ON_TABLE),
              { actor: 'think', do: 'stamp', at: THINK, atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1100 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'FOMO',
      // investor.gov "Say NO GO to FOMO": "At some point we've all felt FOMO ... everyone has experienced some kind
      // of fear of missing out on something." The full words come first, so the acronym is never unexplained.
      // The feeling, not the buy: the source treats FOMO as a general feeling (a reservation, a ticket), and
      // rushing to buy is one thing it can lead to, so the vocab ask (Mia's concert) fits this same definition.
      plain: "Fear of missing out: worrying that others are getting something good and you're not, which can rush a buy.",
      // The VoiceOver line answers "only beginners do this": the SEC's own office says everyone feels it.
      scene: { archetype: 'crowd', accent: 'green', explain: "Everyone feels it sometimes, says the SEC's investor education office.", story: { artKey: ART, still: 'left-out' } },
    },
    {
      kind: 'idea',
      title: 'A 2022 survey',
      // FINRA Foundation and CFA Institute, "Gen Z and Investing" (May 2023; survey Nov/Dec 2022, ages 18 to 25):
      // "Half of Gen Z investors (50 percent) say they have made an investment driven by FOMO."
      // https://finrafoundation.org/sites/finrafoundation/files/Gen-Z-and-Investing.pdf
      // "Half" is real and sourced but invisible to the pin's figure regex, so it is reviewed by hand. People a few
      // years older than the learner make the feeling normal and near, and nothing here is about their own money.
      body: "Half of US investors aged 18 to 25 said they'd made an investment because of FOMO.",
      scene: { archetype: 'scale', accent: 'green', explain: 'From a FINRA Foundation and CFA Institute survey of young adults in late 2022.', story: { artKey: ART, still: 'half' } },
    },
  ],
};

/* ── Screen 2: quick check (recall the feeling) ──────────────────────────────────────────────── */
// Retrieval right after naming (IES Rec. 5). Each wrong option is a reason Deon did NOT have: the company selling
// more (he never checked), his plan (it said $20, nothing more). Three options, so the question fits under its
// full-size picture on an iPhone 17 (owner, 2026-10-18: "rather keep pics").
const s2: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Deon bought Skyhop the night his friends bragged. What was really behind his buy?',
  options: ['He felt left out while others gained', 'Skyhop had started selling more drones', 'His Friday plan told him to buy it'],
  correct: 0,
  explanationCorrect: "Right. He never checked what Skyhop sells or earns. He bought because he felt left out. That's FOMO.",
  explanationWrong: "It was the feeling of being left out. He never checked Skyhop itself, and its price had just doubled. That's FOMO.",
  explainWhenRight: true,
  // Deon with his new card, Sriyan left, Sid right with his phone. No bubbles: they are the answer.
  scene: {
    artKey: ART,
    frame: 'friday',
    a11y: 'Deon at the Moon Tees table with his purple Skyhop card. Sriyan stands on the left, Sid on the right with his phone.',
    cast: [still('sriyan', SRI), still('sid', SID), still('phone', PHONE), still('skyhop', ON_TABLE)],
  },
};

/* ── Screen 3: following the crowd ────────────────────────────────────────────────────────────── */
// SEC, "Library of Congress Report: Behavioral Patterns of U.S. Investors": a "mania" or "bubble" is "the rapid
// rise in the price of an investment, reflecting a high degree of collective enthusiasm"; "This rapid rise is
// usually followed by a contraction"; the "panic" is "wide-scale selling of the investment that causes a sharp
// decline". https://www.sec.gov/investor/tools/behaviorialpatterns.htm
// investor.gov "Say NO GO to FOMO": once "the novelty wears off some investors may decide to move on" ("Crowd
// moves on"). Cause, then effect, one chip at a time; the bubbles are the crowd talking, the same bubbles as the
// story, so the learner sees that the crowd, not the company, moved the price. Builds on IF16's boom and drop.
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'The crowd',
  title: 'Following the crowd',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Skyhop and the crowd',
        artKey: ART,
        // The chalk line is Example prices on a zero-based scale ($0 on the axis), so the climb really is a doubling.
        footer: 'Example prices. The pattern is from an SEC report on how investors behave.',
        states: [
          {
            chip: 'Crowd buys',
            frame: 'board-rise',
            caption: 'Lots of people buy Skyhop just because others are buying. All that buying pushes the price up fast.',
            a11y: "Skyhop's price in chalk: small swings, then a fast climb to a peak. Chat bubbles with green up arrows pop up beside the climb.",
            labels: [{ id: 'part', text: 'Fast rise', at: at(31, 35), tone: 'accent' }],
            // Beside the climb, 1 px apart while they swell (ACCENT_SCALE 1.08).
            cast: [
              { actor: 'brag-a', do: 'stamp', at: at(12, 20), atMs: 0 },
              { actor: 'brag-b', do: 'stamp', at: at(22, 15), atMs: 200 },
              { actor: 'brag-c', do: 'stamp', at: at(32, 10), atMs: 400 },
            ],
          },
          {
            chip: 'Crowd moves on',
            frame: 'board-turn',
            // "Usually", never "always": the SEC's own word.
            caption: 'Then people get bored and move on. A rise driven by excitement is usually followed by a fall.',
            a11y: 'The chat bubbles fade away. At the peak, the chalk line turns and starts to slide down.',
            // No cast: the bubbles fade and the frame change is the motion.
            labels: [{ id: 'part', text: 'Turns down', at: at(41, 12), tone: 'ink' }],
          },
          {
            chip: 'Panic',
            frame: 'board-drop',
            // SEC: the "panic" is "wide-scale selling ... that causes a sharp decline".
            caption: "When lots of people sell at once out of fear, the price drops hard. That's called a panic.",
            a11y: 'The chalk line plunges. Chat bubbles with amber down arrows pop up beside the steep drop.',
            labels: [{ id: 'part', text: 'Panic', at: at(55, 25), tone: 'warn' }],
            // Amber, never red; beside the drop, below and right of the falling line.
            cast: [
              { actor: 'fear-a', do: 'stamp', at: at(52, 37), atMs: 0 },
              { actor: 'fear-b', do: 'stamp', at: at(63, 34), atMs: 250 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Following the crowd',
      // SEC page: a rise reflecting "collective enthusiasm". "Following the crowd" makes `the` a term word, and
      // native-lesson-pin refuses a term word at the start of any word in a definition or ask (\bthe also catches
      // then, them, they, there), so this definition and its ask are written without them.
      plain: 'Buying something just because lots of other people are buying it, not because of anything about a company.',
      // Library of Congress for the SEC (2010): investors "make the same mistakes repeatedly ... following the herd".
      // https://www.sec.gov/investor/locinvestorbehaviorreport.pdf
      scene: { archetype: 'crowd', accent: 'green', explain: 'Researchers found that people make this same mistake again and again.', story: { artKey: ART, still: 'crowd' } },
    },
  ],
};

/* ── Screen 4: why a drop stings (loss aversion) ──────────────────────────────────────────────── */
// Royal Swedish Academy of Sciences, Nobel 2002 background: people "generally prefer the status quo to a
// fifty-fifty chance of winning, say, 12 dollars or losing 10 dollars"; "Tversky and Kahneman (1992) estimated
// that the value attached to a moderate loss is about twice the value attached to an equally large gain."
// https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2002.pdf
// Federal Reserve Board FEDS 2010-25 (Elliehausen): "Loss aversion is a tendency to prefer avoiding losses much
// more strongly than acquiring gains". https://www.federalreserve.gov/pubs/feds/2010/201025/201025pap.pdf
// Concrete first: the learner answers the coin flip for themselves before the word arrives. The win is bigger, so
// "most say no" is a surprise that needs the word. The 2x is stated once, on the term card, and never asked as a
// number (the synced lesson asked it three times).
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Losses',
  title: 'Why a drop stings',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'One coin flip',
        artKey: ART,
        // $12 and $10 are the source's own illustration ("say,"), so the footer tags them "Example".
        footer: 'Example coin flip, from the 2002 Nobel Prize in economics write-up.',
        states: [
          {
            chip: 'The offer',
            frame: 'bench',
            // "Let's say": IF1's phrasing for a made-up case. The "you" is a thought experiment about a feeling,
            // not a question about the learner's own money (3.3).
            caption: "Let's say a friend offers you one coin flip. Heads, you win. Tails, you lose. Would you take it?",
            a11y: 'A gold coin spins on the workbench and lands. On the left, heads wins 12 dollars. On the right, tails loses 10 dollars.',
            labels: [...FLIP_LABELS],
            cast: [{ actor: 'flip-coin', do: 'play', at: at(36, 27), times: 3 }],
          },
          {
            chip: 'Most say no',
            frame: 'bench',
            caption: 'Most people say no, even though the win is bigger. Losing feels worse than winning feels good.',
            a11y: 'A small green up arrow stands over the 12 dollar win, and an amber down arrow twice as tall over the 10 dollar loss.',
            labels: [...FLIP_LABELS],
            // The arrows are feelings, stamped, not prices: feel-down is twice feel-up's height (12 : 6), the
            // source's own "about twice".
            cast: [
              still('flip-coin', at(36, 27)),
              { actor: 'feel-up', do: 'stamp', at: at(18, 30), atMs: 200 },
              { actor: 'feel-down', do: 'stamp', at: at(53, 24), atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Loss aversion',
      // Nobel 2002 background, Tversky and Kahneman (1992): "about twice". A full sentence, not "Researchers estimate
      // about twice as strong" (twice as strong as what?). "About twice" is reviewed by hand (no figure regex).
      // "Hating to lose" glosses "aversion" (a word a 13 year old would not know) without using it.
      plain: 'Hating to lose: researchers estimate losing money feels about twice as strong as gaining an equal amount.',
      // "a moderate loss": the source's own scope, kept in the VoiceOver line, which says only what the Nobel
      // write-up says (no other study is cited, so none is claimed).
      scene: { archetype: 'gap', accent: 'green', explain: "It's a 1992 estimate for moderate losses, described in the 2002 Nobel write-up.", story: { artKey: ART, still: 'coin-arrows' } },
    },
    {
      kind: 'idea',
      title: 'Why a drop feels so big',
      // Ties the feeling back to Deon and sets up panic selling, the next screen, in the words a sighted learner
      // sees (the still's explain line reaches VoiceOver only). The research compares a loss with a gain of the
      // same size: a $40 drop is still $40, so the card never says a drop feels "bigger than it is", and it says
      // nothing about the company (Nobel 2002; Fed FEDS 2010-25). "An equal rise" is the vocab sentence's words.
      body: 'So a drop can feel bigger than an equal rise, and that feeling can push people to sell.',
      scene: { archetype: 'swing', accent: 'green', explain: 'It can feel that way even when the company itself is fine.', story: { artKey: ART, still: 'drop' } },
    },
  ],
};

/* ── Screen 5: panic selling, and the company check ──────────────────────────────────────────── */
// SEC "Saving and Investing" roadmap, the car example: "You'll keep a close eye on the company and keep the stock
// as long as the company keeps selling a quality car that consumers want to drive, and it can make an acceptable
// profit from its sales." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// FINRA "Active vs. Passive Investing": emotional reactions can lead to "bailing out of your positions during what
// could turn out to be temporary market increases or declines". https://www.finra.org/investors/insights/active-passive-investing
// Spot the difference: the price label never changes between the chips, only the company does, which separates
// the price from the company (IF14: a stock is worth more when the company earns more). Selling after a drop is
// not always panic: the second chip is the honest exception (facts.json "avoid": never call selling always wrong).
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Selling',
  title: 'Panic selling',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Did Skyhop change?',
        artKey: ART,
        // Skyhop and 40% are made up.
        footer: 'Example company. An SEC guide ties keeping a stock to how the company is doing.',
        states: [
          {
            chip: 'Only the price',
            frame: 'skyhop-open',
            // The test is the company, the story's own question (beat 5: "did Skyhop change, or only its price?"),
            // never "the reason to own it": Deon's reason was FOMO, and that hype did end, so a reason test would
            // make his sale look fine. The second chip says "the company itself has changed", so it is no new idea.
            caption: "Skyhop still sells as many drones and still earns money. The company hasn't changed. Only its price fell.",
            a11y: "Skyhop's shop is lit, its window full of drones, two drones flying out the door. An amber down arrow lands in the sky beside it.",
            labels: [PRICE_LABEL],
            // In the open sky right of the shop (x 40 on stays bare on rows 5..27 for it and the label).
            cast: [{ actor: 'arrow-down', do: 'stamp', at: at(61, 8), atMs: 300 }],
          },
          {
            chip: 'Skyhop changed',
            frame: 'skyhop-shut',
            // "Let's say": a second, imagined case, so the story's Skyhop (which had not changed) stays true. IF1's
            // phrasing for a made-up case; the spec's "Now say" read as an instruction (IF4's review note on "Say").
            caption: "Let's say people stop buying Skyhop's drones, and it starts losing money. Now the company itself has changed.",
            a11y: "Skyhop's shop goes dark. Its sign is off, unsold drones sit in the window and the door is shut. The amber down arrow stays.",
            labels: [PRICE_LABEL],
            cast: [still('arrow-down', at(61, 8))],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Panic selling',
      // "anything about a company": the SEC car example's test (keep it while the company keeps selling and earning),
      // in screen 5's words, and the mirror of Following the crowd's "not because of anything about a company".
      plain: 'When you sell because a drop feels scary, not because anything about a company changed.',
      // FINRA, "Active vs. Passive Investing": "bailing out ... during what could turn out to be temporary ... declines".
      scene: { archetype: 'fork', accent: 'green', explain: 'FINRA warns about bailing out during drops that could turn out to be temporary.', story: { artKey: ART, still: 'sold' } },
    },
  ],
};

/* ── Screen 6: quick check (was it panic selling?) ────────────────────────────────────────────── */
// Sources as screen 5. Applies screen 5's new word to the story moment the learner already lived; the Yes/No
// answers carry their reason. Option 3 is the over-correction ("any sale after a drop is panic selling") that
// screen 5's second chip ruled out. Three options, so the question fits under its full-size picture (owner,
// 2026-10-18: "rather keep pics").
const s6: NativeChoiceStep = {
  type: 'microCheck',
  question: 'When Deon sold, Skyhop still sold as many drones and still earned money. Was his sale panic selling?',
  options: ['Yes, only the price had fallen', 'No, Skyhop itself had changed', 'Yes, any sale after a drop is panic selling'],
  correct: 0,
  explanationCorrect: "Right. Skyhop hadn't changed, only its price. He sold because the drop felt scary. That's panic selling.",
  // Says why "any sale after a drop" is wrong too (screen 5's second chip), so a learner who picked it is not
  // told only "It was panic selling", which is what they said.
  explanationWrong: "It was panic selling: Skyhop hadn't changed, only its price. But not every sale after a drop is panic selling. If Skyhop itself had changed, selling could make sense.",
  explainWhenRight: true,
  // The question's own givens, drawn: the busy shop and the price arrow, moved down to (62, 24) so it sits
  // inside the question band (rows 18 to 50). No label: it shows only what the question states.
  scene: {
    artKey: ART,
    frame: 'skyhop-open',
    a11y: "Skyhop's shop, lit and busy, drones flying out of its door, beside an amber down arrow.",
    cast: [still('arrow-down', at(62, 24))],
  },
};

/* ── Screen 7: what it cost ───────────────────────────────────────────────────────────────────── */
// IRS Topic 409: "You have a capital loss if you sell the asset for less than your adjusted basis" (IF18 taught it,
// native-lessons/if18.ts). https://www.irs.gov/taxtopics/tc409
// SEC roadmap: "You can lose money if: ... For whatever reason, you have to sell your investment when the market is
// down." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// A worked example (CESE 2017; IES Rec. 2): $100 to $60 is $40, and on a base of 100 that is 40%; screen 11 fades
// it to a base that is not 100. Data never moves like a price (AGENTS.md): the line is frame art that crossfades
// between frames, the dots stamp, and the figures are labels that arrive after the picture.
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The cost',
  title: 'What it cost',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What Skyhop cost Deon',
        artKey: ART,
        // $100, $60, $40 and 40% are made up. The footer is a recall of lesson 18's word, not a new one.
        footer: 'Example prices. Lesson 18 called selling for less than you paid a capital loss.',
        states: [
          {
            chip: 'Bought high',
            frame: 'board-rise',
            caption: "Deon bought after Skyhop's price had already doubled, right near the top.",
            a11y: 'On the chalkboard, a gold dot marks the top of the climb, where Deon paid 100 dollars.',
            labels: [PAID_LABEL],
            cast: [{ actor: 'dot-buy', do: 'stamp', at: DOT_BUY, atMs: 300 }],
          },
          {
            chip: 'Sold low',
            frame: 'board-drop',
            // "final", not "real": wasn't the drop real before? (IF18: a loss is counted when you sell.)
            caption: `He sold after the drop. Selling for less than he paid made his loss final: ${usd(LOSS)}, or ${pct(LOSS_PCT)}.`,
            a11y: 'The line plunges, and an amber dot marks where Deon sold for 60 dollars, well below the gold dot where he paid 100.',
            labels: [PAID_LABEL, SOLD_LABEL],
            cast: [still('dot-buy', DOT_BUY), { actor: 'dot-sell', do: 'stamp', at: DOT_SELL, atMs: 300 }],
          },
          {
            chip: 'And then?',
            frame: 'board-maybe',
            // The honest limit: a climb back is never promised and can take years, and the falling dashed path
            // reaches the $0 line (IF1 and IF5: one company can drop to nothing). The 1929 number stays in IF16.
            // "won't gain: he sold", not "isn't in it to gain" (which read as his motive, not his ownership).
            caption: "If Skyhop climbs back later, Deon won't gain: he sold. A climb back is never promised, and can take years.",
            a11y: 'From the amber dot, two dashed chalk paths split: one climbs back up, and one keeps falling all the way to the bottom.',
            labels: [PAID_LABEL, SOLD_LABEL],
            cast: [still('dot-buy', DOT_BUY), still('dot-sell', DOT_SELL)],
          },
        ],
      },
    },
    {
      kind: 'idea',
      // Morningstar, Mind the Gap 2026, the primary report (MSTAR above): the average dollar invested in US mutual
      // funds and ETFs, all category groups (Exhibit 4 "Overall"; US Equity alone 12.8% vs 13.3%), earned 8.7% a year
      // over the 10 years ended Dec. 31, 2025, the funds 9.9%; the gap "is explained by the timing and magnitude of
      // investors' purchases and sales of fund shares". It makes the toggle's pattern real at the scale of millions
      // of investors, and replaces the synced lesson's unsourced DALBAR. "US funds", never "US stock funds" (the
      // Overall row counts bond funds too), and "the average dollar", never "bad timing left investors with": the
      // figure is what the average dollar earned, and the report warns even steady paycheck investing opens a gap.
      title: `${String(MSTAR.from)} to ${String(MSTAR.to)}: same funds, less money`,
      body: `US funds returned ${pct(MSTAR.funds)} a year. The average dollar put in them earned ${pct(MSTAR.investors)} a year.`,
      // IF8's fund crate, twice: "same funds" is literally the same picture.
      scene: { archetype: 'gap', accent: 'green', explain: 'Morningstar says the gap came from when, and how much, investors bought and sold.', story: { artKey: ART, still: 'two-funds' } },
    },
  ],
};

/* ── Screen 8: the plan decides first ─────────────────────────────────────────────────────────── */
// SEC roadmap: "You just need to know a few basics, form a plan, and be ready to stick to it."; "No one can
// guarantee that you'll make money from investments you make."; adding money in "a consistent pattern" protects
// against "investing all their money at the wrong time".
// https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
// investor.gov "Say NO GO to FOMO": "stick with your long-term plan and don't make investment decisions based on a
// fear of missing out." FINRA "Active vs. Passive Investing": a passive strategy "can help investors avoid fear of
// missing out (FOMO), panic during market volatility and other emotional reactions".
// A toggle where the point is what does NOT change: the coin's motion is identical in both weeks, whatever the sky
// shows. Sriyan's check turns screen 5 into a habit he uses; it is what Sriyan does, never an instruction (3.3).
const s8: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(8),
  label: 'The plan',
  title: 'The plan decides first',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The plan decides first',
        artKey: ART,
        // $20 and $100 are made up. SEC: "No one can guarantee that you'll make money" keeps the plan honest.
        footer: "Example amounts. No one can guarantee you'll make money, plan or not (SEC).",
        states: [
          {
            chip: 'Hype week',
            frame: 'friday',
            // Separates the two decisions in Deon's month: the $20 the plan made, and the rushed $100 it did not.
            caption: `His plan put in its usual ${usd(FRIDAY)}, decided in calm times. The rushed ${usd(EXTRA)} buy was not part of it.`,
            a11y: 'Bragging chat bubbles pop up over Moon Tees. A gold coin still drops from Deon into his fund box, the same as every Friday. Atlas blinks.',
            // Arriving from Drop week, the arrow fades first and the bubbles stamp 300ms in, so no bubble swells
            // under a fading arrow.
            cast: [still('atlas', ATLAS), ...brags([300, 450, 600]), ...fridayCoin(600), { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1700 }],
          },
          {
            chip: 'Drop week',
            frame: 'friday',
            caption: `During the drop, his plan put in the same ${usd(FRIDAY)}. It was decided before any fear showed up.`,
            a11y: 'An amber down arrow hangs over the roof. The same gold coin drops from Deon into his fund box. Atlas blinks.',
            // The same coin, the same spot, the same timing as Hype week: only the sky differs.
            cast: [still('atlas', ATLAS), { actor: 'arrow-down', do: 'stamp', at: SKY_ARROW, atMs: 300 }, ...fridayCoin(600), { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1700 }],
          },
          {
            chip: "Sriyan's check",
            frame: 'friday',
            // The SEC car example's test, as Sriyan's own habit, in beat 5's own words (the company, not "my reason":
            // Deon's reason was FOMO), never "you should".
            caption: 'Before any sale, Sriyan asks himself one more thing: did the company change, or only its price?',
            a11y: 'Sriyan walks up to the table and stops, a thought bubble with a question mark over his head. Atlas hops.',
            cast: [
              still('atlas', ATLAS),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, SRI.y), at: SRI, ms: 900 },
              { actor: 'think', do: 'stamp', at: THINK, atMs: 1150 },
              { actor: 'atlas', do: 'play', at: ATLAS, atMs: 1700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'takeaway',
      // investor.gov FOMO page (stick with your long-term plan); FINRA (a passive plan helps avoid FOMO and panic).
      body: 'FOMO can rush a buy, and fear can rush a sale. A plan made in calm times decides first.',
      scene: { archetype: 'rulebook', accent: 'green', story: { artKey: ART, still: 'plan' } },
    },
  ],
};

/* ── Screen 9: vocab (VocabConversation) ──────────────────────────────────────────────────────── */
// The Learn sources above. With 4 terms VocabConversation asks all four (MAX_QUESTIONS 4), each with all four
// terms as options, so every `ask` fits ONE term only: FOMO's is a feeling about a concert (no money, no copying);
// following the crowd's is copying because something is popular; loss aversion's compares how a loss and an equal
// gain feel; panic selling's is an action taken scared while the company is fine. Definitions are word for word
// the Learn term cards, so the learner meets one meaning, not two. "Following the crowd" makes `the` a term word,
// so no definition or ask contains it (or then, them, they, there: native-lesson-pin, \bthe).
const s9: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'FOMO',
      definition: "Fear of missing out: worrying that others are getting something good and you're not, which can rush a buy.",
      example: 'Example: Deon bought Skyhop the night his friends bragged, without checking what it sells.',
      sentence: "It's a feeling, not a reason about the company.",
      ask: "Which word fits? Mia's friends all post about a concert she skipped. She feels left out and can't stop thinking about it.",
    },
    {
      term: 'Following the crowd',
      definition: 'Buying something just because lots of other people are buying it, not because of anything about a company.',
      example: 'Example: crowds rushed into Skyhop because others were, and its price shot up fast.',
      sentence: 'Popular is not the same as a good reason.',
      ask: 'Which word fits? Leo figures a stock must be good because so many people are buying it, so he buys some too.',
    },
    {
      term: 'Loss aversion',
      definition: 'Hating to lose: researchers estimate losing money feels about twice as strong as gaining an equal amount.',
      example: `Example: most people turn down a coin flip to win ${usd(FLIP_WIN)} or lose ${usd(FLIP_LOSE)}.`,
      // A loss against a gain of the same size (Nobel 2002), never "bigger than it is" (a $40 drop is $40).
      sentence: 'That is why a drop can feel bigger than an equal rise.',
      // "later", not "then": \bthe would refuse "then" (a term word of "Following the crowd").
      ask: 'Which word fits? Kai finds a gift card, and later loses one worth as much. Losing it feels far worse than finding it felt good.',
    },
    {
      term: 'Panic selling',
      definition: 'When you sell because a drop feels scary, not because anything about a company changed.',
      example: `Example: Deon sold Skyhop for ${usd(SOLD)} after a drop, though Skyhop itself had not changed.`,
      sentence: 'The scary feeling decided, not the company.',
      ask: "Which word fits? Ben's stock drops fast. Scared, he sells all of it, though his company is doing just fine.",
    },
  ],
};

/* ── Practice (screens 10 to 13) ─────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers (lesson-steps.ts passes no optionFeedback), so
// each explanation is written to read as the reason either way. `explainWhenRight` offers it behind Why? after a
// right answer too. Board scenes (screens 10, 11) and the crates (screen 12) use the band [12, 44), so the buy
// dot at row 19 and the crates' tops at row 18 sit inside it; sky props never appear in a question scene.

// Screen 10: apply to a new person (screen 4). Nobel 2002 background ("about twice"). A new drop and the company
// is fine, so the only thing left to explain the urge is the feeling. Each option is a term with its gloss, so a
// learner who mixes the words up gets a precise reason back. 25% is made up, so the question opens "Example:".
// Three options, so the question fits under its full-size picture (owner, 2026-10-18: "rather keep pics"): the
// cut one, "The company itself changed", only contradicted the question's own "doing fine".
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Lena's stock fell ${pct(P1_DROP)} a week after she bought it, though the company is doing fine. Why does selling feel so urgent?`,
  options: ['Loss aversion: the drop feels huge', 'FOMO: friends gain without her', 'Following the crowd: others buy it'],
  correct: 0,
  explanation: "A loss feels about twice as strong as a gain, so her drop feels huge, even though the company is fine. That's loss aversion.",
  explainWhenRight: true,
  // A price falling after a rise, as the board drew it: no dots, no labels, nothing that names a feeling.
  scene: { artKey: ART, frame: 'board-drop', band: [12, 44], a11y: 'A chalk price line on the board climbs, then falls sharply.' },
};
// Screen 11: the worked loss, faded (screen 7's steps on a base that is not 100; IF1 return as a percent). Each
// wrong option is a real slip: 15% (the dollars read as a percent), 35% (the sale price), 70% (what she kept).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Ana buys a stock for ${usd(P2_PAID)} after it jumps. After a drop, she sells it for ${usd(P2_SOLD)}. What percent did she lose?`,
  options: [pct(P2_PCT), pct(P2_LOSS), pct(P2_SOLD), pct(100 - P2_PCT)],
  correct: 0,
  explanation: `She lost ${usd(P2_LOSS)} of the ${usd(P2_PAID)} she paid. ${usd(P2_LOSS)} out of ${usd(P2_PAID)} is the same as ${String(P2_PCT)} out of 100, so ${pct(P2_PCT)}.`,
  explainWhenRight: true,
  // Bought high, sold low, drawn as the dots; the numbers are hers, so no labels.
  scene: {
    artKey: ART,
    frame: 'board-drop',
    band: [12, 44],
    a11y: 'On the chalkboard, a gold dot at the top of the climb and an amber dot lower down, after the drop.',
    cast: [still('dot-buy', DOT_BUY), still('dot-sell', DOT_SELL)],
  },
};
// Screen 12: why and compare (IES Rec. 7, a why with explanations as answers). Morningstar (screen 7's idea); SEC
// behavioral patterns page: "Noise traders generally have poor timing, follow trends, and overreact". Morningstar,
// Mind the Gap 2026, Takeaways for Investors (page 7): "Investors can narrow this gap by holding the line on
// transactions, especially discretionary, ad-hoc trading in response to recent events; regimenting transactions
// using approaches like dollar-cost averaging", which backs the right answer. Option 2 is a real misconception (a
// schedule buys at high prices too, but also at low ones); option 3 denies the gap. Three options, so the question
// fits under its full-size picture (owner, 2026-10-18: "rather keep pics"). No figures, so no "Example:" is needed.
// "The lower return", not "ends with less": Max puts more money in, so in dollars he may simply end with more, and
// the study measures return. The explanation shows under every option (native quiz), so it answers each one: the
// fund itself does the same for both (option 3), Max buys at high and low prices alike (option 2), and it never
// opens "same fund, same return" (which backed option 3).
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: 'Max and Zoe own the same fund. Max adds a set amount monthly. Zoe buys after jumps, sells after drops. Who gets the lower return?',
  options: ['Zoe, who buys high and sells low', 'Max, who buys even at high prices', "Neither, since it's the same fund"],
  correct: 0,
  explanation: "The fund itself does the same for both, so timing is the difference. Max buys at high and low prices alike. Zoe's habit usually means buying high and selling low.",
  explainWhenRight: true,
  // The idea card's own picture (same funds), so the question recalls where the learner saw the real gap.
  scene: { artKey: ART, frame: 'two-funds', band: [12, 44], a11y: 'Two identical fund crates side by side on the workbench under a lamp, each full of small pieces of four companies.' },
};
// Screen 13: four myths from the whole lesson, 2 true and 2 false: the crowd (screen 3; SEC behavioral patterns
// page), the climb back after a sale (screen 7's "And then?"), the feeling (screen 4; Nobel 2002) and the limit of a plan
// (screen 8; SEC roadmap, "No one can guarantee"). Every statement explains itself.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the Friday coin dropping into the box, both friends there.
  scene: { artKey: ART, frame: 'plan', a11y: 'A Friday at Moon Tees: a gold coin drops into the fund box beside Deon, with Sriyan and Sid on either side.' },
  statements: [
    { s: 'If lots of people are buying a stock, that alone makes it a good investment.', a: false, explanation: "Popular isn't a reason about the company. A rise driven by excitement is usually followed by a fall." },
    // Tests "selling stops the loss" and "I can just wait for it to climb back" after selling. Not "a loss you
    // can't undo": anyone who sold can buy the same investment, or a similar fund, back later, and someone who
    // buys back and rides a climb has made the money back, so "False" was defensible.
    // This one is true even for someone who buys back: "during the climb", not the review's "still own it", which a
    // learner who sold and bought back could read as excluding them. "Selling made the loss final" is still tested
    // by screen 7 and by challenge 3's "No loss until it climbs back".
    { s: 'If you sell after a drop, a later climb back in price only helps people who own it during the climb.', a: true, explanation: "Once you sell, you don't own it anymore. If the price climbs back later, only people who own it then gain." },
    // A gain the same size (TF_EACH), so the statement tests the feeling, not which number is bigger.
    { s: `Example: for most people, losing ${usd(TF_EACH)} stings more than winning ${usd(TF_EACH)} feels good.`, a: true, explanation: "That's loss aversion. Researchers estimate a loss feels about twice as strong as a gain the same size." },
    // FINRA: a passive plan "can help investors avoid fear of missing out (FOMO), panic during market volatility and
    // other emotional reactions". Rushed buys and scared sales, never "buying high": a same-amount schedule buys at
    // high prices too (IF8's Fridays, screen 12's Max).
    { s: "Sticking to a plan means you can't lose money.", a: false, explanation: 'No one can guarantee you will make money. A plan can help people avoid rushed buys and scared sales, but prices can still fall.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed IF20 to IF23 warmups (no story names) ── */
// Each question is a situation, not a definition, and needs no story to make sense. The wrong options are the
// facts.json misconceptions. Options are shuffled at render; the correct one is never the unique longest.
const challenge: ChallengeQuestion[] = [
  {
    // SEC behavioral patterns page: a rise of "collective enthusiasm" "is usually followed by a contraction".
    question: "A stock's price shoots up fast only because crowds of people are excited about it. What usually comes next?",
    options: ['A fall in its price', 'Years of steady gains', 'A higher price every week', 'Cash paid to every owner'],
    correct: 0,
    explanation: 'A rise driven by excitement is usually followed by a fall once people move on. If many sell at once in fear, it can drop hard.',
  },
  {
    // investor.gov "Taking Stock in Teen Trading": a price "may solely be based on its popularity online and in social
    // media, instead of ... a company's financial performance"; SEC roadmap car example (the company itself).
    question: 'Which of these is a change in the company itself, not just in its stock price?',
    options: ['It stops selling things people want', 'Its stock price falls a lot in a month', 'Lots of people sell its stock at once', 'People online stop talking about it'],
    correct: 0,
    explanation: 'A drop, a wave of selling or less talk online moves the price. A company that stops selling things people want has changed itself.',
  },
  {
    // Screen 7 and 11's steps on new numbers (IRS Topic 409: a capital loss when you sell for less). 20% is the
    // dollars read as a percent, $60/75% the sale price, and the last option is the "not a loss until" myth.
    question: `Example: someone pays ${usd(C3_PAID)} for a stock, then sells it for ${usd(C3_SOLD)} after a scary drop. What is their return?`,
    options: [`A ${usd(C3_LOSS)} loss, which is ${pct(C3_PCT)}`, `A ${usd(C3_LOSS)} loss, which is ${pct(C3_LOSS)}`, `A ${usd(C3_SOLD)} loss, which is ${pct(100 - C3_PCT)}`, 'No loss until it climbs back'],
    correct: 0,
    explanation: `They sold for ${usd(C3_LOSS)} less than they paid, and ${usd(C3_LOSS)} out of ${usd(C3_PAID)} is ${pct(C3_PCT)}. Selling made that loss final.`,
  },
  {
    // Morningstar (same funds, less money, from timing; its takeaways back "holding the line" and dollar-cost
    // averaging); SEC: noise traders "have poor timing, follow trends". "A lower return", not "with less" (the one
    // adding every month may end with more dollars simply by putting more in), and "its companies" (a fund holds many).
    question: 'Two people own the same fund for years. Which habit is more likely to give one of them a lower return?',
    options: ['Buying after jumps, selling after drops', 'Adding the same amount every month', 'Asking whether its companies changed before selling', 'Making a plan before prices move'],
    correct: 0,
    explanation: 'Same fund, so the difference is timing. Buying after jumps and selling after drops usually means buying high and selling low.',
  },
  {
    // Warmup recall pool only (the first 4 are asked). investor.gov "Say NO GO to FOMO".
    question: 'Friends brag that a stock doubled this month, so someone buys it that night without checking the company. What drove the buy?',
    options: ['Fear of missing out', 'A plan made ahead of time', 'A change in the company', 'Loss aversion'],
    correct: 0,
    explanation: "Others bragged, and the buyer felt left out. That's fear of missing out, not a reason about the company.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The two real ones are Morningstar's
 * (screen 7's idea card). Every other $ or % figure is a made-up example on a screen tagged "Example". "Half" (FINRA
 * Foundation, screen 1's idea), "about twice" (Nobel 2002 background) and "2016 to 2025" (the study's own years)
 * are real but are not $ or % figures, so they are cited above and reviewed by hand.
 */
export const figures: NativeFigures = {
  real: [
    { figure: pct(MSTAR.funds), source: MSTAR_URL },
    { figure: pct(MSTAR.investors), source: MSTAR_URL },
  ],
  examples: [
    // The story and the cost toggle: $20, $100, $60, $40, 40% ("Price down 40%" on screen 5 too).
    usd(FRIDAY),
    usd(EXTRA),
    usd(SOLD),
    usd(LOSS),
    pct(LOSS_PCT),
    // The coin flip: $12, $10 (true/false 3 reuses $10).
    usd(FLIP_WIN),
    usd(FLIP_LOSE),
    // Lena: 25% (also challenge 3's answer).
    pct(P1_DROP),
    // Ana: $50, $35, $15, 30%, and the slips 15%, 35%, 70%.
    usd(P2_PAID),
    usd(P2_SOLD),
    usd(P2_LOSS),
    pct(P2_PCT),
    pct(P2_LOSS),
    pct(P2_SOLD),
    pct(100 - P2_PCT),
    // Challenge 3: $80, and the slips 20% and 75% ($60, $20 and 25% are listed above).
    usd(C3_PAID),
    pct(C3_LOSS),
    pct(100 - C3_PCT),
  ],
};

export const lesson: NativeLesson = {
  key: 'investing-fundamentals:19',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '4713c654', title: 'Everyone’s Buying. Should You?', reviewedAt: '2026-12-23' },
  num: 19,
  title: 'Everyone’s Buying. Should You?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

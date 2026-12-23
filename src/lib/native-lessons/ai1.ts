/**
 * Alternative Investments lesson 1, "Beyond Stocks & Bonds", rewritten for the phone ("Sid's rare tee").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways", then "keep working until you finish all pathways", then "Run euphoria lessons workflow for Iphone
 * app". Lesson 1 of each pathway becomes an interactive pixel story lesson, the shape Investing Fundamentals has.
 * His standing words for those stories (2026-10-15): "Use our names Sid and Sriyan and Deon and make short stories
 * while including Atlas. Make them super quality though, and blend better in the screen rather than just like a
 * square floating." "Make sure the stories are clean and polished, and the animations don't have any overlaps.
 * Make sure the questions make sense and actually build up knowledge throughout. It should be building on each
 * other, not just throwing concepts at them." On quiz pictures (2026-10-18): "rather keep pics", then "cut the
 * dialogue": every question keeps its full picture and its words fit an iPhone 17. This lesson is rewritten IN THE
 * APP ONLY: it replaces the synced lesson inside the native app, and the website keeps its own (courseIndex.ts,
 * the raw loader, is untouched). Plain teen language; every made-up number is tagged as an example (CONSTITUTION
 * 3.1); nothing says what anyone should do with money, only what happens (3.3: no screen ranks one thing above
 * another or says what to buy); no em or en dashes (section 4). Build spec: scratchpad stories/ai1/spec.md.
 *
 * REVIEW ROUND (2026-10-29): every source refetched at its page; a 13 year old's reread through the phone view;
 * every beat, toggle state, still and question strip rendered and looked at side by side. Changes, each noted beside
 * its string: the Alternative investment card says "like gold or a rare tee" (it ended "Gold and rare tees are two.",
 * two what?); the Commodity vocab ask names goods its sentence does not (it repeated the same three, so it was
 * answered by matching); the Liquidity sentence glosses "illiquid" instead of repeating the ask's house and shares;
 * beat 5 is two words shorter; diversification is named and taught (see WHAT LATER LESSONS ASSUME); screen 11's
 * question is the gallery after closing (a moonlit window between the
 * plinths), so it no longer looks like screens 5 and 9; the small up and down arrows got stems (they read as pine
 * trees), and the Commodity card's oil and wheat were redrawn (ai1-props.ts says what each draft read as).
 *
 * CHECK ROUND (2026-10-29, a second agent, every source refetched, every frame, beat, state, still and strip rendered
 * feathered at rest and looked at). Facts: the home caption says "stayed on the market", FRED's own words (it read the
 * series as homes still unsold); crypto "usually exists only on computers" (FTC "generally exists only
 * electronically", not "only online"); gold "can" be bought as coins or bars (FINRA's bulletin; "Many people" was on
 * no page); the Correlation card and screen 11 say "didn't always" (both were false for 2000, when both fell).
 * Reader: screen 3 says "A share of stock", since later screens say shares; coffee left Learn, so screen 9 is a
 * transfer, not a match with the definition; the Commodity and Alternative investment asks no longer restate their
 * definitions; "eat a gain" became "shrink a gain"; the takeaway names its subject. Art: screen 9 has a three-niche wall
 * (no empty niche) and an open coffee sack (the tied one read as a money bag); screen 2's strip is framed higher so
 * the seller's head is whole; screen 10's painting stands on the floor, off the open box's door.
 *
 * STANDS ALONE. It is lesson 1 of its pathway, so a learner may meet Sid, Sriyan and Deon here first: beat 1
 * introduces them in one line, stocks and bonds get one plain card (screen 3) for a learner who has never met them,
 * nothing points at another course, and nothing is asked that this lesson has not shown. The canon is kept: Deon
 * runs Moon Tees, a T-shirt shop on Elm Street (drawn with Corporate Finance's shop frame, unchanged); Sid is the
 * bold one who goes with a hunch and owns things (he buys the tee, then a gold coin); Sriyan is the careful one
 * (he asks whether Sid could sell it fast).
 *
 * THE IDEA, one per screen, each shown in a picture, then named, then used, each building on the last: things
 * people buy besides stocks, bonds and cash (ALTERNATIVE INVESTMENTS: a collectible, gold, which is a COMMODITY,
 * real estate, crypto); how fast each can be sold for a fair price (LIQUIDITY, the story's turning point); whether
 * two prices move in step (CORRELATION, gold and big US stocks in three real years), and why people spread money
 * across things that do not (DIVERSIFICATION, the same years); what each costs to keep (storage, insurance, taxes,
 * worked through with Sid's gold coin, then faded into a problem).
 *
 * WHAT LATER LESSONS ASSUME (lessons 2 to 25 stay synced; grep of courses/alternativeInvestments.ts): the umbrella
 * word alternative investment (L7, L8, L10, L14, L16 to L25, never defined after L1: screens 3 and 8); liquidity and
 * illiquid (L2's "daily liquidity", L5 to L13, L17, L20; no later lesson defines it: screen 4, its explain line,
 * screen 8); correlation (L4's "0.03 correlation" with no definition, L7, L9's correlation matrix, L10: screens 6
 * and 8); commodity (L4 is "Commodities & Futures Trading" and never defines it: screens 3 and 8); collectibles
 * (L7), real estate (L2) and crypto (L3) as categories (beat 5, screen 3); diversification (L2's "instant
 * diversification", L5, L6, L9, L10, L17, L18, L25 in the phone view, and no lesson defines it: screen 6's third
 * card, screen 8, screen 11's reason, challenge 5). The first build showed that idea without its name; the review
 * round named it, because lesson 2 uses the word on its first screens.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it:
 *  - FINRA, "Liquid Alts Are Not Your Typical Funds" (2023-06-22): alt funds "might invest in assets such as global
 *    real estate, commodities, futures, leveraged loans ... all of which offer exposure beyond traditional stocks,
 *    bonds and cash". https://www.finra.org/investors/alerts/alternative-funds-are-not-your-typical-mutual-funds
 *  - FINRA, "Alternative and Emerging Products": there is "no formal definition"; such products "can be illiquid,
 *    and you may be unable to sell or only able to do so at a significant loss"; "Because fees are often high ...
 *    they can erode, and even evaporate, gains."
 *    https://www.finra.org/investors/investing/investment-products/alternative-and-emerging-products
 *  - FINRA, "Futures and Commodities": "Commodities are the basic goods that make up everyday life": "metals such as
 *    copper, gold and silver", "crude oil and natural gas", "wheat and coffee", "pork and cattle"; investing in them
 *    directly "can also involve logistics such as transportation and storage, as well as insurance"; "With retail
 *    investors, direct investment in commodities is often in various precious metals such as gold and silver."
 *    https://www.finra.org/investors/investing/investment-products/futures-and-commodities
 *  - SEC investor.gov glossary, "Liquidity (or Marketability)": "how easily or quickly a security can be bought or
 *    sold"; "Liquid investments can be sold readily and without paying a hefty fee to get money when it is needed";
 *    "Stocks with low liquidity may be difficult to sell and may cause you to take a bigger loss if you cannot sell
 *    the shares when you want to." (investor.gov refuses the checker's WebFetch with a 403; read once with curl,
 *    2026-10-28.) https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability
 *  - FTC, "What To Know About Cryptocurrency and Scams" (May 2022): "a type of digital currency that generally exists
 *    only electronically"; "The value of a cryptocurrency can change rapidly, even changing by the hour. And the
 *    amount of the change can be significant." https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams
 *  - IRS, "Investments in collectibles in individually directed qualified plan accounts" (reviewed 2026-07-03):
 *    collectibles include "Any work of art", "Any rug or antique", "Any metal or gem", "Any stamp or coin".
 *    https://www.irs.gov/retirement-plans/investments-in-collectibles-in-individually-directed-qualified-plan-accounts
 *  - NYU Stern (Damodaran), histretSP, updated 2026-01-05, "S&P 500 (includes dividends)" and "Gold*": 2000 -9.03% and
 *    -5.44%; 2008 -36.55% and +4.32%; 2013 +32.15% and -27.61%, shown rounded (-9%, -5%, -37%, +4%, +32%, -28%).
 *    https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 *  - FRED (Federal Reserve Bank of St. Louis), MEDDAYONMARUS, "Housing Inventory: Median Days on Market in the United
 *    States", source Realtor.com: 61 for Sep 2026 (updated 2026-10-01); the notes define it as "The median number of
 *    days property listings spend on the market", counted "from list date to closing, pending, or off-market date
 *    depending on data availability". https://fred.stlouisfed.org/series/MEDDAYONMARUS
 *  - FINRA, "Investor Bulletin: 10 Things to Ask Before Buying Physical Gold, Silver or Other Metals" (2024-03-20):
 *    physical gold is bought as "coins or ingots"; costs can include storage and insurance fees; "A dealer will always
 *    sell metal above the spot price and buy it back below the spot price."
 *    https://www.finra.org/investors/insights/buying-physical-gold-or-other-metals
 *  - CFPB, "Figure out how much you want to spend" (modified 2026-02-18): "Some expenses like taxes and insurance can
 *    go up over time." "Remember to budget for home maintenance, repairs, and utilities".
 *    https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/
 *  - FINRA, "Asset Allocation and Diversification": "uncorrelated," meaning assets "react to economic events in ways
 *    independent of other assets"; "Different categories of investments respond to changing economic and political
 *    conditions in different ways"; owning different kinds raises "the probability that some of your investments
 *    will provide satisfactory returns even if others are flat or losing value".
 *    https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification
 *  - SEC investor.gov glossary, "Diversification": "The strategy involves spreading your money among various
 *    investments in the hope that if one loses money, the others will make up for those losses." (Read with curl,
 *    2026-10-29, as the liquidity entry.) https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification
 *    FINRA's page above adds that it spreads investments "both among and within different asset classes".
 *  - SEC, "Stocks vs. Bonds": "If you buy stock, you become an "owner" of the company." "When you buy a bond, you are
 *    loaning money to the company." https://www.sec.gov/rss/your_money/stocks_vs_bonds.htm
 *  - FINRA, "Bonds": bonds are "issued by a corporation, government, federal agency or other organization".
 *    https://www.finra.org/investors/investing/investment-products/bonds
 *  - Design: the IF lessons' research base (concreteness fading; a worked example, then the same problem faded; one
 *    story carrying every example; quizzing with one-sentence reasons; a deep "why" question), as if1.ts and if4.ts.
 *
 * LEFT OUT ON PURPOSE (the raw lesson's): every Yale figure (80%, $41.4 billion, 13.7% a year for 36 years, the pie)
 * and the endowment model (L9, L10 teach it); the $13 trillion market and its $4.7T and $3.8T split (no primary
 * source given); "gold rose 25% while stocks fell 57%" in 2008 (calendar 2008 was gold +4.32% and the S&P 500 -36.55%,
 * NYU Stern) and gold's "0.03 correlation" (no primary source); the 2 to 4% illiquidity premium (L20 defines the
 * term); accredited investor thresholds (L24 defines them; L5 and L6 restate them where they use them); due diligence
 * (L19's topic); private equity and hedge funds (L5, L6; not open to a 13 year old and needing words not taught
 * here); the 50% slider, the "advisor recommends 30%" scenario, the uncle's retirement quiz and the challenge's "MOST
 * appropriate" mix, all advice-shaped (3.3).
 *
 * ONE WORD PER IDEA: "alternative investment" once named (shown first as "things people buy besides stocks and
 * bonds"); "collectible" for rare things (beat 5); "commodity" for a basic good; "sell fast" and "the right buyer"
 * before "liquidity"; "move in step" before "correlation"; "costs to keep" for storage, insurance, taxes and repairs;
 * "gain value" (never appreciate or return); "big US stocks" for the S&P 500; "shares" for pieces of a company.
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1. The lead
 * registers it there and its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/ai1-story.ts (Deon is drawn INTO cf1's shop frame at its DEON_AT; the flea market's seller
 * is drawn into the market frames at SELLER_AT, ai1-places.ts). Pure data: no React Native imports, so the pins load
 * it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'ai1';
const deckId = (screen: number) => `native:alternative-investments:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums the
 * lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Sid's tee: what he paid, and the best offer a week later. */
const TEE_PAID = 40;
const TEE_OFFER = 25;
/** Screen 7, the worked example: Sid's gold coin, a bank box for 3 years, then a sale. */
const COIN_PAID = 500;
const BOX_FEE = 30;
const BOX_YEARS = 3;
const FEES = BOX_FEE * BOX_YEARS; // 90
const COIN_SOLD = 570;
const COIN_BEHIND = COIN_PAID + FEES - COIN_SOLD; // 20, the answer
/** Screen 10, the same rule faded: a painting and its insurance. */
const ART_COST = 800;
const ART_INSURE = 50;
const ART_YEARS = 4;
const ART_FEES = ART_INSURE * ART_YEARS; // 200
const ART_SOLD = 950;
const ART_GAIN = ART_SOLD - ART_COST; // 150, the "costs ignored" slip
const ART_BEHIND = ART_COST + ART_FEES - ART_SOLD; // 50, the answer
/** Challenge 3, the same rule with no story names, and it comes out ahead this time. */
const STAMP_COST = 200;
const STAMP_INSURE = 10;
const STAMP_YEARS = 5;
const STAMP_SOLD = 260;
const STAMP_GAIN = STAMP_SOLD - STAMP_COST; // 60
const STAMP_FEES = STAMP_INSURE * STAMP_YEARS; // 50
const STAMP_AHEAD = STAMP_GAIN - STAMP_FEES; // 10, the answer
/** $1,200 style, without toLocaleString (its output depends on the engine's Intl data). */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/*
 * THE REAL NUMBERS (NYU Stern histretSP, updated 2026-01-05): big US stocks (the S&P 500 with dividends) and gold,
 * three calendar years, rounded to whole percents. A year where both fell, one where they split, one the other way.
 * https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
 */
const YEARS = {
  2000: { stocks: '-9%', gold: '-5%' }, // -9.03%, -5.44%
  2008: { stocks: '-37%', gold: '+4%' }, // -36.55%, +4.32%
  2013: { stocks: '+32%', gold: '-28%' }, // +32.15%, -27.61%
} as const;
/** FRED MEDDAYONMARUS, Sep 2026: a US home listing's median days on the market (Realtor.com). Not a $ or % figure. */
const HOME_DAYS = 61;

/*
 * THE STAGE (spec.md section 4). Sriyan on the LEFT facing right; Sid on the RIGHT facing left; Deon drawn into the
 * shop frame in the middle; the flea market's seller drawn into the market frames behind his table. Things change
 * hands from one side only, so no hand-off ever crosses a body.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand the column at x 59 on rows 34..35. */
const SID = at(59, Y);
/*
 * A held thing rests just OUTSIDE the hand, touching it edge to edge, so no prop ever overlaps a body and the motion
 * pin needs no allowance for it.
 */
const SID_TEE = at(51, Y + 10); // the 8-wide tee
const SID_COIN = at(53, Y + 10); // a 6-wide coin
/** Where money and the tee change hands at the market: on the table's right end, in front of the seller. */
const HANDOFF = at(46, 31);
/** The seller's small offer coin, slid out across the table toward Sid. */
const OFFER_FROM = at(41, 33);
const OFFER_AT = at(45, 33);
/** Pixel Atlas: right of the shop's moon sign, clear of the shirt case; in the open sky over the rack at the market. */
const ATLAS_SHOP = at(44, 5);
const ATLAS_MARKET = at(8, 6);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** The gallery's four niches (ai1-places.ts NICHES) and the 12x12 thing each holds, at (+1, +3). */
const NICHE_X = [5, 23, 41, 59] as const;
const niche = (k: number) => at(NICHE_X[k] + 1, 23);
const atlasOverNiche = (k: number) => at(NICHE_X[k] + 1, 5);
/** Screen 9's three-niche wall (ai1-places.ts NICHES_3), the thing in each at (+1, +3). */
const NICHE3_X = [11, 33, 55] as const;
const niche3 = (k: number) => at(NICHE3_X[k] + 1, 23);
/** The shelf's three spots (ai1-places.ts SHELF_SPOTS), and Atlas over each. */
const SPOT = [at(6, 23), at(34, 23), at(62, 23)] as const;
const atlasOverSpot = (k: number) => at(SPOT[k].x, 5);
/** The ledge: a thing on each plinth, its arrow beside it (big arrows 11 tall from row 24, small 5 tall from 27). */
const LEDGE = [at(10, 24), at(46, 24)] as const;
const ARROW_BIG = (k: number) => at(k ? 60 : 24, 24);
const ARROW_SMALL = (k: number) => at(k ? 60 : 24, 27);
/** The vault: the open box's inside, the tray where the yearly fees land. */
const BOX = at(17, 22);
const FEE_TRAY = at(6, 33);
/** A painting standing on the vault floor (screen 10): its frame's last row on row 43, clear of the open box. */
const FLOOR_ART = at(34, 33);
/** Labels: the floor lane (y 46, rows 46 to 52), a gallery lane under the niches and shelf (y 41), the sky (y 13). */
const FLOOR = 46;
const UNDER = 41;
const SKY = 13;
const label = (id: string, text: string, x: number, y = FLOOR, tone: StoryLabel['tone'] = 'ink'): StoryLabel => ({ id, text, at: at(x, y), tone });

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a choice comes before any word
// (concreteness fading), and the tee carries every example after it. The turning point is beat 4: two big pills,
// what Sid paid and what one buyer offers a week later.
// FINRA "Alternative and Emerging Products": such things "can be illiquid, and you may be unable to sell or only
// able to do so at a significant loss". https://www.finra.org/investors/investing/investment-products/alternative-and-emerging-products
// IRS: collectibles include "Any work of art", "Any rug or antique", "Any stamp or coin" (beat 5's "collectibles").
// https://www.irs.gov/retirement-plans/investments-in-collectibles-in-individually-directed-qualified-plan-accounts
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: "Sid's rare tee",
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: "Sid's rare tee",
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line a learner who starts here needs: who they are, and where (canon, pf1.ts and if16.ts).
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street.',
            a11y: 'Inside Moon Tees at night. Deon stands behind the counter under the moon sign. Sriyan walks in from the left and Sid from the right. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1000 },
            ],
          },
          {
            frame: 'market',
            // "Hoping it'll be worth more one day": the reason people buy an alternative, said before its name.
            caption: `At a flea market, Sid finds a rare old tee for ${usd(TEE_PAID)}. He buys it, hoping it'll be worth more one day.`,
            a11y: "At a night flea market, Sid walks up to a striped stall with a gold coin and sets it on the table. The seller hands him a faded orange tee.",
            cast: [
              still('atlas', ATLAS_MARKET),
              // The coin rides his hand on the walk: the same start, length, gait and offset as his walk, so it is
              // "carried" (coin-sid-walk gives it his walk clock and 1px bob).
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'coin-sid', do: 'enter', walk: true, from: at(OFF_R - 6, Y + 10), at: SID_COIN, ms: 900 },
              { actor: 'coin-sid', do: 'slide', at: HANDOFF, atMs: 1300, ms: 450 },
              { actor: 'coin-sid', do: 'exit', atMs: 1800 },
              // An `enter` from the handoff spot after the coin has gone, so the two never share the table.
              { actor: 'tee', do: 'enter', from: HANDOFF, at: SID_TEE, atMs: 2100, ms: 450 },
              { actor: 'glint', do: 'play', at: at(53, 32), atMs: 2650 },
            ],
          },
          {
            frame: 'shop',
            // Sriyan, the careful one, asks the question beat 4 answers.
            caption: 'Back at Moon Tees, Deon says collectors may pay a lot for rare tees. Sriyan asks: could Sid sell it fast?',
            a11y: 'Back in Moon Tees, Sid holds up his orange tee, and it glints. Deon looks on from the counter, and Sriyan stands on the left. Atlas hops.',
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('sid', SID),
              still('tee', SID_TEE),
              { actor: 'glint', do: 'play', at: at(53, 32), atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1000 },
            ],
          },
          {
            frame: 'market-rain',
            // The turning point, made big: two pills, what he paid against what he is offered. The words say it
            // without the figures (say it once: a figure lives on the picture or in the words, never both). "Wants",
            // not "needs": beat 5 has him keep the tee, and a need left hanging read as a gap (check round).
            caption: 'A week later, Sid wants cash fast. But the best offer for his tee is way less than he paid.',
            a11y: 'A week later in the rain, Sid walks back to the stall holding his tee. The seller slides a small coin across the table: he paid 40 dollars, the offer is 25.',
            labels: [label('offer', `Offer ${usd(TEE_OFFER)}`, 26, FLOOR, 'warn'), label('paid', `Paid ${usd(TEE_PAID)}`, 53)],
            cast: [
              still('atlas', ATLAS_MARKET),
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'tee', do: 'enter', walk: true, from: at(OFF_R - 8, Y + 10), at: SID_TEE, ms: 900 },
              { actor: 'coin-offer', do: 'enter', from: OFFER_FROM, at: OFFER_AT, atMs: 1300, ms: 500 },
              { actor: 'atlas', do: 'play', at: ATLAS_MARKET, atMs: 1900 },
            ],
          },
          {
            frame: 'gallery',
            // "Collectibles" named on the thing the learner has just watched; the other three are shown, then each
            // is named on screen 3. FINRA "Liquid Alts": "global real estate, commodities ... beyond traditional
            // stocks, bonds and cash". https://www.finra.org/investors/alerts/alternative-funds-are-not-your-typical-mutual-funds
            caption: 'Sid keeps it for now. Things like his tee are collectibles. People also buy gold, homes and crypto, hoping they gain value.',
            a11y: "Atlas's gallery: four lit niches. Atlas floats along as Sid's orange tee, gold bars, a little house and a teal crypto coin appear, one in each.",
            cast: [
              still('atlas', atlasOverNiche(0)),
              { actor: 'tee-big', do: 'stamp', at: niche(0), atMs: 200 },
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(1), atMs: 500, ms: 500 },
              { actor: 'gold-bars', do: 'stamp', at: niche(1), atMs: 1000 },
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(2), atMs: 1300, ms: 500 },
              { actor: 'house', do: 'stamp', at: niche(2), atMs: 1800 },
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(3), atMs: 2100, ms: 500 },
              { actor: 'crypto', do: 'stamp', at: niche(3), atMs: 2600 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, the story's turning point ────────────────────────────────────────── */
// Recall and understand: what the low offer means. The wrong options are real beliefs a 13 year old might draw from
// it: old things always lose value; the tee was never rare. investor.gov "Liquidity": low liquidity "may cause you
// to take a bigger loss if you cannot sell the shares when you want to".
// https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: Sid paid ${usd(TEE_PAID)} for the tee. A week later, the best offer was ${usd(TEE_OFFER)}. What did that show?`,
  options: ['Selling fast can mean taking less', 'Old tees always lose value over time', 'The tee was never really rare'],
  correct: 0,
  explanationCorrect: 'Right. To sell fast, Sid had to take what buyers offered that day. A collector who wants it might pay more, but finding one takes time.',
  explanationWrong: 'It showed that selling fast can mean taking less. Few buyers wanted the tee that day, and finding a collector who does takes time.',
  explainWhenRight: true,
  // The rainy night the question names, Sid holding the tee. No labels: the two prices are in the question. Framed
  // four rows higher than the default band (the same 32 rows; Sid's feet stay clear of the bottom fade), so the
  // seller's whole head, the awning's hem and the rain at the sides are in the strip (check round: the default band
  // cut the top of his head).
  scene: {
    artKey: ART,
    frame: 'market-rain',
    band: [14, 46],
    a11y: "In the rain at the flea market, Sid holds his rare orange tee in front of the seller's striped stall.",
    cast: [still('sid', SID), still('tee', SID_TEE)],
  },
};

/* ── Screen 3: beyond stocks and bonds ───────────────────────────────────────────────────────── */
// First the two things this pathway goes beyond, in one plain card (a learner may open this pathway first), then the
// gallery lights one more kind per chip, then the umbrella word and the commodity word are named.
// SEC "Stocks vs. Bonds": "If you buy stock, you become an "owner" of the company." "When you buy a bond, you are
// loaning money to the company." https://www.sec.gov/rss/your_money/stocks_vs_bonds.htm
// FINRA "Bonds": "issued by a corporation, government, federal agency or other organization".
// https://www.finra.org/investors/investing/investment-products/bonds
// FINRA "Futures and Commodities" (gold is a commodity; "the basic goods that make up everyday life"; retail buyers
// most often hold "various precious metals such as gold and silver"). https://www.finra.org/investors/investing/investment-products/futures-and-commodities
// FTC "What To Know About Cryptocurrency": "generally exists only electronically"; value "can change rapidly, even
// changing by the hour. And the amount of the change can be significant." https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams
// FINRA "Liquid Alts" (real estate and commodities "beyond traditional stocks, bonds and cash"); FINRA "Alternative
// and Emerging Products" ("no formal definition", hence "like" in the term card, never a full list).
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'The big idea',
  title: 'Beyond stocks and bonds',
  cards: [
    {
      kind: 'idea',
      title: 'First, stocks and bonds',
      // "A share of stock": screens 4, 5, 9 and the challenge say "shares", so the word is met here first (check round).
      body: 'A share of stock is a piece of a company. A bond is a loan to a company or a government.',
      scene: { archetype: 'split', accent: 'green', explain: 'Cash is money you hold, or keep in a bank.', story: { artKey: ART, still: 'basics' } },
    },
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Atlas's gallery",
        artKey: ART,
        footer: 'Sources: FINRA (commodities, real estate) and the FTC (crypto).',
        // Cumulative: Sid's tee is lit from the start (beat 5), and each chip lights one more niche, so the last
        // state is the whole gallery. One label per state, the newly lit niche's: four pills would crowd the lane.
        states: [
          {
            chip: 'Gold',
            frame: 'gallery',
            // Coffee is left out of Learn so screen 9 asks about a basic good the learner has not been shown. "Coins
            // or bars": FINRA's bulletin on physical gold ("coins or ingots"); the first wording, "Many people", was on no
            // source page (check round).
            caption: 'Gold is a commodity: a basic good, like oil or wheat. People can buy it as coins or bars.',
            a11y: "Atlas floats over the second niche as gold bars appear in it, beside Sid's orange tee in the first.",
            labels: [label('kind', 'Commodity', 17, UNDER, 'accent')],
            cast: [
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(1) },
              still('tee-big', niche(0)),
              { actor: 'gold-bars', do: 'stamp', at: niche(1), atMs: 300 },
            ],
          },
          {
            chip: 'Homes',
            frame: 'gallery',
            caption: 'Real estate is land and buildings. An owner can rent a home out for money, or sell it later.',
            a11y: 'Atlas floats over the third niche as a little house with a lit window appears in it, next to the tee and the gold.',
            labels: [label('kind', 'Real estate', 36, UNDER, 'accent')],
            cast: [
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(2) },
              still('tee-big', niche(0)),
              still('gold-bars', niche(1)),
              { actor: 'house', do: 'stamp', at: niche(2), atMs: 300 },
            ],
          },
          {
            chip: 'Crypto',
            frame: 'gallery',
            // FTC: "generally exists only electronically", so "usually" and "on computers" ("only online" overstated it).
            caption: 'Crypto is digital money that usually exists only on computers. Its price can change a lot within an hour.',
            a11y: 'Atlas floats over the last niche as a teal crypto coin appears and spins. All four niches are lit.',
            labels: [label('kind', 'Crypto', 57, UNDER, 'accent')],
            cast: [
              { actor: 'atlas', do: 'slide', at: atlasOverNiche(3) },
              still('tee-big', niche(0)),
              still('gold-bars', niche(1)),
              still('house', niche(2)),
              { actor: 'crypto', do: 'stamp', at: niche(3), atMs: 300 },
              { actor: 'crypto', do: 'play', at: niche(3), atMs: 1100 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Alternative investment',
      // "Like" two examples, never a complete list: FINRA says there is "no formal definition". (The first draft
      // ended "Gold and rare tees are two.", which a 13 year old reread stopped at: two what?)
      plain: 'Anything besides stocks, bonds and cash that people buy hoping it gains value, like gold or a rare tee.',
      scene: { archetype: 'spread', accent: 'green', explain: "Sid's tee is one. So are gold, homes and crypto.", story: { artKey: ART, still: 'four' } },
    },
    {
      kind: 'term',
      term: 'Commodity',
      // FINRA's own examples, in FINRA's order; coffee is held back for screen 9 (check round). The explain line is
      // FINRA "Futures and Commodities": "With retail investors, direct investment in commodities is often in
      // various precious metals such as gold and silver."
      plain: 'A basic good, like gold, silver, oil or wheat.',
      scene: { archetype: 'scale', accent: 'green', explain: 'When regular people buy a commodity to keep, it is often gold or silver.', story: { artKey: ART, still: 'commodities' } },
    },
  ],
};

/* ── Screen 4: how fast does it sell? ────────────────────────────────────────────────────────── */
// The story's turning point, generalised: a share of a big company, Sid's tee, a home, side by side, each with how
// long it takes to sell. The tee's spot gets no time at all ("Needs a buyer"): nobody can say how long, and the
// picture never claims a number the words do not. The home's 61 days is FRED's real median.
// investor.gov "Liquidity": "Liquid investments can be sold readily"; a stock's liquidity is "how rapidly shares of
// a stock can be bought or sold without substantially impacting the stock price".
// https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability
// FRED MEDDAYONMARUS, 61 days in Sep 2026 (Realtor.com). https://fred.stlouisfed.org/series/MEDDAYONMARUS
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Selling',
  title: 'How fast does it sell?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Time to sell',
        artKey: ART,
        footer: 'Example tee. Home data: Realtor.com via the St. Louis Fed (FRED), Sept 2026.',
        states: [
          {
            chip: 'Stocks',
            frame: 'shelf',
            caption: 'Shares of big companies can usually be sold quickly, on any day the stock market is open.',
            a11y: 'Atlas floats over the first spot on the shelf as a share paper with a gold seal appears there, marked fast.',
            labels: [label('fast', 'Fast', 6, UNDER, 'accent')],
            cast: [{ actor: 'atlas', do: 'slide', at: atlasOverSpot(0) }, { actor: 'share', do: 'stamp', at: SPOT[0], atMs: 300 }],
          },
          {
            chip: "Sid's tee",
            frame: 'shelf',
            caption: "A rare tee needs the right buyer. Selling it fast can mean taking less, like Sid's low offer.",
            a11y: "Sid's orange tee appears in the middle spot, marked needs a buyer. The share paper still stands at the first spot.",
            labels: [label('fast', 'Fast', 6, UNDER), label('buyer', 'Needs a buyer', 21, UNDER, 'accent')],
            cast: [{ actor: 'atlas', do: 'slide', at: atlasOverSpot(1) }, still('share', SPOT[0]), { actor: 'tee-big', do: 'stamp', at: SPOT[1], atMs: 300 }],
          },
          {
            chip: 'A home',
            frame: 'shelf',
            // FRED's notes: "The median number of days property listings spend on the market", counted "from list
            // date to closing, pending, or off-market date". So "stayed on the market", the source's own words (the
            // first wording, "had been waiting", read it as homes still unsold). "About two months" is 61 days, the label.
            caption: 'A home is slower. In Sept 2026, a typical US home for sale stayed on the market about two months.',
            a11y: 'A little house appears in the last spot, marked 61 days. The share paper and the tee stand beside it.',
            labels: [label('fast', 'Fast', 6, UNDER), label('buyer', 'Needs a buyer', 21, UNDER), label('days', `${String(HOME_DAYS)} days`, 55, UNDER, 'accent')],
            cast: [
              { actor: 'atlas', do: 'slide', at: atlasOverSpot(2) },
              still('share', SPOT[0]),
              still('tee-big', SPOT[1]),
              { actor: 'house', do: 'stamp', at: SPOT[2], atMs: 300 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Liquidity',
      // investor.gov's two halves in plain words: how quickly, and without a big hit to the price.
      plain: 'How fast you can sell something for cash without cutting its price much.',
      // "Illiquid": the word lessons 5 to 20 use, glossed here once.
      scene: { archetype: 'liquidity', accent: 'green', explain: 'Hard-to-sell things are called illiquid.', story: { artKey: ART, still: 'liquid' } },
    },
  ],
};

/* ── Screen 5: quick check, apply liquidity to new things ────────────────────────────────────── */
// Apply rung: three new things, none of them the story's. The trap is the house, a thing most kids think of as
// "worth a lot". investor.gov "Liquidity" (above); FRED's two months (screen 4).
const s5: NativeChoiceStep = {
  type: 'microCheck',
  question: "Which of these can usually be sold fastest, for about what it's worth?",
  options: ['Shares of a big company', 'A rare signed comic book', 'A small house to rent out'],
  correct: 0,
  explanationCorrect: "Right. Big companies' shares usually sell quickly on any market day. A rare comic needs the right buyer, and a home often takes months.",
  explanationWrong: "It's the shares. They usually sell quickly on any market day. A rare comic needs the right buyer, and a home often takes months to sell.",
  explainWhenRight: true,
  // The three side by side on the shelf, in an order that is NOT screen 4's fast to slow, so the picture gives
  // nothing away. No labels.
  scene: {
    artKey: ART,
    frame: 'shelf',
    a11y: 'Three things on a lit shelf: a rare signed comic book, a little house and a share paper with a gold seal.',
    cast: [still('comic', SPOT[0]), still('house', SPOT[1]), still('share', SPOT[2])],
  },
};

/* ── Screen 6: do they move together? ────────────────────────────────────────────────────────── */
// Three real years, chosen to break both easy beliefs: 2000 (both fell, so gold does not always rise when stocks
// fall) and 2013 (they split the other way). Arrows are ORDINAL, small under 10% and big over 25%, never drawn to
// scale; the labels carry the figures, the captions the meaning (say it once). NYU Stern histretSP (above).
// FINRA "Asset Allocation and Diversification": "uncorrelated" assets "react to economic events in ways independent
// of other assets"; owning different kinds raises "the probability that some of your investments will provide
// satisfactory returns even if others are flat or losing value". https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Ups and downs',
  title: 'Do they move together?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Stocks and gold',
        artKey: ART,
        footer: 'Source: NYU Stern (S&P 500 with dividends, and gold). The past is no promise.',
        states: [
          {
            chip: '2000',
            frame: 'ledge',
            caption: 'In 2000, big US stocks lost money. Gold lost money too.',
            a11y: 'A share paper and gold bars stand on two plinths. A small amber down arrow appears beside each: stocks fell 9 percent, gold 5 percent.',
            labels: [label('stock', `Stocks ${YEARS[2000].stocks}`, 8, FLOOR, 'warn'), label('gold', `Gold ${YEARS[2000].gold}`, 44, FLOOR, 'warn')],
            cast: [
              still('atlas', at(34, 5)),
              still('share', LEDGE[0]),
              still('gold-bars', LEDGE[1]),
              { actor: 'stock-down-small', do: 'stamp', at: ARROW_SMALL(0), atMs: 300 },
              { actor: 'gold-down-small', do: 'stamp', at: ARROW_SMALL(1), atMs: 500 },
            ],
          },
          {
            chip: '2008',
            frame: 'ledge',
            caption: 'In 2008, stocks lost much more. But this time, gold went up a little.',
            a11y: 'A big amber down arrow beside the share paper, stocks down 37 percent, and a small green up arrow beside the gold, up 4 percent.',
            labels: [label('stock', `Stocks ${YEARS[2008].stocks}`, 8, FLOOR, 'warn'), label('gold', `Gold ${YEARS[2008].gold}`, 44, FLOOR, 'accent')],
            cast: [
              still('atlas', at(34, 5)),
              still('share', LEDGE[0]),
              still('gold-bars', LEDGE[1]),
              { actor: 'stock-down-big', do: 'stamp', at: ARROW_BIG(0), atMs: 300 },
              { actor: 'gold-up-small', do: 'stamp', at: ARROW_SMALL(1), atMs: 500 },
            ],
          },
          {
            chip: '2013',
            frame: 'ledge',
            caption: "In 2013, stocks went up a lot, and gold went down a lot. They didn't move in step.",
            a11y: 'A big green up arrow beside the share paper, stocks up 32 percent, and a big amber down arrow beside the gold, down 28 percent.',
            labels: [label('stock', `Stocks ${YEARS[2013].stocks}`, 8, FLOOR, 'accent'), label('gold', `Gold ${YEARS[2013].gold}`, 44, FLOOR, 'warn')],
            cast: [
              still('atlas', at(34, 5)),
              still('share', LEDGE[0]),
              still('gold-bars', LEDGE[1]),
              { actor: 'stock-up-big', do: 'stamp', at: ARROW_BIG(0), atMs: 300 },
              { actor: 'gold-down-big', do: 'stamp', at: ARROW_BIG(1), atMs: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Correlation',
      // "Two things, like two prices": the vocab ask uses two sales, so the word is not tied to prices only. The
      // explain line says "didn't always" (check round: "didn't move in step in those years" was false for 2000).
      plain: "How closely two things, like two prices, rise and fall together. When it's low, each often goes its own way.",
      scene: { archetype: 'swing', accent: 'green', explain: "Gold and big US stocks didn't always move in step.", story: { artKey: ART, still: 'apart' } },
    },
    {
      kind: 'term',
      // The word lessons 2, 5, 6, 9, 10, 17, 18 and 25 use and none defines, named on the idea the toggle just
      // showed. investor.gov "Diversification": "spreading your money among various investments in the hope that if
      // one loses money, the others will make up for those losses". Said as what people do and hope for, never as
      // what to do (3.3). "Many different things", not "kinds": FINRA counts spreading "within" a kind too
      // (the vocab ask's many companies). The first build had this as an idea card, "Why it matters", unnamed.
      // https://www.investor.gov/introduction-investing/investing-basics/glossary/diversification
      term: 'Diversification',
      plain: 'Spreading money across many different things, hoping that if one loses money, others make up for it.',
      scene: { archetype: 'shield', accent: 'green', explain: 'In 2008, stocks fell hard while gold rose a little.', story: { artKey: ART, still: 'mix' } },
    },
  ],
};

/* ── Screen 7: what it costs to keep ─────────────────────────────────────────────────────────── */
// The worked example screen 10 fades into a problem: Sid's gold coin gains in price but loses to its storage fees.
// The three labels are the whole sum (paid, fees, sold); the last caption states the answer, $570 - $500 - $90.
// FINRA "Futures and Commodities": holding them directly "can also involve logistics such as transportation and
// storage, as well as insurance". https://www.finra.org/investors/investing/investment-products/futures-and-commodities
// CFPB: for a home, "taxes and insurance can go up over time", and "home maintenance, repairs, and utilities".
// https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/
// FINRA "Alternative and Emerging Products": fees "can erode, and even evaporate, gains".
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Costs',
  title: 'What it costs to keep',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's gold coin",
        artKey: ART,
        footer: 'Example numbers. FINRA: gold you hold yourself can mean storage and insurance costs.',
        states: [
          {
            chip: 'Buy it',
            frame: 'vault',
            // "Let's say": a made-up number said as one, never a bare "Say", which reads as an instruction.
            caption: "Let's say Sid buys a gold coin, hoping its price goes up.",
            a11y: "In a bank's vault, a shiny gold coin appears in Sid's hand. He paid 500 dollars for it.",
            labels: [label('paid', `Paid ${usd(COIN_PAID)}`, 30)],
            cast: [still('sid', SID), { actor: 'gold-coin', do: 'enter', at: SID_COIN, atMs: 200, ms: 400 }],
          },
          {
            chip: 'Keep it',
            frame: 'vault',
            caption: `A bank keeps it in a locked box for ${usd(BOX_FEE)} a year. After ${String(BOX_YEARS)} years, those fees add up.`,
            a11y: 'The coin slides from Sid into an open deposit box and disappears inside. Three small coins appear on the steel tray, one for each year.',
            labels: [label('fees', `Fees ${usd(FEES)}`, 5, FLOOR, 'warn'), label('paid', `Paid ${usd(COIN_PAID)}`, 30)],
            cast: [
              still('sid', SID),
              still('gold-coin', SID_COIN),
              { actor: 'gold-coin', do: 'slide', at: BOX, ms: 700 },
              { actor: 'gold-coin', do: 'exit', atMs: 800 },
              { actor: 'fee', do: 'count', n: BOX_YEARS, perRow: BOX_YEARS, at: FEE_TRAY, atMs: 1100, derivedFrom: `${String(BOX_YEARS)} years` },
            ],
          },
          {
            chip: 'Sell it',
            frame: 'vault',
            caption: `Gold went up, so he sells it for more than he paid. But after the fees, he's ${usd(COIN_BEHIND)} behind.`,
            a11y: "The gold coin comes back out of the box to Sid's hand, and he sells it for 570 dollars. The three fee coins stay on the tray.",
            labels: [label('fees', `Fees ${usd(FEES)}`, 5, FLOOR, 'warn'), label('paid', `Paid ${usd(COIN_PAID)}`, 30), label('sold', `Sold ${usd(COIN_SOLD)}`, 50, SKY, 'accent')],
            cast: [
              still('sid', SID),
              { actor: 'fee', do: 'count', instant: true, n: BOX_YEARS, perRow: BOX_YEARS, at: FEE_TRAY },
              // An `enter`, so on a re-tap the coin hides at once instead of sliding back from Sid's hand.
              { actor: 'gold-coin', do: 'enter', from: BOX, at: SID_COIN, atMs: 300, ms: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: 'Costs to keep',
      // CFPB (taxes, insurance, repairs) and FINRA (storage), in the deck's word "keep". "Shrink a gain" is FINRA's
      // "erode" in plain words ("eat a gain" was an idiom a 13 year old reread stumbled on, check round).
      body: 'Homes cost taxes, insurance and repairs. Gold may cost storage. These can shrink a gain.',
      scene: { archetype: 'fee', accent: 'green', explain: 'A rare tee costs little to keep, if it stays clean and dry.', story: { artKey: ART, still: 'costs' } },
    },
    {
      kind: 'takeaway',
      // The lesson's three lenses in one line, and nothing in it is ranked or recommended (CONSTITUTION 3.3). It
      // names its subject ("Each has its own mix" left a card on its own asking: each what?, check round).
      body: 'Each thing people buy has its own mix of selling speed, price moves and costs to keep.',
      scene: { archetype: 'tradeoff', accent: 'green', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition is the
// Learn card's own, so there is one meaning. Every `ask` is a situation the card's own lines do not hold (farmland
// and comics, natural gas and pork, a house against shares, ice cream and sunscreen) with no term word in it, so the
// quiz tests the idea, not a match with the sentence read a moment earlier.
// Sources as on screens 3, 4 and 6 (FINRA, investor.gov, NYU Stern).
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Alternative investment',
      definition: 'Anything besides stocks, bonds and cash that people buy hoping it gains value, like gold or a rare tee.',
      example: `Example: Sid paid ${usd(TEE_PAID)} for a rare old tee, hoping it would be worth more one day.`,
      sentence: 'Its price can fall, too.',
      // "All three", so "Commodity" (the silver alone) cannot be argued for, and each is a thing on its own, not one
      // person's mix, so neither can "Diversification". The check round cut "none is a stock or a bond, and each is
      // bought to gain value", which restated the definition, so the quiz was answered by matching it.
      ask: 'Which words fit all three? Farmland, silver bars and old comics, each bought to sell for more later.',
    },
    {
      term: 'Commodity',
      definition: 'A basic good, like gold, silver, oil or wheat.',
      example: 'Example: the gold in a gold coin, or the wheat in a loaf of bread.',
      // The sentence and the ask name DIFFERENT goods from FINRA's list (the first draft used the same three in
      // both, so the quiz was answered by matching the sentence a moment earlier). The ask is two goods in use, with
      // no "basic goods" in it (the check round: those were the definition's own words), and nothing in it is
      // bought to gain value, so "Alternative investment" does not fit.
      sentence: 'Copper and cattle are two more.',
      ask: 'Which word fits? The natural gas that heats a house, and the pork in a sandwich.',
    },
    {
      term: 'Liquidity',
      definition: 'How fast you can sell something for cash without cutting its price much.',
      example: `Example: Sid's rare tee was hard to sell fast. The best offer was ${usd(TEE_OFFER)}.`,
      // Not the ask's own pair (a house against shares): the word lessons 5 to 20 use, said once more here.
      sentence: 'Things that are hard to sell fast are called illiquid.',
      ask: 'Which word fits? A house can take months to sell, but shares of a big company can sell today.',
    },
    {
      term: 'Correlation',
      definition: "How closely two things, like two prices, rise and fall together. When it's low, each often goes its own way.",
      // Real figures (NYU Stern, 2013), so no "Example:".
      example: `In 2013, big US stocks went up ${YEARS[2013].stocks.slice(1)} while gold went down ${YEARS[2013].gold.slice(1)}.`,
      sentence: "Gold and big US stocks don't always move in step.",
      ask: 'Which word fits? Ice cream sales and sunscreen sales both rise every summer and fall every winter.',
    },
    {
      term: 'Diversification',
      definition: 'Spreading money across many different things, hoping that if one loses money, others make up for it.',
      // Real figures (NYU Stern, 2008), so no "Example:".
      example: `In 2008, big US stocks lost ${YEARS[2008].stocks.slice(1)}, while gold gained ${YEARS[2008].gold.slice(1)}.`,
      // Its limit, with a real year (NYU Stern, 2000), so it never reads as a promise.
      sentence: 'It is no promise. In 2000, stocks and gold both lost money.',
      // Spreading WITHIN one kind (FINRA: "among and within"), so no alternative is in it and the ask cannot be
      // answered "Alternative investment" by spotting gold or a home.
      ask: 'Which word fits? Instead of shares in just one company, someone owns small pieces of many companies.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers starts
// "Example:" (CONSTITUTION 3.1). They climb: classify a new thing, compute a faded example, explain why, then the
// whole lesson.

// Apply rung: sort a new thing into screen 3's word. Coffee is on FINRA's list but never shown in Learn (the check
// round took it out of the definition, which it was matched against), so this is a transfer, not a match. Each wrong
// option is another kind the lesson named: a collectible (IRS), a share (stock). FINRA "Futures and Commodities":
// "wheat and coffee".
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: 'Which of these is a commodity?',
  options: ['A sack of coffee beans', 'A signed baseball card', 'A share of a company'],
  correct: 0,
  explanation: 'Coffee is a basic good, like wheat or oil. A signed card is a collectible, and a share is a piece of a company.',
  explainWhenRight: true,
  // The three in the gallery's THREE-niche wall (gallery-3), one each, so no niche stands empty as if an answer
  // were missing, and the share sits in the middle, not on the right as on screen 5's shelf. Framed three rows
  // higher than the default band, the same 32 rows, so the picture lights over the niches are in the strip. No
  // labels: a name would answer it.
  scene: {
    artKey: ART,
    frame: 'gallery-3',
    band: [15, 47],
    a11y: "Atlas's gallery with three lit niches: an open sack of coffee beans, a share paper with a gold seal and a signed baseball card.",
    cast: [still('coffee', niche3(0)), still('share', niche3(1)), still('card', niche3(2))],
  },
};

// Compute rung: screen 7's worked example faded, with a new thing (a painting, a collectible) and new numbers. Each
// wrong option is a real slip: ignoring the costs ($150 ahead); counting only the costs ($200 behind).
// FINRA (insurance on things held directly); FINRA "Alternative and Emerging Products" (fees erode gains).
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: a painting cost ${usd(ART_COST)}. Insuring it costs ${usd(ART_INSURE)} a year. After ${String(ART_YEARS)} years, it sells for ${usd(ART_SOLD)}. Where does its owner end up?`,
  options: [`${usd(ART_BEHIND)} behind`, `${usd(ART_GAIN)} ahead`, `${usd(ART_FEES)} behind`],
  correct: 0,
  explanation: `It sold for ${usd(ART_GAIN)} more than it cost, but ${String(ART_YEARS)} years of insurance cost ${usd(ART_FEES)}. So the owner ends up ${usd(ART_BEHIND)} behind.`,
  explainWhenRight: true,
  // The vault from screen 7, a painting standing on the floor in the open middle of the box wall. (On the tray it
  // covered the open box's door, whose edge poked out above the frame like a hook: check round.) No labels: a figure
  // would hint.
  scene: {
    artKey: ART,
    frame: 'vault',
    a11y: "In the bank's vault, a framed landscape painting stands on the floor in front of the wall of locked deposit boxes.",
    cast: [still('painting', FLOOR_ART)],
  },
};

// Deep explanatory question (IES Rec. 7): it needs screen 6 (gold does not move in step with stocks) and screen 7
// (gold costs money to keep) together. The wrong options are the raw lesson's own myth (gold always rises in a crash)
// and the "no costs" belief screen 7 answered. The correct option is not the unique longest.
// FINRA "Asset Allocation and Diversification" (uncorrelated assets; satisfactory returns "even if others are flat
// or losing value"); NYU Stern (2000: both fell).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Why might someone own gold as well as stocks?',
  options: ["It doesn't always move with stocks", 'It always rises when stocks fall', 'It costs nothing to store or insure'],
  correct: 0,
  // Names screen 6's word on the case it was taught with.
  // "Don't always" (check round: "don't move in step" was false for 2000, when both fell).
  explanation: "Gold and stocks don't always move in step, so a bad year for one isn't always bad for both. That's diversification, but gold can still fall, and it costs money to keep.",
  explainWhenRight: true,
  // The plinths after closing time, not screen 6's lit ledge, so this question has its own picture. No arrows: they
  // would say which way each went. Framed higher than the default band (rows 7 to 39, the same 32 rows), so the
  // window's moon, the one thing that says "after closing", is in the strip; the plinth tops stay in.
  scene: {
    artKey: ART,
    frame: 'ledge-night',
    band: [7, 39],
    a11y: 'The gallery after closing: a share paper on one marble plinth and stacked gold bars on the other, each in a pool of light.',
    cast: [still('share', LEDGE[0]), still('gold-bars', LEDGE[1])],
  },
};

// Whole-lesson retrieval: one statement per idea (liquidity, commodity, costs to keep, correlation), 2 true and 2
// false, each explaining itself. Statement 4 is the raw lesson's own myth, answered with a real year (NYU Stern, 2000).
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // Back where the story began: the friends at Moon Tees, Sid holding the tee.
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Inside Moon Tees: Sriyan on the left, Deon behind the counter, and Sid on the right holding his rare orange tee.',
    cast: [still('sriyan', SRI), still('sid', SID), still('tee', SID_TEE)],
  },
  statements: [
    { s: 'A rare tee can always be sold fast for what you paid.', a: false, explanation: 'To sell fast, you take what buyers offer that day. That can be much less, as Sid found out.' },
    { s: 'Gold is a commodity, like oil or wheat.', a: true, explanation: "It's a basic good, so it's a commodity. People can buy it as coins or bars." },
    { s: 'Keeping some things costs money every year, like storage or insurance.', a: true, explanation: "Those costs can eat a gain, as they did with Sid's gold coin." },
    { s: 'Gold always goes up when big US stocks go down.', a: false, explanation: 'Not always. In 2000, big US stocks and gold both lost money.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest.
const challenge: ChallengeQuestion[] = [
  {
    // The raw lesson's own definition question, in this lesson's words. FINRA "Futures and Commodities" (silver).
    question: 'Which of these is an alternative investment?',
    options: ['A bar of silver', 'Shares of a big company', 'Cash in a bank account', 'A loan to a city (a bond)'],
    correct: 0,
    explanation: 'Silver is a commodity, outside stocks, bonds and cash. Shares are stock, and a loan to a city is a bond.',
  },
  {
    // Screen 4's word on a new case. investor.gov "Liquidity"; FRED (homes take months).
    question: 'A house can take months to sell. What does that say about it?',
    options: ['It has low liquidity', 'It has high liquidity', 'It is a commodity', 'It always gains value'],
    correct: 0,
    explanation: 'Liquidity is how fast something sells for cash without cutting its price much. Slow to sell means low liquidity.',
  },
  {
    // Screen 7's rule on new numbers that come out ahead this time, so the answer is not always "behind". The slips:
    // ignoring the costs ($60 ahead), counting only the costs ($50 behind), adding the costs to the gain ($110 ahead).
    question: `Example: a rare stamp costs ${usd(STAMP_COST)}. Insuring it costs ${usd(STAMP_INSURE)} a year. After ${String(STAMP_YEARS)} years, it sells for ${usd(STAMP_SOLD)}. Where does its owner end up?`,
    options: [`${usd(STAMP_AHEAD)} ahead`, `${usd(STAMP_GAIN)} ahead`, `${usd(STAMP_FEES)} behind`, `${usd(STAMP_GAIN + STAMP_FEES)} ahead`],
    correct: 0,
    explanation: `It sold for ${usd(STAMP_GAIN)} more than it cost, but ${String(STAMP_YEARS)} years of insurance cost ${usd(STAMP_FEES)}. ${usd(STAMP_GAIN)} minus ${usd(STAMP_FEES)} leaves the owner ${usd(STAMP_AHEAD)} ahead.`,
  },
  {
    // Screen 6's lesson without its years: both patterns, so neither "always" survives. NYU Stern (2000, 2008).
    question: 'One year, stocks and gold both fell. Another year, stocks fell and gold rose. What does that show?',
    options: ["They don't always move together", 'Gold always rises when stocks fall', 'Gold always falls when stocks fall', 'Gold and stocks are the same'],
    correct: 0,
    explanation: 'Gold and stocks sometimes move the same way and sometimes opposite ways. How closely two prices move together is called correlation.',
  },
  {
    // Warmup recall pool only (the first 4 are asked): screen 6's last word, with no names. The first build's fifth
    // question re-asked the story's turning point, which challenge 2 already covers; diversification had none.
    // investor.gov "Diversification" (if one loses money, others may make up for it); NYU Stern (2000: both fell).
    question: 'Why do some people own shares, gold and a home, not just one of them?',
    options: ['If one loses money, others may not', 'All three always rise together', 'It removes any chance of losing money'],
    correct: 0,
    explanation: "That's diversification: different things often move differently, so one bad year is less likely to hit them all. It's no promise, though.",
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). The six percents are NYU Stern's, rounded;
 * every $ figure is a made-up example on a screen tagged "Example". FRED's 61 days is the one other real number, not a
 * $ or % figure, so it is cited above and reviewed by hand.
 */
const STERN = 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html';
const pct = (signed: string) => signed.slice(1);
export const figures: NativeFigures = {
  real: Object.values(YEARS).flatMap((y) => [pct(y.stocks), pct(y.gold)]).map((figure) => ({ figure, source: STERN })),
  examples: [
    usd(TEE_PAID),
    usd(TEE_OFFER),
    usd(COIN_PAID),
    usd(BOX_FEE),
    usd(FEES),
    usd(COIN_SOLD),
    usd(COIN_BEHIND),
    usd(ART_COST),
    usd(ART_INSURE),
    usd(ART_SOLD),
    usd(ART_GAIN),
    usd(ART_FEES),
    usd(ART_BEHIND),
    usd(STAMP_COST),
    usd(STAMP_INSURE),
    usd(STAMP_SOLD),
    usd(STAMP_GAIN),
    usd(STAMP_FEES),
    usd(STAMP_AHEAD),
    usd(STAMP_GAIN + STAMP_FEES),
  ],
};

export const lesson: NativeLesson = {
  key: 'alternative-investments:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the app
  // falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '367af885', title: 'Is a Rare T-Shirt an Investment?', reviewedAt: '2026-12-23' },
  num: 1,
  title: 'Is a Rare T-Shirt an Investment?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

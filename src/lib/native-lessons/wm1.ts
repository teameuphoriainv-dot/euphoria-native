/**
 * Wealth Management lesson 1, "Building & Preserving Wealth", rewritten for the phone ("Is Sid rich?").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways", then "keep working until you finish all pathways", and tonight "Run euphoria lessons workflow
 * for Iphone app". Lesson 1 of each pathway becomes an interactive pixel story lesson, Investing
 * Fundamentals the model. His standing words for the stories: "Use our names Sid and Sriyan and Deon and
 * make short stories while including Atlas. Make them super quality though, and blend better in the screen
 * rather than just like a square floating." "Make sure the stories are clean and polished, and the
 * animations don't have any overlaps. Make sure the questions make sense and actually build up knowledge
 * throughout. It should be building on each other, not just throwing concepts at them." On quiz pictures:
 * "rather keep pics", then "cut the dialogue": every question keeps its full picture and fits an iPhone 17.
 * This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the
 * website keeps its own (courseIndex.ts, the raw loader, is untouched). Plain teen language; every made-up
 * number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone should do with money, only
 * what happens (3.3); no em or en dashes (section 4). Build spec: scratchpad stories/wm1/spec.md (2026-10-28).
 *
 * REVIEW ROUND (2026-10-29): every picture rendered and looked at, the lesson read as a 13 year old, every cited
 * page fetched again. These moved off the spec, each for the reason noted beside it: the story's turning point
 * has a puff the size of the bike (a 7x5 puff on a 16x10 bike was too quiet to notice); at the park gate the
 * bike's outline and puff are white and the rack is pale steel (grey vanished into the gate's grey stone); the
 * rack moved right so the page state's pills never cross the bike in the crossfade; "Invest" shows two coins
 * leaving the jar for a piece of a company under arrows twice PF1's size, and names compounding; "Insurance"
 * shows both halves (a small coin up each month, the insurer's share back down) and names the premium (lesson 5
 * says it undefined); "Spread out" stacks the company piece on top so its loss reads first, draws its dashed
 * outline whole (corners read as a stray mark) and names diversifying; "All five" says the five names (a toggle
 * holds four labels); the rainy shop and the five pillars questions frame their own rows (the pillars' default
 * band cut the medallions off at their rims); Sid's bike is $130 and his headphones $20, not $120 and $30, so
 * "most of what Sid owns is his bike" is true (120 of 250 is not most); screen 5's prompt is three lines.
 *
 * CHECK ROUND (2026-10-29, a second reader, fact and art pass): Sriyan's savings agree across screens 4 and 6
 * (he saved $80, invests ONE $20 coin, and "Spread out" splits that same $80, so the company piece that drops is
 * $20 and he still has $60; it said "Saved $90" after "Saved $80"); "Invest" says what compounding means in the
 * picture's terms ("its growth can grow too"); "Spread out" names its three places; "Insurance" is a what-if
 * ("Say", since the state before it has the bike stolen with no cover) said with "insurance" and "helps pay",
 * not "insurer" and "covered loss", and its footer says the payout may not be the whole cost (practice 4 tests
 * that); the SEC is named as a US government agency where a learner first meets it; the vocab asks carry no
 * untagged made-up numbers (CONSTITUTION 3.1); practice 3 no longer says "most of what Sid owns" in its prompt,
 * which its right answer only echoed; the gate's two rack hoops are gone, because they crossed the bike and its
 * white outline (the bike now leans on the low stone wall, so its outline reads on the stone alone).
 *
 * STANDS ALONE. It is lesson 1 of its pathway, so a learner may meet Sid, Sriyan and Deon here first: the
 * story introduces them in one line, points at no other course, and tests nothing it did not show. The
 * canon is kept: Deon runs Moon Tees, a T-shirt shop on Elm Street, and pays Sid $100 on payday (PF1);
 * Sid has his blue bike and headphones and owes Sriyan $30 (PF1's tire fix, never said why here); Sriyan,
 * the careful one, writes things down in his teal notebook (BS1) and keeps some of his pay. Everything
 * else (a stolen bike, insurance, Sriyan's savings in three places, Deon paying for cover) is a what-if,
 * said as one ("What if", "Say"), so no other story has to agree with it.
 *
 * THE IDEA, the raw lesson's spine in a 13 year old's words: wealth is not what you earn but what you keep,
 * measured as NET WORTH (what you own minus what you owe). It is BUILT by earning, saving and investing,
 * and KEPT by not losing it to one big hit (insurance, spreading it out) and by planning who gets it
 * (transfer): the course's five pillars, earn, save, invest, protect and transfer, which together are
 * WEALTH MANAGEMENT. One thread carries it: Sid's payday "I'm rich!", Sriyan's page that answers it, and
 * the what-if of Sid's bike, the one big thing most of his net worth sits in.
 *
 * WHAT LATER LESSONS ASSUME, AND WHERE IT IS TAUGHT (grep of courses/wealthManagement.ts, 2026-10-28):
 * net worth (L5, L6, L7, L10, L18, L20, L25: story beat 4, screen 3, vocab), wealth management (L10, L24,
 * L25: screen 7, vocab), the five pillars by name (L10's and L25's capstones: screens 4, 6 and 7), assets
 * and debts or liabilities (L4 onward: screen 3, vocab), insurance as defense (L5: screen 6, vocab),
 * not keeping everything in one thing (L20's concentration: screen 6), compounding (L2, L3 and most after say
 * "compound" with no definition: screen 4's "Invest", in the SEC's words) and diversifying (L3, L7, L9 and later
 * say "diversified" with no definition: screen 6's "Spread out", the SEC's word). Estate planning and trusts (L4),
 * family offices (L7) and fiduciaries (L9) are taught where they are used, so they are left out here.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. There are
 * NO real $ or % figures: every number is a made-up example.
 *  - SEC, "Saving and Investing: A Roadmap To Your Financial Security": "figure out on paper your current
 *    situation, what you own and what you owe. You'll be creating a 'net worth statement.' On one side of
 *    the page, list what you own. These are your 'assets.' And on the other side list what you owe other
 *    people, your 'liabilities' or debts."; "Subtract your liabilities from your assets. If your assets are
 *    larger than your liabilities, you have a 'positive' net worth. If your liabilities are greater than
 *    your assets, you have a 'negative' net worth."; "With compound interest, you earn interest on the money
 *    you save and on the interest that money earns."; "When you 'invest,' you have a greater chance of losing
 *    your money than when you 'save.'"; "That's the power of 'compounding.'"; investors "protect themselves
 *    against risk by spreading their money among various investments, hoping that if one investment loses
 *    money, the other investments will more than make up for those losses. This strategy, called
 *    'diversification'". https://www.sec.gov/investor/pubs/sec-guide-to-savings-and-investing.pdf
 *  - Federal Reserve, "Changes in U.S. Family Finances from 2019 to 2022" (Survey of Consumer Finances):
 *    "Net worth is the difference between families' assets and liabilities."
 *    https://www.federalreserve.gov/publications/files/scf23.pdf
 *  - SEC, "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing": "The practice of
 *    spreading money among different investments to reduce risk is known as diversification"; "you may be
 *    able to limit your losses". https://www.sec.gov/investor/pubs/assetallocation.htm
 *  - CFPB, "What is insurance?" (youth financial education): "Insurance is a way to manage your risk";
 *    "The insurance company pays you or someone you choose if something bad happens to you"; "If you have no
 *    insurance and an accident happens, you may be responsible for all related costs."; homeowner's or
 *    renter's insurance "Pays you money if your home or possessions are damaged or lost" (Sid's bike).
 *    https://files.consumerfinance.gov/f/documents/cfpb_building_blocks_activities_what-insurance_poster.pdf
 *  - NAIC, "How Does Insurance Work?": a premium is "The regular payment you make to an insurance company to
 *    keep your coverage active"; "the company agrees to pay its share of the cost for covered losses or
 *    events". https://content.naic.org/consumer/how-does-insurance-work
 *  - MyMoney.gov (U.S. Financial Literacy and Education Commission), "MyMoney Five": Earn; Save & Invest;
 *    Protect ("accumulate emergency savings, and have the right insurance"): the federal list closest to the
 *    course's five pillars. It is advice-shaped, so it is cited, never quoted. https://www.mymoney.gov/mymoneyfive
 *  - Cooperative Extension (Financial Security for All), "Planning for Your Estate": "Estate planning is
 *    arranging for the orderly transfer of your property and resources to other people during life and after
 *    death", the meaning of "transfer" here. https://personal-finance.extension.org/planning-for-your-estate
 *  - The five pillars are this COURSE's framework (the raw lesson and L10, L25), so the lesson says "this
 *    course calls them", never that everyone does.
 *  - Design: the IF lessons' research base (concreteness fading; a worked example then a problem; quizzing
 *    with one-sentence reasons; a deep "why" question), as if1.ts and if4.ts record it.
 *
 * LEFT OUT ON PURPOSE (spec.md section 2): the Williams Group "70% lose it by the 2nd generation, 90% by the
 * 3rd" (a consultancy's book, no primary data), "the top 1% own 32%" (true in the Fed's distributional
 * accounts, but not needed and easy to misread), the Vanderbilt and Rockefeller stories, Prince's estate,
 * the estate tax exemption and its "2026 drop" (stale, and the law changed), the surgeon and the teachers,
 * "78% of NFL players", the 20 to 30% savings rate, tax drag and the $5 million growth card, the "what's your
 * first priority" scenario (advice, 3.3), and the words trust, fiduciary, family office and estate planning.
 *
 * ONE WORD PER IDEA: "net worth" (never "wealth" for the number: wealth is the idea, net worth its measure),
 * "own" and "owe", "asset" and "debt" once named (never liability on screen), "income" for money coming in,
 * "save" and "invest" (saving keeps it, investing lets it grow and can lose), "compounding" for growth that earns
 * more growth, "insurance" and "the insurer", "premium" for the regular payment, "spread out" (named once as
 * "diversifying"), "transfer" glossed as
 * "planning who gets it someday", "job" for a pillar until it is named, "a piece of a company" (never "stock").
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art in
 * src/lib/pixel/stories/wm1-story.ts (Deon is drawn INTO CF1's shop frame at (33, 22)). Pure data: no React
 * Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue, StoryLabel } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'wm1';
const deckId = (screen: number) => `native:wealth-management:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** Sid's payday at Moon Tees: PF1's $100. */
const PAY = 100;
/** What Sid owns, at about what each would sell for, and what he owes Sriyan. */
// The bike is MORE THAN HALF of what he owns (130 of 250), so "most of what Sid owns is his bike" is true; the
// first draft had 120 of 250, which is not most (review, 2026-10-29). Used headphones sell for far less than new.
const BIKE = 130;
const PHONES = 20;
const CASH = PAY;
const OWN = BIKE + PHONES + CASH; // 250
const OWE = 30;
const NET = OWN - OWE; // 220
/** The what-if: the bike stolen. More than half his net worth goes in one day (220 to 90). */
const OWN_NO_BIKE = OWN - BIKE; // 120
const NET_NO_BIKE = OWN_NO_BIKE - OWE; // 90
/** Screen 4: the same pay; Sriyan saves part of it each week for 4 weeks, Sid saves none. */
const SAVE_A_WEEK = 20;
const WEEKS = 4;
const SAVED = SAVE_A_WEEK * WEEKS; // 80
/** Screen 4's "Invest": one week's coin leaves the jar for a piece of a company. */
const INVESTED = SAVE_A_WEEK; // 20
/** Screen 5: a bigger pay spent in full against a smaller pay partly saved. */
const BIG_PAY = 400;
const SMALL_SAVE = 25;
/** Screen 6: a little each month for cover, and the insurer's share of a new bike. */
const PREMIUM = 5;
const INSURER_PAYS = 100;
/**
 * Screen 6: the SAME $80 Sriyan saved on screen 4, now in three places: the $20 piece of a company he bought
 * there, and the rest in a bank and a loan. The company piece drops to nothing (check round, 2026-10-29: this
 * said "Saved $90" in three $30 places, which did not match the jar's $80 or the one coin he invested).
 */
const SPREAD = SAVED; // 80
const LOST_PLACE = INVESTED; // 20
const STILL_HAS = SPREAD - LOST_PLACE; // 60
/** Screen 9: Lena's page. */
const LENA_SAVED = 200;
const LENA_PHONE = 90;
const LENA_OWES = 50;
const LENA_OWN = LENA_SAVED + LENA_PHONE; // 290
const LENA_NET = LENA_OWN - LENA_OWES; // 240
/** Screen 10: Deon's what-if cover. */
const DEON_PREMIUM = 20;
/** Challenge 1, the same rule with no story names. */
const C1_OWN = 900;
const C1_OWE = 350;
/** $1,250 style, without toLocaleString (its output depends on the engine's Intl data). */
const usd = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/*
 * THE STAGE (spec.md section 5). Sriyan always on the LEFT facing right, Sid always on the RIGHT facing left,
 * Deon drawn into CF1's shop in the middle. A held thing rests just OUTSIDE a hand, touching it edge to edge,
 * so no prop ever overlaps a body and the motion pin needs no allowance for it.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand at x 19..20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70, his hand at x 59..60 on rows 34..35. */
const SID = at(59, Y);
const SRI_HAND = at(21, Y + 10);
const SID_HAND6 = at(53, Y + 10); // a 6-wide coin
/** Deon's right hand on CF1's counter: money he hands over leaves from there. */
const DEON_R = at(45, 33);
/** Pixel Atlas: right of the shop's round sign; over the notebook's spine, between the two heading pills. */
const ATLAS_SHOP = at(43, 5);
const ATLAS_PAGE = at(34, 4);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;

/*
 * THE PAGE (wm1-places.ts PAGE). Sid's things on the left page, each sitting on a ruled line, with a value
 * pill beside it when the toggle prices them; what he owes on the right page. The heading pills sit on the
 * pages' top (rows 10 to 16), the result pill on the bottom lane (rows 47 to 53), so no pill covers a thing.
 */
const SLOT = { bike: at(9, 20), phones: at(11, 31), cash: at(12, 40), debt: at(51, 20) } as const;
const PILL_X = 27;
const OWN_PILL = at(7, 10);
const OWE_PILL = at(48, 10);
const NET_PILL = at(23, 47);
const label = (id: string, text: string, p: ScenePoint, tone: StoryLabel['tone'] = 'ink'): StoryLabel => ({ id, text, at: p, tone });
/** Sid's three things, already on the page. */
const sidsThings: StoryCue[] = [still('bike', SLOT.bike), still('phones', SLOT.phones), still('cash', SLOT.cash)];
/** The glint on the owe note's corner: light, never over a pill. */
const NOTE_GLINT = at(59, 18);

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// Made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A person with a belief comes before any
// word (concreteness fading): Sid's "I'm rich!" on payday is the raw lesson's own misconception (high income
// means high wealth), and Sriyan's page answers it. The SEC's net worth statement is literally a page with
// what you own on one side and what you owe on the other, so the picture is the real thing, not a metaphor.
// SEC "Saving and Investing", https://www.sec.gov/investor/pubs/sec-guide-to-savings-and-investing.pdf
// Federal Reserve SCF, "Net worth is the difference between families' assets and liabilities.",
// https://www.federalreserve.gov/publications/files/scf23.pdf
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'Is Sid rich?',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'Is Sid rich?',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line a learner who starts here needs: who they are, and where (canon, PF1 beat 1).
            caption: 'Sid, Sriyan and Deon are friends. Deon runs Moon Tees, a T-shirt shop on Elm Street.',
            a11y: 'Inside Moon Tees at night. Deon stands at the counter under the round moon sign. Sriyan walks in from the left and Sid from the right. Atlas blinks.',
            cast: [
              still('atlas', ATLAS_SHOP),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 900 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, ms: 900 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1000 },
            ],
          },
          {
            frame: 'shop',
            // PF1's payday ($100), the belief the lesson turns on. Sriyan's doubt is shown, never argued.
            caption: `On payday, Deon pays Sid ${usd(PAY)}. "Now I'm rich!" Sid says. Sriyan isn't so sure.`,
            a11y: "Deon hands a gold coin from the counter to Sid. Sriyan takes out his teal notebook. Atlas hops.",
            cast: [
              still('atlas', ATLAS_SHOP),
              still('sriyan', SRI),
              still('sid', SID),
              // From Deon's right hand to the spot just outside Sid's: nothing crosses a body.
              { actor: 'coin-pay', do: 'enter', from: DEON_R, at: SID_HAND6, atMs: 300, ms: 450 },
              { actor: 'notebook', do: 'enter', at: SRI_HAND, atMs: 1000, ms: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_SHOP, atMs: 1400 },
            ],
          },
          {
            frame: 'page',
            // The SEC's statement, side one: what you own. The total is the pill's, said once.
            caption: `Sriyan opens his notebook. On one side he lists what Sid owns: his bike, his headphones and his ${usd(PAY)}.`,
            a11y: "Close up on Sriyan's notebook. On the left page, Sid's blue bike, his headphones and a gold coin appear one by one, owning 250 dollars in all.",
            labels: [label('own', `Owns ${usd(OWN)}`, OWN_PILL)],
            cast: [
              still('atlas', ATLAS_PAGE),
              { actor: 'bike', do: 'stamp', at: SLOT.bike, atMs: 300 },
              { actor: 'phones', do: 'stamp', at: SLOT.phones, atMs: 700 },
              { actor: 'cash', do: 'stamp', at: SLOT.cash, atMs: 1100 },
            ],
          },
          {
            frame: 'page',
            // Side two, then the subtraction, NAMED: "Own minus owe" is the SEC's "Subtract your liabilities
            // from your assets" in two words a 13 year old already has. The numbers are the pills'.
            caption: 'On the other side, what Sid owes: money he borrowed from Sriyan. Own minus owe is called his net worth.',
            a11y: 'A teal note appears on the right page: Sid owes 30 dollars. At the bottom, his net worth: 250 minus 30, 220 dollars. Atlas hops.',
            labels: [label('own', `Owns ${usd(OWN)}`, OWN_PILL), label('owe', `Owes ${usd(OWE)}`, OWE_PILL), label('net', `Net worth ${usd(NET)}`, NET_PILL, 'accent')],
            cast: [
              still('atlas', ATLAS_PAGE),
              ...sidsThings,
              { actor: 'debt', do: 'stamp', at: SLOT.debt, atMs: 300 },
              { actor: 'glint', do: 'play', at: NOTE_GLINT, atMs: 800 },
              { actor: 'atlas', do: 'play', at: ATLAS_PAGE, atMs: 1100 },
            ],
          },
          {
            frame: 'page',
            // THE TURNING POINT, made big: a puff the size of the bike covers it and opens, the bike is left as
            // its dashed outline, both totals turn amber, Atlas blinks (review 2026-10-29: a 7x5 puff on a 16x10
            // bike played too quietly to notice).
            // A what-if ("What if"), so no other story has to agree that the bike was stolen. 220 to 90 is a
            // drop of 130, more than half.
            caption: 'What if his bike got stolen? In one day, Sid\'s net worth would fall by more than half.',
            a11y: "The bike on the page puffs into a grey outline. Sid now owns 120 dollars and still owes 30, so his net worth falls to 90 dollars. Atlas blinks.",
            labels: [label('own', `Owns ${usd(OWN_NO_BIKE)}`, OWN_PILL, 'warn'), label('owe', `Owes ${usd(OWE)}`, OWE_PILL), label('net', `Net worth ${usd(NET_NO_BIKE)}`, NET_PILL, 'warn')],
            cast: [
              still('atlas', ATLAS_PAGE),
              ...sidsThings,
              still('debt', SLOT.debt),
              { actor: 'poof', do: 'play', at: SLOT.bike, atMs: 300 },
              // The bike's own ghost twin: one bike crossfading in place, never two bikes.
              { actor: 'bike', do: 'ghost', ghostSprite: 'bike-gone', atMs: 400 },
              { actor: 'atlas', do: 'play', at: ATLAS_PAGE, atMs: 1100 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, the story's number ───────────────────────────────────────────────── */
// Recall rung. Each wrong option is the raw lesson's misconception in story form: his pay is his wealth ($100),
// or everything he owns is ($250, forgetting what he owes). SEC "Saving and Investing" (subtract what you owe).
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag or footer.
  question: `Example: Sid was paid ${usd(PAY)}. He owns ${usd(OWN)} in all and owes ${usd(OWE)}. Which number is his net worth?`,
  options: [usd(NET), usd(PAY), usd(OWN)],
  correct: 0,
  explanationCorrect: `Right. Net worth is what he owns minus what he owes: ${usd(OWN)} minus ${usd(OWE)}. His pay is just one part of what he owns.`,
  explanationWrong: `It's ${usd(NET)}: what he owns, ${usd(OWN)}, minus what he owes, ${usd(OWE)}. His ${usd(PAY)} pay is just one part of what he owns.`,
  explainWhenRight: true,
  // Payday in the shop, the moment of the belief: no page, no labels, nothing that shows the subtraction.
  scene: {
    artKey: ART,
    frame: 'shop',
    a11y: 'Payday at Moon Tees: Sid holds his gold coin by the counter, and Sriyan holds his teal notebook, with Deon between them.',
    cast: [still('sriyan', SRI), still('notebook', SRI_HAND), still('sid', SID), still('coin-pay', SID_HAND6)],
  },
};

/* ── Screen 3: own minus owe, worked line by line ────────────────────────────────────────────── */
// The worked example (CESE; IES Rec. 2): the story did the page quickly, this does it one side at a time and
// names the two sides. The SEC's own words: assets on one side, "liabilities" or debts on the other, then
// subtract. "Debt" is the plain word kept on screen; "liability" appears nowhere (one word per idea).
// SEC "Saving and Investing", https://www.sec.gov/investor/pubs/sec-guide-to-savings-and-investing.pdf
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Net worth',
  title: 'Own minus owe',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: "Sid's page",
        artKey: ART,
        // The footer carries the one real claim: the page is the SEC's own tool, by name. A learner meets the SEC
        // here first, so it is glossed as IF10 does ("a US government agency").
        footer: 'Example numbers. The SEC, a US government agency, calls this a net worth statement.',
        states: [
          {
            chip: 'Assets',
            frame: 'page',
            // "About what it could sell for": an owned thing counts at its value, not what was paid for it.
            caption: 'Things Sid owns that are worth money are his assets. Each counts at about what it could sell for.',
            a11y: "Sriyan's page: Sid's bike, 130 dollars; his headphones, 20 dollars; and his cash, 100 dollars, each with its value beside it.",
            labels: [label('v-bike', usd(BIKE), at(PILL_X, 22)), label('v-phones', usd(PHONES), at(PILL_X, 31)), label('v-cash', usd(CASH), at(PILL_X, 39))],
            cast: [
              still('atlas', ATLAS_PAGE),
              { actor: 'bike', do: 'stamp', at: SLOT.bike },
              { actor: 'phones', do: 'stamp', at: SLOT.phones, atMs: 300 },
              { actor: 'cash', do: 'stamp', at: SLOT.cash, atMs: 600 },
            ],
          },
          {
            chip: 'Debts',
            frame: 'page',
            caption: 'Money he owes someone is a debt. His debt to Sriyan goes on the other side of the page.',
            a11y: 'A teal note appears on the right page: what Sid owes, 30 dollars. The left page adds up to 250 dollars owned.',
            labels: [label('own', `Owns ${usd(OWN)}`, OWN_PILL), label('owe', `Owes ${usd(OWE)}`, OWE_PILL)],
            cast: [still('atlas', ATLAS_PAGE), ...sidsThings, { actor: 'debt', do: 'stamp', at: SLOT.debt }],
          },
          {
            chip: 'Net worth',
            frame: 'page',
            // "If he sold it all and paid back what he owes": the meaning of the subtraction, in the story's
            // terms, so the number is something Sid could hold, not a formula.
            caption: 'Own minus owe is net worth: what Sid would have if he sold it all and paid back what he owes.',
            a11y: 'Both sides of the page filled in, and at the bottom his net worth: 250 dollars owned minus 30 owed is 220 dollars. Atlas hops.',
            labels: [label('own', `Owns ${usd(OWN)}`, OWN_PILL), label('owe', `Owes ${usd(OWE)}`, OWE_PILL), label('net', `Net worth ${usd(NET)}`, NET_PILL, 'accent')],
            cast: [
              still('atlas', ATLAS_PAGE),
              ...sidsThings,
              still('debt', SLOT.debt),
              { actor: 'glint', do: 'play', at: NOTE_GLINT, atMs: 200 },
              { actor: 'atlas', do: 'play', at: ATLAS_PAGE, atMs: 500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Net worth',
      // The vocab definition, word for word, so a learner meets one meaning (it avoids every vocab term word).
      plain: "What you own minus what you owe: what you'd have if you sold it all and paid back what you owe.",
      scene: { archetype: 'gap', accent: 'green', explain: 'It changes as you earn, spend, borrow or lose things.', story: { artKey: ART, still: 'net' } },
    },
    {
      kind: 'idea',
      // SEC "Saving and Investing": "If your liabilities are greater than your assets, you have a 'negative'
      // net worth." No advice line follows it (3.3).
      title: 'Below zero',
      body: 'If you owe more than you own, your net worth is below zero.',
      scene: { archetype: 'debt', accent: 'green', explain: 'The SEC calls that a negative net worth.', story: { artKey: ART, still: 'below' } },
    },
  ],
};

/* ── Screen 4: how wealth grows (earn, save, invest) ─────────────────────────────────────────── */
// The first three of the course's five jobs, each shown before screen 7 names them as pillars. Same pay for
// both friends, so the only difference is what is kept: the raw lesson's "income is not wealth" without a
// surgeon. The jar is frame art; the coins land in its clear glass. Invest names both sides (SEC: investing
// has "a greater chance of losing your money" than saving), and the growth on growth is the SEC's compounding.
// SEC "Saving and Investing", https://www.sec.gov/investor/pubs/sec-guide-to-savings-and-investing.pdf
// MyMoney.gov "MyMoney Five" (Earn; Save & Invest), https://www.mymoney.gov/mymoneyfive
const JAR_COINS = [at(30, 32), at(30, 30), at(30, 28), at(30, 26)];
/** The piece of a company Sriyan buys, standing on the bench seat (row 35) right of his jar. */
const BENCH_CARD = at(40, 26);
const SAVE_IDS = ['save-1', 'save-2', 'save-3', 'save-4'];
const s4: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(4),
  label: 'Building',
  title: 'How wealth grows',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Same pay, two friends',
        artKey: ART,
        footer: 'Example numbers. Invested money can grow, and it can also lose.',
        states: [
          {
            chip: 'Earn',
            frame: 'park',
            caption: 'Money that comes in, like pay, is income. Sid and Sriyan earn the same pay at Moon Tees each week.',
            a11y: "In the park at dusk, a gold coin drops into each friend's hand: a week's pay, 100 dollars each. Sriyan's empty jar stands on the bench.",
            labels: [label('pay', `Pay ${usd(PAY)} each`, at(25, 6))],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              // Each coin drops four pixels into the spot just outside a hand: never across a body.
              { actor: 'coin-sri', do: 'enter', from: at(21, 29), at: SRI_HAND, atMs: 200, ms: 350 },
              { actor: 'coin-sid', do: 'enter', from: at(53, 29), at: SID_HAND6, atMs: 500, ms: 350 },
            ],
          },
          {
            chip: 'Save',
            frame: 'park',
            // "Only Sriyan's net worth went up": what is kept is what adds to it; the pay itself does not.
            caption: `Sid spends all of his. Sriyan saves ${usd(SAVE_A_WEEK)} a week. After ${String(WEEKS)} weeks, only Sriyan's net worth went up.`,
            a11y: "Both friends' pay coins leave their hands. One small coin a week stacks up in Sriyan's jar, four in all, 80 dollars. Sid has saved nothing.",
            labels: [label('sri', `Saved ${usd(SAVED)}`, at(5, 46)), label('sid', 'Saved $0', at(52, 46))],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              still('coin-sri', SRI_HAND),
              still('coin-sid', SID_HAND6),
              { actor: 'coin-sri', do: 'exit', atMs: 100 },
              { actor: 'coin-sid', do: 'exit', atMs: 100 },
              // One coin a week, bottom up, so none sweeps over another.
              ...SAVE_IDS.map((id, k): StoryCue => ({ actor: id, do: 'enter', at: JAR_COINS[k], atMs: 450 + k * 300, ms: 250 })),
            ],
          },
          {
            chip: 'Invest',
            frame: 'park',
            // SEC "Saving and Investing": "That's the power of 'compounding.' With compound interest, you earn
            // interest on the money you save and on the interest that money earns." Named here because lessons 2,
            // 3 and most after them say "compound" with no definition. The loss side is the footer's and the amber
            // arrow's, the same size as the green one (SEC: investing has "a greater chance of losing your money").
            // Check round: "growth that earns more growth" was a definition with nothing to hold; "its growth can
            // grow too" says it about the one coin in the picture, and "If it grows" keeps the down arrow honest.
            caption: `Sriyan invests ${usd(INVESTED)} in a piece of a company. If it grows, its growth can grow too. That's compounding.`,
            a11y: "One coin leaves Sriyan's jar, and an orchid card, a piece of a company, appears on the bench under a green arrow up and an amber one down.",
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              ...SAVE_IDS.map((id, k) => still(id, JAR_COINS[k])),
              // The top coin, one week's $20, so the pile shrinks from the top and no coin is left floating.
              { actor: 'save-4', do: 'exit', atMs: 300 },
              // The same orchid card the "Spread out" state drops: the piece of a company he bought here.
              { actor: 'place-card', do: 'stamp', at: BENCH_CARD, atMs: 800 },
              // Over the card, side by side, equal in size: up, then down (AGENTS.md: no implied price).
              { actor: 'arrow-up', do: 'stamp', at: at(36, 15), atMs: 1200 },
              { actor: 'arrow-down', do: 'stamp', at: at(45, 15), atMs: 1500 },
            ],
          },
        ],
      },
    },
    {
      kind: 'idea',
      title: "Income isn't wealth",
      // "Only the part you keep": of the income. "Net worth only grows by what you keep" read as if investing's
      // growth, on the card just before, did not count (check round, 2026-10-29).
      body: 'Income is money coming in. Only the part you keep adds to your net worth.',
      scene: { archetype: 'income', accent: 'green', explain: 'Same pay, different net worth: what each kept made the difference.', story: { artKey: ART, still: 'kept' } },
    },
  ],
};

/* ── Screen 5: quick check, a big pay against a kept one ─────────────────────────────────────── */
// Compare rung: the misconception at full size (four times the pay, spent in full). "Say": a what-if, so
// canon keeps PF1's $100 pay. The wrong options are the belief ("Sid's") and a hedge ("Both, the same").
const s5: NativeChoiceStep = {
  type: 'microCheck',
  // Three lines, not four: at four the estimate sat 2pt inside the iPhone 17 budget (fit-estimate, 2026-10-29).
  question: `Example: say Sid earns ${usd(BIG_PAY)} and spends it all. Sriyan earns ${usd(PAY)} and saves ${usd(SMALL_SAVE)}. Whose net worth grows?`,
  options: ["Sriyan's", "Sid's", 'Both, the same'],
  correct: 0,
  explanationCorrect: `Right. Sid's pay comes in and goes right back out, so his net worth stays put. Sriyan kept ${usd(SMALL_SAVE)}.`,
  explanationWrong: `Sriyan's. Sid spends every dollar, so his net worth doesn't grow, however much he earns. Sriyan kept ${usd(SMALL_SAVE)}.`,
  explainWhenRight: true,
  // The park after work, each friend holding a week's pay: the coins are the same size, so nothing hints.
  scene: {
    artKey: ART,
    frame: 'park',
    a11y: "In the park at dusk, Sriyan and Sid each hold a week's pay, a gold coin, on either side of the bench and Sriyan's jar.",
    cast: [still('sriyan', SRI), still('coin-sri', SRI_HAND), still('sid', SID), still('coin-sid', SID_HAND6)],
  },
};

/* ── Screen 6: how wealth lasts (protect) ────────────────────────────────────────────────────── */
// The story's what-if returns as the cause, then two ways people keep one hit from taking it all. Insurance:
// CFPB, "Insurance is a way to manage your risk", the insurer "pays you ... if something bad happens"; NAIC,
// a premium is "The regular payment you make to an insurance company", and the insurer pays "its share of the
// cost for covered losses". Spreading out: SEC, "spreading their money among various investments, hoping that
// if one investment loses money, the other investments will more than make up"; the SEC asset allocation
// guide, "you may be able to limit your losses". The three places carry no crescent: no real Moon Tees piece
// goes to zero in any story.
// https://files.consumerfinance.gov/f/documents/cfpb_building_blocks_activities_what-insurance_poster.pdf
// https://content.naic.org/consumer/how-does-insurance-work
// https://www.sec.gov/investor/pubs/sec-guide-to-savings-and-investing.pdf
// https://www.sec.gov/investor/pubs/assetallocation.htm
/** Sid's bike leaning on the gate's low wall, x 34 to 50: right of the page state's pills at x 17 to 38. */
const RACK_BIKE = at(34, 34);
const SEAL = at(44, 6);
/**
 * Sriyan's three places on his own page, stacked down the left page 11 rows apart (a stamp swells 1.08, so
 * boxes that touch would meet mid-swell). The company piece is on TOP so its "Lost" pill (rows 19 to 26)
 * sits above the gate's bike rows (34 to 44): this state crossfades with the gate's, and a leaving pill may
 * never pass over the bike. The pills end at x 38, short of the notebook's spine.
 */
const PLACE = { card: at(9, 18), bank: at(8, 29), note: at(9, 40) } as const;
const LOST_PLACE_PILL = at(17.5, 19.25);
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Keeping',
  title: 'How wealth lasts',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'One big hit',
        artKey: ART,
        // "May not be the whole cost": NAIC, the deductible is what "you pay yourself before the insurance company
        // pays its share". Practice 4 tests it, so it is said here, not left to the gap between $100 and $130.
        footer: 'Example numbers. Insurance pays its share, which may not be the whole cost.',
        states: [
          {
            chip: 'One big hit',
            frame: 'gate',
            // $130 of $250 owned is "most", and of a $220 net worth "more than half", the story's own words.
            caption: "Most of what Sid owns is his bike. If it were stolen, he'd lose more than half his net worth at once.",
            a11y: "At the park gate at night, Sid's blue bike leans on the low wall. It puffs into a white outline: 130 dollars gone in one hit.",
            // Centred under the bike, on the floor lane.
            labels: [label('lost-bike', `Lost ${usd(BIKE)}`, at(30, 46), 'warn')],
            cast: [
              still('sid', SID),
              still('bike', RACK_BIKE),
              // The night puff (white: grey vanished on the gate's stone) over the bike's own box, then the
              // bike's white outline on the bare wall, where the bike was.
              { actor: 'poof-night', do: 'play', at: RACK_BIKE, atMs: 300 },
              { actor: 'bike', do: 'ghost', ghostSprite: 'bike-gone-night', atMs: 400 },
            ],
          },
          {
            chip: 'Insurance',
            frame: 'gate',
            // "Premium" is named here (NAIC: "The regular payment you make to an insurance company to keep your
            // coverage active"), because lesson 5 and later say it with no definition; the small coin shows it.
            // "Say": the state before has the bike stolen with nothing to cover it, so this is the other what-if,
            // and no other story has to agree that Sid insures his bike. "Insurance" and "helps pay", never
            // "insurer" or "covered loss": a first-lesson reader has neither word (check round, 2026-10-29).
            caption: 'Say Sid pays for insurance: a bit each month, called a premium. If the bike is stolen, it helps pay.',
            a11y: "A gold seal, the insurance company, appears. A small coin rises to it from Sid's hand, 5 dollars a month, and a big one comes back: it pays 100 dollars.",
            // The seal's own name, ending just left of it (the seal is x 44 to 52), so the two read as one thing.
            labels: [label('ins', `Insurance: ${usd(INSURER_PAYS)}`, at(9, 7)), label('prem', `${usd(PREMIUM)} a month`, at(50, 46))],
            cast: [
              still('sid', SID),
              still('bike', RACK_BIKE),
              { actor: 'bike', do: 'ghost', instant: true, ghostSprite: 'bike-gone-night' },
              { actor: 'seal', do: 'stamp', at: SEAL, atMs: 200 },
              // Both halves of insurance, in the order they happen: a little goes up each month (the small coin,
              // from just outside Sid's hand to just under the seal, then gone), and the insurer's share comes
              // down when the loss happens (the big coin). The payout waits until the premium has faded, so the
              // two coins never meet; both paths stay right of the bike and left of Sid's body.
              { actor: 'premium', do: 'enter', from: at(55, 33), at: at(49, 18), atMs: 600, ms: 600 },
              { actor: 'premium', do: 'exit', atMs: 1300 },
              { actor: 'payout', do: 'enter', from: at(45, 16), at: SID_HAND6, atMs: 1650, ms: 600 },
            ],
          },
          {
            chip: 'Spread out',
            frame: 'page',
            // Named here (SEC: "The practice of spreading money among different investments to reduce risk is
            // known as diversification"), because lessons 3, 7, 9 and later say "diversified" with no definition.
            // The three places are named (check round: the loan's teal paper meant nothing unnamed): stock, cash
            // and a loan, the SEC's own kinds of investment, drawn as the card, the bank and IF4's teal loan paper.
            caption: 'Sriyan splits savings: a piece of a company, a bank, a loan. That is diversifying. If one drops, two are left.',
            a11y: "Sriyan's page: his 80 dollars in a piece of a company, a bank and a loan. The 20 dollar company piece puffs to an outline. He still has 60 dollars.",
            labels: [label('saved', `Saved ${usd(SPREAD)}`, OWN_PILL), label('lost-place', `Lost ${usd(LOST_PLACE)}`, LOST_PLACE_PILL, 'warn'), label('left', `Still has ${usd(STILL_HAS)}`, NET_PILL, 'accent')],
            cast: [
              { actor: 'place-card', do: 'stamp', at: PLACE.card, atMs: 100 },
              { actor: 'place-bank', do: 'stamp', at: PLACE.bank, atMs: 300 },
              { actor: 'place-note', do: 'stamp', at: PLACE.note, atMs: 500 },
              // The one that drops: a puff on the card, then its dashed outline. The "Lost" pill names it after.
              { actor: 'puff', do: 'play', at: at(9, 20), atMs: 1000 },
              { actor: 'place-card', do: 'ghost', ghostSprite: 'place-card-gone', atMs: 1100 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Insurance',
      // The vocab definition (CFPB, NAIC), so one meaning; it avoids every vocab term word. "The losses it lists"
      // is NAIC's "covered losses" without the word "covered", which a first-lesson reader does not have.
      plain: 'A plan you pay into regularly, so a company helps pay for the losses it lists, like a theft.',
      scene: { archetype: 'shield', accent: 'green', explain: 'Without it, you may have to pay the whole cost yourself.', story: { artKey: ART, still: 'insured' } },
    },
  ],
};

/* ── Screen 7: the five jobs, named ──────────────────────────────────────────────────────────── */
// Shown (screens 4 and 6), now named and gathered: the course's house of five pillars, the picture its opener
// paints, its five medallions lit in two groups and then together. "Transfer" is glossed where it appears
// (Cooperative Extension: estate planning is "arranging for the orderly transfer of your property and
// resources to other people"). The pillars are the course's frame, so the footer says so.
// https://personal-finance.extension.org/planning-for-your-estate
// MyMoney.gov "MyMoney Five", https://www.mymoney.gov/mymoneyfive
const MEDS = [at(6, 9), at(20, 9), at(34, 9), at(48, 9), at(62, 9)];
const MED_IDS = ['med-earn', 'med-save', 'med-invest', 'med-protect', 'med-transfer'];
/** Name pills zig-zag on the columns, two lanes, so neighbours never meet (Protect and Transfer are wide). */
const LANE_A = 24;
const LANE_B = 32;
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'The five jobs',
  title: 'Five jobs of wealth',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'The five pillars',
        artKey: ART,
        footer: 'This course calls these five jobs the five pillars of wealth management.',
        states: [
          {
            chip: 'Build it',
            frame: 'pillars',
            caption: 'Earning money, saving some, and investing it so it can grow: these three jobs build wealth.',
            a11y: 'On the house of five pillars, the first three medallions light up gold: a coin for earn, a jar for save, a rising arrow for invest.',
            labels: [label('earn', 'Earn', at(6, LANE_A)), label('save', 'Save', at(20, LANE_B)), label('invest', 'Invest', at(33, LANE_A))],
            cast: MED_IDS.slice(0, 3).map((id, i): StoryCue => ({ actor: id, do: 'stamp', at: MEDS[i], atMs: 200 + i * 300 })),
          },
          {
            chip: 'Keep it',
            frame: 'pillars',
            caption: 'Protecting it from big hits, and planning who gets it someday, called transfer: these two jobs keep it.',
            a11y: 'The last two medallions light up too: a shield for protect and a key for transfer, beside the three already lit.',
            labels: [label('protect', 'Protect', at(45, LANE_B)), label('transfer', 'Transfer', at(55, LANE_A))],
            cast: [
              ...MED_IDS.slice(0, 3).map((id, i) => still(id, MEDS[i])),
              ...MED_IDS.slice(3).map((id, i): StoryCue => ({ actor: id, do: 'stamp', at: MEDS[i + 3], atMs: 200 + i * 300 })),
            ],
          },
          {
            chip: 'All five',
            frame: 'pillars',
            // The five names said together once (a toggle holds at most 4 labels, so the caption names them).
            caption: 'Earn, save, invest, protect and transfer: doing all five over many years is called wealth management.',
            a11y: 'All five medallions shine together on the house of five pillars: earn, save, invest, protect and transfer.',
            cast: [...MED_IDS.map((id, i) => still(id, MEDS[i])), { actor: 'glint', do: 'play', at: at(39, 10), atMs: 300 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Wealth management',
      plain: 'Planning all five money jobs together: earn, save, invest, protect and transfer.',
      scene: { archetype: 'rulebook', accent: 'green', explain: 'Build it up with the first three, keep it with the last two.', story: { artKey: ART, still: 'five' } },
    },
    {
      kind: 'takeaway',
      // The lesson's one idea in a sentence, describing what happens, never what to do (3.3).
      body: "Wealth is what you keep. It grows as you keep more and lasts if one hit can't take it all.",
      scene: { archetype: 'target', accent: 'green', story: { artKey: ART, still: 'friends' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and the definitions say
// what the Learn cards say. Every `ask` is a NEW situation with no term word in it, so the quiz tests the idea,
// and no made-up number (an ask has no Example tag, CONSTITUTION 3.1; IF4, PF1 and CF1 asks carry none).
// No definition uses another term's words (native-lesson-pin): "paid back what you owe", never "debts".
// SEC "Saving and Investing" (net worth, assets, debts); CFPB and NAIC (insurance); the URLs above.
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Net worth',
      definition: "What you own minus what you owe: what you'd have if you sold it all and paid back what you owe.",
      example: `Example: Sid owns ${usd(OWN)} and owes ${usd(OWE)}, so his is ${usd(NET)}.`,
      sentence: 'It goes up when you keep more, and down when you owe more or lose things.',
      ask: 'Which word fits? Mia adds up everything she owns, then takes away everything she owes.',
    },
    {
      term: 'Asset',
      definition: 'Something you own that has money value, like cash, savings or a bike you could sell.',
      example: `Example: Sid's bike, which he could sell for ${usd(BIKE)}, is one of his assets.`,
      sentence: 'It goes on the own side of the page.',
      ask: "Which word fits? Jo's old skateboard, which she could still sell to someone.",
    },
    {
      term: 'Debt',
      definition: 'Money you owe someone and must pay back, like a loan from a friend.',
      example: `Example: the ${usd(OWE)} Sid owes Sriyan is a debt.`,
      sentence: 'It goes on the owe side of the page.',
      ask: 'Which word fits? The money Kai borrowed from a friend and still has to pay back.',
    },
    {
      term: 'Insurance',
      definition: 'A plan you pay into regularly, so a company helps pay for the losses it lists, like a theft.',
      example: `Example: say Sid pays a ${usd(PREMIUM)} premium each month; if his bike is stolen, the company pays ${usd(INSURER_PAYS)}.`,
      sentence: 'It keeps one big loss from landing all on you.',
      ask: 'Which word fits? Ana pays a company a little each month, and if her laptop is stolen, it pays part of a new one.',
    },
    {
      term: 'Wealth management',
      definition: 'Planning all five money jobs together: earn, save, invest, protect and transfer.',
      example: 'Example: earning at Moon Tees, saving each week and guarding what you build are all parts of it.',
      sentence: 'The first three jobs build it up; the last two keep it.',
      ask: 'Which word fits? A family plans how it earns, grows, guards and hands down its money for years.',
    },
  ],
};

/* ── Practice (screens 9 to 12) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers
// starts "Example:" (CONSTITUTION 3.1).

// Apply rung: screen 3's worked page faded into a problem, a new person and new numbers. Each wrong option is
// a real slip: forgetting the debt ($290), adding it ($340), counting only the cash ($150).
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Lena has ${usd(LENA_SAVED)} saved and a phone she could sell for ${usd(LENA_PHONE)}. She owes ${usd(LENA_OWES)}. What's her net worth?`,
  options: [usd(LENA_NET), usd(LENA_OWN), usd(LENA_OWN + LENA_OWES), usd(LENA_SAVED - LENA_OWES)],
  correct: 0,
  explanation: `She owns ${usd(LENA_SAVED)} plus ${usd(LENA_PHONE)}, which is ${usd(LENA_OWN)}, and owes ${usd(LENA_OWES)}. Own minus owe: ${usd(LENA_OWN)} minus ${usd(LENA_OWES)} is ${usd(LENA_NET)}.`,
  explainWhenRight: true,
  // Lena's page in Sriyan's notebook style: her coin and phone on the own side, a note on the owe side. No pills.
  scene: {
    artKey: ART,
    frame: 'page',
    a11y: "A notebook page: a gold coin and a phone on the left, what Lena owns, and a teal note on the right, what she owes.",
    cast: [still('cash', at(12, 22)), still('phone', at(13, 31)), still('debt', SLOT.debt)],
  },
};

// Classify rung: a new situation in the story's world, matched to one of the five jobs. A what-if ("say"), so
// no other story has to agree that Moon Tees pays for cover. CFPB and NAIC (insurance), the URLs above.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: say Deon pays ${usd(DEON_PREMIUM)} a month so that if a storm ruins Moon Tees' shirts, he gets help paying. Which job is that?`,
  options: ['Protect', 'Transfer', 'Invest', 'Earn'],
  correct: 0,
  explanation: 'Protect. He pays a little each month so one big loss, like a storm, hurts the shop less. That is insurance.',
  explainWhenRight: true,
  // CF1's shop on a rainy night: the storm the question imagines, Deon at his counter. No cast, no labels.
  // Framed higher than screen 2's shop (rows 5 to 39, not 18 to 50): the rain on the window and the moon sign
  // fill the strip, so the two shop questions do not look alike (review, 2026-10-29).
  scene: {
    artKey: ART,
    frame: 'shop-rain',
    band: [5, 39],
    a11y: 'Moon Tees on a rainy night: rain on the shop window, the lamps low and the shirt case nearly bare, Deon at the counter.',
  },
};

// Deep "why" rung (IES Rec. 7): it needs screens 3 and 6 together. The correct option is not the unique
// longest. Distractors: a hit stops income (it does not), a theft adds a debt (it does not). The prompt gives
// the two numbers, never the words "most of": the learner sees that 130 of 250 is most (check round,
// 2026-10-29: "most of what Sid owns is his bike" in the prompt was the right answer's own words).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: Sid owns ${usd(OWN)} in all, and ${usd(BIKE)} of that is his bike. Why could one theft hurt his net worth so much?`,
  options: ['Most of it is in that one thing', 'His pay would stop after a theft', 'A theft adds to what he owes'],
  correct: 0,
  explanation: 'When most of what you own is one thing, losing it takes most of your net worth at once. Insurance or spreading out makes one loss smaller.',
  explainWhenRight: true,
  // The gate at night, Sid by his bike on the low wall: the thing the question is about, before anything happens.
  scene: {
    artKey: ART,
    frame: 'gate',
    a11y: 'At the park gate at night, Sid stands beside his blue bike, which leans on the low wall under the lamp.',
    cast: [still('sid', SID), still('bike', RACK_BIKE)],
  },
};

// Whole-lesson retrieval: statements from screens 3, 4 and 6, balanced 2 true and 2 false, each explaining itself.
// SEC (negative net worth, spreading out), CFPB and NAIC (insurance): the URLs above.
const s12: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The five pillars lit: the four statements recap the whole lesson, so the scene is its summary picture.
  // Rows 5 to 37: the frieze with its five lit medallions whole, the column tops below. The default band
  // (18 to 50) cut the medallions off at their rims (review, 2026-10-29).
  scene: { artKey: ART, frame: 'five', band: [5, 37], a11y: 'The house of five pillars with all five medallions lit: a coin, a jar, a rising arrow, a shield and a key.' },
  statements: [
    { s: 'A big paycheck means a big net worth.', a: false, explanation: "Net worth is what you own minus what you owe. Pay that is all spent adds nothing to it." },
    { s: 'Net worth can be below zero.', a: true, explanation: "If you owe more than you own, it's less than zero." },
    // Screen 6's footer says it: insurance pays its share, which may not be the whole cost.
    { s: 'With insurance, a stolen bike costs you nothing.', a: false, explanation: 'You pay for insurance each month, and it pays its share of a loss, which may not be the whole cost.' },
    { s: 'Splitting savings across a few places can make one loss hurt less.', a: true, explanation: 'If one place drops, the others are still there.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these out of context, so each is a self-contained situation. The correct
// option is never the unique longest; the wrong ones are the lesson's misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    question: `Example: someone owns ${usd(C1_OWN)} in cash and things, and owes ${usd(C1_OWE)}. What is their net worth?`,
    options: [usd(C1_OWN - C1_OWE), usd(C1_OWN), usd(C1_OWN + C1_OWE), usd(C1_OWE)],
    correct: 0,
    explanation: `Net worth is what you own minus what you owe: ${usd(C1_OWN)} minus ${usd(C1_OWE)} is ${usd(C1_OWN - C1_OWE)}.`,
  },
  {
    question: 'Two people earn the same pay. One spends it all; the other saves some each week. What happens to their net worth?',
    options: ["Only the saver's grows", 'Both grow the same', "The spender's grows more", 'Neither one can change'],
    correct: 0,
    explanation: "Pay coming in doesn't add to net worth by itself. Only what is kept does, so only the saver's grows.",
  },
  {
    question: 'Planning who will get what you own someday is which of the five wealth jobs?',
    options: ['Transfer', 'Protect', 'Invest', 'Earn more'],
    correct: 0,
    explanation: 'Transfer is planning who gets what you own someday. Protect guards against big losses; earn and invest build it up.',
  },
  {
    question: 'What does insurance do?',
    options: ['Helps pay for losses it lists', 'Makes your money always grow', 'Pays back every payment you made', 'Stops bad things from happening'],
    correct: 0,
    explanation: 'You pay a small amount regularly, and if a loss it lists happens, like a theft, the company helps pay.',
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: 'Why do some people spread their savings across several places?',
    options: ["So one loss can't take it all", 'Spreading out always earns more', 'So they never owe anyone money', "One place can't hold that much"],
    correct: 0,
    explanation: 'If one place loses money, the others are still there. Spreading out can limit losses, but it never promises a gain.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one is
 * a made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [],
  examples: [
    usd(PAY),
    usd(BIKE),
    usd(PHONES),
    usd(OWN),
    usd(OWE),
    usd(NET),
    usd(OWN_NO_BIKE),
    usd(NET_NO_BIKE),
    usd(SAVE_A_WEEK),
    usd(SAVED),
    '$0',
    usd(INVESTED),
    usd(BIG_PAY),
    usd(SMALL_SAVE),
    usd(PREMIUM),
    usd(INSURER_PAYS),
    usd(SPREAD),
    usd(LOST_PLACE),
    usd(STILL_HAS),
    usd(LENA_SAVED),
    usd(LENA_PHONE),
    usd(LENA_OWES),
    usd(LENA_OWN),
    usd(LENA_NET),
    usd(LENA_OWN + LENA_OWES),
    usd(LENA_SAVED - LENA_OWES),
    usd(DEON_PREMIUM),
    usd(C1_OWN),
    usd(C1_OWE),
    usd(C1_OWN - C1_OWE),
    usd(C1_OWN + C1_OWE),
  ],
};

export const lesson: NativeLesson = {
  key: 'wealth-management:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: 'b10a60dd', title: 'Building & Preserving Wealth', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'Building & Preserving Wealth',
  // The source lesson's xp, so the part shares and "Collect +50 XP" do not move.
  xp: 50,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12],
  challenge,
};

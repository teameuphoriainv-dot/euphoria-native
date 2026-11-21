/**
 * Business Strategy lesson 1, "What Is Business Strategy?", rewritten for the phone ("The shop next door").
 *
 * OWNER DECISION, 2026-10-28 (Sriyan): "finish doing the visual new types of story lessons for the other
 * pathways ... make sure that you do like 5 pathways by end of the night". Lesson 1 of Personal Finance,
 * Global Economics, Corporate Finance, Business Strategy and Financial Analytics becomes an interactive
 * pixel story, modelled on Investing Fundamentals (native-lessons/if1.ts to if25.ts). His words for those
 * stories hold here: "Use our names Sid and Sriyan and Deon and make short stories while including Atlas.
 * Make them super quality though, and blend better in the screen rather than just like a square
 * floating." "Make sure the stories are clean and polished, and the animations don't have any overlaps.
 * Make sure the questions make sense and actually build up knowledge throughout. It should be building on
 * each other, not just throwing concepts at them." On quiz pictures: "rather keep pics", then "cut the
 * dialogue": every question keeps its full picture, and its words fit an iPhone 17.
 * This lesson is rewritten IN THE APP ONLY: it replaces the synced lesson inside the native app, and the
 * website keeps its own (courseIndex.ts, the raw loader, is untouched). It assumes nothing: a learner may
 * open this pathway first, so the friends are introduced in one line and nothing points at another
 * course. Every made-up number is tagged as an example (CONSTITUTION 3.1); nothing says what anyone
 * should do with their money (3.3); no em or en dashes (section 4). Build spec: scratchpad
 * stories/bs1/spec.md (2026-10-28).
 *
 * THE STORY. Deon's Moon Tees sells plain tees on Elm Street. A big shop opens next door and sells them for
 * less than they cost Moon Tees to make, so Moon Tees cannot win on price. With Sid (the bold one, a hunch)
 * and Sriyan (the careful one, a notebook), Deon picks where to compete (town teams and clubs), how to win
 * (custom designs, each made for its team) and what not to do (plain tees). Every later screen returns to that street: the two
 * ways to win, the trade-off, the copy that does not last, the moat that does, and the five pushes on the
 * shop. Words, each shown in a picture before it is named: competitive advantage (with cost leadership and
 * differentiation named on the toggle), trade-off, strategy, moat, five forces.
 *
 * WHAT LATER LESSONS NEED FROM THIS ONE (lessons 2 to 25 stay the synced lessons; course data grep,
 * 2026-10-28): competitive advantage (lesson 8 defines a technological moat AS "a competitive advantage
 * built on ..."), moat (lessons 8 to 15), cost leadership and differentiation (lesson 3 uses both without
 * defining cost leadership), trade-offs (lessons 9, 14, 19, 22) and Porter's Five Forces (the lesson 10
 * capstone). Network effects (lesson 2), the flywheel (lesson 10) and disruption (lesson 8) are taught
 * where they are used, so they are left out here.
 *
 * SOURCES. Only these facts appear in the lesson, each also cited beside the string that uses it. No real
 * $ or % figure is shown.
 *  - Michael E. Porter, "What Is Strategy?", Harvard Business Review, 1996: "Strategy is making trade-offs
 *    in competing." "The essence of strategy is choosing what not to do." "A company can outperform rivals
 *    only if it can establish a difference that it can preserve." "It must deliver greater value to
 *    customers or create comparable value at a lower cost, or do both."
 *    https://hbr.org/1996/11/what-is-strategy
 *  - Harvard Business School, Institute for Strategy & Competitiveness (Porter's institute), "Strategy
 *    Explained": "Strategy defines the company's distinctive approach to competing and the competitive
 *    advantages on which it will be based." "A good competitive strategy is one that creates unique value
 *    for a particular set of customers." "Strategy requires you to make trade-offs in competing, choosing
 *    what not to do." https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx
 *  - ISC, "Strategic Positioning": positioning should translate into "a premium price or lower costs"; "To
 *    command a premium price, a company must deliver distinctive value to customers. This is
 *    differentiation."; "To compete on cost ... This is cost leadership."; "companies that try to be all
 *    things to all customers can wind up getting stuck in the middle".
 *    https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx
 *  - ISC, "The Five Forces": Threat of New Entrants, Bargaining Power of Suppliers, Bargaining Power of
 *    Buyers, Threat of Substitute Products or Services, Rivalry Among Existing Competitors; "The Five
 *    Forces determine the competitive structure of an industry, and its profitability."
 *    https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx
 *  - Porter, "The Five Competitive Forces That Shape Strategy", HBR, 2008: "competition for profits goes
 *    beyond established industry rivals to include four other competitive forces as well: customers,
 *    suppliers, potential entrants, and substitute products."
 *    https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy
 *  - ISC, "About Michael Porter": "the Bishop William Lawrence University Professor at Harvard Business
 *    School". https://www.isc.hbs.edu/about-michael-porter/Pages/default.aspx
 *  - Warren Buffett, Berkshire Hathaway 2007 shareholder letter: "A truly great business must have an
 *    enduring 'moat' that protects excellent returns"; "competitors will repeatedly assault any business
 *    'castle'"; examples "the low-cost producer" and "a powerful world-wide brand"; "'moats', a metaphor for
 *    the superiorities they possess that make life difficult for their competitors".
 *    https://www.berkshirehathaway.com/letters/2007ltr.pdf
 *  - Design: the same research IF1 and IF4 cite (CESE 2017 schema building and worked examples; IES
 *    "Organizing Instruction and Study", Rec. 2, 4, 5, 7; Fyfe et al. on concreteness fading).
 *
 * LEFT OUT ON PURPOSE (the raw lesson's claims that a check could not hold, or that a 13 year old does not
 * need on day 1): every real company and its numbers (Kodak, Amazon's "$2 trillion", Netflix and
 * Blockbuster, the airline "near zero" profit, Google's 91%, Costco, Coca-Cola, Nokia, TSMC, ASML), the
 * five moat types and their ranking (a judgement, not a fact), network effects, the flywheel, disruption.
 *
 * ONE WORD PER IDEA: "rivals" (never competitors), "edge" for what a company has over rivals until the
 * card names it competitive advantage, "cost less" and "be different" before their names, "the big shop"
 * for the rival every time, "push" for a force, "earn" (never profitability or margin).
 *
 * HOW IT REACHES THE APP. src/lib/native-lessons/index.ts swaps this in at the wrapped loader
 * (curriculum/index.ts) only while `source.fingerprint` matches the raw synced lesson, exactly as IF1.
 * The lead registers it there and its art in pixel/stories/index.ts.
 *
 * Scene coordinates are scene pixels on the 80 x 60 story canvas, top-left anchors, tuned against the art
 * in src/lib/pixel/stories/bs1-story.ts (Deon is drawn INTO the shop and back room frames at DEON_AT,
 * bs1-places.ts). Pure data: no React Native imports, so the pins load it under node.
 */
import type { ChallengeQuestion } from '../curriculum/types';
import type { ScenePoint, StoryCue } from '../mobile-lesson/parts/story';
import type { MobileDeck } from '../mobile-lesson/types';
import type { NativeChoiceStep, NativeFigures, NativeLesson, NativeTrueFalseStep, NativeVocabStep } from './types';

const ART = 'bs1';
const deckId = (screen: number) => `native:business-strategy:1:s${String(screen)}`;

/*
 * THE EXAMPLE NUMBERS, all made up (CONSTITUTION 3.1: every screen that shows one says "Example"). The sums
 * the lesson states are computed here, so a changed number can never leave a total that no longer adds up.
 */
/** The big shop's price for a plain tee, and what one plain tee costs Moon Tees to make. */
const BIG_PRICE = 7;
const OUR_COST = 8;
/** A custom team tee: buyers pay more for a design that is theirs. */
const TEAM_PRICE = 18;
/** Practice: hoodies. The big shop's price, Moon Tees' cost, and what matching that price does. */
const HOODIE_PRICE = 15;
const HOODIE_COST = 20;
const HOODIE_LOSS = HOODIE_COST - HOODIE_PRICE; // 5, the answer
const usd = (n: number) => `$${String(n)}`;

/*
 * THE STAGE (bs1-places.ts, "THE STAGE GRID"). Sriyan, the careful one, always on the LEFT facing right;
 * Sid, the bold one, always on the RIGHT facing left; Deon drawn into the shop and the back room between
 * them. Nobody ever crosses the middle, so no two people overlap and no one walks over Deon.
 */
const at = (x: number, y: number): ScenePoint => ({ x, y });
/** Already there: placed at its end state with no motion, so Back and Reduce Motion show the same picture. */
const still = (actor: string, p: ScenePoint): StoryCue => ({ actor, do: 'slide', instant: true, at: p });
/** The friends' top row: feet end on row 43, on the curb or floor line (row 44). */
const Y = 23;
/** Sriyan, 14x21 facing right: ink x 9..20, his hand the two columns at x 19..20 on rows 34..35. */
const SRI = at(7, Y);
/** Sid, 14x21 facing left: ink x 59..70. */
const SID = at(59, Y);
/** A held thing rests just OUTSIDE Sriyan's hand, touching it edge to edge, never on his body. */
const SRI_HAND = at(21, 33);
/** The two shoppers in front of the big shop's window (ink x 24..32 and 40..48), clear of its door. */
const SHOPPER_A = at(38, Y);
const SHOPPER_B = at(22, Y);
/** Walk-ins start just off stage. */
const OFF_L = -14;
const OFF_R = 82;
/** Pixel Atlas: right of Moon Tees above the neighbour's roof or awning, or on the back room's bare wall left of the board. */
const ATLAS_SKY = at(63, 5);
const ATLAS_WALL = at(7, 4);
/** Sid's price-cut card on the board's right half, beside Sriyan's pinned notes. */
const CARD = at(40, 5);
/** On the counter or table, left and right of Deon's hands (x 33..46), never touching them. */
const COUNTER_L = at(24, 30);
const STACK_L = at(23, 31);
const STACK_R = at(48, 31);
const BINDERS = at(24, 29);
/** The big shop's door, where its new sign goes. */
const DOOR_SIGN = at(60, 24);
/*
 * Labels live in the floor lane (y 46, rows 46 to 52) under everyone's feet, so a pill never sits on a
 * person. On the board close-up they sit beside or under their card instead, clear of every card and arrow.
 */
const FLOOR_LABEL_Y = 46;
/** The board close-up: each push is a pinned card and a chalk arrow pointing at the crescent. */
const FORCE = {
  new: { card: at(8, 7), arrow: at(23, 15) },
  rival: { card: at(7, 23), arrow: at(22, 27) },
  buyers: { card: at(8, 43), arrow: at(23, 37) },
  supplier: { card: at(60, 23), arrow: at(51, 27) },
  sub: { card: at(59, 7), arrow: at(51, 15) },
} as const;

/* ── Screen 1: the story ─────────────────────────────────────────────────────────────────────── */
// The story is made up and tagged "Example story" on every beat (CONSTITUTION 3.1). A shop with a problem
// comes before any word (concreteness fading), and one made-up shop carries every example after this (IES
// Rec. 4). Orchid and gold always mean Moon Tees (the course's house colours), red the rival.
// Beat 3 and 4 are the problem a strategy answers: a rival that can charge less than it costs you to make
// the thing. Porter: a company must "create comparable value at a lower cost" or "deliver greater value",
// https://hbr.org/1996/11/what-is-strategy
const s1: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(1),
  label: 'A story',
  title: 'The shop next door',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'story',
        title: 'The shop next door',
        artKey: ART,
        tag: 'Example story',
        autoplay: false,
        beats: [
          {
            frame: 'shop',
            // The one line that introduces the friends: a learner may open this pathway first. Named in the
            // order they walk in and stand, left to right, so the picture says which name is which.
            caption: 'Deon runs Moon Tees, a T-shirt shop on Elm Street. His friends Sriyan and Sid often stop by to help.',
            a11y: 'Moon Tees on Elm Street at night, Deon at his counter. Sriyan walks up on the left and Sid on the right. Atlas floats in the sky.',
            cast: [
              still('atlas', ATLAS_SKY),
              { actor: 'sriyan', do: 'enter', walk: true, from: at(OFF_L, Y), at: SRI, ms: 1100 },
              { actor: 'sid', do: 'enter', walk: true, from: at(OFF_R, Y), at: SID, atMs: 300, ms: 1100 },
              { actor: 'atlas', do: 'play', at: ATLAS_SKY, atMs: 1500 },
            ],
          },
          {
            frame: 'next-door',
            // "Shoppers start going there": two walk past Moon Tees' corner to the big shop's window.
            // "Sell for", never "cost": in this lesson cost is what a tee costs Moon Tees to make (beat 3).
            caption: `Then a big new shop opens next door. It sells plain tees for just ${usd(BIG_PRICE)}, and shoppers start going there.`,
            a11y: "The big new shop next door, its window piled high with plain white tees. Two shoppers walk past Moon Tees' corner to its window.",
            cast: [
              { actor: 'shopper-a', do: 'enter', walk: true, from: at(OFF_L, Y), at: SHOPPER_A, ms: 1800 },
              // A second later, so the two never overlap on the way.
              { actor: 'shopper-b', do: 'enter', walk: true, from: at(OFF_L, Y), at: SHOPPER_B, atMs: 1000, ms: 1500 },
            ],
          },
          {
            frame: 'back-room',
            // Sid is the bold one who goes with a hunch; Sriyan is the careful one who writes things down.
            caption: `Sid's hunch: charge even less. But Sriyan checks his notebook first. Each plain tee costs Moon Tees ${usd(OUR_COST)} to make.`,
            a11y: "Moon Tees' back room. A card with a price tag and a down arrow is pinned to the board: Sid's idea. Sriyan opens his notebook.",
            cast: [
              still('atlas', ATLAS_WALL),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'card-cut', do: 'stamp', at: CARD, atMs: 200 },
              { actor: 'notebook', do: 'enter', at: SRI_HAND, atMs: 1000 },
              { actor: 'atlas', do: 'play', at: ATLAS_WALL, atMs: 1600 },
            ],
          },
          {
            frame: 'back-room',
            // The numbers move to the labels so the caption carries the meaning (say it once).
            // "Or lower": even matching the big shop's price loses money, since a tee costs more than that to make.
            caption: "At the big shop's price or lower, Moon Tees loses money on every tee. So it can't win on price.",
            a11y: "The price card on the board is crossed out in red. Sriyan holds his notebook: Moon Tees' cost is 8 dollars, the big shop's price 7.",
            labels: [
              { id: 'cost', text: `Our cost: ${usd(OUR_COST)}`, at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'price', text: `Big shop: ${usd(BIG_PRICE)}`, at: at(48, FLOOR_LABEL_Y), tone: 'warn' },
            ],
            cast: [
              still('atlas', ATLAS_WALL),
              still('sriyan', SRI),
              still('sid', SID),
              still('notebook', SRI_HAND),
              still('card-cut', CARD),
              { actor: 'card-cut', do: 'ghost', ghostSprite: 'card-cut-x', atMs: 300 },
            ],
          },
          {
            frame: 'shop-team',
            // The whole strategy in one line, before any of its words: who (town teams and clubs), how
            // (their own designs), what not (plain tees). ISC "Strategy Explained": "unique value for a
            // particular set of customers", https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx
            // "Each with its own design": a design made for that team, never "their own designs", which
            // could mean either the friends' designs or the teams'.
            caption: 'Together they pick a plan: custom shirts for town teams and clubs, each with its own design. No more plain tees.',
            a11y: 'Moon Tees now shows custom team shirts in orchid and gold and a team pennant. Sriyan and Sid stand by Deon. Atlas does a happy hop.',
            cast: [
              still('atlas', ATLAS_SKY),
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'glint', do: 'play', at: at(49, 26), atMs: 300 },
              { actor: 'atlas', do: 'play', at: ATLAS_SKY, atMs: 900 },
            ],
          },
        ],
      },
    },
  ],
};

/* ── Screen 2: quick check, why price can't win ──────────────────────────────────────────────── */
// Recall of the story's turning point, in its own numbers. The wrong options are real beliefs: shoppers
// ignore price; shops can't set their own prices.
const s2: NativeChoiceStep = {
  type: 'microCheck',
  // "Example:", as every question with a made-up number (CONSTITUTION 3.1): a choice step has no tag.
  // "Even less", the story's own words (beat 3): less than the big shop, not just less than before.
  question: `Example: the big shop sells plain tees for ${usd(BIG_PRICE)}. Why can't Moon Tees just charge even less?`,
  options: [`Each tee costs it ${usd(OUR_COST)} to make`, 'Shoppers never care about price', "Shops there can't change prices"],
  correct: 0,
  explanationCorrect: `Right. Any price under ${usd(BIG_PRICE)} is less than the ${usd(OUR_COST)} a tee costs, so every sale would lose money.`,
  explanationWrong: `It's the cost. Each tee costs Moon Tees ${usd(OUR_COST)} to make, so selling below ${usd(BIG_PRICE)} loses money on every one.`,
  explainWhenRight: true,
  // Both friends, no notebook and no labels: either would point at the answer.
  scene: {
    artKey: ART,
    frame: 'back-room',
    a11y: "Sriyan and Sid stand on either side of Deon in Moon Tees' back room, the planning board above him.",
    cast: [still('sriyan', SRI), still('sid', SID)],
  },
};

/* ── Screen 3: two ways to win ───────────────────────────────────────────────────────────────── */
// Shown, then named: the toggle shows each way with a shop doing it and names it in its caption; the term
// card then names what both are. ISC "Strategic Positioning": "a premium price or lower costs"; "This is
// differentiation."; "This is cost leadership."
// https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx
// Porter, HBR 1996: "deliver greater value to customers or create comparable value at a lower cost",
// "A company can outperform rivals only if it can establish a difference that it can preserve."
// https://hbr.org/1996/11/what-is-strategy
const s3: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(3),
  label: 'Advantage',
  title: 'Two ways to win',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Two ways to win',
        artKey: ART,
        footer: 'Example shops and prices. The two ways are from Michael Porter at Harvard.',
        states: [
          {
            chip: 'Cost less',
            frame: 'next-door-team',
            // "By the thousand" is the story's made-up reason its costs are lower; the name is the real idea.
            caption: 'Cost less: the big shop buys shirts by the thousand, so each costs it less. This is called cost leadership.',
            a11y: 'The big shop next door, its window piled with plain tees, two shoppers at the glass. A label says 7 dollars a tee.',
            labels: [{ id: 'price', text: `${usd(BIG_PRICE)} a tee`, at: at(26, FLOOR_LABEL_Y), tone: 'ink' }],
            cast: [still('shopper-b', SHOPPER_B), still('shopper-a', SHOPPER_A), { actor: 'glint', do: 'play', at: at(23, 23), atMs: 200 }],
          },
          {
            chip: 'Be different',
            frame: 'shop-team',
            caption: "Be different: offer what buyers will pay more for, like a team's own design. This is called differentiation.",
            a11y: 'At Moon Tees, a new orchid and gold team shirt lands on the counter beside Deon. A label says 18 dollars a team tee.',
            labels: [{ id: 'price', text: `${usd(TEAM_PRICE)} team tee`, at: at(24, FLOOR_LABEL_Y), tone: 'accent' }],
            cast: [still('sriyan', SRI), still('sid', SID), { actor: 'tee-team', do: 'stamp', at: COUNTER_L, atMs: 300 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Competitive advantage',
      // Both ways from the toggle, plainly (Porter, HBR 1996: "greater value to customers or ... comparable
      // value at a lower cost"). Not "so customers pick it": a cost edge can also mean earning more at the
      // same price. "Edge" is named here, so the moat card can build on it.
      plain: "A company's edge over its rivals, from lower costs or from something buyers value more.",
      scene: {
        archetype: 'target',
        accent: 'green',
        // Porter, HBR 1996: "a difference that it can preserve". It sets up the moat on screen 6.
        explain: 'Michael Porter: a company beats its rivals only with a difference it can keep.',
        story: { artKey: ART, still: 'advantage' },
      },
    },
  ],
};

/* ── Screen 4: quick check, apply "be different" ─────────────────────────────────────────────── */
// Apply rung: a new product (hoodies) for the same shop, so the learner uses the idea, not the story's
// answer. Each wrong option is the other way or neither: the lowest price (cost), copying (no edge).
const s4: NativeChoiceStep = {
  type: 'microCheck',
  question: 'Moon Tees adds hoodies. Which idea makes them different, not cheaper?',
  options: ["A club's own logo on each one", 'Plain hoodies at the lowest price', "Hoodies just like the big shop's"],
  correct: 0,
  explanationCorrect: "Right. A club's own logo is something buyers value that the big shop doesn't offer. That's differentiation.",
  explanationWrong: "It's the club logo. Being different means offering what buyers value more. The lowest price is the cost way, and copying is neither.",
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop-team',
    a11y: 'Moon Tees with its custom team shirts, Sriyan and Sid on either side of Deon at the counter.',
    cast: [still('sriyan', SRI), still('sid', SID)],
  },
};

/* ── Screen 5: what Moon Tees gives up ───────────────────────────────────────────────────────── */
// The trade-off, shown, then named, then the whole plan named as a strategy. "Stuck in the middle": ISC
// "Strategic Positioning", https://www.isc.hbs.edu/strategy/business-strategy/Pages/strategic-positioning.aspx
// ("companies that try to be all things to all customers CAN wind up getting stuck in the middle", so
// "could", never "would"). The chip is "Keep both" (both kinds of shirt, the two stacks on the table),
// never "Do both": the same page and Porter (HBR 1996, "or do both") say a company can sometimes cost
// less AND be different, so "both ways to win fail" would be false.
// "Strategy requires you to make trade-offs in competing, choosing what not to do": ISC "Strategy
// Explained", https://www.isc.hbs.edu/strategy/Pages/strategy-explained.aspx
// "The essence of strategy is choosing what not to do": Porter, HBR 1996, https://hbr.org/1996/11/what-is-strategy
const s5: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(5),
  label: 'Trade-offs',
  title: 'What Moon Tees gives up',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What will Moon Tees give up?',
        artKey: ART,
        footer: 'Example shop. Porter: the heart of strategy is choosing what not to do.',
        states: [
          {
            chip: 'Keep both',
            frame: 'back-room',
            caption: 'Selling both could leave Moon Tees stuck in the middle: not the cheapest, and too busy for great designs.',
            a11y: "On Deon's table, a stack of plain tees on the left and a stack of team shirts on the right. Sriyan and Sid look on.",
            labels: [
              { id: 'plain', text: 'Plain tees', at: at(5, FLOOR_LABEL_Y), tone: 'ink' },
              { id: 'team', text: 'Team shirts', at: at(48, FLOOR_LABEL_Y), tone: 'ink' },
            ],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              { actor: 'pile-plain', do: 'stamp', at: STACK_L, atMs: 200 },
              { actor: 'pile-team', do: 'stamp', at: STACK_R, atMs: 500 },
            ],
          },
          {
            chip: 'Pick one',
            frame: 'back-room',
            caption: 'So it stops selling plain tees. It gives up those buyers to make team shirts really well.',
            a11y: 'The stack of plain tees fades to a grey outline. The stack of team shirts glints.',
            labels: [
              { id: 'plain', text: 'No plain tees', at: at(5, FLOOR_LABEL_Y), tone: 'muted' },
              { id: 'team', text: 'Team shirts', at: at(48, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [
              still('sriyan', SRI),
              still('sid', SID),
              still('pile-plain', STACK_L),
              still('pile-team', STACK_R),
              { actor: 'pile-plain', do: 'ghost', ghostSprite: 'pile-ghost', atMs: 200 },
              { actor: 'glint', do: 'play', at: at(50, 30), atMs: 700 },
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Trade-off',
      // "A company", never "you": the card is about a company's plan, not the reader's.
      plain: 'Giving up one thing to get another. A good plan also says what a company will not do.',
      scene: { archetype: 'tradeoff', accent: 'green', explain: 'Moon Tees gave up plain tee buyers to do team shirts well.', story: { artKey: ART, still: 'trade-off' } },
    },
    {
      kind: 'term',
      term: 'Strategy',
      // ISC "Strategy Explained": a distinctive approach to competing, unique value for "a particular set of
      // customers", and trade-offs, "choosing what not to do". Three parts, each one a screen of this lesson.
      plain: "A company's plan to win: who it serves, how it beats its rivals, and what it will not do.",
      scene: { archetype: 'fork', accent: 'green', explain: 'Moon Tees: town teams and clubs, custom designs, no plain tees.', story: { artKey: ART, still: 'plan' } },
    },
  ],
};

/* ── Screen 6: hard to copy ──────────────────────────────────────────────────────────────────── */
// The story goes on: a rival copies (Porter, HBR 1996: "A valuable position will attract imitation"), so
// only an edge that is hard to copy lasts. Buffett's moat, 2007 letter: "competitors will repeatedly
// assault any business 'castle'"; a moat is "a metaphor for the superiorities they possess that make life
// difficult for their competitors"; his examples include "a powerful world-wide brand" (the trusted name
// here). https://www.berkshirehathaway.com/letters/2007ltr.pdf
// The saved designs are the story's made-up example of an edge that is hard to copy.
const s6: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(6),
  label: 'Moats',
  title: 'Hard to copy',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'Can the big shop copy it?',
        artKey: ART,
        footer: 'Example shops and story.',
        states: [
          {
            chip: 'It copies',
            frame: 'next-door-team',
            caption: "A month later, the big shop starts making custom shirts too. An edge that's easy to copy doesn't last.",
            a11y: "A new red sign with an orchid and gold team shirt goes up on the big shop's glass door. Two shoppers stand at its window.",
            cast: [still('shopper-b', SHOPPER_B), still('shopper-a', SHOPPER_A), { actor: 'sign-custom', do: 'stamp', at: DOOR_SIGN, atMs: 300 }],
          },
          {
            chip: 'Hard to copy',
            frame: 'shop-team',
            // Says WHO would start over (a team that leaves), so a first-time reader is not left asking.
            caption: "But Moon Tees keeps every team's design, and coaches trust it. A team that leaves starts over.",
            a11y: "Two binders of saved team designs appear on Moon Tees' counter beside Deon. Sriyan and Sid stand on either side.",
            labels: [
              { id: 'saved', text: 'Saved designs', at: at(5, FLOOR_LABEL_Y), tone: 'accent' },
              { id: 'trust', text: 'Trusted name', at: at(44, FLOOR_LABEL_Y), tone: 'accent' },
            ],
            cast: [still('sriyan', SRI), still('sid', SID), { actor: 'binders', do: 'enter', at: BINDERS, atMs: 200 }],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Moat',
      plain: 'An edge that rivals find hard to copy, so it keeps a company ahead for a long time.',
      scene: {
        archetype: 'shield',
        accent: 'green',
        // Buffett's castle, 2007 letter (above). "Hard to cross", never "cannot cross": the same letter
        // warns of moats that "proved illusory and were soon crossed". "The investor": a 13 year old may
        // not know the name. The still is Sriyan's sketch on the planning board.
        explain: 'Named after the water around a castle. The investor Warren Buffett uses it for edges rivals find hard to cross.',
        story: { artKey: ART, still: 'moat' },
      },
    },
  ],
};

/* ── Screen 7: five forces ───────────────────────────────────────────────────────────────────── */
// Zoom out: the big shop was one push on Moon Tees; Porter names five. The cards stay as each chip adds
// more, so the last state is the whole map. ISC "The Five Forces" (names; they "determine the competitive
// structure of an industry, and its profitability"),
// https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx
// Porter, HBR 2008: "customers, suppliers, potential entrants, and substitute products" besides rivals,
// https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy
// "A Harvard professor": ISC "About Michael Porter", https://www.isc.hbs.edu/about-michael-porter/Pages/default.aspx
/** The cards of one state: each push stamps its card, then its chalk arrow. */
const pin = (force: keyof typeof FORCE, card: string, arrow: string, atMs: number): StoryCue[] => [
  { actor: card, do: 'stamp', at: FORCE[force].card, atMs },
  { actor: arrow, do: 'stamp', at: FORCE[force].arrow, atMs: atMs + 300 },
];
const pinned = (force: keyof typeof FORCE, card: string, arrow: string): StoryCue[] => [
  still(card, FORCE[force].card),
  still(arrow, FORCE[force].arrow),
];
const s7: MobileDeck = {
  type: 'mobileDeck',
  sourceType: 'native',
  sourceId: deckId(7),
  label: 'Five forces',
  title: 'Five pushes on a shop',
  cards: [
    {
      kind: 'interactive',
      spec: {
        kind: 'toggle',
        title: 'What pushes on Moon Tees?',
        artKey: ART,
        footer: 'Example shop. The five forces are from Michael Porter at Harvard.',
        states: [
          {
            chip: 'Rivals',
            frame: 'board',
            // Says what a push pushes on (what Moon Tees earns) the first time the word is used.
            caption: 'Rivals push on what Moon Tees earns: the big shop, and any new shop that could open nearby.',
            a11y: "On the planning board, a card with a red shop and a card with a dashed empty shop are pinned left of Moon Tees' crescent, arrows pointing in.",
            labels: [
              { id: 'a', text: 'Rival', at: at(7, 36), tone: 'ink' },
              { id: 'b', text: 'New shops', at: at(23, 7), tone: 'ink' },
            ],
            cast: [...pin('rival', 'card-rival', 'arrow-r', 200), ...pin('new', 'card-new', 'arrow-dr', 800)],
          },
          {
            chip: 'Buyers, supplier',
            frame: 'board',
            // "Supplier" is explained in the same sentence: a 13 year old may not know the word.
            caption: 'Buyers push too: they can shop elsewhere. So does the supplier, the company that sells Moon Tees blank shirts.',
            a11y: 'Two more cards are pinned: a shopping bag for buyers and a box of blank shirts for the supplier, each with an arrow pointing in.',
            labels: [
              { id: 'a', text: 'Buyers', at: at(22, 47), tone: 'ink' },
              { id: 'b', text: 'Supplier', at: at(55, 36), tone: 'ink' },
            ],
            cast: [...pinned('rival', 'card-rival', 'arrow-r'), ...pinned('new', 'card-new', 'arrow-dr'), ...pin('buyers', 'card-buyers', 'arrow-ur', 200), ...pin('supplier', 'card-supplier', 'arrow-l', 800)],
          },
          {
            chip: 'Substitutes',
            frame: 'board',
            caption: 'Substitutes do the same job another way, like team caps instead of shirts. That makes five forces.',
            a11y: 'A fifth card, a teal team cap, is pinned top right with its arrow. Five cards now point at Moon Tees.',
            labels: [{ id: 'a', text: 'Substitutes', at: at(31, 7), tone: 'ink' }],
            cast: [
              ...pinned('rival', 'card-rival', 'arrow-r'),
              ...pinned('new', 'card-new', 'arrow-dr'),
              ...pinned('buyers', 'card-buyers', 'arrow-ur'),
              ...pinned('supplier', 'card-supplier', 'arrow-l'),
              ...pin('sub', 'card-sub', 'arrow-dl', 200),
            ],
          },
        ],
      },
    },
    {
      kind: 'term',
      term: 'Five forces',
      plain: 'The pushes that shape how much a company can earn: rivals, new rivals, buyers, suppliers and substitutes.',
      scene: { archetype: 'crowd', accent: 'green', explain: 'Michael Porter, a Harvard professor, named them.', story: { artKey: ART, still: 'five' } },
    },
    {
      kind: 'takeaway',
      // The lesson in one line, the three parts of the Strategy card. Nobody is told what to do (3.3).
      body: 'Strategy is choosing who to serve, how to win, and what not to do.',
      scene: { archetype: 'anchor', accent: 'green', story: { artKey: ART, still: 'three' } },
    },
  ],
};

/* ── Screen 8: vocab (VocabConversation) ─────────────────────────────────────────────────────── */
// Retrieval, not first contact: every word was shown in a picture and named in Learn, and each definition
// says what its Learn card says. Every `ask` is a NEW situation (a cafe, a bike shop, a bakery, a cafe's
// rivals) with no term word in it, so the quiz tests the idea, not a keyword match.
// Sources as on screens 3, 5, 6 and 7.
const s8: NativeVocabStep = {
  type: 'keyTermsCards',
  terms: [
    {
      term: 'Strategy',
      definition: "A company's plan to win: who it serves, how it beats its rivals, and what it will not do.",
      example: 'Example: Moon Tees serves town teams and clubs, wins with custom designs, and skips plain tees.',
      sentence: 'It is as much about what a company says no to as what it does.',
      // "People on their way to work", never "commuters": a word a 13 year old may not know.
      ask: 'Which word fits? A cafe serves people on their way to work, wins on speed, and closes before dinner.',
    },
    {
      term: 'Competitive advantage',
      definition: "A company's edge over its rivals, from lower costs or from something buyers value more.",
      example: "Example: Moon Tees' custom team designs, which buyers will pay more for.",
      sentence: 'It can come from costing less or from being different.',
      ask: 'Which word fits? A bike shop fixes bikes the same day, so riders pick it over the rest.',
    },
    {
      term: 'Trade-off',
      definition: 'Giving up one thing to get another. A good plan also says what a company will not do.',
      example: 'Example: Moon Tees stopped selling plain tees to make team shirts really well.',
      sentence: 'Without one, a shop can get stuck in the middle.',
      ask: 'Which word fits? A bakery stops making cakes so it can make the best bread in town.',
    },
    {
      term: 'Moat',
      definition: 'An edge that rivals find hard to copy, so it keeps a company ahead for a long time.',
      example: "Example: Moon Tees keeps every team's design, so a team that leaves starts over.",
      sentence: 'Named after the water around a castle.',
      ask: 'Which word fits? For years no rival has matched a shop that the whole town trusts.',
    },
    {
      term: 'Five forces',
      definition: 'The pushes that shape how much a company can earn: rivals, new rivals, buyers, suppliers and substitutes.',
      example: 'Example: for Moon Tees, the big shop, new shops, buyers, its shirt supplier and team caps.',
      sentence: 'Michael Porter, a Harvard professor, named them.',
      ask: 'Which word fits? Everything that squeezes what a shop earns, from the shop next door to its buyers.',
    },
  ],
};

/* ── Practice (screens 9 to 13) ──────────────────────────────────────────────────────────────── */
// Native `quiz` shows `explanation` for right AND wrong answers, so each one reads as the reason either way;
// `explainWhenRight` offers it behind Why? after a right answer too. Every question with made-up numbers
// starts "Example:" (CONSTITUTION 3.1).

// Compute rung: the story's turning point on new numbers (hoodies), so copying $8 or $7 is not possible.
// Each wrong option is a real slip: the gap counted as a gain, the price counted as earnings.
const s9: NativeChoiceStep = {
  type: 'quiz',
  question: `Example: the big shop sells hoodies for ${usd(HOODIE_PRICE)}. Each costs Moon Tees ${usd(HOODIE_COST)} to make. What if it charges ${usd(HOODIE_PRICE)} too?`,
  options: [`It loses ${usd(HOODIE_LOSS)} on each one`, `It earns ${usd(HOODIE_LOSS)} on each one`, `It earns ${usd(HOODIE_PRICE)} on each one`],
  correct: 0,
  explanation: `It gets ${usd(HOODIE_PRICE)} for a hoodie that costs ${usd(HOODIE_COST)} to make, so it loses ${usd(HOODIE_LOSS)} on each. Its costs aren't lower, so price can't be its way to win.`,
  explainWhenRight: true,
  // The big shop the question names, its shoppers at the window. No labels: a figure would be a hint.
  scene: {
    artKey: ART,
    frame: 'next-door-team',
    a11y: 'The big shop next door, its window piled high with plain tees, two shoppers at the glass.',
    cast: [still('shopper-b', SHOPPER_B), still('shopper-a', SHOPPER_A)],
  },
};

// Practice runs in the order Learn taught: price (9), the trade-off (10), the moat (11), the five forces
// (12), then the whole lesson (13).

// Apply rung for the trade-off: a tempting order that breaks the plan. Each wrong option is a real belief:
// a plan means saying yes to everything; a rival's price is the answer.
const s10: NativeChoiceStep = {
  type: 'quiz',
  question: 'A club asks Moon Tees for cheap plain tees. What does its plan say?',
  options: ['No: it gave up plain tees', 'Yes: say yes to every order', "Yes, at the big shop's price"],
  correct: 0,
  explanation: 'Moon Tees chose not to sell plain tees so it could do team shirts well. Saying no to this order is the trade-off its plan made.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop-team',
    a11y: "A club's coach stands at the Moon Tees counter, facing Deon. Sriyan stands on the other side.",
    cast: [still('sriyan', SRI), still('coach', SID)],
  },
};

// Compare rung for the moat: three edges, one of which lasts. A sale and a new color are edges a rival can
// copy in days; trust takes years (Buffett's "powerful world-wide brand", 2007 letter, above).
const s11: NativeChoiceStep = {
  type: 'quiz',
  question: 'Which of these would be hardest for the big shop to copy?',
  options: ['Years of town teams trusting Moon Tees', 'A one-week sale on team shirts', 'A new shirt color that any shop can order'],
  correct: 0,
  explanation: 'Trust takes years to build, so it works like a moat. A sale or a new color can be copied in days.',
  explainWhenRight: true,
  scene: {
    artKey: ART,
    frame: 'shop-team',
    a11y: "Two binders of saved team designs on Moon Tees' counter, Sriyan and Sid on either side of Deon.",
    cast: [still('sriyan', SRI), still('sid', SID), still('binders', BINDERS)],
  },
};

// Apply rung for the five forces: a push the story never showed acting, on an input it never named (ink),
// so the learner has to know what a supplier IS, not match screen 7's "the company that sells Moon Tees
// blank shirts". The wrong options are the other forces. ISC "The Five Forces": "Powerful suppliers can
// use their negotiating leverage to charge higher prices" (above).
const s12: NativeChoiceStep = {
  type: 'quiz',
  question: 'The company that sells Moon Tees its ink raises its prices. Which force is that?',
  options: ['Suppliers', 'Buyers', 'Substitutes', 'New rivals'],
  correct: 0,
  explanation: 'A supplier sells a company what it needs to make its goods, like ink. When it charges more, the company keeps less from each sale.',
  explainWhenRight: true,
  // The board with only Moon Tees' crescent: no card, so nothing names the answer.
  scene: { artKey: ART, frame: 'board', a11y: "The planning board in Moon Tees' back room, its gold crescent pinned in the middle." },
};

// Whole-lesson retrieval: the two ways (screen 3), the trade-off (5), the moat (6), the five forces (7),
// balanced 2 true and 2 false, each explaining itself.
const s13: NativeTrueFalseStep = {
  type: 'trueFalse',
  // The takeaway's picture: the four statements recap the whole lesson, so the scene is its last image.
  scene: { artKey: ART, frame: 'three', a11y: 'Sriyan and Sid on either side of Deon at the Moon Tees counter, the team shirts behind him.' },
  statements: [
    { s: 'A company can only win by having the lowest prices.', a: false, explanation: 'It can also win by being different, in a way buyers will pay more for.' },
    { s: 'A good strategy also says what a company will not do.', a: true, explanation: 'Choosing what not to do is the trade-off at the heart of a plan.' },
    { s: 'An edge that rivals can copy in a week is a moat.', a: false, explanation: 'A moat is hard to copy, so it lasts. An edge copied in a week is gone in a week.' },
    { s: "Buyers and suppliers can push on how much a company earns.", a: true, explanation: 'They are two of the five forces, with rivals, new rivals and substitutes.' },
  ],
};

/* ── Mastery challenge: 5 written, the first 4 asked; all 5 feed later warmup recall ─────────── */
// No story names: the warmups recall these questions out of context, so each is a self-contained situation.
// The correct option is never the unique longest; the wrong ones are real misconceptions.
const challenge: ChallengeQuestion[] = [
  {
    question: "What is a company's strategy?",
    options: ['Its plan for who it serves, how it wins and what it skips', 'A list of every product it could sell, so it reaches everyone', 'A promise to always charge less than every rival', 'Copying whatever its biggest rival does next'],
    correct: 0,
    explanation: 'A strategy is a plan to win: who to serve, how to beat rivals, and what not to do. Trying to reach everyone can leave a company stuck in the middle.',
  },
  {
    question: "A store wins because its costs are lower than every rival's. What is that called?",
    options: ['Cost leadership', 'Differentiation', 'A substitute', 'A trade-off'],
    correct: 0,
    explanation: 'Winning by costing less is cost leadership. Differentiation is winning by being different in a way buyers will pay more for.',
  },
  {
    question: 'A small gym opens next to a giant cheap gym. Which plan is differentiation?',
    options: ["Coaching the giant gym doesn't offer", 'Charging even less than the giant gym', "Copying the giant gym's plans and prices"],
    correct: 0,
    explanation: 'Differentiation means offering something buyers value and will pay more for. Charging less is the cost way, and copying is neither.',
  },
  {
    question: "Why does a moat matter more than an edge that's easy to copy?",
    options: ["Rivals can't quickly take it away", 'It always means having the lowest price', 'It lets a company skip making a plan', 'It means a company never has rivals'],
    correct: 0,
    explanation: 'A moat is hard to copy, so the company keeps its lead for a long time. An easy edge is gone as soon as rivals copy it.',
  },
  {
    // Warmup recall pool only (the first 4 are asked).
    question: 'Which of these is a substitute for going to a movie theater?',
    options: ['Watching a film at home', 'A theater across town', 'The company that sells popcorn', 'A new theater opening nearby'],
    correct: 0,
    explanation: 'A substitute does the same job a different way. A theater across town is a rival, a new one is a new rival, and the popcorn seller is a supplier.',
  },
];

/**
 * Every figure the lesson shows (NativeFigures, read by native-lesson-pin). No real $ or % figure: every one
 * is a made-up example on a screen tagged "Example".
 */
export const figures: NativeFigures = {
  real: [],
  examples: [usd(BIG_PRICE), usd(OUR_COST), usd(TEAM_PRICE), usd(HOODIE_PRICE), usd(HOODIE_COST), usd(HOODIE_LOSS)],
};

export const lesson: NativeLesson = {
  key: 'business-strategy:1',
  // The raw courseIndex lesson this replaces. If the web lesson changes, the fingerprint stops matching, the
  // app falls back to the synced lesson and native-lesson-pin fails printing the new value.
  source: { fingerprint: '8bc6c118', title: 'What Is Business Strategy?', reviewedAt: '2026-10-28' },
  num: 1,
  title: 'What Is Business Strategy?',
  // The source lesson's xp, so the part shares and "Collect +30 XP" do not move.
  xp: 30,
  steps: [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13],
  challenge,
};

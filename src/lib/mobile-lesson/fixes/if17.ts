/**
 * Investing Fundamentals lesson 17, "Introduction to Options": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF17). Options arrived with no link
 * to anything earlier. The first deck named "strike price" and "expiration date" without saying what they
 * are, its call vs put chart had neither side named ("Premium: $5 | Premium: $4"), its second chart was a
 * bare "+5-12% annual income" with nothing behind it, and its takeaway was a pointer ("An option flips
 * that."). The very first question asked "in the money", which the phone never teaches (A), with a right
 * option twice as long as the rest (D). "90% of options expire worthless" was the hook's fact, a guess
 * card, the slider and a challenge (C, four times), a figure no step sources. Intrinsic and time value
 * lived only inside a vocab definition, yet a challenge asked their difference (A). The sort used
 * "exercise", never taught; the scenario asked which strategy "a financial advisor" should pick, with
 * naked puts and calls nobody explains (A, and advice, CONSTITUTION 3.3). Three right options carried
 * their own arithmetic (D), the vocab quiz echoed each definition (B), and challenge c4 asked about a
 * gamma squeeze and market makers, taught nowhere, then recurred in the IF18 to IF21 warmups.
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling risk vs reward (IF2: stocks held longer lost money less
 * often, so an owner can wait) and says what is new, an option, which ends on a set date. It then teaches
 * the option, strike price, call and put, expiration date, premium and the 100-share contract, and a
 * chart with both sides named that shows breakeven and the most a buyer can lose. Deck 2 teaches
 * intrinsic value and time value with a split to work out, time decay, and the seller's side, so the
 * covered call in the vocab and practice has its footing. The questions then climb: breakeven right after
 * it is taught, a put's profit in a new example, the order of a call trade, a covered call when the stock
 * jumps, a whole contract's profit, a true/false sweep with a reason per line; the challenge compares
 * (more time, more time value; an owner vs an option holder on the end date) and stays self-contained.
 *
 * SOURCES. Every fact is already in this lesson's authored steps: step 1 (right not obligation, strike,
 * expiration, calls buy and puts sell, one contract is 100 shares, a $5 premium costs $500, the $100
 * strike call at $5 and put at $4 breaking even at $105 and $96, max loss is the premium, the $100 to
 * $104 call still losing), step 3 (time value drains daily and fastest in the final 30 days, theta, the
 * $100 call with the stock at $110 having $10 intrinsic value inside a $14 premium, time value $0 at
 * expiration, sellers collect premiums, covered calls on shares you own), the vocab (intrinsic value
 * definition and $115 example, covered call "a conservative options strategy" that may sell your shares
 * at the strike, protective put as insurance) and the challenge's own explanations (above the strike a
 * covered call seller must sell). IF2's 1-year and 20-year figures are IF2's own (fixes/if2.ts). The
 * hook keeps the author's 11 billion contracts; "triple the volume from 2019" and "90% expire worthless"
 * are dropped, not replaced, because no step sources them. No web fact is added. Every made-up number is
 * labelled "Example" (CONSTITUTION 3.1); nothing says what to do with money (3.3).
 */
import type { LessonFixes } from './types';

/** The guess card's blank, the same figure-space mark derive.ts writes (interactives.ts maskAt). */
const BLANK = '  ?  ';

export const fixes: LessonFixes = {
  key: 'investing-fundamentals:17',
  summary:
    'IF17 never linked options to anything earlier, used strike price, expiration and intrinsic value without teaching them, asked "in the money" and a gamma squeeze (never taught), asked an unsourced 90% four times and which strategy to pick; it now recalls that time helped stock owners, teaches the option, call, put, premium, breakeven, intrinsic and time value, time decay and the seller first, and every question asks only that.',

  decks: {
    /*
     * Deck 1, "What Are Options Contracts?". Derived, it was: "Calls are the right to buy, puts the right
     * to sell"; a Call Option term built on "the strike price" and "the expiration date", neither defined;
     * a chart whose rows read "Premium: $5 | Premium: $4" with neither side named, and row explains that
     * repeated "90% of options expire worthless"; a stakes metric "+5-12% annual income" with no context
     * (an income promise no step sources, 3.1); and the takeaway "An option flips that.", a pointer whose
     * point was cut. Nothing connected options to the sixteen lessons before (audit: "Options arrive with
     * no reason given").
     * Now: card 1 recalls IF2's risk vs reward (longer holding lost money less often) and says what is new,
     * which is the step's own atlas recap ("Everything up to now had time working for you ... An option
     * flips that. It carries an expiry date"); the option, strike price, call and put, expiration date
     * and premium are each said plainly; the chart names both sides and shows breakeven and the most a
     * buyer can lose, so screen 3's breakeven check asks only what was just shown.
     */
    'investing-fundamentals:17:1:8436c9db': {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'OPTIONS 101',
      title: 'What is an option?',
      cards: [
        {
          kind: 'idea',
          // IF2 (fixes/if2.ts chart "Chance big US stocks lost money": ~26% over 1 year, 0% over 20 years).
          title: 'Risk vs reward: time helped owners',
          // The link is in the body itself (an owner can wait, an option cannot), not only behind the tap.
          body: "Held longer, stocks lost money less often. An option can't wait: it ends on a set date.",
          scene: {
            archetype: 'patience',
            accent: 'green',
            explain: 'In risk vs reward, big US stocks lost money about 1 year in 4, but no 20-year stretch in US history ended with a loss. An owner could wait. An option holder cannot.',
          },
        },
        {
          kind: 'term',
          // Step 1: "the right, not the obligation, to buy or sell a stock at a set strike price before an
          // expiration date"; the Call Option term: "100 shares".
          term: 'Option',
          plain: 'The right, not the duty, to buy or sell 100 shares at a set price (the strike price) until it expires.',
          scene: { archetype: 'rulebook', accent: 'green', explain: 'The day it expires is its expiration date. After that, it is gone. Not the duty means you can choose not to use it.' },
        },
        {
          kind: 'idea',
          title: 'Calls buy, puts sell',
          body: 'A call is the right to buy at the strike price. A put is the right to sell at it.',
          scene: { archetype: 'fork', accent: 'green', explain: 'A call gains when the stock rises above the strike. A put gains when it falls below.' },
        },
        {
          kind: 'term',
          // Step 1: "The premium is what you pay. One contract covers 100 shares: a $5 premium costs $500."
          term: 'Premium',
          // "What an option costs ... means $500 in all": one price never "costs" another price.
          plain: 'What an option costs, per share. One option contract is 100 shares. Example: a $5 premium means $500 in all.',
          scene: { archetype: 'scale', accent: 'green', explain: 'You pay it up front. It is the most a buyer can lose: if the option is not worth using, you let it end.' },
        },
        {
          kind: 'chart',
          title: 'Example: when does it pay off?',
          // Step 1's own comparison chart (strike $100, premiums $5 and $4, breakevens $105 and $96, the
          // $104 case, max loss the premium), each row now naming its side.
          visual: {
            type: 'comparison',
            title: 'Example: when does it pay off?',
            rows: [
              { label: 'Call: $100 strike, $5 premium', value: 'Profit above $105', explain: 'Breakeven is the price where you win back the premium. For a call: the strike plus the premium, $100 + $5. Above $105, you profit.' },
              { label: 'Put: $100 strike, $4 premium', value: 'Profit below $96', explain: 'For a put: the strike minus the premium, $100 minus $4. Below $96, you profit.' },
              { label: 'The call, stock ends at $104', value: 'Loses $1 a share', explain: 'The stock rose, but not past $105. Buying at $100 a share worth $104 gains $4, and you paid $5.' },
              { label: 'Most a buyer can lose', value: 'The premium', explain: '$500 for the call, $400 for the put. If the option is not worth using, you let it end, and that is all you lose.' },
            ],
            footer: 'Breakeven: for a call, strike + premium. For a put, strike minus premium.',
            sentiment: 'positive',
          },
        },
      ],
    },

    /*
     * Deck 2, "How Time Decay Eats Options Value". Derived, it was: "Time decay is the silent killer of
     * options buyers." (a slogan); a Theta Decay term; and a guess card for "90% of options expire
     * worthless", the hook's figure again, with 180% as an option (audit B, C, D). Intrinsic and time value,
     * which challenge c3 asks, were in the step's paragraphs but never reached a card (A), and nothing said
     * who is on the other side of an option, which the covered call in the vocab, scenario and c2 needs.
     * Now: intrinsic value and time value from the step's own $100 call example, a split to work out on that
     * example, time decay (theta) speeding up in the last 30 days, and the seller keeping the premium.
     */
    'investing-fundamentals:17:3:3fa20e91': {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Options value',
      title: 'What an option is worth',
      cards: [
        {
          kind: 'term',
          // Vocab: "the difference between the stock price and the strike price ... out-of-the-money options
          // have zero intrinsic value"; for a put the same difference the other way (the s6 quiz explanation).
          term: 'Intrinsic value',
          plain: "An option's worth if used now. Call: stock price minus strike. Put: strike minus stock price. At least $0.",
          scene: { archetype: 'anchor', accent: 'green', explain: 'Example: a call with a $100 strike when the stock is at $115 is worth $15 a share used now. With the stock at $95, it is worth $0.' },
        },
        {
          kind: 'term',
          // Step 3: "the remaining $4 is time value, what you're paying for the possibility of even larger gains".
          term: 'Time value',
          plain: 'The rest of the premium: what you pay for the chance of a bigger gain before the expiration date.',
          scene: { archetype: 'gap', accent: 'green', explain: 'Premium = intrinsic value + time value. The more time is left, the more chance of a bigger gain.' },
        },
        {
          kind: 'interactive',
          // Step 3's own example, worked: strike $100, stock $110, premium $14, intrinsic $10, time value $4.
          spec: {
            kind: 'guess',
            prompt: 'Split the premium',
            masked: `Example: a call with a $100 strike, stock at $110, premium $14. Intrinsic value $10, so time value is${BLANK}.`,
            answer: '$4',
            options: ['$10', '$4', '$24'],
            full: 'Example: a call with a $100 strike, stock at $110, premium $14. Intrinsic value $10, so time value is $4.',
            scene: { archetype: 'split', accent: 'green' },
          },
        },
        {
          kind: 'idea',
          // Step 3: "loses a little time value every single day ... accelerates dramatically in the final 30
          // days"; "At expiration, time value = $0". The Theta Decay term names it.
          title: 'Time decay (theta)',
          body: 'Time value shrinks daily, fastest in the last 30 days. On the expiration date, it is $0.',
          scene: { archetype: 'leak', accent: 'green', explain: 'So waiting costs an option buyer. An owner of shares can wait out a drop; an option runs out.' },
        },
        {
          kind: 'idea',
          // Step 3: "sellers of options (who collect premiums)"; c2's explanation: above the strike, the
          // covered call seller "must sell the shares".
          title: 'Every option has a seller',
          body: 'The seller keeps the premium. If a buyer uses a call, the seller must sell at the strike.',
          scene: { archetype: 'income', accent: 'green', explain: 'Selling a call on shares you already own is called a covered call. You keep the premium, but may have to sell your shares at the strike.' },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook. Its fact was "11 billion contracts in 2023, triple the volume from 2019. Yet 90% of options
     * expire worthless.": the 90% is unsourced and became four questions (C), and "triple" no step supports.
     * Its visual was a metric whose value read "$0" over a garbled detail ending "90% ex" (audit, systemic
     * 8). The outcome promised options "for income and protection, not just speculation", a pitch. Now the
     * author's 11 billion stays, the payoff is the deadline the lesson is about, and the visual reads.
     */
    'investing-fundamentals:17:0': {
      fingerprint: '95c5c1e6',
      why: 'C, D: the hook\'s unsourced 90% became four questions and its chart was garbled; now the author\'s 11 billion and the deadline idea, plainly.',
      patch: {
        fact: 'In 2023, people traded 11 billion options contracts. Unlike a stock, an option ends on a set date. If it is not worth using by then, it is worth $0.',
        outcome: "You'll learn what calls and puts are, what they cost, and when they pay off.",
        visualDescription: 'Options traded in 2023: 11 billion contracts, each with an end date',
        visual: {
          type: 'metric',
          title: 'Options traded in 2023',
          value: '11 billion',
          detail: 'contracts',
          footer: 'Every one has an end date',
          sentiment: 'positive',
          sprite: 'hourglass',
        },
      },
    },

    /*
     * Screen 3, the first check. It asked breakeven AND whether the call was "in the money", which the phone
     * never teaches (A), and the right option ran 92 characters against 39 (D); its explanation opened
     * "Correct!". Now it asks breakeven only, right after deck 1's chart showed it, with the stock's
     * current price as a distractor and bare equal options.
     */
    'investing-fundamentals:17:2': {
      fingerprint: 'ae0e1435',
      why: 'A, D: "in the money" is never taught and the right option was the only long one; now it asks only breakeven, as deck 1 shows it.',
      patch: {
        question: 'Example: you buy a call with a $120 strike for an $8 premium. The stock is at $115 now. Above what price do you profit?',
        options: ['$128', '$120', '$115', '$112'],
        correct: 0,
        explanationCorrect: 'Yes. A call breaks even at the strike plus the premium: $120 + $8 = $128. Above that, you profit.',
        explanationWrong: 'A call breaks even at the strike plus the premium: $120 + $8 = $128. Below that, you have not won back the premium.',
        explainWhenRight: true,
      },
    },

    /*
     * The vocab. Each question was "Which term means: <the definition shown seconds earlier>" (B); the
     * definitions leaned on "intrinsic value plus time value", "in-the-money", "risk management" and
     * "conservative"; the examples used Apple, Netflix, Tesla, Coca-Cola and Amazon figures no step sources,
     * presented as real (3.1). Now plain definitions in the decks' words, every example labelled, and each
     * `ask` a new situation that never names its term. With 6 terms VocabConversation asks indices
     * [5, 2, 1, 4]: protective put, premium, put option, covered call. Each ask names what it points at
     * ("this plan", "the $200") so only one option fits: a protective put also is a put, and a covered
     * call also has a premium.
     */
    'investing-fundamentals:17:4': {
      fingerprint: 'f61f2d74',
      why: 'B: the quiz echoed each definition, in jargon, with unsourced real-company figures; now plain definitions, labelled examples and situation questions.',
      patch: {
        terms: [
          {
            term: 'Call Option',
            definition: 'The right, not the duty, to buy 100 shares at the strike price until the expiration date.',
            example: 'Example: a call with a $150 strike and a $5 premium costs $500. It profits if the stock ends above $155.',
            sentence: 'A call pays off when the stock rises past the strike plus the premium.',
            ask: 'Which word fits? Leo thinks a stock will rise. He pays for the right to buy 100 shares at $30 until March.',
          },
          {
            term: 'Put Option',
            definition: 'The right, not the duty, to sell 100 shares at the strike price until the expiration date.',
            example: 'Example: a put with a $150 strike and a $4 premium costs $400. It profits if the stock ends below $146.',
            sentence: 'A put pays off when the stock falls below the strike minus the premium.',
            ask: 'Which word fits? Mia thinks a stock will fall. She pays for the right to sell 100 shares at $50 until June.',
          },
          {
            term: 'Premium',
            definition: 'What an option costs, per share. One contract is 100 shares. It is the most a buyer can lose.',
            example: 'Example: a $7 premium on one contract costs $700. That $700 is the most the buyer can lose.',
            sentence: 'The buyer pays it up front, and the seller keeps it.',
            ask: 'Which word fits the $200? Kai wants the right to buy 100 shares at $30 until May. He pays $2 a share, $200 in all, to get it.',
          },
          {
            term: 'Intrinsic Value',
            definition: 'What an option is worth if used right now. Call: stock price minus strike. Put: strike minus stock price. At least $0.',
            example: 'Example: a call with a $100 strike, with the stock at $115, is worth $15 a share used now. With the stock at $95, $0.',
            sentence: 'It is the part of the premium you could cash in right now.',
            ask: 'Which word fits? Your call lets you buy at $40, and the stock is at $46. Used right now, it is worth $6 a share.',
          },
          {
            term: 'Covered Call',
            definition: 'Selling a call on shares you already own. You keep the premium, but may have to sell the shares at the strike price.',
            example: 'Example: you own 100 shares at $60 and sell a call with a $65 strike for $2 a share. You get $200 now. If the stock stays under $65, you keep the shares too.',
            sentence: 'You already own the shares you might sell, so it is one of the lower-risk ways to use options.',
            ask: 'Which word fits this plan? You own 100 shares and sell someone the right to buy them from you at $65. They pay you $200 for that right.',
          },
          {
            term: 'Protective Put',
            definition: 'Buying a put on shares you already own, so you can sell them at the strike price however far the stock falls. Like insurance.',
            example: 'Example: you own 100 shares at $180 and buy a put with a $170 strike for $5 a share. You can still sell at $170 if the stock falls to $100.',
            sentence: 'It costs the premium, and it sets the lowest price you can sell for.',
            ask: 'Which word fits this plan? Sam owns 100 shares. Worried about a crash, he also buys a put with a $170 strike on those same shares.',
          },
        ],
      },
    },

    /*
     * Practice 1, apply to a new example. A good question, but the right option carried its own arithmetic
     * ("$20 profit per share (the $30 intrinsic value minus $10 premium)") (D), and it named Meta with made-up
     * figures (3.1). Now bare equal options, the figures labelled, and the reason in the explanation.
     */
    'investing-fundamentals:17:6': {
      fingerprint: '1d393921',
      why: 'D: the right option carried its own math; now bare options with the reason in the explanation.',
      patch: {
        question: 'Example: you buy a put with a $300 strike for a $10 premium. By the expiration date, the stock falls to $270. What is your profit or loss per share?',
        options: ['$20 profit', '$30 profit', '$10 loss', '$270 loss'],
        correct: 0,
        explanation: 'The put lets you sell at $300 a share worth $270, so its intrinsic value is $30. Minus the $10 premium, that is $20 profit per share.',
        explainWhenRight: true,
      },
    },

    /*
     * Practice 2, recall the order. The items used "exercise" and "intrinsic value at exercise" (never
     * taught) and "monitor the stock price", which is not a step (A, D). The phone never shows a sort's
     * prompt (drag-sort.tsx asks "Which one comes first?" over two items), so each item says enough to be
     * ordered on its own. Now a call trade in four plain steps, each pair ordered by cause.
     */
    'investing-fundamentals:17:8': {
      fingerprint: 'c3a1ef2f',
      why: 'A, D: "exercise" was never taught and "monitor the price" is not a step; now a call trade in four plain, ordered steps.',
      patch: {
        prompt: 'Example: a call trade, first step first.',
        items: [
          'You pay $500 for a call: 100 shares, $50 strike',
          'The stock climbs to $60 before the expiration date',
          // Tied to the climb, so "use it first, then wait for a rise" cannot read as the order.
          'With the stock at $60, you use the call to buy at $50',
          'You sell those 100 shares at $60 each',
        ],
      },
    },

    /*
     * Practice 3, apply the seller's side. It asked which of three strategies "a financial advisor" should
     * pick (advice, CONSTITUTION 3.3), offered "naked puts" and "out-of-the-money" calls (never taught), and
     * the right label ran 102 characters against 71 (A, D). Now it asks what happens to a covered call when
     * the stock jumps past the strike, which deck 2 and the vocab teach; no option says what to do.
     */
    'investing-fundamentals:17:9': {
      fingerprint: 'be816947',
      why: 'A, D, 3.3: it asked which strategy to pick, with untaught naked options and a long right label; now what a covered call does when the stock jumps.',
      patch: {
        // "On the expiration date" pins the timing: a jump that fell back before then would not be used.
        situation: 'Example: you own 200 shares at $400. You sell 2 covered calls with a $420 strike and keep the premium. On the expiration date, the stock is at $500. What happens?',
        choices: [
          {
            label: 'You sell your shares at $420 and keep the premium',
            outcome: "Right. The calls' buyers can buy your 200 shares at $420, and at $500 they will. You keep the premium, but miss the rise above $420.",
            correct: true,
          },
          {
            label: 'You keep your shares, now worth $500 each',
            outcome: "The calls' buyers have the right to buy at $420, and with the stock at $500 they use it. You sell at $420 and keep the premium.",
            correct: false,
          },
          {
            label: 'You lose your shares and get nothing for them',
            outcome: 'You are paid $420 a share, and you keep the premium. What you miss is only the rise above $420.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Practice 4, apply to a whole contract. It asked the 90% figure a third time in this lesson (B, C).
     * Now the learner works a call to the end and multiplies by 100 shares (deck 1's premium card). The
     * slider opens at the middle of its range and passes within 15% of the range (lesson-steps.ts), so 0 to
     * 1,000 opens on 500 and passes 650 to 950: the start is never the answer, and forgetting the premium
     * ($1,000) does not pass.
     */
    'investing-fundamentals:17:10': {
      fingerprint: '0c689dce',
      why: 'B, C: the 90% figure a third time; now the profit on one whole call contract, worked from what decks 1 and 2 teach.',
      patch: {
        question: 'Example: you buy one call contract with a $40 strike for a $2 premium. At the expiration date, the stock is at $50. What is your total profit?',
        min: 0,
        max: 1000,
        correct: 800,
        unit: '$',
        explanation: 'Each share gains $10 ($50 minus $40), minus the $2 premium: $8. One contract is 100 shares, so $800.',
      },
    },

    /*
     * Practice 5, the sweep. Every statement was taught, but "the underlying stock" and "controls" are
     * jargon, and no statement said why. Now five taught ideas in plain words, each with a one-line reason.
     * The covered call line is gone: ranking it by risk is taught nowhere on the phone, so it now asks
     * deck 2's "the seller keeps the premium".
     */
    'investing-fundamentals:17:11': {
      fingerprint: 'b1766d88',
      why: 'D: jargon ("underlying stock", "controls") and no reasons; the same five taught ideas in plain words, each with its reason.',
      patch: {
        statements: [
          { s: 'When you buy an option, the most you can lose is the premium you paid', a: true, explanation: 'If the option is not worth using, you let it end. You lose the premium and nothing more.' },
          { s: 'A put makes money when the stock price goes up', a: false, explanation: 'A put is the right to sell at the strike price. It gains when the stock falls below the strike.' },
          { s: 'One option contract covers 100 shares of a stock', a: true, explanation: 'So a $3 premium per share means $300 for one contract.' },
          { s: 'If a call is never used, its seller has to give the premium back', a: false, explanation: 'The seller keeps the premium either way. It is what the buyer paid for the right.' },
          { s: 'Time decay (theta) speeds up as the expiration date gets closer', a: true, explanation: 'Time value shrinks a little each day, and fastest in the last 30 days.' },
        ],
      },
    },
  },

  challenge: {
    /*
     * c0 mirrors practice 1 with a call, but the right option carried its math ("$8 per share ($15 intrinsic
     * value minus $7 premium)", 51 vs 14 characters) (D), and it named Amazon with made-up figures (3.1).
     */
    'investing-fundamentals:17:c0': {
      fingerprint: 'e7e89111',
      why: 'D: the right option carried its own math; now bare options and the reason in the explanation.',
      patch: {
        question: 'Example: you buy a call with a $180 strike for a $7 premium. At the expiration date, the stock is at $195. What is your profit per share?',
        options: ['$8', '$15', '$7', '$195'],
        correct: 0,
        explanation: 'The call lets you buy at $180 a share worth $195, a $15 gain. Minus the $7 premium, that is $8 profit per share.',
      },
    },
    /*
     * c1 asked "Why do 90% of options expire worthless?", the unsourced figure a fourth time (C), with a
     * right option of 161 characters against 48 (D). Now it compares two calls by time left, which deck 2's
     * time value and time decay cards teach.
     */
    'investing-fundamentals:17:c1': {
      fingerprint: 'a1d4571d',
      why: 'C, D: the unsourced 90% a fourth time, with a long right option; now it compares time value across two end dates.',
      patch: {
        question: 'Example: two calls on the same stock have the same strike. One ends in a week, the other in six months. Which has more time value?',
        options: ['The one with six months left', 'The one with a week left', 'Both have the same time value', 'Neither has any time value'],
        correct: 0,
        explanation: 'Time value pays for the chance of a bigger gain before the end date. Six months leaves more chance, and time value shrinks as the date nears.',
      },
    },
    /*
     * c2 applied covered calls fully, but the right option carried its math (94 vs 45 characters) (D) and
     * named Coca-Cola with made-up figures (3.1). Same numbers, bare options, a named example person.
     */
    'investing-fundamentals:17:c2': {
      fingerprint: '05b94991',
      why: 'D: the right option carried its own math; now bare, equal options and the reason in the explanation.',
      patch: {
        // "in all" plus a $2,500 slip (the premium left out) in place of "at most $1,000", which a reading
        // of "make" as "from selling the calls" made right.
        question: 'Example: Jo owns 500 shares bought at $60. She sells 5 covered calls with a $65 strike for $2 a share. What does she collect now, and what is the most she can make in all?',
        options: ['$1,000 now; at most $3,500', '$1,000 now; no limit', '$500 now; at most $2,500', '$1,000 now; at most $2,500'],
        correct: 0,
        explanation: '5 contracts are 500 shares, so $2 times 500 is $1,000 now. If the stock passes $65, she must sell at $65: a $5 gain plus the $2 premium, $7 times 500 is $3,500.',
      },
    },
    /*
     * c3 asked the "key difference between intrinsic value and time value", which only a vocab definition
     * mentioned (A), with a right option of 184 characters against 48 (D). Deck 2 now teaches both on the
     * step's own example; this works the split on a new one, with numbers unlike deck 2's and the vocab's
     * ($100 strike, stock at $115), so the intrinsic value has to be worked out, not remembered.
     */
    'investing-fundamentals:17:c3': {
      fingerprint: '02a20766',
      why: 'A, D: time value was never taught and the right option was the only long one; deck 2 teaches both, and this splits a new premium.',
      patch: {
        question: 'Example: a call has a $50 strike. The stock is at $62, and the premium is $15. How much of the premium is intrinsic value, and how much is time value?',
        options: ['$12 intrinsic, $3 time value', '$15 intrinsic, $0 time value', '$3 intrinsic, $12 time value', '$0 intrinsic, $15 time value'],
        correct: 0,
        explanation: 'Used now, the call buys at $50 a share worth $62: $12 of intrinsic value. The other $3 of the premium is time value.',
      },
    },
    /*
     * c4 (warmup recall only, in the IF18 to IF21 warmups) asked how a "gamma squeeze" with "market makers"
     * hedging moved GameStop: none of it is taught anywhere (A), and the right option ran 158 characters
     * against 31 (D). Now it compares a share owner with an option holder on the end date: the deck 1
     * recall (an owner can wait) against the deadline this lesson teaches. Self-contained.
     */
    'investing-fundamentals:17:c4': {
      fingerprint: '6702de93',
      why: 'A, D: gamma squeezes and market makers are taught nowhere and the right option was the only long one; now owner vs option holder on the end date.',
      patch: {
        question: 'Example: a stock falls from $100 to $90. Ana owns 100 shares. Ben paid $500 for one call with a $100 strike, and today is its expiration date. What is true?',
        // Not "Ana lost less than Ben": Ana has sold nothing, so by "an owner can wait" that reads as true.
        options: ["Ana still owns her shares; Ben's call ends worth $0", 'Ben can wait for a rebound, the same as Ana', 'Both lost all the money they put in', 'Ana has to sell her shares today'],
        correct: 0,
        explanation: "Ana's shares are worth $1,000 less, but she still owns them and can wait. Ben's call is not worth using at $90, and on its end date it is over: he lost his $500.",
      },
    },
  },
};

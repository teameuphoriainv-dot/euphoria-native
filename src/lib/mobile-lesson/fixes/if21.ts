/**
 * Investing Fundamentals lesson 21, "Rebalancing Your Portfolio": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE AUDIT FOUND (2026-10-15 progression audit, IF21). The lesson never said that IF5 and IF9 had
 * already taught rebalancing: deck 1 and the vocab defined it a third time, and the first question
 * (60/40 drifted to 72/28, what do you do?) was IF9's drift question again. The guess card asked for the
 * threshold band (3% / 5% / 10%) before anything defined threshold rebalancing, in jargon
 * ("risk-adjusted returns"); the vocab quiz echoed each definition; the Vanguard 0.35% was asked twice
 * (screen 6 and C1); the dragSort printed "1." to "5." on its items; the scenario's right option was the
 * only long one; and C3 to C5 restated definitions in options twice as long as the rest. The hook's bars
 * had their labels and values swapped (audit, systemic 8). The audit numbers the challenge C1 to C5; the
 * keys below are c0 to c4.
 *
 * A CONTRADICTION, REMOVED. The lesson claimed a 60/40 that drifted to 80/20 lost about 25% in 2022
 * against 16% for a rebalanced 60/40 (hook explain, the folded stakes chart's "$9K saved", C2). IF5 teaches
 * that the whole S&P 500 lost about 18% in 2022, so a mix that is 80% stocks cannot have lost 25% unless
 * its bonds lost more than half, which no lesson says. The figure is dropped everywhere it showed; the
 * point it carried (more in stocks, bigger fall) is now a labelled Example with its arithmetic shown.
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling rebalancing, then drift and its added risk, as IF5 and
 * IF9 taught them, and spends its cards on what is new: the name drift, how much drift adds to a fall
 * (Example arithmetic), rebalancing as buy low and sell high by a rule, and its main job (keeping the
 * risk you picked). Deck 2 defines calendar and
 * threshold rebalancing BEFORE the band question, turns the guess into band arithmetic, and folds in the
 * two facts later questions need and only the cut tapReveal (step 7) or the vocab carried: how often
 * (trading more often than every 3 months mostly adds costs) and rebalancing with less tax (new money
 * first, then sell inside a 401(k) or IRA). The questions climb: work out a drifted loss (screen 3), work
 * out a band (deck 2), name the words from situations (5), say why to rebalance at all (6), order the steps
 * (7), pick moves (8), apply both rules (9), sort truths (10); the challenge compares the two rules, works
 * out two drifted losses for a bigger fall, picks the low-tax move back to plan, applies a band and says
 * why the rule works.
 *
 * FACTS. Nothing here is new to the course. From this lesson's own steps: the Vanguard 0.35% a year (hook),
 * 60/40 drifting to 70/30 and 80/20 (hook, step 1), calendar rebalancing on a schedule and annual as the
 * most common (step 3), the 5% band read as 60% acting at 65% or 55% (step 3), more often than quarterly
 * adding costs without better returns (step 3), checking on a schedule but acting only past the band
 * (step 3), new money first with no sale and no taxable gain (step 7, the challenge), sales inside
 * tax-advantaged accounts creating no taxable event (challenge 3), and the 20% fall costing $13,600 at 68%
 * against $12,000 at 60% per $100,000 (scenario). Recalled from earlier lessons: rebalancing and keeping the
 * risk you chose (IF5, IF9), a 401(k), an IRA and a taxable account (IF10), capital gains tax (IF18), and
 * nobody knowing what the market does next (IF8). Made-up numbers are labelled Example (CONSTITUTION 3.1);
 * no question rules on what the learner should do with their own money (3.3).
 *
 * Relative imports so the pins load it under plain node.
 */
import type { LessonFixes } from './types';

const K = 'investing-fundamentals:21';

export const fixes: LessonFixes = {
  key: K,
  summary:
    'IF21 re-taught rebalancing a third time, opened by repeating IF9\'s drift question, asked the threshold band before defining it, and claimed a 2022 loss (25%) bigger than the whole stock market\'s; decks now recall and go further, the band is taught before it is worked out, the false figure is gone, and the questions climb from working out drift to comparing the two rules.',

  decks: {
    /*
     * Deck 1 (screen 2). DEFECTS: its idea card and term card defined rebalancing from scratch (IF5 and
     * IF9 taught it), it never said this lesson builds on them, its cycle chart was four words in a box,
     * and the folded stakes chart claimed "Saved $9K per $100K" from the 25% vs 16% figure IF5's 2022
     * numbers rule out. Now: one recall card (rebalancing as taught, and what is new today), drift recalled
     * from IF5 and given its name, how much drift adds to a fall as a labelled Example, rebalancing as buy low and sell high by a
     * rule (with the hook's Vanguard figure behind Explain), and the step's own takeaway.
     */
    [`${K}:1:0e2f2043`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Drift',
      title: 'Why a mix needs resetting',
      cards: [
        {
          kind: 'idea',
          title: 'Today: keeping your mix on plan',
          // The recall, in the words IF5 and IF9 used ("selling some of what grew and buying what shrank").
          body: 'Recall: rebalancing sells some of what grew and buys what shrank, back to your plan.',
          scene: {
            archetype: 'split',
            accent: 'green',
            explain: 'You met it when you built your first portfolio. New today: when to rebalance, and how to pay less tax.',
          },
        },
        {
          kind: 'term',
          term: 'Portfolio drift',
          // A recall, not a new idea: IF5 taught that a split drifts because its parts grow at different
          // speeds, and IF9 that drift toward stocks adds risk. What is new here is only the name.
          plain: 'Recall: a mix shifts on its own when one part grows faster than the other. That shift has a name.',
          scene: {
            archetype: 'swing',
            accent: 'green',
            overlay: 'question',
            explain: 'Example: after a few strong years for stocks, a 60/40 mix can drift to 80/20 with no trades at all.',
          },
        },
        {
          kind: 'idea',
          title: 'Recall: drift adds risk. How much?',
          // IF9 taught that drift adds risk; the arithmetic is the new part. Replaces the 25% vs 16% claim
          // with numbers anyone can check, labelled Example (3.1). Screen 3 and challenge 1 build on it.
          body: 'Example: stocks fall 20%, bonds stay flat. 60/40 loses 12%. A drifted 80/20 loses 16%.',
          scene: {
            archetype: 'scale',
            accent: 'green',
            explain: '80% of your money falling 20% is 16% of the whole. 60% of it falling 20% is 12%.',
          },
        },
        {
          kind: 'idea',
          title: 'Buy low, sell high, by a rule',
          // Step 1's "It forces you to sell high and buy low", which the true/false and challenge 4 ask.
          body: 'Sell some of what rose most, buy what fell behind. No guessing about what comes next.',
          scene: {
            archetype: 'rulebook',
            accent: 'green',
            // The hook's Vanguard figure, kept as the small bonus it is.
            explain: 'A Vanguard study found it also added about 0.35% a year. A small bonus, not the main point.',
          },
        },
        {
          kind: 'takeaway',
          // The step's authored takeaway ("not a trick for squeezing out more return, it is how you keep the
          // risk you picked"), cut to the budget. Screen 6 asks it as a situation.
          body: 'Rebalancing is not mainly for more return. It keeps the risk you picked.',
          scene: { archetype: 'anchor', accent: 'green', overlay: 'check' },
        },
      ],
    },

    /*
     * Deck 2 (screen 4). DEFECTS [D, E]: it opened on a guess at the threshold band (3% / 5% / 10%, not
     * something anyone can reason) before threshold rebalancing was defined, its idea card was the bare
     * promise "Compare calendar-based rebalancing with threshold-based rebalancing.", and threshold
     * rebalancing was never defined on it at all. Now both rules are defined first, the guess becomes band
     * arithmetic on a new target (84% is the slip of reading "5%" as 5% of 80), and the deck carries the
     * two facts the practice and challenge ask that lived only in the cut tapReveal (step 7) or the
     * vocab: how often, and rebalancing with less tax.
     */
    [`${K}:3:08eeaf01`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'When to rebalance',
      title: 'Calendar or threshold',
      cards: [
        {
          kind: 'term',
          term: 'Calendar rebalancing',
          // The authored definition (step 3) in plain words; its January 1st example behind Explain.
          plain: 'Resetting your mix on a set schedule, like once a year, no matter how far it drifted.',
          scene: {
            archetype: 'cycle',
            accent: 'green',
            overlay: 'clock',
            explain: 'Example: every January 1st you reset to 60/40, whether it drifted 2 points or 15.',
          },
        },
        {
          kind: 'term',
          term: 'Threshold rebalancing',
          // The authored definition and its own example ("a 60% stock target triggers rebalancing at 65% or
          // 55%"), so "5%" is read as 5 points either side, the way the lesson means it.
          plain: 'Resetting only when a part leaves a band, often 5 points either side: for a 60% target, 55% to 65%.',
          scene: {
            archetype: 'threshold',
            accent: 'green',
            explain: 'Small moves inside the band are left alone. Only a big move sets off a reset.',
          },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'guess',
            prompt: 'Work out the missing number',
            // Applies the card above to a new target. 85% is 80 plus 5 points; 84% is the slip of taking 5%
            // of 80; 90% is a 10-point band. Hypothetical, and plainly so ("Your target").
            masked: 'Your target is 80% stocks with a 5-point band. You rebalance once stocks rise past\u2007\u2007?\u2007\u2007.',
            answer: '85%',
            options: ['84%', '85%', '90%'],
            full: 'Your target is 80% stocks with a 5-point band. You rebalance once stocks rise past 85% (or fall below 75%).',
            scene: { archetype: 'threshold', accent: 'green' },
          },
        },
        {
          kind: 'idea',
          title: 'How often?',
          // The step's insights: annual is the most common frequency, and more often than quarterly adds costs
          // without better returns. The true/false asks it ("every day").
          body: 'Once a year is the most common. Trading more often than every 3 months mostly adds costs.',
          scene: {
            archetype: 'fee',
            accent: 'green',
            // The step's third paragraph: "check quarterly, but only act if drift exceeds 5%".
            explain: 'Many people mix the two: check every few months, but only trade if a part is past the band.',
          },
        },
        {
          kind: 'idea',
          title: 'Rebalance with less tax',
          // Folded in from the cut tapReveal (step 7: new money, "no selling means no taxable gains") and
          // challenge 3 ("tax-advantaged accounts first, where sales generate no taxable events"). The
          // buildIt, the true/false and challenge 3 ask it. IF10 taught the accounts, IF18 the tax.
          // The card face carries the reason, not just the rule: screen 8's "Sell in the 401(k) first" needs it.
          body: 'New money can buy what shrank. Selling inside a 401(k) or IRA owes no tax that year.',
          scene: {
            archetype: 'rulebook',
            accent: 'green',
            explain: 'Recall: selling at a gain in a taxable account can mean capital gains tax. So new money goes first, then any selling is done inside a 401(k) or IRA.',
          },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook (screen 1). DEFECT (audit, systemic 8): the bars had labels and values swapped ("40%: 60%",
     * "Drift increases risk, rebalan: 30%"), one explain carried the 25% vs 16% claim IF5's 2022 figures
     * rule out, and the promise was jargon ("systematic buy-low-sell-high strategy", "tax-efficiently").
     * Same fact, plainer; the bars now show one mix drifting, with the authored explains; the promise names
     * the three new things.
     */
    [`${K}:0`]: {
      fingerprint: '1f53c630',
      why: 'D: the hook chart had labels and values swapped and an explain used a 2022 loss bigger than the whole market\'s; promise was jargon. Same facts, readable.',
      patch: {
        fact: 'A Vanguard study found that resetting a stock and bond mix once a year added about 0.35% a year, and kept its risk lower.',
        outcome: "You'll see how a mix drifts on its own, two ways to decide when to reset it, and how to do it with less tax.",
        visualDescription: 'Bars showing a 60/40 mix drifting to 70/30, then 80/20, with no trades made.',
        visual: {
          type: 'bars',
          title: 'Example: a 60/40 mix, left alone',
          items: [
            { label: 'Your plan', value: 75, displayValue: '60/40', sprite: 'stock-ticker', explain: 'Sixty cents of every dollar in stocks, forty in bonds. This split is the only thing on the chart you chose.' },
            { label: 'After a good year', value: 88, displayValue: '70/30', sprite: 'bull', explain: 'Stocks went from 60% to 70% and you never bought a single extra share. A part that keeps winning keeps getting bigger.' },
            { label: 'After more good years', value: 100, displayValue: '80/20', sprite: 'flame', explain: 'At 80% stocks and 20% bonds, this is a different mix from the one you planned, and nobody approved the switch.' },
          ],
          footer: 'Bars show the share in stocks. No trades were made.',
          sentiment: 'negative',
        },
      },
    },

    /*
     * Screen 3 (microCheck). DEFECT [C]: IF9 already asked this exact drift question twice (screen 8 and
     * challenge 4), and IF5 its mirror. Now it applies what deck 1 just added: work out what a drifted mix
     * loses in a fall. 12% is the slip of forgetting the drift; 6% is the bond share; 20% is the stock fall.
     */
    [`${K}:2`]: {
      fingerprint: 'ef2f2f74',
      why: 'C: repeated IF9\'s drift question; now works out what a drifted mix loses, the new idea deck 1 teaches.',
      patch: {
        question: 'Example: your 60/40 mix drifted to 70/30. Then stocks fall 20% and bonds stay flat. About how much does your whole mix lose?',
        options: ['12%', '14%', '20%', '6%'],
        correct: 1,
        explanationCorrect: 'Yes. 70% of your money fell 20%, which is 14% of the whole. At 60/40 it would have been 12%.',
        explanationWrong: '70% of your money is in stocks, and 20% of 70 is 14. So the mix loses 14%, more than a 60/40 mix would.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 5 (vocab). DEFECT [B, C]: every question was "Which term means: <the definition shown seconds
     * earlier>", and Rebalancing was defined for the third time (IF5, IF9). Rebalancing is now recalled on
     * deck 1 instead; the four words new here are asked as situations (VocabTerm.ask), none naming its
     * term, and the tax one never says "tax" (the only option with that word would give it away) and asks the
     * where-to-sell half of the definition, not the new-money example the teach beat shows. The
     * examples drop the fund tickers (VTI, VXUS, BND: never taught, and a named product reads as a pick,
     * 3.3) and the "stocks returned 50%+" figure no step sources.
     */
    [`${K}:4`]: {
      fingerprint: 'c868e846',
      why: 'B, C: the quiz echoed each definition and re-taught rebalancing a third time; now the four new words, asked as situations.',
      patch: {
        terms: [
          {
            term: 'Portfolio Drift',
            definition: 'Your mix changing on its own, because one part grows faster than the other.',
            example: 'Example: a 60/40 mix can drift to 80/20 after a few strong years for stocks.',
            sentence: 'Drift happens even if you never buy or sell anything.',
            ask: 'Which word fits? You never bought or sold, but after a great year for stocks your 60/40 mix is now 70/30.',
          },
          {
            term: 'Calendar Rebalancing',
            definition: 'Resetting your mix on a set schedule, like once a year, no matter how far it drifted.',
            example: 'Example: every January 1st you reset to 60/40, whether it drifted 2 points or 15.',
            sentence: "You don't have to decide when to act. The date decides.",
            ask: 'Which word fits? Every year on her birthday, Zoe puts her mix back to plan, however much it moved.',
          },
          {
            term: 'Threshold Rebalancing',
            definition: 'Resetting your mix only when a part moves past a set band, often 5 points from its target.',
            example: 'Example: with a 60% stock target and a 5-point band, you act at 65% or at 55%.',
            sentence: 'Small moves inside the band are left alone.',
            ask: 'Which word fits? Omar aims for 50% stocks. He leaves it alone at 53%, and resets once stocks reach 56%.',
          },
          {
            term: 'Tax-Efficient Rebalancing',
            definition: 'Rebalancing with as little tax as you can: use new money first, and sell inside a 401(k) or IRA before a taxable account.',
            example: 'Example: instead of selling stocks, you send your next three months of savings to bonds.',
            sentence: 'No sale means no gain to pay tax on.',
            // Tests the other half of the definition, so it cannot be matched to the example shown as the
            // teach beat's aside. IF18 called a taxable account "a regular investing account".
            ask: 'Which word fits? Ana has too much in stocks. She sells the extra inside her IRA, not in her regular investing account.',
          },
        ],
      },
    },

    /*
     * Screen 6 (quiz). DEFECT [B, C]: re-asked the hook's number (0.35%), and challenge 1 asked it again.
     * Now it asks the lesson's point in a situation: why reset a drifted mix even if it earned nothing
     * extra. The wrong options are hedged like the right one (no "sure to" or "never" to rule them out on
     * sight): a likely drop, bonds winning, and the slip of thinking rebalancing means all bonds.
     */
    [`${K}:6`]: {
      fingerprint: '51cf2e46',
      why: 'B, C: re-asked the hook\'s 0.35% (and C1 asked it again); now asks why rebalance at all, in a situation.',
      patch: {
        question: "Jo's 60/40 mix drifted to 75/25. Even if rebalancing earned her no extra return, why might she still do it?",
        options: ['Her mix is riskier than she planned', 'Her stocks are likely to drop soon', 'Bonds will beat stocks from now on', 'To move all her money into bonds'],
        correct: 0,
        explanation: 'Drift put more of her money in stocks than she chose, so her mix is riskier. Rebalancing goes back to 60/40, not all bonds, and needs no guess about what stocks or bonds do next.',
        explainWhenRight: true,
      },
    },

    /*
     * Screen 7 (dragSort). DEFECT [D]: every item began "1." to "5.", so the answer was printed on it, and
     * "overweight", "underweight" and "e.g." are words this course never taught. Same five steps, same
     * order, no numbers, plain words; each step needs the one before it.
     */
    [`${K}:8`]: {
      fingerprint: '28dccee3',
      why: 'D: the items printed their own order ("1." to "5."); same steps without numbers, in plain words.',
      patch: {
        prompt: 'Put the rebalancing steps in order:',
        items: [
          'Pick your target mix, like 60% stocks and 40% bonds',
          'Check your mix on a regular schedule',
          'Spot which part grew too big and which shrank',
          'Send new money to the part that shrank',
          'If still off, sell some of what grew and buy what shrank',
        ],
      },
    },

    /*
     * Screen 8 (buildIt). The audit passed it (it applies drift, new money and 401(k)-first), but its words
     * were never taught ("stock rally", "underweight", "a better entry", "simultaneously"). Same three
     * situations and the same right answers, plain words; deck 2's last card now teaches the third one.
     */
    [`${K}:9`]: {
      fingerprint: '2d2fca58',
      why: 'Jargon a 13 year old was never taught ("underweight", "rally", "entry"); same situations and answers in plain words.',
      patch: {
        instruction: 'Pick the best move for each situation:',
        slots: [
          { label: 'Your 60/40 mix drifted to 73/27 after stocks rose', options: ['Buy more stocks', 'Sell stocks, buy bonds', 'Do nothing', 'Sell everything'], correct: 1 },
          { label: 'You have $5,000 of new money, and bonds are below their target', options: ['Put it all in stocks', 'Put it all in bonds', 'Split it 50/50', 'Wait for a better time'], correct: 1 },
          { label: 'Your 401(k) and your taxable account both hold too much in stocks', options: ['Sell in the taxable one first', 'Sell in the 401(k) first', 'Sell in both at once', 'Skip it this year'], correct: 1 },
        ],
        explanation: 'Drift is fixed by selling some of what grew. New money fixes it with no selling at all. And a sale inside a 401(k) owes no tax that year, so it goes first.',
      },
    },

    /*
     * Screen 9 (scenario). DEFECT [D]: the right option was the only long one (88 vs 62 characters), and it
     * said "8% off" and "5% threshold" where the lesson means points. Same situation and answer: three
     * choices of equal length, the band said in points, "Correct!" gone from the feedback, and the
     * authored $13,600 vs $12,000 labelled Example. The second choice misreads the band (it repeated IF9's
     * "do nothing, stocks are doing well" as the idiom "let it ride"), so 68 - 60 = 8, past 5, has to be
     * worked out to rule it out.
     */
    [`${K}:10`]: {
      fingerprint: '16d7ddd2',
      why: 'D: the right option was the only long one; now three equal choices, and the band is said in points as deck 2 teaches it.',
      patch: {
        situation: "It's January, your yearly check. After a strong year for stocks, your 60/40 mix is now 68/32. You use a 5-point band. What do you do?",
        choices: [
          { label: 'Rebalance back to 60/40: it is past the band', outcome: 'Yes. 68% is 8 points over your 60% target, past the 5-point band, and it is your yearly check too. Sell some stocks and buy bonds.', correct: true },
          { label: 'Wait: 68% is still inside the 5-point band', outcome: 'Not quite. A 5-point band around 60% runs from 55% to 65%, and 68% is past it. Example: if stocks then fell 20%, you would lose $13,600 per $100,000 instead of $12,000.', correct: false },
          { label: 'Sell all your stocks: a crash must be coming', outcome: "That's guessing what comes next, not rebalancing. Rebalancing goes back to your plan, 60/40, not to zero stocks.", correct: false },
        ],
      },
    },

    /*
     * Screen 10 (trueFalse). The audit passed it (every statement taught), but "systematically",
     * "significantly", "overweight" and "tax-efficient" were never said plainly, and no statement said
     * why. Same five truths in plain words, each with its one-line reason from the decks.
     */
    [`${K}:11`]: {
      fingerprint: 'b8861c8f',
      why: 'Words never taught ("systematically", "overweight") and no reasons; same five truths in plain words, each with its reason.',
      patch: {
        statements: [
          { s: 'Rebalancing means selling some of what rose most and buying what fell behind', a: true, explanation: 'That is buy low, sell high, done by a rule instead of a guess.' },
          { s: 'Rebalancing every day gives the best results', a: false, explanation: 'Trading more often than every 3 months mostly adds costs. Once a year is the most common.' },
          { s: 'A 60/40 mix that drifts to 80/20 takes more risk than you planned', a: true, explanation: 'More of the money sits in stocks, so a fall in stocks hurts the whole mix more.' },
          { s: 'Sending new money to the part that shrank can rebalance without selling', a: true, explanation: 'No sale means no gain to pay tax on, so it is the first step for less tax.' },
          { s: 'If a part grows past its target, never sell it, because winners keep winning', a: false, explanation: 'Nobody knows what wins next. Rebalancing trims it back to plan either way.' },
        ],
      },
    },
  },

  /*
   * The mastery challenge. Each question names what it needs (it is recalled out of context in later
   * warmups) and tests something this lesson taught, one step past the practice screens.
   */
  challenge: {
    // DEFECT [B, C]: the third time the 0.35% was asked (hook, screen 6). Now it compares the two rules
    // from deck 2 on one event, which no practice screen does.
    [`${K}:c0`]: {
      fingerprint: '99a25ca0',
      why: 'B, C: the third ask of the hook\'s 0.35%; now compares calendar and threshold rebalancing on one event.',
      patch: {
        question: 'Mia rebalances every January. Leo rebalances only when stocks move 5 points past his target. In March, stocks rise 7 points over both targets. Who rebalances in March?',
        options: ['Only Leo', 'Only Mia', 'Both of them', 'Neither of them'],
        correct: 0,
        explanation: 'Leo uses a band, and 7 points is past his 5, so he acts now. Mia uses the calendar, so she waits for January.',
      },
    },
    // DEFECT [B] and a false figure: the 16% sat on screen 2 and the 25% in a hook line, and an 80/20 mix
    // losing 25% in 2022 contradicts IF5 (the whole S&P 500 lost about 18% that year). Asking only WHY the
    // drifted mix lost more repeated IF9's challenge. Now it works both losses out for a bigger fall than
    // deck 1's, one step past screen 3; 16/12 is deck 1's 20% numbers, for a learner who memorized them.
    [`${K}:c1`]: {
      fingerprint: '1956c2c1',
      why: 'B, C: answered by recalling two figures, one of which (25% in 2022) contradicts IF5\'s 18% for the whole market; now works out both losses for a bigger fall.',
      patch: {
        question: 'Example: two people planned 60/40. One rebalanced, and the other drifted to 80/20. Then stocks fall 30% and bonds stay the same. About how much does each mix lose?',
        options: ['Drifted 24%, rebalanced 18%', 'Drifted 16%, rebalanced 12%', 'Drifted 30%, rebalanced 30%', 'Drifted 30%, rebalanced 18%'],
        correct: 0,
        explanation: '80% of the money falling 30% is 24% of the whole. 60% falling 30% is 18%. More money in stocks means a bigger loss when stocks fall.',
      },
    },
    // DEFECT [B, D]: restated the vocab definition, as an option twice as long as the rest. Now a situation
    // with new savings, four moves of equal length. The question asks for the move back TOWARD plan with
    // the least tax, since new money into stocks also owes no tax but moves the mix the wrong way.
    [`${K}:c2`]: {
      fingerprint: '1784b534',
      why: 'B, D: restated the definition in the only long option; now a new-savings situation with equal options.',
      patch: {
        question: 'Your mix needs more bonds to get back to plan, and you have $2,000 of new savings. Which move gets you back toward plan with the least tax?',
        options: ['Put the new $2,000 into bonds', 'Sell stocks in a taxable account', 'Put the new $2,000 into stocks', 'Sell all stocks and buy bonds'],
        correct: 0,
        explanation: 'New money into bonds moves the mix back with no selling, and no sale means no gain to pay tax on. New money into stocks owes no tax either, but it moves you further from plan.',
      },
    },
    // DEFECT [B, D]: "What is threshold rebalancing?" answered by the definition, the only long option. Now
    // a band applied to a move that stays inside it, the case screen 9 does not cover.
    [`${K}:c3`]: {
      fingerprint: '4d1ca628',
      why: 'B, D: asked the definition back, in the only long option; now applies a band to a move that stays inside it.',
      patch: {
        question: 'Your target is 70% stocks, and you only rebalance when stocks move more than 5 points away from it. Stocks are now at 73%. What do you do?',
        options: ['Wait: 73% is inside the band', 'Rebalance: any drift is too much', 'Sell all of your stocks now', 'Buy more stocks to reach 75%'],
        correct: 0,
        explanation: '70 plus 5 is 75, and 73% has not passed it. A band rule leaves small moves alone.',
      },
    },
    // DEFECT [D] (warmup recall only): the right option was twice as long as the rest and leaned on
    // "overweight" and "underweight". Now it names what rebalancing is, so it stands alone, with equal
    // options.
    [`${K}:c4`]: {
      fingerprint: 'f835e284',
      why: 'D: the right option was the only long one, in untaught words; now equal options and a self-contained prompt.',
      patch: {
        question: 'Rebalancing resets your stock and bond mix back to plan. Why does it work without predicting the market?',
        options: ['It sells what rose most and buys what fell behind', 'It tells you which part will rise next', 'It removes every bit of risk from a mix', 'It promises you a gain every single year'],
        correct: 0,
        explanation: 'Trimming what rose most and adding to what fell behind is buy low, sell high by a rule, so it never needs a guess about what comes next.',
      },
    },
  },
};

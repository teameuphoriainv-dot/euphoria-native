/**
 * Investing Fundamentals lesson 3, "The Magic of Compound Interest": app-only build-up fixes (fixes/types.ts
 * says why they live in their own module). Audit: scratchpad audit/if-progression.md, section IF3.
 *
 * WHAT WAS BROKEN. Lesson 3 re-taught lesson 1's growth on growth from scratch as "compound interest" in
 * jargon ("principal", "accumulated interest"). Its vocab quiz echoed each definition and slipped in
 * dollar-cost averaging (lesson 8). Three questions asked facts only the tapReveal the practice cap cuts held
 * (93% growth, the penny, $1.17 million at 50); one challenge asked about Ronald Read and reinvested dividends
 * (lesson 13). Authored figures were wrong: "~$2,500,000" and "adds $1.65M" for $400 a month from 22
 * ($3,427,116 and $2,191,384), the twins' "$2.5M vs $1.8M" ($2.19M vs $1.24M), "$45,000 at 35" ($25,937).
 *
 * WHAT IT ASSUMES. Only lessons 1 and 2. Lesson 1 (native-lessons/if1.ts): a bond is a loan paid back plus the
 * same extra every year, called interest; return is the gain or loss; compound growth is "when the money you
 * gained starts growing too", Maya's $5.00, $5.25, $5.51 at 5%. Lesson 2 (fixes/if2.ts): risk, time horizon.
 *
 * SOURCES. Every rate and amount is this lesson's own authored example, labelled "Example" (CONSTITUTION
 * 3.1), and every computed figure is growValue() in ../grow-math.ts, the app's grow-card formula (monthly
 * deposits compound monthly). Nothing says what the learner should do with money (3.3). Outside facts:
 *  - SEC on compound interest (lesson 1 cites it too): "you earn interest on the money you save and on the
 *    interest that money earns." https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
 *  - Buffett from age 11: Berkshire Hathaway 2018 letter, "The year was 1942, I was 11, and I went all in ...
 *    three shares of Cities Service preferred stock." https://www.berkshirehathaway.com/letters/2018ltr.pdf
 *  - Most of his fortune after 65: Morgan Housel, "The Psychology of Money" (2020), ch. 4: $81.5 billion of his
 *    $84.5 billion came after his mid-60s. The authored "97% of his $100+ billion" paired that 2020 share with
 *    a later total, so the hook says "most", which stays true as the total grows.
 */
import type { LessonFixes } from './types';

const KEY = 'investing-fundamentals:3';
const ACCENT = 'green';

export const fixes: LessonFixes = {
  key: KEY,
  summary:
    'IF3 re-taught compound growth from scratch as "compound interest" in jargon, matched definitions in its vocab quiz, asked facts only a cut tapReveal held and stated wrong figures; now it recalls compound growth, adds interest, the Rule of 72 and time, and asks only that.',

  decks: {
    /*
     * Screen 2. The derived deck opened cold on compound interest, defined it in three undefined words, and
     * ended on a wrong "~$2,500,000" metric and the fragment "Nobody changed the return.". Now: the recall,
     * compound interest as lesson 1's idea with interest as the gain, the placed scene (applyPlacement does not
     * put it over an override, so it is carried here), the authored bars labelled Example, and a takeaway in
     * lesson 1's words. The start-early comparison moves, with true numbers, to the step 3 deck.
     */
    [`${KEY}:1:94fac324`]: {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'The core concept',
      title: 'How Compound Interest Works',
      cards: [
        {
          kind: 'idea',
          // The recall names what lesson 1 SHOWED (if1.ts "Maya's money gained $5.00, then $5.25, then $5.51"),
          // not "the ledger", which is only an internal card kind there. Then what is new today.
          title: 'Recall: compound growth',
          body: "Maya's gains grew too: $5.00, $5.25, then $5.51. Today: interest that grows that way.",
          // Lesson 1's Compound growth card used this still, so the picture is the one the learner last saw it on.
          scene: {
            archetype: 'compound',
            accent: ACCENT,
            explain: "Each of Maya's gains was 5% of a bigger total. Interest can grow the same way.",
            story: { artKey: 'if1', still: 'stacks' },
          },
        },
        {
          kind: 'term',
          term: 'Compound interest',
          // SEC roadmap: "With compound interest, you earn interest on the money you save and on the interest
          // that money earns." Interest itself was only a press-to-explain line in lesson 1 (the bond's extra),
          // so it is said on the card. https://www.investor.gov/sites/investorgov/files/2019-02/Saving-and-Investing.pdf
          plain: 'Interest is extra paid for using your money. Compound interest is when that interest earns interest too.',
          scene: {
            archetype: 'income',
            accent: ACCENT,
            // Same SEC page: savings earn interest. The bond's extra is lesson 1's own example.
            explain: "A bond's extra is interest. So is what a bank pays on savings.",
          },
        },
        {
          kind: 'interactive',
          // The placed scene (parts/scene.ts SCENES['investing-fundamentals:3:1']), cast verbatim. Beat 3 said
          // "divide 72 by your return" (lesson 1's return is dollars), beat 5 "not passive ... the mechanism".
          spec: {
            kind: 'scene',
            prompt: 'Watch the idea play out',
            beats: [
              {
                caption: 'Compound interest means earning returns on your returns.',
                atlas: 'watching',
                cast: [{ actor: 'px:coin', do: 'play', to: 'center' }],
              },
              {
                caption: 'That is exponential growth: slow at first, then steep.',
                atlas: 'whoa',
                cast: [
                  { actor: 'px:coin', do: 'slide', to: 'left-low' },
                  { actor: 'kit:compound:green', do: 'play', to: 'right', atMs: 300 },
                ],
              },
              {
                caption: 'The Rule of 72 guesses how many years money takes to double: divide 72 by the percent it grows each year.',
                atlas: 'thinking',
                cast: [
                  { actor: 'px:coin', do: 'exit' },
                  { actor: 'kit:compound:green', do: 'exit' },
                  { actor: 'px:hourglass', do: 'enter', to: 'left', atMs: 200 },
                  { actor: 'px:calculator', do: 'enter', to: 'right', atMs: 400 },
                ],
              },
              {
                caption: 'At 8% money doubles every 9 years, at 10% every 7.2 years, at 12% every 6 years.',
                atlas: 'happy',
                cast: [
                  { actor: 'px:calculator', do: 'exit' },
                  { actor: 'px:stack-cash', do: 'stack', to: 'right', n: 2, derivedFrom: ['doubles'], atMs: 200 },
                ],
              },
              {
                caption: 'Here, waiting is what makes the money grow so much.',
                atlas: 'proud',
                cast: [
                  { actor: 'px:hourglass', do: 'exit' },
                  { actor: 'px:stack-cash', do: 'exit' },
                  { actor: 'kit:patience:green', do: 'play', to: 'center', atMs: 200 },
                ],
              },
            ],
            course: 'investing-fundamentals',
          },
        },
        {
          kind: 'chart',
          // The authored bars (growValue once at 10%); the title says "Example" (a visual's footer is never drawn).
          title: 'Example: $10,000 growing 10% a year',
          visual: {
            type: 'bars',
            title: 'Example: $10,000 growing 10% a year',
            items: [
              { label: 'Yr 0', value: 6, displayValue: '$10K', sprite: 'coin', explain: 'The starting bar is almost invisible next to the last one. Same money, just earlier in its life.' },
              { label: 'Yr 10', value: 15, displayValue: '$26K', sprite: 'seedling', explain: 'One doubling and a bit. At 10% the rule of 72 says every 7.2 years the balance doubles.' },
              { label: 'Yr 20', value: 39, displayValue: '$67K', sprite: 'tree', explain: 'Two and a half doublings in. Notice the gap to the next bar is bigger than this whole bar was at year 10.' },
              { label: 'Yr 30', value: 100, displayValue: '$174K', sprite: 'chart-up', explain: 'Seventeen times the original deposit, with nothing added. Every dollar of it came from leaving the previous dollars alone.' },
            ],
            footer: 'Rule of 72: at 10%, money doubles every ~7.2 years',
            sentiment: 'positive',
          },
        },
        {
          kind: 'takeaway',
          // Lesson 1's reason ("5% of a bigger total") at 10%; not the doubling rule, which screen 3 applies.
          body: 'The rate stayed 10% every year. The total it grew on kept getting bigger.',
          scene: { archetype: 'growth', overlay: 'check', accent: ACCENT },
        },
      ],
    },

    /*
     * Screen 4. The derived deck said "principal, rate, and time" and "the original principal amount"
     * ("principal" never defined), and no Learn screen showed the time lever that the twins, the sort and the
     * true/false lean on. Now: the levers in plain words, the authored grow card (verdict labelled Example),
     * simple interest tied to lesson 1's bond, and the start-early comparison by growValue monthly ($400 a
     * month at 10% to 65: from 22 $3,427,116, $206,400 put in; from 32 $1,235,732, $158,400 put in).
     */
    [`${KEY}:3:c10bbfa6`]: {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Build your wealth',
      title: 'What makes money grow more',
      cards: [
        {
          kind: 'idea',
          title: 'Three things decide the total',
          body: 'How much you put in, the percent it grows each year, and how many years it grows.',
          scene: { archetype: 'scale', accent: ACCENT, explain: 'The percent here is the yearly return, like the 10% in these examples.' },
        },
        {
          kind: 'interactive',
          // The derived grow card with "Example:" on the verdict (graph-interactive-truth-pin re-checks it).
          spec: {
            kind: 'grow',
            prompt: 'Tap to jump ahead a few years',
            startLabel: 'Starting Amount',
            rateLabel: 'Annual Return',
            start: 10000,
            ratePercent: 10,
            contribution: 'once',
            maxYears: 40,
            verdict: 'Example: at 10%, $10,000 becomes $174,494 in 30 years, but $452,593 in 40 years.',
          },
        },
        {
          kind: 'term',
          term: 'Simple interest',
          // Same meaning as the authored definition, in lesson 1's words: a bond pays "the same extra every year".
          plain: 'Interest paid only on the money you first put in, never on past interest. It adds the same amount each year.',
          scene: { archetype: 'income', accent: ACCENT, explain: "Like a bond's extra in the first lesson: the same amount every year." },
        },
        {
          kind: 'chart',
          // Not "..., to 65": title-cut-pin reads a title ending on a figure as cut off, so ages ride on rows.
          title: 'Example: $400 a month, 10% a year',
          visual: {
            type: 'comparison',
            title: 'Example: $400 a month, 10% a year',
            rows: [
              { label: 'From age 22 to 65', value: '$3.4M', percent: 100, explain: 'Put in $206,400 over 43 years. About $3.2 million of the total is growth.' },
              { label: 'From age 32 to 65', value: '$1.2M', percent: 36, explain: 'Put in $158,400 over 33 years. Ten fewer years left it with about a third as much.' },
            ],
            footer: 'Same $400 a month, same 10% a year. Only the start changed.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'takeaway',
          // $3,427,116 - $206,400 = $3,220,716. True/false statement 1 and challenge 3 build on this.
          body: 'Starting at 22, only $206,400 went in. The other $3.2 million or so was growth.',
          scene: { archetype: 'patience', overlay: 'check', accent: ACCENT },
        },
      ],
    },
  },

  questions: {
    /*
     * Screen 1. The fact used undefined "net worth" and an unsourced 97%; it now says who Buffett is and keeps
     * only what SOURCES hold. The outcome ran 180 characters of promise; it now names what the lesson teaches.
     * The chart is titled Example (true/false statements 3 and 5 call it "the $10,000 example"), values
     * unchanged (growValue once at 10%). Three press-to-explain lines said untaught "compounding", "overrated"
     * and "base", and one ended "leaving it alone is the whole strategy" (CONSTITUTION 3.3).
     */
    [`${KEY}:0`]: {
      fingerprint: '7b23ef78',
      why: 'D: undefined "net worth", an unsourced 97%, untaught "compounding" and a strategy line in the chart; plain sourced fact, chart labelled Example.',
      patch: {
        fact: 'Warren Buffett, a famous investor, started investing at age 11. Most of his fortune came after he turned 65.',
        outcome: "You'll see how interest can earn interest, how fast money doubles, and why starting early matters.",
        visualDescription: 'Example: $10,000 growing 10% a year becomes about $452,000 in 40 years, with most of the growth in the last decades.',
        visual: {
          type: 'line',
          title: 'Example: $10,000 at 10% for 40 years',
          points: [
            { label: 'Year 0', value: '$10K', explain: 'One deposit, then nothing else is ever added. Every number after this is the same $10,000 working.' },
            { label: 'Year 10', value: '$26K', explain: 'It has more than doubled, but the line still looks almost flat. This is the slow part.' },
            { label: 'Year 20', value: '$67K', explain: 'The second decade added $41K where the first added $16K. Same 10%, bigger total.' },
            { label: 'Year 30', value: '$174K', explain: 'This decade alone added more than the first two combined. The curve is now visibly bending upward.' },
            { label: 'Year 40', value: '$452K', explain: 'The final decade added $278K, more than the first thirty years put together.' },
          ],
          trend: 'up',
          footer: 'Most growth happens in the final decades',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3, the first check after the Rule of 72. A good question, kept, but it said "annual compound
     * return", "hold", "approximately", "returns decrease as the investment ages" and "linearly", and called
     * compound growth "doubling every 7 years" (that is the Rule of 72). Same numbers in plain words; the
     * explanations say WHY the second doubling adds more: 10% of a bigger total, lesson 1's reason.
     */
    [`${KEY}:2`]: {
      fingerprint: '8889a040',
      why: 'D: stem and explanations used "annual compound return", "linearly", "approximately", and called compound growth "doubling every 7 years"; plain words, same question.',
      patch: {
        question: 'Example: $10,000 grows 10% a year. After about 7 years, it has doubled to $20,000. About how much will it be after 7 more years?',
        options: [
          '$30,000, it grows by $10,000 every 7 years',
          '$40,000, it doubles again from $20,000',
          '$35,000, growth slows over time',
          '$25,000, it grows less as it gets older',
        ],
        correct: 1,
        explanationCorrect: 'Yes. It doubles again, so $20,000 becomes about $40,000. This doubling adds $20,000, twice what the first one added.',
        explanationWrong: 'It doubles again, so $20,000 becomes about $40,000. The 10% stays the same, but it is 10% of a bigger total, so it adds more than $10,000.',
      },
    },

    /*
     * Screen 5. Every vocab question was "Which term means: <the definition shown seconds earlier>"; compound
     * interest was re-defined in jargon; dollar-cost averaging is lesson 8's topic; time value of money and
     * future value appear in no other lesson. Now the four words this lesson uses, in plain words, each asked
     * as a situation (VocabTerm.ask) that neither names its term nor repeats its definition.
     */
    [`${KEY}:4`]: {
      fingerprint: '517e115c',
      why: 'A, B, C: "Which term means" phrase matching, compound growth re-defined in jargon, IF8 dollar-cost averaging; plain terms with situation asks.',
      patch: {
        terms: [
          {
            term: 'Compound interest',
            // SEC roadmap wording (see SOURCES).
            definition: "Interest that earns interest too. You're paid extra on the money you put in, and on the interest it already earned.",
            // $1,000 x 1.1 = $1,100; 10% of $1,100 = $110 (the authored $1,000 / $1,100 / $1,210 example).
            example: 'Example: $1,000 growing 10% a year earns $100 the first year, then $110 the second, because the total is now $1,100.',
            sentence: 'It is compound growth, where the gain is interest.',
            // Not "that interest earns interest too", the definition's own words: a case to recognise instead.
            ask: "Which word fits? Kai's bank paid him $10 last year. He left it in, and this year he's paid on that $10 too.",
          },
          {
            term: 'Simple interest',
            definition: 'Interest paid only on the money you first put in, never on interest already earned. It adds the same amount every year.',
            example: 'Example: $1,000 at 10% simple interest earns $100 every year, the first year and the tenth.',
            sentence: "Like a bond's extra, it stays the same every year.",
            ask: 'Which word fits? Ana lends $100 and gets $5 each year. The $5 never grows, even after 10 years.',
          },
          {
            term: 'Rule of 72',
            definition: 'A shortcut to guess how many years money takes to double: divide 72 by the percent it grows each year.',
            // The authored example, as written.
            example: 'Example: at 8% a year, 72 ÷ 8 = 9, so money doubles in about 9 years.',
            // Lesson 1's caveat: compound growth gains more each year "if the percent stays the same".
            sentence: 'It is an estimate, and it only works if the percent stays about the same.',
            // Not "a quick way to guess how many years ... to double", the definition's own words: the rule in
            // use, at a rate no other screen works (72 / 4 = 18), so it gives away no later answer.
            ask: "Which word fits? Mia's money grows 4% a year. In her head, she figures out it will double in about 18 years.",
          },
          {
            term: 'Exponential growth',
            // Authored "$17,000 in year 30" is year 31's gain; year 30's is 10% of $158,631, about $16,000.
            definition: "Growth that speeds up, because each year's growth is figured on a bigger total than the year before.",
            example: 'Example: $10,000 growing 10% a year gains $1,000 in year 1, but about $16,000 in year 30.',
            sentence: 'On a chart it looks almost flat for years, then bends up steeply.',
            ask: 'Which word fits? A line on a chart creeps along for years, then curves up steeper and steeper.',
          },
        ],
      },
    },

    /*
     * Screen 6. A good question (time beats amount), kept, but a 300-character prompt whose explanation said
     * "~$2.5M" vs "~$1.8M" (growValue monthly: $2,191,384 vs $1,235,732). Same twins, labelled Example, true
     * figures. It applies the screen 4 start-early chart to a new case: the twin who STOPS at 32.
     */
    [`${KEY}:6`]: {
      fingerprint: '946e7625',
      why: 'D: explanation stated wrong totals ($2.5M vs $1.8M, actually $2.19M vs $1.24M) and the prompt ran 300 characters; same question, true figures.',
      patch: {
        question: 'Example: twins put in $400 a month, growing 10% a year. Ana invests from 22 to 32, then stops. Ben invests from 32 to 65. Who has more at 65?',
        options: [
          'Ana: her money kept growing for 33 more years',
          'Ben: he put in over 3 times as much money',
          'The same: they each put in $400 a month',
          "Ben: Ana's money stopped growing at 32",
        ],
        correct: 0,
        explanation: "Ana put in $48,000 and Ben $158,400, but Ana's money had 10 more years to grow. At 65, Ana has about $2.2 million and Ben about $1.2 million.",
      },
    },

    /*
     * Screen 7. Ranked six plans by compound maths nobody can do in their head, plus an untaught "lump sum".
     * Now four amounts ranked with the Rule of 72 (1, 3, 1 and 6 doublings), each pair trading amount against
     * time. growValue once: $3,897, $7,400, $15,590, $27,382.
     */
    [`${KEY}:8`]: {
      fingerprint: '30c8d296',
      why: 'A, D: six plans ranked by uncomputable compound maths and an untaught lump sum; now four amounts ranked with the Rule of 72.',
      patch: {
        prompt: 'Example: money grows 10% a year, so it doubles about every 7 years. Order from least to most money at the end:',
        items: [
          '$2,000 that grows for 7 years',
          '$1,000 that grows for 21 years',
          '$8,000 that grows for 7 years',
          '$500 that grows for 42 years',
        ],
      },
    },

    /*
     * Screen 8. The right choice named an untaught index fund and was the longest label, and an outcome said
     * "$45,000 at 35" ($25,937). A first fix gave "investing 10%, savings 2%" in the stem, which answered
     * itself. Now it builds on the Rule of 72 and the time lever: 10% doubles about every 7 years, so waiting
     * 7 years skips one doubling (growValue once: 10,000 x 1.1^40 = $452,593, x 1.1^33 = $232,252, about half).
     */
    [`${KEY}:9`]: {
      fingerprint: '383769e6',
      why: 'A, D: right choice named an untaught index fund and was the longest; the "$45,000 at 35" outcome was wrong ($25,937); now asks what one skipped doubling costs.',
      patch: {
        situation: 'Example: at 10% a year, money doubles about every 7 years. Sam gets $10,000 at 25 but invests it at 32. What does Sam have at 65?',
        choices: [
          {
            label: 'About half as much as investing at 25',
            outcome: 'Waiting 7 years skips one doubling. Sam ends with about $230,000 instead of about $450,000.',
            correct: true,
          },
          {
            label: 'Only a little less than investing at 25',
            outcome: 'Sam loses much more than a little. Waiting 7 years skips a whole doubling: about $230,000 instead of about $450,000.',
            correct: false,
          },
          {
            label: 'Exactly as much as investing at 25',
            outcome: 'Same $10,000, but 7 fewer years to grow. That skips one doubling: about $230,000 instead of about $450,000.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Screen 9. Asked the $452,593 three Learn cards print. Now the Rule of 72 at a new rate (6%); range 1 to
     * 20 makes the grading band 9.15 to 14.85, so 7.2 (the 10% answer) and 6 (the rate) are marked wrong.
     */
    [`${KEY}:10`]: {
      fingerprint: 'c1a3699f',
      why: 'B: the answer ($452,593) was printed on three Learn cards; now applies the Rule of 72 to a new rate.',
      patch: {
        question: 'Using the Rule of 72, about how many years does money growing 6% a year take to double?',
        min: 1,
        max: 20,
        correct: 12,
        unit: 'years',
        explanation: '72 divided by 6 is 12, so money growing 6% a year doubles in about 12 years.',
      },
    },

    /*
     * Screen 10. Statements 3 (the penny) and 5 ("over 90%") lived only in the cut tapReveal. Now each rests
     * on screens 1 to 4, with a one-line reason; 5 is checkable from the hook chart ($174K at 30, $452K at 40).
     */
    [`${KEY}:11`]: {
      fingerprint: 'ccb29ac6',
      why: 'A: statements 3 and 5 (the penny, "over 90%") came only from a cut tapReveal; now all five rest on what the phone teaches.',
      patch: {
        statements: [
          { s: 'Starting 10 years earlier can double or triple what you end with.', a: true, explanation: 'In the example, $400 a month from 22 grew to about $3.4 million, and from 32 about $1.2 million: almost 3 times as much.' },
          { s: 'You need at least $10,000 for compound interest to work.', a: false, explanation: 'Any amount compounds. Even $100 growing 5% a year gains $5.00, then $5.25, then $5.51.' },
          { s: 'Once you stop adding money, compound interest stops too.', a: false, explanation: 'Money already in keeps earning interest on interest. The $10,000 example had nothing added, and it still grew for 40 years.' },
          { s: 'Simple interest grows money faster than compound interest.', a: false, explanation: 'Simple interest adds the same amount every year. Compound interest adds more each year, because the total keeps growing.' },
          { s: 'In the $10,000 example, years 30 to 40 added more than the first 30 years did.', a: true, explanation: 'Years 30 to 40 added about $278,000. The first 30 years added about $164,000. That is exponential growth.' },
        ],
      },
    },
  },

  /*
   * The mastery round asks c0 to c3; c4 is recalled only in later warmups. All five are recalled out of context
   * in later lessons' warmups, so each states its own setup, and each climbs past the practice screens.
   */
  challenge: {
    // Was the screen 6 twins again. Now the later starter puts in TWICE as much: 10 more years at 10% (x2.59)
    // beats x2 (growValue monthly $1,095,692 vs $809,513). The rate is stated: at 5% Ben would end with more.
    [`${KEY}:c0`]: {
      fingerprint: 'a97ff24d',
      why: 'C: the screen 6 twins again with $200 for $400; now the later starter puts in twice as much, so time is weighed against amount.',
      patch: {
        question: 'Example: money grows 10% a year. Ana puts in $200 a month from 22 to 32, then stops. Ben puts in $400 a month from 32 to 42, then stops. Who has more at 65?',
        options: ['Ana, her money had 10 more years to grow', 'Ben, he put in twice as much money', 'They end up with the same amount', 'There is no way to tell from this'],
        correct: 0,
        explanation: "Ben put in twice as much, but Ana's money grew 10 years longer. At 10% a year, 10 years more than doubles money, so Ana ends with more.",
      },
    },
    // Was the scene beat's 10% line word for word. Now the rule twice: 72 / 9 = 8 years, 72 / 6 = 12 years.
    [`${KEY}:c1`]: {
      fingerprint: 'a9e90d7b',
      why: 'B: the 10% doubling time was printed on the scene beat; now compares two doubling times with the Rule of 72.',
      patch: {
        question: 'Using the Rule of 72, money growing 9% a year doubles about how many years sooner than money growing 6% a year?',
        options: ['About 4 years sooner', 'About 3 years sooner', 'About 12 years sooner', 'They double at the same time'],
        correct: 0,
        explanation: '72 ÷ 9 = 8 years and 72 ÷ 6 = 12 years, so the money growing 9% doubles about 4 years sooner.',
      },
    },
    // The 93% lived only in the cut tapReveal. Now worked out (growValue monthly: $2,529,632 from $192,000).
    [`${KEY}:c2`]: {
      fingerprint: '9131dad4',
      why: 'A, B: the 93% figure came only from a cut tapReveal; now computed from the money put in and the total.',
      patch: {
        question: 'Example: Kim puts in $192,000 over 40 years, and it grows to about $2.5 million. About how much of that is growth?',
        options: ['More than 90% of it', 'About half of it', 'About 10% of it', 'None of it'],
        correct: 0,
        explanation: '$2.5 million minus the $192,000 put in leaves about $2.3 million of growth. That is more than 90% of the total.',
      },
    },
    // Ronald Read is never mentioned, and the answer needed reinvested dividends (lesson 13). Now the same
    // lesson with no name; wrong options are lesson 1's misconception (the percent rising) and this one's.
    [`${KEY}:c3`]: {
      fingerprint: '8723163a',
      why: 'A: Ronald Read and reinvested dividends (IF13) are never taught; now asks what made small amounts over 60 years grow large.',
      patch: {
        question: 'Example: Jo puts small amounts in every month for 60 years and leaves it all in. What mainly makes it grow so large?',
        options: ['Gains earning gains for 60 years', 'Putting a lot of money in at once', 'The percent rising every year', 'One lucky year right at the end'],
        correct: 0,
        explanation: "Each year's gains stay in and earn gains too, and 60 years gives that a long time to build.",
      },
    },
    // Warmup only. "$1.17 million at 50" lived only in the cut tapReveal; now 50 / 7.2 is about 6.9 doublings.
    [`${KEY}:c4`]: {
      fingerprint: 'f768b0a0',
      why: 'A, D: the $1.17 million came only from a cut tapReveal and needed 1.1^50; now counts doublings with the Rule of 72.',
      patch: {
        question: 'Example: $10,000 grows 10% a year, so it doubles about every 7 years. About how many times does it double in 50 years?',
        options: ['About 7 times', 'About 2 times', 'About 10 times', 'About 50 times'],
        correct: 0,
        explanation: '50 years divided by about 7 years per doubling is about 7 doublings, and each doubling adds more than the one before.',
      },
    },
  },
};

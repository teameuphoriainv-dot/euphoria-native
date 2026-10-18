/**
 * Investing Fundamentals lesson 18, "Tax-Efficient Investing": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF18). The lesson never connected to
 * the account types lesson (IF10: a 401(k) or Roth IRA lets growth skip yearly tax, a taxable account does
 * not), which everything here builds on. The hook and deck 2 named tax-loss harvesting before anything
 * defined it (only the vocab did), with a garbled hook chart ("$4.3M | $5.0M") and a "0.5 to 1.5% a year"
 * vendor claim that challenge 5 contradicted (1.8%, with wrong compounding math). Deck 1 leaned on "ordinary
 * income tax rate" and a seven-row bracket chart (2023 thresholds, unlabelled) without saying what either
 * is. The wash sale rule, the $3,000 rule and why bonds belong in a sheltered account lived only in the vocab
 * and a tapReveal the practice cap cuts, yet the practice and challenge asked them. The vocab echoed each
 * definition (B) and re-defined the Roth IRA from IF10 (C). Right options were the only long ones (D), the
 * scenario's "Listen to your friend" pointed at a friend the shortener had cut, and challenge 3 re-asked
 * IF10's Roth vs traditional choice.
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling the account types lesson in a line and says what is new,
 * then teaches capital gain (and loss), short-term vs long-term, the two sets of rates with a worked example,
 * and a takeaway. Deck 2 teaches tax-loss harvesting, the wash sale rule and a worked example (a loss counts
 * only once you sell; a similar fund keeps you invested), then why bond interest is taxed more and what asset
 * location is. The questions then climb: recall when the lower rate applies, recall harvesting in a new
 * example, order its steps, judge three choices, compute the dollar difference between the two rates, then a
 * true/false that mixes this lesson with IF10. Challenge questions are self-contained and test only this
 * lesson: the tax a harvested loss saves, asset location, the short-term tax on a sale, the wash sale window,
 * and when a loss starts to count.
 *
 * SOURCES (fetched 2026-10-16), each also cited beside the string that uses it:
 *  - IRS Topic 409, "Capital gains and losses" (reviewed 2026-09-24): a gain or loss on selling for more or
 *    less than your basis; held more than one year is long-term, one year or less short-term; net short-term
 *    gains are taxed as ordinary income; long-term rates 0%, 15% or 20%, "no higher than 15% for most
 *    individuals"; excess loss up to $3,000 a year against other income, the rest carried forward.
 *    https://www.irs.gov/taxtopics/tc409
 *  - IRS, "Federal income tax rates and brackets" (reviewed 2026-07-27): rates of 10% to 37%, paid in layers,
 *    higher on the next layer as income rises. https://www.irs.gov/filing/federal-income-tax-rates-and-brackets
 *  - IRS Publication 550 (2025), "Wash Sales": a loss is not deductible if within 30 days before or after the
 *    sale you buy substantially identical stock or securities; the disallowed loss is added to the cost of the
 *    new shares (so it counts later, not now). https://www.irs.gov/publications/p550
 *  - IRS Topic 403, "Interest received" (reviewed 2026-10-07): interest is taxable income in the year it
 *    becomes available to you, corporate bonds and Treasury bonds included. https://www.irs.gov/taxtopics/tc403
 * Everything else is already in this lesson's authored steps or an earlier lesson (IF1's bond and interest,
 * IF10's 401(k), Roth IRA and taxable account). Every made-up number is labelled "Example" (CONSTITUTION 3.1);
 * no question asks what someone should do with money, only what a tax rule does (3.3).
 */
import type { LessonFixes } from './types';

export const fixes: LessonFixes = {
  key: 'investing-fundamentals:18',
  summary:
    'IF18 never recalled the account types lesson, named tax-loss harvesting, the wash sale rule and asset location before teaching them, showed a garbled hook and an unexplained bracket chart, and re-asked IF10; it now recalls the accounts, teaches gains, the two rates, harvesting, the wash sale rule and asset location on Learn screens, and every question asks only what was taught.',

  decks: {
    /*
     * Deck 1, "Capital Gains". Derived, it was: a capital gain idea card whose picture said "Press any row"
     * (there was no row on that card), a short-term term "taxed at your ordinary income tax rate" (never
     * defined in the course), a seven-bar bracket chart with 2023 dollar thresholds shown as current and no
     * year (3.1), a metric card promising "+0.5 to +1.5% annual boost" from "Active tax-loss harvesting |
     * Optimized asset location" (both untaught), and "One year is the whole lesson." Nothing tied it to the
     * account types lesson (audit: opens with recall, No).
     * Now: card 1 recalls IF10 (a 401(k) or Roth IRA skips yearly tax; a taxable account does not) and says
     * what is new; capital gain names its opposite, capital loss (deck 2 needs it); short vs long is its own
     * card; the chart gives the two rate sets in plain words plus a worked example (the method the slider and
     * challenge 3 ask); the takeaway states the one-year point as a fact, not a tip.
     */
    'investing-fundamentals:18:1:fe97adaa': {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Tax basics',
      title: 'How a gain is taxed',
      cards: [
        {
          kind: 'idea',
          // IF10, the account types lesson: a 401(k) has "tax-deferred growth", a Roth IRA "tax-free growth",
          // and "In a taxable brokerage account, you pay taxes on dividends, interest, and capital gains".
          title: 'You know some accounts skip yearly tax',
          body: "Like a 401(k) or Roth IRA. A taxable account doesn't. New today: how its gains get taxed.",
          scene: { archetype: 'shield', accent: 'green', explain: 'A taxable account is a regular investing account with no tax break. You can take money out any time.' },
        },
        {
          kind: 'term',
          // IRS Topic 409: "You have a capital gain if you sell the asset for more than your adjusted basis" and
          // "a capital loss if you sell the asset for less". https://www.irs.gov/taxtopics/tc409
          term: 'Capital gain',
          plain: "The profit when you sell an investment for more than you paid. Sell for less, and it's a capital loss.",
          scene: { archetype: 'growth', accent: 'green', explain: 'Example: you buy a share for $40 and sell it for $55. Your capital gain is $15. A gain on something you still own is not taxed yet.' },
        },
        {
          kind: 'idea',
          // IRS Topic 409: "more than one year ... long-term", "one year or less ... short-term".
          title: 'How long you owned it matters',
          body: 'Owned one year or less: a short-term gain. Owned more than one year: a long-term gain.',
          scene: { archetype: 'patience', accent: 'green', explain: 'Example: bought in March, sold that July: short-term. Bought in March, sold two years later: long-term.' },
        },
        {
          kind: 'chart',
          title: 'The tax on a gain',
          // Rates: IRS Topic 409 (short-term "taxed as ordinary income"; long-term 0%, 15% or 20%, "no higher than
          // 15% for most individuals") and IRS "Federal income tax rates and brackets" (10% to 37%, in layers),
          // https://www.irs.gov/taxtopics/tc409 , https://www.irs.gov/filing/federal-income-tax-rates-and-brackets
          // The $1,000 gain and the 22% rate are examples; 22% and 15% are the authored chart's own pairing.
          visual: {
            type: 'comparison',
            title: 'The tax on a gain',
            rows: [
              { label: 'Short-term gain', value: '10% to 37%', explain: 'Taxed like pay from a job. Income tax is a percent of what you earn. The more you earn, the higher the rate on the top part.' },
              { label: 'Long-term gain', value: '0%, 15% or 20%', explain: 'Lower than the short-term rate for the same person. For most people it is no higher than 15%. Lower incomes can pay 0%.' },
              { label: 'Example: $1,000 short-term', value: '$220 at 22%', explain: 'Example: a $1,000 gain on something owned 11 months, for someone whose income tax rate is 22%. 22% of $1,000 is $220.' },
              { label: 'Same $1,000, long-term', value: '$150 at 15%', explain: 'The same gain, owned 13 months. Now the 15% long-term rate applies: $150. That is $70 less tax.' },
            ],
            footer: 'US federal tax rates. The gains are examples.',
            sentiment: 'positive',
          },
        },
        {
          kind: 'takeaway',
          body: "The same gain is taxed at a lower rate when it's owned more than a year before it's sold.",
          scene: { archetype: 'rulebook', overlay: 'check', accent: 'green' },
        },
      ],
    },

    /*
     * Deck 2, "The Compounding Impact of Tax-Loss Harvesting". Derived, it was: "See how tax-loss harvesting
     * compounds over time" (never defined anywhere before the vocab, audit A), an Asset Location term in
     * jargon ("tax-inefficient assets in tax-sheltered accounts"), and a timeline of two vendor figures (0.5 to
     * 1.5% a year, $250,000 to $750,000 on $500,000) that challenge 5 contradicted. The wash sale rule, that a
     * loss counts only once sold, and why bonds are taxed more were taught on no Learn screen, yet the
     * scenario, true/false and challenges 1, 2 and 4 asked them.
     * Now: harvesting and the wash sale rule in plain words, a worked example a 13 year old can follow step by
     * step (a loss counts once you sell; a similar fund keeps you invested), then why bond interest is taxed
     * more (IF1's bond and its interest, recalled) and asset location.
     */
    'investing-fundamentals:18:3:fd069346': {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Owing less',
      title: 'Two ways to owe less tax',
      cards: [
        {
          kind: 'term',
          // The vocab's own definition ("Selling investments at a loss to offset capital gains"), plain. The $3,000
          // rule is IRS Topic 409 ("the lesser of $3,000 ... you can carry the loss forward to later years"),
          // https://www.irs.gov/taxtopics/tc409 . It stays behind the picture: no question asks it.
          term: 'Tax-loss harvesting',
          plain: "Selling an investment that's worth less than you paid, so its loss cancels some gains and you owe less tax.",
          scene: { archetype: 'gap', accent: 'green', explain: 'If your losses are bigger than your gains, up to $3,000 more can lower your other income each year. The rest waits for later years.' },
        },
        {
          kind: 'term',
          // IRS Publication 550, "Wash Sales": within 30 days before or after the sale you buy "substantially
          // identical" stock or securities; the disallowed loss is added to the new shares' cost, so it counts
          // later. https://www.irs.gov/publications/p550
          term: 'Wash sale rule',
          plain: "Buy the same investment within 30 days before or after selling it at a loss, and the loss won't count yet.",
          scene: { archetype: 'rulebook', accent: 'green', explain: 'A similar investment that is not the same one is fine. The loss still counts, and you stay invested.' },
        },
        {
          kind: 'interactive',
          // A worked example of the vocab's own ("Selling a position with $8,000 loss to offset $10,000 in gains =
          // only $2,000 in taxable gains"), with smaller example numbers. A loss counts once you sell: IRS Topic 409.
          spec: {
            kind: 'timeline',
            prompt: 'Tap through an example',
            moments: [
              { label: 'Example: in your taxable account, you sold a fund this year for a $5,000 gain.', detail: '', sprite: 'growth' },
              { label: "You still own a second fund, $3,000 below what you paid. Unsold, that loss doesn't count.", detail: '', sprite: 'swing' },
              { label: 'You sell it, so the loss counts. It cancels $3,000 of your gain.', detail: '', sprite: 'gap' },
              { label: 'Now only $2,000 of gain is left to be taxed.', detail: '', sprite: 'threshold' },
              { label: 'To stay invested, you buy a similar fund, not the same one. The loss still counts.', detail: '', sprite: 'rulebook' },
            ],
          },
        },
        {
          kind: 'idea',
          // IF1's bond: a loan repaid "plus extra", the extra called interest. IRS Topic 403: interest "is taxable
          // income in the year it becomes available to you", https://www.irs.gov/taxtopics/tc403 ; not being a
          // capital gain, it is taxed at the regular rates (the authored vocab: "bond fund (interest taxed at 37%)").
          title: 'Bond interest is taxed every year',
          body: "In a taxable account, it's taxed like pay. A long-term stock gain gets a lower rate.",
          scene: { archetype: 'income', accent: 'green', explain: 'A bond pays you interest, the extra a borrower pays for using your money. In a taxable account, that interest is taxed in the year you get it.' },
        },
        {
          kind: 'term',
          // The vocab's own example: "Holding a bond fund ... in a 401k and an S&P 500 index fund ... in a taxable
          // account." Said as what people often do, not as what to do (3.3).
          term: 'Asset location',
          plain: 'Choosing which account holds each investment. Often bonds go in a 401(k) or IRA, and stocks in a taxable one.',
          scene: { archetype: 'split', accent: 'green', explain: 'A 401(k) or IRA saves the most tax on what is taxed the most: bond interest, every year, at the same rate as pay.' },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook. Its fact named tax-loss harvesting before anything defined it (audit E) and quoted a vendor
     * figure (0.5 to 1.5% a year) no official source backs, which challenge 5 then contradicted with 1.8%; its
     * chart was garbled ("$4.3M | $5.0M", "~$1.5M paid in taxes | ~$800K in taxes saved"). Now the fact is the
     * lesson's first idea, the promise names the three things taught, and the bars show the two top rates.
     */
    'investing-fundamentals:18:0': {
      fingerprint: '356aebc5',
      why: 'E, D: the hook named tax-loss harvesting before teaching it, quoted an unsourced figure a challenge contradicted, and its chart was garbled.',
      patch: {
        // IRS Topic 409: held more than one year, long-term; one year or less, short-term; different rates.
        fact: 'The same gain can be taxed at two different rates. What decides it is how long you owned the investment before selling.',
        outcome: "You'll learn how a gain is taxed, how a loss can lower that tax, and why the account an investment sits in matters.",
        visualDescription: 'Two bars: the top US federal tax rate on a gain owned one year or less, 37%, and on a gain owned more than a year, 20%.',
        // IRS Topic 409 and "Federal income tax rates and brackets" (10% to 37%; long-term 0%, 15% or 20%).
        visual: {
          type: 'bars',
          title: 'Top tax rate on a gain',
          items: [
            { label: '1 year or less', value: 37, displayValue: 'Up to 37%', explain: 'Owned one year or less, a gain is taxed like pay from a job: 10% to 37%, depending on how much you earn.' },
            { label: 'Over 1 year', value: 20, displayValue: 'Up to 20%', explain: 'Owned more than a year, the same gain is taxed at 0%, 15% or 20%. For most people it is no higher than 15%.' },
          ],
          footer: 'US federal tax rates on a gain.',
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3, the first check. Its right option ran 111 characters against 45 (audit D) and claimed "$660+"
     * savings from unstated rates; "wait one more month" from eleven months reaches twelve, which the IRS still
     * counts as short-term ("one year or less"). Now it asks which sale gets the lower rate, with options of
     * equal length, and a one-line reason either way. It asks what the rule does, not what to do (3.3).
     */
    'investing-fundamentals:18:2': {
      fingerprint: '36c663f8',
      why: 'D: the right option was the only long one and "one more month" still lands on short-term; now it asks which sale gets the lower rate.',
      patch: {
        question: 'Example: you bought shares for $5,000 eleven months ago. They are worth $8,000 now. When would the $3,000 gain get the lower tax rate?',
        options: [
          'If you sell right now, at eleven months',
          'If you sell after owning them over a year',
          'Either way, time does not change the rate',
          'Only if you sell half now, half later',
        ],
        correct: 1,
        explanationCorrect: 'Yes. Owned more than a year, it becomes a long-term gain, taxed at a lower rate than pay.',
        explanationWrong: 'Owned a year or less, the gain is short-term and taxed like pay. Owned over a year, it is long-term, at a lower rate.',
      },
    },

    /*
     * The vocab. Each question was "Which term means: <the definition shown seconds earlier>" (audit B); the
     * definitions were jargon ("ordinary income rates", "substantially identical", "defer"); the Roth IRA was
     * re-defined from the account types lesson (audit C, taught twice); the qualified dividend was taught on no
     * Learn screen and used nowhere; the examples named real tickers and a 2024 limit as current. Now five
     * terms in the decks' own words, each with a labelled example and a situation `ask` that never names its
     * term. With 5 terms VocabConversation asks indices [1, 4, 3, 0]: long-term, asset location, wash sale,
     * short-term (tax-loss harvesting is taught here and asked three times in the practice). Short-term and
     * long-term never sit beside a bare "capital gain" option, so no ask has two right answers. Each ask is a
     * new situation, not the term's own example reworded (verifier B, 2026-10-16): the learner has to work out
     * how long the shares were owned, or what buying the same fund back does, instead of matching words.
     */
    'investing-fundamentals:18:4': {
      fingerprint: '7f26cffc',
      why: 'B, C: the quiz echoed each definition and re-defined the Roth IRA from IF10; now the decks\' terms with situation questions.',
      patch: {
        terms: [
          {
            term: 'Short-Term Gain',
            definition: 'A capital gain on an investment you owned one year or less. It is taxed at the same rates as pay from a job.',
            example: 'Example: bought in March, sold that July for $20 more than you paid. That $20 is a short-term gain.',
            sentence: 'Owned a year or less, the gain is taxed like pay.',
            ask: 'Which word fits? Kai made $40 selling shares he had owned for only five months.',
          },
          {
            term: 'Long-Term Gain',
            definition: 'A capital gain on an investment you owned more than one year. It is taxed at a lower rate: 0%, 15% or 20%.',
            example: 'Example: a fund bought three years ago and sold for $500 more than you paid. That $500 is a long-term gain.',
            sentence: 'Owned more than a year, the same gain is taxed at a lower rate.',
            ask: 'Which word fits? Rosa made $300 selling shares she bought when she was 12. She is 15 now.',
          },
          {
            term: 'Tax-Loss Harvesting',
            definition: "Selling an investment that's worth less than you paid, so its loss cancels some gains and you owe less tax.",
            example: 'Example: a $5,000 gain this year, and a fund you sell for a $3,000 loss. Only $2,000 of gain is taxed.',
            sentence: 'A loss counts once you sell, and it cancels the same amount of gain.',
            ask: 'Which word fits? Jo sells a fund that is down $2,000, so that loss cancels $2,000 of her gains.',
          },
          {
            term: 'Wash Sale Rule',
            definition: "If you buy the same investment within 30 days before or after selling it at a loss, the loss won't count yet.",
            example: 'Example: you sell a fund at a loss on May 1 and buy the same fund back on May 10. The loss does not count yet.',
            sentence: 'Buying a similar investment, not the same one, keeps the loss.',
            ask: "Which word fits? Theo sold a fund at a loss, then bought that exact fund back two weeks later. Now the loss can't lower his tax yet.",
          },
          {
            term: 'Asset Location',
            definition: 'Choosing which account holds each investment, to owe less tax. Often bonds go in a 401(k) or IRA, and stocks in a taxable one.',
            example: 'Example: a bond fund in a 401(k), where its interest is not taxed each year, and a stock fund in a taxable account.',
            sentence: 'Bond interest is taxed every year like pay, so sheltering it saves more.',
            ask: "Which word fits? Dev holds his bond fund in his IRA, so its interest isn't taxed every year.",
          },
        ],
      },
    },

    /*
     * Practice 1, recall in a new example. It asked a tax saving through "marginal tax rate" and "unrealized
     * losses", neither ever explained (audit note), as the first practice question. Now the first practice
     * recalls deck 2's example with new numbers: how much gain is left after the loss. The tax-saving step is
     * challenge 1, where it is the deeper question.
     */
    'investing-fundamentals:18:6': {
      fingerprint: '6d897e45',
      why: 'A: "marginal tax rate" and "unrealized losses" were never explained; now it recalls harvesting in a new example, first in a climb.',
      patch: {
        question: 'Example: this year you sold a fund for a $4,000 gain. Then you sell a second fund for $1,000 less than you paid. On how much gain do you owe tax?',
        options: ['$4,000', '$5,000', '$3,000', '$1,000'],
        correct: 2,
        explanation: 'The $1,000 loss cancels $1,000 of the gain. $4,000 minus $1,000 leaves $3,000 to be taxed.',
        explainWhenRight: true,
      },
    },

    /*
     * Practice 2, order the process. The items used "unrealized", "realize", "offset", "substantially identical"
     * and "carry forward any unused losses (above $3,000)", which no screen teaches (the $3,000 rule lived only
     * in the cut tapReveal). Now four steps in deck 2's words; "right away" and "at tax time" fix the order of
     * the last two, and no item names its own position.
     */
    'investing-fundamentals:18:8': {
      fingerprint: '730e2e7c',
      why: 'A: the items used untaught jargon and the $3,000 carry-forward the phone never shows; now four steps in the deck\'s words.',
      patch: {
        prompt: 'Put the steps of tax-loss harvesting in order, first to last.',
        items: [
          'Find an investment in your taxable account worth less than you paid',
          'Sell it, so the loss counts',
          'Right away, buy a similar fund, not the same one, to stay invested',
          'At tax time, use the loss to cancel some of your gains',
        ],
      },
    },

    /*
     * Practice 3, judge. The shortener cut the friend from the setup, so "Listen to your friend" pointed at no
     * one (systemic finding 3); the right option ran 131 characters against 67 (audit D); "the tax-smart move"
     * asked what to do (3.3). Now it asks which choice lowers the tax, and the wrong choices are the two
     * mistakes deck 2 corrects: thinking an unsold loss counts, and buying the same stock back within 30 days
     * (a wash sale), so the judge step builds on deck 2's rule.
     */
    'investing-fundamentals:18:9': {
      fingerprint: 'c6c46caa',
      why: 'D: the right option was the only long one and the friend it named had been cut from the setup; now three equal choices about what a loss does.',
      patch: {
        situation: 'Example: this year you sold investments for $12,000 of gains. You still own a stock that is $9,000 below what you paid. Which choice lowers the tax on this year\'s gains?',
        choices: [
          {
            label: 'Keep it. A loss counts even before you sell',
            outcome: 'A loss counts only once you sell. Kept, it lowers nothing this year, so all $12,000 of gains is taxed.',
            correct: false,
          },
          {
            label: 'Sell the stock that is down, so its loss counts',
            outcome: 'Right. Once sold, the $9,000 loss cancels $9,000 of gains, so only $3,000 is taxed. A similar fund would keep you invested.',
            correct: true,
          },
          {
            label: 'Sell it, then buy the same stock back the next day',
            outcome: "Buying the same stock back within 30 days is a wash sale. The loss won't count yet, so all $12,000 of gains is taxed.",
            correct: false,
          },
        ],
      },
    },

    /*
     * Practice 4, compare. "Percentage points" and "the 22% ordinary income tax bracket" were never explained.
     * Now it compares the two rates in dollars on the $3,000 gain from screen 3, the method deck 1's example
     * shows on $1,000 (a different answer, so it is worked, not read). The slider opens at 150 and passes within
     * 15% of the range (45), so 165 to 255: the starting value never passes.
     */
    'investing-fundamentals:18:10': {
      fingerprint: '418c29f4',
      why: 'A: "ordinary income tax bracket" and "percentage points" were never taught; now it compares the two rates in dollars, as deck 1 shows.',
      patch: {
        question: 'Example: a $3,000 gain. Owned a year or less, it is taxed at 22%. Owned over a year, at 15%. How many dollars less tax if it is owned over a year?',
        min: 0,
        max: 300,
        correct: 210,
        unit: '$',
        explanation: '22% of $3,000 is $660. 15% of $3,000 is $450. That is $210 less tax.',
      },
    },

    /*
     * Practice 5, mixed. Statement 4 re-asked the account types lesson's Roth IRA definition word for word
     * (audit C). It now applies that lesson to this one: a sale inside a Roth IRA makes no tax. Statement 5
     * asked placement in jargon ("more tax-efficient"); it now tests why bonds are placed that way (their
     * interest is not a capital gain). Each statement now carries its one-line reason.
     */
    'investing-fundamentals:18:11': {
      fingerprint: 'c493c26d',
      why: 'C: a statement re-asked the Roth IRA definition from IF10; now it applies IF10 to gains, and every statement gives its reason.',
      patch: {
        statements: [
          { s: 'For the same person, a long-term gain is taxed at a lower rate than a short-term gain.', a: true, explanation: 'Short-term gains are taxed like pay, 10% to 37%. Long-term gains are taxed at 0%, 15% or 20%.' },
          { s: 'After selling a stock at a loss, the wash sale rule stops you from buying any stock for 30 days.', a: false, explanation: 'It only stops the loss from counting if you buy the same investment back. A similar one is fine.' },
          { s: 'To harvest a loss, you have to stay out of investing for good.', a: false, explanation: 'You can buy a similar fund right away and stay invested. The loss still counts.' },
          { s: 'Selling at a gain inside a Roth IRA means no tax on that gain that year.', a: true, explanation: 'Growth inside a Roth IRA is not taxed, as the account types lesson showed. Capital gains tax is for a taxable account.' },
          { s: 'Bond interest in a taxable account is taxed at the lower long-term rate.', a: false, explanation: 'Bond interest is not a capital gain. It is taxed every year, like pay. That is why bonds often sit in a 401(k) or IRA.' },
        ],
      },
    },
  },

  challenge: {
    /*
     * c0. The right option ran 161 characters against 35 because it carried an extra conditional sentence
     * about the $3,000 rule, which the phone never teaches (audit D, A). Now it is the deeper harvesting
     * question practice 1 builds toward: the tax a loss saves, with equal options. Self-contained.
     */
    'investing-fundamentals:18:c0': {
      fingerprint: 'fffe186c',
      why: 'D, A: the right option was the only long one and leaned on the untaught $3,000 rule; now it asks the tax a harvested loss saves.',
      patch: {
        question: 'Example: you have $10,000 of long-term gains this year, taxed at 15%. You also sell another fund for a $7,000 loss. How much less tax do you owe because of that loss?',
        options: ['$450', '$1,500', '$1,050', '$7,000'],
        correct: 2,
        explanation: 'The loss cancels $7,000 of gains, so only $3,000 is taxed: $450 instead of $1,500. That is $1,050 less, which is 15% of $7,000.',
      },
    },
    /*
     * c1. The question defined asset location inside itself and the right option restated it at 197
     * characters against 50 (audit B, D), with "qualified dividends", taught on no screen. Now the learner
     * places two funds; both placements are the same length, so the reason has to come from deck 2.
     */
    'investing-fundamentals:18:c1': {
      fingerprint: '4364dc10',
      why: 'B, D: the prompt defined the answer and the right option was the only long one; now the learner places two funds by deck 2\'s reason.',
      patch: {
        question: 'You own a bond fund and a stock fund, and plan to keep both for years. One goes in a 401(k), where growth is not taxed each year, and one in a taxable account. Which way usually means less tax?',
        options: [
          'Bond fund in the 401(k), stock fund in the taxable one',
          'Stock fund in the 401(k), bond fund in the taxable one',
          'Either way, both funds are taxed the same',
          'Neither, a 401(k) never changes your tax',
        ],
        correct: 0,
        explanation: 'Bond interest is taxed every year, like pay. A gain on stock owned over a year is taxed at a lower rate, and only when sold. So sheltering the bonds saves more.',
      },
    },
    /*
     * c2. It re-asked the account types lesson's Roth vs traditional choice (audit C), with a right option
     * twice the length of the rest (D). A mastery question should test this lesson, so it now asks the tax on
     * a short-term sale: which rate applies, then the dollars. Self-contained; 24% pairs with 15% long-term.
     */
    'investing-fundamentals:18:c2': {
      fingerprint: 'c905bda5',
      why: 'C, D: it re-asked IF10\'s Roth vs traditional choice with a long right option; now it tests this lesson\'s short-term rate.',
      patch: {
        question: 'Example: Sam sells a stock 8 months after buying it, for a $2,000 gain. His income tax rate is 24%, and his long-term rate is 15%. How much tax does he owe on this gain?',
        options: ['$300', '$480', '$2,000', '$0'],
        correct: 1,
        explanation: 'Owned 8 months, it is a short-term gain, taxed like pay: 24% of $2,000 is $480. Owned over a year, it would have been $300.',
      },
    },
    /*
     * c3. Whether a Schwab total-market fund is "substantially identical" to Vanguard's is debatable, so a
     * careful learner could hesitate (audit D); the tickers (VTI, SWTSX, VOO) are never taught. Now the only
     * thing that varies is which fund and how many days, which is what the rule is about. The sold fund is
     * named (a US stock fund) so a bond fund or an international stock fund cannot be the same one.
     */
    'investing-fundamentals:18:c3': {
      fingerprint: 'c4d963ab',
      why: 'D: one wrong option was debatable under the rule and the tickers were never taught; now it varies only the fund and the days.',
      patch: {
        // IRS Publication 550, "Wash Sales": 30 days before or after, substantially identical. https://www.irs.gov/publications/p550
        question: "Example: on December 1 you sell a US stock fund at a $5,000 loss. Under the wash sale rule, which of these would mean the loss doesn't count yet?",
        options: [
          'Buying a bond fund on December 2',
          'Buying the same fund back on December 15',
          'Buying the same fund back on January 15',
          'Buying an international stock fund on December 3',
        ],
        correct: 1,
        explanation: 'The rule covers buying the same investment within 30 days before or after the sale. December 15 is 14 days later. January 15 is 45 days later.',
      },
    },
    /*
     * c4 (warmup recall only). It quoted "Wealthfront reports ... 1.8%", contradicting the hook's 0.5 to 1.5%;
     * Wealthfront is never mentioned on the phone, and its explanation's math was wrong (9.8% vs 8% on
     * $500,000 for 30 years is about $8.3M vs $5.0M, not $4.4M vs $5.0M) (audit A, D). The audit said drop it;
     * a challenge question cannot be removed, so it now tests the idea every harvesting question rests on: a
     * loss counts only once you sell (IRS Topic 409).
     */
    'investing-fundamentals:18:c4': {
      fingerprint: 'ac910ac3',
      why: 'A, D: an unsourced 1.8% figure that contradicted the hook, with wrong math; now it tests when a loss starts to count.',
      patch: {
        question: 'Example: your fund in a taxable account is $3,000 below what you paid, and you still own it. What has to happen for that loss to count against your gains for taxes?',
        options: ['You sell the fund', 'Nothing, it already counts', 'You keep it more than a year', 'You buy more of the same fund'],
        correct: 0,
        explanation: 'A gain or a loss counts for taxes only once you sell. Until then, it is just a change in what the fund is worth.',
      },
    },
  },
};

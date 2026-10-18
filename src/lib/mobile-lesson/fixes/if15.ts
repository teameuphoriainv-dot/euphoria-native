/**
 * Investing Fundamentals lesson 15, "International Investing": app-only build-up fixes (fixes/types.ts).
 *
 * WHAT THE 2026-10-15 AUDIT FOUND (scratchpad audit/if-progression.md, IF15). The lesson never recalled
 * diversification (IF5), whose own takeaway here stopped at "Lesson 5 told you not to put everything into
 * one company." Its first deck showed a comparison chart with no sides named ("GDP growth: 1-3% | GDP growth:
 * 4-8%"), "GDP" and "market cap" never defined, and a "Global allocation" chart that read as a recommended
 * mix. Screen 3 asked currency math before currency risk or exchange rates were taught (defined only in the
 * vocab on screen 5). The practice repeated IF5's lost-decade question with a wrong US figure (it said US
 * stocks made about 9% from 2000 to 2009; with dividends they lost about 9%, and IF5 said nearly 0%) and
 * opened its explanation "Correct!" for wrong picks too; a sort whose
 * items carried their own risk labels; a scenario that rewarded buying when the dollar is strong (timing the
 * market, against IF8) with "currency-hedged" funds never taught; a slider asking the "recommended" share
 * abroad (advice, CONSTITUTION 3.3); and a match on VWO and HEFA, which no screen teaches. The vocab quiz
 * echoed each definition (B). The challenge used "bear market" (IF16), US multinationals (never taught),
 * the strong-dollar timing claim again, and a "recommended 25 to 35%" (advice); its right options were the
 * only long ones (D).
 *
 * WHAT THESE FIXES DO. Deck 1 opens by recalling diversification in IF5's words and says what is new
 * (countries), then teaches home bias, where the world's stock value is, developed vs emerging countries
 * (tied to IF2's risk and reward) and country risk. The check on screen 3 applies home bias to a new country.
 * Deck 2 recalls IF14's taking turns, shows countries taking turns (Japan, 2000 to 2009 by direction only,
 * the US after 2010), teaches how a mix adds up, and teaches currency risk with a worked example,
 * all before any question asks them. The practice then climbs: compute a mix from that decade, order four
 * holdings by swings (IF1 and IF2's insured savings first), say which way a currency move pushes a return,
 * work out a gain and a currency loss together, then match the lesson's five new ideas. The challenge is
 * self-contained and tests only what this lesson taught, with options of equal length.
 *
 * SOURCES. Every fact is already in the course. This lesson's authored steps: the hook (US about 60% of world
 * stock value, Japan 45% in 1989 and bigger than the US, 34 years to regain its 1989 high, Japanese stocks
 * beat US stocks in the 1970s and 1980s, Canada 3%, UK 4%), step 1's charts (developed economies grow 1 to 3%
 * a year, emerging 4 to 8%; developed about 85% of world stock value with the US inside it, emerging about
 * 12%, frontier about 3%; emerging markets fell more than 50% in 2008; a government can change the rules on
 * foreign owners overnight), step 3's country risk term, the vocab (developed and emerging country lists,
 * Australia a small slice, Toyota trades in the US as an ADR, an international ETF holding thousands of
 * companies from dozens of countries), quiz 6's explanation (the US led after 2010) and challenge c0 (Japan
 * back to its high in February 2024). For 2000 to 2009 no figure is given, only the direction: with
 * dividends the S&P 500 lost about 9% in total, while MSCI EAFE and ACWI ex-US both ended higher; fixes/if5.ts
 * drops IF5's own decade figures, so this lesson must not lean on them. IF9 taught "the US is
 * only about 60% of world stock value"; IF6 taught the ETF and the total stock market fund; IF2 taught
 * that savings move least and stocks most. Every made-up number is labelled "Example" (CONSTITUTION 3.1);
 * nothing says what anyone should do with money (3.3).
 */
import type { LessonFixes } from './types';

export const fixes: LessonFixes = {
  key: 'investing-fundamentals:15',
  summary:
    'IF15 never recalled diversification, showed a garbled chart and a quasi-recommended mix, asked currency math before teaching currency, gave a wrong US figure for 2000 to 2009, rewarded timing the dollar, asked a "recommended" share abroad, and matched funds never taught; it now recalls IF5 and IF14, teaches home bias, developed vs emerging, country and currency risk and how a mix adds up first, and every question asks only what was taught.',

  decks: {
    /*
     * Deck 1, "Global markets". Derived, it was: an idea card restating the Home Bias term beside it; a
     * comparison chart whose rows read "GDP growth: 1-3% | GDP growth: 4-8%" and "~85% of world | ~12% of
     * world" with no side named and GDP never defined (audit, systemic 8); a "Global allocation" chart
     * (60% US, 25% developed, 15% emerging, "+29% vs. U.S.-only investor") that read as a recommended mix
     * (3.3) and gave a third "right" share abroad beside IF9's 30%; and the takeaway fragment "Lesson 5
     * told you not to put everything into one company." (systemic 9). Screen 3 then asked currency math,
     * which nothing had taught (A, E).
     * Now: card 1 recalls IF5's diversification in its words and says what is new; home bias in plain words;
     * the same 60/25/15 shown for what it is, where the world's stock value sits (step 1's developed 85% less
     * the hook's US 60% is 25%; emerging 12% plus frontier 3% is 15%); developed vs emerging as IF2's risk and
     * reward; and country risk, moved here from deck 2 so deck 2 has room to teach currency risk.
     */
    'investing-fundamentals:15:1:93c5884d': {
      type: 'mobileDeck',
      sourceType: 'teachingSlide',
      label: 'Global markets',
      title: 'The whole world of stocks',
      cards: [
        {
          kind: 'idea',
          // IF5's diversification (its takeaway: "Spreading money over many companies is called diversification.
          // One bad company hurts less."; countries are new here) and IF9's 3-fund portfolio (US stocks, stocks
          // from other countries, US bonds).
          title: 'Remember diversification?',
          body: "Spreading money over many companies, so one bad one can't sink you. Today: many countries.",
          scene: { archetype: 'spread', accent: 'green', explain: 'The 3-fund portfolio already had a fund of stocks from other countries. Today you see why, and what changes.' },
        },
        {
          kind: 'term',
          // Step 1's term ("disproportionately invest in their own country's stocks, often far exceeding that
          // country's share of global market cap"), without "market cap".
          term: 'Home bias',
          plain: "Keeping almost all your stock money in your own country, more than its slice of the world's stock value.",
          scene: { archetype: 'concentrate', accent: 'green', explain: "Example: someone in the US with every dollar in US stocks. The US is big, but it's still one country." },
        },
        {
          kind: 'chart',
          title: "Where the world's stock value sits",
          visual: {
            type: 'bars',
            title: "Where the world's stock value sits",
            items: [
              { label: 'US', value: 60, displayValue: 'About 60%', sprite: 'stock-ticker', explain: "One country holds about 60% of the world's stock value. That's big, and it's still a bet on one place." },
              { label: 'Other developed', value: 25, displayValue: 'About 25%', sprite: 'bank', explain: 'Japan, Germany, the UK, Canada and other countries with big, steady economies.' },
              { label: 'Emerging', value: 15, displayValue: 'About 15%', sprite: 'seedling', explain: 'Faster-growing countries like India, Brazil and Mexico. Their stocks swing more.' },
            ],
            footer: "About 40% of the world's stock value is outside the US.",
            sentiment: 'positive',
          },
        },
        {
          kind: 'idea',
          // Step 1's comparison chart and its explains (growth rates; "emerging markets fell more than 50% in
          // 2008"), as IF2's tradeoff ("What can grow more can also drop more").
          title: 'Risk and reward, country by country',
          body: 'Developed: big, steady economies. Emerging: growing faster, but their stocks swing more.',
          scene: { archetype: 'tradeoff', accent: 'green', explain: 'An economy is everything a country makes and sells. Emerging ones grow about 4 to 8% a year, developed about 1 to 3%. Emerging stocks fell more than half in 2008.' },
        },
        {
          kind: 'term',
          // Step 3's term ("political instability, government policy changes, or economic crises in a specific
          // country"), and step 1's frontier explain ("a government there can change the rules on foreign owners
          // overnight").
          term: 'Country risk',
          plain: 'The risk that trouble in one country, like a new law, unrest or a crisis, hurts your investments there.',
          scene: { archetype: 'rulebook', accent: 'green', explain: 'Example: a government changes the rules for outside owners overnight. This worry is bigger in emerging countries.' },
        },
      ],
    },

    /*
     * Deck 2, "Global rotation". Derived, it was: the idea "No single country's stock market wins every
     * decade", a Country Risk term in jargon, and two beats ("No single country has been the top-performing
     * stock market for more than 2 consecutive decades since 1900"; emerging GDP "3-4x faster ... a massive
     * consumer class of 2+ billion people"). Nothing taught currency risk, how a mix's return adds up, or the
     * decade the practice asks about, and nothing tied the idea to IF14's taking turns.
     * Now: card 1 recalls IF14 (growth and value take turns) and extends it to countries; the timeline is the
     * hook's Japan story, 2000 to 2009 by direction only, and quiz 6's "the US after 2010"; a worked mix
     * example (not the one the practice asks); currency risk in plain words; and a worked currency example,
     * both directions, before the scenario and slider ask them.
     */
    'investing-fundamentals:15:3:846acffa': {
      type: 'mobileDeck',
      sourceType: 'interactiveGraph',
      label: 'Global rotation',
      title: 'Countries take turns',
      cards: [
        {
          kind: 'idea',
          // IF14's style rotation ("The lead keeps switching, and nobody knows ahead of time when") and this
          // step's own first line ("No single country's stock market wins every decade").
          title: 'Countries take turns leading',
          body: 'Like growth and value stocks, countries take turns. No country wins every decade.',
          scene: { archetype: 'cycle', accent: 'green', explain: 'Leading means doing better than the others over that stretch of time. Nobody knows ahead of time who leads next.' },
        },
        {
          kind: 'interactive',
          spec: {
            kind: 'timeline',
            prompt: 'Tap through who led',
            moments: [
              // The hook's fact, which the shortener cut: "Japanese stocks beat U.S. stocks for the entire 1970s and 1980s."
              { label: '1970s and 1980s: Japanese stocks beat US stocks.', detail: '', sprite: 'growth' },
              // The hook's Japan slice: "In 1989 it was 45%, a bigger slice than the U.S. had."
              { label: "1989: Japan's stock market was the biggest in the world.", detail: '', sprite: 'crowd' },
              // The hook ("took 34 years to climb back to its 1989 high") and c0 ("didn't recover until February 2024").
              { label: 'Then it took 34 years, until 2024, to get back to its 1989 high.', detail: '', sprite: 'patience' },
              // Direction only, no figure. With dividends the S&P 500 lost about 9% over 2000 to 2009 (its yearly
              // total returns multiply out to about 0.91), so the authored "about 9%" had lost its minus sign, and
              // fixes/if5.ts removes IF5's "nearly 0%", so no lesson on the phone states a decade figure. MSCI
              // EAFE and ACWI ex-US both ended the decade higher.
              { label: '2000 to 2009: US stocks ended lower. Stocks from other countries, together, ended higher.', detail: '', sprite: 'scale' },
              // Quiz 6's explanation: "no one predicted the U.S. would dominate 2010-2024".
              { label: 'After 2010: US stocks led again.', detail: '', sprite: 'swing' },
            ],
          },
        },
        {
          kind: 'idea',
          // Arithmetic, labelled Example: half at 0% stays $50, half at 30% is $65, $115 from $100. The slider
          // and quiz use other weights, so this card teaches the method without handing over an answer.
          title: 'A mix counts each part by its share',
          body: 'Example: $50 made 0%, and $50 made 30% to become $65. Together, $100 became $115: 15%.',
          scene: { archetype: 'split', accent: 'green', explain: 'Each part grows on its own. Add the parts back up to see what the whole mix made.' },
        },
        {
          kind: 'term',
          // The vocab's term ("exchange rate fluctuations between your home currency and foreign currencies
          // will affect the dollar value"), with the exchange rate said plainly.
          term: 'Currency risk',
          plain: "Stocks abroad are priced in their country's money. If it buys fewer dollars, they're worth fewer dollars.",
          scene: { archetype: 'swing', accent: 'green', explain: "A currency is a country's money: euros in much of Europe, yen in Japan. How many dollars each one buys keeps changing." },
        },
        {
          kind: 'idea',
          // Arithmetic, labelled Example: 10% fewer dollars per euro takes $10 off $100 (or adds $10 the other way).
          title: 'It can hurt or help',
          body: 'Example: if a euro buys 10% fewer dollars, $100 of euro stocks is $90. 10% more: $110.',
          // The second sentence is what the practice sort leans on: a developed fund abroad swings more than a US
          // one for a US owner because currency adds to its swings.
          scene: { archetype: 'gap', accent: 'green', explain: "The stocks did not change in euros, only the dollars each euro buys. For someone in the US, that's one more thing that can swing a fund abroad." },
        },
      ],
    },
  },

  questions: {
    /*
     * The hook. The shortener kept "U.S. stocks are only 60% of world market cap. International
     * diversification is essential." ("market cap" never defined; the second sentence is a verdict, not a
     * fact) and dropped the Japan sentence that is the lesson's point. The outcome called home-only investing
     * "one of the biggest mistakes investors make" and named "emerging market funds", which nothing teaches.
     * The pie's title said "market cap" and its tap lines "the Nikkei", "listed company value" and "state
     * owned", none of them taught. Now the fact is plain and keeps Japan, the outcome promises only what the
     * lesson teaches, and the pie is the author's (same slices, same claims) with those words said plainly.
     */
    'investing-fundamentals:15:0': {
      fingerprint: 'f4109af2',
      why: 'D: the opener used undefined "market cap", lost its Japan payoff to the shortener, and promised untaught funds; now plain, with Japan kept.',
      patch: {
        fact: "The US is about 60% of the world's stock value. In 1989, Japan's slice was bigger than America's.",
        outcome: "By the end, you'll know why people own stocks from other countries, their new risks, and how to buy them.",
        visual: {
          type: 'pie',
          // Was "Global market cap, $110 trillion": "market cap" is never defined in the course.
          title: "World stock value, $110 trillion",
          segments: [
            { label: 'United States', percent: 60, color: '#3B82F6', explain: 'Six of every ten dollars of stock value on Earth sit inside one country. That is why a U.S.-only portfolio feels normal, and it is still a bet on one place.' },
            { label: 'Japan', percent: 6, color: '#10B981', explain: 'Japan is 6% now. In 1989 it was 45%, a bigger slice than the U.S. had. Its stock market then took 34 years to climb back to its 1989 high.' },
            { label: 'UK', percent: 4, color: '#F59E0B', explain: 'The UK is 4%, about one fifteenth of the U.S. slice, and it still holds some of the oldest companies on any stock market.' },
            { label: 'China', percent: 3, color: '#EF4444', explain: 'China is the second largest economy on Earth yet only 3% of this pie, because much of it is owned by the government and never sold to outside investors.' },
            { label: 'Canada', percent: 3, color: '#A451E6', explain: "Canada matches China at 3% with about 3% of China's population. This chart measures the value of companies' stock, not how big a country is." },
            { label: 'France', percent: 3, color: '#94A3B8', explain: 'That 3% holds LVMH, Hermes and TotalEnergies, brands you touch most weeks and almost certainly do not own a share of.' },
            { label: 'Rest of World', percent: 21, color: '#64748B', explain: 'Everything else adds to a fifth of world stock value. Skip it and you skip more than Japan, the UK, China, Canada and France combined.' },
          ],
          centerLabel: '$110T',
          // Was "Investing only in U.S. ignores 40% of the world opportunity": ungrammatical, vague and a push.
          footer: "Owning only US stocks leaves out about 40% of the world's stock value.",
          sentiment: 'positive',
        },
      },
    },

    /*
     * Screen 3, the check after deck 1. It asked currency math (12% in euros, the euro down 7%) before currency
     * risk or exchange rates were taught (A, E), and the right option was the only long one (D). That idea now
     * lives in deck 2 and the slider; this check applies deck 1's home bias to a new country, with Canada's 3%
     * from the hook's pie, so it is answered by understanding, not by matching a phrase.
     */
    'investing-fundamentals:15:2': {
      fingerprint: '7b46f5de',
      why: 'A, D, E: currency math was asked before currency was taught, and the right option was the only long one; now it applies home bias to a new country.',
      patch: {
        question: "Kai lives in Canada and owns only Canadian stocks. Canada is about 3% of the world's stock value. About how much of it does Kai leave out?",
        options: ['About 97%', 'About 3%', 'About 60%', 'None of it'],
        correct: 0,
        explanationCorrect: "Yes. Canada is about 3%, so owning only Canada leaves out the other 97%. That's home bias, and in a small country it leaves out even more.",
        explanationWrong: "Canada is about 3% of the world's stock value, so owning only Canada leaves out the other 97%. That's home bias.",
        explainWhenRight: true,
      },
    },

    /*
     * The vocab. Each question was "Which term means: <the definition shown seconds earlier>" (B); the
     * definitions were jargon ("GDP", "exchange rate fluctuations", "disproportionately", "a certificate issued
     * by a U.S. bank"); the examples gave figures no step sources (US investors "~80% domestic", 2022's "8
     * percentage points") and a fee that has changed (VXUS "0.07%"); and the sentences read as advice ("she
     * allocated 30% ... and immediately benefited"). Now plain definitions, the International ETF built on
     * IF6's ETF, and an `ask` situation for every term. With 6 terms VocabConversation asks indices
     * [5, 2, 1, 4]: International ETF, Emerging, Developed, ADR; home bias and currency risk are asked in the
     * practice instead.
     */
    'investing-fundamentals:15:4': {
      fingerprint: 'bd273d92',
      why: 'A, B: the quiz echoed each definition and leaned on undefined GDP; now plain definitions and situation questions for every term.',
      patch: {
        terms: [
          {
            term: 'Home Bias',
            definition: "Keeping almost all your stock money in your own country, far more than its share of the world's stock value.",
            example: "Example: someone in the US with every dollar in US stocks. The US is about 60% of the world's stock value.",
            sentence: 'It makes your money a bet on one country.',
            ask: "Which word fits? Nora lives in Australia, a small slice of the world's stock value, and owns only Australian stocks.",
          },
          {
            term: 'Developed Markets',
            definition: 'Countries with big, steady economies and well-run stock markets, like the US, Japan, Germany and Canada.',
            example: 'Their economies tend to grow about 1 to 3% a year.',
            sentence: 'Steadier, but slower growing.',
            ask: 'Which word fits? Rich countries like France and the UK, whose economies grow slowly but steadily.',
          },
          {
            term: 'Emerging Markets',
            definition: 'Countries whose economies grow faster, like India, Brazil and Mexico. Their stocks tend to swing more.',
            example: 'Their economies tend to grow about 4 to 8% a year. Their stocks fell more than half in 2008.',
            sentence: 'Faster growth comes with bigger swings.',
            ask: "Which word fits? A country's economy grows about 6% a year, but its stocks can lose half their value in a bad year.",
          },
          {
            term: 'Currency Risk',
            definition: 'The risk that another country\'s money buys fewer dollars, so your stocks there are worth fewer dollars.',
            example: 'Example: a Japanese stock flat in yen is down 10% in dollars if each yen buys 10% fewer dollars.',
            sentence: 'It can help too: if that money buys more dollars, you gain.',
            ask: 'Which word fits? Your shares of a German company did not change in euros, but each euro now buys fewer dollars.',
          },
          {
            term: 'ADR (American Depositary Receipt)',
            definition: 'A stand-in for shares of one foreign company, bought and sold on a US stock exchange in dollars.',
            example: 'Toyota, a Japanese carmaker, trades in the US this way.',
            sentence: 'You buy it like any US stock, through a normal US account.',
            ask: 'Which word fits? You buy a piece of one Japanese company through your US account, paying in dollars.',
          },
          {
            term: 'International ETF',
            definition: 'An ETF (a fund you buy like a stock) holding companies from many countries outside the US.',
            example: 'Some hold thousands of companies from dozens of countries.',
            sentence: 'One purchase spreads your money across many countries.',
            ask: 'Which word fits? With one purchase, you own small pieces of thousands of companies in Europe and Asia.',
          },
        ],
      },
    },

    /*
     * Practice 1, compute. It re-asked IF5's lost-decade lesson (C) with a wrong US figure (it said US stocks
     * made "about 9%" from 2000 to 2009; with dividends they lost about 9%), the right option ran 127
     * characters against 45, and its one explanation opened "Correct!" after wrong picks too (D). Now it is a
     * labelled Example (CONSTITUTION 3.1), with no real decade's figures, that goes one step past deck 2's
     * 50/50 mix: what a 70/30 mix made. Wrong options are the usual slips (all US, all abroad, the weights
     * swapped).
     */
    'investing-fundamentals:15:6': {
      fingerprint: 'a6d82e53',
      why: 'C, D: it repeated IF5 with a wrong US figure, the right option was the only long one, and "Correct!" showed on wrong answers; now it computes a labelled Example mix.',
      patch: {
        question: "Example: over 10 years, US stocks made 0% in total and stocks from other countries made 30%. Ana had 70% in the US and 30% abroad. About what did she make?",
        options: ['About 9%', 'About 0%', 'About 30%', 'About 21%'],
        correct: 0,
        explanation: "Out of each $100, Ana's $70 in US stocks stayed about $70, and her $30 abroad grew 30% to $39. That's $109, so about 9%.",
        explainWhenRight: true,
      },
    },

    /*
     * Practice 2, order. Each item carried its own risk label ("deep liquidity", "extreme volatility"), which
     * answered the sort (D), and frontier markets appeared only in the garbled chart (A). Now four bare
     * holdings: IF1 and IF2's insured savings (they move least), then deck 1 and 2's ideas (a US fund has no
     * currency risk; a developed fund abroad adds it, which deck 2's last card says in so many words; an
     * emerging fund swings most).
     */
    'investing-fundamentals:15:8': {
      fingerprint: '0ca281c9',
      why: 'A, D: each item named its own risk level, which answered the sort, and frontier markets were never taught; now four bare holdings to order.',
      patch: {
        prompt: 'For someone in the US, order these from smallest swings in value to biggest.',
        items: [
          'Savings in an insured bank account',
          'A fund of US companies',
          'A fund of companies in other developed countries',
          'A fund of companies in emerging countries',
        ],
      },
    },

    /*
     * Practice 3, apply. It rewarded buying more abroad when the dollar is strong ("Smart investors increase
     * international when the dollar is strong"), timing the market against IF8, offered "currency-hedged"
     * funds, never taught (A), and the right option ran 145 characters against 74 (D). It was also the
     * course's eighth "hold, don't sell" scenario (systemic 10). Now it applies deck 2's currency risk in the
     * direction the deck only mentions on tap (a currency that buys more dollars), with short equal labels.
     */
    'investing-fundamentals:15:9': {
      fingerprint: '083eff9b',
      why: 'A, D: it rewarded timing the dollar, offered untaught hedged funds and had a long right option; now it applies currency risk in a new direction.',
      patch: {
        situation: 'Example: your fund of Japanese companies rose 10% in yen this year. Each yen now buys more dollars than before. In dollars, how did you do?',
        choices: [
          {
            label: 'Better than 10%',
            outcome: 'Right. Your shares grew 10% in yen, and each yen is now worth more dollars, so your dollar gain is bigger than 10%. Currency risk can help, too.',
            correct: true,
          },
          {
            label: 'Exactly 10%',
            outcome: 'The 10% is in yen. Each yen now buys more dollars, so in dollars your gain is bigger than 10%.',
            correct: false,
          },
          {
            label: 'Worse than 10%',
            outcome: 'That happens when each yen buys fewer dollars. Here each yen buys more, so in dollars your gain is bigger than 10%.',
            correct: false,
          },
        ],
      },
    },

    /*
     * Practice 4, compute. It asked "the recommended percentage" to put abroad (advice, CONSTITUTION 3.3), a
     * number the course states three different ways (D). Now it works out a gain and a currency loss together,
     * one step past deck 2's flat example. Exact answer 8% ($120 less 10% is $108); the 15% band (3.5 to 12.5)
     * also passes the rough "20 minus 10", and rejects 20 (currency ignored) and 30 (added).
     */
    'investing-fundamentals:15:10': {
      fingerprint: 'ffb03da2',
      why: 'D: it asked a "recommended" share to invest abroad, which is advice; now it computes a gain and a currency loss together, as deck 2 taught.',
      patch: {
        question: 'Example: you put $100 into a fund of European companies. It grew 20% in euros, but each euro now buys 10% fewer dollars. About what % did you make in dollars?',
        min: 0,
        max: 30,
        correct: 8,
        unit: '%',
        explanation: 'If a euro still bought the same dollars, your $100 would now be $120. But each euro buys 10% fewer dollars: 10% of $120 is $12, so you have $108, about 8%.',
      },
    },

    /*
     * Practice 5, recall. VWO and HEFA (currency-hedged) are never taught (A), and the pairs leaned on tickers
     * and fund sizes no screen shows (VXUS "49 countries"). Now the lesson's five new ideas, each matched to a
     * situation rather than to its own definition. Country risk's example is a crisis, not a law change, so
     * challenge c1 (a law change, country risk against currency risk) does not repeat it a screen later.
     */
    'investing-fundamentals:15:12': {
      fingerprint: '089d5719',
      why: 'A: VWO and currency-hedged funds are never taught; now the five new ideas of this lesson, each matched to a situation.',
      patch: {
        title: 'Match each idea to an example of it',
        pairs: [
          ['Home bias', 'Owning only your own country'],
          ['International ETF', 'Many countries in one purchase'],
          ['ADR', 'One foreign company, paid in dollars'],
          ['Currency risk', 'Your euros buying fewer dollars'],
          ['Country risk', 'A crisis in one country hurts its stocks'],
        ],
      },
    },
  },

  challenge: {
    /*
     * c0 used "bear market" (taught in IF16) and the Nikkei 225 (never taught), and its right option ran 166
     * characters against 55 (D). Now the hook's facts in plain words, with options of equal length.
     */
    'investing-fundamentals:15:c0': {
      fingerprint: '264c3046',
      why: 'D, A: the right option was the only long one and the prompt used "bear market" (IF16) and the Nikkei; now plain, with equal options.',
      patch: {
        question: "In 1989, Japan's stock market was the biggest in the world. It then took 34 years to get back to its 1989 high. What does this show?",
        options: [
          'Even the biggest market can lag for decades',
          'Never put money into Japanese stocks',
          'Stocks from other countries are too risky',
          'The US market will also lag for 34 years',
        ],
        correct: 0,
        explanation: "No country is sure to keep leading. Japan was the biggest, then lagged for 34 years, so owning only one country is a bet on one place.",
      },
    },
    /*
     * c1 used "MSCI EAFE" (never taught) and a wrong US "~9%" for 2000 to 2009 (with dividends it was about
     * minus 9%), and its right option carried its own explanation (D). The mix math is now practice 1, so this tests country risk, which deck 1
     * teaches and nothing else asks, against currency risk so the two are told apart.
     */
    'investing-fundamentals:15:c1': {
      fingerprint: '496f8be2',
      why: 'D, A: it used MSCI EAFE and a wrong US figure for 2000 to 2009, and its right option was the long one; now it tells country risk from currency risk.',
      patch: {
        question: 'Example: a country suddenly changes its laws, and outside owners of its companies lose money, even though the companies did fine. Which risk is this?',
        options: ['Country risk', 'Currency risk', 'Home bias', 'Inflation'],
        correct: 0,
        explanation: "Trouble from one country's laws, leaders or crises is country risk. Currency risk is that country's money buying fewer dollars.",
      },
    },
    /*
     * c2 called a strong dollar a "BUYING opportunity" (timing the market, against IF8), quoted dollar cycles
     * "average 7-10 years" (no step sources it), repeated screen 8, and its right option ran 202 characters
     * against 59 (C, D). Now it tests deck 1's developed vs emerging as IF2's risk and reward. Each wrong
     * option contradicts a card (deck 1's country risk "is bigger in emerging countries"; deck 2's currency
     * risk), so none can be ruled out as absurd and the answer is not a copy of one phrase.
     */
    'investing-fundamentals:15:c2': {
      fingerprint: 'c4202b3d',
      why: 'C, D: it rewarded timing the dollar, repeated screen 8 and had a long right option; now it tests why faster-growing countries are not a sure win.',
      patch: {
        question: "Emerging countries' economies grow faster than developed ones. Why aren't their stocks a sure win?",
        options: [
          'Their stocks swing more and can drop hard',
          'Country risk is lower there than in the US',
          'Faster growth always means lower returns',
          'Currency risk does not touch their stocks',
        ],
        correct: 0,
        explanation: 'Faster growth comes with bigger swings, the same risk and reward tradeoff as before. Emerging stocks fell more than half in 2008.',
      },
    },
    /*
     * c3 argued about US multinationals' overseas revenue, which no screen teaches (A), and its right option
     * ran 211 characters against 96 (D). Now it asks what an ADR does and does not spread, building on IF5:
     * one company is still one company, wherever it is.
     */
    'investing-fundamentals:15:c3': {
      fingerprint: 'd5c8cdc1',
      why: 'A, D: US multinationals are never taught and the right option was the only long one; now it tests that an ADR is still one company.',
      patch: {
        question: "Lena buys an ADR of one Japanese carmaker. Has she spread her money across Japan's stock market?",
        options: [
          "No, it's still just one company",
          'Yes, an ADR holds all of Japan',
          'Yes, any foreign stock spreads it out',
          'No, ADRs only hold US companies',
        ],
        correct: 0,
        explanation: 'An ADR is one foreign company, bought in dollars. Owning many companies across many countries in one purchase is what an international ETF does.',
      },
    },
    /*
     * c4 (warmup recall only) asked "the recommended international stock allocation" and cited unnamed
     * "Vanguard, Morningstar, and academic studies" for 25 to 35% (advice, 3.3; C with screen 9), and its
     * right option ran 150 characters against 45 (D). Now a self-contained home bias situation, with the UK's
     * 4% from the hook's pie, so a later warmup can ask it out of context.
     */
    'investing-fundamentals:15:c4': {
      fingerprint: 'd9d71ef3',
      why: 'C, D: it asked a "recommended" share abroad, which is advice, repeated screen 9 and had a long right option; now a self-contained home bias situation.',
      patch: {
        question: 'Omar lives in the UK, about 4% of the world\'s stock value, and owns only UK stocks. What is this called?',
        options: ['Home bias', 'Diversification', 'Currency risk', 'Compound growth'],
        correct: 0,
        explanation: "Keeping almost all your stock money in your own country is home bias. Owning only the UK leaves out about 96% of the world's stock value.",
      },
    },
  },
};

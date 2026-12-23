/**
 * What Atlas asks on a voxel card, written for a phone.
 *
 * The website's `idea` lines run to 250 characters, which is six lines beside a picture that has to
 * fit above a thumb. Each ask here says what to do and what to find, in at most ASK_MAX characters
 * (scripts/voxel-scene-pin.mjs). Everything else a piece says, its reasons, nudges and endings, is the
 * website's own words.
 *
 * `example` marks a piece whose dollar amounts or rates are made up, so the card says so
 * (CONSTITUTION 3.1).
 */
export const ASK_MAX = 96;

export const VOXEL_ASKS: Record<string, { ask: string; example?: true }> = {
  'net-worth': { ask: 'Drag each of Maya’s things to a side: does she own it, or owe it?', example: true },
  'budget-jars': { ask: 'Maya takes home $3,000. Fill the jars: 50% needs, 30% wants, 20% savings.', example: true },
  'fixed-vs-variable': { ask: 'Which of Maya’s costs stay the same every month? Drag each to its side.', example: true },
  'emergency-or-not': { ask: 'Should the emergency fund pay for this, or could Maya see it coming?' },
  'checking-vs-savings': { ask: 'Is this money to spend soon, or money to keep? Drag it to its account.' },
  'paycheck-deductions': { ask: 'Maya earns $4,000 before anything comes out. Where does each piece go?', example: true },
  'good-vs-bad-debt': { ask: 'Could this loan build your future, or does it only cost you?' },
  'credit-habits': { ask: 'Switch Maya’s habits on and off until her score reaches the green.' },
  'insurance-match': { ask: 'Which insurance helps pay for each problem? Drag it there.' },
  'scam-or-legit': { ask: 'Red flag, or does it look legit? A good deal can explain itself.', example: true },
  'egg-baskets': { ask: 'All $6,000 sits in stocks. Move it until no basket holds more than half.', example: true },
  'risk-ladder': { ask: 'How much could each one swing in value? Drag it to its step.' },
  'gains-or-loses-value': { ask: 'Find the year Maya’s $30,000 car is worth less than half of that.', example: true },
  'earned-or-passive': { ask: 'Maya works 9 to 5 and rents out a room. Find when money comes in while she sleeps.', example: true },
  'needs-or-wants': { ask: 'Is this something Sid needs, or something he wants?' },
  'money-leaks': { ask: 'These charges hit Sid’s card every month. Shut the ones he does not use.', example: true },
  'credit-use': { ask: 'Sid owes $900 on a card with a $1,000 limit. Get him under the 30% line.', example: true },
  'debt-payoff': { ask: 'Sid owes $500 at 24% a year. Find a payment that clears it within a year.', example: true },
  deductible: { ask: 'Sid pays the first $1,000 of a repair. Find the bill where the insurer pays $2,000.', example: true },
  'lock-it-down': { ask: 'Deon’s accounts are easy to break into. Switch habits until the raccoon gives up.' },
  'employer-match': { ask: 'His job adds 50 cents per dollar, up to 6% of pay. Find the least that gets it all.', example: true },
  'owner-or-lender': { ask: 'Sid buys a piece of the shop. Sriyan lends it money. Who gets what?' },
  'supply-demand': { ask: 'Find the price where every shirt Deon prints finds a buyer.', example: true },
};

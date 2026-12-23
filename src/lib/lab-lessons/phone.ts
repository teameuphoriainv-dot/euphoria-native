/**
 * A lab lesson's longer asks, said again for a phone.
 *
 * The website has room for three lines beside a picture. Here the ask sits above one that has to fit
 * over a thumb (ASK_MAX), so where the website's line also teaches something, the teaching gets a card
 * of its own first (`lead`). Keyed `lesson:screen`, both as the website numbers them. The facts and
 * numbers are the website's. scripts/lab-lesson-pin.mjs fails when a key matches nothing.
 */
export interface PhoneAsk {
  lead?: { title: string; body: string };
  ask?: string;
  done?: string;
}

export const PHONE_ASKS: Record<string, PhoneAsk> = {
  '2:6': {
    lead: { title: 'Pay yourself first', body: 'Most people save whatever is left at the end of the month. Try it the other way.' },
    ask: 'Cut a 20% slice for savings first, before anything else.',
    done: 'With savings cut first, the wants slice shrinks to fit. An automatic transfer on payday does it for you.',
  },
  '3:4': { ask: 'Drag each cost: fixed if it is the same every month, variable if it changes.' },
  '4:1': { ask: 'Her card charges 24% a year. Slide to 24 months to see what the repair costs her.' },
  '4:3': {
    lead: { title: 'An emergency fund', body: 'It is money saved only for surprises, like a car repair or a doctor’s bill.' },
    ask: 'Save $50 a week. Fill the piggy bank to a $1,000 starter fund.',
    done: 'At $50 a week, $1,000 takes 20 weeks. That covers most surprises.',
  },
  '4:5': { ask: 'Rent, food and gas cost Maya $2,500 a month. Fill her vault to the 3 month goal.' },
  '7:1': {
    lead: { title: 'What most people picture', body: 'A tax machine that takes the same share of every dollar.' },
    ask: 'Set the machine to 20%.',
    done: 'It takes 20 cents from every dollar. Real taxes don’t work like that. Next, see how they do.',
  },
  '9:4': { ask: 'Maya moves $50 over every week. Fill the piggy bank to the $600 her trip costs.' },
  '10:1': {
    lead: { title: 'A shortcut: 72', body: 'Divide 72 by the yearly growth. That is about how many years money takes to double.' },
    ask: 'Find the growth that doubles money in 9 years.',
  },
  '10:4': { lead: { title: 'Wealth isn’t your paycheck', body: 'It is what you own minus what you owe. That number is called net worth.' } },
  '15:3': { done: 'Up close it looks like chaos. Over decades, the US market has climbed through every crash so far.' },
  '17:3': { ask: 'Deon sells shirts on the side. Drag his price until every shirt finds a buyer.' },
  '17:6': { ask: 'Say Deon invests some of his side income. Let that tree grow for 20 years.' },
  '20:1': { ask: 'Say prices rise 3% a year. 72 ÷ 3 is the years they take to double. Slide to that year.' },
  '20:5': { ask: 'Money has to outgrow prices to stay ahead. Find the growth that doubles it in 12 years.' },
};

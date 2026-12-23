/**
 * Work it out: the learner types the number themselves (a lab lesson's "numeric" screen). A wrong try
 * earns the next hint, and after the last one the worked answer.
 */
export interface AnswerSpec {
  kind: 'answer';
  prompt: string;
  /** What the sum needs, when the website shows it as a picture. */
  note?: string;
  unit: '$' | '%';
  answer: number;
  /** How far off still counts as right. */
  tolerance: number;
  hints: string[];
  solution: string[];
}

/** Read by card-deck.tsx: Atlas asks, so the lesson's floating one steps aside. */
export const ANSWER_DRAWS_ATLAS = true;
/** Long enough for every answer in the lessons, short enough to stay on one line. */
export const MAX_DIGITS = 9;

export const textOf = (s: AnswerSpec): string[] => [s.prompt, ...(s.note ? [s.note] : []), ...s.hints, ...s.solution];

/** What is typed after a key: digits and one point, no run of zeros in front. */
export function typed(before: string, key: string): string {
  if (key === 'back') return before.slice(0, -1);
  if (key === '.') return before.includes('.') || before.length >= MAX_DIGITS ? before : `${before || '0'}.`;
  if (before.replace('.', '').length >= MAX_DIGITS) return before;
  return before === '0' ? key : before + key;
}

export const isRight = (s: AnswerSpec, text: string) => text !== '' && text !== '.' && Math.abs(Number(text) - s.answer) <= s.tolerance + 1e-9;

/** '14400' as '$14,400', keeping a point that was only just typed. */
export function shown(text: string, unit: AnswerSpec['unit']): string {
  const [whole, part] = text.split('.');
  const n = `${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${part === undefined ? '' : `.${part}`}`;
  return unit === '$' ? `$${n}` : `${n}%`;
}

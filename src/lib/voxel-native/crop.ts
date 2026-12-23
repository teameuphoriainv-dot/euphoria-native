/**
 * The blank rows around each scene, in its own art pixels, so a card can fit the picture to its header.
 *
 * The scenes leave a band clear for the website's labels, which are smaller against the picture than
 * a phone's. Without this the $6,000 over the stock basket was printed on the plant, and on an iPhone
 * SE the empty rows pushed the two answer buttons under Continue.
 *
 *   top     rows with nothing in them above the art, once whatever is arriving has landed
 *   under   the same, but only where a side's name is written (Atlas's scales stand between two)
 *   bottom  rows with nothing in them below it
 *
 * Measured, not chosen: scripts/voxel-scene-pin.mjs draws every state and fails on a number that is
 * off, printing the right one.
 */
export type Blank = { top: number; under: number; bottom: number };

export const BLANK: Record<string, Blank> = {
  'net-worth': { top: 29, under: 57, bottom: 17 },
  'budget-jars': { top: 60, under: 60, bottom: 44 },
  'fixed-vs-variable': { top: 53, under: 53, bottom: 24 },
  'emergency-or-not': { top: 64, under: 64, bottom: 34 },
  'checking-vs-savings': { top: 62, under: 62, bottom: 30 },
  'paycheck-deductions': { top: 43, under: 43, bottom: 25 },
  'good-vs-bad-debt': { top: 55, under: 55, bottom: 26 },
  'credit-habits': { top: 16, under: 16, bottom: 26 },
  'insurance-match': { top: 51, under: 51, bottom: 29 },
  'scam-or-legit': { top: 39, under: 39, bottom: 18 },
  'egg-baskets': { top: 41, under: 41, bottom: 29 },
  'risk-ladder': { top: 72, under: 72, bottom: 36 },
  'needs-or-wants': { top: 27, under: 27, bottom: 17 },
  'money-leaks': { top: 68, under: 68, bottom: 18 },
  'lock-it-down': { top: 18, under: 18, bottom: 22 },
  'owner-or-lender': { top: 69, under: 69, bottom: 25 },
};

/** Space left between a header and the art, and between the art and the card's edges. */
const AIR = 6;

/** The smallest a picture is drawn, as a share of the card's width: under this the props stop reading. */
const SMALLEST = 0.62;

/**
 * Where the picture goes under a header `head` points tall, in a box of at most `room` points.
 *
 * `scale` shrinks it to fit, centred, so a short phone keeps its answers on screen. `drop` is negative
 * when blank rows are cut off the top. Scenes not listed above are never cut.
 */
export function fitPicture(id: string, size: [number, number], width: number, head: number, room = Infinity): { drop: number; left: number; height: number; scale: number } {
  const full = (width * size[1]) / size[0];
  const blank = BLANK[id];
  if (!blank) {
    const scale = Math.min(1, Math.max(SMALLEST, (room - head) / full));
    return { drop: head, left: (width * (1 - scale)) / 2, height: head + full * scale, scale };
  }
  const pt = width / size[0];
  const art = full - (blank.under + blank.bottom) * pt;
  const scale = Math.min(1, Math.max(SMALLEST, (room - head - AIR * 2) / art));
  const drop = Math.max(head + AIR - blank.under * pt * scale, AIR - blank.top * pt * scale);
  const height = drop + full * scale - Math.max(0, blank.bottom * pt * scale - AIR);
  return { drop, left: (width * (1 - scale)) / 2, height, scale };
}

/**
 * The cast and props of BS1's story ("The shop next door"), drawn in the story style IF4 set: keys from
 * STORY_PALETTE, light from the left, outlines in the deep steps (never K on the dark canvas; K is a
 * pupil or a dark inside). bs1-places.ts draws the places and bs1-story.ts composes both.
 *
 * THE CAST is the shared one (./cast): Sriyan on the left facing right (the careful one, with his
 * notebook), Sid on the right facing left (the bold one, with a hunch), Deon drawn INTO the shop and the
 * back room behind his counter, pixel Atlas only on the story and toggle cards. Two shoppers are new
 * here: the IF kit investor's body (the 14x21 every walker in these stories shares) with a cap, an arm
 * at the side and other colours, so they read as townsfolk, not as anyone in the cast.
 *
 * THE COURSE'S COLOURS carry meaning, as in the Business Strategy kit: the house (Moon Tees) is orchid
 * and gold, the rival shop is red. On the planning board every push on the shop is a pinned card with a
 * chalk arrow pointing in at Moon Tees' crescent.
 *
 * GEOMETRY THE LESSON DATA RELIES ON (bs1.ts plays it; story-motion-pin checks it):
 *   sriyan, sid  the shared cast's: a held thing rests just outside a hand, Sriyan's at (21, 33).
 *   shoppers     14x21 facing right, ink columns 2..10; their walk keeps the body and swaps two leg poses.
 *   cards        13x12: a 12x11 parchment card and its 1px shadow on the cork.
 *
 * NUMBERS ON ART: none. Every price is a crisp label on the card or words in the caption.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { ifFlip, ifInvestor } from '../scenes/if-kit';
import { glint as if1Glint, recolour, spr } from './if1-props';
import { TEAM_TEE } from './bs1-places';

/* ── the cast: shared by every story (./cast) ──────────────────────────────────────────────────── */

export { atlas, deon, sid, sidWalk, sriyan, sriyanWalk } from './cast';

/* ── two shoppers ──────────────────────────────────────────────────────────────────────────────── */

/** The investor's head and cap (rows 0..9), with the arm down at the side instead of held out. */
const SHOPPER_TOP = [
  ...ifInvestor.rows.slice(0, 10),
  '...qPPPPp.....',
  '..qPPPPPpp....',
  '..qPPPPPpPp...',
  '..qPPPPPpPp...',
  '..qPPPPPpPp...',
  '..qPPPPPpCU...',
  '..EppppppE....',
];
const SHOPPER_LEGS = ['...bBbbbb.....', '...bBb.bbb....', '...bBb..bb....', '..aAAA.aAAA...'];
const SHOPPER_STRIDE = ['...bBbbbb.....', '..bBb..bbb....', '.bBb....bbb...', 'aAAA.....aAAA.'];
const SHOPPER_PASS = ['...bBbbbb.....', '....bBbbb.....', '....bBbb......', '...aAAAAa.....'];
const shopperBody = spr('bs1s-shopper-body', [...SHOPPER_TOP, ...SHOPPER_LEGS]);
const shopperBodyWalk = spr('bs1s-shopper-body-walk', [...SHOPPER_TOP, ...SHOPPER_STRIDE], {
  frames: [[...SHOPPER_TOP, ...SHOPPER_STRIDE], [...SHOPPER_TOP, ...SHOPPER_PASS]],
  frameMs: 150,
});
/** A gold cap, the deep skin tone, a green hoodie, jeans. */
const SHOPPER_A = { '4': 'y', '3': 'G', '2': 'g', C: 'J', U: 'z', q: 'm', P: 'N', p: 'n', E: 'n' } as const;
/** A teal cap, the light skin tone and fair hair, a pink hoodie, grey trousers. */
const SHOPPER_B = { '4': 'T', '3': 'T', '2': 't', C: 'S', U: 'M', H: 'o', q: 'F', P: 'F', p: 'f', E: 'I', b: 'D', B: 'X' } as const;
export const shopperA = recolour(shopperBody, 'bs1s-shopper-a', SHOPPER_A);
export const shopperAWalk = recolour(shopperBodyWalk, 'bs1s-shopper-a-walk', SHOPPER_A);
export const shopperB = recolour(shopperBody, 'bs1s-shopper-b', SHOPPER_B);
export const shopperBWalk = recolour(shopperBodyWalk, 'bs1s-shopper-b-walk', SHOPPER_B);
/** A club's coach at Moon Tees' counter: the first shopper turned to face left (a question scene only). */
export const coach = ifFlip(recolour(shopperBody, 'bs1s-coach-r', { ...SHOPPER_A, q: 'B', P: 'b', p: 'u', E: 'u' }), 'bs1s-coach');
export const coachWalk = ifFlip(recolour(shopperBodyWalk, 'bs1s-coach-walk-r', { ...SHOPPER_A, q: 'B', P: 'b', p: 'u', E: 'u' }), 'bs1s-coach-walk');

/* ── what the friends hold ─────────────────────────────────────────────────────────────────────── */

/** Sriyan's notebook, 5x5: teal covers, a page of his notes. He writes things down. */
export const notebook = spr('bs1s-notebook', ['TTTTt', 'twwwx', 'tDDwx', 'twDDx', 'ttttt']);

/* ── shirts ────────────────────────────────────────────────────────────────────────────────────── */

/** One custom team shirt, 8x7: the house colours, as the plan makes them. */
export const teeTeam = spr('bs1s-tee-team', TEAM_TEE);
/** A stack of folded plain white tees on the table, 8x6. */
export const pilePlain = spr('bs1s-pile-plain', ['wwwwwwwx', 'xxxxxxxX', 'wwwwwwwx', 'xxxxxxxX', 'wwwwwwwx', 'XXXXXXXD']);
/** The same stack when Moon Tees stops selling plain tees: only its corners, in grey. */
export const pileGhost = spr('bs1s-pile-ghost', ['XX....XX', 'X......X', '........', '........', 'X......X', 'XX....XX']);
/** A stack of folded team shirts, 8x6: orchid folds with a gold band. */
export const pileTeam = spr('bs1s-pile-team', ['qqqqqqqP', 'PPPPPPPp', 'qqqyGqqP', 'GGGGGGGg', 'qqqqqqqP', 'EEEEEEEp']);

/** Two binders of saved team designs standing on the counter, 9x8: orchid and teal, gold labels. */
export const binders = spr('bs1s-binders', [
  'qqqqE.TTt',
  'qyGqE.TTt',
  'qGgqETyGt',
  'qqqqETGgt',
  'qDDqETTTt',
  'qqqqETDDt',
  'qqqqETTTt',
  'EEEEEtttt',
]);

/**
 * The big shop's new sign when it starts making custom shirts too, 10x9: its red board, and on it
 * Moon Tees' kind of team shirt (TEAM_TEE's shape and colours, without the crescent: it copies the idea,
 * not the logo). The first draft's 5px shirt read as an orchid blob on the door at 4x (check 2026-10-28).
 */
export const signCustom = spr('bs1s-sign-custom', [
  '1111111111',
  ...TEAM_TEE.map((row, y) => `1${[...row].map((c) => (c === '.' ? (y < 2 ? 'R' : 'r') : c === 'y' || (c === 'G' && y < 5) ? 'q' : c)).join('')}1`),
  '1111111111',
]);

/** A one-shot glint (IF1's: an empty still, so it leaves nothing behind). */
export const glint: PixelSprite = { ...if1Glint, id: 'bs1s-glint', name: 'bs1s-glint' };

/* ── cards pinned on the planning board ────────────────────────────────────────────────────────── */

/**
 * A card: 12x11 parchment with a red pin at the top, an 8x7 picture on it at (2, 2), and a 1px shadow
 * on the cork to its right and under it. `.` in a picture lets the paper show through.
 */
function card(id: string, picture: readonly string[]): PixelSprite {
  const rows = Array.from({ length: 12 }, (_, y) =>
    Array.from({ length: 13 }, (_, x) => {
      if (x === 12 || y === 11) return x === 0 || y === 0 ? '.' : 'e';
      if (y === 0 && x === 5) return 'R';
      if (y === 1 && x === 5) return 'r';
      const p = picture[y - 2]?.[x - 2];
      if (p && p !== '.' && x >= 2 && x < 10) return p;
      return x === 11 || y === 10 ? 'G' : 'y';
    }).join(''),
  );
  return spr(id, rows);
}

/**
 * Sid's hunch: a gold price tag (pointed top, a hole) and an orange down arrow (charge less). The arrow
 * is IF1's 5x6 block arrow (a 3px stem, a 5-3-1 head, if1-props arrowDown), its widest row in front of
 * the tag's edge: the first draft's 2px stem under a 4-2 head read as a dagger or a "!" at 4x (check
 * 2026-10-28). Orange '3' shaded '2', not amber '4', which faded into the parchment.
 */
const TAG_DOWN = ['..O.332.', '.OkO332.', 'OGGO332.', 'OGG33332', 'OGGO332.', '.OO..3..', '........'];
export const cardCut = card('bs1s-card-cut', TAG_DOWN);
/** The same card crossed out in deep red once the cost is known: it cannot win that way. */
export const cardCutX = card('bs1s-card-cut-x', TAG_DOWN.map((row, y) => [...row].map((c, x) => (x === y + 1 || x === 7 - y ? '1' : c)).join('')));
/** The plan: a team shirt in the house colours. */
export const cardTeam = card('bs1s-card-team', ['qq.PP.qP', 'qqqqqqqP', '.qqyGqP.', '.qqyqqP.', '.qqqqqP.', '.GGGGGg.', '.EEEEEE.']);

/** The rival: a little shop with a red awning and a white window. */
export const cardRival = card('bs1s-card-rival', ['RrRrRrRr', '1r1r1r1r', 'DXXXXXXD', 'DwwwXwXD', 'DwwwXwXD', 'DwwwXGXD', 'DDDDDDDD']);
/**
 * New shops that could open: the rival card's shop (an awning, walls, a door) drawn as a dashed teal
 * outline, not there yet. The first draft's dotted square round a plus read as an "add" button.
 */
export const cardNew = card('bs1s-card-new', ['TtTtTtTt', 't.t.t.t.', 't......t', '........', 't...TT.t', '....TT..', 't.t.TT.t']);
/** Buyers: a shopping bag in orchid with its handles up. */
export const cardBuyers = card('bs1s-card-buyers', ['..E..E..', '.E....E.', 'PPPPPPPp', 'PqqqqqPp', 'PqyGqqPp', 'PqqqqqPp', 'EEEEEEEE']);
/** The supplier: a cardboard box of blank white tees. */
export const cardSupplier = card('bs1s-card-supplier', ['.wwx.wx.', 'AhhhhhhA', 'hhhhohha', 'hhhhohha', 'hhhhohha', 'hhhhohha', 'aaaaaaaa']);
/**
 * A substitute: a teal team cap seen from the side, its crown on the left, a gold team patch on the
 * front and the brim sticking out right. The first draft (a symmetric dome) read as a hill or a bell.
 */
export const cardSub = card('bs1s-card-sub', ['..yy....', '.TTTTt..', 'TTTTTTt.', 'TyGTTTt.', 'TTTTTTt.', 'tttttttT', '......tt']);

/* Chalk arrows on the cork, each pointing in at the crescent. White chalk with a grey edge reads on the warm cork. */
const ARROW_R = ['....w..', '....ww.', 'wwwwwww', '....wwx', '....wx.'];
export const arrowRight = spr('bs1s-arrow-r', ARROW_R);
export const arrowLeft = ifFlip(spr('bs1s-arrow-l-r', ARROW_R), 'bs1s-arrow-l');
const ARROW_DR = ['w.....', '.w....', '..w..w', '...w.w', '....ww', '..wwwx'];
export const arrowDownRight = spr('bs1s-arrow-dr', ARROW_DR);
export const arrowDownLeft = ifFlip(spr('bs1s-arrow-dl-r', ARROW_DR), 'bs1s-arrow-dl');
export const arrowUpRight = spr('bs1s-arrow-ur', [...ARROW_DR].reverse());

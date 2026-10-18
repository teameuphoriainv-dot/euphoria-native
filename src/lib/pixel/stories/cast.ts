/**
 * THE SHARED CAST of the Investing Fundamentals stories: Sid, Sriyan, Deon and pixel Atlas.
 *
 * OWNER DECISION (Sriyan, 2026-10-15): "Use our names Sid and Sriyan and Deon and make short stories
 * while including Atlas." They were drawn for IF4 ("Moon Tees needs a printer", the pilot) and live here
 * so every later story draws the same three people the same way: a learner who met Sriyan lending to
 * Moon Tees recognises him in the next story by his glasses and teal hoodie, which is half of what makes
 * the stories build on each other. Each story's own art imports them from './cast'.
 *
 * WHO THEY ARE, told apart at a glance by head shape, colour and side of the stage:
 *   Sriyan  short neat hair with a lit crown, thin dark glasses, a teal hoodie, dark trousers, brown
 *           shoes; the kit's medium skin tone. Faces right. In IF4 he is the LENDER (teal is the kit's
 *           bond colour), always on the left.
 *   Sid     a big round puff of curls (the tallest head), an orchid hoodie, grey trousers, white
 *           sneakers; the kit's light skin tone. Faces LEFT, drawn that way and lit from the left. In IF4
 *           he is the OWNER (orchid is the owned piece's colour in IF1), always on the right.
 *   Deon    front-facing, short hair, a white tee and an apron with the Moon Tees gold crescent; the
 *           deep tone. Drawn INTO a frame like IF1's keeper (he runs Moon Tees), so he is a figure, not
 *           an actor: story-motion-pin lists his zone so no character or label touches him.
 *   Atlas   the app's mascot in pixels, 12x12: lavender lobes with two big googly eyes; blink and hop
 *           frames. Only on story and toggle cards (they hide the floating Atlas: one mascot per
 *           screen), never in a question scene or a still.
 * Skin tones are the kit's three; no likeness of anyone is drawn or claimed.
 *
 * GEOMETRY other stories rely on (IF4 lesson-spec.md section 4):
 *   sriyan  14x21, ink columns 2..13, hand column 13 on rows 11 and 12 (a held thing rests at +14).
 *   sid     14x21, ink columns 0..11, hand column 0 on rows 11 and 12 (a 5-wide thing rests at -5).
 *   deon    14x15, hands on columns 0..1 and 12..13, rows 12..14.
 *   atlas   12x12, row 0 empty so the hop frame can rise a pixel.
 * Sprite ids keep their 'if4s-' prefix: they were born in IF4, and the ids key compile caches.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5).
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';

/* ── the friends ──────────────────────────────────────────────────────────────────────────────────── */

const SRIYAN_HEAD = [
  '..............',
  '....cccHH.....',
  '...cHHHHHHH...',
  '..cHHHHHHHH...',
  '..HHHHHHHHHH..',
  '..HHHCCDDDC...',
  '..HHCCDwKD....',
  '..HCCCCCCCC...',
  '..HUCCCCCU....',
  '...UUCCCU.....',
];
const SRIYAN_TORSO = [
  '..tmTTTTt.....',
  '..mTTwTTtTTTCC',
  '..mTTwTTttttUU',
  '..mTTTTTTt....',
  '..mTTTTTTt....',
  '..mtTTTTTt....',
  '..tttttttt....',
];
const SRIYAN_LEGS = ['...DXDDDD.....', '...DXD.DDD....', '...DXD..DD....', '..aAAA.aAAA...'];
/** IF1's two walking leg poses (a stride and a passing step), in Sriyan's trousers and shoes. */
const SRIYAN_STRIDE = ['...DXDDDD.....', '..DXD..DDD....', '.DXD....DDD...', 'aAAA.....aAAA.'];
const SRIYAN_PASS = ['...DXDDDD.....', '....DXDDD.....', '....DXDD......', '...aAAAAa.....'];
const SRIYAN_TOP = [...SRIYAN_HEAD, ...SRIYAN_TORSO];
export const sriyan = spr('if4s-sriyan', [...SRIYAN_TOP, ...SRIYAN_LEGS]);
export const sriyanWalk = spr('if4s-sriyan-walk', [...SRIYAN_TOP, ...SRIYAN_STRIDE], {
  frames: [[...SRIYAN_TOP, ...SRIYAN_STRIDE], [...SRIYAN_TOP, ...SRIYAN_PASS]],
  frameMs: 150,
});

const SID_HEAD = [
  '...cH.cH.cH...',
  '..cHHcHHcHHH..',
  '.cHHHHHHHHHH..',
  '.HHcHHcHHcHH..',
  '..HHHHHHHHHH..',
  '...HSSSSSHHH..',
  '....SKSSSSHH..',
  '...SSSSSSSSH..',
  '....MSSSSSMH..',
  '.....MSSSMM...',
];
const SID_TORSO = [
  '.....qPPPPpp..',
  'SSqqqqPwPPPp..',
  'MMqqqPPwPPPp..',
  '....qPPPPPPp..',
  '....qPPPPPPp..',
  '....qPPPPpPp..',
  '....EppppppE..',
];
const SID_LEGS = ['.....XxXXXX...', '....XxX.XXX...', '....XxX..XX...', '...wwwx.wwwx..'];
/** The same two leg poses, drawn for a figure walking left: lit stripe on the leading leg. */
const SID_STRIDE = ['.....XxXXX....', '....XXx..XxX..', '...XXx....XxX.', '.wwwx.....wwwx'];
const SID_PASS = ['.....XxXXX....', '.....XxXX.....', '......XxX.....', '.....wwwwx....'];
const SID_TOP = [...SID_HEAD, ...SID_TORSO];
export const sid = spr('if4s-sid', [...SID_TOP, ...SID_LEGS]);
export const sidWalk = spr('if4s-sid-walk', [...SID_TOP, ...SID_STRIDE], {
  frames: [[...SID_TOP, ...SID_STRIDE], [...SID_TOP, ...SID_PASS]],
  frameMs: 150,
});

/**
 * Deon, front-facing, 14x15: stamped INTO the garage and driveway frames at DEON_AT (if4-places.ts),
 * his last row on the table top's row above, his hands on the table's two ends (columns 0..1 and
 * 12..13, rows 12..14), where money handed to him lands. story-motion-pin lists him as a FIGURE, so
 * no character or label may touch him.
 */
export const deon: PixelSprite = spr('if4s-deon', [
  '....cHHHHH....',
  '...cHHHHHHH...',
  '...HHJJJJHH...',
  '..zJKJJJJKJz..',
  '...JJJJJJJJ...',
  '....JJzzJJ....',
  '.....JJJJ.....',
  '..xwwbJJbwwx..',
  '.xwwwbuubwwwx.',
  '.xwwwbyGuwwwx.',
  '.JwwwbyuuwwwJ.',
  '.JxwbuuyGuwxJ.',
  '.J.xbuuuuux.J.',
  'JJ.xbuuuuux.JJ',
  'zJ.xbuuuuux.Jz',
]);

/* ── Atlas ─────────────────────────────────────────────────────────────────────────────────────── */

const ATLAS_OPEN = [
  '............',
  '..EEE..EEE..',
  '.EwwwEEwwwE.',
  '.EwKwEEwKwE.',
  '.EwKwEEwKwE.',
  'EQEEEQqEEEqE',
  'EQqqEqqqEqPE',
  'EqqPEqqEqqPE',
  '.EPPEEEqqPPE',
  '..EEQqqEPPE.',
  '...EqqPPEE..',
  '....EEEE....',
];
/** Lids down: the whites become pale lavender lids over a dark lash line. */
const ATLAS_BLINK = ATLAS_OPEN.map((row, y) => (y === 2 || y === 3 ? row.replace(/[wK]/g, 'Q') : y === 4 ? row.replace(/[wK]/g, 'E') : row));
/** The hop: the whole of Atlas one pixel up, eyes open. */
const ATLAS_HOP = [...ATLAS_OPEN.slice(1), '............'];
/** Open, blink, hop, open: one play is 560ms, a blink then a little hop. */
export const atlas = spr('if4s-atlas', ATLAS_OPEN, { frames: [ATLAS_OPEN, ATLAS_BLINK, ATLAS_HOP, ATLAS_OPEN], frameMs: 140 });


/**
 * IF5's story art ("All in one piece", the short lesson right after lesson 4's "Moon Tees needs a printer"):
 * every picture the native lesson's story, toggle, idea and takeaway cards and its question scenes draw.
 * Back at Moon Tees, the made-up company from lesson 4, on the IF opener's moonlit night.
 *
 *   driveway-slow  IF4's frame, the same object: Moon Tees on a slow night, the rail bare, Deon at his
 *                  folding table. Story beats 1 and 2 (Sid's one piece, lesson 4's paid-first order).
 *   bench          IF4's close up of the workbench, the same object: Sid's one big card, the row of ten
 *                  companies, the arrows. Story beat 3, the toggle, two question scenes and both stills.
 *
 * WHO IS DRAWN INTO A FRAME (story-motion-pin FIGURES): only Deon, in `driveway-slow`, at IF4's DEON_AT
 * (if4-places.ts). The bench has no one in it.
 *
 * WHERE THINGS STAND (the lesson data's coordinates): Sriyan on the left at (7, 23), Sid on the right at
 * (59, 23), where lesson 4 put them; a held card rests just outside a hand, Sriyan's at (21, 33), Sid's at
 * (54, 33). On the bench (top row 36) the row of ten stands at (10, 30), the big card at (35, 24). Nothing
 * rests in the outer five pixels.
 *
 * Stills are frames with their actors stamped in, for the idea and takeaway cards and a question scene. A
 * still never draws pixel Atlas: those cards show the floating one.
 *
 * COMPOSED FROM the shared cast (./cast), IF4's frames and props, and this lesson's props, all imported
 * read-only. Every frame keeps a moving layer, framed layers stay inside 32x32 and rest costs stay under
 * 900 rects (story-cards-pin).
 */
import type { SceneArt } from '../scenes/types';
import { ifCompose, type IfStamp } from '../scenes/if-kit';
import { atlas, sid, sidWalk, sriyan } from './cast';
import { glint, note, piece, pieceBig, pieceGhost } from './if4-props';
import { story as if4 } from './if4-story';
import { downLong, downs10, downShort, manyBlock, oneBig, pieceBigGhost, pieceWalk, row10, row10Dim, row10Gone, row5 } from './if5-props';
import type { StoryArt } from './types';

const W = 80;
const H = 60;

/** A still: a frame with actors stamped into its base, keeping the frame's moving layers. */
const still = (id: string, label: string, frame: SceneArt, stamps: readonly IfStamp[]): SceneArt => ({
  id,
  label,
  width: W,
  height: H,
  base: ifCompose(`${id}-base`, W, H, [{ sprite: frame.base, x: 0, y: 0 }, ...stamps]),
  layers: [...frame.layers],
});

/* ── frames: IF4's, the same objects (same ids, so the compile caches are shared) ──────────────── */

const drivewaySlow = if4.frames['driveway-slow'] as SceneArt;
const bench = if4.frames.bench as SceneArt;

/* ── stills ────────────────────────────────────────────────────────────────────────────────────── */

/** The row of ten on the bench top (row 36): the lesson data's ROW. */
const ROW_AT = { x: 10, y: 30 } as const;

const stills: Record<string, SceneArt> = {
  // The takeaway: Sid's money spread over ten companies, Moon Tees an outline and the other nine still lit.
  spread: still(
    'if5s-spread',
    "Ten small cards in a row on the workbench, each a different company. Sid's purple Moon Tees card is only a grey outline; the other nine are still there.",
    bench,
    [{ sprite: row10Gone, ...ROW_AT }],
  ),
  // 2022: one company's long fall beside a group of many companies' shorter one. Arrow lengths are ORDER,
  // not amounts (the card says 64% and 18%).
  '2022': still(
    'if5s-2022',
    'On the workbench, one big blue card with a long amber down arrow, beside a block of many small cards, a blue one among them, with a short amber down arrow.',
    bench,
    [
      { sprite: oneBig, x: 12, y: 24 },
      { sprite: downLong, x: 24, y: 24 },
      { sprite: manyBlock, x: 40, y: 25 },
      { sprite: downShort, x: 65, y: 25 },
    ],
  ),
};

/* ── the set ───────────────────────────────────────────────────────────────────────────────────── */

export const story: StoryArt = {
  id: 'if5',
  width: 80,
  height: 60,
  frames: {
    'driveway-slow': drivewaySlow,
    bench,
  },
  stills,
  actors: {
    sriyan,
    sid,
    'sid-walk': sidWalk,
    atlas,
    note,
    piece,
    'piece-walk': pieceWalk,
    'piece-ghost': pieceGhost,
    'piece-big': pieceBig,
    'piece-big-ghost': pieceBigGhost,
    row10,
    'row10-gone': row10Gone,
    'row10-dim': row10Dim,
    row5,
    downs10,
    glint,
  },
  // Back to front. The cards on the bench, then the people and what they hold; arrows, a glint and Atlas
  // are air and light over everything.
  order: ['row10', 'row5', 'piece-big', 'sriyan', 'sid', 'note', 'piece', 'downs10', 'glint', 'atlas'],
};

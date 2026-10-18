/**
 * The new props of IF13's story ("Moon Tees' great year"), drawn in IF1 and IF4's story style: the same
 * palette keys (STORY_PALETTE), light from the left, outlines in the deep steps (never K on the dark
 * canvas). Everything else the story draws is IF4's, imported as it is (if4-props.ts, ./cast).
 *
 * WHAT IS NEW, and the one rule each keeps:
 *   the year's money  ten coins seen edge-on, piled into one stack on Deon's bench and cut into three
 *                     actors (the costs, the part paid out, the part kept) that always sit flush, so the
 *                     stack reads as one pile until part of it leaves.
 *   a share           one of Sid's equal pieces as a tiny orchid card: IF4's piece, small.
 *   a dollar coin     one round coin per dollar on the felt boards, in a cell the share's size, so a
 *                     row of coins lines up with a row of shares and "one coin for each share" is the
 *                     picture itself.
 *   ghosts            a coin's empty ring (IF1's ghost style): the dollars a price no longer has.
 *   walking twins     IF4's loan paper and piece with two identical frames, so a carried prop rides
 *                     its carrier's walk clock (IF1's bill-walk trick).
 *
 * GEOMETRY THE LESSON DATA RELIES ON (lesson-spec.md section 3.3; story-motion-pin plays it):
 *   stack-top 6x14 at (50, 17), stack-pay 6x2 at (50, 31), stack-keep 6x4 at (50, 33): one flush pile
 *   standing on the bench top (row 37). share, share-new, coin-s, coin-one and both ghosts are 3x4, so
 *   StoryStage's count grid (5 to a row, gap 1) puts every copy in the same 4x5 cell.
 *
 * NUMBERS ON ART: none. Every amount is a crisp label on the card, never pixels.
 *
 * NATIVE-OWNED (CONSTITUTION 5.5): new art lives here, never in scenes/** or the web-synced files.
 */
import type { PixelSprite } from '../types';
import { spr } from './if1-props';
import { note, piece } from './if4-props';

/* ── the year's money: one stack of edge-on coins ─────────────────────────────────────────────── */

/*
 * One coin seen edge-on is two rows: its rim catching the light (bright on the left, its rounded left end
 * a step softer, shade on the right) over its underside in shadow, one pixel shorter at each end. The
 * shorter underside notches the pile's outline at every coin, the way a stack of discs looks from the
 * side, so the pile reads as coins you could count (10, then 3, then 2), not a gold pillar.
 * Scratch reviews at 12x and phone size: a full-width dark line under each coin (2026-10-16's cut) read
 * as gold bars, and an unnotched light-and-shade cut as a ribbed column (2026-10-17).
 */
const COIN_EDGE = ['oyyGGg', '.ggOO.'];
/** The year's 10 coins as rows, top to bottom; the stack is cut 7 / 1 / 2 below. */
const coins = (n: number): string[] => Array.from({ length: n }, () => COIN_EDGE).flat();

/** The costs: the top 7 coins of the year's 10 (6x14). They fade where they stand. */
export const stackTop = spr('if13s-stack-top', coins(7));
/** The part paid to the owners: 1 coin (6x2). It slides off toward them. */
export const stackPay = spr('if13s-stack-pay', coins(1));
/** The part Deon keeps for a second printer: the bottom 2 coins (6x4). */
export const stackKeep = spr('if13s-stack-keep', coins(2));

/* ── a share: one of Sid's equal pieces ───────────────────────────────────────────────────────── */

/*
 * IF4's piece of Moon Tees, small (3x4): an orchid card lit on its upper left, the company's gold mark
 * down its middle (IF4's crescent, two pixels tall at this size), its right edge in shade and its
 * bottom in the deep orchid step, so twenty of them on dark felt read as twenty cards, not a smear.
 */
const SHARE = ['QqP', 'qyP', 'qGP', 'PpE'];
export const share = spr('if13s-share', SHARE);
/** The share Sid's dividend buys: the same card under its own id, so it can arrive on its own. */
export const shareNew = spr('if13s-share-new', SHARE);

/* ── a dollar coin, and its ghost ─────────────────────────────────────────────────────────────── */

/*
 * One dollar, round at 3x3: lit on the upper left (the light catches its top and left rim), shade on the
 * lower right, and its corners a step darker than its rim, so the square softens into a coin. Deep-gold
 * corners read as a plus sign on the felt and a flat square reads as a tile (scratch review, 2026-10-16).
 * Drawn in a 3x4 cell (an empty bottom row) so a coin grid lines up with the share grid.
 */
const COIN = ['gyg', 'yGg', 'ggO', '...'];
/** Screens 4 and 5: one per share paid. Screen 7: a share's price, one coin per dollar. */
export const coinS = spr('if13s-coin-s', COIN);
/** The ONE dollar a share pays in a year (screen 7, practice 3): the same coin under its own id. */
export const coinOne = spr('if13s-coin-one', COIN);

/** A coin's empty ring (IF1's ghost style, in grey): a dollar the price no longer has (screen 7). */
const RING = ['DXD', 'X.X', 'DXD', '...'];
export const coinSGhost = spr('if13s-coin-s-ghost', RING);
/** The one coin's ring when the cash is skipped (screen 7, "Cash skipped"). */
export const coinOneGhost = spr('if13s-coin-one-ghost', RING);

/* ── carried on a walk ─────────────────────────────────────────────────────────────────────────── */

/**
 * Two identical frames, so StoryStage plays the `-walk` twin on the walk clock while its carrier walks:
 * the prop gets the same easing and 1px arrival bob as the hand holding it (IF1's bill-walk trick).
 */
const twin = (id: string, sprite: PixelSprite): PixelSprite => spr(id, sprite.rows, { frames: [sprite.rows, sprite.rows], frameMs: 150 });
export const noteWalk = twin('if13s-note-walk', note);
export const pieceWalk = twin('if13s-piece-walk', piece);

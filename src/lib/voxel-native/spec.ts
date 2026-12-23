/**
 * A voxel scene as a lesson card: which one, and what Atlas asks when the lesson wants its own words.
 * The scene itself (its items, goal and picture) is the website's, in src/lib/voxel.
 *
 * Never derived. Lessons get theirs by hand, from the table in weave.ts.
 */
import { VOXEL_DEMOS } from '../voxel/demos';
import { pieceById } from '../voxel/interactive';
import type { Piece, ScrubSpec } from '../voxel/interactive/kit';
import { ASK_MAX, VOXEL_ASKS } from './asks';

export interface VoxelSpec {
  kind: 'voxel';
  /** A hands-on piece's id ('budget-jars'), or a gallery scene's ('doubling') with a `find`. */
  piece: string;
  /** Replaces the piece's own ask (asks.ts) when the lesson has already set the scene. */
  ask?: string;
  /**
   * What to find with a gallery scene's one control: where it starts, the values that count as found,
   * and the line that is earned. A piece has its own goal and leaves this out.
   */
  find?: { start: number; min: number; max: number; done: string };
  /** The numbers in a gallery scene are made up, and the card has to say so (CONSTITUTION 3.1). */
  example?: true;
}

/** Read by card-deck.tsx: Atlas runs this card, so the lesson's floating one steps aside. */
export const VOXEL_DRAWS_ATLAS = true;

/** The piece a spec plays: its own, or a gallery scene turned into "drag until you find it". */
export function pieceFor(spec: VoxelSpec): Piece | null {
  if (!spec.find) return pieceById(spec.piece) ?? null;
  const demo = VOXEL_DEMOS.find((d) => d.id === spec.piece);
  if (!demo) return null;
  const { start, min, max, done } = spec.find;
  const scrub: ScrubSpec = {
    kind: 'scrub', id: demo.id, title: demo.title, idea: demo.idea, size: demo.size,
    // the row reads name then value, and 'Years 24 yrs' says it twice
    control: { ...demo.control, start, format: (n) => (demo.control.format ?? String)(n).replace(/ yrs$/, '') },
    scene: (t, v) => demo.scene(t, v),
    check: (v) => v >= min && v <= max,
    done: () => done,
  };
  return scrub;
}

export const askFor = (spec: VoxelSpec): string => spec.ask ?? VOXEL_ASKS[spec.piece]?.ask ?? '';
export const isExample = (spec: VoxelSpec): boolean => !!(spec.example ?? VOXEL_ASKS[spec.piece]?.example);

/** Everything wrong with a spec, in words; empty when it can be shown. */
export function checkVoxel(spec: VoxelSpec): string[] {
  const bad: string[] = [];
  if (spec.kind !== 'voxel') bad.push('kind is not voxel');
  const piece = pieceFor(spec);
  if (!piece) bad.push(`nothing in the voxel library is called "${spec.piece}"`);
  const ask = askFor(spec);
  if (!ask) bad.push(`"${spec.piece}" has no ask`);
  if (ask.length > ASK_MAX) bad.push(`"${spec.piece}" asks in ${ask.length} characters, over ${ASK_MAX}`);
  if (/[\u2013\u2014]/.test(ask + (spec.find?.done ?? ''))) bad.push(`"${spec.piece}" has a dash in its words`);
  if (spec.find && piece?.kind === 'scrub') {
    const { min, max, step } = piece.control;
    const { start } = spec.find;
    let reachable = false;
    for (let v = min; v <= max; v += step) reachable ||= !!piece.check?.(v);
    if (!reachable) bad.push(`"${spec.piece}" can never be solved: no step of its control is in the goal`);
    if (piece.check?.(start)) bad.push(`"${spec.piece}" starts solved`);
    if (start < min || start > max) bad.push(`"${spec.piece}" starts outside its control`);
  }
  return bad;
}

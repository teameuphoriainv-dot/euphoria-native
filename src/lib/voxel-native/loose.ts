/**
 * Cubes that fly free: the shower and the ring of light at the end of a lesson.
 *
 * WHY THEY ARE NOT IN THE GRID. grid.ts holds whole cells in a 72 x 48 x 32 box. A thrown cube moves
 * by fractions of a cell and leaves that box, so it would jump from cell to cell and then vanish.
 * There are few of them and nothing leans on them, so each is drawn as the flat sides you can see,
 * straight into the same small picture: same light, same dark edge, same hard pixels.
 *
 * `back` goes under the scene and `front` over it. That split is all the depth they need, because
 * they pass behind Atlas or beside him, never through him.
 *
 * Pure numbers, no React Native imports, so scripts/voxel-scene-pin.mjs runs it under node.
 */
import type { VoxelCamera } from '../voxel/engine';
import type { Loose } from '../voxel/victoryScene';

export type Tris = { points: { x: number; y: number }[]; colors: Float32Array[] };

/* the shader's light (shader.ts), worked out once for the sides that can face the camera */
const SUN = [-0.45, 0.85, 0.55];
const lit = (n: number) => 0.52 + 0.48 * Math.max(0, n / Math.hypot(...SUN));
const TOP = lit(SUN[1]), FRONT = lit(SUN[2]), RIGHT = lit(SUN[0]), LEFT = lit(-SUN[0]);
/** The dark line a cube has against an empty background, as in shader.ts. */
const EDGE = 0.55;

const shaded = new Map<string, Map<number, Float32Array>>();
/** A colour under one amount of light, as Skia takes it. Kept, because every frame asks for the same few. */
function ink(hex: string, k: number, alpha = 1): Float32Array {
  const n = parseInt(hex.slice(1), 16);
  const make = () => new Float32Array([(((n >> 16) & 255) / 255) * k, (((n >> 8) & 255) / 255) * k, ((n & 255) / 255) * k, alpha]);
  if (alpha < 1) return make();
  let by = shaded.get(hex);
  if (!by) shaded.set(hex, (by = new Map()));
  let c = by.get(k);
  if (!c) by.set(k, (c = make()));
  return c;
}

/** The sides facing the camera, each as four corners of a unit cube, and how lit it is. */
function sides(cam: VoxelCamera): { at: [number, number, number][]; k: number }[] {
  const right = Math.sin(cam.yaw) > 0 ? 1 : 0;
  return [
    { at: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]], k: TOP },
    { at: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], k: FRONT },
    { at: [[right, 0, 0], [right, 1, 0], [right, 1, 1], [right, 0, 1]], k: right ? RIGHT : LEFT },
  ];
}

export function looseTris(cubes: readonly Loose[], cam: VoxelCamera, width: number, height: number): { back: Tris; front: Tris } {
  const back: Tris = { points: [], colors: [] }, front: Tris = { points: [], colors: [] };
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  // engine.ts project(), split so a cube's corners are one offset each
  const sx = (x: number, z: number) => (x * cy - z * sy) * cam.unit;
  const up = (x: number, y: number, z: number) => (y * cp - (x * sy + z * cy) * sp) * cam.unit;
  const faces = sides(cam);

  // farthest first, so a nearer cube covers it
  const depth = ([x, y, z, size]: Loose) => ((x + size / 2) * sy + (z + size / 2) * cy) * cp + (y + size / 2) * sp;
  const order = cubes.map((c) => ({ c, d: depth(c) })).sort((a, b) => a.d - b.d);

  for (const { c: [x, y, z, size, color, alpha] } of order) {
    const mx = x + size / 2, my = y + size / 2, mz = z + size / 2;
    const px = width / 2 + sx(mx - cam.target[0], mz - cam.target[2]);
    const py = height / 2 - up(mx - cam.target[0], my - cam.target[1], mz - cam.target[2]);
    const reach = size * cam.unit;
    if (px < -reach || px > width + reach || py < -reach || py > height + reach) continue;
    const to = mx * sy + mz * cy > 0 ? front : back;
    const quad = (at: [number, number, number][], grow: number, c: Float32Array) => {
      const p = at.map(([i, j, k]) => {
        const [a, b, d] = [(i - 0.5) * size * grow, (j - 0.5) * size * grow, (k - 0.5) * size * grow];
        return { x: px + sx(a, d), y: py - up(a, b, d) };
      });
      to.points.push(p[0], p[1], p[2], p[0], p[2], p[3]);
      to.colors.push(c, c, c, c, c, c);
    };
    // light lies on the floor: its top and the side toward you, with no edge
    if (alpha !== undefined) { for (const f of faces.slice(0, 2)) quad(f.at, 1, ink(color, f.k, alpha)); continue; }
    // the edge is one pixel all round: the cube in its dark colours, then again a pixel smaller
    for (const f of faces) quad(f.at, 1, ink(color, f.k * EDGE));
    for (const f of faces) quad(f.at, Math.max(0.3, 1 - 2 / reach), ink(color, f.k));
  }
  return { back, front };
}

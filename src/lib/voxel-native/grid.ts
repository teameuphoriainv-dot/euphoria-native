/**
 * Turns a voxel scene into the small picture the GPU reads it from.
 *
 * WHY. The website rasterises every cube face in JavaScript, about 5 ms a frame on a laptop with a
 * JIT. The app's engine (Hermes) has none, so the same loop would hold the JS thread for 100 ms or
 * more and freeze the lesson. Here JavaScript only writes one pixel per cube, and a shader
 * (shader.ts) does all the drawing.
 *
 * THE LAYOUT. The grid is NX by NY by NZ cells, laid out as slices: cell (x, y, z) is the pixel at
 * (x + NX * (y % COLS), z + NZ * floor(y / COLS)). The largest scene measured is 68 x 40 x 26
 * (2026-12-22, all 39 scenes at 15 states each); anything outside the grid is dropped, and
 * scripts/voxel-scene-pin.mjs fails if a scene ever needs more room than this.
 *
 * Pure numbers, no React Native imports, so the pin runs it under node.
 */
import type { Voxel, VoxelCamera } from '../voxel/engine';

export const NX = 72;
export const NY = 48;
export const NZ = 32;
export const COLS = 8;
export const TEX_W = NX * COLS;
export const TEX_H = NZ * Math.ceil(NY / COLS);

const rgb = new Map<string, number>();
/** '#RRGGBB' as 0x00BBGGRR, the order the bytes sit in memory. */
function packed(hex: string): number {
  let v = rgb.get(hex);
  if (v === undefined) {
    const n = parseInt(hex.slice(1), 16);
    v = ((n & 255) << 16) | (n & 0xff00) | ((n >> 16) & 255);
    rgb.set(hex, v);
  }
  return v;
}

export type Grid = { bytes: Uint8Array; words: Uint32Array; /** World position of cell (0, 0, 0). */ min: [number, number, number]; /** Cubes that did not fit. */ dropped: number; /** Changes when the picture does. */ sig: number };

export function makeGrid(): Grid {
  const words = new Uint32Array(TEX_W * TEX_H);
  return { bytes: new Uint8Array(words.buffer), words, min: [0, 0, 0], dropped: 0, sig: 0 };
}

/**
 * Write a scene into `g`. A later cube replaces an earlier one in the same cell, as on the website.
 * Alpha carries the kind: 255 solid, 1 to 254 glass, 0 empty.
 *
 * A few gallery scenes float a thing between two cells for a moment; those snap to the nearest cell.
 */
export function fillGrid(g: Grid, voxels: Voxel[]): Grid {
  const { words } = g;
  words.fill(0);
  let x0 = Infinity, y0 = Infinity, z0 = Infinity;
  const n = voxels.length;
  for (let i = 0; i < n; i++) {
    const v = voxels[i];
    if (v[0] < x0) x0 = v[0];
    if (v[1] < y0) y0 = v[1];
    if (v[2] < z0) z0 = v[2];
  }
  if (!n) { x0 = 0; y0 = 0; z0 = 0; }
  x0 = Math.round(x0); y0 = Math.round(y0); z0 = Math.round(z0);
  let dropped = 0, sig = n;
  for (let i = 0; i < n; i++) {
    const v = voxels[i];
    const x = Math.round(v[0]) - x0, y = Math.round(v[1]) - y0, z = Math.round(v[2]) - z0;
    if (x < 0 || x >= NX || y < 0 || y >= NY || z < 0 || z >= NZ) { dropped++; continue; }
    const a = v[4] === undefined || v[4] >= 1 ? 255 : Math.max(1, Math.min(254, Math.round(v[4] * 255)));
    const at = x + NX * (y % COLS) + TEX_W * (z + NZ * ((y / COLS) | 0));
    const w = ((a << 24) | packed(v[3])) >>> 0;
    words[at] = w;
    sig = Math.imul(sig ^ at ^ w, 16777619);
  }
  g.min = [x0, y0, z0];
  g.dropped = dropped;
  g.sig = sig ^ (x0 * 31 + y0 * 977 + z0 * 7919);
  return g;
}

/** The camera as the shader's numbers. `scale` is art pixels per designed pixel. */
export function cameraUniforms(cam: VoxelCamera, scale: number): { trig: [number, number, number, number]; unit: number; target: [number, number, number] } {
  return { trig: [Math.cos(cam.yaw), Math.sin(cam.yaw), Math.cos(cam.pitch), Math.sin(cam.pitch)], unit: cam.unit * scale, target: cam.target };
}

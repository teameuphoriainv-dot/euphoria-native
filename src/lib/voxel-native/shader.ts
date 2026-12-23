/**
 * The app's voxel renderer: a Skia runtime shader that walks a ray through the grid (grid.ts).
 *
 * It draws what the website's rasteriser draws (euphoriaweb src/lib/voxel/raster.ts), with the same
 * light, corner shading in bands, sun shadows on upward faces, dark outlines and see-through glass, so a scene
 * looks the same on both. The numbers below are that file's numbers. scripts/voxel-scene-pin.mjs
 * renders both under node and fails when they come apart.
 *
 * It is drawn at art size, one pixel per art pixel, then scaled up with nearest sampling
 * (components/voxel/voxel-stage.tsx), so every pixel stays a hard square.
 *
 * The step counts are fixed because runtime shaders need loops the compiler can unroll: a ray
 * crosses at most NX + NY + NZ cells.
 */
import { COLS, NX, NY, NZ } from './grid';

const f = (n: number) => n.toFixed(1);
/** Toward the sun: above, front left. */
const SUN = [-0.45, 0.85, 0.55];
const light = SUN.map((v) => (v / Math.hypot(...SUN)).toFixed(6)).join(', ');

export const VOXEL_SKSL = `
uniform shader grid;
uniform float2 size;
uniform float4 trig;
uniform float unit;
uniform float3 target;
uniform float3 lo;

const float3 DIM = float3(${f(NX)}, ${f(NY)}, ${f(NZ)});
const float3 LIGHT = float3(${light});
const float FAR = 200.0;

float4 cell(float3 c) {
  if (c.x < 0.0 || c.y < 0.0 || c.z < 0.0 || c.x >= DIM.x || c.y >= DIM.y || c.z >= DIM.z) return float4(0.0);
  return float4(grid.eval(float2(c.x + DIM.x * mod(c.y, ${f(COLS)}) + 0.5, c.z + DIM.z * floor(c.y / ${f(COLS)}) + 0.5)));
}
float solid(float3 c) { return cell(c).a > 0.998 ? 1.0 : 0.0; }

float3 rayDir() { return float3(-trig.z * trig.y, -trig.w, -trig.z * trig.x); }
// where the ray for an art pixel starts, FAR in front of the target, in grid cells
float3 rayFrom(float2 px) {
  float rx = (px.x - size.x * 0.5) / unit;
  float ry = (size.y * 0.5 - px.y) / unit;
  float back = -ry * trig.w + FAR * trig.z;
  return target - lo + float3(rx * trig.x + back * trig.y, ry * trig.z + FAR * trig.w, back * trig.x - rx * trig.y);
}
float lit(float3 n) { return 0.52 + 0.48 * max(0.0, dot(n, LIGHT)); }

// First solid cell along the ray. Returns its distance (or -1), its cell and the face it was entered by;
// glass passed on the way is gathered front to back into 'glass'.
float march(float2 px, out float3 at, out float3 n, out float4 glass) {
  float3 d = rayDir();
  d = float3(abs(d.x) < 1e-4 ? -1e-4 : d.x, abs(d.y) < 1e-4 ? -1e-4 : d.y, abs(d.z) < 1e-4 ? -1e-4 : d.z);
  float3 o = rayFrom(px);
  float3 inv = 1.0 / d;
  float3 t0 = (float3(0.0) - o) * inv, t1 = (DIM - o) * inv;
  float3 a = min(t0, t1), b = max(t0, t1);
  float enter = max(a.x, max(a.y, a.z)), leave = min(b.x, min(b.y, b.z));
  glass = float4(0.0);
  at = float3(0.0);
  float3 s = sign(d);
  n = a.x >= a.y && a.x >= a.z ? float3(-s.x, 0.0, 0.0) : a.y >= a.z ? float3(0.0, -s.y, 0.0) : float3(0.0, 0.0, -s.z);
  if (enter >= leave) return -1.0;
  float3 p = o + d * (enter + 1e-3);
  float3 c = clamp(floor(p), float3(0.0), DIM - 1.0);
  float3 next = (c + max(s, float3(0.0)) - o) * inv;
  float3 dt = abs(inv);
  float t = enter, inGlass = 0.0, hit = -1.0;
  for (int i = 0; i < ${NX + NY + NZ}; i++) {
    float4 v = cell(c);
    if (v.a > 0.998) { hit = t; break; }
    if (v.a > 0.0) {
      if (inGlass < 0.5) {
        float k = (1.0 - glass.a) * v.a;
        glass += float4(v.rgb / v.a * lit(n) * k, k);
      }
      inGlass = 1.0;
    } else { inGlass = 0.0; }
    if (next.x <= next.y && next.x <= next.z) { t = next.x; next.x += dt.x; c.x += s.x; n = float3(-s.x, 0.0, 0.0); }
    else if (next.y <= next.z) { t = next.y; next.y += dt.y; c.y += s.y; n = float3(0.0, -s.y, 0.0); }
    else { t = next.z; next.z += dt.z; c.z += s.z; n = float3(0.0, 0.0, -s.z); }
    if (c.x < 0.0 || c.y < 0.0 || c.z < 0.0 || c.x >= DIM.x || c.y >= DIM.y || c.z >= DIM.z) break;
  }
  at = c;
  return hit;
}

// how lit a face corner is, by how many of its three outside neighbours are solid
float corner(float s1, float s2, float cc) {
  if (s1 > 0.5 && s2 > 0.5) return 0.64;
  float k = s1 + s2 + cc;
  return k > 1.5 ? 0.77 : k > 0.5 ? 0.89 : 1.0;
}

half4 main(float2 xy) {
  float2 px = floor(xy) + 0.5;
  float3 at; float3 n; float4 glass;
  float t = march(px, at, n, glass);
  float4 outc = float4(0.0);
  if (t >= 0.0) {
    float3 q = rayFrom(px) + rayDir() * t - at;
    float3 u = abs(n.x) > 0.5 ? float3(0.0, 1.0, 0.0) : float3(1.0, 0.0, 0.0);
    float3 w = abs(n.z) > 0.5 ? float3(0.0, 1.0, 0.0) : float3(0.0, 0.0, 1.0);
    float fu = clamp(dot(q, u), 0.0, 1.0), fw = clamp(dot(q, w), 0.0, 1.0);
    float3 o = at + n;
    float a0 = solid(o - u), a1 = solid(o + u), b0 = solid(o - w), b1 = solid(o + w);
    float c00 = corner(a0, b0, solid(o - u - w)), c10 = corner(a1, b0, solid(o + u - w));
    float c01 = corner(a0, b1, solid(o - u + w)), c11 = corner(a1, b1, solid(o + u + w));
    float ao = mix(mix(c00, c10, fu), mix(c01, c11, fu), fw);
    ao = floor(ao / 0.07 + 0.5) * 0.07;
    float k = lit(n);
    if (n.y > 0.5) {
      float3 from = at + float3(0.5, 1.1, 0.5);
      float shade = 0.0;
      for (int i = 0; i < 36; i++) {
        if (solid(floor(from + LIGHT * (1.2 + 0.7 * float(i)))) > 0.5) { shade = 1.0; break; }
      }
      if (shade > 0.5) k *= 0.66;
    }
    // dark edge: hard against the empty background, softer where something nearer meets something farther
    float edge = 1.0;
    for (int i = 0; i < 4; i++) {
      float2 off = i == 0 ? float2(1.0, 0.0) : i == 1 ? float2(-1.0, 0.0) : i == 2 ? float2(0.0, 1.0) : float2(0.0, -1.0);
      float2 np = px + off;
      if (np.x < 0.0 || np.y < 0.0 || np.x > size.x || np.y > size.y) continue;
      float3 na; float3 nn; float4 ng;
      float nt = march(np, na, nn, ng);
      if (nt < 0.0) edge = min(edge, 0.55);
      else if (nt - t > 1.6) edge = min(edge, 0.78);
    }
    outc = float4(min(cell(at).rgb * k * ao, float3(1.0)) * edge, 1.0);
  }
  return half4(glass + outc * (1.0 - glass.a));
}
`;

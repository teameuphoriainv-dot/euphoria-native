/**
 * A living voxel scene: the app's side of the website's VoxelStage.
 *
 * HOW A FRAME IS MADE. The scene function returns its cubes, grid.ts writes them into a small
 * picture, and one shader pass draws that at art size into an offscreen surface. The result is shown
 * scaled up with nearest sampling, so an art pixel stays a hard square.
 *
 * WHY IT IS NOT A CANVAS FULL OF SHADER. Running the shader at screen size would march about nine
 * rays for every art pixel on a 3x phone to draw the same square. Art size is the picture; anything
 * more is the same answer computed again.
 *
 * WHAT IT COSTS WHEN NOTHING MOVES. A frame whose cubes and camera match the last one is dropped
 * before the GPU is asked for anything, so a resting scene is one pass over its cubes a tick.
 *
 * It stops when its screen is not the one in front, and Reduce Motion holds one still frame that is
 * redrawn only when the learner changes something.
 */
import { Canvas, FilterMode, Image, MipmapMode, Skia, TileMode, type SkImage, type SkSurface } from '@shopify/react-native-skia';
import { useIsFocused } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import { AppState, View, type StyleProp, type ViewStyle } from 'react-native';
import { useReducedMotion, useSharedValue } from 'react-native-reanimated';

import type { VoxelScene } from '@/lib/voxel/engine';
import { cameraUniforms, fillGrid, makeGrid, TEX_H, TEX_W } from '@/lib/voxel-native/grid';
import { VOXEL_SKSL } from '@/lib/voxel-native/shader';

/** Ticks a second. The scenes are pixel art: they read as animated well below the display's rate. */
const FPS = 24;
/** The time a Reduce Motion frame is drawn at: every scene has settled by then. */
const STILL_AT = 2;

const NEAREST = { filter: FilterMode.Nearest, mipmap: MipmapMode.None };
/** ColorType.RGBA_8888 and AlphaType.Unpremul, as Skia numbers them. */
const RGBA = 4;
const UNPREMUL = 3;

let effect: ReturnType<typeof Skia.RuntimeEffect.Make> | undefined;
/** Compiled once for the app, the first time a scene is shown. */
function voxelEffect() {
  if (effect === undefined) effect = Skia.RuntimeEffect.Make(VOXEL_SKSL);
  if (!effect) throw new Error('voxel-stage: the voxel shader did not compile');
  return effect;
}

/** What the last second cost, for /dev-voxel. */
export const voxelStats = { scene: 0, grid: 0, draw: 0, drawn: 0, skipped: 0 };

class Painter {
  private grid = makeGrid();
  private surface: SkSurface | null = null;
  private paint = Skia.Paint();
  private last = '';

  constructor(private w: number, private h: number) {}

  /** The picture at time t, or null when it is the same as the last one. */
  draw(scene: VoxelScene, t: number): SkImage | null {
    const t0 = performance.now();
    const { voxels, camera } = scene(t);
    const t1 = performance.now();
    const g = fillGrid(this.grid, voxels);
    const u = cameraUniforms(camera, 1);
    const key = `${g.sig}|${camera.yaw}|${camera.pitch}|${camera.unit}|${camera.target}`;
    const t2 = performance.now();
    voxelStats.scene += t1 - t0;
    voxelStats.grid += t2 - t1;
    if (key === this.last) { voxelStats.skipped++; return null; }

    this.surface ??= Skia.Surface.MakeOffscreen(this.w, this.h);
    if (!this.surface) return null;
    const data = Skia.Data.fromBytes(g.bytes);
    const cells = Skia.Image.MakeImage({ width: TEX_W, height: TEX_H, colorType: RGBA, alphaType: UNPREMUL }, data, TEX_W * 4);
    if (!cells) return null;
    const child = cells.makeShaderOptions(TileMode.Clamp, TileMode.Clamp, FilterMode.Nearest, MipmapMode.None);
    this.paint.setShader(voxelEffect().makeShaderWithChildren([this.w, this.h, ...u.trig, u.unit, ...u.target, ...g.min], [child]));
    const canvas = this.surface.getCanvas();
    canvas.clear(Skia.Color('transparent'));
    canvas.drawPaint(this.paint);
    this.surface.flush();
    const shot = this.surface.makeImageSnapshot();
    // the screen is drawn on another thread, which cannot read this thread's texture
    const image = shot.makeNonTextureImage();
    shot.dispose();
    cells.dispose();
    data.dispose();
    this.last = key;
    voxelStats.draw += performance.now() - t2;
    voxelStats.drawn++;
    return image;
  }

  dispose() {
    this.surface?.dispose();
    this.surface = null;
  }
}

export interface VoxelStageProps {
  scene: VoxelScene;
  /** Art pixels. */
  size: [number, number];
  /** Points across; the height follows from `size`. */
  width: number;
  /** Changes whenever what the scene shows changes, so a Reduce Motion frame is drawn again. */
  stamp?: unknown;
  /** Read out for the picture; leave it out when the parent already speaks for it. */
  label?: string;
  style?: StyleProp<ViewStyle>;
}

export function VoxelStage({ scene, size, width, stamp, label, style }: VoxelStageProps) {
  const [w, h] = size;
  const height = (width * h) / w;
  const focused = useIsFocused();
  const reduced = useReducedMotion();
  const image = useSharedValue<SkImage | null>(null);
  const live = useRef(scene);
  useEffect(() => { live.current = scene; });

  /** The clock carries on across pauses, so a scene does not jump when its screen comes back. */
  const clock = useRef(0);

  useEffect(() => {
    if (!focused) return;
    const painter = new Painter(w, h);
    // a frame is let go two frames after it was replaced: the screen may still be drawing the last one
    const old: SkImage[] = [];
    const show = (next: SkImage | null) => {
      if (!next) return;
      if (image.value) old.push(image.value);
      image.value = next;
      while (old.length > 2) old.shift()?.dispose();
    };
    if (reduced) {
      show(painter.draw(live.current, STILL_AT));
      return () => painter.dispose();
    }
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (last && now - last < 1000 / FPS - 4) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (AppState.currentState !== 'active') return;
      clock.current += dt;
      show(painter.draw(live.current, clock.current));
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); painter.dispose(); };
    // `stamp` only matters to the still frame, which has no loop to pick the change up
  }, [focused, reduced, w, h, image, reduced ? stamp : null]); // eslint-disable-line react-hooks/exhaustive-deps

  const frame = useMemo(() => ({ width, height }), [width, height]);
  return (
    <View style={[frame, style]} accessible={!!label} accessibilityRole={label ? 'image' : undefined} accessibilityLabel={label}>
      <Canvas style={frame}>
        <Image image={image} x={0} y={0} width={width} height={height} fit="fill" sampling={NEAREST} />
      </Canvas>
    </View>
  );
}

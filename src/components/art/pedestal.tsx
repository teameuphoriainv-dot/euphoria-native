/**
 * The lit round platform a course object stands on, drawn from the same 24 degree camera the block
 * art was rendered with, so an object placed on it looks like it is standing there.
 *
 * This is stage lighting, not a glow behind a control: it never sits under a button (the owner's
 * rule), and it does not move. Everything is one still SVG.
 */
import { StyleSheet } from 'react-native';
import Svg, { Defs, Ellipse, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

import { shade } from '@/lib/course-accents';

/** sin(24deg): how much a circle flattens from the camera the block art uses. */
const SQUASH = 0.36;

export function Pedestal({
  id,
  accent,
  width,
  height,
  radius,
  floor,
  depth = 16,
  beam = true,
  shadows = [],
}: {
  /** Unique per platform on screen: SVG gradients are looked up by name. */
  id: string;
  accent: string;
  width: number;
  height: number;
  /** Half the platform's width. */
  radius: number;
  /** Distance from the bottom of the box to the middle of the platform's top face. */
  floor: number;
  depth?: number;
  beam?: boolean;
  /** Where the things standing on it touch the top face: middle x, y below the face's middle, half width. */
  shadows?: { x: number; y: number; r: number }[];
}) {
  const cx = width / 2;
  const cy = height - floor;
  const ry = radius * SQUASH;
  const s = (n: number) => String(Math.round(n * 10) / 10);
  const side = `M ${s(cx - radius)} ${s(cy)} V ${s(cy + depth)} A ${s(radius)} ${s(ry)} 0 0 0 ${s(cx + radius)} ${s(cy + depth)} V ${s(cy)} Z`;
  const inner = radius * 0.8;
  const light = `M ${s(cx - inner)} ${s(cy)} L ${s(cx - radius * 1.12)} 0 H ${s(cx + radius * 1.12)} L ${s(cx + inner)} ${s(cy)} A ${s(inner)} ${s(inner * SQUASH)} 0 0 1 ${s(cx - inner)} ${s(cy)} Z`;

  return (
    <Svg pointerEvents="none" width={width} height={height} style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0.05" stopColor={accent} stopOpacity="0" />
          <Stop offset="1" stopColor={accent} stopOpacity="0.3" />
        </LinearGradient>
        <LinearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={shade(accent, 0.78)} />
          <Stop offset="0.35" stopColor={shade(accent, 0.56)} />
          <Stop offset="1" stopColor={shade(accent, 0.84)} />
        </LinearGradient>
        <LinearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={shade(accent, 0.68)} />
          <Stop offset="1" stopColor={shade(accent, 0.4)} />
        </LinearGradient>
        <RadialGradient id={`${id}-floor`} cx="50%" cy="50%" r="50%">
          <Stop offset="0.45" stopColor={accent} stopOpacity="0.26" />
          <Stop offset="1" stopColor={accent} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={cx} cy={cy + depth} rx={radius * 1.24} ry={ry * 1.36} fill={`url(#${id}-floor)`} />
      <Path d={side} fill={`url(#${id}-side)`} />
      <Ellipse cx={cx} cy={cy} rx={radius} ry={ry} fill={`url(#${id}-top)`} stroke={shade(accent, 0.12)} strokeWidth={1.5} />
      <Ellipse cx={cx} cy={cy} rx={inner} ry={inner * SQUASH} fill="none" stroke={accent} strokeOpacity={0.45} strokeWidth={1.5} />
      {shadows.map((c) => (
        <Ellipse key={`${s(c.x)}:${s(c.y)}`} cx={c.x} cy={cy + c.y} rx={c.r} ry={c.r * SQUASH} fill="black" fillOpacity={0.34} />
      ))}
      {beam && <Path d={light} fill={`url(#${id}-beam)`} />}
    </Svg>
  );
}

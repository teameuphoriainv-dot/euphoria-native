/**
 * One stop on the Learn road: a round disc lying on the ground, seen from the same raised camera as
 * the block art, with a thick side wall.
 *
 * MECHANISM BORROWED (Brilliant's course path, from the owner's recording): stops are discs in
 * perspective, not flat circles; the current one is lit from above and the mascot stands on it;
 * locked ones are present but unlit. Colour, light and the mascot say where you are, so no label
 * has to.
 *
 * Drawing only. Progress, taps and labels stay in learn.tsx.
 */
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, Stop } from 'react-native-svg';

import { BlockArt, type BlockName } from '@/components/art/block-art';
import { shade } from '@/lib/course-accents';
import { useTheme } from '@/hooks/use-theme';

/** Height of the face over its width. Rounder than the block art's floor so a glyph still reads. */
export const DISC_TILT = 0.6;
export const discDepth = (width: number) => Math.round(width * 0.15);
export const discHeight = (width: number) => Math.round(width * DISC_TILT) + discDepth(width);

export type DiscState = 'done' | 'current' | 'locked' | 'open';

/** Glyphs drawn on a 24 box, white on the face. The lock is drawn in the muted text colour. */
const GLYPH: Record<DiscState, string | null> = {
  done: 'M5 12.5l4.6 4.6L19.4 7.300',
  current: 'M8.200 5.400a1 1 0 0 1 1.500-.86l9.600 5.960a1.500 1.500 0 0 1 0 2.600l-9.600 5.960a1 1 0 0 1-1.500-.86Z',
  locked: 'M7 11V8.500a5 5 0 0 1 10 0V11M6.500 11h11a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 18.500v-6A1.500 1.500 0 0 1 6.500 11Z',
  open: null,
};

export function TrailDisc({
  id,
  width,
  face,
  state,
  standing,
}: {
  /** Unique on the screen: SVG gradients are looked up by name. */
  id: string;
  width: number;
  face: string;
  state: DiscState;
  /** Object standing on the disc: the challenge and the end of the course. Replaces the glyph. */
  standing?: BlockName;
}) {
  const theme = useTheme();
  const depth = discDepth(width);
  const rx = width / 2 - 1;
  const ry = (width * DISC_TILT) / 2 - 1;
  const cx = width / 2;
  const cy = ry + 1;
  const locked = state === 'locked';
  const wall = `M ${String(cx - rx)} ${String(cy)} V ${String(cy + depth)} A ${String(rx)} ${String(ry)} 0 0 0 ${String(cx + rx)} ${String(cy + depth)} V ${String(cy)} Z`;
  const glyph = GLYPH[state];
  const g = width * 0.36;
  const art = width * 0.92;

  return (
    <View style={{ width, height: discHeight(width) }}>
      <Svg width={width} height={discHeight(width)} pointerEvents="none">
        <Defs>
          <LinearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={locked ? theme.cardElevated : shade(face, 0.2)} />
            <Stop offset="1" stopColor={locked ? theme.card : face} />
          </LinearGradient>
          <LinearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={shade(face, 0.62)} />
            <Stop offset="0.4" stopColor={shade(face, 0.42)} />
            <Stop offset="1" stopColor={shade(face, 0.68)} />
          </LinearGradient>
        </Defs>
        <Path d={wall} fill={locked ? theme.backgroundElement : `url(#${id}-wall)`} />
        <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id}-face)`} stroke={locked ? theme.border : 'white'} strokeOpacity={locked ? 1 : 0.38} strokeWidth={1.5} />
        <Ellipse cx={cx} cy={cy} rx={rx * 0.76} ry={ry * 0.76} fill="none" stroke={locked ? theme.border : 'white'} strokeOpacity={locked ? 0.7 : 0.24} strokeWidth={1.5} />
        {glyph && !standing && (
          <G transform={`translate(${String(cx - g / 2)} ${String(cy - (g * 0.86) / 2)}) scale(${String(g / 24)} ${String((g / 24) * 0.86)})`}>
            <Path
              d={glyph}
              fill={state === 'current' ? 'white' : 'none'}
              stroke={locked ? theme.mutedForeground : 'white'}
              strokeOpacity={locked ? 0.7 : 1}
              strokeWidth={state === 'done' ? 3.6 : 2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </G>
        )}
      </Svg>
      {standing && (
        <View pointerEvents="none" style={[styles.standing, { left: (width - art) / 2, bottom: discHeight(width) - cy - ry * 0.45 }]}>
          <BlockArt name={standing} size={art} style={locked ? styles.dim : undefined} />
        </View>
      )}
    </View>
  );
}

/** The cone of light over the current stop. Still: it marks a place, it does not ask for attention. */
export function TrailBeam({ id, color, width, height }: { id: string; color: string; width: number; height: number }) {
  const rx = width * 0.36;
  const ry = rx * DISC_TILT;
  const base = height - ry;
  const n = (v: number) => String(Math.round(v * 10) / 10);
  return (
    <Svg width={width} height={height} pointerEvents="none">
      <Defs>
        <LinearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0" />
          <Stop offset="1" stopColor={color} stopOpacity="0.42" />
        </LinearGradient>
      </Defs>
      <Path
        d={`M 0 0 H ${n(width)} L ${n(width / 2 + rx)} ${n(base)} A ${n(rx)} ${n(ry)} 0 0 1 ${n(width / 2 - rx)} ${n(base)} Z`}
        fill={`url(#${id}-beam)`}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  standing: { position: 'absolute' },
  dim: { opacity: 0.4 },
});

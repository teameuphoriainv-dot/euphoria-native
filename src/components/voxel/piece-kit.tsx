/**
 * What the five voxel players share: the eased scene, the picture with its sides, the labels pinned
 * onto it, and the row of figures under it. The app's side of the website's sceneKit.ts and frame.tsx.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { CLIP_MUTED } from '@/components/mobile-lesson/clickthrough/pixel-stage';
import { VoxelStage } from '@/components/voxel/voxel-stage';
import { fitPicture } from '@/lib/voxel-native/crop';
import type { Driver, Hands, Move, Point } from '@/components/voxel/hands';
import { LessonColors, LessonTypography } from '@/constants/lesson-design';
import { Radius } from '@/constants/theme';
import { slideTick } from '@/lib/feedback';
import { project, type VoxelCamera, type VoxelScene } from '@/lib/voxel/engine';
import type { Piece, Remark, Rows, SceneCtx, SceneFrame, SortZone, Tone } from '@/lib/voxel/interactive/kit';
import { spreadLabels } from '@/lib/voxel/interactive/spread';

/** What every player is given besides its spec. */
export interface PlayerProps {
  hands: Hands;
  /** Hands over whoever can say what the next right move is (null when the piece leaves). */
  setDriver: (d: Driver | null) => void;
  /** The picture's width in points. */
  width: number;
  /** The tallest the picture may be with its controls still on screen (roomFor). */
  room: number;
  /** A short phone: leave out what the picture already says. */
  tight: boolean;
  /** Called once, the first time the piece is solved. */
  onSolved: () => void;
  /** The player never speaks for itself: Atlas says every remark. */
  onRemark: (r: Remark | null) => void;
  onMiss: () => void;
  /** The learner touched the piece themselves. */
  onTouch: () => void;
}

/**
 * CONTRAST on LessonColors.card, the picture's ground: text 17.3:1, success 8.3:1,
 * warning 11.9:1, destructive 5.0:1, muted 10.7:1. scripts/voxel-scene-pin.mjs computes these.
 */
export const TONE: Record<Tone, string> = { good: LessonColors.success, bad: LessonColors.destructive, gold: LessonColors.warning, plain: LessonColors.text };
const DOT: Record<Tone, string> = { ...TONE, plain: LessonColors.accent };

/** A placed thing's age under Reduce Motion: long past landing, so it is drawn at rest. */
const LANDED = 99;

/** A soft tick each time a slider's value changes, whoever moved it. */
export function useSlideTick(value: unknown) {
  const before = useRef(value);
  useEffect(() => {
    if (before.current === value) return;
    before.current = value;
    slideTick();
  }, [value]);
}

/** When things were placed, for the drop the scene draws as they land. */
export function useAges() {
  const reduced = useReducedMotion();
  const at = useRef(new Map<string, number>());
  const mark = useCallback((id: string) => { at.current.set(id, performance.now()); }, []);
  // a thing with no mark was placed before this screen opened (Back, then forward), so it has landed
  const age = useCallback((id: string) => {
    const t = at.current.get(id);
    return reduced || t === undefined ? LANDED : (performance.now() - t) / 1000;
  }, [reduced]);
  return { mark, age };
}

/**
 * Keeps one drawing loop alive while state changes, and gives `ctx.ease` a damped spring per key.
 * Reduce Motion has no loop to step a spring, so there every value is simply at its goal.
 */
export function useEasedScene(draw: (t: number, ctx: SceneCtx) => SceneFrame, done: boolean): VoxelScene {
  const reduced = useReducedMotion();
  const live = useRef({ draw, done });
  useEffect(() => { live.current = { draw, done }; });
  const springs = useRef(new Map<string, { v: number; vel: number }>());
  const lastT = useRef(0);
  return useCallback((t: number) => {
    const dt = lastT.current ? Math.min(0.1, Math.max(0, t - lastT.current)) : 0;
    lastT.current = t;
    const stepped = new Set<string>();
    const ease = (key: string, target: number, stiffness = 80) => {
      if (reduced) return target;
      let s = springs.current.get(key);
      if (!s) { s = { v: target, vel: 0 }; springs.current.set(key, s); }
      if (!stepped.has(key)) {
        stepped.add(key);
        for (let k = 0; k < dt; k += 1 / 120) {
          const h = Math.min(1 / 120, dt - k);
          s.vel += (-stiffness * (s.v - target) - 1.4 * Math.sqrt(stiffness) * s.vel) * h;
          s.v += s.vel * h;
        }
      }
      return s.v;
    };
    return live.current.draw(t, { ease, done: live.current.done });
  }, [reduced]);
}

/** Below this much height for the card it closes up: an iPhone SE has about 390 in a lesson, a 16 about 510, a 17 Pro 536. */
export const TIGHT = 525;

/**
 * How tall a piece's picture may be on a card `view` points tall: what is left once Atlas has his two
 * lines, the Example tag and every control is on screen. Rows of 44pt controls with 8 between, plus the gaps around them.
 */
export function roomFor(piece: Piece, view: number, tagged: boolean): number {
  const says = (view < TIGHT ? 88 : 114) + (tagged ? 24 : 0);
  const rows = (n: number) => n * 52 + 2;
  switch (piece.kind) {
    case 'decide': return view - says - 64 - 10 - rows(1) - (view < TIGHT ? 0 : 32);
    case 'toggle': return view - says - 32 - rows(Math.ceil(piece.items.length / 2));
    case 'allocate': return view - says - 32 - rows(1);
    // these are asked with a sum to do, which is three lines on a small phone
    case 'scrub': return view - says - (view < TIGHT ? 22 : 0) - (piece.summary ? 32 : 0) - 58;
    // a short phone deals its tiles two rows at a time (sort-piece.tsx), under a prompt of up to three
    // lines, and a tile with an amount on it is taller than 44
    default: return view < TIGHT ? view - says - 22 - rows(2) - (piece.items.some((i) => i.detail) ? 12 : 0) : view - says - (piece.summary ? 32 : 0) - rows(Math.ceil(piece.items.length / 2.6));
  }
}

/** A still ctx, for asking a scene where its camera is without stepping any spring. */
export const stillCtx: SceneCtx = { ease: (_key, target) => target, done: false };

/** Reports the remark, fires onSolved once, and keeps the driver pointed at the latest `next`. */
export function usePlayer({ setDriver, onSolved, onRemark }: PlayerProps, solved: boolean, remark: Remark | null, next: () => Move | null) {
  const live = useRef({ onSolved, onRemark, remark, next });
  useEffect(() => { live.current = { onSolved, onRemark, remark, next }; });
  useEffect(() => { if (solved) live.current.onSolved(); }, [solved]);
  const key = remark ? `${remark.tone}|${remark.k}|${remark.text}` : '';
  useEffect(() => { live.current.onRemark(live.current.remark); }, [key]);
  useEffect(() => {
    setDriver({ next: () => live.current.next() });
    return () => setDriver(null);
  }, [setDriver]);
}

/** A title as a spoken sentence: 'Need or want?' already ends one. */
export const said = (title: string) => (/[.?!]$/.test(title) ? title : `${title}.`);

/** Which of `n` equal columns of the picture a point is over. */
export function columnAt(hands: Hands, p: Point, n: number): number | null {
  const r = hands.rect('stage');
  if (!r || p.x < r.x || p.x > r.x + r.w || p.y < r.y || p.y > r.y + r.h) return null;
  return Math.min(n - 1, Math.floor(((p.x - r.x) / r.w) * n));
}

/** A side's name on one line, which is what its header is until it has been measured, and the gap over it. */
const HEAD = 17;
const HEAD_TOP = 8;

interface PieceStageProps {
  /** The piece, for how much blank there is around its art (voxel-native/crop.ts). */
  id: string;
  hands: Hands;
  scene: VoxelScene;
  size: [number, number];
  width: number;
  /** The tallest the picture may be and still leave the controls on screen. */
  room?: number;
  /** Everything the picture shows, so a Reduce Motion frame is redrawn when it changes. */
  stamp: string;
  label: string;
  /** `value` is its running total. '' keeps the line's place, so the first total does not move the picture. */
  zones?: (SortZone & { value?: string })[];
  lit?: string | null;
  /** A tile is held: each side is a button that takes it. */
  onZone?: (id: string) => void;
  zoneAsk?: string;
  children?: ReactNode;
}

/** The picture, with its sides marked across it when it has any. */
export function PieceStage({ id, hands, scene, size, width, room, stamp, label, zones, lit, onZone, zoneAsk, children }: PieceStageProps) {
  const [heads, setHeads] = useState<Record<string, number>>({});
  const head = zones ? Math.max(HEAD, ...zones.map((z) => heads[z.id] ?? 0)) + HEAD_TOP : 0;
  const { drop, left, height, scale } = fitPicture(id, size, width, head, room);
  return (
    <View ref={hands.reg('stage')} collapsable={false} style={[styles.stage, { width, height }]}>
      <VoxelStage scene={scene} size={size} width={width * scale} stamp={stamp} label={label} style={{ marginTop: drop, marginLeft: left }} />
      {zones ? (
        // Spoken only while a side can be chosen: the picture's own label already says what is where,
        // and a second "Red flag" beside the button of that name is one VoiceOver stop too many.
        <View style={styles.zones} pointerEvents={onZone ? 'auto' : 'none'} accessibilityElementsHidden={!onZone} importantForAccessibility={onZone ? 'auto' : 'no-hide-descendants'}>
          {zones.map((z, i) => (
            <Pressable
              key={z.id}
              ref={hands.reg(`zone:${z.id}`)}
              disabled={!onZone}
              onPress={() => onZone?.(z.id)}
              accessible={!!onZone}
              accessibilityRole="button"
              accessibilityLabel={`${zoneAsk ?? ''} ${z.label}`.trim()}
              style={[styles.zone, i > 0 && styles.zoneRule, lit === z.id && styles.zoneLit, onZone && styles.zoneAsk]}
            >
              <View
                style={styles.zoneTop}
                onLayout={(e) => {
                  const h = Math.ceil(e.nativeEvent.layout.height);
                  setHeads((all) => (all[z.id] === h ? all : { ...all, [z.id]: h }));
                }}
              >
                <View style={styles.zoneHead}>
                  <View style={[styles.dot, { backgroundColor: DOT[z.tone ?? 'plain'] }]} />
                  <ThemedText style={styles.zoneLabel} numberOfLines={3} maxFontSizeMultiplier={1.3}>{z.label}</ThemedText>
                </View>
                {z.value === undefined ? null : <ThemedText style={[styles.zoneValue, { color: TONE[z.tone ?? 'plain'] }]} maxFontSizeMultiplier={1.3}>{z.value || ' '}</ThemedText>}
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
      {children}
    </View>
  );
}

/**
 * Labels that sit on things in the picture. Each starts on its own voxel and is moved the least that
 * keeps it inside the picture and off the others (spread.ts, the website's rule).
 */
export function PinnedLabels({ labels, cam, size, width, gap }: {
  labels: { key: string; at: [number, number, number]; node: ReactNode }[];
  cam: VoxelCamera;
  size: [number, number];
  width: number;
  gap: number;
}) {
  const [boxes, setBoxes] = useState<Record<string, { w: number; h: number }>>({});
  const height = (width * size[1]) / size[0];
  const spots = spreadLabels(labels.map((l) => {
    const [x, y] = project(cam, size[0], size[1], ...l.at);
    return { x: (x / size[0]) * width, y: (y / size[1]) * height, w: boxes[l.key]?.w ?? 60, h: boxes[l.key]?.h ?? 28 };
  }), width, height, gap);
  return labels.map((l, i) => {
    const b = boxes[l.key];
    return (
      <View
        key={l.key}
        style={[styles.pin, { left: spots[i].x - (b?.w ?? 60) / 2, top: spots[i].y - (b?.h ?? 28) / 2, opacity: b ? 1 : 0 }]}
        pointerEvents="box-none"
        onLayout={(e) => {
          const { width: w, height: h } = e.nativeEvent.layout;
          setBoxes((all) => (all[l.key]?.w === w && all[l.key]?.h === h ? all : { ...all, [l.key]: { w, h } }));
        }}
      >
        {l.node}
      </View>
    );
  });
}

/** A few figures under the picture, read left to right like a sum. */
export function Figures({ rows }: { rows?: Rows }) {
  if (!rows?.length) return null;
  return (
    <View style={styles.figures}>
      {rows.map((r) => (
        <View key={r.label} style={styles.figure} accessible accessibilityRole="text" accessibilityLabel={`${r.label}: ${r.value}`}>
          <ThemedText style={styles.figureLabel} maxFontSizeMultiplier={1.4}>{r.label}</ThemedText>
          <ThemedText style={[styles.figureValue, { color: TONE[r.tone ?? 'plain'] }]} maxFontSizeMultiplier={1.4}>{r.value}</ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { borderRadius: Radius.lg, overflow: 'hidden', backgroundColor: LessonColors.card },
  zones: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  zone: { flex: 1, alignItems: 'center', paddingTop: HEAD_TOP - 2, paddingHorizontal: 3, borderWidth: 2, borderColor: 'transparent' },
  zoneRule: { borderLeftWidth: StyleSheet.hairlineWidth, borderLeftColor: LessonColors.border },
  zoneLit: { backgroundColor: `${LessonColors.accent}2E`, borderColor: LessonColors.accent },
  // every edge the same: iOS refuses to draw a dashed border whose sides differ, and the rule above sets one
  zoneAsk: { borderWidth: 2, borderLeftWidth: 2, borderStyle: 'dashed', borderColor: LessonColors.accent, borderLeftColor: LessonColors.accent, borderRadius: Radius.md },
  zoneTop: { alignItems: 'center' },
  zoneHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  // Square, like a pixel (CONSTITUTION 5.5).
  dot: { width: 7, height: 7 },
  zoneLabel: { ...LessonTypography.smallBold, fontSize: 13, lineHeight: 17, color: LessonColors.text, flexShrink: 1, textAlign: 'center' },
  zoneValue: { ...LessonTypography.smallBold, fontSize: 13, lineHeight: 18 },
  pin: { position: 'absolute' },
  figures: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18, rowGap: 4 },
  // the words give way, never the amount: the net worth sum ran off both edges of an iPhone SE
  figure: { flexDirection: 'row', alignItems: 'baseline', gap: 6, maxWidth: '100%' },
  figureLabel: { ...LessonTypography.small, color: CLIP_MUTED, flexShrink: 1 },
  figureValue: { ...LessonTypography.smallBold, color: LessonColors.text },
});

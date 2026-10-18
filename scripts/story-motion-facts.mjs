/**
 * The renderer facts scripts/story-motion-pin.mjs plays its timelines with, read from the renderer's own
 * source: the easing curves (shared/motion/tokens.ts), LabelPill's pill size and timing
 * (story-overlays.tsx, lesson-design.ts, theme.ts and the label font's file), StoryVignette's fade cap and
 * the story card's Play button. Split out of the pin to keep it under 500 lines; nothing else imports it.
 *
 * LABEL PILLS ARE ESTIMATED, CONSERVATIVELY (node cannot lay text out): the text's advances from the
 * label font's own file, every digit as wide as the widest (this static DM Sans has no tabular figures),
 * no kerning (it only tightens), at LabelPill's Dynamic Type cap, plus padding and border. Every input is
 * read from story-overlays.tsx, lesson-design.ts and theme.ts, so a restyled pill moves the estimate.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/*
 * ONE PHONE SCALE. The pin plays every card at 4x and no other scale. That holds because StoryPlayer's
 * stage bleeds STAGE_BLEED through the card's padding (a 375pt phone measures 343pt, and 4 x 80 is 320)
 * and storyScale never goes past 4, in an iPhone-only app. Before the bleed (2026-10-15) a 375pt phone
 * measured 311pt and drew at 3x, where IF1 had 24 overlaps this pin never played. scaleGuard pins each fact.
 */
export const SCALE_FILES = {
  stage: 'src/components/mobile-lesson/parts/story-stage.tsx',
  story: 'src/components/mobile-lesson/parts/story-card.tsx',
  toggle: 'src/components/mobile-lesson/parts/toggle-scene-card.tsx',
};
export const readScaleSources = (root) => Object.fromEntries(Object.entries(SCALE_FILES).map(([k, rel]) => [k, readFileSync(join(root, rel), 'utf8')]));
export const SCALE_NOTE = '4x is the only phone scale: StoryPlayer bleeds STAGE_BLEED through the card padding (375pt phones measure 343pt) and storyScale caps at 4, so cards play at 4x only';
/** The facts behind playing at 4x only. Pure: the selftest feeds it broken copies. */
export function scaleGuard(src) {
  const P = [];
  if (!/Math\.min\(4, Math\.floor\(width \/ STORY_W\)\)/.test(src.story)) P.push(`scale: storyScale no longer caps at 4 (${SCALE_FILES.story}), so a card can draw at a scale this pin never plays`);
  if (!/playerStage: \{[^}]*marginHorizontal: -STAGE_BLEED\b/.test(src.stage)) P.push(`scale: playerStage lost marginHorizontal: -STAGE_BLEED (${SCALE_FILES.stage}), so a 375pt phone draws at 3x`);
  for (const k of ['story', 'toggle']) if (!/\bwrap: \{[^}]*paddingHorizontal: STAGE_BLEED\b/.test(src[k])) P.push(`scale: the card wrap in ${SCALE_FILES[k]} no longer pads by STAGE_BLEED, so the stage bleed no longer reaches the screen edge`);
  return P;
}

/** A CSS-style cubic bezier, solved the way Reanimated's Easing.bezier solves it (Newton, then bisection). */
function bezier(x1, y1, x2, y2) {
  const [cx, cy] = [3 * x1, 3 * y1];
  const [bx, by] = [3 * (x2 - x1) - cx, 3 * (y2 - y1) - cy];
  const [ax, ay] = [1 - cx - bx, 1 - cy - by];
  const [X, Y] = [(s) => ((ax * s + bx) * s + cx) * s, (s) => ((ay * s + by) * s + cy) * s];
  return (p) => {
    if (p <= 0 || p >= 1) return p <= 0 ? 0 : 1;
    let s = p;
    for (let i = 0, d = 1; i < 8 && Math.abs(X(s) - p) > 1e-7 && Math.abs((d = (3 * ax * s + 2 * bx) * s + cx)) > 1e-6; i += 1) s -= (X(s) - p) / d;
    if (Math.abs(X(s) - p) <= 1e-7) return Y(s);
    let [lo, hi] = [0, 1];
    for (let i = 0; i < 50 && Math.abs(X((s = (lo + hi) / 2)) - p) > 1e-7; i += 1) [lo, hi] = X(s) < p ? [s, hi] : [lo, s];
    return Y(s);
  };
}
/** Advance width, in ems, of each character in a TrueType font: its cmap (format 4) and hmtx tables. */
function advances(buf) {
  const u16 = (o) => buf.readUInt16BE(o);
  const tab = {};
  for (let i = 0; i < u16(4); i += 1) tab[buf.toString('latin1', 12 + 16 * i, 16 + 16 * i)] = buf.readUInt32BE(20 + 16 * i);
  let sub = 0;
  for (let i = 0, r = tab.cmap + 4, o; i < u16(tab.cmap + 2); i += 1, r += 8) if (u16((o = tab.cmap + buf.readUInt32BE(r + 4))) === 4 && (u16(r) === 0 || (u16(r) === 3 && u16(r + 2) === 1))) sub = o;
  if (!sub) throw new Error('no Unicode cmap');
  const n = u16(sub + 6) / 2;
  const glyph = (c) => {
    const s = Array.from({ length: n }, (_, k) => k).find((k) => u16(sub + 14 + 2 * k) >= c);
    const start = s === undefined ? Infinity : u16(sub + 16 + 2 * n + 2 * s);
    if (start > c) return 0;
    const [delta, at] = [buf.readInt16BE(sub + 16 + 4 * n + 2 * s), sub + 16 + 6 * n + 2 * s];
    const g = u16(at) ? u16(at + u16(at) + 2 * (c - start)) : c;
    return g ? (g + delta) & 0xffff : 0;
  };
  const memo = new Map();
  return (ch) => memo.get(ch) ?? memo.set(ch, u16(tab.hmtx + 4 * Math.min(glyph(ch.codePointAt(0)), u16(tab.hhea + 34) - 1)) / u16(tab.head + 18)).get(ch);
}
/** Every renderer fact the model leans on, read from source so a retuned curve or a restyled pill moves the model. Never a silent default. */
export function rendererFacts(root, S) {
  const read = (rel) => readFileSync(join(root, rel), 'utf8');
  const P = [];
  const [tokens, overlays, design, theme, vignette, card] = ['src/shared/motion/tokens.ts', 'src/components/mobile-lesson/parts/story-overlays.tsx', 'src/constants/lesson-design.ts',
    'src/constants/theme.ts', 'src/components/mobile-lesson/parts/story-vignette.tsx', 'src/components/mobile-lesson/parts/story-card.tsx'].map(read);
  const grab = (what, text, re) => re.exec(text) ?? (P.push(`story-motion-pin cannot read ${what} from the source; update the pin with that change`), null);
  for (const k of ['STORY_FEATHER_PX', 'QUESTION_FEATHER_PX']) if (typeof S[k] !== 'number') P.push(`story-motion-pin cannot find ${k} in parts/story.ts`);
  const ease = { linear: (p) => p };
  for (const [k, name] of [['enter', 'enter'], ['inOut', 'inOut'], ['exit', 'exitCurve']]) ease[k] = bezier(...(grab(`Ease.${name}`, tokens, new RegExp(`${name}: Easing\\.bezier\\(([^)]*)\\)`))?.[1] ?? '0,0,1,1').split(',').map(Number));
  grab("LabelPill's fade-out the moment its words change", overlays, /if \(visible\.current\) opacity\.set\(withTiming\(0, \{ duration: LABEL_OUT_MS/);
  const pill = grab("LabelPill's style", overlays, /\bpill: \{([^}]*)\}/)?.[1] ?? '';
  const num = (k) => Number(new RegExp(`${k}: (\\d+)`).exec(pill)?.[1] ?? NaN);
  const type = grab("the label's text style", overlays, /pillText: \{ \.\.\.LessonTypography\.(\w+)/)?.[1];
  const style = type ? grab(`LessonTypography.${type}`, design, new RegExp(`\\b${type}: \\{ fontFamily: Fonts\\.(\\w+), fontSize: (\\d+), lineHeight: (\\d+)`)) : null;
  const weight = style ? grab(`Fonts.${style[1]}`, theme, new RegExp(`\\b${style[1]}: 'DMSans_(\\w+)'`))?.[1] : null;
  let em = () => NaN;
  try { em = advances(readFileSync(join(root, `node_modules/@expo-google-fonts/dm-sans/${String(weight)}/DMSans_${String(weight)}.ttf`))); } catch (e) { P.push(`story-motion-pin cannot read the label font DMSans_${String(weight)}: ${String(e?.message ?? e)}`); }
  const pillSize = { padX: num('paddingHorizontal'), padY: num('paddingVertical'), border: num('borderWidth'), size: Number(style?.[2] ?? NaN), line: Number(style?.[3] ?? NaN),
    cap: Number(grab("LabelPill's Dynamic Type cap", overlays, /numberOfLines=\{1\} maxFontSizeMultiplier=\{([\d.]+)\}/)?.[1] ?? NaN) };
  if (Object.values(pillSize).some(Number.isNaN)) P.push("story-motion-pin cannot size a label pill: LabelPill's padding, border, font size or cap moved");
  return { P, ease, pill: { ...pillSize, em }, labelOutMs: Number(grab('LABEL_OUT_MS', overlays, /const LABEL_OUT_MS = (\d+)/)?.[1] ?? 100),
    // StoryVignette never fades more than this share of a side, so a thin strip's fade can be narrower.
    fadeCap: Number(grab("StoryVignette's fade cap", vignette, /Math\.min\(([\d.]+), \(feather \* scale\) \/ height\)/)?.[1] ?? 0.2),
    // Autoplay can run whenever the story card shows Play (ClipControls' default), whatever spec.autoplay says.
    playButton: !/showPlay=\{false\}/.test(grab("the story card's ClipControls", card, /<ClipControls\b[^>]*>/)?.[0] ?? ''),
  };
}

/* ── people drawn into a frame ────────────────────────────────────────────────────────────────────── */

const ink = (c) => c !== '.' && c !== ' ';
/**
 * Where `rows`, stamped into `base` with its top-left at `at`, still shows, or null. A row shows when most
 * of it matches (rows the IF1 counter hides match only by chance: the keeper's boots, 4 of 8), and the
 * figure is there when at least half its pixels sit in showing rows.
 */
export function figureAt(base, rows, at) {
  const lines = rows.map((row, y) => [...row].flatMap((c, x) => (ink(c) ? [{ x, y, on: base[at.y + y]?.[at.x + x] === c }] : [])));
  const shown = lines.flatMap((r) => (r.filter((p) => p.on).length * 2 > r.length ? r : []));
  if (!shown.length || shown.length * 2 < lines.flat().length) return null;
  const [xs, ys] = [shown.map((p) => p.x), shown.map((p) => p.y)];
  return { x0: at.x + Math.min(...xs), y0: at.y + Math.min(...ys), x1: at.x + Math.max(...xs) + 1, y1: at.y + Math.max(...ys) + 1 };
}

/**
 * Every pose of every [name, sprite] (its rows and each frame, plain and mirrored) drawn anywhere in `base`,
 * partly off the canvas too, by figureAt. Three of eight pixels spread over a pose must match before the
 * full test runs, so a frame scans in milliseconds. A hit overlapping an earlier one is the same person (a
 * walk pose matches the body of its still), so the first is kept.
 */
export function findFigures(base, sprites) {
  const [H, W] = [base.length, base[0]?.length ?? 0];
  const hits = [];
  for (const [name, sprite] of sprites) {
    const poses = new Set([sprite.rows, ...(sprite.frames ?? [])].flatMap((rows) => [rows.join('\n'), rows.map((r) => [...r].reverse().join('')).join('\n')]));
    for (const rows of [...poses].map((p) => p.split('\n'))) {
      const lines = rows.map((row, y) => [y, [...row].flatMap((c, x) => (ink(c) ? [[x, c]] : []))]).filter(([, l]) => l.length);
      const dots = lines.flatMap(([y, l]) => l.map(([x, c]) => [x, y, c]));
      if (!dots.length) continue;
      const sample = Array.from({ length: 8 }, (_, k) => dots[Math.floor((k * dots.length) / 8)]);
      for (let y = 1 - rows.length; y < H; y += 1) for (let x = 1 - rows[0].length; x < W; x += 1) {
        let [on, k] = [0, 0];
        for (; k < sample.length && on + sample.length - k >= 3; k += 1) if (base[y + sample[k][1]]?.[x + sample[k][0]] === sample[k][2]) on += 1;
        if (on < 3) continue;
        // figureAt's own test without its allocations; figureAt then runs only on a real hit, for the box.
        let shown = 0;
        for (const [py, line] of lines) {
          let m = 0;
          for (const [px, c] of line) if (base[y + py]?.[x + px] === c) m += 1;
          if (m * 2 > line.length) shown += line.length;
        }
        if (shown * 2 < dots.length) continue;
        const box = figureAt(base, rows, { x, y });
        if (box && !hits.some((h) => Math.min(h.box.x1, box.x1) > Math.max(h.box.x0, box.x0) && Math.min(h.box.y1, box.y1) > Math.max(h.box.y0, box.y0))) hits.push({ name, box });
      }
    }
  }
  return hits;
}

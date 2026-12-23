#!/usr/bin/env node
/**
 * Story motion (native lessons): every story beat and toggle state played on a timeline, failing on the
 * collisions a resting picture never shows.
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/story-motion-pin.mjs [--allowed]   (--allowed lists the deliberate contacts)
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/story-motion-pin.mjs --selftest
 *
 * WHY (owner, 2026-10-15): "make sure the stories are clean and polished, and the animations don't have any
 * overlaps". story-cards-pin checks each beat's RESTING picture; what a learner sees DURING a beat went
 * unchecked (a coin flying through the label of the state it is leaving, two customers in one spot).
 *
 * PLAYED THE WAY THE RENDERER PLAYS IT: actorTrack (parts/story-track.ts) folded as StoryStage's run() folds
 * it (a segment that starts while the last still runs waits for it), on the beziers in tokens.ts, through
 * ActorView's carry, gone and walk-clock branches and Copy's stamp-in; labels as LabelPill swaps them, tiles
 * as StripLayer tweens them. A story beat plays from the beat before, a toggle state on arrival
 * (ARRIVAL_DELAY_MS later) and from every other state, every SAMPLE_MS to rest. A question scene is a still.
 *
 * WHAT FAILS (an element counts while its opacity is over VISIBLE_MIN; boxes are opaque bounding boxes):
 *   characters  two characters overlap, ever. A character is an actor whose `${id}-walk` frames differ
 *               (legs that move): `bill-walk` is the bill twice, riding the walk clock in Maya's hand.
 *   label       a label overlaps an actor, the strip's tiles or (`labels`) another label: a figure never
 *               sits on the thing it names, or on another figure.
 *   copies      two copies of a count overlap: the learner counts them.
 *   contact     a prop touches another actor, unless it is a deliberate contact below.
 *   feather     at rest, an actor, label or the strip reaches into the faded margin (STORY_FEATHER_PX on a
 *               card; QUESTION_FEATHER_PX on a question scene, whose top and bottom are its band's).
 *               StoryVignette draws it see-through: a tile with a faded foot reads as a shorter tile.
 *   reading     on autoplay (the story card's Play), a caption gets under READ_WPM words a minute AFTER
 *               its beat's motion lands: while things move, the eye is on them.
 *   walk        a walking cue on an actor with no walk frames: ActorView hides the still while the walk
 *               clock runs, so it vanishes for the whole walk.
 *   figure      a character overlaps a person drawn INTO the frame art: FIGURES, or any cast.ts sprite found in it.
 *   strip       a character overlaps a strip tile: the chart drew over a customer's legs (2026-10-15). A
 *               prop may (the coin drops into her tile).
 *   atlas       a question scene casts Atlas: the lesson's floating one is already on that screen.
 *   scale       a fact behind playing at 4x only drifts (scaleGuard, story-motion-facts.mjs).
 *
 * DELIBERATE CONTACT, the only touching a prop may do:
 *   carried     a prop and a character with one start, length, gait and offset from `from` to `at`: the
 *               bill in Maya's hand as she walks in. Derived from the cues.
 *   held        contact with a character's hand (handOf) from the moment the prop appears, while it lasts:
 *               the bill she holds at the ticket window, a coin leaving her hand.
 *   contained   CONTAINERS: a prop dropped into a container actor, its last move landing with its centre
 *               inside the container, then exiting or ghosting. Passing over the closed drawer on the way,
 *               or just lying on it, is still a collision.
 *   revealed    CONTAINERS: a prop that APPEARS in place (an enter with no `from`) with its centre inside
 *               the container, after the container's own last move has finished: the bill still in the
 *               open drawer a year later (IF1 story beat 3). Appearing before the drawer opens is a collision.
 *   effect      an actor whose still is empty (the glint) is light ON a thing: it may touch actors.
 *
 * Label pills are estimated conservatively (story-motion-facts.mjs). Scene px = points / scale: SCALE on a
 * card (the only phone scale, scaleGuard), QUESTION_SCENE_MAX_SCALE on a question scene.
 *
 * NOT PLAYED: a chip tapped mid-change (the stage cuts to the new state's start), and the outgoing picture
 * of a frame change, which dips out in 150ms under the new one instead of sharing the stage.
 */
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imported = (rel) => import(pathToFileURL(join(ROOT, rel)).href);

const STORIES = await imported('src/lib/pixel/stories/index.ts');
const S = await imported('src/lib/mobile-lesson/parts/story.ts');
const { actorTrack } = await imported('src/lib/mobile-lesson/parts/story-track.ts');
const T = await imported('src/lib/mobile-lesson/parts/toggle.ts');
const { ACTOR_ENTER_MS, ACTOR_EXIT_MS, ACTOR_SLIDE_MS, BEAT_MOTION_MAX_MS } = await imported('src/lib/mobile-lesson/parts/scene.ts');
const { BEAT_MAX_MS, beatHoldMs, STAMP_STAGGER_MS } = await imported('src/lib/mobile-lesson/clickthrough/timing.ts');
const N = await imported('src/lib/native-lessons/index.ts');
// Question scenes are new (2026-10-15). If this module goes while a lesson still uses `scene`, that is reported.
const QS = await imported('src/lib/mobile-lesson/parts/question-scene.ts').catch(() => null);
const { ifGardener } = await imported('src/lib/pixel/scenes/if-kit-a.ts');
const { KEEPER } = await imported('src/lib/pixel/stories/if1-places.ts');
const CAST = Object.entries(await imported('src/lib/pixel/stories/cast.ts')).filter(([, v]) => Array.isArray(v?.rows));
const [W, H] = [S.STORY_W, S.STORY_H];
/** Points per scene pixel: the 320 x 240 stage on an iPhone 17 (storyScale in story-card.tsx). */
const SCALE = 4;
/** 4ms, not a 33ms video frame: Ease.enter covers about a third of a move in its first 33ms, so on that grid a coin steps clean over a label. */
const SAMPLE_MS = 4;
/** Under 10% opacity a pill or sprite is a trace on the dark canvas, not an object the eye reads. */
const VISIBLE_MIN = 0.1;
/** The owner's floor for silent reading on autoplay (2026-10-15). */
const READ_WPM = 230;
/** An outstretched hand is a pixel or two at the sprite's edge; a body's edge column is ten or more. */
const HAND_MAX_PX = 3;
const REST = Number.POSITIVE_INFINITY;
const TRANSPARENT = new Set(['.', ' ']);
/*
 * CONTAINERS, hand-listed per art: only the picture knows a drawer is something a bill goes into.
 *   if1  the drawer takes the bill: Maya drops her bill into the open desk drawer, which closes as it goes
 *        (story beat 1). The art's `order` draws the bill over the drawer so it reads as inside.
 */
const CONTAINERS = { if1: [['drawer', 'bill']] };
/*
 * FIGURES: people drawn INTO the frame art, which no actor may walk over. They are pixels, not actors, so
 * each is its own sprite at the spot the art stamps it, and a frame has it where at least half its pixels
 * survive in the composed base (114 of 159 in stand and stand-rain; 16 at most elsewhere). Skin palette keys
 * were not reliable: they differ per kit, customer-a is recoloured INTO the keeper's J, and a face is not a
 * figure's whole body.
 *   if1  the Sunny Juice keeper (ifGardener at KEEPER, if1-places.ts), behind the counter.
 * The shared cast needs no entry: findFigures finds Deon in IF4's garage and driveways on its own.
 */
const FIGURES = { if1: [{ name: 'the keeper', sprite: ifGardener, at: KEEPER }] };

/* ── the renderer's facts, read from its source (story-motion-facts.mjs) ────────────────────────── */

const { rendererFacts, readScaleSources, scaleGuard, SCALE_NOTE, figureAt, findFigures } = await imported('scripts/story-motion-facts.mjs');
const FACTS = rendererFacts(ROOT, S);

/* ── time and art ─────────────────────────────────────────────────────────────────────────────────── */

const ease = (e, p) => FACTS.ease[e](Math.max(0, Math.min(1, p)));
const tween = (from, to, ms, e, t) => (t <= 0 ? from : from + (to - from) * ease(e, ms > 0 ? t / ms : 1));
/** One property's segments at time t, folded as story-stage.tsx's run() plays them: a segment waits for the last. */
function seqAt(start, segs, t) {
  let [v, cursor] = [start, 0];
  for (const s of [...segs].sort((a, b) => a.atMs - b.atMs)) {
    const begin = Math.max(cursor, s.atMs);
    if (t < begin) return v;
    if (s.ms > 0 && t < begin + s.ms) return v + (s.to - v) * ease(s.ease, (t - begin) / s.ms);
    [v, cursor] = [s.to, begin + s.ms];
  }
  return v;
}
const foldEnd = (segs) => [...segs].sort((a, b) => a.atMs - b.atMs).reduce((c, s) => Math.max(c, s.atMs) + s.ms, 0);
/** The opaque bounding box of some sprite rows, from their top-left; null when nothing is drawn. */
function inkOf(rows) {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -1, -1];
  (rows ?? []).forEach((row, y) => [...row].forEach((c, x) => {
    if (!TRANSPARENT.has(c)) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x + 1), Math.max(y1, y + 1)];
  }));
  return x1 < 0 ? null : { x0, y0, x1, y1 };
}
const isCharacter = (art, id) => (art.actors[`${id}-walk`]?.frames ?? []).some((f, _, all) => f.join('\n') !== all[0].join('\n'));
/** A character's hand: its outermost column on the side where that column is shortest (the outstretched arm). */
function handOf(sprite) {
  const ink = inkOf(sprite?.rows);
  const col = (x) => sprite.rows.flatMap((row, y) => (TRANSPARENT.has(row[x] ?? '.') ? [] : [y]));
  const side = ink && [ink.x0, ink.x1 - 1].map((x) => ({ x, ys: col(x) })).filter((s) => s.ys.length <= HAND_MAX_PX).sort((a, b) => a.ys.length - b.ys.length)[0];
  return side ? { x0: side.x, x1: side.x + 1, y0: Math.min(...side.ys), y1: Math.max(...side.ys) + 1 } : null;
}

/* ── one moment on stage ──────────────────────────────────────────────────────────────────────────── */

const hit = (a, b) => Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 1e-9 && Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 1e-9;
const shift = (b, at) => ({ x0: b.x0 + at.x, y0: b.y0 + at.y, x1: b.x1 + at.x, y1: b.y1 + at.y });
const union = (bs) => ({ x0: Math.min(...bs.map((b) => b.x0)), y0: Math.min(...bs.map((b) => b.y0)), x1: Math.max(...bs.map((b) => b.x1)), y1: Math.max(...bs.map((b) => b.y1)) });
/** An actor element: the parts drawn at `at` ([rows, opacity]), swollen about the view's centre as RN scales. */
function drawn(e, parts, swell = 1) {
  const seen = parts.filter(([rows, a]) => a > VISIBLE_MIN && inkOf(rows));
  if (!seen.length) return [];
  const [w, h, map] = [seen[0][0][0].length, seen[0][0].length, (p, c, len) => c + len / 2 + (p - len / 2) * swell];
  const box = union(seen.map(([rows]) => inkOf(rows)).map((b) => ({ x0: map(b.x0, e.at.x, w), y0: map(b.y0, e.at.y, h), x1: map(b.x1, e.at.x, w), y1: map(b.y1, e.at.y, h) })));
  return [{ ...e, rows: seen[0][0], box, alpha: Math.max(...seen.map(([, a]) => a)) }];
}
function actorEls(tl, id, t) {
  const [art, sprite] = [tl.art, tl.art.actors[id]];
  if (!sprite) return [];
  const cues = tl.cast.filter((c) => c.actor === id);
  const [prev, carry] = [tl.prev?.[id], tl.carry.has(id)];
  const track = actorTrack(cues, art, { carry, sprite });
  const [r, still] = [track.rest, { swell: 1, walk: -1, play: -1 }];
  let v;
  if (!cues.length) {
    // ActorView's `gone`: not in this beat or state, so it fades where it stood, drawn as one sprite.
    if (!prev?.visible) return [];
    v = { ...still, x: prev.at.x, y: prev.at.y, op: 1 - ease('exit', t / ACTOR_EXIT_MS), ghost: prev.ghosted ? 1 : 0 };
  } else if (track.still && carry) {
    // ActorView's carry branch: standing in a picture that stays, it drifts to its new spot.
    v = { ...still, x: tween(prev.at.x, r.at.x, ACTOR_SLIDE_MS, 'enter', t), y: tween(prev.at.y, r.at.y, ACTOR_SLIDE_MS, 'enter', t),
      op: tween(1, r.visible ? 1 : 0, ACTOR_ENTER_MS, 'enter', t), ghost: tween(prev.ghosted ? 1 : 0, r.ghosted ? 1 : 0, S.GHOST_MS, 'enter', t) };
  } else {
    v = { x: seqAt(track.start.x, track.x, t), y: seqAt(track.start.y, track.y, t), op: seqAt(track.start.opacity, track.opacity, t),
      ghost: seqAt(track.start.ghost, track.ghost, t), swell: seqAt(1, track.swell, t), walk: seqAt(-1, track.walk, t), play: seqAt(-1, track.play, t) };
  }
  // The renderer translates by whole points: Math.round(x * scale).
  const at = { x: Math.round(v.x * tl.scale) / tl.scale, y: Math.round(v.y * tl.scale) / tl.scale };
  const alpha = v.op * (tl.fade ? ease('inOut', t / S.FRAME_FADE_MS) : 1);
  const base = { actor: id, character: isCharacter(art, id), effect: !inkOf(sprite.rows) };
  const ghostSprite = art.actors[r.ghostSprite ?? cues.find((c) => c.ghostSprite)?.ghostSprite];
  if (track.count && cues.length) {
    const { n, perRow, gap, atMs, instant } = track.count;
    return Array.from({ length: n }, (_, k) => {
      // Copy: stamped in with a one-pixel rise, and crossfading into its ghost when told.
      const lit = instant ? 1 : ease('enter', (t - atMs - k * STAMP_STAGGER_MS) / S.COUNT_IN_MS);
      const turn = track.ghostCopies.find((g) => g.index === k);
      const g = turn && turn.ms > 0 ? ease('enter', (t - turn.atMs) / turn.ms) : carry ? tween(prev?.ghostCopies?.includes(k) ? 1 : 0, turn ? 1 : 0, S.GHOST_MS, 'enter', t) : turn ? 1 : 0;
      const rise = Math.round((1 - lit) * S.COUNT_RISE_PX * tl.scale) / tl.scale;
      const p = S.copyAt({ x: at.x, y: at.y + rise }, k, { perRow, gap }, { w: sprite.rows[0].length, h: sprite.rows.length });
      return drawn({ ...base, key: `${id}#${String(k)}`, name: `${id} copy ${String(k + 1)}`, kind: 'copy', at: p }, [[sprite.rows, alpha * lit * (1 - g)], [ghostSprite?.rows, alpha * lit * g]]);
    }).flat();
  }
  // StillG shows while neither clock runs; a clock shows its frame only when the sprite has two or more.
  const clock = (s, c) => (c >= 0 && (s?.frames?.length ?? 0) > 1 ? [[s.frames[Math.floor(c) % s.frames.length], alpha * (1 - v.ghost)]] : []);
  const parts = [...(v.walk < 0 && v.play < 0 ? [[sprite.rows, alpha * (1 - v.ghost)]] : []), ...clock(sprite, v.play), ...clock(art.actors[`${id}-walk`], v.walk), [ghostSprite?.rows, alpha * v.ghost]];
  return drawn({ ...base, key: id, name: id, kind: 'actor', at }, parts, v.swell);
}
/** LabelPill, by id: new words for an id crossfade in place once the picture lands; a dropped id leaves at once. */
function labelEls(tl, t) {
  const { padX, padY, border, size, line, cap, em } = FACTS.pill;
  const digit = Math.max(...[...'0123456789'].map(em));
  const box = (l) => {
    const text = [...l.text].reduce((s, ch) => s + (/\d/.test(ch) ? digit : em(ch)), 0) * size * cap;
    return { x0: l.at.x, y0: l.at.y, x1: l.at.x + (Math.ceil(text) + 2 * (padX + border)) / tl.scale, y1: l.at.y + (line * cap + 2 * (padY + border)) / tl.scale };
  };
  const [out, swapAt] = [FACTS.labelOutMs, Math.max(FACTS.labelOutMs, tl.labelsAt)];
  return [...new Set([...(tl.prevLabels ?? []), ...tl.labels].map((l) => l.id))].flatMap((id) => {
    const [p, l] = [tl.prevLabels?.find((q) => q.id === id), tl.labels.find((q) => q.id === id)];
    const arrive = (from) => ease('enter', (t - from) / S.LABEL_IN_MS);
    let [shown, a] = [l, 1];
    if (!p) a = arrive(tl.labelsAt);
    else if (!l) [shown, a] = [p, 1 - ease('exit', t / ACTOR_EXIT_MS)];
    // Changed words or spot: the old pill fades out at once, over `out`; the new one arrives at swapAt (2026-10-15).
    else if (p.text !== l.text || p.tone !== l.tone || p.at.x !== l.at.x || p.at.y !== l.at.y) [shown, a] = t < swapAt ? [p, 1 - ease('exit', t / out)] : [l, arrive(swapAt)];
    // Keyed by its words too: "Her piece: $120" leaving and "Her piece: $100" arriving are two different pills.
    return shown && a > VISIBLE_MIN ? [{ key: `label:${id}:${shown.text}`, name: `label "${shown.text}"`, kind: 'label', box: box(shown), alpha: a }] : [];
  });
}
/** StripLayer: the tiles tween from the last state's height, monotonically; outlines join once they fade in. */
function stripEls(tl, t) {
  const s = tl.strip;
  if (!s?.state) return [];
  const h = s.prev ? tween(s.prev.h, s.state.h, T.STRIP_MS, 'enter', t - s.at) : s.state.h;
  const [up, down] = [['ghostUpAt', 'ghostUp'], ['ghostDownAt', 'ghostDown']].map(([when, k]) => (s[when] >= 0 && t >= s[when] ? (s.state[k] ?? 0) : 0));
  const { at, count, tileW, gap } = s.spec;
  return [{ key: 'strip', name: 'the strip', kind: 'strip', alpha: 1, box: { x0: at.x, y0: at.y - Math.max(h, up, down), x1: at.x + count * tileW + (count - 1) * gap, y1: at.y } }];
}
const figureBoxes = new WeakMap();
/** People this frame draws (FIGURES at their spots, the cast wherever it is), fading in with their picture. */
function figureEls(tl, t) {
  const frame = tl.art.frames[tl.frame];
  if (!frame) return [];
  if (!figureBoxes.has(frame)) {
    const listed = (FIGURES[tl.art.id] ?? []).flatMap(({ name, sprite, at }) => ((box) => (box ? [{ name, box }] : []))(figureAt(frame.base.rows, sprite.rows, at)));
    figureBoxes.set(frame, [...listed, ...findFigures(frame.base.rows, CAST)].map(({ name, box }) => ({ key: `figure:${name}@${String(box.x0)},${String(box.y0)}`, name: `${name} (drawn in the frame)`, kind: 'figure', box })));
  }
  const alpha = tl.fade ? ease('inOut', t / S.FRAME_FADE_MS) : 1;
  return alpha > VISIBLE_MIN ? figureBoxes.get(frame).map((e) => ({ ...e, alpha })) : [];
}

const sampleAt = (tl, t) => [...[...new Set([...S.actorsOf(tl.cast), ...Object.keys(tl.prev ?? {})])].flatMap((id) => actorEls(tl, id, t)), ...labelEls(tl, t), ...stripEls(tl, t), ...figureEls(tl, t)];

/* ── a timeline, judged ───────────────────────────────────────────────────────────────────────────── */

function pairKind(A, B) {
  if (A.kind === 'label' || B.kind === 'label') return A.kind === B.kind ? 'labels' : 'label';
  if (A.kind === 'strip' || B.kind === 'strip') return A.character || B.character ? 'strip' : null;
  // Props may meet a drawn-in figure (a coin handed to the keeper); a character may not stand on one.
  if (A.kind === 'figure' || B.kind === 'figure') return A.character || B.character ? 'figure' : null;
  if (A.actor === B.actor) return A.kind === 'copy' ? 'copies' : null;
  if (A.character && B.character) return 'characters';
  return A.effect || B.effect ? null : 'contact';
}
/** carried: the window in which `prop` rides with `carrier`, from two moves with one timing and one offset. */
function carryWindow(tl, prop, carrier) {
  const moves = (id) => tl.cast.filter((c) => c.actor === id && !c.instant && (c.do === 'enter' || c.do === 'slide') && c.from && c.at);
  for (const p of moves(prop)) for (const c of moves(carrier)) {
    const same = S.cueStartMs(p) === S.cueStartMs(c) && S.cueDurationMs(p, tl.art) === S.cueDurationMs(c, tl.art) && !!p.walk === !!c.walk;
    if (same && p.from.x - c.from.x === p.at.x - c.at.x && p.from.y - c.from.y === p.at.y - c.at.y) return [S.cueStartMs(c), S.cueEndMs(c, tl.art)];
  }
  return null;
}
function allowance(tl, r, times, firstSeen) {
  if (r.kind !== 'contact') return null;
  const [prop, other] = r.A.character ? [r.B, r.A] : [r.A, r.B];
  if (other.character) {
    const win = carryWindow(tl, prop.actor, other.actor);
    if (win && times[r.i0] >= win[0] && times[r.i0] <= win[1]) return 'carried';
    const hand = handOf(tl.art.actors[other.actor]);
    if (hand && r.i0 === firstSeen[prop.key] && hit(prop.box, shift(hand, other.at))) return 'held';
  }
  for (const [holder, item] of CONTAINERS[tl.art.id] ?? []) {
    const p = [r.A, r.B].find((e) => e.actor === item);
    if (!p || ![r.A, r.B].some((e) => e.actor === holder)) continue;
    // Dropped in: its last move lands with its centre inside the holder, then it exits or ghosts, still inside.
    const land = Math.max(...tl.cast.filter((c) => c.actor === item && !c.instant && (c.do === 'enter' || c.do === 'slide')).map((c) => S.cueEndMs(c, tl.art)));
    const [h, it] = [holder, item].map((id) => actorEls(tl, id, land)[0]?.box);
    const [cx, cy] = it ? [(it.x0 + it.x1) / 2, (it.y0 + it.y1) / 2] : [NaN, NaN];
    const inside = h && cx > h.x0 && cx < h.x1 && cy > h.y0 && cy < h.y1;
    const leaves = tl.cast.some((c) => c.actor === item && (c.do === 'exit' || c.do === 'ghost') && S.cueStartMs(c) >= land);
    if (inside && leaves && times[r.i0] <= land && (r.leaver === p.key || r.end === 'rest')) return 'contained';
    // Revealed in place inside an already-open container, and left there.
    const reveal = tl.cast.filter((c) => c.actor === item && c.do === 'enter' && !c.instant && !c.from).at(-1);
    if (reveal) {
      const shown = S.cueStartMs(reveal);
      const opened = Math.max(0, ...tl.cast.filter((c) => c.actor === holder && !c.instant).map((c) => S.cueEndMs(c, tl.art)));
      const [hb, ib] = [holder, item].map((id) => actorEls(tl, id, S.cueEndMs(reveal, tl.art))[0]?.box);
      const mid = ib ? [(ib.x0 + ib.x1) / 2, (ib.y0 + ib.y1) / 2] : [NaN, NaN];
      const within = hb && mid[0] > hb.x0 && mid[0] < hb.x1 && mid[1] > hb.y0 && mid[1] < hb.y1;
      if (within && shown >= opened && times[r.i0] >= shown && r.end === 'rest') return 'revealed';
    }
  }
  return null;
}
const f = (n) => String(Math.round(n * 10) / 10);
const fmtBox = (b) => `[${f(b.x0)},${f(b.y0)} to ${f(b.x1)},${f(b.y1)}]`;
const fmtT = (t) => (t === REST ? 'rest' : `${String(t)}ms`);
const inked = (e, box) => (e.rows ?? []).reduce((n, row, y) => n + [...row].filter((c, x) => !TRANSPARENT.has(c) && hit({ x0: e.at.x + x, y0: e.at.y + y, x1: e.at.x + x + 1, y1: e.at.y + y + 1 }, box)).length, 0);
/** How deep a collision is: opaque pixels of art under the other element (null when neither is art), then box overlap. */
function depth(A, B) {
  const label = [A, B].find((e) => e.kind === 'label');
  const art = [A, B].filter((e) => e.rows);
  const px = art.length === 2 ? Math.min(inked(A, B.box), inked(B, A.box)) : art.length && label ? inked(art[0], label.box) : null;
  return { px, score: (px ?? 0) + ((Math.min(A.box.x1, B.box.x1) - Math.max(A.box.x0, B.box.x0)) * (Math.min(A.box.y1, B.box.y1) - Math.max(A.box.y0, B.box.y0))) / 1e4 };
}
let played = 0;
// The autoplay hold under test: beatHoldMs, or the selftest's regressed copy of it.
let holdOf = beatHoldMs;
const allowedLog = [];
/** Plays one timeline into `groups` (one entry per place and pair, listing every transition it shows in); returns the rest frame. */
function play(tl, groups) {
  played += 1;
  const times = [...Array.from({ length: Math.max(0, Math.floor(tl.end / SAMPLE_MS) + 1) }, (_, k) => k * SAMPLE_MS), REST];
  const frames = times.map((t) => sampleAt(tl, t));
  const firstSeen = {};
  frames.forEach((els, i) => els.forEach((e) => { firstSeen[e.key] ??= i; }));
  const runs = new Map();
  frames.forEach((els, i) => els.forEach((A, a) => els.slice(a + 1).forEach((B) => {
    const kind = pairKind(A, B);
    if (!kind || !hit(A.box, B.box)) return;
    const list = runs.get(`${kind}|${A.key}|${B.key}`) ?? runs.set(`${kind}|${A.key}|${B.key}`, []).get(`${kind}|${A.key}|${B.key}`);
    let r = list[list.length - 1];
    if (r?.i1 === i - 1) r.i1 = i;
    else list.push((r = { kind, i0: i, i1: i, A, B, deep: { score: -1 } }));
    // Reported at its deepest moment, so the boxes in the message show the collision at its worst.
    const d = depth(A, B);
    if (d.score > r.deep.score) r.deep = { i, A, B, ...d };
  })));
  for (const [key, list] of runs) for (const r of list) {
    const after = frames[r.i1 + 1];
    r.end = after ? 'moving' : 'rest';
    r.leaver = after ? [r.A, r.B].find((e) => !after.some((x) => x.key === e.key))?.key : undefined;
    const why = allowance(tl, r, times, firstSeen);
    if (why) { allowedLog.push(`${tl.where} ${tl.via}: ${why}: ${r.A.name} and ${r.B.name}, ${fmtT(times[r.i0])} to ${fmtT(times[r.i1])}`); continue; }
    const { A, B, i, px, score } = r.deep;
    const g = groups.get(`${tl.where}|${key}`) ?? groups.set(`${tl.where}|${key}`, { score: -1, when: [] }).get(`${tl.where}|${key}`);
    if (score > g.score) Object.assign(g, { score, head: `${tl.where}: ${r.kind}: ${A.name} ${fmtBox(A.box)} overlaps ${B.name} ${fmtBox(B.box)}${px === null ? '' : `, ${String(px)} opaque px`}, deepest ${tl.via} at ${fmtT(times[i])}` });
    g.when.push(`${tl.via} ${fmtT(times[r.i0])} to ${fmtT(times[r.i1])}`);
  }
  return frames[frames.length - 1];
}
/** feather: everything at rest keeps clear of the faded margin (S[name] px, capped as StoryVignette caps it) on every edge. */
function featherCheck(where, rest, band, name) {
  const [fx, fy] = [W, band[1] - band[0]].map((extent) => Math.min(S[name], FACTS.fadeCap * extent));
  const seen = new Set();
  return rest.flatMap((e) => {
    const near = Object.entries({ left: e.box.x0 - fx, right: W - e.box.x1 - fx, top: e.box.y0 - band[0] - fy, bottom: band[1] - e.box.y1 - fy }).filter(([, g]) => g < -1e-9);
    if (!near.length || seen.has(e.actor ?? e.key)) return [];
    seen.add(e.actor ?? e.key);
    return [`${where} at rest: feather: ${e.name} ${fmtBox(e.box)} reaches ${near.map(([s, g]) => `${f(-g)}px into the ${s} fade`).join(' and ')} (${name} ${String(S[name])}), so it is drawn faded`];
  });
}
/** The model must land where the Reduce Motion still does, or every time above is measured on a wrong picture. */
const driftCheck = (where, rest, cast, art) => Object.entries(S.castRestAt(cast)).flatMap(([id, r]) => {
  if (!r.visible || !inkOf(art.actors[id]?.rows)) return [];
  const e = rest.find((x) => x.actor === id);
  if (e && e.at.x === r.at.x && e.at.y === r.at.y) return [];
  return [`${where}: story-motion-pin's model leaves ${id} at ${e ? `(${f(e.at.x)}, ${f(e.at.y)})` : 'nowhere'}, but the Reduce Motion still has it at (${String(r.at.x)}, ${String(r.at.y)}); the pin has drifted from story-stage.tsx`];
});
const walkCheck = (where, cast, art) => (cast ?? []).filter((c) => c.walk && !c.instant && (c.do === 'enter' || c.do === 'slide') && !((art.actors[`${c.actor}-walk`]?.frames?.length ?? 0) > 1))
  .map((c) => `${where}: walk: ${c.actor} walks, but the art has no ${c.actor}-walk frames, so it vanishes for the whole walk`);
/** reading: autoplay never leaves the last beat, so every beat before it must hold its words long enough. */
function readingCheck(card, spec, art) {
  if (!spec.autoplay && !FACTS.playButton) return [];
  return spec.beats.slice(0, -1).flatMap((b, i) => {
    const [motion, words] = [S.storyMotionMs(b, art), b.caption.split(/\s+/).filter(Boolean).length];
    const [hold, need] = [holdOf({ caption: b.caption, motionMs: motion }), Math.ceil((words * 60000) / READ_WPM)];
    if (hold - motion >= need) return [];
    return [`${card} beat ${String(i + 1)}: reading: on autoplay its ${String(words)}-word caption stays ${String(hold - motion)}ms after the motion lands (beatHoldMs ${String(hold)}ms, motion ${String(motion)}ms); ${String(READ_WPM)} words a minute needs ${String(need)}ms`];
  });
}

/* ── timelines from the lesson data ───────────────────────────────────────────────────────────────── */

const visibleIds = (rest) => new Set(Object.entries(rest ?? {}).filter(([, r]) => r.visible).map(([id]) => id));
function timeline(art, unit, before, labelsAt, extra) {
  const same = !!before && before.frame === unit.frame;
  const prev = same ? S.castRestAt(before.cast) : null;
  const tl = { art, frame: unit.frame, scale: SCALE, cast: unit.cast ?? [], prev, carry: visibleIds(prev), fade: !!before && !same, labels: unit.labels ?? [], prevLabels: before ? (before.labels ?? []) : null, labelsAt, strip: null, end: labelsAt, ...extra };
  // Played until every segment, as run() folds it, every label swap and every drift has landed.
  const moves = S.actorsOf(tl.cast).map((id) => actorTrack(tl.cast.filter((c) => c.actor === id), art, { carry: tl.carry.has(id), sprite: art.actors[id] }))
    .flatMap((k) => [k.x, k.y, k.opacity, k.swell, k.ghost, k.walk, k.play].map(foldEnd));
  return { ...tl, end: Math.max(tl.end, ...moves, labelsAt + S.LABEL_IN_MS + FACTS.labelOutMs, S.FRAME_FADE_MS, ACTOR_SLIDE_MS, S.GHOST_MS) + SAMPLE_MS };
}
const storyTimeline = (spec, i, art) => timeline(art, spec.beats[i], spec.beats[i - 1], S.storyMotionMs(spec.beats[i], art), { via: i ? `after beat ${String(i)}` : 'on arrival' });
function toggleTimeline(spec, i, from, art) {
  const arriving = from === null;
  const state = arriving ? T.delayedState(spec.states[i], T.ARRIVAL_DELAY_MS) : spec.states[i];
  const before = arriving ? null : spec.states[from];
  const [a, b] = [arriving ? null : T.stripOf(spec, from), T.stripOf(spec, i)];
  const times = T.toggleTimes(state, { frameChanged: !!before && before.frame !== state.frame, stripMoves: !!a && !!b && a.h !== b.h, arrival: arriving, art });
  const strip = spec.strip ? { spec: spec.strip, state: b, prev: a, at: times.stripAt, ghostUpAt: times.ghostUpAt, ghostDownAt: times.ghostDownAt } : null;
  return timeline(art, state, before, times.labelsAt, { strip, end: times.total, via: arriving ? 'on arrival' : `from "${before.chip}"` });
}
function checkCard(screen, spec, art, groups) {
  const card = `${screen} ${spec.kind} "${spec.title}"`;
  const units = spec.kind === 'story' ? spec.beats : spec.states;
  const P = units.flatMap((u, i) => {
    const where = spec.kind === 'story' ? `${card} beat ${String(i + 1)}` : `${card} state "${u.chip}"`;
    const tls = spec.kind === 'story' ? [storyTimeline(spec, i, art)] : [null, ...units.keys()].filter((j) => j !== i).map((j) => toggleTimeline(spec, i, j, art));
    const rest = tls.map((tl) => play({ ...tl, where }, groups))[0];
    return [...walkCheck(where, u.cast, art), ...featherCheck(where, rest, [0, H], 'STORY_FEATHER_PX'), ...driftCheck(where, rest, u.cast, art)];
  });
  return spec.kind === 'story' ? [...P, ...readingCheck(card, spec, art)] : P;
}
function checkQuestion(screen, step, arts, groups) {
  const sc = step.scene;
  const where = `${screen} ${step.type} scene "${sc.frame}"`;
  if (!QS) return [`${where}: question-scene.ts did not load under node, so this scene goes unchecked`];
  const art = arts.get(sc.artKey);
  // The lesson's floating Atlas is on every question screen: a second one breaks one mascot per screen (CONSTITUTION 5.6).
  const atlas = (sc.cast ?? []).filter((c) => /atlas/i.test(c.actor)).map((c) => `${where}: atlas: "${c.actor}" draws Atlas beside the lesson's floating one`);
  // A still id is a finished picture with its actors stamped into the base: story-cards-pin owns those.
  if (!art?.frames[sc.frame]) return atlas;
  const cast = QS.restingCast(sc.cast);
  const rest = play({ art, frame: sc.frame, scale: QS.QUESTION_SCENE_MAX_SCALE ?? 3, cast, prev: null, carry: new Set(), fade: false, labels: sc.labels ?? [], prevLabels: null, labelsAt: 0, strip: null, end: -1, via: 'as drawn', where }, groups);
  return [...atlas, ...featherCheck(where, rest, QS.bandOf(sc, H), 'QUESTION_FEATHER_PX'), ...driftCheck(where, rest, cast, art)];
}
function checkAll({ arts, lessons, hold = beatHoldMs, scale, longest = BEAT_MOTION_MAX_MS }) {
  holdOf = hold;
  [played, allowedLog.length] = [0, 0];
  const [P, groups] = [[...FACTS.P, ...(scale ? scaleGuard(scale) : [])], new Map()];
  // A story and a clip are the same player to a learner, so one beat may run as long in either.
  if (longest !== BEAT_MAX_MS) P.push(`tempo: a story beat may run ${String(longest)}ms and a clip's ${String(BEAT_MAX_MS)}ms`);
  for (const { key, lesson } of lessons) {
    if (!lesson) { P.push(`${key}: the native lesson does not load under node`); continue; }
    lesson.steps.forEach((step, si) => {
      const screen = `${key} screen ${String(si + 1)}`;
      for (const card of step.type === 'mobileDeck' ? step.cards : []) {
        const art = card.kind === 'interactive' && arts.get(card.spec.artKey);
        if (art && (card.spec.kind === 'story' || card.spec.kind === 'toggle')) P.push(...checkCard(screen, card.spec, art, groups));
      }
      if (step.scene) P.push(...checkQuestion(screen, step, arts, groups));
    });
  }
  return [...P, ...[...groups.values()].map((g) => `${g.head} (${g.when.join('; ')})`)];
}
async function realInputs() {
  const arts = new Map(await Promise.all(Object.keys(STORIES.STORY_ART_LOADERS).map(async (key) => [key, await STORIES.loadStoryArt(key)])));
  const lessons = await Promise.all(N.nativeLessonKeys().map(async (key) => ({ key, lesson: await N.loadNativeLesson(key) })));
  // the stories the hands-on lessons borrow (src/lib/lab-lessons) play on the same stage
  const { resolveLabLessons } = await imported('src/lib/lab-lessons/index.ts');
  for (const [num, steps] of await resolveLabLessons('personal-finance')) lessons.push({ key: `personal-finance:${String(num)}`, lesson: { steps } });
  return { arts, lessons, scale: readScaleSources(ROOT) };
}

/* ── selftest: each detector must go red on a corrupted copy ─────────────────────────────────────── */

async function selftest() {
  // IF1's fixtures only (other lessons add time, not coverage). A detector passes on a NEW problem, so IF1 may be red.
  const real = await realInputs().then((r) => ({ ...r, lessons: r.lessons.filter((l) => l.key === 'investing-fundamentals:1') }));
  const base = new Set(checkAll(real));
  const art = real.arts.get('if1');
  const other = Object.keys(art?.actors ?? {}).find((id) => id !== 'maya' && isCharacter(art, id));
  const specs = (x) => x.lessons[0].lesson.steps.flatMap((s) => (s.type === 'mobileDeck' ? s.cards.filter((c) => c.kind === 'interactive').map((c) => c.spec) : []));
  const states = (x) => specs(x).filter((s) => s.kind === 'toggle').flatMap((s) => s.states);
  const maya = (u) => u.cast?.find((c) => c.actor === 'maya');
  const need = (v, what) => v ?? (() => { throw new Error(`story-motion-pin --selftest: IF1 no longer has ${what}; pick another fixture`); })();
  const labelled = (x) => need(states(x).find((s) => s.labels?.length && maya(s)), 'a toggle state with labels and Maya');
  const walker = (x) => need(specs(x).find((s) => s.kind === 'story').beats.find((b) => b.cast?.some((c) => c.actor === 'maya' && c.walk)), 'a story beat where Maya walks');
  const cases = [
    ['a label moved onto a character', /label: maya .* overlaps label/, (x) => { const s = labelled(x); s.labels[0].at = { x: maya(s).at.x + 4, y: maya(s).at.y + 6 }; }],
    ['an actor pushed to x=1', /into the left fade/, (x) => { need(states(x).flatMap((s) => s.cast ?? []).find((c) => c.instant && c.at && inkOf(art.actors[c.actor]?.rows)?.x0 === 0), 'a resting prop').at.x = 1; }],
    ['two characters crossing mid-walk', /characters: .* overlaps .*\d+ms to \d+ms/, (x) => { const m = walker(x).cast.find((c) => c.actor === 'maya' && c.walk); walker(x).cast.push({ actor: need(other, 'a second character'), do: 'enter', walk: true, from: { x: m.at.x + 25, y: m.at.y + 1 }, at: { x: m.at.x - 15, y: m.at.y + 1 }, ms: m.ms }); }],
    ['counted copies packed into each other', /copies: /, (x) => { need(specs(x).find((s) => s.kind === 'story').beats.flatMap((b) => b.cast ?? []).find((c) => c.do === 'count' && !c.instant), 'a count').gap = -3; }],
    ['two labels on one spot', /labels: /, (x) => { const s = need(states(x).find((q) => (q.labels?.length ?? 0) > 1), 'a state with two labels'); s.labels[1].at = { ...s.labels[0].at }; }],
    ['a coin flying through a character', /contact: maya .* overlaps coin-tiny/, (x) => { const s = labelled(x); const m = maya(s); s.cast.push({ actor: 'coin-tiny', do: 'slide', from: { x: m.at.x + 40, y: m.at.y + 15 }, at: { x: m.at.x - 6, y: m.at.y + 15 }, ms: 600 }); }],
    ['a label in the bottom feather', /into the bottom fade/, (x) => { labelled(x).labels[0].at.y = H - 5; }],
    ['two people in one spot in a question scene', /scene .*characters: /, (x) => { const sc = need(x.lessons[0].lesson.steps.find((s) => s.scene?.cast && maya(s.scene))?.scene, 'a question scene with Maya'); sc.cast.push({ actor: need(other, 'a second character'), do: 'slide', at: { x: maya(sc).at.x + 3, y: maya(sc).at.y } }); }],
    // The hold before 2026-10-15, which counted reading time from the beat's start, so motion ate it.
    ['a hold that reads from the beat\'s start', /reading: /, (x) => { x.hold = (b) => Math.max(Math.min(3500, b.motionMs) + 700, 50 * b.caption.length); }],
    ['a story beat allowed to run longer than a clip\'s', /tempo: /, (x) => { x.longest = 5000; }],
    ['Atlas in a question scene', /atlas: "atlas"/, (x) => { need(x.lessons[0].lesson.steps.find((s) => s.scene?.cast), 'a question scene with a cast').scene.cast.push({ actor: 'atlas', do: 'slide', at: { x: 30, y: 26 } }); }],
    ['a customer standing on the keeper', /figure: .*the keeper/, (x) => { need(states(x).flatMap((s) => s.cast ?? []).find((c) => c.actor === other && c.at), 'a toggle customer').at.x = KEEPER.x; }],
    ['a bill left lying on the drawer', /contact: drawer .* overlaps bill/, (x) => { const b = need(specs(x).find((s) => s.kind === 'story').beats.find((q) => q.cast?.some((c) => c.actor === 'bill' && c.do === 'exit')), 'a beat that puts the bill away'); b.cast = b.cast.filter((c) => !(c.actor === 'bill' && c.do === 'exit')); }],
    ['a bill revealed before the drawer opens', /contact: drawer .* overlaps bill/, (x) => { const b = need(specs(x).find((s) => s.kind === 'story').beats.find((q) => q.cast?.some((c) => c.actor === 'bill' && c.do === 'enter' && !c.from)), 'a beat that reveals the bill in the drawer'); b.cast.find((c) => c.actor === 'bill' && c.do === 'enter' && !c.from).atMs = 0; }],
    ['a walk with no walk frames', /walk: coin-100 walks/, (x) => { need(states(x).flatMap((s) => s.cast ?? []).find((c) => c.actor === 'coin-100' && !c.instant && c.do === 'slide'), 'a sliding coin').walk = true; }],
    ['a cast sprite drawn into a frame, walked over', /figure: maya .* overlaps \w+ \(drawn in the frame\)/, (x) => { const f = art.frames[walker(x).frame]; const sp = CAST.find(([n]) => n !== 'atlas')[1]; const rows = f.base.rows.map((r, y) => [...r].map((c, i) => ((d) => (d && d !== '.' ? d : c))(sp.rows[y - 26]?.[i - 20])).join('')); x.arts = new Map([...x.arts, ['if1', { ...art, frames: { ...art.frames, [walker(x).frame]: { ...f, base: { ...f.base, rows } } } }]]); }],
    ['a customer standing in the strip', /strip: .* overlaps the strip/, (x) => { const s = need(specs(x).find((q) => q.strip), 'a toggle with a strip'); s.strip = { ...s.strip, at: { ...s.strip.at, y: s.strip.at.y - 8 } }; }],
    ['storyScale past 4', /scale: storyScale/, (x) => { x.scale.story = x.scale.story.replace('Math.min(4, Math.floor', 'Math.min(5, Math.floor'); }],
    ['a stage that no longer bleeds', /scale: playerStage/, (x) => { x.scale.stage = x.scale.stage.replace('marginHorizontal: -STAGE_BLEED', 'marginHorizontal: 0'); }],
    ['a card wrap with its own padding', /scale: the card wrap/, (x) => { x.scale.toggle = x.scale.toggle.replace('paddingHorizontal: STAGE_BLEED', 'paddingHorizontal: 24'); }],
  ];
  let quiet = 0;
  for (const [name, expect, mutate] of cases) {
    const copy = { arts: real.arts, lessons: structuredClone(real.lessons), scale: { ...real.scale } };
    mutate(copy);
    const fresh = checkAll(copy).filter((p) => !base.has(p));
    if (!fresh.some((p) => expect.test(p))) { quiet += 1; console.error(`  QUIET on ${name} (new: ${fresh.slice(0, 3).join(' | ') || 'nothing'})`); }
  }
  if (quiet) { console.error(`story-motion-pin --selftest: ${String(quiet)} detector(s) stayed quiet`); process.exit(1); }
  console.log(`story-motion-pin --selftest: OK, all ${String(cases.length)} detectors fire`);
}

if (process.argv.includes('--selftest')) {
  await selftest();
} else {
  const problems = checkAll(await realInputs());
  if (!problems.some((p) => p.startsWith('scale:'))) console.log(`story-motion-pin: ${SCALE_NOTE}`);
  // --allowed lists every contact an allowance let through, so the allowances themselves can be reviewed.
  if (process.argv.includes('--allowed')) console.log(`story-motion-pin: ${String(allowedLog.length)} deliberate contact(s)\n  ${allowedLog.join('\n  ')}`);
  if (problems.length) { console.error(`story-motion-pin: ${String(problems.length)} problem(s)\n  ${problems.join('\n  ')}`); process.exit(1); }
  console.log(`story-motion-pin: OK (${String(played)} timelines played every ${String(SAMPLE_MS)}ms to rest: no characters, labels or copies overlap, every prop contact is deliberate, nothing rests in the feather, every caption reads at ${String(READ_WPM)} wpm on autoplay)`);
}

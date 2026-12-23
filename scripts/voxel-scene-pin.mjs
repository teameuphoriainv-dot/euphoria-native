/**
 * The voxel cards: every scene fits, looks like the website's, says something short, and sits where
 * the lesson expects it.
 *
 * WHAT EACH PART HAS CAUGHT OR WOULD.
 *  1. FIT. grid.ts drops any cube outside 72 x 48 x 32. A scene that grew on the website would lose
 *     its edge on the phone with no error anywhere, so every scene is run through many states.
 *  2. LOOK. The phone draws with a shader and the website with a rasteriser. This renders both and
 *     compares the pixels, so a change to one light or outline number cannot split the two products.
 *     The blank rows a card crops (crop.ts) are measured here too, so art never slides under a name.
 *     The end of a lesson is held to both as well: the trophy to the grid, and the cubes thrown outside it
 *     (loose.ts) to the website's picture.
 *  3. WORDS. Every piece has a phone ask within ASK_MAX, with no dash.
 *  4. PLACES. Every row of weave.ts lands on the lesson a learner really gets, in a deck that still
 *     holds one interactive and at most DECK_MAX_CARDS cards. withVoxels leaves a row out when it no
 *     longer fits, which is right for a learner and silent for us, so it is loud here.
 *  5. COLOUR. The tones written on a picture clear 4.5:1 on its ground (CONSTITUTION 5.9).
 *
 *   node --import ./scripts/ts-resolve-hooks.mjs scripts/voxel-scene-pin.mjs [--selftest | --where]
 */
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = join(import.meta.dirname, '..');
const load = (p) => import(pathToFileURL(join(ROOT, p)).href);
const [{ sceneById }, { VOXEL_DEMOS }, { INTERACTIVES }, grid, { VOXEL_SKSL }, { VOXEL_ASKS }, { checkVoxel }, { VOXEL_WEAVE, withVoxels }, { DECK_MAX_CARDS }, { BLANK }, { drawVoxels }, victory, { looseTris }] = await Promise.all([
  load('src/lib/voxel/sceneById.ts'), load('src/lib/voxel/demos/index.ts'), load('src/lib/voxel/interactive/index.ts'),
  load('src/lib/voxel-native/grid.ts'), load('src/lib/voxel-native/shader.ts'), load('src/lib/voxel-native/asks.ts'),
  load('src/lib/voxel-native/spec.ts'), load('src/lib/voxel-native/weave.ts'), load('src/lib/mobile-lesson/types.ts'), load('src/lib/voxel-native/crop.ts'),
  load('scripts/voxel-reference.ts'), load('src/lib/voxel/victoryScene.ts'), load('src/lib/voxel-native/loose.ts'),
]);
const selftest = process.argv.includes('--selftest');

/* ── 1. fit ── */
function states(id) {
  const demo = VOXEL_DEMOS.find((d) => d.id === id);
  const piece = INTERACTIVES.find((p) => p.id === id);
  const c = demo?.control ?? piece?.control;
  if (c) return Array.from({ length: 9 }, (_, i) => c.min + Math.round(((c.max - c.min) * i) / 8 / c.step) * c.step);
  return piece.kind === 'toggle' || piece.kind === 'allocate' ? [0, 1] : Array.from({ length: piece.items.length + 1 }, (_, i) => i);
}
const SCENES = [...VOXEL_DEMOS, ...INTERACTIVES].map((s) => s.id);
function fit(sceneOf = (id) => sceneById(id)) {
  const bad = [];
  const g = grid.makeGrid();
  for (const id of SCENES) {
    const s = sceneOf(id);
    let worst = 0;
    for (const p of states(id)) for (const t of [0, 0.3, 0.9, 1.7, 2.6, 4.1]) worst = Math.max(worst, grid.fillGrid(g, s.scene(t, p).voxels).dropped);
    if (worst) bad.push(`${id} loses ${worst} cubes: it is bigger than the grid in src/lib/voxel-native/grid.ts`);
  }
  return bad;
}
/** The finish moves all the time, so it is looked at sixty times a second until it is calm. */
function finishFit(body = victory.victoryBody) {
  const g = grid.makeGrid();
  let worst = 0;
  for (let t = 0; t < victory.VICTORY.calm + 1; t += 1 / 60) worst = Math.max(worst, grid.fillGrid(g, body(t).voxels).dropped);
  return worst ? [`the finish loses ${worst} cubes: it is bigger than the grid in src/lib/voxel-native/grid.ts`] : [];
}

/* ── 2. look ── */
const LOOK = [['budget-jars', 1], ['net-worth', 6], ['credit-use', 250]];
/** Art size here: small, because this renders on the processor. The rules under test do not depend on it. */
const W = 150, H = 96;
/** Share of the picture allowed to differ: edges the two round differently. Measured 0.0% to 0.6%. */
const LOOK_MAX = 0.02;
/** How far off each picture is, printed under --shots. */
const shown = [];
/** Times in the finish: the burst, the shower at its widest, and cubes bouncing on the floor. */
const FINISH_AT = [1.3, 1.7, 2.5];
/** Small cubes are mostly edge, which the two round differently. Measured 4.1% to 7.8%, and 15.5% with the ring drawn too thin. */
const FINISH_MAX = 0.1;
/** The grid snaps the trophy and Atlas to whole cells, so the website's picture is drawn that way too; thrown cubes stay between cells in both. */
const snapped = (all, body) => all.map((v, i) => (i < body ? [Math.round(v[0]), Math.round(v[1]), Math.round(v[2]), ...v.slice(3)] : v));
async function look(sksl = VOXEL_SKSL, finish = victory.victoryLoose) {
  const require = createRequire(join(ROOT, 'package.json'));
  const bin = join(ROOT, 'node_modules/canvaskit-wasm/bin/');
  const CK = await require('canvaskit-wasm')({ locateFile: (f) => bin + f });
  let why = '';
  const fx = CK.RuntimeEffect.Make(sksl, (e) => { why = e; });
  if (!fx) return [`the shader does not compile: ${why}`];
  const bad = [];
  const info = (width, height) => ({ width, height, colorType: CK.ColorType.RGBA_8888, alphaType: CK.AlphaType.Unpremul, colorSpace: CK.ColorSpace.SRGB });
  const shots = [
    ...LOOK.map(([id, p]) => { const s = sceneById(id), f = s.scene(2, p); return { id, max: LOOK_MAX, w: W, h: H, site: f.voxels, phone: f.voxels, camera: { ...f.camera, unit: (f.camera.unit * W) / s.size[0] }, loose: [] }; }),
    ...FINISH_AT.map((t) => { const [w, h] = victory.VICTORY_SIZE, body = victory.victoryBody(t); return { id: `the finish at ${t}s`, max: FINISH_MAX, w, h, site: snapped(victory.victoryScene(t).voxels, body.voxels.length), phone: body.voxels, camera: body.camera, loose: finish(t) }; }),
  ];
  for (const { id, max, w, h, camera, loose, ...both } of shots) {
    const g = grid.fillGrid(grid.makeGrid(), both.phone);
    const u = grid.cameraUniforms(camera, 1);
    const cells = CK.MakeImage(info(grid.TEX_W, grid.TEX_H), g.bytes, grid.TEX_W * 4);
    const child = cells.makeShaderOptions(CK.TileMode.Clamp, CK.TileMode.Clamp, CK.FilterMode.Nearest, CK.MipmapMode.None);
    const surface = CK.MakeSurface(w, h);
    const canvas = surface.getCanvas();
    // as voxel-stage.tsx does it: what flies behind, the scene, what flies in front
    const flat = new CK.Paint();
    flat.setColor(CK.WHITE);
    flat.setAntiAlias(false);
    const tris = looseTris(loose, camera, w, h);
    const fly = ({ points, colors }) => points.length && canvas.drawVertices(CK.MakeVertices(CK.VertexMode.Triangles, points.flatMap((p) => [p.x, p.y]), null, Float32Array.from(colors.flatMap((c) => [...c]))), CK.BlendMode.Modulate, flat);
    const paint = new CK.Paint();
    paint.setShader(fx.makeShaderWithChildren([w, h, ...u.trig, u.unit, ...u.target, ...g.min], [child]));
    fly(tris.back);
    canvas.drawPaint(paint);
    fly(tris.front);
    const phone = surface.makeImageSnapshot().readPixels(0, 0, info(w, h));
    let site = null;
    drawVoxels({ canvas: { width: w, height: h }, createImageData: (a, b) => ({ width: a, height: b, data: new Uint8ClampedArray(a * b * 4) }), putImageData: (i) => { site = i.data; } }, both.site, camera);
    let off = 0, n = 0;
    for (let i = 0; i < site.length; i += 4) {
      if (!site[i + 3] && !phone[i + 3]) continue;
      n++;
      if ([0, 1, 2, 3].some((c) => Math.abs(site[i + c] - phone[i + c]) > 14)) off++;
    }
    if (process.argv.includes('--shots')) shown.push({ id, off: off / n });
    if (n < 500) bad.push(`${id} drew only ${n} pixels`);
    else if (off / n > max) bad.push(`${id}: ${((100 * off) / n).toFixed(1)}% of the phone's picture differs from the website's`);
  }
  return bad;
}

/* ── 2b. blank rows (crop.ts) ── */
const NAME_HALF = 0.3;
/** The first `n` items where they belong, long since landed. Decide pieces also take the one being asked. */
function placedUpTo(p, n) {
  const zones = p.zones ?? p.choices;
  const by = Object.fromEntries(zones.map((z) => [z.id, p.items.slice(0, n).filter((i) => i.zone === z.id).map((item) => ({ item, age: 99 }))]));
  return p.choices ? [by, p.items[n] ?? null] : [by];
}
/** Every state of a piece once it has settled, as frames. The sparkle for solving it is not art. */
function settled(p) {
  const easing = (done) => ({ done, ease: (_k, goal) => goal });
  const out = [];
  for (const t of [1.7, 2.6, 4.1]) {
    if (p.kind === 'toggle') for (const on of [p.start ?? [], [], p.items.map((i) => i.id)]) out.push(p.scene(t, new Set(on), easing(false)));
    else if (p.kind === 'allocate') for (const b of p.buckets) out.push(p.scene(t, Object.fromEntries(p.buckets.map((x) => [x.id, x === b ? Math.min(p.total ?? Infinity, b.max) : 0])), easing(false)));
    else for (let i = 0; i <= p.items.length; i++) out.push(p.scene(t, ...placedUpTo(p, i), easing(false)));
    if (p.kind === 'toggle' || p.kind === 'allocate') out.push(sceneById(p.id).scene(t, 1));
  }
  return out;
}
function blankOf(p) {
  const [w, h] = p.size;
  const cols = (p.zones ?? p.choices ?? p.buckets ?? []).length;
  const named = (x) => !cols || Math.abs((((x + 0.5) / w) * cols) % 1 - 0.5) < NAME_HALF;
  const out = { top: h, under: h, bottom: h };
  for (const f of settled(p)) {
    let d = null;
    drawVoxels({ canvas: { width: w, height: h }, createImageData: (a, b) => ({ width: a, height: b, data: new Uint8ClampedArray(a * b * 4) }), putImageData: (i) => { d = i.data; } }, f.voxels, f.camera);
    const first = (from, by, on) => { for (let n = 0; n < h; n++) for (let x = 0; x < w; x++) if (on(x) && d[((from + by * n) * w + x) * 4 + 3]) return n; return h; };
    out.top = Math.min(out.top, first(0, 1, () => true));
    out.under = Math.min(out.under, first(0, 1, named));
    out.bottom = Math.min(out.bottom, first(h - 1, -1, () => true));
  }
  return out;
}
const blank = (table = BLANK) => INTERACTIVES.filter((p) => p.kind !== 'scrub').flatMap((p) => {
  const want = blankOf(p);
  return ['top', 'under', 'bottom'].every((k) => Math.abs((table[p.id]?.[k] ?? -9) - want[k]) <= 1) ? []
    : [`crop.ts is off for ${p.id}, it should read  '${p.id}': { top: ${want.top}, under: ${want.under}, bottom: ${want.bottom} },`];
});

/* ── 3. words ── */
const words = (asks = VOXEL_ASKS) => INTERACTIVES.flatMap((p) => (asks[p.id] ? checkVoxel({ kind: 'voxel', piece: p.id, ask: asks[p.id].ask }) : [`${p.id} has no ask in asks.ts`]));

/* ── 4. places ── */
/** Each lesson both ways a learner can get it: as derived from the website, and hand-written if it has one. */
async function places(weave = VOXEL_WEAVE) {
  const [{ withMobileDecks }, raw, { resolveNativeLessons }] = await Promise.all([
    load('src/lib/curriculum/index.ts'), load('src/lib/curriculum/courseIndex.ts'), load('src/lib/native-lessons/index.ts')]);
  const bad = [];
  const where = [];
  await Promise.all([...new Set(Object.keys(weave).map((k) => k.split(':')[0]))].map(async (course) => {
    const lessons = await raw.loadCourseLessons(course);
    const natives = await resolveNativeLessons(course, lessons);
    for (const [key, rows] of Object.entries(weave).filter(([k]) => k.startsWith(`${course}:`))) {
      const num = Number(key.split(':')[1]);
      bad.push(...rows.flatMap(({ spec }) => checkVoxel(spec).map((b) => `${key}: ${b}`)));
      for (const way of natives.has(num) ? ['native', 'derived'] : ['derived']) {
        const id = `${key} (${way})`;
        const lesson = withMobileDecks(lessons, course, way === 'native' ? natives : new Map()).find((l) => l.num === num);
        if (!lesson) { bad.push(`${id} is not a lesson`); continue; }
        // withVoxels works on what the loader built, so a test table goes through it again on the plain steps
        const plain = weave === VOXEL_WEAVE ? lesson.steps : withVoxels(lesson.steps, course, num, way === 'native', weave);
        const vocab = plain.findIndex((s) => s.type === 'keyTermsCards');
        const placed = rows.filter((r) => (way === 'native' ? r.native : r.at) !== undefined);
        if (rows.some((r) => r.at === undefined && r.native === undefined)) bad.push(`${key}: a row names no step at all`);
        if (way === 'derived' && plain.length !== withMobileDecks(lessons, `${course}#plain`).find((l) => l.num === num).steps.length) bad.push(`${id}: the lesson is longer than the website's, so saved positions would move`);
        for (const { spec } of placed) {
          const homes = plain.flatMap((d, i) => (d.type === 'mobileDeck' && d.cards.some((c) => c.kind === 'interactive' && c.spec.kind === 'voxel' && c.spec.piece === spec.piece) ? [i] : []));
          if (homes.length !== 1) { bad.push(`${id}: ${spec.piece} is on ${homes.length} screens, want 1. Its row in weave.ts no longer fits the lesson`); continue; }
          const { cards } = plain[homes[0]];
          where.push(`${id} ${spec.piece}: screen ${homes[0] + 1} of ${plain.length}, ${cards.length === 1 ? 'its own' : cards.map((c) => c.kind).join(' ')}`);
          if (cards.filter((c) => c.kind === 'interactive').length !== 1) bad.push(`${id}: ${spec.piece} shares its deck with another interactive`);
          if (cards.length > DECK_MAX_CARDS) bad.push(`${id}: ${spec.piece} makes a deck of ${cards.length} cards`);
          if (cards.some((c) => c.kind === 'takeaway') && cards.at(-1).kind !== 'takeaway') bad.push(`${id}: ${spec.piece} comes after the takeaway`);
          if (vocab >= 0 && homes[0] > vocab) bad.push(`${id}: ${spec.piece} comes after the words it practises`);
        }
      }
    }
  }));
  return { bad, where };
}

/* ── 5. colour ── */
async function colour() {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(join(ROOT, 'src/constants/lesson-design.ts'), 'utf8');
  const hex = (name) => src.match(new RegExp(`\\b${name}: '(#[0-9A-Fa-f]{6})'`))?.[1];
  const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  return ['text', 'success', 'warning', 'destructive', 'accent'].flatMap((n) => { const r = ratio(hex(n), hex('card')); return r < 4.5 ? [`${n} on a picture is ${r.toFixed(2)}:1`] : []; });
}

if (selftest) {
  // every part has to fail when what it guards is broken
  const must = (name, bad, want) => { if (!bad.some((b) => want.test(b))) { console.error(`voxel-scene-pin --selftest: "${name}" was not caught`, bad); process.exit(1); } };
  must('a scene too big for the grid', fit((id) => (id === 'net-worth' ? { scene: () => ({ voxels: [[0, 0, 0, '#FFFFFF'], [80, 0, 0, '#FFFFFF']] }) } : { scene: () => ({ voxels: [] }) })), /net-worth loses 1/);
  must('a different light', await look(VOXEL_SKSL.replace('0.52 + 0.48', '0.42 + 0.58')), /differs from the website/);
  must('a finish too big for the grid', finishFit(() => ({ voxels: [[0, 0, 0, '#FFFFFF'], [0, 60, 0, '#FFFFFF']] })), /finish loses 1/);
  must('a finish with no shower', await look(VOXEL_SKSL, () => []), /finish at 1.7s.*differs/);
  must('a shower in the wrong place', await look(VOXEL_SKSL, (t) => victory.victoryLoose(t + 0.12)), /finish at 1.7s.*differs/);
  must('a shader that will not compile', await look(VOXEL_SKSL.replace('half4 main', 'half4 mian')), /does not compile/);
  must('art that moved under a header', blank({ ...BLANK, 'egg-baskets': { ...BLANK['egg-baskets'], under: 60 } }), /off for egg-baskets/);
  must('a missing ask', words({}), /no ask/);
  must('a long ask', words({ ...VOXEL_ASKS, 'net-worth': { ask: 'x'.repeat(200) } }), /200 characters/);
  must('a row on a step that is not a deck', (await places({ 'personal-finance:9': [{ at: 0, spec: { kind: 'voxel', piece: 'risk-ladder' } }] })).bad, /on 0 screens/);
  must('a scene nobody can solve', checkVoxel({ kind: 'voxel', piece: 'doubling', ask: 'Find it.', find: { start: 3, min: 50, max: 60, done: 'x' } }), /never be solved/);
  console.log('voxel-scene-pin --selftest: every broken case was caught');
} else {
  const [looked, placed, coloured] = await Promise.all([look(), places(), colour()]);
  const bad = [...fit(), ...finishFit(), ...looked, ...blank(), ...words(), ...placed.bad, ...coloured];
  for (const b of bad) console.error(`  ${b}`);
  if (bad.length) { console.error(`voxel-scene-pin: ${bad.length} FAILED`); process.exit(1); }
  console.log(`voxel-scene-pin: ${SCENES.length} scenes fit the grid, ${LOOK.length} and the finish match the website's picture, ${Object.values(VOXEL_WEAVE).flat().length} cards sit in ${Object.keys(VOXEL_WEAVE).length} lessons`);
  for (const p of shown) console.log(`${p.id}: ${(100 * p.off).toFixed(1)}% differs`);
  if (process.argv.includes('--where')) console.log(placed.where.sort().join('\n'));
}

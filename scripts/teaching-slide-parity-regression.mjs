#!/usr/bin/env node
/**
 * WHAT THIS GUARDS NOW, AND WHY IT IS STILL HERE.
 *
 * iOS no longer renders this step type. `src/lib/curriculum/index.ts` replaces every teachingSlide
 * and every interactiveGraph with a `mobileDeck` before the app sees it, so in the shipping app the
 * normalized kind counts have teaching:0 and graph:4 (the 4 being explorables, not graphs).
 *
 * It is kept, not deleted, for two reasons. It imports `./curriculum/courseIndex` directly, which
 * is the untransformed authored corpus, so it still proves the normaliser can faithfully render
 * what the web app renders, which is the contract the mobile deck is DERIVED from. And it is the
 * safety net under a revert: if the deck layer is ever turned off, this is the evidence that the
 * path it falls back to still works.
 *
 * So a failure here does not mean a learner sees something broken today. It means the reference
 * path drifted, and the derivation is built on that path.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { deepStrictEqual, strictEqual } from 'node:assert';

const ROOT = new URL('..', import.meta.url).pathname;
const imported = (path) => import(pathToFileURL(join(ROOT, path)).href);
const { COURSES, loadCourseLessons } = await imported('src/lib/curriculum/courseIndex.ts');
const { normalizeStep } = await imported('src/lib/lesson-steps.ts');
const {
  TEACHING_SLIDE_DWELL_MS,
  TEACHING_SLIDE_SCROLL_MARGIN,
  teachingDwellRemaining,
  teachingTextSegments,
} = await imported('src/lib/teaching-slide.ts');

const segments = teachingTextSegments('Risk (premium) and RISK.', [
  { term: 'risk', definition: 'Uncertainty' },
  { term: 'premium', definition: 'Extra return', example: 'Stocks may earn one.' },
]);
deepStrictEqual(segments.filter((segment) => segment.kind === 'term').map((segment) => segment.text), ['Risk', 'premium', 'RISK']);
strictEqual(teachingDwellRemaining(15_000, 0), 15);
strictEqual(teachingDwellRemaining(15_000, 14_001), 1);
strictEqual(teachingDwellRemaining(15_000, 15_001), 0);
/*
 * THE DWELL IS SIX SECONDS ON MOBILE, DELIBERATELY DIFFERENT FROM WEB.
 *
 * This asserted 15 seconds, matching production web. That is the right number on a desktop, where
 * the whole comparison is visible at once and the cursor is already resting on Continue. On a phone
 * a fifteen second greyed-out button reads as a frozen app: Sriyan sent a screenshot of "Continue
 * in 5s" asking for it to be shorter, and by then it had been counting down for ten seconds.
 *
 * The gate is KEPT, only shortened. Removing it entirely would let a learner skim past the diagram,
 * which is the thing it exists to prevent. Six is long enough to force a look and short enough not
 * to read as broken.
 *
 * Pinned to an exact value rather than a range so that changing it stays a decision somebody makes
 * on purpose.
 */
strictEqual(TEACHING_SLIDE_DWELL_MS, 6_000);
strictEqual(TEACHING_SLIDE_SCROLL_MARGIN, 100);

let slides = 0;
let terms = 0;
let visuals = 0;
let svgs = 0;
let hints = 0;
let recaps = 0;
for (const course of COURSES) {
  for (const lesson of await loadCourseLessons(course.id)) {
    for (const raw of lesson.steps ?? []) {
      if (raw.type !== 'teachingSlide') continue;
      slides += 1;
      terms += raw.highlightedTerms?.length ?? 0;
      visuals += raw.diagramVisual ? 1 : 0;
      svgs += raw.diagramSvg && !raw.diagramVisual ? 1 : 0;
      hints += raw.atlas?.hint ? 1 : 0;
      recaps += raw.atlas?.recap ? 1 : 0;

      const normalized = normalizeStep(raw);
      strictEqual(normalized.kind, 'teaching');
      strictEqual(normalized.spec.title, raw.title);
      deepStrictEqual(normalized.spec.highlightedTerms, raw.highlightedTerms);
      deepStrictEqual(normalized.spec.atlas, raw.atlas);
      strictEqual(Boolean(normalized.spec.diagramVisual || normalized.spec.diagramSvg), true, `${course.id} L${String(lesson.num)} lost its visual`);
    }
  }
}

// Re-measured 23 Dec 2026, when all 300 lessons were rewritten on the website: every slide has a drawn picture now, and Atlas
// closes a slide more often and hints less.
deepStrictEqual({ slides, terms, visuals, svgs, hints, recaps }, {
  slides: 432,
  terms: 1445,
  visuals: 432,
  svgs: 0,
  hints: 47,
  recaps: 298,
});

const component = await readFile(join(ROOT, 'src/components/teaching-slide.tsx'), 'utf8');
const visualComponent = await readFile(join(ROOT, 'src/components/lesson-visual.tsx'), 'utf8');
const runner = await readFile(join(ROOT, 'src/app/lesson.tsx'), 'utf8');
strictEqual(component.includes("useLessonStepState('teaching.dwellDeadline'"), true, 'dwell deadline is not preserved across back navigation');
strictEqual(component.includes("useLessonStepState('teaching.bottomReached'"), true, 'bottom gate is not preserved across back navigation');
strictEqual(component.includes("useLessonStepState('teaching.showRecap'"), true, 'recap state is not preserved across back navigation');
strictEqual(component.includes('useReducedMotion()'), true, 'teaching slide ignores Reduced Motion');
strictEqual(component.includes('Show me an example'), true, 'authored example follow-up is absent');
strictEqual(component.includes("width >= 1280"), true, 'desktop-only diagram guide breakpoint drifted');
strictEqual(component.includes("backgroundColor: '#14121C'"), true, 'canonical Atlas bubble surface drifted');
strictEqual(component.includes('spec.sectionLabel ?'), false, 'production web does not render a teaching-slide section label');
strictEqual(component.includes("content: { width: '100%', maxWidth: 800, alignSelf: 'center', paddingHorizontal: 24"), true, 'teaching content must keep the web 40-point total mobile gutter');
strictEqual(component.includes("title: { fontSize: 24, lineHeight: 32"), true, 'mobile teaching title must match web text-2xl sizing');
strictEqual(component.includes("paragraph: { color: 'rgba(244,244,245,0.90)', fontSize: 14, lineHeight: 23"), true, 'mobile teaching prose must match web text-sm sizing');
strictEqual(visualComponent.includes("style={{ color: accent }}>{r.value}"), false, 'comparison values must use the web foreground color, not sentiment accent');
strictEqual(visualComponent.includes("comparisonHeader: { fontSize: 13, lineHeight: 18, borderBottomWidth"), true, 'comparison headers must use the compact divided web treatment');
strictEqual(visualComponent.includes("comparisonRow: { paddingHorizontal: 6, paddingVertical: 4"), true, 'comparison rows must be visually compact like web');
strictEqual(visualComponent.includes("comparisonLabel: { flex: 1, fontSize: 12, lineHeight: 15"), true, 'comparison labels must match web sizing');
strictEqual(/comparisonValue: \{ flexShrink: 1, maxWidth: '64%', [^}]*fontSize: 12\.5, lineHeight: 16/.test(visualComponent), true, 'comparison values must match web sizing');
strictEqual(runner.includes("norm.kind === 'teaching'"), true, 'lesson runner does not dispatch teaching slides');
strictEqual(runner.includes("'teaching'"), true, 'lesson runner may render a duplicate footer CTA');

console.log(`teaching-slide parity ok — ${slides} slides, ${terms} terms, ${visuals} animated visuals, ${svgs} SVGs, ${hints} hints, ${recaps} recaps`);

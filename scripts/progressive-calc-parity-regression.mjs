#!/usr/bin/env node
import { deepStrictEqual, match, strictEqual } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const { COURSES, loadCourseLessons } = await import(pathToFileURL(join(ROOT, 'src/lib/curriculum/courseIndex.ts')).href);
const { normalizeStep, expandSteps, expandedStepIdentities } = await import(pathToFileURL(join(ROOT, 'src/lib/lesson-steps.ts')).href);

let authored = 0;
let quizScenes = 0;
let walkthroughScenes = 0;
let rounds = 0;
let explanations = 0;
let builds = 0;
let buildRounds = 0;
let reasons = 0;

for (const course of COURSES) {
  for (const lesson of await loadCourseLessons(course.id)) {
    for (const step of lesson.steps) {
      if (step.type === 'buildIt') {
        // The website asks these one at a time, each with its own answers and its own reason.
        const at = `${course.id} lesson ${lesson.num}`;
        const { kind, spec } = normalizeStep(step);
        strictEqual(kind, 'build', `${at}: build screen flattened`);
        deepStrictEqual([spec.title, spec.instruction], [step.title, step.instruction], `${at}: build title or instruction dropped`);
        deepStrictEqual(
          spec.calcSteps.map((r) => ({ label: r.prompt, options: [...r.options].sort(), right: r.options[r.correct], why: r.explanation })),
          step.slots.map((x) => ({ label: x.label, options: [...x.options].sort(), right: x.options[x.correct], why: x.why })),
          `${at}: a build question lost its own answers, its right answer or its reason`);
        builds += 1;
        buildRounds += spec.calcSteps.length;
        reasons += spec.calcSteps.filter((r) => r.explanation).length;
        continue;
      }
      if (step.type !== 'progressiveCalc') continue;
      authored += 1;
      rounds += step.calcSteps.length;
      explanations += step.calcSteps.filter((round) => 'explanation' in round && round.explanation).length;

      const walkthrough = 'label' in step.calcSteps[0];
      strictEqual(step.calcSteps.every((round) => ('label' in round) === walkthrough), true,
        `${course.id} lesson ${lesson.num}: mixed calculation modes`);
      if (walkthrough) walkthroughScenes += 1;
      else quizScenes += 1;

      const normalized = normalizeStep(step);
      strictEqual(normalized.kind, 'progressiveCalc', `${course.id} lesson ${lesson.num}: calculation flattened`);
      deepStrictEqual(normalized.spec, { title: step.title, calcSteps: step.calcSteps },
        `${course.id} lesson ${lesson.num}: authored calculation payload changed`);
      deepStrictEqual(expandSteps([step]), [step],
        `${course.id} lesson ${lesson.num}: authored calculation became outer lesson screens`);
      deepStrictEqual(expandedStepIdentities([step]), [{ authoredIndex: 0, subIndex: 0, subTotal: 1 }],
        `${course.id} lesson ${lesson.num}: outer progress no longer matches web`);
    }
  }
}

strictEqual(authored, 44, `expected 44 progressive calculations, found ${authored}`);
// Re-measured 23 Dec 2026, when all 300 lessons were rewritten on the website: the five read-along sums became questions, sums
// got shorter, and most rounds now say how the answer was worked out.
strictEqual(quizScenes, 44, `expected 44 quiz calculations, found ${quizScenes}`);
strictEqual(walkthroughScenes, 0, `expected no walkthrough calculations, found ${walkthroughScenes}`);
strictEqual(rounds, 127, `expected 127 internal rounds, found ${rounds}`);
strictEqual(explanations, 104, `expected 104 authored working-out explanations, found ${explanations}`);

strictEqual(builds, 29, `expected 29 build screens, found ${builds}`);

const component = await readFile(join(ROOT, 'src/components/progressive-calc.tsx'), 'utf8');
const runner = await readFile(join(ROOT, 'src/app/lesson.tsx'), 'utf8');
match(component, /reduced \? 0 : 800/, 'quiz auto-advance no longer matches the production 800ms delay');
match(component, /Math\.ceil\(steps\.length \/ 2\)/, 'quiz pass threshold drifted from production');
match(component, /Follow the calculation, step by step/, 'walkthrough guidance is missing');
match(component, /Reveal next step/, 'walkthrough reveal action is missing');
match(component, /useLessonStepState\('progressive\.index'/, 'Previous no longer restores internal calculation progress');
match(component, /current\.explanation \|\| !correct\) return;/, 'a missed answer moves on before the learner can look at it');
// 23 Dec 2026: "finished" was saved, so Previous then Continue did nothing and the learner had to close the lesson.
strictEqual(/progressive\.finished/.test(component), false, 'a finished sum is dead when Previous brings it back');
match(component, /\{moving \? null : <Button label="Continue"/, 'an answered question can be left with no way on');
match(component, /scrollToEnd\(/, 'the reason can sit under Atlas on a short phone');
match(component, /scrollTo\(\{ y: 0/, 'the next question can start behind the top bar');
match(component, /<View style=\{styles\.asks\}>\s*<Atlas /, 'Atlas sits beside the title: floating, he covered the fourth answer and his hint bubble did too (personal-finance:13)');
match(runner, /norm\.kind === 'progressiveCalc' \|\| norm\.kind === 'build'/, 'lesson runner does not dispatch the calculation scene');
match(runner, /OWN_CTA_STEPS = new Set\(\[[^\]]*'build', 'progressiveCalc'/,
  'generic lesson footer can overlap the calculation CTA');

console.log(`PASS — ${authored} authored calculations remain ${authored} outer scenes with ${rounds} internal rounds (${quizScenes} quiz, ${walkthroughScenes} walkthrough, ${explanations} explanations); ${builds} build screens ask ${buildRounds} questions one at a time, ${reasons} with a reason.`);

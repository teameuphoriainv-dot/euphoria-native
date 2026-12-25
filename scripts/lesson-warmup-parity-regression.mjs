import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { COURSES, loadCourseLessons as loadAuthoredLessons } from '../src/lib/curriculum/courseIndex.ts';
import {
  buildRecallQuiz,
  completedLessonNumbers,
} from '../src/lib/lesson-warmup-recall.ts';

const lesson = readFileSync(new URL('../src/app/lesson.tsx', import.meta.url), 'utf8');
const warmup = readFileSync(new URL('../src/components/lesson-warmup.tsx', import.meta.url), 'utf8');

assert.match(lesson, /<AmbientBackground starCount=\{40\} \/>/, 'lesson must retain the quiet ambient background');
assert.doesNotMatch(lesson, /<LessonBackground/, 'moving lesson orbs must not return to the lesson shell');
assert.match(lesson, /completedLessonIds=\{completedLessonIds\}/, 'warmup must receive actual completion history');

assert.doesNotMatch(warmup, /PRIMERS|how are you feeling|focus check/i, 'retired mood primers must not return');
assert.doesNotMatch(warmup, /RadialGradient|warmup-flame/, 'production warmup has no flame halo');
assert.match(warmup, /PixelSpriteView sprite=\{flameSprite\} scale=\{9\} play="loop"/, 'warmup must use the canonical 144px looping pixel flame');
assert.match(warmup, /First, a quick check on what you have already covered\./, 'recall intro copy must match production');
assert.match(warmup, /From lesson \{current\.fromLesson\}/, 'recall questions must identify their source lesson');
assert.doesNotMatch(warmup, /type="label"|toUpperCase/, 'no small capitals above the question (the website dropped them 2026-12-23)');
assert.match(warmup, /beat < available\.length \? 'Next' : 'Start lesson'/, 'answered recalls must advance manually');
assert.match(warmup, /AtlasSpeech text=\{`It was \$\{quoted\(/, 'wrong recall answers must get the canonical Atlas correction, with one set of quote marks');

assert.deepEqual(
  completedLessonNumbers('personal-finance', ['personal-finance:1', 'global-economics:2', 'personal-finance:4', 'personal-finance:nope']),
  [1, 4],
  'completed lesson ids must remain course-scoped and numeric',
);
assert.deepEqual(await buildRecallQuiz('investing-fundamentals', 1, []), [], 'first lesson must not invent recall questions');
const recall = await buildRecallQuiz('investing-fundamentals', 5, [1, 2, 3, 4, 8]);
assert.equal(recall.length, 2, 'warmup must cap recall at two questions');
assert.ok(recall.every((question) => question.fromLesson < 5), 'warmup must only draw from earlier completed lessons');
assert.deepEqual(recall, await buildRecallQuiz('investing-fundamentals', 5, [1, 2, 3, 4, 8]), 'warmup selection must be deterministic');

/*
 * EVERY LESSON, ALONE. Each one is recalled as the only lesson finished, so a bad question cannot hide
 * behind a better neighbour, and by four later lessons, because each picks its own two.
 */
const silent = [], hidden = [], long = [], broken = [];
const seat = [0, 0, 0, 0];
let most = 0;
for (const course of COURSES) {
  const authored = await loadAuthoredLessons(course.id);
  for (const { num, challenge } of authored) {
    const old = new Set((challenge ?? []).map((question) => question.question));
    const asked = (await Promise.all([1, 2, 3, 4].map((later) => buildRecallQuiz(course.id, num + later, [num])))).flat();
    const key = `${course.id}:${num}`;
    if (!asked.length) silent.push(key);
    for (const { question, options, correct } of asked) {
      if (options.length === 4) seat[correct] += 1;
      const words = [question, ...options].join(' ').split(/\s+/).length;
      most = Math.max(most, words);
      if (words > 85) long.push(`${key} (${words} words)`);
      if (old.has(question)) hidden.push(key);
      if (options.length < 2 || new Set(options).size !== options.length || !options[correct]) broken.push(key);
    }
  }
}
const some = (list) => `${new Set(list).size}: ${[...new Set(list)].slice(0, 12).join(', ')}`;
assert.ok(!silent.length, `lessons that leave nothing to recall, ${some(silent)}`);
assert.ok(!hidden.length, `lessons recalled with the round no learner sees, ${some(hidden)}`);
assert.ok(!long.length, `recall questions too long for a small phone, ${some(long)}`);
assert.ok(!broken.length, `recall questions without one real answer, ${some(broken)}`);
assert.ok(Math.max(...seat) / seat.reduce((a, b) => a + b, 0) < 0.3, `the right answer sits in one place too often: of four seats it takes them ${seat.join(', ')} times`);

console.log(`lesson warmup parity regression: passed (all 300 lessons, the longest question is ${most} words)`);

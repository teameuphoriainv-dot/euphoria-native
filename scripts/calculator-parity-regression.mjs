import assert from 'node:assert/strict';
import fs from 'node:fs';

const component = fs.readFileSync(new URL('../src/components/calc-blanks.tsx', import.meta.url), 'utf8');
const lesson = fs.readFileSync(new URL('../src/app/lesson.tsx', import.meta.url), 'utf8');

assert.match(component, /onComplete: \(correct: boolean\) => void/, 'calculator must report the web completion result');
assert.match(component, /placeholder="0"/, 'calculator inputs must use the web numeric placeholder');
assert.match(component, /editable=\{!checked\}/, 'calculator inputs must lock after Check Answers');
assert.match(component, /Check Answers/, 'calculator must use the canonical web CTA copy');
assert.match(component, /All values correct!/, 'calculator must show the canonical success summary');
assert.match(component, /of \$\{spec\.blanks\.length\} correct/, 'calculator must show the canonical partial-score summary');
// Changed on purpose, 23 Dec 2026. The website moves on by itself after 1.4 seconds. Here that was too short to read the right
// numbers after a miss, and Previous brought the screen back with no timer and no button, so the learner was stuck.
assert.doesNotMatch(component, /setTimeout/, 'calculator must wait for the learner, not a timer');
assert.match(component, /<Button label="Continue" full onPress=\{\(\) => onComplete\(results\.every\(\(r\) => r\.ok\)\)\} \/>/, 'a checked calculator must offer Continue');
assert.match(lesson, /norm\?\.kind === 'calc'/, 'calculator must be treated as self-advancing');
assert.match(lesson, /'progressiveCalc', 'calc'/, 'calculator must own its CTA instead of stacking the lesson footer');

console.log('calculator parity ok');

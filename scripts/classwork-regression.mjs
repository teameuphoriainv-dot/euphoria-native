/**
 * CLASSWORK: the grade on the phone is the grade in the teacher's book, and nobody gets credit for
 * somebody else's lessons.
 *
 * Part 1 runs the rules in src/lib/classwork/model.ts. Part 2 pins the three wires that make a
 * finished lesson reach the teacher, each of which fails silently if it is dropped.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  addFinish, arrange, batchFor, closedLessons, dueWords, nextLesson, openClassworkLessons, ownerless, rightAnswer, SEND_MAX, withoutSent, withWaiting,
} from '../src/lib/classwork/model.ts';

const NOW = new Date('2027-01-13T18:00:00Z');
const YESTERDAY = '2027-01-12T18:00:00Z';
const FRIDAY = '2027-01-15T18:00:00Z';
const cls = { id: 'c1', name: 'Personal Finance', period: '3', grading: null, teacherName: 'Ms. Lee', educatorId: 't1' };
const work = (over) => ({
  id: 'a', title: 'Work', instructions: null, kind: 'course', course_id: 'personal-finance', lesson_numbers: [7, 8], questions: null,
  category: 'lesson', class_ids: ['c1'], due_date: FRIDAY, scheduled_at: null, is_published: true, allow_late: true, late_penalty: 0,
  max_attempts: 1, show_results: true, ...over,
});
const did = (l, at, acc = 90) => ({ c: 'personal-finance', l, at, acc });
const see = (assignments, progress = [], submissions = [], overrides = [], grading = null) =>
  arrange({ classes: [{ ...cls, grading }], assignments, submissions, overrides, progress, announcements: [] }, NOW);
const only = (v) => [...v.todo, ...v.done][0];

const half = see([work({})], [did(7, YESTERDAY)]);
const late = see([work({ due_date: YESTERDAY, late_penalty: 10 })], [did(7, '2027-01-13T09:00:00Z'), did(8, '2027-01-13T10:00:00Z')]);
const shut = see([work({ due_date: YESTERDAY, allow_late: false })], [did(7, '2027-01-11T09:00:00Z'), did(8, '2027-01-13T10:00:00Z')]);
const quiz = work({ id: 'q', kind: 'quiz', category: 'quiz', course_id: null, lesson_numbers: [], questions: [] });
const handed = (over) => ({ assignment_id: 'q', status: 'completed', score: 80, teacher_score: null, feedback: null, answers: null, question_grades: null, submitted_at: YESTERDAY, completed_at: YESTERDAY, attempt: 1, ...over });

const A = { who: 'ana', course: 'personal-finance', lesson: 7, finishedAt: '2027-01-11T10:00:00Z', accuracy: 60 };
const B = { ...A, who: 'ben' };
const again = { ...A, finishedAt: '2027-01-12T10:00:00Z', accuracy: 95 };

const cases = [
  ['one of two lessons is started, not done', only(half).cell.status, 'started'],
  ['the next lesson is the unfinished one', nextLesson(only(half)), 8],
  ['only unfinished lessons open past the free plan', openClassworkLessons(half), ['personal-finance:8']],
  ['every lesson done earns 100', only(see([work({})], [did(7, YESTERDAY), did(8, YESTERDAY)])).cell.score, 100],
  ['a teacher can grade on accuracy instead', only(see([work({})], [did(7, YESTERDAY, 70), did(8, YESTERDAY, 90)], [], [], { weights: { lesson: 50, quiz: 50 }, missingAsZero: true, lessonCredit: 'accuracy' })).cell.score, 80],
  ['late work loses the teacher\'s points', [only(late).cell.status, only(late).cell.score], ['late', 90]],
  ['after a closed due date a late lesson does not count', [only(shut).cell.status, only(shut).cell.score, only(shut).closed], ['partial', 50, true]],
  ['closed work moves out of the to do list', shut.todo.length, 0],
  ['closed work never opens a lesson', openClassworkLessons(shut), []],
  ['one student\'s new due date wins', only(see([work({ due_date: YESTERDAY })], [], [], [{ assignment_id: 'a', due_date: FRIDAY, excused: false }])).cell.status, 'todo'],
  ['excused work is finished with no grade', [only(see([work({})], [], [], [{ assignment_id: 'a', due_date: null, excused: true }])).cell.status, see([work({})], [], [], [{ assignment_id: 'a', due_date: null, excused: true }]).classes[0].average], ['excused', null]],
  ['a quiz with written answers waits for the teacher', only(see([quiz], [], [handed({ status: 'submitted', score: null })])).cell.status, 'to_grade'],
  ['the teacher\'s own grade wins', only(see([quiz], [], [handed({ teacher_score: 88 })])).cell.score, 88],
  ['the average weighs lessons and quizzes', see([work({}), quiz], [did(7, YESTERDAY), did(8, YESTERDAY)], [handed({})]).classes[0].average, 90],
  ['soonest due comes first', see([work({ id: 'later' }), work({ id: 'soon', due_date: '2027-01-14T18:00:00Z' }), work({ id: 'never', due_date: null })]).todo.map((w) => w.a.id), ['soon', 'later', 'never']],
  ['no due date reads as a sentence', dueWords(null, NOW), 'No due date'],
  ['the right choice is shown in words', rightAnswer({ id: 'x', type: 'choice', prompt: '', points: 1, options: ['a', 'b'] }, { correct: 1 }), 'b'],
  // Whose lesson is it
  ['a second go keeps the first date and the best score', addFinish([A], again), [{ ...A, accuracy: 95 }]],
  ['a worse second go does not lower it', addFinish([again], A), [{ ...A, accuracy: 95 }]],
  ['two students on one phone stay two rows', addFinish([A], B).length, 2],
  ['only the signed-in student\'s lessons are sent', batchFor([A, B], 'ben'), [B]],
  ['one call never goes over the server\'s limit', batchFor(Array.from({ length: SEND_MAX + 5 }, (_, i) => ({ ...A, lesson: i })), 'ana').length, SEND_MAX],
  ['what was sent leaves the list', withoutSent([A, B], [A]), [B]],
  ['a lesson replayed while it was being sent goes again', withoutSent(addFinish([A], again), [A]).length, 1],
  // A lesson done on time and replayed after the due date, with no signal
  ['a late replay does not make on-time work late', (() => {
    const replay = { who: 'ana', course: 'personal-finance', lesson: 8, finishedAt: '2027-01-13T10:00:00Z', accuracy: 60 };
    const c = only(see([work({ due_date: YESTERDAY, late_penalty: 20 })], withWaiting([did(7, '2027-01-11T09:00:00Z'), did(8, '2027-01-11T10:00:00Z', 100)], [replay], NOW))).cell;
    return [c.status, c.score];
  })(), ['done', 100]],
  ['a waiting lesson is one row with the best score', withWaiting([did(7, YESTERDAY, 60)], [again], NOW), [{ ...did(7, YESTERDAY, 95), at: again.finishedAt }]],
  ['a waiting lesson the server has not seen counts now', withWaiting([], [B], NOW).length, 1],
  // Closed lessons
  ['a closed lesson is closed, unless it was set as work', closedLessons({ assignments: [work({})], locks: [{ course_id: 'personal-finance', locked_lessons: [8, 9] }] }), ['personal-finance:9']],
  ['no locks from the server closes nothing', closedLessons({ assignments: [work({})] }), []],
  ['only lessons with nobody\'s name are asked about', ownerless(['x:1', 'x:2'], { 'x:1': 'ana' }), ['x:2']],
];
for (const [name, got, want] of cases) assert.deepEqual(got, want, name);

/* ── The wires ── */
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const lesson = read('src/app/lesson.tsx');
const done = lesson.indexOf('completeLesson(completedId, xp, minutesSpent);');
const sent = lesson.indexOf('recordLessonFinish(courseId, lessonNum, accuracy(firstTryLog));');
assert.ok(done > 0 && sent > done, 'lesson.tsx must report a finish AFTER completeLesson: before it, the lesson would leave the classwork list and use up the free one');
assert.match(read('src/app/_layout.tsx'), /useEffect\(\(\) => startClassworkSync\(\), \[\]\)/, 'nothing sends lessons finished offline');
assert.match(read('src/app/settings/[section].tsx'), /deleteProfile\(\);\s*forgetClasswork\(\);/, 'deleting an account must also delete the lessons waiting to be sent');
assert.match(read('src/lib/entitlement.ts'), /closedLessons\.includes\(lesson\)\)[^\n]*closed-by-teacher[^\n]*\n\s*if \(s\.isPro\)/, 'a lesson a teacher closed must stay closed for Pro too');
assert.match(read('src/lib/classwork/index.ts'), /multiRemove\(keys\.filter\(\(k\) => k\.startsWith\(DRAFT\)\)\)/, 'deleting an account must also delete half-written quizzes');
assert.match(read('src/lib/auth.ts'), /@euphoria\.local/, 'a username from a teacher can no longer sign in');
const auth = read('src/app/auth.tsx');
assert.match(read('src/app/classwork/index.tsx'), /mode: 'signin', next: 'classwork'/, 'signing in from My class must say where to come back to');
assert.match(auth, /params\.next === 'classwork'\) router\.dismissTo\('\/classwork'/, 'a student who signs in from My class must land back in it, not on Home');
assert.ok(auth.indexOf('{authError && (') > auth.indexOf('secureTextEntry'), 'a wrong password must say so even where the Apple and Google buttons are missing');
assert.match(read('src/components/classwork/join-form.tsx'), /if \(latest\.current !== next\) return;/, 'a slow answer about an old code could show one class and join another');
assert.match(read('src/app/you.tsx'), /route: '\/classwork'/, 'no way to reach classwork from Settings');

console.log(`classwork regression: PASS (${cases.length} cases)`);

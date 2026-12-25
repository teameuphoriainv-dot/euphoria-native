import { loadCourseLessons, type PathwayLesson } from './curriculum/index.ts';
import { LAB_LOADERS } from './lab-lessons/index.ts';
import { NATIVE_LESSON_LOADERS } from './native-lessons/index.ts';
import { askedInLab, type Asked } from './pathway/lab/recall.ts';

export interface RecallQuestion {
  question: string;
  options: string[];
  correct: number;
  fromLesson: number;
  fromTitle: string;
}

const MAX_QUESTIONS = 2;

function pickIndices(count: number, take: number, seed: number): number[] {
  if (count <= take) return Array.from({ length: count }, (_, index) => index);
  const chosen: number[] = [];
  let state = seed * 9301 + 49297;
  while (chosen.length < take) {
    state = (state * 9301 + 49297) % 233280;
    const index = Math.floor((state / 233280) * count);
    if (!chosen.includes(index)) chosen.push(index);
  }
  return chosen;
}

export function completedLessonNumbers(courseId: string, completedLessonIds: string[]): number[] {
  const prefix = `${courseId}:`;
  return completedLessonIds
    .filter((id) => id.startsWith(prefix))
    .map((id) => Number(id.slice(prefix.length)))
    .filter((number) => Number.isInteger(number) && number > 0);
}

/**
 * The answers in a mixed order, the website's way (warmupRecall.ts there). The authors put the right one
 * first or second nearly every time, and the lesson's own screens mix them, so a warmup that did not
 * could be passed without reading. Seeded like pickIndices, so opening it again shows the same order.
 */
function mixed({ question, options, correct }: Asked, seed: number): Asked {
  const order = options.map((_, index) => index);
  let state = [...question].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 233280, seed * 7919);
  for (let index = order.length - 1; index > 0; index--) {
    state = (state * 9301 + 49297) % 233280;
    const other = Math.floor((state / 233280) * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return { question, options: order.map((index) => options[index]), correct: order.indexOf(correct) };
}

/**
 * The questions to recall a lesson with, by the website's rule (warmupRecall.ts there): the ones the
 * learner answered inside it, so the warmup never asks about something the lesson did not say. A
 * hands-on lesson keeps its own list, and a story lesson its own questions.
 *
 * Never the stored mastery round of a course lesson. No learner has seen it since 2026-12-23, and it
 * is far longer and harder than the lessons: about 570 of its questions did not fit an iPhone SE.
 */
async function askedIn(courseId: string, lesson: PathwayLesson): Promise<Asked[]> {
  const key = `${courseId}:${String(lesson.num)}`;
  const lab = LAB_LOADERS[key];
  if (lab) return askedInLab(key, (await lab()).steps);
  if (NATIVE_LESSON_LOADERS[key]) return lesson.challenge ?? [];
  return lesson.steps.flatMap((step) => (step.type === 'microCheck' || step.type === 'quiz' ? [step] : []));
}

export async function buildRecallQuiz(
  courseId: string,
  currentLesson: number,
  completed: number[],
): Promise<RecallQuestion[]> {
  const earlier = completed.filter((number) => number < currentLesson).sort((a, b) => a - b);
  if (!earlier.length) return [];

  let lessons: PathwayLesson[];
  try {
    lessons = await loadCourseLessons(courseId);
  } catch {
    return [];
  }

  const pool: RecallQuestion[] = [];
  for (const number of earlier.slice(-4).reverse()) {
    const lesson = lessons.find((candidate) => candidate.num === number);
    if (!lesson) continue;
    // a warmup must never be the reason a lesson fails to open
    for (const question of await askedIn(courseId, lesson).catch(() => [])) {
      if (!question?.question || !question.options?.length) continue;
      if (!(question.correct >= 0 && question.correct < question.options.length)) continue;
      pool.push({
        ...mixed(question, currentLesson),
        fromLesson: lesson.num,
        fromTitle: lesson.title,
      });
    }
  }

  return pickIndices(pool.length, MAX_QUESTIONS, currentLesson).map((index) => pool[index]);
}

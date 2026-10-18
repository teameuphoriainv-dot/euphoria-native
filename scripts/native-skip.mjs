/**
 * NATIVE lessons (src/lib/native-lessons, 2026-10-15) for the pins that measure the DERIVED lesson. A
 * native lesson replaces its whole lesson in the app: no deck is derived, no title is cut, no question
 * is shortened and no placed part is drawn, and scripts/native-lesson-pin.mjs holds its wording and
 * budgets instead. So the placement pins still check a part's RAW build (the placement data stays valid
 * for the web and for a native lesson that goes stale and falls back) but skip the WRAPPED deck, and the
 * corpus walks (question-shortener, title-cut) skip native lessons. Each pin names what it skipped on its
 * OK line, so a skip is never silent.
 *
 * Run under `node --import ./scripts/ts-resolve-hooks.mjs`, like the pins that import it.
 */
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = new URL('..', import.meta.url).pathname;
const { nativeLessonKeys, loadNativeLesson } = await import(pathToFileURL(join(ROOT, 'src/lib/native-lessons/index.ts')).href);
const NATIVE = new Set(nativeLessonKeys());

/** True when a native lesson replaces lesson `num` of `course`. */
export const isNativeLesson = (course, num) => NATIVE.has(`${course}:${String(num)}`);

/** True when `course:lesson:step` sits in a lesson a native lesson replaces. */
export const isNativeKey = (key) => NATIVE.has(key.split(':').slice(0, 2).join(':'));

/** The OK-line note for the keys a pin skipped, or '' when it skipped none. */
export const nativeNote = (keys) => (keys.length ? ` Wrapped checks skipped (a native lesson replaces the lesson): ${keys.join(', ')}.` : '');

/**
 * Registered SHORT native lessons (types.ts `shape: 'short'`, owner 2026-10-17) whose synced lesson had a
 * mastery challenge and which no longer do: 2 or 3 questions feed later warmups without a mastery test.
 * The corpus pins that count challenge coverage expect exactly these to move it, and name them.
 */
export async function shortLessonsDroppingChallenge() {
  const R = await import(pathToFileURL(join(ROOT, 'src/lib/curriculum/courseIndex.ts')).href);
  const { hasMasteryChallenge } = await import(pathToFileURL(join(ROOT, 'src/lib/mastery-challenge-model.ts')).href);
  const out = [];
  for (const key of NATIVE) {
    const native = await loadNativeLesson(key);
    if (native?.shape !== 'short') continue;
    const [course, num] = key.split(':');
    const raw = (await R.loadCourseLessons(course)).find((l) => l.num === Number(num));
    if (hasMasteryChallenge(raw?.challenge) && !hasMasteryChallenge(native.challenge)) out.push(key);
  }
  return out;
}

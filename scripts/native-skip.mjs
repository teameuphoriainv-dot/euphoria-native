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
const { nativeLessonKeys } = await import(pathToFileURL(join(ROOT, 'src/lib/native-lessons/index.ts')).href);
const NATIVE = new Set(nativeLessonKeys());
const { LAB_LOADERS } = await import(pathToFileURL(join(ROOT, 'src/lib/lab-lessons/index.ts')).href);
const LAB = new Set(Object.keys(LAB_LOADERS));

/** True when a native lesson replaces lesson `num` of `course`. */
export const isNativeLesson = (course, num) => NATIVE.has(`${course}:${String(num)}`);

/**
 * True when lesson `num` of `course` is replaced whole, by a native lesson or by one of the website's
 * hands-on lab lessons (src/lib/lab-lessons, 2026-12-23). Its synced steps never reach the phone.
 */
export const isReplacedLesson = (course, num) => isNativeLesson(course, num) || LAB.has(`${course}:${String(num)}`);
export const REPLACED_COUNT = new Set([...NATIVE, ...LAB]).size;

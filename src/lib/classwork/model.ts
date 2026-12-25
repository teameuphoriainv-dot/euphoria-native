/**
 * A student's classwork, as plain functions: what is due, what is finished, what it scored.
 *
 * THE GRADING RULES ARE THE WEBSITE'S. `computeCell` and `weightedAverage` mirror
 * euphoriaweb `src/features/educator/model/gradebook.ts`, which is what the teacher's gradebook
 * uses, so a student never sees one grade on the phone and another in class. Change them there first.
 *
 * KEEP THIS FILE FREE OF IMPORTS AND ERASABLE-SYNTAX-ONLY: scripts/classwork-regression.mjs runs it
 * as it is.
 */

export type Category = 'lesson' | 'quiz';
export type GradingRules = {
  weights: Record<Category, number>;
  missingAsZero: boolean;
  lessonCredit?: 'completion' | 'accuracy';
};
export const DEFAULT_GRADING: GradingRules = { weights: { lesson: 50, quiz: 50 }, missingAsZero: true, lessonCredit: 'completion' };

/** What a student may see. Answers live in the key, which the server keeps. */
export type Question = {
  id: string;
  type: 'choice' | 'number' | 'fill' | 'written';
  prompt: string;
  points: number;
  options?: string[];
  lookFor?: string[];
};
export type AnswerKeyEntry = { correct?: number; value?: number; answers?: string[]; sample?: string; explanation?: string };
export type AnswerKey = Record<string, AnswerKeyEntry>;
export type QuestionGrade = { earned: number | null; max: number; correct?: boolean };
export type Answers = Record<string, string | number>;

export type Assignment = {
  id: string;
  title: string;
  instructions: string | null;
  kind: 'quest' | 'course' | 'quiz';
  course_id: string | null;
  lesson_numbers: number[];
  questions: Question[] | null;
  category: Category;
  class_ids: string[];
  educator_id?: string;
  due_date: string | null;
  scheduled_at: string | null;
  is_published: boolean;
  allow_late: boolean;
  late_penalty: number;
  max_attempts: number;
  show_results: boolean;
};
export type Submission = {
  assignment_id: string;
  status: string;
  score: number | null;
  teacher_score: number | null;
  feedback: string | null;
  answers: Answers | null;
  question_grades: Record<string, QuestionGrade> | null;
  submitted_at: string | null;
  completed_at: string | null;
  attempt: number;
};
export type Override = { assignment_id: string; due_date: string | null; excused: boolean };
/** One finished lesson, on the website or in the app. */
export type ProgressRow = { c: string; l: number; at: string | null; acc: number | null; app?: boolean };
export type MyClass = {
  id: string;
  name: string;
  period: string | null;
  grading: GradingRules | null;
  teacherName: string | null;
  educatorId: string;
};
/** What `my_classwork()` answers. */
export type Raw = {
  classes: MyClass[];
  assignments: Assignment[];
  submissions: Submission[];
  overrides: Override[];
  progress: ProgressRow[];
  /** Lessons a teacher closed to the class for now. */
  locks?: { course_id: string; locked_lessons: number[] }[];
  announcements: { id: string; body: string; at: string; className: string }[];
};

export type Status = 'done' | 'late' | 'partial' | 'missing' | 'to_grade' | 'started' | 'todo' | 'scheduled' | 'excused';
export type Cell = {
  status: Status;
  /** 0 to 100 after any late penalty, or null when it does not count yet. */
  score: number | null;
  overridden: boolean;
  done: number;
  total: number;
  finishedAt: string | null;
  due: string | null;
  feedback: string | null;
};
export type Work = {
  a: Assignment;
  cell: Cell;
  cls?: MyClass;
  sub?: Submission;
  /** Past due, and the teacher takes no late work. */
  closed: boolean;
  /** Lesson numbers in this assignment that are finished. */
  finished: number[];
};
export type Classwork = {
  classes: { cls: MyClass; average: number | null }[];
  todo: Work[];
  done: Work[];
  announcements: Raw['announcements'];
};

const blank = (status: Status, due: string | null): Cell =>
  ({ status, score: null, overridden: false, done: 0, total: 0, finishedAt: null, due, feedback: null });

export function computeCell(
  a: Assignment,
  s: Submission | undefined,
  o: Override | undefined,
  progress: readonly ProgressRow[],
  rules: GradingRules,
  now: Date,
): Cell {
  const due = o?.due_date ?? a.due_date;
  if (o?.excused) return { ...blank('excused', due), feedback: s?.feedback ?? null };
  if (!a.is_published && !(a.scheduled_at && new Date(a.scheduled_at) <= now)) return blank('scheduled', due);

  const pastDue = !!due && new Date(due) < now;
  let done = 0;
  let total = 1;
  let finishedAt: string | null = null;
  let raw: number | null = null;
  let status: Status;

  if (a.kind === 'course') {
    const wanted = new Set(a.lesson_numbers);
    // When late work is closed, a lesson finished after the due date does not count.
    const rows = progress.filter((p) => p.c === a.course_id && wanted.has(p.l) && (a.allow_late || !due || !p.at || new Date(p.at) <= new Date(due)));
    total = wanted.size;
    done = new Set(rows.map((p) => p.l)).size;
    if (done === total) {
      finishedAt = rows.reduce<string | null>((m, p) => (p.at && (!m || p.at > m) ? p.at : m), null);
      const known = rows.filter((p) => p.acc !== null).map((p) => p.acc as number);
      raw = rules.lessonCredit === 'accuracy'
        ? (known.length ? Math.round(known.reduce((x, y) => x + y, 0) / known.length) : null)
        : 100;
      status = 'done';
    } else if (pastDue) {
      status = done > 0 ? 'partial' : 'missing';
      raw = done > 0 ? Math.round((100 * done) / total) : rules.missingAsZero ? 0 : null;
    } else {
      status = done > 0 ? 'started' : 'todo';
    }
  } else {
    const handedIn = !!s?.submitted_at || s?.status === 'completed' || s?.status === 'submitted';
    if (handedIn && s) {
      done = 1;
      finishedAt = s.submitted_at ?? s.completed_at;
      raw = s.score;
      status = s.status === 'submitted' ? 'to_grade' : 'done';
    } else if (pastDue) {
      status = 'missing';
      raw = rules.missingAsZero ? 0 : null;
    } else {
      status = s ? 'started' : 'todo';
    }
  }

  const isLate = !!finishedAt && !!due && new Date(finishedAt) > new Date(due);
  if (isLate && status === 'done') status = 'late';
  if (isLate && raw !== null) raw = Math.max(0, raw - (a.late_penalty ?? 0));

  const overridden = s?.teacher_score != null;
  if (overridden) {
    raw = s?.teacher_score ?? null;
    if (status !== 'done' && status !== 'late') status = isLate ? 'late' : 'done';
  }
  return { status, score: raw, overridden, done, total, finishedAt, due, feedback: s?.feedback ?? null };
}

/** Weighted average over the categories that have a grade. Null when nothing counts yet. */
export function weightedAverage(items: readonly { category: Category; score: number | null }[], rules: GradingRules): number | null {
  let sum = 0;
  let weight = 0;
  for (const cat of ['lesson', 'quiz'] as const) {
    const scores = items.filter((i) => i.category === cat && i.score !== null).map((i) => i.score as number);
    const w = rules.weights[cat] ?? 0;
    if (!scores.length || w <= 0) continue;
    sum += w * (scores.reduce((x, y) => x + y, 0) / scores.length);
    weight += w;
  }
  return weight > 0 ? Math.round(sum / weight) : null;
}

const FINISHED: ReadonlySet<Status> = new Set(['done', 'late', 'to_grade', 'excused']);

/** The server's answer as two lists: what is left, soonest first, and what is behind you. */
export function arrange(raw: Raw, now: Date): Classwork {
  const rulesOf = (c: MyClass | undefined): GradingRules => ({ ...DEFAULT_GRADING, ...c?.grading });
  const items: Work[] = raw.assignments.map((a) => {
    const cls = raw.classes.find((c) => a.class_ids.includes(c.id)) ?? raw.classes.find((c) => c.educatorId === a.educator_id);
    const sub = raw.submissions.find((s) => s.assignment_id === a.id);
    const cell = computeCell(a, sub, raw.overrides.find((o) => o.assignment_id === a.id), raw.progress, rulesOf(cls), now);
    const finished = a.kind === 'course'
      ? a.lesson_numbers.filter((n) => raw.progress.some((p) => p.c === a.course_id && p.l === n))
      : [];
    return { a, cell, cls, sub, finished, closed: !a.allow_late && !!cell.due && new Date(cell.due) < now };
  });
  const byDue = (x: Work, y: Work) => (x.cell.due ?? '9').localeCompare(y.cell.due ?? '9');
  const over = (w: Work) => FINISHED.has(w.cell.status) || w.closed;
  return {
    classes: raw.classes.map((cls) => ({
      cls,
      average: weightedAverage(items.filter((i) => i.cls?.id === cls.id || i.a.class_ids.includes(cls.id)).map((i) => ({ category: i.a.category, score: i.cell.score })), rulesOf(cls)),
    })),
    todo: items.filter((i) => !over(i)).sort(byDue),
    done: items.filter(over).sort((x, y) => byDue(y, x)),
    announcements: raw.announcements,
  };
}

/** The next lesson to open in a lesson assignment: the first unfinished one, or the first of all. */
export const nextLesson = (w: Work): number => w.a.lesson_numbers.find((n) => !w.finished.includes(n)) ?? w.a.lesson_numbers[0];

/** `course:lesson` for every lesson a teacher set that is still to do (see lib/free-plan.ts). */
export const openClassworkLessons = (c: Classwork): string[] =>
  c.todo.filter((w) => w.a.kind === 'course').flatMap((w) => w.a.lesson_numbers.filter((n) => !w.finished.includes(n)).map((n) => `${w.a.course_id ?? ''}:${String(n)}`));

const DAY_MS = 864e5;
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/** "today", "tomorrow", "Fri, Jan 8": a date as it reads inside a sentence. */
export function dayWords(iso: string, now: Date): string {
  const d = new Date(iso);
  if (sameDay(d, now)) return 'today';
  if (sameDay(d, new Date(now.getTime() + DAY_MS))) return 'tomorrow';
  if (sameDay(d, new Date(now.getTime() - DAY_MS))) return 'yesterday';
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

/** The whole phrase. A due date means the end of that day unless the teacher picked a time. */
export function dueWords(iso: string | null, now: Date): string {
  if (!iso) return 'No due date';
  const d = new Date(iso);
  const time = d.getHours() === 23 && d.getMinutes() === 59 ? '' : `, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  return `${d < now ? 'Was due' : 'Due'} ${dayWords(iso, now)}${time}`;
}

export const isBlank = (v: string | number | undefined): boolean => v === undefined || String(v).trim() === '';

/** The right answer in words, for looking back at a quiz. */
export function rightAnswer(q: Question, k: AnswerKeyEntry): string | undefined {
  if (q.type === 'choice') return q.options?.[k.correct ?? -1];
  if (q.type === 'number') return k.value === undefined ? undefined : String(k.value);
  return q.type === 'fill' ? k.answers?.join(', or ') : k.sample;
}

/* ── LESSONS ON THEIR WAY TO THE TEACHER ─────────────────────────────────────────────────────── */

/** A finished lesson the server has not confirmed yet, and WHOSE it is: two students may share a phone. */
export type Finish = { who: string; course: string; lesson: number; finishedAt?: string; accuracy?: number };

/** The most the server takes in one call. */
export const SEND_MAX = 400;

/** Adds a finish. The same lesson twice stays one row: the first date and the best score, like the server. */
export function addFinish(list: readonly Finish[], f: Finish): Finish[] {
  const same = (x: Finish) => x.who === f.who && x.course === f.course && x.lesson === f.lesson;
  const old = list.find(same);
  if (!old) return [...list, f];
  const dates = [old.finishedAt, f.finishedAt].filter((d): d is string => !!d).sort();
  const scores = [old.accuracy, f.accuracy].filter((n): n is number => n !== undefined);
  const merged: Finish = {
    who: f.who, course: f.course, lesson: f.lesson,
    ...(dates.length ? { finishedAt: dates[0] } : {}),
    ...(scores.length ? { accuracy: Math.max(...scores) } : {}),
  };
  return list.map((x) => (same(x) ? merged : x));
}

/** The next rows to send for the person signed in, and nobody else's. */
export const batchFor = (list: readonly Finish[], who: string): Finish[] => list.filter((f) => f.who === who).slice(0, SEND_MAX);

/** Takes out what was sent. A row that changed while it was on its way is not the one that was sent, so it stays. */
export const withoutSent = (list: readonly Finish[], sent: readonly Finish[]): Finish[] => list.filter((f) => !sent.includes(f));

/** Finished lessons nobody's name is on: done before the app kept names, or while signed out. */
export const ownerless = (completed: readonly string[], owners: Readonly<Record<string, string>>): string[] => completed.filter((k) => !owners[k]);

/**
 * The server's lessons with the ones still waiting on this phone folded in: one row a lesson, first
 * date and best score, exactly as the server will store them. Added as extra rows, a lesson done on
 * time and replayed after the due date read as late until it had been sent.
 */
export function withWaiting(rows: readonly ProgressRow[], waiting: readonly Finish[], now: Date): ProgressRow[] {
  const out = [...rows];
  for (const f of waiting) {
    const at = f.finishedAt ?? now.toISOString();
    const i = out.findIndex((p) => p.c === f.course && p.l === f.lesson);
    if (i < 0) {
      out.push({ c: f.course, l: f.lesson, at, acc: f.accuracy ?? null, app: true });
      continue;
    }
    const old = out[i];
    const scores = [old.acc, f.accuracy ?? null].filter((n): n is number => n !== null);
    out[i] = { ...old, at: !old.at || new Date(old.at) <= new Date(at) ? old.at : at, acc: scores.length ? Math.max(...scores) : null };
  }
  return out;
}

/** `lessonKey`s a teacher closed. Work they set is never closed, whatever the lock says. */
export function closedLessons(raw: Pick<Raw, 'assignments' | 'locks'>): string[] {
  const set = new Set(raw.assignments.flatMap((a) => a.lesson_numbers.map((n) => `${String(a.course_id)}:${String(n)}`)));
  return (raw.locks ?? []).flatMap((l) => l.locked_lessons.map((n) => `${l.course_id}:${String(n)}`)).filter((k) => !set.has(k));
}

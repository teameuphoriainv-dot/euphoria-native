/**
 * Classwork: the class a student is in, the work their teacher set, and the credit for doing it here.
 *
 * WHAT LEAVES THE PHONE. A finished lesson is noted with the account that was signed in, and only
 * goes to the server when that same person is in a class. Someone who is not in a class sends
 * nothing. The server keeps these apart from website XP, coins and streaks.
 *
 * WHY A WAITING LIST. A lesson finished on a bus has no signal. It waits on the phone, still counts
 * as done on the classwork page, and goes out the next time the app is open and online.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { AUTH_ENABLED, currentUserId, onAuthUserChange, supabase } from '@/lib/auth';
import { lessonKey, useApp } from '@/lib/store';
import {
  addFinish, arrange, batchFor, closedLessons, openClassworkLessons, ownerless, withoutSent, withWaiting,
  type AnswerKey, type Answers, type Classwork, type Finish, type QuestionGrade, type Raw,
} from './model';

type State = {
  /** Finished lessons the server has not confirmed. */
  outbox: Finish[];
  /** Who first finished each lesson on this phone, by `lessonKey`. */
  owners: Record<string, string>;
  /** The account last seen in a class, or ''. Only this person's lessons are sent. */
  memberId: string;
  /** The last answer from the server, for `who`. Not saved: grades are always read fresh. */
  raw: Raw | null;
  view: Classwork | null;
  who: string | null;
  /** The account signed in now: null when nobody is, undefined until the phone has looked. */
  userId: string | null | undefined;
  loading: boolean;
  error: string | null;
};

export const useClasswork = create<State>()(
  persist(
    (): State => ({ outbox: [], owners: {}, memberId: '', raw: null, view: null, who: null, userId: AUTH_ENABLED ? undefined : null, loading: false, error: null }),
    {
      name: 'euphoria-classwork',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ outbox: s.outbox, owners: s.owners, memberId: s.memberId }),
    },
  ),
);

const hydrated = () =>
  useClasswork.persist.hasHydrated()
    ? Promise.resolve()
    : new Promise<void>((done) => { useClasswork.persist.onFinishHydration(() => { done(); }); });

/** The server's own sentences ("This class is full") are written for students. Anything else is not. */
async function call<T>(name: string, args?: Record<string, unknown>): Promise<T> {
  const sb = supabase();
  if (!sb) throw new Error('Accounts are not switched on in this build yet.');
  const { data, error } = await sb.rpc(name, args);
  if (!error) return data as T;
  if (error.code === 'P0001') throw new Error(`${error.message}.`);
  throw new Error(/fetch|network|timed? ?out/i.test(error.message) ? 'We could not connect. Check your internet and try again.' : 'That did not work. Try again in a moment.');
}

export const readable = (e: unknown): string => (e instanceof Error ? e.message : 'That did not work. Try again in a moment.');

/** Lays the server's answer out again, counting lessons that are done here but still waiting to go. */
function show(raw: Raw, who: string): void {
  const waiting = useClasswork.getState().outbox.filter((f) => f.who === who);
  const now = new Date();
  const view = arrange({ ...raw, progress: withWaiting(raw.progress, waiting, now) }, now);
  useClasswork.setState({ raw, view, who });
  useApp.getState().setClassworkLessons(openClassworkLessons(view), closedLessons(raw));
}

async function load(who: string): Promise<void> {
  const raw = await call<Raw>('my_classwork');
  // Somebody else signed in while this was on its way: these are not their grades.
  if (currentUserId() !== who) return;
  const { memberId } = useClasswork.getState();
  useClasswork.setState({ memberId: raw.classes.length > 0 ? who : memberId === who ? '' : memberId });
  show(raw, who);
}

/** Sends the signed-in student's waiting lessons. True when anything went. */
async function send(who: string): Promise<boolean> {
  let went = false;
  for (;;) {
    const batch = useClasswork.getState().memberId === who ? batchFor(useClasswork.getState().outbox, who) : [];
    if (batch.length === 0 || currentUserId() !== who) return went;
    await call('record_app_lessons', {
      p_lessons: batch.map(({ course, lesson, finishedAt, accuracy }) => ({ course, lesson, finishedAt, accuracy })),
    });
    useClasswork.setState((s) => ({ outbox: withoutSent(s.outbox, batch) }));
    went = true;
  }
}

let running: Promise<void> | null = null;
let again = false;
let lastSync = 0;

/** Send what is waiting, then read what is due. Never throws: the page shows `error`. */
export function syncClasswork(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    await hydrated();
    const who = currentUserId();
    if (!who) return;
    lastSync = Date.now();
    useClasswork.setState({ loading: true, error: null });
    try {
      await send(who);
      await load(who);
      // First time we learn this person is in a class: anything they did before now can go.
      if (await send(who)) await load(who);
    } catch (e) {
      useClasswork.setState({ error: readable(e) });
    } finally {
      useClasswork.setState({ loading: false });
    }
  })().finally(() => {
    running = null;
    if (again) {
      again = false;
      void syncClasswork();
    }
  });
  return running;
}

const STALE_MS = 5 * 60_000;

/** Runs for the life of the app: on sign-in, and when the app comes back after a while. */
export function startClassworkSync(): () => void {
  if (!AUTH_ENABLED) return () => undefined;
  let last: string | null = currentUserId();
  // The saved session is read back after launch, so 'nobody' is only an answer once this settles.
  void supabase()?.auth.getSession()
    .then(({ data }) => { useClasswork.setState({ userId: data.session?.user.id ?? null }); })
    .catch(() => { useClasswork.setState({ userId: null }); });
  const offUser = onAuthUserChange((id) => {
    if (id || last) useClasswork.setState({ userId: id });
    if (id) void syncClasswork();
    // Only a real sign-out clears the page. At launch the id is null until the session is read back.
    else if (last) {
      useClasswork.setState({ raw: null, view: null, who: null, error: null });
      useApp.getState().setClassworkLessons([], []);
    }
    last = id;
  });
  const sub = AppState.addEventListener('change', (next) => {
    if (next === 'active' && currentUserId() && Date.now() - lastSync > STALE_MS) void syncClasswork();
  });
  return () => {
    offUser();
    sub.remove();
  };
}

/** Called for EVERY finish, replays included: a second go can raise a score. `accuracy` is 0 to 1. */
export function recordLessonFinish(course: string, lesson: number, accuracy: number | null): void {
  const who = currentUserId();
  if (!who) return;
  const key = lessonKey(course, lesson);
  useClasswork.setState((s) => ({
    owners: s.owners[key] ? s.owners : { ...s.owners, [key]: who },
    outbox: addFinish(s.outbox, { who, course, lesson, finishedAt: new Date().toISOString(), ...(accuracy === null ? {} : { accuracy: Math.round(accuracy * 100) }) }),
  }));
  const { memberId, raw, who: shown } = useClasswork.getState();
  if (memberId !== who) return;
  if (raw && shown === who) show(raw, who);
  void syncClasswork();
}

const SOMEONE_ELSE = 'someone-else';

/** Lessons on this phone with nobody's name on them, so the page can ask once whose they are. */
export const useOldLessons = (): string[] => {
  const completed = useApp((s) => s.completedLessons);
  const owners = useClasswork((s) => s.owners);
  return ownerless(completed, owners);
};

/** The student's answer. Yes sends them, dated from today, because the app never kept their dates. */
export function claimOldLessons(mine: boolean): void {
  const who = currentUserId();
  if (!who) return;
  const keys = ownerless(useApp.getState().completedLessons, useClasswork.getState().owners);
  useClasswork.setState((s) => ({
    owners: { ...s.owners, ...Object.fromEntries(keys.map((k) => [k, mine ? who : SOMEONE_ELSE])) },
    outbox: mine
      ? keys.reduce((list, k) => { const [course, n] = k.split(':'); return addFinish(list, { who, course, lesson: Number(n) }); }, s.outbox)
      : s.outbox,
  }));
  if (mine) void syncClasswork();
}

const DRAFT = 'euphoria-quiz-';

/** Account deletion: nothing about this person's lessons or half-written quizzes stays behind. */
export function forgetClasswork(): void {
  useClasswork.setState({ outbox: [], owners: {}, memberId: '', raw: null, view: null, who: null, error: null });
  void AsyncStorage.getAllKeys()
    .then((keys) => AsyncStorage.multiRemove(keys.filter((k) => k.startsWith(DRAFT))))
    .catch(() => undefined);
}

export type FoundClass = {
  id: string; className: string; teacherName: string; period: string | null;
  joinOpen: boolean; full: boolean; alreadyIn: boolean;
};
export const lookupClass = (code: string) => call<FoundClass | null>('lookup_class_by_code', { p_code: code });
export async function joinClass(code: string): Promise<void> {
  await call('join_class_by_code', { p_code: code });
  await syncClasswork();
}

export type QuizResult = { status: string; score: number | null; attempt: number; grades: Record<string, QuestionGrade> | null; key: AnswerKey | null };
export const startAssignment = (id: string) => call('start_assignment', { p_assignment: id });
export const quizReview = (id: string) => call<AnswerKey | null>('quiz_review', { p_assignment: id });
export async function submitQuiz(id: string, answers: Answers): Promise<QuizResult> {
  const result = await call<QuizResult>('submit_quiz', { p_assignment: id, p_answers: answers });
  void syncClasswork();
  return result;
}

/* Answers are kept on this phone until they are handed in, under ONE student's name and try. */
const draftKey = (id: string, attempt: number) => `${DRAFT}${currentUserId() ?? ''}-${id}-${String(attempt)}`;
export async function readDraft(id: string, attempt: number): Promise<Answers> {
  try {
    return JSON.parse((await AsyncStorage.getItem(draftKey(id, attempt))) ?? '{}') as Answers;
  } catch {
    return {};
  }
}
export const saveDraft = (id: string, attempt: number, answers: Answers) =>
  AsyncStorage.setItem(draftKey(id, attempt), JSON.stringify(answers)).catch(() => undefined);
export const dropDraft = (id: string, attempt: number) => AsyncStorage.removeItem(draftKey(id, attempt)).catch(() => undefined);

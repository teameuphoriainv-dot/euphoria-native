/**
 * The website's hands-on lab lessons, played as phone cards.
 *
 * Thirteen Personal Finance lessons on the website are built from screens the learner works: a film, a
 * 3D piece, a graph, a sum. The screens are data (src/lib/pathway/lab, copied by sync-voxels.mjs), so
 * the app turns each one into the card that does the same job. A lab lesson replaces only its course
 * lesson's screens; the title and XP stay the course lesson's.
 *
 * Nothing here may break a course load: a lesson that does not load is left out, and the synced one
 * plays. scripts/lab-lesson-pin.mjs fails on that long before a learner could meet it.
 */
import type { AnimatedVisual, GraphModel, LessonStep } from '../curriculum/types';
import { pickArchetype } from '../mobile-lesson/archetypes';
import type { MobileCard, MobileDeck, MobileInteractive } from '../mobile-lesson/types';
import type { LabStep } from '../pathway/lab/types';
import type { StoryLessonData } from '../pathway/story/types';
import type { VoxelSpec } from '../voxel-native/spec';
import { PHONE_ASKS } from './phone';

type Lab = () => Promise<{ steps: LabStep[] }>;

export const LAB_LOADERS: Record<string, Lab> = {
  'personal-finance:2': () => import('../pathway/lab/lessons/personal-finance-2'),
  'personal-finance:3': () => import('../pathway/lab/lessons/personal-finance-3'),
  'personal-finance:4': () => import('../pathway/lab/lessons/personal-finance-4'),
  'personal-finance:5': () => import('../pathway/lab/lessons/personal-finance-5'),
  'personal-finance:6': () => import('../pathway/lab/lessons/personal-finance-6'),
  'personal-finance:7': () => import('../pathway/lab/lessons/personal-finance-7'),
  'personal-finance:8': () => import('../pathway/lab/lessons/personal-finance-8'),
  'personal-finance:9': () => import('../pathway/lab/lessons/personal-finance-9'),
  'personal-finance:10': () => import('../pathway/lab/lessons/personal-finance-10'),
  'personal-finance:15': () => import('../pathway/lab/lessons/personal-finance-15'),
  'personal-finance:17': () => import('../pathway/lab/lessons/personal-finance-17'),
  'personal-finance:19': () => import('../pathway/lab/lessons/personal-finance-19'),
  'personal-finance:20': () => import('../pathway/lab/lessons/personal-finance-20'),
};

/** The stories five of them borrow. Their art is registered in src/lib/pixel/stories/index.ts. */
const STORIES: Record<string, () => Promise<{ default: StoryLessonData }>> = {
  'personal-finance:2': () => import('../pathway/story/lessons/personal-finance-2'),
  'personal-finance:3': () => import('../pathway/story/lessons/personal-finance-3'),
  'personal-finance:4': () => import('../pathway/story/lessons/personal-finance-4'),
  'personal-finance:5': () => import('../pathway/story/lessons/personal-finance-5'),
  'personal-finance:6': () => import('../pathway/story/lessons/personal-finance-6'),
};

const interactive = (spec: MobileInteractive): MobileCard => ({ kind: 'interactive', spec });
const idea = (title: string, body: string): MobileCard => ({ kind: 'idea', title, body, scene: { archetype: pickArchetype(title, body) } });

/** A puzzle graph: it starts where the website starts it, and shows only the sliders it is about. */
function puzzleModel(step: Extract<LabStep, { kind: 'do' }>): GraphModel {
  const from = step.model.sliders.map((s) => ({ ...s, default: step.at?.[s.key] ?? s.default }));
  const shown = (key: string) => !step.only || step.only.includes(key);
  const fixed = Object.fromEntries(from.filter((s) => !shown(s.key)).map((s) => [s.key, s.default]));
  return {
    ...step.model, prompt: step.prompt, tour: [], sliders: from.filter((s) => shown(s.key)), consts: { ...step.model.consts, ...fixed },
    challenge: { ask: step.prompt, check: step.goal, done: step.done },
  };
}

/** One lab screen as a lesson step, or null for one whose story did not load. */
export function labStep(key: string, i: number, step: LabStep, stories: Record<string, StoryLessonData>): LessonStep | null {
  const num = key.slice(key.lastIndexOf(':') + 1);
  const phone = PHONE_ASKS[`${num}:${i}`];
  // no label over the card: Atlas's own "Watch this" and "Your turn" already say which it is
  const deck = (title: string, cards: MobileCard[]): LessonStep => {
    const d: MobileDeck = { type: 'mobileDeck', sourceType: 'native', sourceId: `lab:${key}:s${i + 1}`, label: '', title, cards };
    return d as unknown as LessonStep;
  };
  const voxel = (spec: VoxelSpec) => deck(phone?.lead?.title ?? 'Try it', [...(phone?.lead ? [idea(phone.lead.title, phone.lead.body)] : []), interactive(spec)]);

  switch (step.kind) {
    case 'film':
      return deck(step.title, step.beats.map((b, k, all): MobileCard => ({
        kind: 'picture', ...(k ? {} : { title: step.title }), demo: b.demo, p: b.p, ...(all[k - 1]?.demo === b.demo ? { from: all[k - 1].p } : {}), caption: b.caption,
      })));
    case 'piece':
      return voxel({ kind: 'voxel', piece: step.piece, ...(phone?.ask ?? (phone ? undefined : step.prompt) ? { ask: phone?.ask ?? step.prompt } : {}) });
    case 'scene':
      return voxel({
        kind: 'voxel', piece: step.demo, ask: phone?.ask ?? step.prompt, example: true,
        find: { start: step.start ?? 0, min: step.goal?.min ?? -Infinity, max: step.goal?.max ?? Infinity, done: phone?.done ?? step.done },
      });
    case 'explore':
      return deck(step.title, [interactive({ kind: 'graph', title: step.title, model: step.model })]);
    case 'do':
      return deck('Your turn', [interactive({ kind: 'graph', title: '', model: puzzleModel(step), puzzle: { hints: step.hints, solve: step.solve } })]);
    case 'numeric':
      return deck('Work it out', [interactive({
        kind: 'answer', prompt: step.prompt, ...(step.figure?.caption ? { note: step.figure.caption } : {}),
        unit: step.unit, answer: step.answer, tolerance: step.tolerance, hints: step.hints, solution: step.solution,
      })]);
    case 'recap': {
      const facts: AnimatedVisual | null = step.facts?.length ? { type: 'comparison', title: step.title, rows: step.facts, sentiment: 'positive' } : null;
      return deck(step.title, [idea(step.title, step.lines.join('\n')), ...(facts ? [{ kind: 'chart' as const, title: step.title, visual: facts }] : [])]);
    }
    case 'choice':
      return { type: 'scenario', situation: step.prompt, choices: step.options.map((o) => ({ label: o.text, outcome: o.why, correct: !!o.correct })) };
    case 'tap': {
      const chart = step.figure.model.chart;
      const parts = chart.kind === 'buckets' ? chart.buckets.map((b) => `The ${b.label} jar`) : chart.kind === 'bars' ? chart.bars.map((b) => b.label) : [];
      return { type: 'scenario', situation: step.prompt, choices: step.whys.map((why, k) => ({ label: parts[k], outcome: why, correct: k === step.answer })) };
    }
    case 'story': {
      const from = stories[step.from]?.steps[step.deck] as unknown as MobileDeck | undefined;
      if (from?.type !== 'mobileDeck') return null;
      const cards = step.cards ? step.cards.map((c) => from.cards[c]).filter(Boolean) : from.cards;
      return cards.length ? ({ ...from, cards } as unknown as LessonStep) : null;
    }
  }
}

/** A course's lab lessons by number, as steps. Never rejects. */
export async function resolveLabLessons(courseId: string): Promise<Map<number, LessonStep[]>> {
  const out = new Map<number, LessonStep[]>();
  const keys = Object.keys(LAB_LOADERS).filter((k) => k.startsWith(`${courseId}:`));
  await Promise.all(keys.map(async (key) => {
    try {
      const { steps } = await LAB_LOADERS[key]();
      const stories: Record<string, StoryLessonData> = {};
      for (const s of steps) if (s.kind === 'story' && !stories[s.from]) stories[s.from] = (await STORIES[s.from]()).default;
      const played = steps.map((s, i) => labStep(key, i, s, stories)).filter((s): s is LessonStep => s !== null);
      if (played.length) out.set(Number(key.slice(key.lastIndexOf(':') + 1)), played);
    } catch (error) {
      if (typeof __DEV__ !== 'undefined' && __DEV__) console.warn(`[lab lesson] ${key} did not load; the synced lesson is used`, error);
    }
  }));
  return out;
}

/**
 * The website's names for the shapes a native lesson is made of, so its copied rules (cuts.ts,
 * closingRun.ts) run on the app's own lessons. Written by hand.
 */
import type { NativeStep, NativeVocabStep } from '../../native-lessons/types';
import type { StoryArt } from '../../pixel/stories/types';

export type PlayableStep = NativeStep;
export type StoryVocabStep = NativeVocabStep;

/** One story lesson as the website exports it: its steps and every picture they draw. */
export interface StoryLessonData {
  key: string;
  num: number;
  title: string;
  xp: number;
  shape: 'story' | 'short';
  steps: PlayableStep[];
  art: Record<string, StoryArt>;
}

/**
 * Story art registry: which art module a native lesson's story, toggle and term cards draw from,
 * loaded lazily so a lesson's pictures cost nothing until that lesson opens.
 *
 * Keys are the `artKey` a card spec names ('if1'). Each entry is a dynamic import, the same shape as
 * scenes/index.ts LESSON_ART_LOADERS, so Metro splits the art out of the main bundle.
 */
import type { StoryArt } from './types';

/**
 * A story the hands-on Personal Finance lessons borrow from the website (src/lib/lab-lessons). The art
 * travels inside the lesson file without the size every story shares, or the description each picture
 * here carries. The frames need no description of their own: a story or toggle card reads out the
 * beat's own line. A still is read out by its description, so the borrowed stills, which have none,
 * are left behind and no card can draw a picture VoiceOver cannot name.
 */
export const BORROWED_STORIES: ReadonlySet<string> = new Set(['pf2', 'pf3', 'pf4', 'pf5', 'pf6']);
const borrowed = (key: string, file: Promise<{ default: { art: unknown } }>) => file.then((m) => {
  const art = (m.default.art as Record<string, StoryArt>)[key];
  const frames = Object.fromEntries(Object.entries(art.frames).map(([id, frame]) => [id, { ...frame, id, label: '', width: 80, height: 60 }]));
  return { story: { ...art, width: 80, height: 60, frames, stills: {} } satisfies StoryArt };
});

export const STORY_ART_LOADERS: Record<string, () => Promise<{ story: StoryArt }>> = {
  if1: () => import('./if1-story'),
  if2: () => import('./if2-story'),
  if3: () => import('./if3-story'),
  if4: () => import('./if4-story'),
  if5: () => import('./if5-story'),
  if6: () => import('./if6-story'),
  if7: () => import('./if7-story'),
  if8: () => import('./if8-story'),
  if9: () => import('./if9-story'),
  if10: () => import('./if10-story'),
  if11: () => import('./if11-story'),
  if12: () => import('./if12-story'),
  if13: () => import('./if13-story'),
  if14: () => import('./if14-story'),
  if15: () => import('./if15-story'),
  if16: () => import('./if16-story'),
  if17: () => import('./if17-story'),
  if18: () => import('./if18-story'),
  if19: () => import('./if19-story'),
  if20: () => import('./if20-story'),
  if21: () => import('./if21-story'),
  if22: () => import('./if22-story'),
  if23: () => import('./if23-story'),
  if24: () => import('./if24-story'),
  if25: () => import('./if25-story'),
  pf1: () => import('./pf1-story'),
  pf2: () => borrowed('pf2', import('../../pathway/story/lessons/personal-finance-2')),
  pf3: () => borrowed('pf3', import('../../pathway/story/lessons/personal-finance-3')),
  pf4: () => borrowed('pf4', import('../../pathway/story/lessons/personal-finance-4')),
  pf5: () => borrowed('pf5', import('../../pathway/story/lessons/personal-finance-5')),
  pf6: () => borrowed('pf6', import('../../pathway/story/lessons/personal-finance-6')),
  ge1: () => import('./ge1-story'),
  cf1: () => import('./cf1-story'),
  bs1: () => import('./bs1-story'),
  fa1: () => import('./fa1-story'),
  bf1: () => import('./bf1-story'),
  aa1: () => import('./aa1-story'),
  qa1: () => import('./qa1-story'),
  rm1: () => import('./rm1-story'),
  ai1: () => import('./ai1-story'),
  wm1: () => import('./wm1-story'),
};

const loaded = new Map<string, StoryArt>();
/** Loads under way, so a card that opens while its art is still coming shares that load. */
const coming = new Map<string, Promise<StoryArt | null>>();

/** The art if it has loaded, else null. Synchronous, for render. */
export function storyArtFor(key: string): StoryArt | null {
  return loaded.get(key) ?? null;
}

/**
 * Loads (once) and returns the art; null for an unknown key or art that fails.
 *
 * A THROW WHILE AN ART MODULE EVALUATES NEVER REJECTS THE IMPORT ON NATIVE. The guard is copied from
 * loadLessonArt (scenes/index.ts, 2026-10-11 audit): Metro catches the throw, reports it through
 * ErrorUtils as FATAL, which ends a release build, and resolves the import with no export. The kit
 * throws on purpose when authoring goes wrong (ifCompose on a palette clash, ifDigits on a glyph it
 * lacks). Art is decoration and every card has a no-art fallback, so for the length of the import a
 * fatal report is caught here and the card opens without pictures instead of closing the app.
 *
 * A failure is not cached (CONSTITUTION 6.3): the next card to ask tries again.
 */
export function loadStoryArt(key: string): Promise<StoryArt | null> {
  const running = coming.get(key);
  if (running) return running;
  const load = loadOnce(key).finally(() => { coming.delete(key); });
  coming.set(key, load);
  return load;
}

/**
 * Loads every story a lesson draws from while its title screen is still up, so no picture arrives after
 * the words it belongs to. ONE AT A TIME: each load borrows the app's fatal handler and puts back the one
 * it found, so two different stories at once could leave the wrong one in place.
 */
export async function warmStoryArt(steps: unknown): Promise<void> {
  const keys = new Set(Array.from(JSON.stringify(steps ?? null).matchAll(/"artKey":"([^"]+)"/g), (m) => m[1]));
  for (const key of keys) await loadStoryArt(key);
}

async function loadOnce(key: string): Promise<StoryArt | null> {
  const hit = loaded.get(key);
  if (hit) return hit;
  const load = STORY_ART_LOADERS[key];
  if (!load) return null;
  let failure: unknown = null;
  const fatal = typeof ErrorUtils === 'undefined' ? null : ErrorUtils.getGlobalHandler();
  if (fatal) ErrorUtils.setGlobalHandler((error) => { failure = error; });
  let story: StoryArt | undefined;
  try {
    ({ story } = await load());
  } catch (error) {
    failure = error;
  } finally {
    if (fatal) ErrorUtils.setGlobalHandler(fatal);
  }
  if (failure !== null || !story) {
    // `typeof` first: __DEV__ is undefined under the node pins, and a bare read would throw there.
    if (typeof __DEV__ !== 'undefined' && __DEV__) console.warn(`[story art] ${key} did not load; the cards open without it`, failure);
    return null;
  }
  loaded.set(key, story);
  return story;
}

export type { StoryArt } from './types';

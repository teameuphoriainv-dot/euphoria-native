/**
 * One-shot UI sounds, paired with the haptic on the same beat.
 *
 * Players are created lazily on first use and kept for the session, so the second play is
 * instant and the app does not decode a file per tap. Plain functions rather than a hook because
 * the call sites are event handlers (gradeChoice), not render. Sounds are Kenney CC0
 * (assets/sounds/LICENSE-kenney.txt).
 *
 * The audio session is set ONCE, explicitly, on first use: `playsInSilentMode: false` so the
 * ring/silent switch mutes every sound (a muted phone in class stays muted), and `mixWithOthers`
 * so the user's music keeps playing under a chime instead of being paused by it. The streak
 * celebration used to set this itself with its own players; it now shares this one helper.
 */
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

import { playFromStart, rewind } from './sfx-restart';
import { useApp } from './store';

const FILES = {
  /* The web app's playCorrect() (C5 then E5 bell, shimmer, reverb send), rendered offline from
     euphoriaweb-master/src/lib/soundEffects.ts so a right answer sounds the same on both, peak
     normalised to sit level with the Kenney files. Not Kenney: our own render. */
  correct: require('../../assets/sounds/correct_web.m4a'),
  wrong: require('../../assets/sounds/error_004.m4a'),
  /* The end of a lesson: a marimba note for each block of the trophy as it lands, a burst as Atlas pops out,
     then the chord. The website's file, mixed to the times in src/lib/voxel/victoryScene.ts VICTORY. */
  complete: require('../../assets/sounds/lesson_complete.m4a'),
  /* The website's playSnap and playSliderTick, rendered from its own code: a piece going where it
     belongs, and a slider moving a step. */
  place: require('../../assets/sounds/snap_web.m4a'),
  tick: require('../../assets/sounds/tick_web.m4a'),
  /* Shop purchase. drop_002 reads as a coin dropping, distinct from every lesson chime and from
     the streak ember's glass_002 tink, so a purchase never sounds like a streak. */
  purchase: require('../../assets/sounds/drop_002.m4a'),
  /* Reward card reveal: bong_001, used nowhere else, so turning a card over has its own sound. */
  reveal: require('../../assets/sounds/bong_001.m4a'),
  /* A game run ending. minimize_004 falls in pitch: an ending, not a mistake, so never `wrong`. */
  gameOver: require('../../assets/sounds/minimize_004.m4a'),
  /* Streak ignite. maximize_008 is the shorter, airier whoosh: it sits under the ~700ms turn
     without trailing past the landing. confirmation_004 is the landing chord. glass_002
     is a small bright tink, the right size for a flame settling into a 34pt dot. */
  whoosh: require('../../assets/sounds/maximize_008.m4a'),
  ignite: require('../../assets/sounds/confirmation_004.m4a'),
  ember: require('../../assets/sounds/glass_002.m4a'),
} as const;

export type Sfx = keyof typeof FILES;

const players: Partial<Record<Sfx, AudioPlayer>> = {};
/** Fades under way, so a sound asked for again in the middle of one starts at full volume. */
const fades: Partial<Record<Sfx, ReturnType<typeof setInterval>>> = {};
// Set once at import, not on first play, so the first sound is not the one paying for it (expo-audio docs).
void setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => undefined);

function player(name: Sfx): AudioPlayer {
  const made = players[name];
  if (made) return made;
  const p = (players[name] = createAudioPlayer(FILES[name]));
  // ready for the next one before it is asked for (sfx-restart.ts)
  p.addListener('playbackStatusUpdate', (s) => { if (s.didJustFinish) void rewind(p).catch(() => undefined); });
  return p;
}

/** Create (and so decode) players ahead of their beat, so a timed first play does not wait on a
 *  load. Call at mount for any sound scheduled inside an animation. */
export function warmSfx(names: readonly Sfx[]): void {
  for (const n of names) {
    try {
      player(n);
    } catch {
      // A failed decode here just means the first play pays for it (or stays silent).
    }
  }
}

/** Respects the Sound effects switch. `rate` changes pitch with the speed (combo steps). */
export function playSfx(name: Sfx, opts?: { rate?: number }): void {
  if (useApp.getState().profile.soundOn === false) return;
  try {
    const p = player(name);
    clearInterval(fades[name]);
    p.volume = 1;
    p.shouldCorrectPitch = false;
    p.setPlaybackRate(opts?.rate ?? 1);
    playFromStart(p);
  } catch {
    // Sound is garnish: a failed decode must never break answering a question.
  }
}

/**
 * How far into a sound the listener is, in seconds: 0 while it is still starting, null when it will not
 * play at all. A picture that has to land on a sound's notes starts from this, because a player takes
 * about a tenth of a second to begin (measured 0.11 s on the simulator, 2026-12-22).
 */
export function sfxTime(name: Sfx): number | null {
  if (useApp.getState().profile.soundOn === false) return null;
  const p = players[name];
  if (!p) return null;
  // before the rewind lands, a sound heard once already still reads as its own end
  return p.playing && p.currentTime < 1 ? p.currentTime : 0;
}

/** Take a long sound out gently, for when its screen is left before it has finished. */
export function fadeSfx(name: Sfx, ms = 350): void {
  const p = players[name];
  if (!p?.playing) return;
  clearInterval(fades[name]);
  const steps = 10;
  let left = steps;
  fades[name] = setInterval(() => {
    left -= 1;
    try {
      p.volume = Math.max(0, left / steps);
      if (left <= 0) p.pause();
    } catch {
      left = 0;
    }
    if (left <= 0) clearInterval(fades[name]);
  }, ms / steps);
}

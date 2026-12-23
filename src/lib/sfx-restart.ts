/**
 * Playing a short sound again from its start.
 *
 * THE BUG THIS EXISTS FOR (heard by the owner as "our sound effects have disappeared", reproduced on the
 * simulator 2026-12-22). playSfx used to call `seekTo(0)` and `play()` in the same breath. seekTo is
 * asynchronous, so on a player that had finished, play() found the sound at its end and stopped at once,
 * and the rewind landed on a player that was no longer playing. The right-answer chime, played five
 * times, came out heard, silent, heard, silent, heard.
 *
 * THE RULE. At the start, play. Anywhere else, rewind and play when the rewind has landed. A sound is
 * also put back to its start as soon as it ends, so the next one almost always begins with no wait.
 *
 * No imports, so scripts/sfx-replay-pin.mjs runs it against a player that behaves like the real one.
 */
export interface Restartable {
  readonly currentTime: number;
  play(): void;
  seekTo(seconds: number, toleranceMillisBefore?: number, toleranceMillisAfter?: number): Promise<void>;
}

/** Back to the very start. Exact, because "about zero" would clip the front off a 90 ms sound. */
export const rewind = (p: Restartable): Promise<void> => p.seekTo(0, 0, 0);

export function playFromStart(p: Restartable): void {
  if (p.currentTime === 0) {
    p.play();
    return;
  }
  // Sound is garnish: a rewind that fails must never surface as an unhandled rejection.
  void rewind(p).then(() => p.play()).catch(() => undefined);
}

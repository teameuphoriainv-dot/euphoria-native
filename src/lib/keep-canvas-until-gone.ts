/**
 * A picture must not turn white while its card is still fading away.
 *
 * BROWSER ONLY. react-native-skia kills a canvas the moment its component leaves (SkiaPictureView.web.tsx,
 * `loseContext`), but a leaving lesson card stays on screen for its fade, and Chrome paints a dead canvas
 * solid white. Every card change, and Continue on "Lesson complete!", flashed a white box (2026-12-24).
 * The canvas is now let go a moment later, when nothing is left on screen to see it.
 */
import { Platform } from 'react-native';

/** Longer than any exit in the app, short enough that a fast reader never holds many canvases. */
const LINGER_MS = 700;

if (Platform.OS === 'web' && typeof WebGL2RenderingContext !== 'undefined') {
  const real = WebGL2RenderingContext.prototype.getExtension as (name: string) => unknown;
  WebGL2RenderingContext.prototype.getExtension = function getExtension(this: WebGL2RenderingContext, name: string) {
    const extension = real.call(this, name);
    if (name !== 'WEBGL_lose_context' || !extension) return extension;
    const { loseContext, restoreContext } = extension as WEBGL_lose_context;
    return {
      loseContext: () => { setTimeout(() => loseContext.call(extension), LINGER_MS); },
      restoreContext: () => restoreContext.call(extension),
    };
  } as typeof WebGL2RenderingContext.prototype.getExtension;
}

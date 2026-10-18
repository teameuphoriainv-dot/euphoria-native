/**
 * <PixelScene>: the illustration on a mobile lesson card.
 *
 * A deck replaces one dense authored step with three or four cards, and on each of those the
 * picture is doing work a paragraph used to do. That makes this the largest single element on the
 * card, which is a different job from <PixelSpriteView>: that renders a 16-24pt MARK beside UI text
 * and is used a hundred times a screen. This renders one 160pt SCENE and is used three times a
 * deck. The two differences that follow are the whole reason this file exists.
 *
 * 1. IT CANNOT OVERFLOW. A mark beside text is smaller than anything it could overflow. A scene is
 *    sized in points by its caller and a caller who passes 240 on a 393pt phone inside a padded
 *    card produces a picture wider than the card, which on iOS clips silently rather than erroring.
 *    So the requested size is a CEILING: the real size is measured from the container and snapped
 *    DOWN to a multiple of 16.
 *
 *    SNAPPING APPLIES TO THE CLAMP ONLY, and the first version got this wrong. The art is 16 pixels
 *    across, so at 160pt every art pixel is exactly 10pt and every edge lands on a whole point;
 *    off a multiple of 16 they do not, and the renderer's own note about adjacent rects sharing
 *    exact integer edges stops holding, which shows as hairline seams inside flat areas. So the
 *    first version snapped every size. That turned a caller's `size={44}` into 48, because the
 *    floor of 44 is 32 and a minimum floor then pushed it back UP: a component whose entire job is
 *    to not exceed its bounds was rendering wider than it was asked to. Callers pass 44, 72, 112,
 *    120 and 128, three of which are not multiples of 16 and all of which are deliberate.
 *
 *    So the caller's size is honoured EXACTLY, and snapping happens only when the container is
 *    narrower and we are shrinking anyway. There the few points snapping costs are free, because
 *    the alternative was an arbitrary measured width.
 *
 * 2. IT IS PRESSABLE. Sriyan asked for these to be interactive, and `SceneSpec.explain` already
 *    carries the sentence Atlas says when the art is pressed, so the contract was there before the
 *    renderer was. Pressing replays the animation from frame 0 and calls `onPress`.
 *
 * THE HOUSE RULE ON IDLE LOOPS IS KEPT. PixelSprite.tsx records this as a known defect class, not a
 * preference: twenty-one shop cards each holding a 60ms interval is the open idle-render
 * investigation, authored deliberately. So this plays `once`, on mount and on every press, and
 * never loops. The animation is an entrance and a reaction, which is also how it reads: a chart
 * that draws itself once when you arrive at the card teaches, and one that redraws itself forever
 * while you read the text underneath competes with the text.
 *
 * REDUCED MOTION is handled one level down and deliberately not re-implemented here. The format
 * keeps `rows` as the canonical still separate from `frames`, PixelSpriteView returns the still
 * when the setting is on, and every archetype's still is its COMPLETE state (the finished chart,
 * the crossed threshold, the full hourglass) rather than its first frame, so nothing is lost by
 * not animating. The press bounce comes from SpringPressable, which the reduced-motion audit
 * exempts by name: three percent, instant, and bound to the user's own finger.
 */
import { useMemo, useState } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useStoryArt } from '@/components/mobile-lesson/parts/story-stage';
import { StoryVignette } from '@/components/mobile-lesson/parts/story-vignette';
import { PixelSceneView } from '@/components/pixel-scene-view';
import { SpringPressable } from '@/shared/motion/spring-pressable';
import { PixelSpriteView } from '@/lib/pixel/PixelSprite';
import { composeScene } from '@/lib/pixel/sprites-mobile-kit';
import type { SceneSpec } from '@/lib/mobile-lesson/types';

/*
 * STORY STILLS (native lessons only, spec section 6.3). A card whose scene names `story` draws a
 * finished picture from that lesson's story art (src/lib/pixel/stories) instead of the archetype,
 * so the Term, Idea and Takeaway cards show the learner's own story world rather than a keyword
 * icon. The art is 80 x 60 scene pixels; 3pt per pixel is 240 x 180, inside the 329pt content column.
 * 2pt (160 x 120) left about 250pt of empty card above and below on the iPhone 17 and made the detail
 * a definition leans on (the up sticker, the grey ticket, the coin stacks) too small to read
 * (simulator review, 2026-10-13). A narrower column steps down a whole point at a time.
 *   loading  an empty box the still's size, so the archetype never flashes in and out.
 *   missing  (no art, a failed load, or an unknown still id) the archetype path below, unchanged,
 *            which is why `archetype` stays required on every scene.
 * Ambient layers move through PixelSceneView, which pauses off-focus and rests under Reduce
 * Motion (its own useReducedMotion), so a still needs no motion handling here.
 * Not pressable unless the caller passes onPress: nothing replays on a still, and a tap target
 * that does nothing visible is a dead control. The `explain` line stays reachable for VoiceOver
 * by joining the image's label.
 */
const STILL_W = 80;
const STILL_H = 60;
/*
 * 4, up from 3 (2026-10-15): with the frame gone (StoryVignette feathers the edges into the lesson
 * background) a 240pt still read as a small picture floating mid-card, the "square floating" the owner
 * named. 4x is the story card's own scale, so a term's still matches the story it came from. A
 * narrower container still drops it to the largest whole scale that fits.
 */
const STILL_SCALE = 4;

/**
 * 160pt: ten points per art pixel. Measured against the target layout rather than picked, because
 * "looks about right" is how a default ends up being overridden at every call site. A 393pt iPhone
 * with the app's 16pt gutters leaves a 361pt card, and the card's own 16pt padding leaves 329pt of
 * content. 160 is under half of that, which is what lets a card carry a title, the picture and two
 * lines of body without the picture becoming the card.
 */
const DEFAULT_SIZE = 160;

/** One point per art pixel. Below this the grid is not a picture, it is a texture. */
const MIN_SIZE = 16;

/** Largest whole-point-per-art-pixel size that still fits. Only ever used to shrink. */
const snapDown = (points: number) => Math.max(MIN_SIZE, Math.floor(points / 16) * 16);

export function PixelScene({
  scene,
  size = DEFAULT_SIZE,
  onPress,
  style,
}: {
  scene: SceneSpec;
  /** A CEILING in points, not a fixed width. The container wins if it is narrower. */
  size?: number;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  /*
   * composeScene memoises internally and returns the SAME object for the same spec, which is what
   * PixelSpriteView's memo comparator and compile.ts's WeakMap mesh cache both key on. useMemo here
   * is the second half of that: without it a caller passing an inline `{archetype: 'x'}` object
   * would re-enter composeScene every render. With it, neither the lookup nor the mesh runs twice.
   */
  /*
   * DESTRUCTURED, THEN KEYED ON THE FIELDS. Every call site passes a fresh object literal
   * (`scene={{ archetype: 'compound' }}`), so a dependency on `scene` is a new identity on every
   * render and the memo never hits. Pulling the three fields composeScene actually reads out
   * first is what lets the dependency array be both correct AND stable; keying on `scene.accent`
   * inline does the same work but trips exhaustive-deps, and silencing that rule to keep a
   * correct memo is how the next person loses the memo without noticing.
   */
  const { archetype, accent, overlay } = scene;
  const sprite = useMemo(
    () => composeScene({ archetype, accent, overlay }),
    [archetype, accent, overlay],
  );

  const [avail, setAvail] = useState<number | null>(null);
  const [runs, setRuns] = useState(0);

  const story = useStoryArt(scene.story?.artKey ?? null);
  const still = scene.story && story.art ? (story.art.stills[scene.story.still] ?? null) : null;
  if (scene.story && (still || story.status === 'loading')) {
    // Whole points per scene pixel only: the largest that fits, never past STILL_SCALE, never under 1.
    const scale = avail != null ? Math.max(1, Math.min(STILL_SCALE, Math.floor(avail / STILL_W))) : STILL_SCALE;
    const box = { width: STILL_W * scale, height: STILL_H * scale };
    const label = still ? [still.label, scene.explain].filter(Boolean).join('. ') : undefined;
    const picture = still ? (
      <StoryVignette width={box.width} height={box.height} scale={scale}>
        <PixelSceneView art={still} scale={scale} decorative={!!onPress} />
      </StoryVignette>
    ) : null;
    return (
      <View
        style={[{ width: '100%', alignItems: 'center', overflow: 'hidden' }, style]}
        onLayout={(e) => { setAvail(e.nativeEvent.layout.width); }}>
        {still && onPress ? (
          <SpringPressable onPress={onPress} accessibilityLabel={label} style={box}>
            {picture}
          </SpringPressable>
        ) : (
          <View
            accessible={!!still}
            accessibilityRole={still ? 'image' : undefined}
            accessibilityLabel={label}
            style={box}>
            {picture}
          </View>
        )}
      </View>
    );
  }

  /*
   * RENDER NOTHING FOR AN ARCHETYPE THE KIT DOES NOT HAVE. This is how the rest of the pixel system
   * degrades and it is the right failure: lesson-art-pin exists because the previous generation of
   * this code fell back to a default coin, so a whole class of lessons wore the wrong picture and
   * it looked deliberate. Nothing beats wrong.
   */
  if (!sprite) return null;

  const px = avail != null && avail < size ? snapDown(avail) : size;
  const interactive = !!onPress || !!scene.explain;

  const art = (
    <PixelSpriteView
      sprite={sprite}
      size={px}
      play="once"
      // Changing this is what replays from frame 0; PixelSpriteView adjusts during render rather
      // than in an effect, so a press costs one render and not two.
      playKey={runs}
    />
  );

  return (
    // The outer view is full width so it can MEASURE, and hides overflow so the first frame before
    // that measurement arrives cannot spill out of a narrow card.
    <View
      style={[{ width: '100%', alignItems: 'center', overflow: 'hidden' }, style]}
      onLayout={(e) => { setAvail(e.nativeEvent.layout.width); }}>
      {interactive ? (
        <SpringPressable
          onPress={() => {
            setRuns((n) => n + 1);
            onPress?.();
          }}
          accessibilityLabel={scene.explain ?? sprite.blurb ?? sprite.name}
          accessibilityHint="Plays the illustration again"
          style={{ width: px, height: px }}>
          {art}
        </SpringPressable>
      ) : (
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={sprite.blurb ?? sprite.name}
          style={{ width: px, height: px }}>
          {art}
        </View>
      )}
    </View>
  );
}

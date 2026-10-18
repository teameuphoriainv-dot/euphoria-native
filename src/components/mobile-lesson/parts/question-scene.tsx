/**
 * QuestionSceneView: the story still above a native lesson's question. The data and its rules are in
 * lib/mobile-lesson/parts/question-scene.ts.
 *
 * DRAWN BY THE SAME StoryStage as the story and toggle cards, held at rest (animate false), so a
 * question's picture is pixel-for-pixel the world its story played in, labels and all, and no new
 * drawing path can drift from the cards. The band is a window onto the stage: the stage keeps its
 * full 80 x 60 size and is shifted up by the band's top row inside a box that clips the rest.
 *
 * FEATHERED like every story picture (StoryVignette), but lightly (QUESTION_FEATHER_PX): the strip is
 * short, and the full story fade washed out a third of it.
 *
 * IF THE ART FAILS it renders nothing: the question is complete without its picture, and an empty box
 * above a question reads as a broken screen.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { StoryStage, useStoryArt, type StageChange, type StoryShot } from '@/components/mobile-lesson/parts/story-stage';
import { StoryVignette } from '@/components/mobile-lesson/parts/story-vignette';
import { PixelSceneView } from '@/components/pixel-scene-view';
import { bandOf, QUESTION_SCENE_MAX_SCALE, restingCast, type QuestionScene } from '@/lib/mobile-lesson/parts/question-scene';
import { QUESTION_FEATHER_PX, STORY_H, STORY_W } from '@/lib/mobile-lesson/parts/story';

/** A cut, never a beat: StoryStage draws every actor at its rest and plays no cue. */
const AT_REST: StageChange = { beat: 0, seq: 0, animate: false };

export function QuestionSceneView({ scene, maxScale, onMeasure }: {
  scene: QuestionScene;
  /** A lower cap than QUESTION_SCENE_MAX_SCALE when the screen is short (scene-fit.ts). */
  maxScale?: number;
  /** The drawn height and scale, once known, for scene-fit.ts. */
  onMeasure?: (height: number, scale: number) => void;
}) {
  const { art, status } = useStoryArt(scene.artKey);
  const [width, setWidth] = useState(0);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setWidth((v) => (v === w ? v : w));
  }, []);
  const shot = useMemo<StoryShot>(
    () => ({ frame: scene.frame, cast: restingCast(scene.cast), labels: scene.labels, labelsAt: 0 }),
    [scene.frame, scene.cast, scene.labels],
  );
  const [top, bottom] = bandOf(scene, STORY_H);
  const scale = width ? Math.max(2, Math.min(maxScale ?? QUESTION_SCENE_MAX_SCALE, Math.floor(width / STORY_W))) : 0;
  const bandRows = bottom - top;
  useEffect(() => {
    if (scale && status === 'ready') onMeasure?.(bandRows * scale, scale);
  }, [scale, bandRows, status, onMeasure]);
  // A frame draws through StoryStage with its resting cast; a still id draws the finished picture.
  const still = art && !art.frames[scene.frame] ? (art.stills[scene.frame] ?? null) : null;
  const drawable = status === 'ready' && !!art && (!!art.frames[scene.frame] || !!still);
  if (status === 'missing' || (status === 'ready' && !drawable)) return null;

  const w = STORY_W * scale;
  const h = (bottom - top) * scale;
  return (
    <View style={styles.row} onLayout={onLayout}>
      {scale ? (
        <View accessible accessibilityRole="image" accessibilityLabel={scene.a11y} style={{ width: w, height: h }}>
          <StoryVignette width={w} height={h} scale={scale} feather={QUESTION_FEATHER_PX}>
            <View style={[styles.window, { width: w, height: h }]}>
              <View style={{ marginTop: -top * scale }}>
                {drawable && art ? (
                  still ? <PixelSceneView art={still} scale={scale} decorative /> : <StoryStage art={art} shot={shot} change={AT_REST} scale={scale} reduced />
                ) : null}
              </View>
            </View>
          </StoryVignette>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%', alignItems: 'center' },
  window: { overflow: 'hidden' },
});

/** Home's opening scene: the course's own block object on the platform (see art/atlas-scene.tsx). */
import type { AtlasExpression } from '@/components/atlas';
import { AtlasScene, SCENE_OBJECT } from '@/components/art/atlas-scene';
import { CourseMark } from '@/components/art/course-mark';

export function CourseScene({
  courseId,
  ...scene
}: {
  courseId: string;
  accent: string;
  width: number;
  line: string;
  expression: AtlasExpression;
}) {
  return <AtlasScene id={`home-${courseId}`} object={<CourseMark key={courseId} id={courseId} size={SCENE_OBJECT} />} {...scene} />;
}

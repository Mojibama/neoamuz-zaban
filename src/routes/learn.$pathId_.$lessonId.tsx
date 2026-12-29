import { createFileRoute } from "@tanstack/react-router";
import { LessonPlayer } from "@/components/engine/lesson-player";
import { Unavailable } from "@/components/engine/unavailable";
import { catalog, type LearningPath, type Lesson } from "@/core/content";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/learn/$pathId_/$lessonId")({ component: LessonRoute });

/** An assessment is played like a lesson that only has exercises. */
function fromAssessment(path: LearningPath, id: string): Lesson | undefined {
  const test = path.assessments.find((a) => a.id === id);
  if (!test) return undefined;
  return {
    kind: "lesson", id: test.id, path: path.id, level: test.level, status: "published", title: test.title, objective: test.title,
    concepts: [...new Set(test.exercises.map((e) => e.concept))], prerequisites: test.after, vocabulary: [],
    stages: [{ id: "test", type: "review", blocks: [], exercises: test.exercises }],
    completion: { minScore: test.passingScore },
  };
}

function LessonRoute() {
  const { pathId, lessonId } = Route.useParams();
  const hydrated = useHydrated();
  const path = catalog.paths.get(pathId);
  const found = catalog.lessons.get(lessonId);
  const lesson = path && (found?.path === pathId && !catalog.broken.has(lessonId) ? found : fromAssessment(path, lessonId));
  if (!path || !lesson || path.status === "coming-soon") return <Unavailable />;
  if (!hydrated) return null;
  return <LessonPlayer key={lesson.id} path={path} lesson={lesson} />;
}

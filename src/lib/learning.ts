/** Connects the content catalog with the learner's settings. */
import { catalog, isPathAvailable, pathLessons, type Lesson, type LearningPath } from "@/core/content";
import { language } from "@/core/languages/registry";
import { LEGACY_PATH, type PathProgress, type Profile } from "@/core/progress/model";
import type { AiContext } from "@/lib/ai/prompt";
import { useProgress } from "@/lib/progress";

export function usePath(pathId?: string) {
  const active = useProgress((s) => s.activePathId);
  const wanted = pathId ?? active;
  // A stored path that no longer exists or has no content falls back to the first one.
  const id = pathId || isPathAvailable(catalog, wanted) ? wanted : LEGACY_PATH;
  const path = catalog.paths.get(id);
  return {
    id,
    path,
    source: language(path?.source ?? "en"),
    target: language(path?.target ?? "fr"),
    legacy: path?.contentSource === "legacy",
  };
}

export function levels(path: LearningPath, profile: Profile) {
  return {
    sourceLevel: profile.proficiency[path.source] ?? path.sourceProficiency,
    targetLevel: profile.proficiency[path.target] ?? path.targetProficiency,
  };
}

export function lessonContext(path: LearningPath, lesson: Lesson, profile: Profile, progress: PathProgress): AiContext {
  const target = catalog.languages.get(path.target);
  const realizations = [...(target?.realizations.values() ?? [])].filter((r) => lesson.concepts.includes(r.concept));
  const exercises = lesson.stages.flatMap((s) => s.exercises);
  const describe = (id: string) => {
    const e = exercises.find((x) => x.id === id);
    return e ? `${e.type.replace(/_/g, " ")}: ${e.prompt}` : id;
  };
  const records = Object.entries(progress.exercises).filter(([, r]) => r.lesson === lesson.id);
  return {
    source: path.source,
    target: path.target,
    ...levels(path, profile),
    level: lesson.level,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    objective: lesson.objective,
    concepts: lesson.concepts.map((id) => catalog.concepts.get(id)?.title[path.source] ?? id),
    structures: realizations.flatMap((r) => r.structures).map((id) => {
      const s = target?.structures.get(id);
      return s ? [s.name[path.source], s.form].filter(Boolean).join(": ") : id;
    }),
    vocabulary: lesson.vocabulary.map((id) => target?.vocabulary.get(id)?.expression ?? id),
    examples: realizations.flatMap((r) => r.examples.map((e) => e.text)),
    completedExercises: records.filter(([, r]) => r.lastCorrect).map(([id]) => describe(id)),
    mistakes: records.filter(([, r]) => r.wrong > 0).map(([id]) => describe(id)),
    commonMistakes: lesson.stages.flatMap((s) => s.blocks).flatMap((b) => (b.type === "mistake" ? [`${b.wrong} → ${b.right}: ${b.explanation}`] : [])),
    history: progress.conversations.filter((c) => c.lesson === lesson.id).map((c) => `${c.at}: ${c.activity}`),
    instructions: path.ai.instructions,
  };
}

/** The next lesson to study: the first unfinished one in teaching order. */
export function nextLesson(pathId: string, progress: PathProgress) {
  return pathLessons(catalog, pathId).find((l) => !progress.lessons[l.id]?.completed);
}

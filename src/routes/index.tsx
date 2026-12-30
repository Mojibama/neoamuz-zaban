import { Unavailable } from "@/components/engine/unavailable";
import type { LearningPath } from "@/core/content";
import { nextLesson, usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useHydrated, useLearner } from "@/lib/progress";
import { CourseHome } from "@/components/course/home";
import { useCourse } from "@/components/course/use-course";
import { LoadingState } from "@/components/ui/states";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hydrated = useHydrated();
  const { id, path, source, target: learning, legacy } = usePath();
  const { course } = useCourse();
  return (
    <div>
      <Link to="/setup" className="mb-4 flex items-center justify-between gap-3 rounded-full bg-card px-5 py-3 text-sm font-semibold shadow-card">
        <span>{source.englishName} → {learning.englishName}</span>
        <span className="text-accent">{t("Change")}</span>
      </Link>
      {!hydrated ? <LoadingState /> : course ? <CourseHome course={course} /> : legacy ? <LegacyHome key={id} /> : path ? <EngineHome path={path} /> : <Unavailable />}
    </div>
  );
}

function EngineHome({ path }: { path: LearningPath }) {
  const progress = useLearner((p) => p);
  const next = nextLesson(path.id, progress);
  return (
    <div className="stagger grid gap-3">
      <p className="rounded-2xl bg-accent p-4 text-center text-white">
        {t("Day streak")}: <span className="font-display text-3xl">{progress.streak}</span>
      </p>
      {next ? (
        <Button asChild size="lg" className="h-auto py-3">
          <Link to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: next.id }}>{t("Next lesson")}: {next.title}</Link>
        </Button>
      ) : null}
    </div>
  );
}

/** Fallback for a path that has not published a bundled or engine course. */
function LegacyHome() {
  return (
    <Button asChild size="lg" className="w-full">
      <Link to="/path">{t("Open the roadmap")}</Link>
    </Button>
  );
}

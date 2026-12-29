import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { QuizRunner } from "@/components/quiz-runner";
import { isOpen, questionByKey, type ExamQuestion } from "@/data/course";
import { useHydrated, useProgress, activeProgress } from "@/lib/progress";

export const Route = createFileRoute("/review")({ component: ReviewPage });

function ReviewPage() {
  const hydrated = useHydrated();
  return (
    <div>
      <Link to="/" className="text-sm font-semibold text-accent">← {t("Home")}</Link>
      <h1 className="mt-2 text-3xl">{t("Review mistakes")}</h1>
      {hydrated ? <Round /> : null}
    </div>
  );
}

function Round() {
  const [questions] = useState(() =>
    activeProgress(useProgress.getState())
      .wrong.filter((key) => isOpen(key.slice(0, 2).toUpperCase()))
      .map(questionByKey).filter((q): q is ExamQuestion => Boolean(q)),
  );
  if (!questions.length) return <p className="mt-4 text-muted">{t("No mistakes to review.")}</p>;
  return <QuizRunner questions={questions} />;
}
